// Functional test in a real browser (headless Edge) on a small workbook with known
// answers: row/column insert and delete, undo/redo, sheet rename/add/copy/delete.
// After every step it reads each labelled formula (text + value) from every sheet,
// checks the expected values where they are known, and saves everything so two builds
// can be compared.
//   node tools/serve.mjs                         (in another terminal)
//   node tools/functional-test.mjs newhooks      -> data/functional-newhooks.json
//   node tools/functional-test.mjs orighooks
//   node tools/functional-test.mjs --diff orighooks newhooks
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

if (process.argv[2] === '--diff') {
  const [a, b] = [process.argv[3], process.argv[4]].map(e => JSON.parse(fs.readFileSync(`data/functional-${e}.json`, 'utf8')));
  let bad = 0;
  a.steps.forEach((s, i) => {
    const t = b.steps[i] || { state: {} };
    const keys = new Set([...Object.keys(s.state), ...Object.keys(t.state)]);
    const diffs = [];
    for (const k of keys) { const x = JSON.stringify(s.state[k]), y = JSON.stringify(t.state[k]); if (x !== y) diffs.push(`${k}: ${x} | ${y}`); }
    if (s.error !== t.error) diffs.push(`error: ${s.error} | ${t.error}`);
    bad += diffs.length;
    console.log(`${String(i).padStart(2)} ${s.name.padEnd(44)} ${diffs.length ? 'DIFFERENT (' + diffs.length + ')' : 'same'}`);
    diffs.slice(0, 6).forEach(d => console.log('      ' + d));
  });
  console.log(bad ? `differences between ${process.argv[3]} and ${process.argv[4]}: ${bad}` : 'both builds behave the same on every step');
  process.exit(0);
}

const engine = process.argv[2] || 'newhooks';
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 600000, args: ['--window-size=1600,900'] });
const out = { engine, steps: [] };
let failures = 0;
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900 });
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 200)));
  await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}&data=../test/fixtures/structure.json`, { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 120000, polling: 100 });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(800);
  await page.evaluate(() => {
    const files = () => luckysheet.__internals.h.luckysheetfile;
    window.__order = name => files().findIndex(s => s.name === name);
    window.__go = name => luckysheet.setSheetActive(window.__order(name));
    // label -> { f, v } for every labelled formula on every sheet
    window.__state = () => {
      const st = {};
      for (const sh of files()) {
        let data = sh.data;
        if (!Array.isArray(data) || !data.length) continue;
        for (let r = 0; r < data.length; r++) { const row = data[r]; if (!row) continue; for (let c = 1; c < row.length; c++) {
          const lab = row[c];
          if (lab && typeof lab.v === 'string' && /^[a-z_0-9]+$/.test(lab.v) && lab.f == null) {
            const cell = row[c - 1];
            const v = cell == null ? null : cell.v;
            st[sh.name + '.' + lab.v] = { f: cell == null ? null : (cell.f == null ? null : cell.f), v: typeof v === 'number' ? Math.round(v * 1e6) / 1e6 : (v === undefined ? null : v) };
          }
        } }
      }
      st['#sheets'] = files().map(s => s.name).join(',');
      return st;
    };
  });
  // load every sheet's grid once
  for (const n of ['Data', 'Extra', 'Main']) { await page.evaluate(x => window.__go(x), n); await wait(300); }

  // expected values per step: { 'Sheet.label': value }  (only what is certain by hand)
  const BASE = { 'Main.sum': 55, 'Main.a5x2': 10, 'Main.sumcol': 55, 'Main.cross': 103, 'Main.vlookup': 30, 'Main.sumifs': 400, 'Main.last': 10, 'Main.chain': 65, 'Main.index': 4, 'Main.count': 10, 'Main.sumb': 550, 'Main.mixed': 9, 'Main.avg': 5.5, 'Main.spread': 9, 'Data.d_sum': 55, 'Data.d_a5': 5, 'Data.d_twice': 110, 'Data.d_mix': 665, 'Data.d_vlookup': 70, 'Extra.x_both': 110, 'Extra.x_data': 200, 'Extra.x_ratio': 5.5 };
  const WITH100 = { ...BASE, 'Main.sum': 155, 'Main.sumcol': 155, 'Main.chain': 165, 'Main.index': 3, 'Main.count': 11, 'Main.avg': Math.round(155 / 11 * 1e6) / 1e6, 'Main.spread': 99, 'Data.d_sum': 155, 'Data.d_twice': 310, 'Data.d_mix': 765, 'Extra.x_both': 310 };
  const AFTER_INSERT = { ...BASE, 'Main.index': 3 };
  const DEL5 = { ...BASE, 'Main.sum': 50, 'Main.a5x2': '#REF!', 'Main.sumcol': 50, 'Main.chain': '#REF!', 'Main.index': 4, 'Main.count': 9, 'Main.sumb': 500, 'Main.avg': Math.round(50 / 9 * 1e6) / 1e6, 'Main.sumifs': 400, 'Data.d_sum': 50, 'Data.d_a5': '#REF!', 'Data.d_twice': 100, 'Data.d_vlookup': 70, 'Extra.x_both': 100, 'Extra.x_ratio': 5 };
  delete DEL5['Data.d_mix'];   // error text may vary
  delete DEL5['Main.vlookup']; // that formula sits in the deleted row

  async function step(name, code, expect, opts = {}) {
    let error = null;
    try { await page.evaluate(`(async () => { ${code} })()`); } catch (e) { error = String(e.message).split('\n')[0].slice(0, 160); }
    await wait(opts.wait || 500);
    const state = await page.evaluate(() => window.__state());
    const wrong = [];
    if (expect) for (const [k, v] of Object.entries(expect)) { const got = state[k] ? state[k].v : undefined; if (JSON.stringify(got) !== JSON.stringify(v)) wrong.push(`${k}: expected ${JSON.stringify(v)}, got ${JSON.stringify(got)}${state[k] ? '  ' + state[k].f : ''}`); }
    const errs = pageErrors.splice(0);
    failures += wrong.length + (error ? 1 : 0) + errs.length;
    out.steps.push({ name, state, error, wrong, pageErrors: errs });
    console.log(`${String(out.steps.length - 1).padStart(2)} ${name.padEnd(44)} ${error ? 'ERROR ' + error : wrong.length ? 'WRONG (' + wrong.length + ')' : expect ? 'ok' : 'recorded'}${errs.length ? '  page errors: ' + errs.join(' | ') : ''}`);
    wrong.slice(0, 8).forEach(w => console.log('      ' + w));
  }
  const fullCheck = async (label, expect) => step(`${label}: full recalculation changes nothing`, `await new Promise(res => { let done = false; const fin = () => { if (!done) { done = true; res(); } }; try { luckysheet.refreshFormula(fin); } catch (e) { fin(); } setTimeout(fin, 1500); });`, expect, { wait: 700 });

  await step('initial', '', BASE);
  // ---- rows ----
  await step('insert a row above row 3 on Main', `window.__go('Main'); luckysheet.insertRow(2);`, AFTER_INSERT);
  await step('type 100 into the new cell A3', `luckysheet.setCellValue(2, 0, 100);`, WITH100);
  await fullCheck('after insert + edit', WITH100);
  await step('undo the edit', `luckysheet.undo();`, AFTER_INSERT);
  await step('undo the row insert', `luckysheet.undo();`, BASE);
  await step('redo the row insert', `luckysheet.redo();`, AFTER_INSERT);
  await step('redo the edit', `luckysheet.redo();`, WITH100);
  await step('delete the inserted row', `luckysheet.deleteRow(2, 2);`, BASE);
  await fullCheck('after delete', BASE);
  await step('insert 3 rows above row 1', `luckysheet.insertRow(0, { number: 3 });`, BASE);
  await step('undo', `luckysheet.undo();`, BASE);
  await step('delete row 5 (a referenced cell)', `luckysheet.deleteRow(4, 4);`, DEL5);
  await step('undo the delete', `luckysheet.undo();`, BASE);
  await step('insert a row on Data above row 2', `window.__go('Data'); luckysheet.insertRow(1);`, BASE);
  await step('type 50 into Data A2', `luckysheet.setCellValue(1, 0, 50);`, { ...BASE, 'Data.d_mix': 715 });
  await step('undo twice', `luckysheet.undo(); await new Promise(r => setTimeout(r, 400)); luckysheet.undo();`, BASE, { wait: 700 });
  await step('row insert recalculates with the new formula list', `window.__go('Main'); const p = luckysheet.__internals.p, edit = p._depChainEdit; let readded = 0;
    p._depChainEdit = function (...a) { readded++; return edit.apply(this, a); };
    try { luckysheet.insertRow(0); } finally { p._depChainEdit = edit; }
    if (readded) throw new Error(readded + ' formulas were added to the list again');`, BASE);
  await step('undo', `luckysheet.undo();`, BASE);
  await step('row insert ignores results left from the last calculation', `const p = luckysheet.__internals.p;
    p.execFunctionExist = [{ r: 0, c: 0, i: luckysheet.getSheet().index }]; p.execFunctionGroup(null, null, null, null); p.groupValuesRefresh();
    luckysheet.insertRow(0);`, BASE);
  await step('undo', `luckysheet.undo();`, BASE);
  await step('row insert shifts a sheet whose grid is not built', `const f = luckysheet.__internals.h.luckysheetfile[window.__order('Extra')], p = luckysheet.__internals.p, on = p._dependencyIndexEnabled, { data, celldata } = f;
    const texts = () => f.celldata.filter(x => x.v && x.v.f).map(x => x.v.f).join(' ; ');
    f.celldata = JSON.parse(JSON.stringify(luckysheet.transToCellData(data))); f.data = null;
    const before = texts(), want = '=Data!B1+Main!C2 ; =Data!A2 ; =SUM(Main!B2:B11)/Data!A1';
    p._dependencyIndexEnabled = () => false; // the index would build the grid first
    try { luckysheet.insertRow(0); const got = texts(); luckysheet.undo(); if (got !== want || texts() !== before) throw new Error(before + ' -> ' + got + ' -> ' + texts()); }
    finally { p._dependencyIndexEnabled = on; f.data = data; f.celldata = celldata; }`, BASE);
  // ---- columns ----
  await step('insert a column before A on Main', `window.__go('Main'); luckysheet.insertColumn(0);`, BASE);
  await step('type 7 into old A1 (now B1)', `luckysheet.setCellValue(0, 1, 7);`, { ...BASE, 'Main.sum': 61, 'Main.sumcol': 61, 'Main.chain': 71, 'Main.count': 10, 'Main.avg': 6.1, 'Main.spread': 8, 'Main.sumifs': 410, 'Data.d_vlookup': 10, 'Data.d_sum': 61, 'Data.d_twice': 122, 'Data.d_mix': 671, 'Extra.x_both': 122 });
  await step('undo the edit', `luckysheet.undo();`, BASE);
  await step('undo the column insert', `luckysheet.undo();`, BASE);
  await step('redo the column insert', `luckysheet.redo();`, BASE);
  await step('delete the inserted column', `luckysheet.deleteColumn(0, 0);`, BASE);
  await step('insert a column between A and B', `luckysheet.insertColumn(1);`, { ...BASE, 'Main.vlookup': '', 'Data.d_vlookup': '' });
  await step('undo', `luckysheet.undo();`, BASE);
  await step('delete column B (referenced by formulas)', `luckysheet.deleteColumn(1, 1);`, null);
  await step('undo the column delete', `luckysheet.undo();`, BASE);
  await fullCheck('after column operations', BASE);
  // ---- sheets ----
  await step('rename Data to Info', `luckysheet.setSheetName('Info', { order: window.__order('Data') });`, null);
  await step('edit Info A1 = 150', `window.__go('Info'); luckysheet.setCellValue(0, 0, 150);`, { 'Main.cross': 153, 'Info.d_mix': 715, 'Extra.x_ratio': Math.round(550 / 150 * 1e6) / 1e6 });
  await step('undo the edit', `luckysheet.undo();`, { 'Main.cross': 103, 'Info.d_mix': 665, 'Extra.x_ratio': 5.5 });
  await step('rename Info back to Data', `luckysheet.setSheetName('Data', { order: window.__order('Info') });`, BASE);
  await step('add a sheet', `luckysheet.setSheetAdd({ sheetObject: { name: 'Added' } });`, BASE, { wait: 900 });
  await step('formula on the new sheet reading Main', `window.__go('Added'); luckysheet.setCellValue(0, 0, '=Main!C1+1'); luckysheet.setCellValue(0, 1, 'added_plus1');`, { 'Added.added_plus1': 56 }, { wait: 800 });
  await step('edit Main A1 = 11', `window.__go('Main'); luckysheet.setCellValue(0, 0, 11);`, { 'Main.sum': 65, 'Added.added_plus1': 66, 'Data.d_sum': 65, 'Extra.x_both': 130 });
  await step('undo', `luckysheet.undo();`, { ...BASE, 'Added.added_plus1': 56 });
  await step('copy Main', `luckysheet.setSheetCopy({ order: window.__order('Main') });`, BASE, { wait: 1000 });
  await step('edit Main A2 = 12 after the copy', `window.__go('Main'); luckysheet.setCellValue(1, 0, 12);`, { 'Main.sum': 65, 'Data.d_sum': 65, 'Added.added_plus1': 66 });
  await step('undo', `luckysheet.undo();`, { ...BASE, 'Added.added_plus1': 56 });
  await step('delete the added sheet', `luckysheet.setSheetDelete({ order: window.__order('Added') });`, BASE, { wait: 900 });
  await step('insert a row on Main after sheet changes', `window.__go('Main'); luckysheet.insertRow(4);`, BASE);
  await step('type 1000 into the new row', `luckysheet.setCellValue(4, 0, 1000);`, { 'Main.sum': 1055, 'Main.sumcol': 1055, 'Data.d_sum': 1055, 'Extra.x_both': 2110, 'Main.count': 11 });
  await step('undo twice', `luckysheet.undo(); await new Promise(r => setTimeout(r, 400)); luckysheet.undo();`, BASE, { wait: 700 });
  const UNDO2 = `luckysheet.undo(); await new Promise(r => setTimeout(r, 400)); luckysheet.undo();`;
  // ---- range edges ----
  await step('insert a row above row 1 (top of every range)', `window.__go('Main'); luckysheet.insertRow(0);`, BASE);
  await step('type 500 into the new top row', `luckysheet.setCellValue(0, 0, 500);`, { ...BASE, 'Main.sumcol': 555 });
  await fullCheck('after top insert', { ...BASE, 'Main.sumcol': 555 });
  await step('undo twice', UNDO2, BASE, { wait: 700 });
  await step('insert a row just below the ranges (row 11)', `luckysheet.insertRow(10);`, BASE);
  await step('type 900 below the ranges', `luckysheet.setCellValue(10, 0, 900);`, { ...BASE, 'Main.sumcol': 955 });
  await step('undo twice', UNDO2, BASE, { wait: 700 });
  await step('insert a row below row 9 with insertRowBottom(8)', `luckysheet.insertRowBottom(8);`, null);
  await step('type 40 into it (inside the ranges)', `luckysheet.setCellValue(9, 0, 40);`, { 'Main.sum': 95, 'Main.sumcol': 95, 'Main.last': 10, 'Main.count': 11, 'Data.d_sum': 95, 'Extra.x_both': 190 });
  await fullCheck('after bottom insert', { 'Main.sum': 95, 'Data.d_sum': 95 });
  await step('undo twice', UNDO2, BASE, { wait: 700 });
  // ---- several rows at once ----
  await step('insert 2 rows above row 6', `luckysheet.insertRow(5, { number: 2 });`, BASE);
  await step('fill both new cells', `luckysheet.setRangeValue([[1000], [2000]], { range: { row: [5, 6], column: [0, 0] } });`, { 'Main.sum': 3055, 'Main.count': 12, 'Main.last': 10, 'Data.d_sum': 3055, 'Data.d_a5': 5, 'Data.d_twice': 6110, 'Extra.x_both': 6110 });
  await step('delete those 2 rows', `luckysheet.deleteRow(5, 6);`, BASE);
  await step('undo the delete', `luckysheet.undo();`, { 'Main.sum': 3055, 'Data.d_sum': 3055, 'Extra.x_both': 6110 });
  await step('redo the delete', `luckysheet.redo();`, BASE);
  await step('delete rows 2 to 3', `luckysheet.deleteRow(1, 2);`, { 'Main.sum': 50, 'Main.count': 8, 'Data.d_sum': 50, 'Data.d_a5': 5, 'Main.last': 10 });
  await step('undo', `luckysheet.undo();`, BASE);
  await step('redo, undo, redo, undo', `for (const op of ['redo', 'undo', 'redo', 'undo']) { luckysheet[op](); await new Promise(r => setTimeout(r, 500)); }`, BASE, { wait: 800 });
  await fullCheck('after repeated undo/redo', BASE);
  // ---- columns again, in the middle ----
  await step('insert 2 columns before C (the formula column)', `luckysheet.insertColumn(2, { number: 2 });`, BASE);
  await step('edit A1 = 21', `luckysheet.setCellValue(0, 0, 21);`, { 'Main.sum': 75, 'Main.chain': 85, 'Data.d_sum': 75, 'Data.d_twice': 150, 'Data.d_mix': 685, 'Extra.x_both': 150 });
  await step('undo twice', UNDO2, BASE, { wait: 700 });
  await step('delete column A (all inputs)', `luckysheet.deleteColumn(0, 0);`, null);
  await step('undo', `luckysheet.undo();`, BASE);
  await fullCheck('after deleting and restoring column A', BASE);
  // ---- sheets again ----
  await step('hide Data, edit Main A1 = 3', `luckysheet.setSheetHide(window.__order('Data')); await new Promise(r => setTimeout(r, 500)); window.__go('Main'); luckysheet.setCellValue(0, 0, 3);`, { 'Main.sum': 57, 'Data.d_sum': 57, 'Data.d_twice': 114, 'Extra.x_both': 114 }, { wait: 900 });
  await step('show Data again', `luckysheet.setSheetShow(window.__order('Data'));`, null, { wait: 900 });
  await step('set A1 back to 1', `window.__go('Main'); luckysheet.setCellValue(0, 0, 1);`, BASE);
  await step('move Extra one place left', `luckysheet.setSheetMove('left', { order: window.__order('Extra') });`, BASE, { wait: 800 });
  await step('edit Data A1 = 110 after the move', `window.__go('Data'); luckysheet.setCellValue(0, 0, 110);`, { 'Main.cross': 113, 'Data.d_mix': 675, 'Extra.x_ratio': 5 });
  await step('undo', `luckysheet.undo();`, BASE);
  await step('rename Main to Core', `luckysheet.setSheetName('Core', { order: window.__order('Main') });`, { 'Core.sum': 55, 'Data.d_sum': 55, 'Extra.x_both': 110 });
  await step('insert a row on Core, type 60', `window.__go('Core'); luckysheet.insertRow(3); await new Promise(r => setTimeout(r, 500)); luckysheet.setCellValue(3, 0, 60);`, { 'Core.sum': 115, 'Data.d_sum': 115, 'Data.d_twice': 230, 'Extra.x_both': 230 }, { wait: 900 });
  await step('undo twice, rename back to Main', UNDO2 + ` await new Promise(r => setTimeout(r, 400)); luckysheet.setSheetName('Main', { order: window.__order('Core') });`, BASE, { wait: 900 });
  await step('delete Extra (nothing reads it)', `luckysheet.setSheetDelete({ order: window.__order('Extra') });`, { 'Main.sum': 55, 'Data.d_sum': 55 }, { wait: 900 });
  await step('edit Main A1 = 2 after the sheet delete', `window.__go('Main'); luckysheet.setCellValue(0, 0, 2);`, { 'Main.sum': 56, 'Data.d_sum': 56, 'Data.d_twice': 112 });
  await step('undo', `luckysheet.undo();`, { 'Main.sum': 55, 'Data.d_sum': 55 });
  await fullCheck('at the end', { 'Main.sum': 55, 'Main.chain': 65, 'Data.d_sum': 55, 'Data.d_mix': 665 });
} finally { await browser.close(); }
fs.writeFileSync(`data/functional-${engine}.json`, JSON.stringify(out));
console.log(failures ? `\n${engine}: ${failures} problem(s)` : `\n${engine}: every checked step is right`);
