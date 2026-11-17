// Writes test/fixtures/structure.json: a small 3-sheet workbook (same JSON shape the app
// loads) with known answers, used by tools/functional-test.mjs.
// Every formula cell has a label in the cell to its right, so a test can find it again
// after rows or columns are inserted or deleted.
import fs from 'node:fs';
const col = n => { let s = ''; n++; while (n > 0) { s = String.fromCharCode(65 + (n - 1) % 26) + s; n = Math.floor((n - 1) / 26); } return s; };
function sheet(name, index, order, cells, labels) {
  const celldata = [], calcChain = [];
  const put = (addr, val, known) => {
    const m = /^([A-Z]+)(\d+)$/.exec(addr);
    let c = 0; for (const ch of m[1]) c = c * 26 + ch.charCodeAt(0) - 64;
    const r = +m[2] - 1; c -= 1;
    if (typeof val === 'string' && val[0] === '=') {
      celldata.push({ r, c, v: { f: val, v: known, m: String(known), ct: { fa: 'General', t: typeof known === 'number' ? 'n' : 'g' } } });
      calcChain.push({ r, c, index });
    } else celldata.push({ r, c, v: { v: val, m: String(val), ct: { fa: 'General', t: typeof val === 'number' ? 'n' : 'g' } } });
  };
  for (const [addr, val, known] of cells) put(addr, val, known);
  for (const [addr, label] of labels) put(addr, label);
  return { name, index, order, status: order === 0 ? 1 : 0, row: 40, column: 14, celldata, calcChain, config: {} };
}
const main = [], mainLabels = [];
for (let r = 1; r <= 10; r++) { main.push(['A' + r, r]); main.push(['B' + r, r * 10]); }
const F = (addr, f, v, label) => { main.push([addr, f, v]); mainLabels.push([col(addr.charCodeAt(0) - 64) + addr.slice(1), label]); };
F('C1', '=SUM(A1:A10)', 55, 'sum');
F('C2', '=A5*2', 10, 'a5x2');
F('C3', '=SUM(A:A)', 55, 'sumcol');
F('C4', '=Data!A1+A3', 103, 'cross');
F('C5', '=VLOOKUP(3,A1:B10,2,0)', 30, 'vlookup');
F('C6', '=SUMIFS(B1:B10,A1:A10,">5")', 400, 'sumifs');
F('C7', '=A10', 10, 'last');
F('C8', '=C1+C2', 65, 'chain');
F('C9', '=INDEX(A1:A10,4)', 4, 'index');
F('C10', '=COUNT(A1:A10)', 10, 'count');
F('E1', '=SUM(B1:B10)', 550, 'sumb');
F('E2', '=$A$2+A$3+$A4', 9, 'mixed');
F('E3', '=AVERAGE(A1:A10)', 5.5, 'avg');
F('E4', '=MAX(A1:A10)-MIN(A1:A10)', 9, 'spread');
const data = [['A1', 100], ['A2', 200], ['A3', 300],
  ['B1', '=SUM(Main!A1:A10)', 55], ['B2', '=Main!A5', 5], ['B3', '=Main!C1*2', 110], ['B4', '=SUM(A1:A3)+Main!C8', 665], ['B5', '=VLOOKUP(7,Main!A1:B10,2,0)', 70]];
const dataLabels = [['C1', 'd_sum'], ['C2', 'd_a5'], ['C3', 'd_twice'], ['C4', 'd_mix'], ['C5', 'd_vlookup']];
const extra = [['A1', '=Data!B1+Main!C1', 110], ['A2', '=Data!A2', 200], ['A3', '=SUM(Main!B1:B10)/Data!A1', 5.5]];
const extraLabels = [['B1', 'x_both'], ['B2', 'x_data'], ['B3', 'x_ratio']];
fs.mkdirSync('test/fixtures', { recursive: true });
fs.writeFileSync('test/fixtures/structure.json', JSON.stringify([
  sheet('Main', 'm1', 0, main, mainLabels), sheet('Data', 'd1', 1, data, dataLabels), sheet('Extra', 'x1', 2, extra, extraLabels),
]));
console.log('wrote test/fixtures/structure.json');
