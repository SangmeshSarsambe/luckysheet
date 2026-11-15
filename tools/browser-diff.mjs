// Compares the per-step formula dumps of two browser-test runs.
// Usage: node --max-old-space-size=8000 tools/browser-diff.mjs [data/browser-orig.json] [data/browser-new.json]
import fs from 'node:fs';
const [fa = 'data/browser-orig.json', fb = 'data/browser-new.json'] = process.argv.slice(2);
const a = JSON.parse(fs.readFileSync(fa, 'utf8')), b = JSON.parse(fs.readFileSync(fb, 'utf8'));
let bad = 0;
const tb = Object.fromEntries(b.steps.map(s => [s.name, s]));
for (const s of a.steps) {
  const x = a.dumps[s.name], y = b.dumps[s.name] || {};
  let same = 0, diff = 0; const ex = [];
  for (const k in x) { const u = x[k], v = y[k]; if (u === v || (typeof u === 'number' && typeof v === 'number' && Math.abs(u - v) <= 1e-9 * Math.max(1, Math.abs(u))) || JSON.stringify(u) === JSON.stringify(v)) same++; else { diff++; ex.length < 3 && ex.push([k, u, v]); } }
  const extra = Object.keys(y).filter(k => !(k in x)).length;
  bad += diff + extra;
  const t = tb[s.name] || {};
  console.log(s.name.padEnd(38), `orig ${String(s.ms).padStart(6)} ms  new ${String(t.ms).padStart(6)} ms `, 'same', same, 'diff', diff, extra ? 'onlyNew ' + extra : '', ex.length ? JSON.stringify(ex) : '', t.err && t.err !== s.err ? 'NEW ERR ' + t.err : '');
}
console.log(bad ? `DIFFERENCES: ${bad}` : 'all steps identical');
