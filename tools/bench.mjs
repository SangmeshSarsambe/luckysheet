// Micro-benchmark for recalculation. Usage: node test/bench.mjs [rows] [formulas]
import { loadEngine, setWorkbook, cellValue } from '../test/harness.mjs';
const ROWS = +process.argv[2] || 20000, F = +process.argv[3] || 2000;
const eng = loadEngine();
const { p, h } = eng.I;
const col = n => { let s = ''; n++; while (n > 0) { s = String.fromCharCode(65 + (n - 1) % 26) + s; n = Math.floor((n - 1) / 26); } return s; };
function build() {
  const data = {}, main = {};
  for (let r = 1; r <= ROWS; r++) { data['A' + r] = 'K' + r; data['B' + r] = r; data['C' + r] = r % 97; }
  for (let r = 1; r <= F; r++) {
    main['A' + r] = 'K' + (1 + (r * 7919) % ROWS);
    main['B' + r] = `=VLOOKUP(A${r},Data!A:C,2,0)`;
    main['C' + r] = `=SUMIFS(Data!B:B,Data!C:C,${r % 97})`;
    main['D' + r] = r === 1 ? '=B1' : `=D${r - 1}+B${r}`;
    main['E' + r] = `=INDEX(Data!B:B,MATCH(A${r},Data!A:A,0))`;
  }
  setWorkbook(eng, [{ name: 'Main', rows: F + 5, cols: 8, cells: main }, { name: 'Data', rows: ROWS + 5, cols: 5, cells: data }]);
}
const time = (label, fn) => { const t = performance.now(); const r = fn(); console.log(label.padEnd(34), (performance.now() - t).toFixed(0).padStart(8), 'ms'); return r; };
build();
time(`full recalc (${F * 4} formulas)`, () => { p.execFunctionGroup(undefined, undefined, undefined, undefined, undefined, false, undefined, true); p.groupValuesRefresh(); });
console.log('  check B1/D' + F + ':', cellValue(eng, 0, 'B1'), cellValue(eng, 0, 'D' + F));
time('index build', () => p._dependencyGet());
time('edit Data!B5 (index path)', () => {
  h.luckysheetfile[1].data[4][1].v = 999;
  p.execFunctionGroup(4, 1, 999, '1'); p.groupValuesRefresh();
});
time('edit Main!A1 (index path)', () => {
  h.flowdata[0][0].v = 'K3';
  p.execFunctionGroup(0, 0, 'K3'); p.groupValuesRefresh();
});
console.log('  check B1:', cellValue(eng, 0, 'B1'), ' fallback count:', eng.window.__depFallbackPath, ' builds:', eng.window.__depBuildCount);
