// Loads the real workbook headless, optionally runs a full recalculation, then evaluates
// a snippet with access to { eng, p, h, files, cell(sheetName, r, c), evalAt(sheetName, r, c) }.
// Usage: node --max-old-space-size=12000 tools/real-debug.mjs <full|nofull> "<js body>" [bundle]
import fs from 'node:fs';
import { loadEngine } from '../test/harness.mjs';
const [mode = 'full', body = 'return 1', bundle = 'dist/luckysheet.umd.hooks.js'] = process.argv.slice(2);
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
if (mode === 'full') { p.execFunctionGroup(undefined, undefined, undefined, undefined, undefined, false, undefined, true); p.groupValuesRefresh(); p.execFunctionGlobalData = null; }
const sheet = n => files.find(s => s.name === n);
const cell = (n, r, c) => sheet(n).data[r][c];
const evalAt = (n, r, c) => { const sh = sheet(n); const prev = h.currentSheetIndex; h.currentSheetIndex = sh.index; h.flowdata = sh.data; eng.window.luckysheet_getcelldata_cache = null; const res = p.execfunction(cell(n, r, c).f, r, c, sh.index, null, true); h.currentSheetIndex = prev; h.flowdata = sheet(files.find(s => s.index === prev).name).data; return res[1]; };
const out = await (new Function('eng', 'p', 'h', 'files', 'cell', 'evalAt', 'sheet', `return (async () => { ${body} })()`))(eng, p, h, files, cell, evalAt, sheet);
console.log(typeof out === 'string' ? out : JSON.stringify(out, null, 1));
