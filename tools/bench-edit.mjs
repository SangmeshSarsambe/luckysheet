// Profiles repeated small edits on a large workbook. Usage: node tools/bench-edit.mjs [rows] [formulas] [edits]
import { loadEngine, setWorkbook } from '../test/harness.mjs';
const ROWS = +process.argv[2] || 20000, F = +process.argv[3] || 2000, N = +process.argv[4] || 20;
const eng = loadEngine();
const { p, h } = eng.I;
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
p.execFunctionGroup(undefined, undefined, undefined, undefined, undefined, false, undefined, true); p.groupValuesRefresh(); p.execFunctionGlobalData = null;
eng.window.__perfDiag = [];
const t = performance.now();
for (let i = 0; i < N; i++) {
  const r = F - 1 - i; // near the end of the chain: few dependents
  h.flowdata[r][0].v = 'K' + (i + 1);
  p.execFunctionGroup(r, 0, 'K' + (i + 1)); p.groupValuesRefresh(); p.execFunctionGlobalData = null;
}
console.log(`${N} edits of Main!A (tail rows):`, ((performance.now() - t) / N).toFixed(1), 'ms/edit');
console.log(JSON.stringify(eng.window.__perfDiag.filter(d => d.phase === 'done').slice(-2)));
