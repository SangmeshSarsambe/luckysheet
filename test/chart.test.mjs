// Chart engine tests: ranges, header detection, series, ECharts options, old-chart conversion.
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CHART_TYPES, parseRange, formatRange, shiftRange, readRange, detectLayout, extractSeries,
  buildOption, migrateChart, dataSignature, columnLetters, columnNumber, defaultSpec,
} from '../src/engine/chart-engine.js';

const cell = v => v == null ? null : typeof v === 'number' ? { v, m: String(v), ct: { t: 'n', fa: 'General' } } : { v, m: v, ct: { t: 'g', fa: 'General' } };
const sheet = rows => (r, c) => (rows[r] && rows[r][c] !== undefined ? cell(rows[r][c]) : null);
const gridOf = rows => readRange(sheet(rows), { row: [0, rows.length - 1], column: [0, rows[0].length - 1] });

test('column letters round trip', () => {
  for (const [n, s] of [[0, 'A'], [25, 'Z'], [26, 'AA'], [701, 'ZZ'], [702, 'AAA']]) {
    assert.equal(columnLetters(n), s);
    assert.equal(columnNumber(s), n);
  }
});

test('parse and format ranges', () => {
  assert.deepEqual(parseRange('A1:D10'), { sheet: null, row: [0, 9], column: [0, 3] });
  assert.deepEqual(parseRange('$D$10:$A$1'), { sheet: null, row: [0, 9], column: [0, 3] });
  assert.deepEqual(parseRange("'My ''x'' sheet'!B2"), { sheet: "My 'x' sheet", row: [1, 1], column: [1, 1] });
  assert.deepEqual(parseRange('Data!B:C'), { sheet: 'Data', row: null, column: [1, 2] });
  assert.equal(parseRange('A1:B2:C3'), null);
  assert.equal(parseRange('hello world'), null);
  assert.equal(parseRange('A0'), null);
  assert.equal(parseRange(''), null);
  assert.equal(formatRange({ row: [0, 9], column: [0, 3] }), 'A1:D10');
  assert.equal(formatRange({ row: [4, 4], column: [2, 2] }, 'Sales'), 'Sales!C5');
  assert.equal(formatRange({ row: [0, 1], column: [0, 1] }, 'My sheet'), "'My sheet'!A1:B2");
  assert.equal(formatRange({ row: [0, 1], column: [0, 1] }, 'AB12'), "'AB12'!A1:B2");
  const back = parseRange(formatRange({ row: [3, 7], column: [1, 30] }, "it's"));
  assert.deepEqual(back, { sheet: "it's", row: [3, 7], column: [1, 30] });
});

test('ranges follow inserted and deleted rows/columns', () => {
  const r = { sheetIndex: 's', row: [5, 9], column: [2, 4] };
  const op = (type, index, count, sheetIndex = 's') => ({ type, index, count, sheetIndex });
  assert.deepEqual(shiftRange(r, op('insertRow', 0, 2)).row, [7, 11]);      // above
  assert.deepEqual(shiftRange(r, op('insertRow', 5, 1)).row, [6, 10]);      // at the first row
  assert.deepEqual(shiftRange(r, op('insertRow', 7, 3)).row, [5, 12]);      // inside
  assert.deepEqual(shiftRange(r, op('insertRow', 10, 3)).row, [5, 9]);      // below
  assert.deepEqual(shiftRange(r, op('deleteRow', 0, 2)).row, [3, 7]);
  assert.deepEqual(shiftRange(r, op('deleteRow', 6, 2)).row, [5, 7]);
  assert.deepEqual(shiftRange(r, op('deleteRow', 3, 4)).row, [3, 5]);       // cuts the top
  assert.deepEqual(shiftRange(r, op('deleteRow', 8, 10)).row, [5, 7]);      // cuts the bottom
  assert.equal(shiftRange(r, op('deleteRow', 4, 10)), null);                // all gone
  assert.deepEqual(shiftRange(r, op('insertCol', 3, 2)).column, [2, 6]);
  assert.deepEqual(shiftRange(r, op('deleteCol', 0, 1)).column, [1, 3]);
  assert.equal(shiftRange(r, op('insertRow', 0, 2, 'other')), r);          // another sheet
});

test('hidden rows and columns are skipped', () => {
  const g = readRange(sheet([['a', 1], ['b', 2], ['c', 3]]), { row: [0, 2], column: [0, 1] }, { 1: 0 }, null);
  assert.deepEqual(g.map(r => r[0].s), ['a', 'c']);
  const g2 = readRange(sheet([['a', 1, 9]]), { row: [0, 0], column: [0, 2] }, null, { 1: 0 });
  assert.deepEqual(g2[0].map(x => x.s), ['a', '9']);
});

test('header and direction detection', () => {
  // a typical table
  assert.deepEqual(detectLayout(gridOf([['Month', 'Sales', 'Cost'], ['Jan', 10, 4], ['Feb', 12, 5], ['Mar', 9, 3]])), { headerRow: true, headerCol: true, seriesIn: 'col' });
  // blank corner
  assert.deepEqual(detectLayout(gridOf([[null, 'Q1', 'Q2', 'Q3', 'Q4'], ['East', 1, 2, 3, 4], ['West', 5, 6, 7, 8]])), { headerRow: true, headerCol: true, seriesIn: 'row' });
  // numbers only
  assert.deepEqual(detectLayout(gridOf([[1, 2], [3, 4], [5, 6]])), { headerRow: false, headerCol: false, seriesIn: 'col' });
  // header row, numeric first column (it is a series)
  assert.deepEqual(detectLayout(gridOf([['A', 'B'], [1, 2], [3, 4]])), { headerRow: true, headerCol: false, seriesIn: 'col' });
  // label column only
  assert.deepEqual(detectLayout(gridOf([['x', 1], ['y', 2], ['z', 3]])), { headerRow: false, headerCol: true, seriesIn: 'col' });
  // one column with a header
  assert.deepEqual(detectLayout(gridOf([['Sales'], [1], [2]])), { headerRow: true, headerCol: false, seriesIn: 'col' });
  // dates are labels
  const dates = readRange((r, c) => c === 0 ? (r === 0 ? cell('Day') : { v: 45000 + r, m: '2023-03-0' + r, ct: { t: 'd', fa: 'yyyy-MM-dd' } }) : cell(r === 0 ? 'Qty' : r * 2), { row: [0, 3], column: [0, 1] });
  assert.deepEqual(detectLayout(dates), { headerRow: true, headerCol: true, seriesIn: 'col' });
  // ... also from a formula: the type is a number, only the format says it is a date
  const fa = f => readRange(() => ({ v: 45000, m: 'x', ct: { t: 'n', fa: f } }), { row: [0, 0], column: [0, 0] })[0][0].t;
  assert.deepEqual(['dd-MMM-yy', 'yyyy-mm-dd', 'General', '0.00', '[Red]0', '[h]:mm', '0 "days"', undefined].map(fa), ['s', 's', 'n', 'n', 'n', 'n', 'n', 'n']);
  assert.deepEqual(detectLayout([]), { headerRow: false, headerCol: false, seriesIn: 'col' });
});

test('series extraction both ways, with overrides', () => {
  const g = gridOf([['Month', 'Sales', 'Cost'], ['Jan', 10, 4], ['Feb', 12, null], ['Mar', 'n/a', 3]]);
  const d = extractSeries(g, {});
  assert.deepEqual(d.categories, ['Jan', 'Feb', 'Mar']);
  assert.deepEqual(d.series.map(s => s.name), ['Sales', 'Cost']);
  assert.deepEqual(d.series[0].values, [10, 12, null]);
  assert.deepEqual(d.series[1].values, [4, null, 3]);
  const t = extractSeries(g, { seriesIn: 'row' });
  assert.deepEqual(t.categories, ['Sales', 'Cost']);
  assert.deepEqual(t.series.map(s => s.name), ['Jan', 'Feb', 'Mar']);
  assert.deepEqual(t.series[0].values, [10, 4]);
  const n = extractSeries(g, { headerRow: false, headerCol: false });
  assert.deepEqual(n.series.map(s => s.name), ['Series 1', 'Series 2', 'Series 3']);
  assert.equal(n.categories.length, 4);
});

test('every chart type builds an option', () => {
  const d = extractSeries(gridOf([['Month', 'Sales', 'Cost'], ['Jan', 10, 4], ['Feb', 12, 5], ['Mar', 9, 3]]), {});
  for (const t of CHART_TYPES) {
    const o = buildOption({ type: t.id, title: 'T', dataLabels: true, range: {} }, d);
    assert.ok(Array.isArray(o.series) && o.series.length > 0, t.id);
    assert.ok(JSON.stringify(o, (k, v) => typeof v === 'function' ? undefined : v).length > 0);
    if (t.family === 'axis') {
      assert.equal(o.series.length, 2, t.id);
      const cat = t.id.startsWith('bar') ? o.yAxis : o.xAxis;
      assert.deepEqual(cat.data, ['Jan', 'Feb', 'Mar'], t.id);
      assert.equal(!!o.series[0].stack, /stacked|percent/.test(t.id), t.id);
    }
  }
});

test('percent charts add up to 100 per category', () => {
  const d = extractSeries(gridOf([['k', 'a', 'b'], ['x', 1, 3], ['y', 2, 2]]), {});
  const o = buildOption({ type: 'column-percent' }, d);
  assert.deepEqual(o.series[0].data, [25, 50]);
  assert.deepEqual(o.series[1].data, [75, 50]);
  assert.equal(o.yAxis.max, 100);
});

test('pie uses the first series and drops blanks and negatives', () => {
  const d = extractSeries(gridOf([['k', 'v', 'w'], ['a', 5, 1], ['b', -1, 1], ['c', null, 1], ['d', 3, 1]]), {});
  const o = buildOption({ type: 'doughnut' }, d);
  assert.deepEqual(o.series[0].data.map(x => [x.name, x.value]), [['a', 5], ['d', 3]]);
  assert.ok(Array.isArray(o.series[0].radius));
  // one category, several series: a slice per series
  const one = extractSeries(gridOf([['', 'East', 'West'], ['2024', 4, 6]]), { seriesIn: 'col', headerRow: true, headerCol: true });
  assert.deepEqual(buildOption({ type: 'pie' }, one).series[0].data.map(x => x.name), ['East', 'West']);
});

test('scatter takes X from a numeric label column or the first series', () => {
  const d = extractSeries(gridOf([['x', 'y'], [1, 10], [2, 20], [4, 40]]), {});
  const o = buildOption({ type: 'scatter' }, d);
  assert.equal(o.series.length, 1);
  assert.deepEqual(o.series[0].data, [[1, 10], [2, 20], [4, 40]]);
});

test('no numbers gives a message, not an error', () => {
  const o = buildOption({ type: 'line', range: {} }, extractSeries(gridOf([['a', 'b'], ['c', 'd']]), {}));
  assert.deepEqual(o.series, []);
  assert.match(o.title.subtext, /No numbers/);
});

test('large data turns off animation and samples lines', () => {
  const rows = [['i', 'v']];
  for (let i = 0; i < 6000; i++) rows.push([String(i), Math.sin(i)]);
  const g = gridOf(rows);
  const t0 = performance.now();
  const o = buildOption({ type: 'line' }, extractSeries(g, {}));
  assert.ok(performance.now() - t0 < 200);
  assert.equal(o.animation, false);
  assert.equal(o.series[0].sampling, 'lttb');
});

test('data signature changes with any value', () => {
  const a = gridOf([['k', 'v'], ['x', 1]]), b = gridOf([['k', 'v'], ['x', 2]]), c = gridOf([['k', 'v'], ['x', 1]]);
  assert.notEqual(dataSignature(a), dataSignature(b));
  assert.equal(dataSignature(a), dataSignature(c));
});

test('old plugin charts are converted', () => {
  const old = {
    chart_id: 'chart_abc', width: 400, height: 250, left: 10, top: 20, sheetIndex: 0,
    chartOptions: {
      chart_id: 'chart_abc', chartAllType: 'echarts|pie|ring', rangeArray: [{ row: [0, 5], column: [1, 3] }],
      rangeRowCheck: { exits: true }, rangeColCheck: { exits: false },
      defaultOption: { title: { show: true, text: 'Share' }, legend: { show: true, position: 'right-middle' } },
    },
  };
  const m = migrateChart(old, 0);
  assert.equal(m.chartOptions.version, 2);
  assert.equal(m.chartOptions.type, 'doughnut');
  assert.deepEqual(m.chartOptions.range, { sheetIndex: 0, row: [0, 5], column: [1, 3] });
  assert.equal(m.chartOptions.title, 'Share');
  assert.equal(m.chartOptions.legend, 'right');
  assert.equal(m.chartOptions.headerRow, true);
  assert.equal(m.chartOptions.headerCol, false);
  assert.deepEqual([m.left, m.top, m.width, m.height], [10, 20, 400, 250]);
  assert.equal(migrateChart(m, 0), m);
  assert.equal(migrateChart(null, 0), null);
  assert.equal(migrateChart({ chart_id: 'x' }, 3).chartOptions.type, defaultSpec().type);
});
