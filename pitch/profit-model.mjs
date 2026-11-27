// VendeAI profit over time, Peru years 1-5. Run: node pitch/profit-model.mjs
// Every input is at the top, with where it comes from. "ASSUMPTION" = no data yet; the Peru pilot measures it.
const FX = 3.5;                                  // soles per US$ (team estimate 3.4-3.6, pitch/pricing.md)
const IGV = 0.18, CARD_FEE = 0.05;               // ASSUMPTION: 18% IGV inside the price; ~5% card fees (research/unit-economics)
const PRICE = { 1: 19.90, 2: 34.90, 3: 69.90 };  // soles a month (pitch/pricing.md)
const MIX = { 1: 0.40, 2: 0.45, 3: 0.15 };       // ASSUMPTION: share of payers on Standard / Medium / Business
const net = s => s / FX / (1 + IGV) - (s / FX) * CARD_FEE;
const NET_PER_PAYER = Object.keys(PRICE).reduce((a, k) => a + MIX[k] * net(PRICE[k]), 0);

// AI + hosting cost per active seller a month, US$ (research/unit-economics-gemini-vendeai.md, section 3).
// Paid sellers record more, so ASSUMPTION: 2x the text use of a free seller, plus ~40 voice notes and ~20 questions.
const COST = {
  'Flash (2027 price)': { free: 0.44 + 0.02, paid: 0.41 * 2 + 0.03 + 0.07 + 0.01 },
  'Flash-Lite':         { free: 0.14 + 0.004, paid: 0.11 * 2 + 0.03 + 0.02 + 0.005 },
  // Split by job (same research, section 2): reading sales = $0.216 on Flash 2027 / $0.059 on Lite a month;
  // daily tips (advice) = $0.194 Flash / $0.053 Lite; hosting $0.03; voice on Lite; ~20 questions on Flash ~$0.01.
  'Mixed: Lite for sales/voice, Flash for tips + questions': { free: 0.059 + 0.194 + 0.03 + 0.004, paid: 0.059 * 2 + 0.194 + 0.03 + 0.02 + 0.01 },
  'Mixed, and free tips written by the app (no AI)':        { free: 0.059 + 0.03 + 0.004, paid: 0.059 * 2 + 0.194 + 0.03 + 0.02 + 0.01 }
};
const TRIAL_MONTHS = 0.5;                        // 14-day trial: half a month of paid-level use per sign-up
// Fixed costs a month, US$. ASSUMPTION (check each provider's current price): Vercel Pro 20, Supabase Pro 25,
// Resend 20, a paid weather plan ~30, domain ~2 = ~100; more once the database and emails grow.
const fixed = actives => actives < 5000 ? 100 : actives < 20000 ? 250 : 600;

const SIGNUPS = [1000, 3000, 6000, 15000, 25000];   // a month, by year (pitch/market-size.md, base case; years 4-5 add other countries)
const SCEN = {
  conservative: { su: 0.5, conv: 0.02 },
  base:         { su: 1,   conv: 0.04 },
  optimistic:   { su: 2,   conv: 0.08 }
};
const CHURN_PAID = 0.08;                         // a month (pitch/market-size.md)
const CHURN_FREE = 0.20;                         // ASSUMPTION: free sellers who stop using the app each month

function run(s, model) {
  let payers = 0, free = 0, cum = 0, breakEven = null;
  const years = [];
  for (let m = 1; m <= 60; m++) {
    const su = SIGNUPS[Math.ceil(m / 12) - 1] * s.su;
    payers = payers * (1 - CHURN_PAID) + su * s.conv;
    free = free * (1 - CHURN_FREE) + su * (1 - s.conv);
    const rev = payers * NET_PER_PAYER;
    const ai = payers * COST[model].paid + free * COST[model].free + su * TRIAL_MONTHS * COST[model].paid;
    const profit = rev - ai - fixed(payers + free);
    cum += profit;
    if (breakEven === null && cum > 0 && m > 1) breakEven = m;
    if (m % 12 === 0) years.push({ year: m / 12, payers: Math.round(payers), free: Math.round(free), rev: rev * 12, ai: ai * 12, fixed: fixed(payers + free) * 12, profit: profit * 12, margin: profit / rev, cum, perSignup: profit / su });
  }
  return { years, breakEven };
}

const f = v => (v < 0 ? '-' : '') + '$' + Math.abs(Math.round(v)).toLocaleString('en-US');
console.log(`Net revenue per payer a month: $${NET_PER_PAYER.toFixed(2)} (mix 40/45/15, after IGV and card fees)\n`);
for (const model of Object.keys(COST)) for (const [name, s] of Object.entries(SCEN)) {
  const { years, breakEven } = run(s, model);
  console.log(`== ${model}, ${name} (sign-ups x${s.su}, conversion ${s.conv * 100}%) — cumulative break-even: ${breakEven ? 'month ' + breakEven : 'not in 5 years'}`);
  console.log('Year  Payers  Free active  Revenue/yr   AI+hosting  Fixed     Profit/yr (Dec run-rate)  Margin  Cumulative   Profit per sign-up');
  for (const y of years) console.log(`${y.year}     ${String(y.payers).padEnd(8)}${String(y.free).padEnd(13)}${f(y.rev).padEnd(13)}${f(y.ai).padEnd(12)}${f(y.fixed).padEnd(10)}${f(y.profit).padEnd(26)}${(y.margin * 100).toFixed(0).padStart(4)}%  ${f(y.cum).padEnd(13)}$${y.perSignup.toFixed(2)}`);
  console.log('');
}
