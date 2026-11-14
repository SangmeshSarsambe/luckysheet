// Tests for intentional behaviour fixes (where the original bundle was wrong).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine, setWorkbook, cellValue } from './harness.mjs';
import { fullRecalc, editValue } from './scenarios.mjs';

const eng = loadEngine('dist/luckysheet.umd.js');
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
