// Vercel Function: /api/checkout  (Stripe Checkout, SANDBOX ONLY)
// Runs on the server only. It reads STRIPE_SECRET_KEY from the server's environment
// and talks to Stripe; the browser only ever gets back a Stripe page address.
//
//   POST { tier, lang, country } -> creates a Checkout Session and returns { url } (the Stripe-hosted page).
//                            With the seller's Supabase token, the session carries their user id,
//                            so /api/stripe-webhook can save the plan on their account.
//   GET  ?session_id=...  -> asks Stripe whether that session was paid; returns { paid, tier }.
//                            The first time it sees a paid session, it also emails the receipt
//                            (Resend, see _email.js) and marks the session receipt_sent in Stripe.
//
// Refuses to work with live keys: both STRIPE_PUBLISHABLE_KEY and STRIPE_SECRET_KEY must be test keys.
// Prices follow prd.md (Plans), charged every month in the seller's own currency (MX, CO, PE, CL, BR, AR),
// or in US dollars when the app is in English or the country is another one. Same rule and prices as
// LOCAL_PRICES in app/index.html. The price always comes from this table, never from the browser.
// Amounts are in Stripe's smallest unit: cents for every currency here except CLP, which has no decimals.
import { sendEmail, receiptEmail } from './_email.js';

const TIERS = {
  1: { name: 'VendeAI Standard' },
  2: { name: 'VendeAI Medium' },
  3: { name: 'VendeAI Business' }
};
// Standard, Medium, Business in Stripe's smallest unit.
const PRICES = {
  usd: [599, 999, 1999],
  pen: [1990, 3490, 6990],
  mxn: [10900, 19900, 39900],
  cop: [2090000, 3590000, 7190000],
  clp: [5990, 10490, 20990],          // zero-decimal currency
  brl: [3290, 5790, 11590],
  ars: [899000, 1599000, 3199000]
};
const COUNTRY_CURRENCY = { PE: 'pen', MX: 'mxn', CO: 'cop', CL: 'clp', BR: 'brl', AR: 'ars' };
const ZERO_DECIMAL = new Set(['clp']);
const CURRENCY_TEXT = { usd: 'US$', pen: 'S/', mxn: 'MX$', cop: 'COP', clp: 'CLP', brl: 'R$', ars: 'ARS' };
const NUMBER_LOCALE = { usd: 'en-US', pen: 'es-PE', mxn: 'es-MX', cop: 'es-CO', clp: 'es-CL', brl: 'pt-BR', ars: 'es-AR' };
const WHOLE_PRICES = new Set(['mxn', 'cop', 'clp', 'ars']);   // shown without decimals, like in the app
const priceWords = (cur, minor) => { const d = WHOLE_PRICES.has(cur) ? 0 : 2;
  return (ZERO_DECIMAL.has(cur) ? minor : minor / 100).toLocaleString(NUMBER_LOCALE[cur] || 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); };
const LOCALES = { es: 'es-419', pt: 'pt-BR', en: 'en' };
const TIMEOUT_MS = 10000;
const PER_MINUTE = 5;               // payment pages per visitor per minute (best effort, per server instance)
const hits = new Map();

function tooMany(request) {
  const ip = (request.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < 60000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > PER_MINUTE;
}

function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
  });
}

// Returns the secret key, or null after logging why it can't be used.
function testKey() {
  const pk = (process.env.STRIPE_PUBLISHABLE_KEY || '').trim();
  const sk = (process.env.STRIPE_SECRET_KEY || '').trim();
  if (pk.startsWith('pk_live') || sk.startsWith('sk_live')) {
    console.error('Stripe LIVE key found. VendeAI is sandbox-only; refusing to take payments.');
    return null;
  }
  if (!pk.startsWith('pk_test_') || !sk.startsWith('sk_test_')) {
    console.error('STRIPE_PUBLISHABLE_KEY / STRIPE_SECRET_KEY are missing or are not test keys (pk_test_ / sk_test_).');
    return null;
  }
  return sk;
}

async function stripe(sk, method, path, form) {
  const res = await fetch('https://api.stripe.com/v1/' + path, {
    method,
    headers: { Authorization: 'Bearer ' + sk, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: form ? new URLSearchParams(form) : undefined,
    signal: AbortSignal.timeout(TIMEOUT_MS)
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((body.error && body.error.message) || 'Stripe error ' + res.status);
  return body;
}

// The signed-in seller's id from their Supabase session token, or null (demo mode, signed out, Supabase down).
async function accountId(request) {
  const url = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, '');
  const key = (process.env.SUPABASE_PUBLISHABLE_KEY || '').trim();
  const token = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!url || !key || !token) return null;
  try {
    const res = await fetch(url + '/auth/v1/user', { headers: { apikey: key, Authorization: 'Bearer ' + token }, signal: AbortSignal.timeout(5000) });
    const user = res.ok ? await res.json() : null;
    return user && user.id && !user.is_anonymous ? user.id : null;
  } catch { return null; }
}

export async function POST(request) {
  const sk = testKey();
  if (!sk) return json(503, { error: 'not_ready' });
  if (tooMany(request)) return json(429, { error: 'limit' });
  let input;
  try { input = await request.json(); } catch { return json(400, { error: 'bad_request' }); }
  const tier = TIERS[input && input.tier];
  if (!tier) return json(400, { error: 'bad_tier' });
  const lang = LOCALES[input.lang] ? input.lang : 'es';
  const currency = input.lang !== 'en' && COUNTRY_CURRENCY[input.country] || 'usd';
  const origin = new URL(request.url).origin;
  // Whose payment this is, checked with Supabase, so the webhook can save the plan on that account.
  const userId = await accountId(request);
  const who = userId ? { client_reference_id: userId, 'metadata[user_id]': userId, 'subscription_data[metadata][user_id]': userId } : {};
  try {
    const session = await stripe(sk, 'POST', 'checkout/sessions', {
      ...who,
      mode: 'subscription',
      'line_items[0][quantity]': '1',
      'line_items[0][price_data][currency]': currency,
      'line_items[0][price_data][unit_amount]': String(PRICES[currency][input.tier - 1]),
      'line_items[0][price_data][recurring][interval]': 'month',
      'line_items[0][price_data][product_data][name]': tier.name,
      'metadata[tier]': String(input.tier),
      'metadata[lang]': lang,
      'subscription_data[metadata][tier]': String(input.tier),
      locale: LOCALES[lang],
      success_url: `${origin}/pago/exito.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/pago/cancelado.html`
    });
    return json(200, { url: session.url });
  } catch (e) {
    console.error('Stripe checkout failed:', e.message);
    return json(502, { error: 'down' });
  }
}

export async function GET(request) {
  const sk = testKey();
  if (!sk) return json(503, { error: 'not_ready' });
  const id = new URL(request.url).searchParams.get('session_id') || '';
  if (!/^cs_test_[A-Za-z0-9]+$/.test(id)) return json(400, { error: 'bad_session' });
  try {
    const s = await stripe(sk, 'GET', 'checkout/sessions/' + id);
    const meta = s.metadata || {};
    const paid = s.status === 'complete' && s.payment_status === 'paid';
    const tier = Number(meta.tier) || null;
    if (paid && TIERS[tier] && !meta.receipt_sent) await sendReceipt(sk, s, tier);
    // Only what the page needs; never the buyer's email or card details.
    return json(200, { paid, tier });
  } catch (e) {
    console.error('Stripe session check failed:', e.message);
    return json(502, { error: 'down' });
  }
}

// Receipt by email, once per payment. A failure is only logged: the seller still sees "¡Pago recibido!".
async function sendReceipt(sk, s, tier) {
  const t = TIERS[tier];
  // What Stripe actually charged, in its own currency.
  const cur = CURRENCY_TEXT[s.currency] ? s.currency : 'usd';
  const minor = Number.isInteger(s.amount_total) ? s.amount_total : PRICES[cur][tier - 1];
  const mail = receiptEmail(s.metadata.lang, t.name.replace('VendeAI ', ''), priceWords(cur, minor), CURRENCY_TEXT[cur]);
  const sent = await sendEmail(Object.assign({ to: s.customer_details && s.customer_details.email }, mail));
  if (sent) await stripe(sk, 'POST', 'checkout/sessions/' + s.id, { 'metadata[receipt_sent]': new Date().toISOString() })
    .catch(e => console.error('Could not mark the receipt as sent:', e.message));
}
