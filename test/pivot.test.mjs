// Pivot table engine (src/engine/pivot-engine.js): grouping, totals, sorting, layout.
import test from 'node:test';
import assert from 'node:assert/strict';
import { pivotCompute, pivotColumnTypes, pivotCellNumber } from '../src/engine/pivot-engine.js';

const cell = v => (v == null ? null : { v, m: String(v), ct: { fa: 'General', t: typeof v === 'number' ? 'n' : 'g' } });
const tbl = rows => rows.map(r => r.map(cell));
const TEXT = { sum: 'Total', blank: '(blank)' };
const F = (index, name, extra = {}) => ({ index, name, ...extra });
const V = (index, name, sumtype = 'SUM') => ({ index, name, sumtype, fullname: sumtype + ':' + name });
// the layout as plain values ('' for empty) so expectations read like the sheet
const grid = out => out.cells.map(r => r.map(c => (c == null ? '' : c.raw != null ? c.raw : c.v)));
const run = (data, cfg) => grid(pivotCompute(data, cfg, TEXT));

const SALES = tbl([
  ['Region', 'Prod', 'Year', 'Amt', 'Qty'],
  ['E', 'a', 2020, 10, 1],
  ['E', 'b', 2021, 20, 2],
  ['W', 'a', 2020, 30, 3],
  ['W', 'a', 2021, 40, 4],
  ['E', 'a', 2021, 5, 5],
]);
const Region = F(0, 'Region'), Prod = F(1, 'Prod'), Year = F(2, 'Year');
const Amt = V(3, 'Amt'), Qty = V(4, 'Qty');

test('rows only: items, grand total, field name header', () => {
  assert.deepEqual(run(SALES, { row: [Region], column: [], values: [Amt] }), [
    ['Region', 'SUM:Amt'],
    ['E', 35],
    ['W', 70],
    ['Total', 105],
  ]);
});

test('two row fields: repeated outer labels and subtotals', () => {
  assert.deepEqual(run(SALES, { row: [Region, Prod], column: [], values: [Amt] }), [
    ['Region', 'Prod', 'SUM:Amt'],
    ['E', 'a', 15],
    ['E', 'b', 20],
    ['E Total', '', 35],
    ['W', 'a', 70],
    ['W Total', '', 70],
    ['Total', '', 105],
  ]);
});

test('rows and columns', () => {
  assert.deepEqual(run(SALES, { row: [Region], column: [Year], values: [Amt] }), [
    ['SUM:Amt', 2020, 2021, 'Total'],
    ['E', 10, 25, 35],
    ['W', 30, 40, 70],
    ['Total', 40, 65, 105],
  ]);
});

test('missing combinations stay empty', () => {
  assert.deepEqual(run(SALES, { row: [Region, Prod], column: [Year], values: [Amt] }), [
    ['SUM:Amt', '', 2020, 2021, 'Total'],
    ['E', 'a', 10, 5, 15],
    ['E', 'b', '', 20, 20],
    ['E Total', '', 10, 25, 35],
    ['W', 'a', 30, 40, 70],
    ['W Total', '', 30, 40, 70],
    ['Total', '', 40, 65, 105],
  ]);
});

test('two values across columns and down rows', () => {
  assert.deepEqual(run(SALES, { row: [Region], column: [Year], values: [Amt, Qty], showType: 'column' }), [
    ['', 2020, 2020, 2021, 2021, 'Total', 'Total'],
    ['', 'SUM:Amt', 'SUM:Qty', 'SUM:Amt', 'SUM:Qty', 'SUM:Amt', 'SUM:Qty'],
    ['E', 10, 1, 25, 7, 35, 8],
    ['W', 30, 3, 40, 4, 70, 7],
    ['Total', 40, 4, 65, 11, 105, 15],
  ]);
  assert.deepEqual(run(SALES, { row: [Region], column: [Year], values: [Amt, Qty], showType: 'row' }), [
    ['', '', 2020, 2021, 'Total'],
    ['E', 'SUM:Amt', 10, 25, 35],
    ['E', 'SUM:Qty', 1, 7, 8],
    ['W', 'SUM:Amt', 30, 40, 70],
    ['W', 'SUM:Qty', 3, 4, 7],
    ['Total', 'SUM:Amt', 40, 65, 105],
    ['Total', 'SUM:Qty', 4, 11, 15],
  ]);
});

test('layouts that used to lose their header or gain an empty row/column', () => {
  // values down rows, no column fields: had no header row and a trailing blank row
  assert.deepEqual(run(SALES, { row: [Region], column: [], values: [Amt, Qty], showType: 'row' }), [
    ['Region', '', 'Total'],
    ['E', 'SUM:Amt', 35],
    ['E', 'SUM:Qty', 8],
    ['W', 'SUM:Amt', 70],
    ['W', 'SUM:Qty', 7],
    ['Total', 'SUM:Amt', 105],
    ['Total', 'SUM:Qty', 15],
  ]);
  // two values across columns, no row fields: had a trailing null column
  assert.deepEqual(run(SALES, { row: [], column: [Year], values: [Amt, Qty], showType: 'column' }), [
    ['', 2020, 2020, 2021, 2021, 'Total', 'Total'],
    ['', 'SUM:Amt', 'SUM:Qty', 'SUM:Amt', 'SUM:Qty', 'SUM:Amt', 'SUM:Qty'],
    ['Total', 40, 4, 65, 11, 105, 15],
  ]);
  assert.deepEqual(run(SALES, { row: [], column: [], values: [Amt] }), [['SUM:Amt'], [105]]);
  assert.deepEqual(run(SALES, { row: [], column: [], values: [Amt, Qty], showType: 'row' }), [
    ['', 'Total'],
    ['SUM:Amt', 105],
    ['SUM:Qty', 15],
  ]);
  assert.deepEqual(run(SALES, { row: [Region], column: [], values: [] }), [['Region'], ['E'], ['W'], ['Total']]);
});

test('labels that concatenate to the same text are different groups', () => {
  const d = tbl([['A', 'B', 'N'], ['a', 'bc', 1], ['ab', 'c', 2]]);
  assert.deepEqual(run(d, { row: [F(0, 'A', { stastic: '0' }), F(1, 'B')], column: [], values: [V(2, 'N')] }), [
    ['A', 'B', 'SUM:N'],
    ['a', 'bc', 1],
    ['ab', 'c', 2],
    ['Total', '', 3],
  ]);
});

test('summaries: count, counta (blanks no, zeros yes), unique, average, min/max, median, product, var/stdev', () => {
  const d = tbl([['K', 'X'], ['k', 2], ['k', 0], ['k', null], ['k', 'txt'], ['k', 4], ['k', 4]]);
  const one = st => run(d, { row: [], column: [], values: [V(1, 'X', st)] })[1][0];
  assert.equal(one('SUM'), 10);
  assert.equal(one('COUNT'), 4);
  assert.equal(one('COUNTA'), 5);
  assert.equal(one('COUNTUNIQUE'), 4); // 2, 0, txt, 4
  assert.equal(one('AVERAGE'), 2.5);
  assert.equal(one('MAX'), 4);
  assert.equal(one('MIN'), 0);
  assert.equal(one('MEDIAN'), 3);
  assert.equal(one('PRODUCT'), 0);
  const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-12, `${a} != ${b}`);
  near(one('VAR'), 11 / 3);
  near(one('VARP'), 2.75);
  near(one('STDEV'), Math.sqrt(11 / 3));
  near(one('STDEVP'), Math.sqrt(2.75));
  near(one('let'), 11 / 3); // old name of VAR in saved files
});

test('summaries of a group without numbers', () => {
  const d = tbl([['K', 'X'], ['k', 'a'], ['k', 'b']]);
  const one = st => run(d, { row: [], column: [], values: [V(1, 'X', st)] })[1][0];
  assert.equal(one('SUM'), 0);
  assert.equal(one('AVERAGE'), '#DIV/0!');
  assert.equal(one('STDEV'), '#DIV/0!');
  assert.equal(one('MEDIAN'), '#NUM!');
  assert.equal(one('MAX'), 0);
  assert.equal(one('COUNTA'), 2);
});

test('sums have no binary noise; numeric text counts, mixed text does not', () => {
  const d = tbl([['K', 'X'], ['k', 0.1], ['k', 0.2], ['k', '3'], ['k', '12abc']]);
  assert.equal(run(d, { row: [], column: [], values: [V(1, 'X')] })[1][0], 3.3);
  assert.equal(pivotCellNumber({ v: '5', ct: { fa: '@', t: 's' } }), null);
});

test('sorting: numbers numerically, blank last, desc, source order, by value', () => {
  const d = tbl([['K', 'X'], [10, 1], [9, 5], [null, 2], [100, 3]]);
  const labels = (field, cfgExtra = {}) => run(d, { row: [field], column: [], values: [V(1, 'X')], ...cfgExtra }).slice(1, -1).map(r => r[0]);
  assert.deepEqual(labels(F(0, 'K')), [9, 10, 100, '(blank)']);
  assert.deepEqual(labels(F(0, 'K', { order: 'desc' })), [100, 10, 9, '(blank)']);
  assert.deepEqual(labels(F(0, 'K', { order: 'default' })), [10, 9, '(blank)', 100]);
  assert.deepEqual(labels(F(0, 'K', { orderby: '0', order: 'desc' })), [9, 100, '(blank)', 10]);
});

test('sorting by a value with column fields present (used to crash)', () => {
  const out = run(SALES, { row: [F(0, 'Region', { orderby: '0', order: 'desc' })], column: [Year], values: [Amt] });
  assert.deepEqual(out.map(r => r[0]), ['SUM:Amt', 'W', 'E', 'Total']);
  // a value index that no longer exists falls back to sorting by label
  const out2 = run(SALES, { row: [F(0, 'Region', { orderby: '5', order: 'desc' })], column: [], values: [Amt] });
  assert.deepEqual(out2.map(r => r[0]), ['Region', 'W', 'E', 'Total']);
});

test('subtotals follow the field own setting; grand total always shown', () => {
  const out = run(SALES, { row: [F(0, 'Region', { stastic: '0' }), Prod], column: [], values: [Amt] });
  assert.deepEqual(out, [
    ['Region', 'Prod', 'SUM:Amt'],
    ['E', 'a', 15],
    ['E', 'b', 20],
    ['W', 'a', 70],
    ['Total', '', 105],
  ]);
});

test('filtered (hidden) source rows and empty source rows are left out', () => {
  const d = tbl([['K', 'X'], ['a', 1], [null, null], ['b', 2], ['a', 4]]);
  assert.deepEqual(run(d, { row: [F(0, 'K')], column: [], values: [V(1, 'X', 'COUNTA')], hidden: { 4: 0 } }), [
    ['K', 'COUNTA:X'],
    ['a', 1],
    ['b', 1],
    ['Total', 2],
  ]);
});

test('drill-down matcher selects the records of a cell', () => {
  const out = pivotCompute(SALES, { row: [Region, Prod], column: [Year], values: [Amt] }, TEXT);
  const pick = (r, c) => { const m = out.matches(r, c); return SALES.slice(1).filter(m).map(x => x[3].v); };
  assert.deepEqual(pick(1, 3), [5]);          // E / a / 2021
  assert.deepEqual(pick(3, 4), [10, 20, 5]);  // E Total / Total
  assert.deepEqual(pick(6, 2), [10, 30]);     // Total / 2020
});

test('column types: numbers even when the first row is blank', () => {
  const d = tbl([['A', 'B', 'C'], [null, 'x', 1], [3, 'y', 'z'], [4, 'w', 'q']]);
  assert.deepEqual(pivotColumnTypes(d), { 0: 'num', 1: 'string', 2: 'string' });
});

test('100k records x 2 row fields x 1 column field x 3 values stays fast', () => {
  const rows = [['A', 'B', 'C', 'X', 'Y', 'Z']];
  for (let i = 0; i < 100000; i++) rows.push([{ v: 'r' + (i % 50), m: 'r' + (i % 50) }, { v: 'p' + (i % 7), m: 'p' + (i % 7) }, { v: 2000 + (i % 5) }, { v: i }, { v: i % 13 }, { v: 1 }]);
  const t0 = performance.now();
  const out = pivotCompute(rows, { row: [F(0, 'A'), F(1, 'B')], column: [F(2, 'C')], values: [V(3, 'X'), V(4, 'Y', 'AVERAGE'), V(5, 'Z', 'COUNT')] }, TEXT);
  const ms = performance.now() - t0;
  const last = out.cells[out.rows - 1];
  assert.equal(last[last.length - 1].v, 100000); // COUNT grand total
  assert.equal(last[last.length - 3].v, 100000 * 99999 / 2);
  assert.ok(ms < 3000, `took ${ms.toFixed(0)} ms`);
});
