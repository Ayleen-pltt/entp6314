// Prints what VendeAI's AI calls cost, from the usage log written by api/ai.js.
// Usage, from the "Vende AI" folder:
//   node tools/ai-cost.mjs                 reads logs/ai-usage.jsonl (calls made on this computer)
//   node tools/ai-cost.mjs vercel-logs.txt reads lines starting "[ai-usage]" copied from Vercel's function logs
// The log holds numbers only (feature, model, token counts), never the seller's text.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Gemini prices, USD per 1 million tokens, paid "Standard" tier.
// Source: https://ai.google.dev/gemini-api/docs/pricing (redirects to aistudio.google.com/docs/pricing), read 2026-11-26.
// Output price includes thinking tokens. Audio input costs the same as text on these models.
// Recheck this table whenever the pricing page changes.
const PRICES = {
  'gemini-3.6-flash':      { input: 0.75, output: 3.75, cached: 0.075, note: 'until Dec 31, 2026' },
  'gemini-3.6-flash@2027': { input: 1.50, output: 7.50, cached: 0.15,  note: 'from Jan 1, 2027' },
  'gemini-3.8-flash':      { input: 0.75, output: 3.75, cached: 0.075, note: 'until Dec 31, 2026' },
  'gemini-3.5-flash-lite': { input: 0.30, output: 2.50, cached: 0.03,  note: '' }
};
// gemini-3.5-flash (the model api/ai.js uses) is not on the pricing page. We price it like 3.6 Flash, the closest
// listed Flash model, and say so in the report. Check the exact price in Google AI Studio > Billing.
const STAND_IN = { 'gemini-3.5-flash': 'gemini-3.6-flash' };

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = process.argv[2] ? path.resolve(process.argv[2]) : path.join(ROOT, 'logs', 'ai-usage.jsonl');
if (!fs.existsSync(file)) { console.log(`No usage log yet at ${path.relative(process.cwd(), file)}. Make a few AI calls (the app on the dev server, or node evals/run.mjs) and run this again.`); process.exit(0); }

const rows = fs.readFileSync(file, 'utf8').split(/\r?\n/).map(l => {
  const i = l.indexOf('{');
  if (i < 0 || (i > 0 && !l.includes('[ai-usage]'))) return null;
  try { return JSON.parse(l.slice(i)); } catch { return null; }
}).filter(r => r && r.feature);
if (!rows.length) { console.log('The log has no AI calls yet.'); process.exit(0); }

const costOf = (r, priceKey) => {
  const p = PRICES[priceKey];
  const cached = r.cached_tokens || 0, input = Math.max(0, (r.input_tokens || 0) - cached);
  return (input * p.input + cached * p.cached + ((r.output_tokens || 0) + (r.thinking_tokens || 0)) * p.output) / 1e6;
};
const avg = (list, k) => list.length ? list.reduce((a, r) => a + (r[k] || 0), 0) / list.length : 0;
const usd = v => v < 0.01 ? '$' + v.toFixed(6) : '$' + v.toFixed(4);
const pad = (s, n) => String(s).padEnd(n);

const ok = rows.filter(r => r.ok && Number.isFinite(r.input_tokens));
const failed = rows.length - ok.length;
const first = rows[0].at, last = rows[rows.length - 1].at;
console.log(`AI usage from ${path.relative(process.cwd(), file)}: ${rows.length} calls (${ok.length} answered, ${failed} failed or timed out), ${first.slice(0, 16)} to ${last.slice(0, 16)}\n`);

const models = [...new Set(ok.map(r => r.model))];
for (const model of models) {
  const priceKey = PRICES[model] ? model : STAND_IN[model];
  if (!priceKey) { console.log(`${model}: no price known; add it to PRICES in tools/ai-cost.mjs.\n`); continue; }
  const mine = ok.filter(r => r.model === model);
  console.log(`Model ${model}` + (priceKey !== model ? ` (not on Google's pricing page: priced as ${priceKey}, ${PRICES[priceKey].note})` : ''));
  const groups = [['all features', mine], ...[...new Set(mine.map(r => r.feature))].sort().map(f => [f, mine.filter(r => r.feature === f)])];
  console.log(pad('Feature', 14) + pad('Calls', 7) + pad('Avg in', 9) + pad('Avg out', 9) + pad('Avg think', 11) + pad('Avg cached', 12) + pad('Cost/call', 13) + 'Per 1,000 calls');
  for (const [name, list] of groups) {
    const c = list.reduce((a, r) => a + costOf(r, priceKey), 0) / list.length;
    console.log(pad(name, 14) + pad(list.length, 7) + pad(Math.round(avg(list, 'input_tokens')), 9) + pad(Math.round(avg(list, 'output_tokens')), 9)
      + pad(Math.round(avg(list, 'thinking_tokens')), 11) + pad(Math.round(avg(list, 'cached_tokens')), 12) + pad(usd(c), 13) + usd(c * 1000));
  }
  // The same calls at other prices, to compare.
  const all = mine.reduce((a, r) => a + costOf(r, priceKey), 0) / mine.length;
  console.log('\nSame calls at other prices (cost per 1,000 calls):');
  for (const k of Object.keys(PRICES)) {
    const c = mine.reduce((a, r) => a + costOf(r, k), 0) / mine.length;
    console.log('  ' + pad(k + (PRICES[k].note ? ` (${PRICES[k].note})` : ''), 46) + usd(c * 1000) + (k === priceKey ? '  <- used above' : `  (${(c / all * 100).toFixed(0)}% of above)`));
  }
  console.log('');
}
if (failed) console.log(`${failed} failed call(s) have no token counts and are not priced (Google returned an error or the call timed out).`);
console.log('Prices: Google Gemini API pricing page, read 2026-11-26. Recheck before using these numbers in the pitch.');
