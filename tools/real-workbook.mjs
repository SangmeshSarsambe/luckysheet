// Loads the real workbook (data/sheets/*.json from tools/split-workbook.mjs) into one
// engine build, recalculates everything, compares with the values saved in the file,
// times a few edits and writes all formula values to a dump for cross-build diffing.
// Usage: node --max-old-space-size=12000 tools/real-workbook.mjs <bundle.js> <dump.json>
import fs from 'node:fs';
import { loadEngine } from '../test/harness.mjs';

const [bundle = 'dist/luckysheet.umd.js', dumpFile = 'data/dump.json'] = process.argv.slice(2);
const dir = 'data/sheets';
const eng = loadEngine(bundle);
if (process.env.LS_NO_PRUNE) eng.I.me.skipUnchangedDependents = false;
const { p, h, ve, ne } = eng.I;
const ms = t => (performance.now() - t).toFixed(0).padStart(8) + ' ms';
const log = (label, t) => console.log(label.padEnd(46), ms(t));

let t = performance.now();
const summary = JSON.parse(fs.readFileSync(`${dir}/summary.json`, 'utf8'));
const files = summary.map(s => JSON.parse(fs.readFileSync(`${dir}/${s.file}`, 'utf8')));
log('parse per-sheet JSON', t);

t = performance.now();
h.luckysheetfile = files;
for (const sh of files) {
  sh.index = String(sh.index);
  if (Array.isArray(sh.calcChain)) sh.calcChain.forEach(c => { if (c && typeof c === 'object') c.index = String(c.index); });
  sh.data = ve.buildGridData(sh);
  sh.load = '1';
}
h.currentSheetIndex = files[0].index;
h.flowdata = files[0].data;
h.config = files[0].config || {};
ne.allowUpdate = false;
log('build grids (celldata -> 2D arrays)', t);

// saved values of every formula cell
const saved = new Map();
let nFormulas = 0;
files.forEach(sh => sh.data.forEach((row, r) => row && row.forEach((cell, c) => {
  if (cell && cell.f != null) { nFormulas++; saved.set(`${sh.name}!${r}_${c}`, cell.v); }
})));
console.log('formula cells:', nFormulas, ' calcChain entries:', files.reduce((a, s) => a + (s.calcChain ? s.calcChain.length : 0), 0));

t = performance.now();
p.execFunctionGroup(undefined, undefined, undefined, undefined, undefined, false, undefined, true);
log('FULL RECALC (forced)', t);
t = performance.now();
p.groupValuesRefresh();
p.execFunctionGlobalData = null;
log('write results back', t);
t = performance.now();
p._dependencyGet && p._dependencyGet();
log('dependency index ready', t);

const norm = v => (typeof v === 'number' ? +v.toPrecision(10) : v == null ? '' : v);
const dump = {};
let same = 0, diff = 0;
const diffs = [];
files.forEach(sh => sh.data.forEach((row, r) => row && row.forEach((cell, c) => {
  if (cell && cell.f != null) {
    const k = `${sh.name}!${r}_${c}`;
    dump[k] = cell.v;
    const a = norm(saved.get(k)), b = norm(cell.v);
    if (a === b || String(a) === String(b)) same++;
    else { diff++; if (diffs.length < 400) diffs.push({ k, f: String(cell.f).slice(0, 110), saved: saved.get(k), now: cell.v }); }
  }
})));
console.log(`vs values saved in file: same=${same} different=${diff}`);
const byFn = {};
for (const d of diffs) { const m = d.f.match(/[A-Za-z][A-Za-z0-9.]*(?=\()/); const key = (m ? m[0].toUpperCase() : 'plain') + ' -> ' + (typeof d.now === 'string' && d.now[0] === '#' ? d.now : typeof d.now); byFn[key] = (byFn[key] || 0) + 1; }
console.log('first differences by leading function (sample of up to 400):', JSON.stringify(byFn));
diffs.slice(0, 8).forEach(d => console.log('  ', d.k, d.f, '| saved:', JSON.stringify(d.saved), '| now:', JSON.stringify(d.now)));

// ---- edits ----
function edit(sheetName, r, c, v) {
  const sh = files.find(s => s.name === sheetName);
  const cell = sh.data[r][c];
  if (cell && typeof cell === 'object') { cell.v = v; cell.m = String(v); } else sh.data[r][c] = { v, m: String(v) };
  const t0 = performance.now();
  p.execFunctionGroup(r, c, v, sh.index);
  const n = p.groupValuesRefreshData.length;
  p.groupValuesRefresh();
  p.execFunctionGlobalData = null;
  console.log(`edit ${sheetName}!R${r + 1}C${c + 1}`.padEnd(46), ms(t0), ` recalculated: ${n}`);
}
// pick plain numeric input cells that formulas read
function pickInput(sheetName, minRow) {
  const sh = files.find(s => s.name === sheetName);
  for (let r = minRow; r < sh.data.length; r++) for (let c = 5; c < sh.data[r].length; c++) {
    const cell = sh.data[r][c];
    if (cell && cell.f == null && typeof cell.v === 'number') return [r, c, cell.v];
  }
  return null;
}
for (const [name, minRow] of [['Forecast', 100], ['Actuals', 100], ['Forecast', 1500], ['Actuals', 1500], ['Monthly Summary', 10]]) {
  const pk = pickInput(name, minRow);
  if (pk) edit(name, pk[0], pk[1], pk[2] + 1);
}
files.forEach(sh => sh.data.forEach((row, r) => row && row.forEach((cell, c) => { if (cell && cell.f != null) dump[`${sh.name}!${r}_${c}`] = cell.v; })));
fs.writeFileSync(dumpFile, JSON.stringify(dump));
console.log('builds:', eng.window.__depBuildCount, 'fallbacks:', eng.window.__depFallbackPath, ' heap MB:', (process.memoryUsage().heapUsed / 1e6).toFixed(0));
