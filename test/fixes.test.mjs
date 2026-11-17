// Tests for intentional behaviour fixes (where the original bundle was wrong).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadEngine, setWorkbook, cellValue } from './harness.mjs';
import { fullRecalc, editValue } from './scenarios.mjs';

// LS_BUNDLE lets you run these against the original bundle to see them fail there.
const eng = loadEngine(process.env.LS_BUNDLE || 'dist/luckysheet.umd.hooks.js');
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

test('whole-column reference sees rows added after it was first read', () => {
  const files = setWorkbook(eng, [{ name: 'S', rows: 10, cols: 4, cells: { A1: 1, A2: 2, A3: 3, B1: '=SUM(A:A)' } }]);
  fullRecalc(eng);
  assert.equal(cellValue(eng, 0, 'B1'), 6);
  for (let i = 0; i < 10; i++) files[0].data.push(new Array(4).fill(null)); // sheet grows to 20 rows
  eng.I.p._dependencyInvalidate('rows-added');                               // what the row-insert path calls
  editValue(eng, 0, 14, 0, 100);
  assert.equal(cellValue(eng, 0, 'B1'), 106);
});
test('a sheet name that ends with the current sheet name is not cut', () => {
  setWorkbook(eng, [{ name: 'Data', cells: { A1: '=MyData!A1*2', A2: '=Data!B1+MyData!A1', B1: 5 } }, { name: 'MyData', cells: { A1: 21 } }]);
  fullRecalc(eng);
  assert.equal(cellValue(eng, 0, 'A1'), 42);
  assert.equal(cellValue(eng, 0, 'A2'), 26);
});
test('% and $ inside text are left alone', () => {
  const v = calc({ A1: '50%', B1: '=IF(A1="50%","yes","no")', B2: '=LEN("$5")', B3: '=50%+$A$4', A4: 1, B4: '="a$b"&"10%"' });
  assert.equal(v('B1'), 'yes');
  assert.equal(v('B2'), 2);
  assert.equal(v('B3'), 1.5);
  assert.equal(v('B4'), 'a$b10%');
});

// ---- dates and times ----
test('date functions accept dates given as serial numbers (TODAY(), literals, General cells)', () => {
  const S = 46341; // 2026-11-15, a Sunday
  const v = calc({
    A1: S, B1: S - 10,
    C1: '=MONTH(A1)', C2: '=DAY(A1)', C3: '=YEAR(A1)', C4: '=MONTH(46341)&"/"&DAY(46341)', C5: '=EDATE(A1,1)',
    C6: '=DATEDIF(B1,A1,"d")', C7: '=DAYS(A1,B1)', C8: '=NETWORKDAYS(B1,A1)', C9: '=DATE(2026,11,15)-B1',
    C10: '=IF(DATE(2026,11,15)>B1,"later","earlier")', C11: '=WEEKDAY(A1)', C12: '=MONTH(TODAY())>0',
  });
  assert.equal(v('C1'), 11);
  assert.equal(v('C2'), 15);
  assert.equal(v('C3'), 2026);
  assert.equal(v('C4'), '11/15');
  assert.equal(v('C5'), S + 30);
  assert.equal(v('C6'), 10);
  assert.equal(v('C7'), 10);
  assert.equal(v('C8'), 7);
  assert.equal(v('C9'), 10);
  assert.equal(v('C10'), 'later');
  assert.equal(v('C11'), 1);
});
test('HOUR / MINUTE / SECOND / TIME work', () => {
  const v = calc({
    A1: 46341.75, C1: '=HOUR(A1)', C2: '=MINUTE(46341.76)', C3: '=SECOND(0.5)', C4: '=HOUR("13:45")', C5: '=HOUR(TIME(13,45,0))',
    C6: '=MINUTE(TIME(13,45,0))', C7: '=HOUR(NOW())>=0',
  });
  assert.equal(v('C1'), 18);
  assert.equal(v('C2'), 14);
  assert.equal(v('C3'), 0);
  assert.equal(v('C4'), 13);
  assert.equal(v('C5'), 13);
  assert.equal(v('C6'), 45);
  assert.equal(v('C7'), true);
});
test('a formula reading a DATE()/NOW() cell in the same recalculation sees a number', () => {
  const v = calc({ A1: '=DATE(2026,11,15)', A2: '=NOW()', B1: '=INT(A1)', B2: '=A1*2', B3: '=INT(A2)=INT(A1)+0*A2', B4: '=ROUND(A1,0)' });
  assert.equal(v('B1'), 46341);
  assert.equal(v('B2'), 92682);
  assert.equal(v('B4'), 46341);
});
test('numbers typed with a thousands separator keep their decimals', () => {
  const v = calc({ A1: '="1,234.50"', A2: '="1,234.5"', A3: '="1,234"', B1: '=A1+A2+A3' });
  assert.equal(v('A1'), 1234.5);
  assert.equal(v('A2'), 1234.5);
  assert.equal(v('A3'), 1234);
  assert.equal(v('B1'), 3703);
});

test('number functions accept date text from a nested NOW()/DATE()/TIME()', () => {
  const v = calc({ C1: '=INT(NOW())=INT(TODAY()+0.5)', C2: '=INT(DATE(2026,11,15))', C3: '=ROUND(DATE(2026,11,15),0)', C4: '=ROUND(TIME(12,0,0)*24,2)', C5: '=INT("abc")' });
  assert.equal(v('C1'), true);
  assert.equal(v('C2'), 46341);
  assert.equal(v('C3'), 46341);
  assert.equal(v('C4'), 12);
  assert.equal(v('C5'), '#VALUE!');
});
test('TODAY() plus or minus whole days is stored as a date', () => {
  setWorkbook(eng, [{ name: 'S', cells: { A1: '=TODAY()', A2: '=TODAY()+7', A3: '=TODAY()-1', A4: '=A2-A1', A5: '=TODAY()*1' } }]);
  fullRecalc(eng);
  const cell = a => eng.I.h.luckysheetfile[0].data[+a.slice(1) - 1][0];
  for (const a of ['A1', 'A2', 'A3']) { assert.equal(cell(a).ct.t, 'd', a + ' is a date cell'); assert.match(cell(a).m, /^\d{4}-\d{2}-\d{2}$/); assert.equal(typeof cell(a).v, 'number'); }
  assert.equal(cell('A2').v - cell('A1').v, 7);
  assert.equal(cell('A4').v, 7);
  assert.equal(cell('A5').ct.t, 'n');   // an ordinary calculation stays a number
});
test('TEXT() results stay text even when they look like a date or number', () => {
  const v = calc({
    A1: 46341, A2: 1234.5,
    B1: '=TEXT(A1,"yyyy-mm-dd")', B2: '=TEXT(A2,"#,##0.00")', B3: '=TEXT(A1,"mmm-yy")', B4: '=TEXT(A2,"0")',
    C1: '=B1&"!"', C2: '=LEN(B1)', C3: '=LEN(B2)', C4: '=TEXT(A1,"yyyy")+1', C5: '=TEXT(A1,"yyyy-mm-dd")&"x"',
  });
  assert.equal(v('B1'), '2026-11-15');
  assert.equal(v('B2'), '1,234.50');
  assert.equal(v('B3'), 'Nov-26');
  assert.equal(v('B4'), '1235');
  assert.equal(v('C1'), '2026-11-15!');
  assert.equal(v('C2'), 10);
  assert.equal(v('C3'), 8);
  assert.equal(v('C4'), 2027);            // a formula that is more than one TEXT() call is typed as before
  assert.equal(v('C5'), '2026-11-15x');
});

test('concatenation results stay text; comparisons and arithmetic are typed as before', () => {
  const v = calc({ A1: '12', A2: 34, A3: '1,234.50', B1: '=A1&A2', B2: '=A3&""', B3: '=A1&A2=1234', B4: '=(A1&A2)*2', B5: '=B1*2', B6: '=A1&"-"&A2' });
  assert.equal(v('B1'), '1234');
  assert.equal(v('B2'), '1,234.50');
  assert.equal(typeof v('B3'), 'boolean');
  assert.equal(v('B4'), 2468);
  assert.equal(v('B5'), 2468);
  assert.equal(v('B6'), '12-34');
});

// ---- early cut-off and same-pass consistency ----
const lastPass = () => eng.window.__perfDiag.filter(d => d.fn === '_depTryExec' && d.phase === 'done').pop();
test('formulas whose inputs did not change are skipped, and results stay right', () => {
  setWorkbook(eng, [{ name: 'S', cells: { A1: 5, B1: '=IF(A1>0,1,0)', C1: '=B1*10', D1: '=C1+A1', E1: '=SUM(C1:D1)' } }]);
  fullRecalc(eng);
  eng.window.__perfDiag = [];
  editValue(eng, 0, 0, 0, 6);                    // B1 is recomputed but stays 1
  assert.equal(cellValue(eng, 0, 'C1'), 10);
  assert.equal(cellValue(eng, 0, 'D1'), 16);     // reads A1 directly: recomputed
  assert.equal(cellValue(eng, 0, 'E1'), 26);     // reads D1, which changed
  let d = lastPass();
  assert.equal(d.skipped, 1, 'C1 was skipped');
  assert.equal(d.evaluated, 3);
  editValue(eng, 0, 0, 0, -1);                   // now B1 changes, so everything follows
  assert.equal(cellValue(eng, 0, 'C1'), 0);
  assert.equal(cellValue(eng, 0, 'E1'), -1);
  assert.equal(lastPass().skipped, 0);
  eng.I.me.skipUnchangedDependents = false;      // switch
  try {
    editValue(eng, 0, 0, 0, -2);
    assert.equal(lastPass().skipped, 0);
    assert.equal(lastPass().evaluated, 4);
  } finally { delete eng.I.me.skipUnchangedDependents; eng.window.__perfDiag = null; }
});
test('a cell showing an error is recalculated even if its inputs look unchanged', () => {
  const files = setWorkbook(eng, [{ name: 'S', cells: { A1: 5, B1: '=IF(A1>0,1,0)', C1: '=B1*10' } }]);
  fullRecalc(eng);
  files[0].data[0][2].v = '#N/A';                // stale error left in the grid
  editValue(eng, 0, 0, 0, 6);                    // B1 unchanged; C1 would be skipped
  assert.equal(cellValue(eng, 0, 'C1'), 10);
});
test('a full recalculation sees the display text of formula cells (HLOOKUP on date headers)', () => {
  const files = setWorkbook(eng, [{ name: 'S', rows: 10, cols: 8, cells: { A1: 46299, B1: '=A1+31', C1: '=B1+31', A2: 10, B2: 20, C2: 30, E1: 'Nov-26', F1: '=HLOOKUP(E1,A1:C2,2,0)', F2: '=F1*2' } }]);
  const fmt = () => ({ fa: 'MMM-yy', t: 'd' });
  files[0].data[0][0] = { v: 46299, m: 'Oct-26', ct: fmt() };
  files[0].data[0][1].ct = fmt();
  files[0].data[0][2].ct = fmt();
  fullRecalc(eng);
  assert.equal(cellValue(eng, 0, 'F1'), 20);
  assert.equal(cellValue(eng, 0, 'F2'), 40);
});

test('a formula on the sheet with id 0 is measured against its own sheet, not the active one', () => {
  const files = setWorkbook(eng, [
    { name: 'Wide', rows: 10, cols: 14, cells: { K1: 1, K2: 2, K3: 3, L1: '=SUM(K1:K3)', L2: '=Narrow!A1+L1' } },
    { name: 'Narrow', rows: 6, cols: 4, cells: { A1: 10, B1: '=Wide!L1*2' } },
  ]);
  // the first sheet of a real workbook has the NUMBER 0 as its id
  files[0].index = 0;
  files[0].calcChain.forEach(c => { c.index = 0; });
  const { h, p } = eng.I;
  h.currentSheetIndex = files[1].index;            // the narrow sheet is the one on screen
  h.flowdata = files[1].data;
  p.cellTextToIndexList = {};
  fullRecalc(eng);
  assert.equal(files[0].data[0][11].v, 6);
  assert.equal(files[0].data[1][11].v, 16);
  assert.equal(files[1].data[0][1].v, 12);
});

test('DAYS360 counts across a year boundary', () => {
  const v = calc({ A1: '=DAYS360(46000,46341)', A2: '=DAYS360(DATE(2025,1,31),DATE(2025,3,31))', A3: '=DAYS360(DATE(2024,12,15),DATE(2025,1,15))', A4: '=DAYS360(DATE(2025,3,1),DATE(2025,1,1))' });
  assert.equal(v('A1'), 336);
  assert.equal(v('A2'), 60);
  assert.equal(v('A3'), 30);
  assert.equal(v('A4'), -60);
});
