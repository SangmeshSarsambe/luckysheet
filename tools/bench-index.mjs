// Index build + edit cost for running-total style ranges. Usage: node tools/bench-index.mjs [n]
import { loadEngine, setWorkbook, cellValue } from '../test/harness.mjs';
const N = +process.argv[2] || 5000;
const eng = loadEngine();
const { p, h } = eng.I;
const cells = {};
for (let r = 1; r <= N; r++) { cells['A' + r] = r; cells['B' + r] = `=SUM(A$1:A${r})`; cells['C' + r] = `=A${r}*2`; }
setWorkbook(eng, [{ name: 'S', rows: N + 5, cols: 5, cells }]);
const time = (label, fn) => { const t = performance.now(); fn(); console.log(label.padEnd(34), (performance.now() - t).toFixed(0).padStart(8), 'ms'); };
time(`index build (${2 * N} formulas)`, () => p._dependencyGet());
console.log('  heap MB:', (process.memoryUsage().heapUsed / 1e6).toFixed(0));
time('full recalc', () => { p.execFunctionGroup(undefined, undefined, undefined, undefined, undefined, false, undefined, true); p.groupValuesRefresh(); p.execFunctionGlobalData = null; });
time('edit A1 (all sums depend)', () => { h.flowdata[0][0].v = 5; p.execFunctionGroup(0, 0, 5); p.groupValuesRefresh(); p.execFunctionGlobalData = null; });
time(`edit A${N} (one sum depends)`, () => { h.flowdata[N - 1][0].v = 5; p.execFunctionGroup(N - 1, 0, 5); p.groupValuesRefresh(); p.execFunctionGlobalData = null; });
console.log('  B' + N, cellValue(eng, 0, 'B' + N));
