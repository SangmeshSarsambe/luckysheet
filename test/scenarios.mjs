// Shared scenario workbooks + scripted edit sequences used by the golden tests.
import { setWorkbook } from './harness.mjs';

export function dump(eng) {
  const out = {};
  eng.I.h.luckysheetfile.forEach(sh => {
    sh.data.forEach((row, r) => row && row.forEach((cell, c) => {
      if (cell && cell.f != null) out[`${sh.name}!R${r + 1}C${c + 1}`] = cell.v;
    }));
  });
  return out;
}
export function fullRecalc(eng) {
  const { p } = eng.I;
  p.execFunctionGroup(undefined, undefined, undefined, undefined, undefined, false, undefined, true);
  p.groupValuesRefresh();
  p.execFunctionGlobalData = null;
  p._dependencyGet && p._dependencyGet();
}
// Simulates what updatecell does for a plain value edit on any sheet.
export function editValue(eng, sheetPos, r, c, v) {
  const { p, h } = eng.I;
  const sh = h.luckysheetfile[sheetPos];
  const prevIdx = h.currentSheetIndex;
  sh.data[r][c] = { v, m: String(v), ct: { fa: 'General', t: typeof v === 'number' ? 'n' : 'g' } };
  p.execFunctionGroup(r, c, v, sh.index);
  p.groupValuesRefresh();
  p.execFunctionGlobalData = null;
  h.currentSheetIndex = prevIdx;
}

// Fixed-width keys: no key is a substring of another, so the original's
// substring-matching MATCH (fixed in the new build) gives the same answers.
const key = n => 'K' + String(n).padStart(5, '0');

export function lookupWorkbook(eng, ROWS = 400, F = 60) {
  const data = {}, main = {}, wide = {};
  for (let r = 1; r <= ROWS; r++) {
    data['A' + r] = key(r); data['B' + r] = r * 1.5; data['C' + r] = r % 7; data['D' + r] = r % 2 ? 'odd' : 'even';
    data['E' + r] = r; // sorted numeric key
  }
  for (let c = 0; c < 20; c++) { const L = String.fromCharCode(65 + c); wide[L + '1'] = 'H' + c; wide[L + '2'] = c * 10; wide[L + '3'] = `=${L}2+1`; }
  for (let r = 1; r <= F; r++) {
    main['A' + r] = key(1 + (r * 37) % ROWS);
    main['B' + r] = `=VLOOKUP(A${r},Data!A:C,2,0)`;
    main['C' + r] = `=SUMIFS(Data!B:B,Data!C:C,${r % 7},Data!D:D,"odd")`;
    main['D' + r] = r === 1 ? '=B1' : `=D${r - 1}+B${r}`;
    main['E' + r] = `=INDEX(Data!B:B,MATCH(A${r},Data!A:A,0))`;
    main['F' + r] = `=VLOOKUP(${r * 3},Data!E1:E${ROWS},1,TRUE)`;
    main['G' + r] = `=COUNTIFS(Data!C1:C${ROWS},"<"&${r % 7})+COUNTIF(Data!D:D,"even")`;
    main['H' + r] = `=SUMPRODUCT(Data!B1:B50,Data!C1:C50)+${r}`;
    main['I' + r] = `=IF(B${r}>100,"big"&A${r},"small")`;
    main['J' + r] = `=SUM(B$1:B${r})`;
    main['K' + r] = `=HLOOKUP("H${r % 20}",Wide!A1:T3,3,0)`;
    main['L' + r] = `=IFERROR(XLOOKUP(A${r},Data!A1:A${ROWS},Data!B1:B${ROWS}),-1)`;
  }
  main['N1'] = '=SUM(D:D)'; main['N2'] = '=AVERAGE(Data!B:B)'; main['N3'] = '=MAX(J:J)-MIN(B:B)';
  main['N4'] = '=OFFSET(Data!A1,2,1)'; main['N5'] = '=INDIRECT("Data!B"&3)'; main['N6'] = '=COUNTA(Data!A:A)';
  main['N7'] = '=Data!B2&"-"&Data!D3'; main['N8'] = '=ROUND(N2/3,2)'; main['N9'] = '=MATCH(250,Data!E:E,1)';
  data['G1'] = '=SUM(Main!B1:B10)'; data['G2'] = '=G1*2+Main!N1';
  return setWorkbook(eng, [
    { name: 'Main', rows: F + 10, cols: 16, cells: main },
    { name: 'Data', rows: ROWS + 10, cols: 8, cells: data },
    { name: 'Wide', rows: 6, cols: 22, cells: wide },
  ]);
}

// Returns an array of dumps: after full recalc and after each scripted edit.
export function runLookupScenario(eng, ROWS, F) {
  lookupWorkbook(eng, ROWS, F);
  const steps = [];
  fullRecalc(eng); steps.push(dump(eng));
  editValue(eng, 1, 4, 1, 9999); steps.push(dump(eng));          // Data!B5
  editValue(eng, 0, 0, 0, key(5)); steps.push(dump(eng));          // Main!A1 -> lookup key
  editValue(eng, 1, 9, 2, 3); steps.push(dump(eng));             // Data!C10 criteria column
  editValue(eng, 1, 2, 0, 'ZZ'); steps.push(dump(eng));          // Data!A3 key column
  editValue(eng, 2, 1, 5, 777); steps.push(dump(eng));           // Wide!F2
  editValue(eng, 1, 2, 3, 'odd'); steps.push(dump(eng));         // Data!D3
  editValue(eng, 0, 5, 0, key(1)); steps.push(dump(eng));          // Main!A6
  fullRecalc(eng); steps.push(dump(eng));
  return steps;
}

// Simulates updatecell for typing a formula into a cell of the current sheet:
// execfunction(..., true) evaluates + registers it, then the grid gets the cell.
export function typeFormula(eng, r, c, f) {
  const { p, h } = eng.I;
  const res = p.execfunction(f, r, c, undefined, true);
  h.flowdata[r][c] = { f: res[2], v: res[1] };
  p.groupValuesRefresh();
  p.execFunctionGlobalData = null;
}
// Simulates updatecell for typing a plain value over a formula cell (current sheet).
export function overwriteFormula(eng, r, c, v) {
  const { p, h } = eng.I;
  // updatecell strips the formula from the live cell before recalculating
  if (h.flowdata[r][c]) { delete h.flowdata[r][c].f; delete h.flowdata[r][c].m; }
  p.delFunctionGroup(r, c);
  p.execFunctionGroup(r, c, v);
  h.flowdata[r][c] = { v, m: String(v), ct: { fa: 'General', t: 'n' } };
  p.groupValuesRefresh();
  p.execFunctionGlobalData = null;
}

export function runStructureScenario(eng) {
  setWorkbook(eng, [
    { name: 'S', rows: 40, cols: 10, cells: { A1: 1, A2: 2, A3: 3, B1: '=A1*2', B2: '=B1+A2', C1: '=SUM(A1:B3)', D1: '=Other!A1+B2' } },
    { name: 'Other', rows: 20, cols: 6, cells: { A1: 100, B1: '=S!C1*2', B2: '=SUM(S!A:A)' } },
  ]);
  const steps = [];
  fullRecalc(eng); steps.push(dump(eng));
  typeFormula(eng, 4, 4, '=B2*10'); steps.push(dump(eng));        // new formula E5
  typeFormula(eng, 5, 4, '=E5+A3'); steps.push(dump(eng));        // new formula E6 depending on E5
  editValue(eng, 0, 1, 0, 50); steps.push(dump(eng));             // A2 -> B2 -> E5 -> E6, C1, Other
  typeFormula(eng, 0, 1, '=A1*3'); steps.push(dump(eng));         // change existing formula B1
  editValue(eng, 0, 0, 0, 7); steps.push(dump(eng));              // A1
  overwriteFormula(eng, 1, 1, 5); steps.push(dump(eng));          // B2 becomes a constant
  editValue(eng, 0, 1, 0, 60); steps.push(dump(eng));             // A2 no longer feeds B2
  editValue(eng, 0, 2, 0, 9); steps.push(dump(eng));              // A3 -> E6, C1
  editValue(eng, 1, 0, 0, 500); steps.push(dump(eng));            // Other!A1 -> S!D1
  return steps;
}

// Running totals over a column that itself contains formulas, decimals, text, blanks
// and an error; edits land inside ranges that were already summed.
export function runRunningTotalScenario(eng, N = 120) {
  const cells = {};
  for (let r = 1; r <= N; r++) {
    if (r % 17 === 0) cells['A' + r] = 'text';
    else if (r % 23 === 0) { /* blank */ }
    else cells['A' + r] = r % 5 === 0 ? `=B${r}*0.1+C1` : r * 1.25;
    cells['B' + r] = r;
    cells['D' + r] = `=SUM(A$1:A${r})`;
    cells['E' + r] = `=SUM(A$1:B${r})`;
    cells['F' + r] = `=SUM(D$1:D${r})+AVERAGE(A$1:A${r})`;
    cells['G' + r] = `=SUM(A$3:A${Math.max(3, r)})-SUM(A$1:A${r})`;
  }
  cells['C1'] = 0.5;
  cells['H1'] = `=SUM(A1:A${N})+SUM(A1:A${N})`;
  setWorkbook(eng, [{ name: 'S', rows: N + 5, cols: 10, cells }]);
  const steps = [];
  fullRecalc(eng); steps.push(dump(eng));
  editValue(eng, 0, 0, 0, 1000.5); steps.push(dump(eng));        // A1
  editValue(eng, 0, 0, 2, 2.75); steps.push(dump(eng));          // C1 -> every 5th A -> sums
  editValue(eng, 0, 59, 1, 7); steps.push(dump(eng));            // B60 -> A60 -> sums below
  editValue(eng, 0, 40, 0, '#N/A'); steps.push(dump(eng));       // error inside the ranges
  editValue(eng, 0, 40, 0, 3); steps.push(dump(eng));            // error removed
  editValue(eng, 0, N - 1, 0, 9.125); steps.push(dump(eng));     // last row only
  fullRecalc(eng); steps.push(dump(eng));
  return steps;
}

// AVERAGEIFS / AVERAGEIF / MAXIFS / MINIFS / HLOOKUP over shared ranges, with text,
// blanks, zeros and numeric-looking text in the criteria columns.
export function runIfsScenario(eng, N = 200, F = 40) {
  const data = {}, main = {};
  const cats = ['north', 'south', 'east', 'west', '10', 20, 0];
  for (let r = 1; r <= N; r++) {
    if (r % 13 !== 0) data['A' + r] = cats[r % cats.length];
    data['B' + r] = r % 11 === 0 ? 'n/a' : (r % 9) * 2.5;
    data['C' + r] = r % 4;
    data['D' + r] = r % 3 === 0 ? 0 : r;
  }
  for (let c = 0; c < 15; c++) { const L = String.fromCharCode(65 + c); data[L + (N + 2)] = c % 3 === 0 ? 'M' + c : c * 7; data[L + (N + 3)] = c * 100 + 1; }
  for (let r = 1; r <= F; r++) {
    const cat = cats[r % cats.length], q = typeof cat === 'string' ? `"${cat}"` : cat;
    main['A' + r] = cat;
    main['B' + r] = `=AVERAGEIFS(Data!D1:D${N},Data!A1:A${N},A${r},Data!C1:C${N},${r % 4})`;
    main['C' + r] = `=IFERROR(AVERAGEIFS(Data!B:B,Data!A:A,${q}),"none")`;
    main['D' + r] = `=MAXIFS(Data!D1:D${N},Data!A1:A${N},A${r})`;
    main['E' + r] = `=MINIFS(Data!D1:D${N},Data!C1:C${N},${r % 4},Data!A1:A${N},A${r})`;
    main['F' + r] = `=IFERROR(AVERAGEIF(Data!A1:A${N},A${r},Data!D1:D${N}),0)`;
    main['G' + r] = `=IFERROR(AVERAGEIF(Data!D1:D${N},">${r * 3}"),0)`;
    main['H' + r] = `=IFERROR(HLOOKUP(${r % 3 === 0 ? `"M${(r % 5) * 3}"` : (r % 15) * 7},Data!A${N + 2}:O${N + 3},2,0),"miss")`;
    main['I' + r] = `=SUMIFS(Data!D1:D${N},Data!A1:A${N},A${r})+COUNTIFS(Data!C1:C${N},${r % 4},Data!A1:A${N},A${r})`;
  }
  setWorkbook(eng, [{ name: 'Main', rows: F + 5, cols: 12, cells: main }, { name: 'Data', rows: N + 8, cols: 16, cells: data }]);
  const steps = [];
  fullRecalc(eng); steps.push(dump(eng));
  editValue(eng, 1, 4, 0, 'west'); steps.push(dump(eng));      // Data!A5 category
  editValue(eng, 1, 9, 3, 5000); steps.push(dump(eng));        // Data!D10 value
  editValue(eng, 1, 20, 2, 3); steps.push(dump(eng));          // Data!C21 second criterion
  editValue(eng, 0, 2, 0, 'south'); steps.push(dump(eng));     // Main!A3 criterion cell
  editValue(eng, 1, N + 1, 3, 'M9'); steps.push(dump(eng));    // HLOOKUP header cell
  fullRecalc(eng); steps.push(dump(eng));
  return steps;
}

// XLOOKUP: exact (forward/reverse), not-found value, numeric and mixed-case text keys,
// duplicates, blanks, row vectors, matrix return, plus the modes that still scan.
export function runXlookupScenario(eng, N = 300, F = 50) {
  const data = {}, main = {};
  for (let r = 1; r <= N; r++) {
    data['A' + r] = r % 29 === 0 ? '' : (r % 3 === 0 ? r % 40 : (r % 2 ? 'Key' : 'KEY') + (r % 60));
    data['B' + r] = r * 2;
    data['C' + r] = 'v' + r;
    data['D' + r] = r;              // sorted numbers
  }
  for (let c = 0; c < 12; c++) { const L = String.fromCharCode(65 + c); data[L + (N + 2)] = 'h' + (c % 5); data[L + (N + 3)] = c + 1000; }
  for (let r = 1; r <= F; r++) {
    main['A' + r] = r % 4 === 0 ? r % 40 : 'key' + (r % 70);
    main['B' + r] = `=XLOOKUP(A${r},Data!A1:A${N},Data!B1:B${N},"none")`;
    main['C' + r] = `=XLOOKUP(A${r},Data!A1:A${N},Data!B1:B${N},-1,0,-1)`;
    main['D' + r] = `=IFERROR(XLOOKUP(A${r},Data!A:A,Data!C:C),"nf")`;
    main['E' + r] = `=XLOOKUP(${r * 5}.5,Data!D1:D${N},Data!B1:B${N},0,-1)`;
    main['F' + r] = `=XLOOKUP(${r * 5}.5,Data!D1:D${N},Data!B1:B${N},0,1,2)`;
    main['G' + r] = `=XLOOKUP("h${r % 6}",Data!A${N + 2}:L${N + 2},Data!A${N + 3}:L${N + 3},"x")`;
    main['H' + r] = `=XLOOKUP("key${r % 9}*",Data!A1:A${N},Data!B1:B${N},"w",2)`;
    main['I' + r] = `=SUM(XLOOKUP(A${r},Data!A1:A${N},Data!B1:D${N},0))`;
  }
  setWorkbook(eng, [{ name: 'Main', rows: F + 5, cols: 12, cells: main }, { name: 'Data', rows: N + 8, cols: 14, cells: data }]);
  const steps = [];
  fullRecalc(eng); steps.push(dump(eng));
  editValue(eng, 1, 6, 0, 'key5'); steps.push(dump(eng));       // Data!A7 lookup key
  editValue(eng, 1, 10, 1, 9999); steps.push(dump(eng));        // Data!B11 return value
  editValue(eng, 0, 4, 0, 'KEY11'); steps.push(dump(eng));      // Main!A5 lookup value
  editValue(eng, 1, N + 1, 2, 'h5'); steps.push(dump(eng));     // header in the row vector
  fullRecalc(eng); steps.push(dump(eng));
  return steps;
}
