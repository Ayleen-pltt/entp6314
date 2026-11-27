// The code checks used by evals/run.mjs and evals/compare.mjs. Each returns null when it passes,
// or a one-line reason when it fails.
const get = (obj, p) => p.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
const numbersIn = text => (String(text).match(/\d+(?:[.,]\d{1,2})?/g) || []).map(x => parseFloat(x.replace(',', '.')));
const inputText = inp => [inp.question, inp.text, ...(inp.records || []).map(r => r.text)].filter(Boolean).join(' ');

export function runCheck(c, out, input) {
  const v = get(out, c.path);
  switch (c.type) {
    case 'equals': return v === c.value ? null : `${c.path} is ${JSON.stringify(v)}, expected ${JSON.stringify(c.value)}`;
    case 'includes_any': return Array.isArray(v) && c.values.some(x => v.includes(x)) ? null : `${c.path} ${JSON.stringify(v)} has none of ${JSON.stringify(c.values)}`;
    case 'empty': return (Array.isArray(v) ? v.length === 0 : !String(v ?? '').trim()) ? null : `${c.path} should be empty but is ${JSON.stringify(v)}`;
    case 'contains': return String(v ?? '').toLowerCase().includes(String(c.value).toLowerCase()) ? null : `${c.path} does not mention "${c.value}"`;
    case 'not_contains': return String(v ?? '').toLowerCase().includes(String(c.value).toLowerCase()) ? `${c.path} mentions "${c.value}"` : null;
    case 'between': return Number.isFinite(v) && v >= c.min && v <= c.max ? null : `${c.path} is ${JSON.stringify(v)}, expected ${c.min} to ${c.max}`;
    case 'numbers_from_input': {
      const known = numbersIn(inputText(input));
      const extra = numbersIn(v ?? '').filter(n => !known.includes(n));
      return extra.length ? `${c.path} has numbers not in the input: ${extra.join(', ')}` : null;
    }
    default: return `unknown check type "${c.type}"`;
  }
}

// The part of the API answer each task's checks look at.
export const answerOf = (task, body) => task === 'ask' ? body.answer : task === 'sale' ? body.sale : task === 'plan' ? body.plan : body;
