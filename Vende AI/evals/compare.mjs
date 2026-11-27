// Runs every eval case on two Gemini models and compares pass/fail and cost per case.
// The app is not changed: this loads a temporary copy of api/ai.js with only the model name swapped,
// reads the token counts from that copy's usage log, and deletes the copy when done.
// Usage, from the "Vende AI" folder:  node evals/compare.mjs [modelA] [modelB] [id prefix, e.g. sale-]
//   default: gemini-3.5-flash (current) vs gemini-3.5-flash-lite (cheaper)
// Saves evals/results/compare-<date>.md. Each case is one call per model (free tier: about 20 a day per model).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { runCheck, answerOf } from './checks.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..');
try { process.loadEnvFile(path.join(ROOT, '.env.local')); } catch { /* checked below */ }
if (!process.env.GEMINI_API_KEY) { console.error('GEMINI_API_KEY is missing from .env.local: nothing to run.'); process.exit(1); }

// Same prices as tools/ai-cost.mjs (Google's pricing page, read 2026-11-26), USD per 1M tokens.
// gemini-3.5-flash is not on the page, so it is priced as gemini-3.6-flash until Dec 31, 2026.
const PRICES = {
  'gemini-3.5-flash': { input: 0.75, output: 3.75, cached: 0.075 },
  'gemini-3.5-flash-lite': { input: 0.30, output: 2.50, cached: 0.03 }
};
const MODELS = [process.argv[2] || 'gemini-3.5-flash', process.argv[3] || 'gemini-3.5-flash-lite'];
const cost = (u, m) => {
  const p = PRICES[m];
  if (!p || !u || !Number.isFinite(u.input_tokens)) return null;
  const cached = u.cached_tokens || 0;
  return ((u.input_tokens - cached) * p.input + cached * p.cached + ((u.output_tokens || 0) + (u.thinking_tokens || 0)) * p.output) / 1e6;
};

const ONLY = process.argv[4] || '';
const cases = JSON.parse(fs.readFileSync(path.join(HERE, 'cases.json'), 'utf8')).cases.filter(c => c.id.startsWith(ONLY));
const src = fs.readFileSync(path.join(ROOT, 'api', 'ai.js'), 'utf8');
const tmpDir = path.join(HERE, '.compare');
fs.mkdirSync(tmpDir, { recursive: true });

const results = {};   // results[caseId][model] = { pass, reason, cost, tokens }
try {
  for (const model of MODELS) {
    const log = path.join(tmpDir, `usage-${model}.jsonl`);
    fs.rmSync(log, { force: true });
    const copy = src
      .replace(/const MODEL = '[^']+';/, `const MODEL = '${model}';`)
      .replace("new URL('../logs/ai-usage.jsonl', import.meta.url)", `new URL('${pathToFileURL(log).href}')`)
      .replace("new URL('../logs/', import.meta.url)", `new URL('${pathToFileURL(tmpDir + path.sep).href}')`)
      .replace("from '@google/genai'", `from '${pathToFileURL(path.join(ROOT, 'node_modules', '@google', 'genai', 'dist', 'node', 'index.mjs')).href}'`);
    if (!copy.includes(`const MODEL = '${model}';`)) throw new Error('could not set the model in the copy of api/ai.js');
    const file = path.join(tmpDir, `ai-${model}.mjs`);
    fs.writeFileSync(file, copy);
    const { POST } = await import(pathToFileURL(file).href);
    for (const k of cases) {
      const before = fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n').filter(Boolean).length : 0;
      let pass = false, reason;
      try {
        const res = await POST(new Request('http://localhost/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.assign({ task: k.task }, k.input)) }));
        const body = await res.json();
        if (!res.ok) reason = `AI call failed: ${body.error || res.status}`;
        else {
          const fails = k.checks.map(c => runCheck(c, answerOf(k.task, body), k.input)).filter(Boolean);
          pass = !fails.length;
          reason = pass ? 'all checks passed' : fails.join('; ');
        }
      } catch (e) { reason = `script error: ${String(e && e.message).slice(0, 120)}`; }
      const lines = fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n').filter(Boolean) : [];
      const usage = lines.length > before ? JSON.parse(lines[lines.length - 1]) : null;
      (results[k.id] = results[k.id] || {})[model] = { pass, reason, cost: cost(usage, model), usage };
      console.log(`${model}  ${pass ? 'PASS' : 'FAIL'}  ${k.id}  ${reason}`);
    }
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });   // the temporary copies and their logs
}

const usd = v => v == null ? 'n/a' : '$' + v.toFixed(6);
const day = new Date().toISOString().slice(0, 10);
const esc = s => String(s).replace(/\|/g, '\\|');
let md = `# Model comparison, ${day}\n\n| Case | ${MODELS.map(m => `${m}: result | ${m}: cost`).join(' | ')} | Notes |\n|---|${MODELS.map(() => '---|---').join('|')}|---|\n`;
for (const k of cases) {
  const r = results[k.id] || {};
  const notes = MODELS.map(m => r[m] && !r[m].pass ? `${m}: ${r[m].reason}` : '').filter(Boolean).join('; ');
  md += `| ${k.id} | ${MODELS.map(m => r[m] ? `${r[m].pass ? 'PASS' : 'FAIL'} | ${usd(r[m].cost)}` : 'not run | n/a').join(' | ')} | ${esc(notes)} |\n`;
}
for (const m of MODELS) {
  const list = cases.map(k => results[k.id] && results[k.id][m]).filter(Boolean);
  const passed = list.filter(x => x.pass).length, priced = list.filter(x => x.cost != null);
  const avg = priced.length ? priced.reduce((a, x) => a + x.cost, 0) / priced.length : null;
  md += `\n**${m}:** ${passed} of ${list.length} passed; average cost per case ${usd(avg)}${avg != null ? ` ($${(avg * 1000).toFixed(4)} per 1,000)` : ''}`;
}
md += '\n';
fs.mkdirSync(path.join(HERE, 'results'), { recursive: true });
const out = path.join(HERE, 'results', `compare-${ONLY ? ONLY.replace(/[^a-z0-9]+/gi, "") + "-" : ""}${day}.md`);
fs.writeFileSync(out, md);
console.log('\n' + md + `\nSaved ${path.relative(ROOT, out)}`);
