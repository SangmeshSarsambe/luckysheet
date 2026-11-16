// Checks on the real workbook that the windowed border map equals the full-sheet border
// map for every cell inside the window (excluding the one-cell margin).
// Usage: node --max-old-space-size=12000 tools/check-border-window.mjs
import fs from 'node:fs';
import { loadEngine } from '../test/harness.mjs';
const eng = loadEngine('dist/luckysheet.umd.hooks.js');
const { h, ve } = eng.I;
const dir = 'data/sheets';
const files = JSON.parse(fs.readFileSync(`${dir}/summary.json`, 'utf8')).map(s => JSON.parse(fs.readFileSync(`${dir}/${s.file}`, 'utf8')));
h.luckysheetfile = files;
for (const sh of files) { sh.index = String(sh.index); sh.data = ve.buildGridData(sh); sh.load = '1'; }
let checked = 0, bad = 0, withBorders = 0;
for (const sh of files) {
  h.currentSheetIndex = sh.index; h.flowdata = sh.data; h.config = sh.config || {};
  const rows = sh.data.length, cols = sh.data[0].length;
  const info = (h.config.borderInfo || []).length;
  const t0 = performance.now();
  const full = eng.I.borderMapAll();
  const tFull = performance.now() - t0;
  let tWin = 0;
  // a spread of windows: top-left, middle, bottom-right, single column strips, single rows
  const wins = [[0, 20, 0, 10], [Math.floor(rows / 2), Math.floor(rows / 2) + 300, 5, 5], [rows - 40, rows - 1, cols - 12, cols - 1], [3, 3, 0, cols - 1], [10, 400, 2, 9], [1, rows - 2, 1, 1]];
  for (const [r0, r1, c0, c1] of wins) {
    if (r0 < 0 || c0 < 0 || r1 >= rows || c1 >= cols || r1 < r0 || c1 < c0) continue;
    const t1 = performance.now();
    const win = eng.I.borderMapWindow(Math.max(0, r0 - 1), Math.min(rows, r1 + 1), Math.max(0, c0 - 1), Math.min(cols, c1 + 1));
    tWin += performance.now() - t1;
    for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
      const k = r + '_' + c;
      checked++;
      if (full[k]) withBorders++;
      if (JSON.stringify(full[k]) !== JSON.stringify(win[k])) { bad++; if (bad <= 5) console.log('  DIFF', sh.name, k, JSON.stringify(full[k]), JSON.stringify(win[k])); }
    }
  }
  console.log(`${sh.name.padEnd(28)} borderInfo=${String(info).padStart(6)} full map ${tFull.toFixed(0).padStart(5)} ms, 6 windows ${tWin.toFixed(0).padStart(4)} ms`);
}
console.log(`cells compared: ${checked}, with borders: ${withBorders}, different: ${bad}`);
