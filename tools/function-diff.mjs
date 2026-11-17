// Differential test of every built-in function: evaluates each function with several
// generated argument sets on the original bundle and on the new build (headless),
// and lists every case where the results differ.
// Usage: node tools/function-diff.mjs [--only NAME,NAME] [--json data/function-diff.json]
import fs from 'node:fs';
import { loadEngine, setWorkbook } from '../test/harness.mjs';

const only = (() => { const i = process.argv.indexOf('--only'); return i > -1 ? new Set(process.argv[i + 1].split(',')) : null; })();
const jsonOut = (() => { const i = process.argv.indexOf('--json'); return i > -1 ? process.argv[i + 1] : 'data/function-diff.json'; })();

// Sheet "S": A numbers, B more numbers, C text, D dates (serials, date format), E mixed,
// F booleans/blank/errors, G small ints, H text numbers, I second text, J sorted numbers
const N = 12;
const cells = {};
const nums = [3, -1.5, 0, 7, 2.25, 10, 4, 8, -3, 6, 1, 5];
const nums2 = [2, 4, 6, 8, 1, 3, 5, 7, 9, 0.5, 11, 12];
const texts = ['apple', 'Banana', 'cherry', 'date', 'Elder', 'fig', 'grape', 'apple', 'kiwi', 'lemon', 'mango', 'nut'];
const texts2 = ['x', 'y', 'z', 'x', 'y', 'z', 'x', 'y', 'z', 'x', 'y', 'z'];
for (let i = 0; i < N; i++) {
  const r = i + 1;
  cells['A' + r] = nums[i]; cells['B' + r] = nums2[i]; cells['C' + r] = texts[i];
  cells['G' + r] = (i % 5) + 1; cells['H' + r] = String(nums2[i]); cells['I' + r] = texts2[i]; cells['J' + r] = (i + 1) * 10;
  if (i % 4 === 0) cells['E' + r] = 'txt' + i; else if (i % 4 === 1) cells['E' + r] = i * 1.5; else if (i % 4 === 2) cells['E' + r] = true;
}
cells.F1 = true; cells.F2 = false; cells.F4 = '#N/A'; cells.F5 = 0; cells.F6 = 'abc';
cells.K1 = 'The quick brown fox'; cells.K2 = '  padded  text  '; cells.K3 = 'a,b,c'; cells.K4 = 'ABC123'; cells.K5 = '12/31/2025';
cells.K6 = 'https://example.com/a?b=1'; cells.K7 = 'Ünïcödé'; cells.K8 = '';

const SCALARS = ['0', '1', '2', '3', '-2', '0.5', '2.5', '10', '100', '"abc"', '"5"', 'TRUE', 'FALSE', '46341', '"2026-11-15"', '""', '1.234', '-0.75', '"a*"', '">3"'];
const REFS = ['A1', 'A2', 'C1', 'D1', 'G3', 'K1', 'K2', 'K3', 'K4', 'F1', 'H2', 'B5'];
const RANGES = ['A1:A12', 'B1:B12', 'C1:C12', 'D1:D12', 'E1:E12', 'G1:G12', 'J1:J12', 'A1:B12', 'A1:C4', 'I1:I12', 'H1:H12', 'A:A'];
let seed = 7;
const rnd = n => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; };
function argFor(type, k) {
  const t = String(type || '');
  if (/range/.test(t) && !/rangeall|rangenumber|rangestring/.test(t)) return RANGES[(k + rnd(RANGES.length)) % RANGES.length];
  if (/rangeall|rangenumber|rangestring|rangedate/.test(t) && k % 2 === 0) return (k % 4 === 0 ? RANGES : REFS)[(k + rnd(12)) % 12];
  if (/string/.test(t)) return ['"abc"', 'C2', 'K1', '"Hello World"', 'K3', '"x"'][(k + rnd(6)) % 6];
  if (/date/.test(t)) return ['46341', 'D2', '"2026-11-15"', 'D5', '45000'][(k + rnd(5)) % 5];
  if (/number/.test(t)) return ['1', '2', '3', '0.5', 'A4', 'G2', '-1', '10', 'B3', '0'][(k + rnd(10)) % 10];
  if (/bool/.test(t)) return ['TRUE', 'FALSE', 'F1'][(k + rnd(3)) % 3];
  return SCALARS[(k + rnd(SCALARS.length)) % SCALARS.length];
}
// hand-written cases for functions whose arguments the generic generator cannot hit well
const EXTRA = {
  VLOOKUP: ['=VLOOKUP("fig",C1:I12,2,0)', '=VLOOKUP(7,A1:B12,2,0)', '=VLOOKUP(55,J1:J12,1,TRUE)', '=VLOOKUP("APPLE",C1:C12,1,0)', '=VLOOKUP("zzz",C1:C12,1,0)', '=VLOOKUP("a*",C1:D12,1,0)'],
  HLOOKUP: ['=HLOOKUP(3,A1:B12,2,0)', '=HLOOKUP("apple",C1:D3,2,0)'],
  XLOOKUP: ['=XLOOKUP("fig",C1:C12,A1:A12)', '=XLOOKUP("zz",C1:C12,A1:A12,"none")', '=XLOOKUP(55,J1:J12,A1:A12,0,-1)', '=XLOOKUP(55,J1:J12,A1:A12,0,1)', '=XLOOKUP("apple",C1:C12,A1:A12,0,0,-1)', '=XLOOKUP("a*",C1:C12,A1:A12,0,2)'],
  MATCH: ['=MATCH("fig",C1:C12,0)', '=MATCH(7,A1:A12,0)', '=MATCH(55,J1:J12,1)', '=MATCH("APPLE",C1:C12,0)', '=MATCH("a?ple",C1:C12,0)', '=MATCH(0,A1:A12,0)'],
  INDEX: ['=INDEX(A1:C12,3,2)', '=INDEX(A1:A12,5)', '=INDEX(A1:C4,0,2)', '=SUM(INDEX(A1:C12,0,1))', '=INDEX(C1:C12,MATCH("fig",C1:C12,0))'],
  SUMIF: ['=SUMIF(A1:A12,">3")', '=SUMIF(I1:I12,"x",A1:A12)', '=SUMIF(C1:C12,"a*",A1:A12)', '=SUMIF(A1:A12,"<>0")', '=SUMIF(G1:G12,2,B1:B12)'],
  SUMIFS: ['=SUMIFS(A1:A12,I1:I12,"x",G1:G12,">2")', '=SUMIFS(B1:B12,C1:C12,"apple")', '=SUMIFS(A1:A12,A1:A12,"<>0",I1:I12,"<>z")'],
  COUNTIF: ['=COUNTIF(A1:A12,">3")', '=COUNTIF(C1:C12,"apple")', '=COUNTIF(C1:C12,"*a*")', '=COUNTIF(E1:E12,TRUE)', '=COUNTIF(A1:A12,0)'],
  COUNTIFS: ['=COUNTIFS(I1:I12,"x",G1:G12,">2")', '=COUNTIFS(A1:A12,">0",A1:A12,"<8")'],
  AVERAGEIF: ['=AVERAGEIF(A1:A12,">3")', '=AVERAGEIF(I1:I12,"y",B1:B12)'],
  AVERAGEIFS: ['=AVERAGEIFS(B1:B12,I1:I12,"x",G1:G12,">1")'],
  MAXIFS: ['=MAXIFS(A1:A12,I1:I12,"y")'], MINIFS: ['=MINIFS(B1:B12,I1:I12,"z")'],
  SUMPRODUCT: ['=SUMPRODUCT(A1:A12,B1:B12)', '=SUMPRODUCT((I1:I12="x")*A1:A12)', '=SUMPRODUCT(--(A1:A12>2))'],
  OFFSET: ['=SUM(OFFSET(A1,2,0,3,1))', '=OFFSET(A1,1,1)'], INDIRECT: ['=INDIRECT("A3")', '=SUM(INDIRECT("A1:A"&G4))'],
  TEXT: ['=TEXT(46341,"yyyy-mm-dd")', '=TEXT(1234.567,"#,##0.00")', '=TEXT(0.256,"0.0%")', '=TEXT(46341.75,"hh:mm")', '=TEXT(D3,"mmm-yy")', '=TEXT(-5,"0.00")'],
  DATE: ['=DATE(2026,11,15)', '=DATE(2026,13,1)', '=DATE(2026,2,30)', '=DATE(26,1,1)'],
  IF: ['=IF(A1>2,"y","n")', '=IF(C1="apple",1,2)', '=IF(F4,1,2)', '=IF(,1,2)'], IFERROR: ['=IFERROR(1/0,"err")', '=IFERROR(VLOOKUP("zz",C1:C12,1,0),"nf")', '=IFERROR(A1,"x")'],
  IFS: ['=IFS(A1>5,"big",A1>2,"mid",TRUE,"small")'], SWITCH: ['=SWITCH(G2,1,"one",2,"two","other")'],
  CONCATENATE: ['=CONCATENATE(C1," ",A1)'], CONCAT: ['=CONCAT(C1:C3)'], TEXTJOIN: ['=TEXTJOIN(",",TRUE,C1:C4)'],
  UNIQUE: ['=COUNTA(UNIQUE(I1:I12))'], SORT: ['=INDEX(SORT(A1:A12),1)'], FILTER: ['=SUM(FILTER(A1:A12,A1:A12>3))'],
  ROUND: ['=ROUND(2.345,2)', '=ROUND(-2.5,0)', '=ROUND(1234.5,-2)'], SUM: ['=SUM(A1:A12)', '=SUM(A:A)', '=SUM(E1:E12)', '=SUM(A1,B1,"3",TRUE)', '=SUM(F1:F12)'],
  AVERAGE: ['=AVERAGE(A1:A12)', '=AVERAGE(E1:E12)'], COUNT: ['=COUNT(A1:F12)'], COUNTA: ['=COUNTA(A1:F12)'], COUNTBLANK: ['=COUNTBLANK(E1:F12)'],
  NETWORKDAYS: ['=NETWORKDAYS(46300,46341)', '=NETWORKDAYS(D1,D5)'], DATEDIF: ['=DATEDIF(46000,46341,"m")', '=DATEDIF(46000,46341,"y")', '=DATEDIF(D1,D6,"d")'],
  EOMONTH: ['=EOMONTH(46341,1)', '=EOMONTH(D2,-1)'], EDATE: ['=EDATE(46341,-3)', '=EDATE(D4,2)'], WEEKDAY: ['=WEEKDAY(46341,2)', '=WEEKDAY(D3)'], WEEKNUM: ['=WEEKNUM(46341)'],
  YEARFRAC: ['=YEARFRAC(46000,46341)'], DAYS360: ['=DAYS360(46000,46341)'], TODAY: ['=TODAY()>46000'], NOW: ['=NOW()>46000'],
  LEFT: ['=LEFT(K1,3)'], MID: ['=MID(K1,5,5)'], RIGHT: ['=RIGHT(K4,3)'], LEN: ['=LEN(K2)'], TRIM: ['=TRIM(K2)'], SUBSTITUTE: ['=SUBSTITUTE(K3,",",";")'], FIND: ['=FIND("q",K1)'], SEARCH: ['=SEARCH("QUICK",K1)'],
  VALUE: ['=VALUE("12.5")', '=VALUE(H3)'], UPPER: ['=UPPER(K7)'], PROPER: ['=PROPER("hello world")'], REPT: ['=REPT("ab",3)'],
  RANK: ['=RANK(A4,A1:A12)'], LARGE: ['=LARGE(A1:A12,2)'], SMALL: ['=SMALL(A1:A12,2)'], MEDIAN: ['=MEDIAN(A1:A12)'], MODE: ['=MODE(G1:G12)'], STDEV: ['=STDEV(A1:A12)'],
  ROUNDUP: ['=ROUNDUP(2.341,2)'], ROUNDDOWN: ['=ROUNDDOWN(-2.349,2)'], MOD: ['=MOD(-7,3)'], INT: ['=INT(-2.5)'], ABS: ['=ABS(-3)'], POWER: ['=POWER(2,10)'], SQRT: ['=SQRT(16)'],
  PMT: ['=PMT(0.05/12,360,200000)'], NPV: ['=NPV(0.1,A1:A5)'], IRR: ['=IRR({-100,30,40,50})'], FV: ['=FV(0.05,10,-100)'],
  AND: ['=AND(A1>0,B1>0)'], OR: ['=OR(F2,A3>0)'], NOT: ['=NOT(F1)'], ISNUMBER: ['=ISNUMBER(H2)', '=ISNUMBER(A1)'], ISBLANK: ['=ISBLANK(F3)'], ISERROR: ['=ISERROR(F4)'], ISTEXT: ['=ISTEXT(C1)'],
  ROW: ['=ROW(A5)'], COLUMN: ['=COLUMN(C1)'], ROWS: ['=ROWS(A1:B12)'], COLUMNS: ['=COLUMNS(A1:C4)'], CHOOSE: ['=CHOOSE(2,"a","b","c")'], TRANSPOSE: ['=SUM(TRANSPOSE(A1:A3))'],
};

function buildCases(fnList) {
  const cases = [];
  for (const fn of fnList) {
    if (only && !only.has(fn.n)) continue;
    if (/^(GET_|LUCKY|DATA_|SPLINES|LINESPLINES|AREASPLINES|COLUMNSPLINES|STACKCOLUMNSPLINES|BARSPLINES|STACKBARSPLINES|DISCRETESPLINES|TRISTATESPLINES|PIESPLINES|BOXSPLINES|BULLETSPLINES|COMPOSESPLINES|REMOTE|IMPORT|WEBSERVICE|HYPERLINK$)/i.test(fn.n)) continue;
    const ps = Array.isArray(fn.p) ? fn.p : [];
    const min = Array.isArray(fn.m) ? fn.m[0] : 0, max = Array.isArray(fn.m) ? Math.min(fn.m[1], 6) : 3;
    const seen = new Set();
    for (let k = 0; k < 6; k++) {
      const count = Math.max(min, Math.min(max, min + (k % 3)));
      const args = [];
      for (let i = 0; i < count; i++) args.push(argFor(ps[Math.min(i, ps.length - 1)] && ps[Math.min(i, ps.length - 1)].type, k + i));
      const f = `=${fn.n}(${args.join(',')})`;
      if (!seen.has(f)) { seen.add(f); cases.push({ fn: fn.n, f }); }
    }
    for (const f of EXTRA[fn.n] || []) cases.push({ fn: fn.n, f });
  }
  return cases;
}

function run(file) {
  seed = 7; // same cases for both builds
  const eng = loadEngine(file);
  const fnList = eng.I.h.functionlist || Object.values(eng.window.luckysheet_function);
  const cases = buildCases(fnList);
  const out = [];
  const BATCH = 400;
  for (let start = 0; start < cases.length; start += BATCH) {
    const batch = cases.slice(start, start + BATCH);
    const sheetCells = { ...cells };
    batch.forEach((c, i) => { sheetCells['M' + (i + 1)] = c.f; });
    const files = setWorkbook(eng, [{ name: 'S', rows: BATCH + 5, cols: 16, cells: sheetCells }]);
    // D column: real date cells (number + date format), as loaded workbooks have them
    for (let i = 0; i < N; i++) files[0].data[i][3] = { v: 46300 + i * 7, m: 'd', ct: { fa: 'yyyy-MM-dd', t: 'd' } };
    const { p } = eng.I;
    try { p.execFunctionGroup(undefined, undefined, undefined, undefined, undefined, false, undefined, true); p.groupValuesRefresh(); } catch (e) { }
    p.execFunctionGlobalData = null;
    batch.forEach((c, i) => {
      const cell = files[0].data[i][12];
      let v = cell == null ? null : cell.v;
      if (typeof v === 'number') v = Math.round(v * 1e9) / 1e9;
      if (Array.isArray(v)) v = JSON.stringify(v).slice(0, 80);
      out.push({ fn: c.fn, f: c.f, v, m: cell && cell.m });
    });
  }
  return out;
}

const t0 = Date.now();
const a = run('js/luckysheet.umd.0.5.5.js');
const b = run('dist/luckysheet.umd.hooks.js');
const diffs = [];
const byFn = {};
const bIndex = new Map(b.map(x => [x.f, x]));
for (let i = 0; i < a.length; i++) {
  const x = a[i], y = bIndex.get(x.f) || { v: '(missing)' };
  const same = x.v === y.v || JSON.stringify(x.v) === JSON.stringify(y.v);
  if (!same) { diffs.push({ fn: x.fn, f: x.f, orig: x.v, now: y.v }); byFn[x.fn] = (byFn[x.fn] || 0) + 1; }
}
fs.writeFileSync(jsonOut, JSON.stringify({ total: a.length, diffs, all: a.map(x => [x.f, x.v, (bIndex.get(x.f) || {}).v]) }, null, 1));
console.log(`cases: ${a.length}, functions: ${new Set(a.map(x => x.fn)).size}, different: ${diffs.length}  (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
console.log('differences by function:', JSON.stringify(byFn));
for (const d of diffs) console.log(`  ${d.f.padEnd(52)} orig ${JSON.stringify(d.orig)}  ->  now ${JSON.stringify(d.now)}`);
