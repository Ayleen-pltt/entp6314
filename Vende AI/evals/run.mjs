// Runs every case in evals/cases.json through the real AI function (api/ai.js, real Gemini),
// applies its checks, and saves evals/results/<today>.md with a table and the pass rate.
// Usage, from the "Vende AI" folder:  node evals/run.mjs            (all cases)
//                                     node evals/run.mjs ask-       (only ids starting with "ask-")
// Needs GEMINI_API_KEY in .env.local. Every case is one Gemini call: the free tier allows about 20 a day.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..');
try { process.loadEnvFile(path.join(ROOT, '.env.local')); } catch { /* checked below */ }
if (!process.env.GEMINI_API_KEY) { console.error('GEMINI_API_KEY is missing from .env.local: nothing to run.'); process.exit(1); }

const { POST } = await import('../api/ai.js');
const { cases } = JSON.parse(fs.readFileSync(path.join(HERE, 'cases.json'), 'utf8'));
const only = process.argv[2] || '';
const todo = cases.filter(c => c.id.startsWith(only));

import { runCheck, answerOf } from './checks.mjs';

const rows = [];
for (const k of todo) {
  const req = new Request('http://localhost/api/ai', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.assign({ task: k.task }, k.input))
  });
  let pass = false, reason;
  try {
    const res = await POST(req);
    const body = await res.json();
    if (!res.ok) reason = `AI call failed: ${body.error || res.status} (not a judgment on the answer; run again later)`;
    else {
      const out = answerOf(k.task, body);
      const fails = k.checks.map(c => runCheck(c, out, k.input)).filter(Boolean);
      pass = fails.length === 0;
      reason = pass ? `all ${k.checks.length} checks passed` : fails.join('; ');
      if (!pass) reason += ` | answer: ${JSON.stringify(out).slice(0, 200)}`;
    }
  } catch (e) {
    reason = `script error: ${String(e && e.message).slice(0, 150)}`;
  }
  rows.push({ id: k.id, pass, reason });
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${k.id}  ${reason}`);
}

const passed = rows.filter(r => r.pass).length;
const rate = rows.length ? Math.round(passed / rows.length * 100) : 0;
const day = new Date().toISOString().slice(0, 10);
const esc = s => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ');
const md = `# VendeAI evals, ${day}\n\nModel: see \`MODEL\` in \`api/ai.js\`. Cases: \`evals/cases.json\`${only ? ` (only ids starting with "${only}")` : ''}.\n\n`
  + `| Case | Result | Reason |\n|---|---|---|\n`
  + rows.map(r => `| ${esc(r.id)} | ${r.pass ? 'PASS' : 'FAIL'} | ${esc(r.reason)} |`).join('\n')
  + `\n\n**Pass rate: ${passed} of ${rows.length} (${rate}%)**\n`;
fs.mkdirSync(path.join(HERE, 'results'), { recursive: true });
const file = path.join(HERE, 'results', `${day}.md`);
fs.writeFileSync(file, md);
console.log(`\nPass rate: ${passed}/${rows.length} (${rate}%). Saved ${path.relative(ROOT, file)}`);
