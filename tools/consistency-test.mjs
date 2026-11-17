// Consistency check on the real workbook in headless Edge: after each structural
// operation, every formula value is compared with what a forced full recalculation
// gives. A difference means the operation left a wrong (stale) value somewhere.
//   node tools/serve.mjs            (in another terminal)
//   node tools/consistency-test.mjs [newhooks|orighooks]
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const engine = process.argv[2] || 'newhooks';
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 1800000, args: ['--window-size=1600,900', '--js-flags=--max-old-space-size=12000'] });
let total = 0;
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900 });
  const errs = [];
  page.on('pageerror', e => errs.push(String(e.message).slice(0, 160)));
  await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}`, { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 1500000, polling: 500 });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(1500);
  await page.evaluate(() => {
    const I = luckysheet.__internals;
    window.__go = name => luckysheet.setSheetActive(I.h.luckysheetfile.findIndex(s => s.name === name));
    // formula text -> value, keyed by sheet + formula text + occurrence, so rows moving does not matter
    window.__snap = () => {
      const out = {};
      for (const sh of I.h.luckysheetfile) {
        if (!Array.isArray(sh.data)) continue;
        for (let r = 0; r < sh.data.length; r++) { const row = sh.data[r]; if (!row) continue; for (let c = 0; c < row.length; c++) { const cell = row[c]; if (cell && cell.f != null) out[sh.name + '!' + r + '_' + c] = [cell.f, cell.v]; } }
      }
      return out;
    };
    window.__full = () => { I.p.execFunctionGroup(undefined, undefined, undefined, undefined, undefined, false, undefined, true); I.p.groupValuesRefresh(); I.p.execFunctionGlobalData = null; };
    window.__diff = (a, b) => {
      let n = 0; const ex = [];
      const same = (x, y) => x === y || (typeof x === 'number' && typeof y === 'number' && Math.abs(x - y) <= 1e-9 * Math.max(1, Math.abs(x))) || JSON.stringify(x) === JSON.stringify(y);
      for (const k in b) { const x = a[k], y = b[k]; if (!x) { n++; ex.length < 4 && ex.push([k, 'missing', y]); } else if (!same(x[1], y[1])) { n++; ex.length < 4 && ex.push([k, x[0], 'after operation: ' + JSON.stringify(x[1]), 'full recalculation: ' + JSON.stringify(y[1])]); } }
      return { n, ex };
    };
  });
  for (const n of ['Monthly Summary', 'Weekly Summary', 'Planned vs Actuals', 'Actuals', 'Forecast', 'Business BB Tech Carmona', 'Wireline Carmona', 'BMC Carmona', '25627_PH008_PHL12']) { await page.evaluate(x => window.__go(x), n); await wait(700); }
  // start from a consistent state
  await page.evaluate(() => window.__full());
  await wait(500);
  async function check(name, code) {
    let error = null;
    const t0 = Date.now();
    try { await page.evaluate(`(async () => { ${code} })()`); } catch (e) { error = String(e.message).split('\n')[0].slice(0, 140); }
    const ms = Date.now() - t0;
    await wait(1200);
    const res = await page.evaluate(() => { const a = window.__snap(); window.__full(); const b = window.__snap(); return { formulas: Object.keys(b).length, ...window.__diff(a, b) }; });
    total += res.n + (error ? 1 : 0) + errs.length;
    console.log(`${name.padEnd(46)} ${String(ms).padStart(6)} ms  ${error ? 'ERROR ' + error : res.n ? 'STALE VALUES: ' + res.n : 'consistent'}  (${res.formulas} formulas)${errs.length ? '  page errors: ' + errs.splice(0).join(' | ') : ''}`);
    res.ex.forEach(e => console.log('      ' + JSON.stringify(e).slice(0, 260)));
    await wait(300);
  }
  await check('nothing (baseline)', '');
  await check('Actuals: insert a row at 300', `window.__go('Actuals'); await new Promise(r => setTimeout(r, 600)); luckysheet.insertRow(300);`);
  await check('Actuals: undo the insert', `luckysheet.undo();`);
  await check('Actuals: redo the insert', `luckysheet.redo();`);
  await check('Actuals: delete that row', `luckysheet.deleteRow(300, 300);`);
  await check('Actuals: insert 3 rows at 20', `luckysheet.insertRow(20, { number: 3 });`);
  await check('Actuals: undo', `luckysheet.undo();`);
  await check('Actuals: delete row 500', `luckysheet.deleteRow(500, 500);`);
  await check('Actuals: undo the delete', `luckysheet.undo();`);
  await check('Actuals: insert a column at 10', `luckysheet.insertColumn(10);`);
  await check('Actuals: undo', `luckysheet.undo();`);
  await check('Actuals: delete column 30', `luckysheet.deleteColumn(30, 30);`);
  await check('Actuals: undo', `luckysheet.undo();`);
  await check('Forecast: insert a row at 100', `window.__go('Forecast'); await new Promise(r => setTimeout(r, 600)); luckysheet.insertRow(100);`);
  await check('Forecast: type a value in the new row', `luckysheet.setCellValue(100, 6, 1234);`);
  await check('Forecast: undo twice', `luckysheet.undo(); await new Promise(r => setTimeout(r, 800)); luckysheet.undo();`);
  await check('Monthly Summary: insert a row at 10', `window.__go('Monthly Summary'); await new Promise(r => setTimeout(r, 600)); luckysheet.insertRow(10);`);
  await check('Monthly Summary: undo', `luckysheet.undo();`);
  await check('Monthly Summary: insert a column at 40', `luckysheet.insertColumn(40);`);
  await check('Monthly Summary: undo', `luckysheet.undo();`);
  await check('rename Forecast to Plan', `luckysheet.setSheetName('Plan', { order: luckysheet.__internals.h.luckysheetfile.findIndex(s => s.name === 'Forecast') });`);
  await check('rename back to Forecast', `luckysheet.setSheetName('Forecast', { order: luckysheet.__internals.h.luckysheetfile.findIndex(s => s.name === 'Plan') });`);
} finally { await browser.close(); }
console.log(total ? `\n${engine}: ${total} problem(s)` : `\n${engine}: every operation left the workbook consistent`);
