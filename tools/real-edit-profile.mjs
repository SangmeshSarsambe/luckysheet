// Loads the real workbook headless and CPU-profiles repeated edits of one input cell.
// Usage: node --max-old-space-size=12000 tools/real-edit-profile.mjs [sheet=Actuals] [repeats=6] [bundle]
import fs from 'node:fs';
import inspector from 'node:inspector';
import { loadEngine } from '../test/harness.mjs';

const [sheetName = 'Actuals', repeats = '6', bundle = 'dist/luckysheet.umd.hooks.js'] = process.argv.slice(2);
const eng = loadEngine(bundle);
const { p, h, ve, ne } = eng.I;
const dir = 'data/sheets';
const files = JSON.parse(fs.readFileSync(`${dir}/summary.json`, 'utf8')).map(s => JSON.parse(fs.readFileSync(`${dir}/${s.file}`, 'utf8')));
h.luckysheetfile = files;
for (const sh of files) {
  sh.index = String(sh.index);
  if (Array.isArray(sh.calcChain)) sh.calcChain.forEach(c => { if (c && typeof c === 'object') c.index = String(c.index); });
  sh.data = ve.buildGridData(sh); sh.load = '1';
}
h.currentSheetIndex = files[0].index; h.flowdata = files[0].data; h.config = files[0].config || {}; ne.allowUpdate = false;
p.execFunctionGroup(undefined, undefined, undefined, undefined, undefined, false, undefined, true);
p.groupValuesRefresh(); p.execFunctionGlobalData = null;

const sh = files.find(s => s.name === sheetName);
let pick = null;
for (let r = 100; r < sh.data.length && !pick; r++) for (let c = 5; c < sh.data[r].length; c++) { const cell = sh.data[r][c]; if (cell && cell.f == null && typeof cell.v === 'number') { pick = [r, c, cell.v]; break; } }
const session = new inspector.Session();
session.connect();
const post = (m, a) => new Promise((res, rej) => session.post(m, a, (e, r) => e ? rej(e) : res(r)));
await post('Profiler.enable');
await post('Profiler.setSamplingInterval', { interval: 200 });
await post('Profiler.start');
const t0 = performance.now();
let n = 0;
for (let i = 0; i < +repeats; i++) {
  const v = pick[2] + i + 1;
  sh.data[pick[0]][pick[1]].v = v;
  p.execFunctionGroup(pick[0], pick[1], v, sh.index);
  n = p.groupValuesRefreshData.length;
  p.groupValuesRefresh(); p.execFunctionGlobalData = null;
}
const ms = (performance.now() - t0) / +repeats;
const { profile } = await post('Profiler.stop');
console.log(`${sheetName}!R${pick[0] + 1}C${pick[1] + 1}: ${ms.toFixed(0)} ms per edit, ${n} formulas recalculated`);
const byId = new Map(profile.nodes.map(x => [x.id, x]));
const parent = new Map(); profile.nodes.forEach(x => (x.children || []).forEach(c => parent.set(c, x.id)));
const selfById = new Map(); profile.samples.forEach((id, i) => selfById.set(id, (selfById.get(id) || 0) + (profile.timeDeltas[i] || 0)));
const name = id => { const f = byId.get(id).callFrame; return (f.functionName || '(anon)') + ':' + (f.lineNumber + 1); };
const self = new Map(), incl = new Map();
for (const [id, v] of selfById) { self.set(name(id), (self.get(name(id)) || 0) + v); const seen = new Set(); for (let cur = id; cur != null; cur = parent.get(cur)) { const k = name(cur); if (!seen.has(k)) { seen.add(k); incl.set(k, (incl.get(k) || 0) + v); } } }
const show = (t, m, k) => { console.log(t); [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, k).forEach(([nm, v]) => console.log('   ', (v / 1000 / +repeats).toFixed(1).padStart(7), 'ms/edit', nm)); };
show('SELF:', self, 18); show('INCLUSIVE:', incl, 22);
