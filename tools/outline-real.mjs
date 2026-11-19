// Grouping on the real workbook (data/sheets, made by tools/split-workbook.mjs) in headless Edge:
// on its biggest formula sheet, groups rows and columns, times collapse/expand/level actions,
// and checks that no cell value or formula changes and nothing is recalculated.
//   node tools/serve.mjs                 (in another terminal)
//   node tools/outline-real.mjs [sheet name, default "Actuals"]
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const sheetName = process.argv[2] || 'Actuals';
if (!fs.existsSync('data/sheets/summary.json')) { console.log('data/sheets/summary.json not found: run tools/split-workbook.mjs first'); process.exit(0); }
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 900000, args: ['--window-size=1400,900'] });
let failures = 0, n = 0;
const check = (name, ok, info = '') => { n++; if (!ok) failures++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); };
const wait = ms => new Promise(r => setTimeout(r, ms));
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 300)));
  page.on('dialog', d => d.dismiss());
  await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=newhooks', { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 900000, polling: 250 });
  await wait(1500);
  const info = await page.evaluate(async name => {
    const order = luckysheet.getAllSheets().findIndex(s => s.name === name);
    luckysheet.setSheetActive(order);
    await new Promise(r => setTimeout(r, 1500));
    const h = luckysheet.__internals.h;
    return { order, rows: h.flowdata.length, cols: h.flowdata[0].length, formulas: (h.luckysheetfile[order].calcChain || []).length };
  }, sheetName);
  console.log(`${sheetName}: ${info.rows} rows x ${info.cols} columns, ${info.formulas} formulas`);
  check('sheet found', info.order >= 0);
  await wait(1500);

  const r = await page.evaluate(async () => {
    const h = luckysheet.__internals.h, p = luckysheet.__internals.p;
    const snap = () => JSON.stringify(h.flowdata.map(row => row.map(c => c == null ? null : [c.v, c.f, c.m])));
    const before = snap();
    // count recalculations: wrap the recalculation entry points
    let recalcs = 0;
    for (const k of ['execFunctionGroup', 'execFunctionGroupChanged']) {
      const f = p[k];
      if (typeof f === 'function') p[k] = function (...a) { recalcs++; return f.apply(this, a); };
    }
    const rows = h.flowdata.length, cols = h.flowdata[0].length;
    const t = {};
    let t0 = performance.now();
    // rows: blocks of 100 with an inner group of 50; columns: blocks of 10 with inner groups of 4
    for (let s = 1; s + 98 < rows; s += 100) { luckysheet.groupRows(s, s + 97); luckysheet.groupRows(s + 10, s + 59); }
    for (let s = 2; s + 8 < cols; s += 10) { luckysheet.groupColumns(s, s + 8); luckysheet.groupColumns(s + 2, s + 5); }
    t.build = Math.round(performance.now() - t0);
    await new Promise(r => setTimeout(r, 1500));
    const time = (name, fn) => { const a = performance.now(); fn(); t[name] = Math.round(performance.now() - a); };
    time('collapseAllRows', () => luckysheet.collapseAllGroups('row'));
    time('expandAllRows', () => luckysheet.expandAllGroups('row'));
    time('rowLevel2', () => luckysheet.setOutlineLevel('row', 2));
    time('oneRowGroup', () => { luckysheet.expandGroup('row', 11); luckysheet.collapseGroup('row', 11); });
    time('collapseAllCols', () => luckysheet.collapseAllGroups('column'));
    time('expandAllCols', () => luckysheet.expandAllGroups('column'));
    time('undo', () => luckysheet.undo());
    time('redo', () => luckysheet.redo());
    const groups = luckysheet.getOutline();
    time('clear', () => luckysheet.clearOutline());
    await new Promise(r => setTimeout(r, 1500));
    return { t, rowGroups: groups.rows.groups.length, colGroups: groups.cols.groups.length, same: snap() === before, recalcs, hiddenLeft: Object.keys(h.config.rowhidden || {}).length + Object.keys(h.config.colhidden || {}).length };
  });
  console.log(JSON.stringify(r.t));
  check(`groups made: ${r.rowGroups} row, ${r.colGroups} column`, r.rowGroups > 10 && r.colGroups > 10);
  for (const k of ['collapseAllRows', 'expandAllRows', 'rowLevel2', 'oneRowGroup', 'collapseAllCols', 'expandAllCols', 'undo', 'redo', 'clear'])
    check(`${k} < 150 ms`, r.t[k] < 150, r.t[k] + ' ms');
  check('no cell value or formula changed', r.same);
  check('nothing recalculated', r.recalcs === 0, r.recalcs + ' recalculations');
  check('clear outline leaves nothing hidden', r.hiddenLeft === 0, String(r.hiddenLeft));
  check('no page errors', pageErrors.length === 0, pageErrors.slice(0, 3).join(' | '));
} finally {
  await browser.close();
}
console.log(`\n${n - failures}/${n} passed`);
process.exit(failures ? 1 : 0);
