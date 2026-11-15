// One-time conversion (already applied; kept for the record): turns the concatenated
// "parts" (all sharing one function scope) into real ES modules in src/modules and
// src/engine. For every file it adds `import { ... } from '...'` for each top-level
// name it uses from another file and `export { ... }` for each name another file uses.
// The code inside the files is not changed. Run from the repo root BEFORE src/parts is removed.
import fs from 'node:fs';
import path from 'node:path';
import { analyzeBundle } from './esm-analyze.mjs';

const a = analyzeBundle();
const { parts, bindings } = a;
const NL = '\r\n';
const outPath = (p) => p.file.startsWith('../engine/') ? 'src/engine/' + p.file.slice('../engine/'.length) : 'src/modules/' + p.file;
const header = parts[0], footer = parts[parts.length - 1];
if (!header.text.startsWith('var luckysheet = (() => {')) throw new Error('unexpected header');
if (!/return lv\(\);/.test(footer.text)) throw new Error('unexpected footer');

// names every file must be able to import
const uses = parts.map(() => new Map());    // part -> Map(declPart -> Set(names))
const exported = parts.map(() => new Set());
for (const b of bindings.values()) for (const r of b.refs) {
  if (r.part === b.part) continue;
  if (!uses[r.part].has(b.part)) uses[r.part].set(b.part, new Set());
  uses[r.part].get(b.part).add(b.name);
  exported[b.part].add(b.name);
}
// extra exports needed by the entry files
const need = ['lv', 'p', 'h', 'me', 've', 'ne', 'we', 'nr', 'Ye', 'Ft', 't1', 'll', 'xt', 'lsState', 'lsResetCaches'];
for (const n of need) { const b = bindings.get(n); if (!b) throw new Error('missing binding ' + n); exported[b.part].add(n); }

const rel = (from, to) => { let r = path.relative(path.dirname(from), to).replace(/\\/g, '/'); return r.startsWith('.') ? r : './' + r; };
fs.mkdirSync('src/modules', { recursive: true });
const order = [];
parts.forEach((p, i) => {
  if (p === footer) return;
  let text = p.text;
  if (p === header) text = text.slice(text.indexOf('\n') + 1);       // drop "var luckysheet = (() => {"
  const out = outPath(p);
  const imports = [...uses[i].entries()].sort((x, y) => x[0] - y[0]).map(([dp, names]) =>
    `import { ${[...names].sort().join(', ')} } from ${JSON.stringify(rel(out, outPath(parts[dp])))};`);
  const exp = [...exported[i]].sort();
  const pieces = [];
  if (imports.length) pieces.push(imports.join(NL) + NL + NL);
  pieces.push(text.endsWith('\n') ? text : text + NL);
  if (exp.length) pieces.push(NL + `export { ${exp.join(', ')} };` + NL);
  fs.writeFileSync(out, Buffer.from(pieces.join(''), 'latin1'));
  order.push(out);
});

// entry files
const imp = (name) => `import { ${name} } from ${JSON.stringify(rel('src/index.js', outPath(parts[bindings.get(name).part])))};`;
fs.writeFileSync('src/index.js', [
  '// Entry point. Importing the modules only declares things; calling lv() runs the',
  '// start-up code of every module in dependency order and returns the public API',
  '// object, which the build exposes as the global `luckysheet`.',
  imp('lv'),
  '',
  'export default lv();',
  '',
].join('\n'));
fs.writeFileSync('src/index.hooks.js', [
  '// Test-only entry: same as index.js, plus luckysheet.__internals so the test harness',
  '// and the browser tests can reach the engine. Never ship the build made from this file.',
  ...['lv', 'p', 'h', 'me', 've', 'ne', 'we', 'nr', 'Ye', 'Ft', 't1', 'll', 'xt', 'lsState', 'lsResetCaches'].map(imp),
  '',
  'const api = lv();',
  'api.__internals = {',
  '  get p() { return p; }, get h() { return h; }, get me() { return me; }, get ve() { return ve; },',
  '  get ne() { return ne; }, get we() { return we; }, get dropCell() { return ll; }, get selection() { return xt; },',
  '  nr, Ye, Ft, initFunctions: t1, lsState, lsResetCaches,',
  '};',
  'export default api;',
  '',
].join('\n'));
fs.writeFileSync('src/modules/order.json', JSON.stringify(order, null, 1) + '\n');
console.log('modules written:', order.length);
