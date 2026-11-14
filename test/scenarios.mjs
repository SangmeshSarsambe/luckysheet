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
