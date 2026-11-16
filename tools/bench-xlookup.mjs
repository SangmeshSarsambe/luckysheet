// XLOOKUP benchmark. Usage: node tools/bench-xlookup.mjs [rows] [formulas] [bundle]
import { loadEngine, setWorkbook, cellValue } from '../test/harness.mjs';
const ROWS = +process.argv[2] || 5000, F = +process.argv[3] || 500;
const eng = loadEngine(process.argv[4] || 'dist/luckysheet.umd.hooks.js');
const { p, h } = eng.I;
const data = {}, main = {};
for (let r = 1; r <= ROWS; r++) { data['A' + r] = 'K' + r; data['B' + r] = r; }
for (let r = 1; r <= F; r++) { main['A' + r] = 'K' + (1 + (r * 7919) % ROWS); main['B' + r] = `=XLOOKUP(A${r},Data!A:A,Data!B:B,"none")`; }
setWorkbook(eng, [{ name: 'Main', rows: F + 5, cols: 4, cells: main }, { name: 'Data', rows: ROWS + 5, cols: 4, cells: data }]);
const time = (label, fn) => { const t = performance.now(); fn(); console.log(label.padEnd(30), (performance.now() - t).toFixed(0).padStart(7), 'ms'); };
time(`full recalc (${F} XLOOKUPs)`, () => { p.execFunctionGroup(undefined, undefined, undefined, undefined, undefined, false, undefined, true); p.groupValuesRefresh(); p.execFunctionGlobalData = null; });
p._dependencyGet && p._dependencyGet();
time('edit Data!B5', () => { h.luckysheetfile[1].data[4][1].v = 999; p.execFunctionGroup(4, 1, 999, '1'); p.groupValuesRefresh(); p.execFunctionGlobalData = null; });
console.log('  B1 =', cellValue(eng, 0, 'B1'));
