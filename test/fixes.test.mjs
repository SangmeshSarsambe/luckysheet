// Tests for intentional behaviour fixes (where the original bundle was wrong).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine, setWorkbook, cellValue } from './harness.mjs';
import { fullRecalc, editValue } from './scenarios.mjs';

// LS_BUNDLE lets you run these against the original bundle to see them fail there.
const eng = loadEngine(process.env.LS_BUNDLE || 'dist/luckysheet.umd.js');
const calc = (cells, sheets = []) => {
  setWorkbook(eng, [{ name: 'S', cells }, ...sheets]);
  fullRecalc(eng);
  return a => cellValue(eng, 0, a);
};

test('MATCH exact: whole-value match, not substring', () => {
  const v = calc({
    A1: 'K10', A2: 'K1', A3: 'k2',
    C1: '=MATCH("K1",A1:A3,0)', C2: '=MATCH("K2",A1:A3,0)', C3: '=MATCH("K",A1:A3,0)',
    C4: '=MATCH("K?",A1:A3,0)', C5: '=MATCH("*0",A1:A3,0)',
  });
  assert.equal(v('C1'), 2);
  assert.equal(v('C2'), 3); // case-insensitive
  assert.equal(v('C3'), '#N/A');
  assert.equal(v('C4'), 2); // ? wildcard
  assert.equal(v('C5'), 1); // * wildcard
});

test('MATCH: blank cells keep their position; zero is matchable', () => {
  const v = calc({
    A1: 'a', A3: 'b', A4: 0, A5: 7,
    C1: '=MATCH("b",A1:A5,0)', C2: '=MATCH(0,A1:A5,0)', C3: '=MATCH(7,A:A,0)',
    C4: '=INDEX(A1:A5,MATCH("b",A1:A5,0))',
  });
  assert.equal(v('C1'), 3);
  assert.equal(v('C2'), 4);
  assert.equal(v('C3'), 5);
  assert.equal(v('C4'), 'b');
});

test('SUMIF without sum_range sums the matching cells', () => {
  const v = calc({ A1: 3, A2: 8, A3: 10, C1: '=SUMIF(A1:A3,">5")', C2: '=SUMIF(A1:A3,8)', C3: '=COUNTIFS(A1:A3,8)', C4: '=SUMIF(A1:A3,">5",A1:A3)' });
  assert.equal(v('C1'), 18);
  assert.equal(v('C2'), 8);
  assert.equal(v('C3'), 1);
  assert.equal(v('C4'), 18);
});

test('lookups follow edits (cached lookup tables are invalidated)', () => {
  const v = calc({ A1: 'x', A2: 'y', A3: 'z', B2: 5, C1: '=MATCH("q",A1:A3,0)', C2: '=VLOOKUP("q",A1:B3,2,0)' });
  assert.equal(v('C1'), '#N/A');
  editValue(eng, 0, 1, 0, 'q');
  assert.equal(v('C1'), 2);
  assert.equal(v('C2'), 5);
});

// ---- dependencies that used to be missed (stale values after an edit) ----
const recalcAfter = (cells, edits, sheets = []) => {
  setWorkbook(eng, [{ name: 'S', cells }, ...sheets]);
  fullRecalc(eng);
  for (const [sheet, r, c, v] of edits) editValue(eng, sheet, r, c, v);
  return a => cellValue(eng, 0, a);
};

test('VLOOKUP: column-number cell is a dependency', () => {
  const v = recalcAfter({ A1: 'k', A2: 'k', B2: 10, C2: 20, E1: 2, F1: '=VLOOKUP(A1,A2:C2,E1,0)' }, [[0, 0, 4, 3]]);
  assert.equal(v('F1'), 20);
});
test('VLOOKUP: lookup value built from an expression is a dependency', () => {
  const v = recalcAfter({ A1: 'a', B1: 'b', D1: 'ab', E1: 1, D2: 'xb', E2: 2, F1: '=VLOOKUP(A1&B1,D1:E2,2,0)' }, [[0, 0, 0, 'x']]);
  assert.equal(v('F1'), 2);
});
test('VLOOKUP: text argument containing a comma does not hide the table', () => {
  const v = recalcAfter({ D1: 'a,b', E1: 1, F1: '=VLOOKUP("a,b",D1:E1,2,0)' }, [[0, 0, 4, 99]]);
  assert.equal(v('F1'), 99);
});
test('INDEX: row-number cell is a dependency', () => {
  const v = recalcAfter({ A1: 5, A2: 6, A3: 7, B5: 1, C1: '=INDEX(A1:A3,B5)' }, [[0, 4, 1, 3]]);
  assert.equal(v('C1'), 7);
});
test('MATCH: lookup expression is a dependency', () => {
  const v = recalcAfter({ A1: 1, B1: 1, D1: 2, D2: 5, F1: '=MATCH(A1+B1,D1:D2,0)' }, [[0, 0, 0, 4]]);
  assert.equal(v('F1'), 2);
});
test('OFFSET: offset cells are dependencies', () => {
  const v = recalcAfter({ A1: 10, A2: 20, A3: 30, B1: 1, C1: '=SUM(OFFSET(A1,B1,0,1,1))' }, [[0, 0, 1, 2]]);
  assert.equal(v('C1'), 30);
});
test('sheet names with operators keep their cross-sheet dependencies', () => {
  const v = recalcAfter({ A1: "='P&L'!A1*2", A2: "=SUM('Jan-24'!A1:A2)" }, [[1, 0, 0, 7], [2, 1, 0, 100]],
    [{ name: 'P&L', cells: { A1: 1 } }, { name: 'Jan-24', cells: { A1: 1, A2: 2 } }]);
  assert.equal(v('A1'), 14);
  assert.equal(v('A2'), 101);
});
