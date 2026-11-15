// Drives the dev page in a real (headless) browser with the real workbook and runs a
// fixed sequence of UI-level operations through the public luckysheet API.
// Usage: node tools/browser-test.mjs <new|orig> [sheets=all]   (server: node tools/serve.mjs)
// Writes data/browser-<engine>.json (timings + a dump of every formula value per step).
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const engine = process.argv[2] || 'new';
const sheetsArg = process.argv[3] ? '&sheets=' + process.argv[3] : '';
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 1800000, args: ['--window-size=1600,900', '--js-flags=--max-old-space-size=12000'] });
const page = await browser.newPage();
await page.setViewport({ width: 1600, height: 900 });
const consoleErrors = [];
page.on('pageerror', e => consoleErrors.push('pageerror: ' + String(e.message).slice(0, 300)));
page.on('console', m => { if (m.type() === 'error') consoleErrors.push('console: ' + m.text().slice(0, 300)); });

const out = { engine, steps: [], dumps: {} };
const t0 = Date.now();
await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}${sheetsArg}`, { timeout: 0 });
await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 1500000, polling: 500 });
await new Promise(r => setTimeout(r, 1500));
out.load = await page.evaluate(() => ({ fetchMs: window.__t.fetchMs, createMs: window.__t.createMs, errors: window.__t.errors }));
out.loadWallMs = Date.now() - t0;
console.log('loaded', JSON.stringify(out.load), 'wall', out.loadWallMs);

// helpers living in the page
await page.evaluate(() => {
  window.__dump = () => {
    const d = {};
    for (const sh of luckysheet.getAllSheets()) {
      if (!Array.isArray(sh.data)) continue;
      for (let r = 0; r < sh.data.length; r++) { const row = sh.data[r]; if (!row) continue; for (let c = 0; c < row.length; c++) { const cell = row[c]; if (cell && cell.f != null) d[sh.name + '!' + r + '_' + c] = cell.v; } }
    }
    return d;
  };
  window.__pickInput = (minRow, minCol) => {
    const data = luckysheet.flowdata();
    for (let r = minRow; r < data.length; r++) for (let c = minCol; c < data[r].length; c++) { const cell = data[r][c]; if (cell && cell.f == null && typeof cell.v === 'number') return [r, c, cell.v]; }
    return null;
  };
  window.__pickEmpty = (minRow) => {
    const data = luckysheet.flowdata();
    for (let r = minRow; r < data.length; r++) { const c = data[r].length - 1; if (data[r][c] == null || data[r][c].v == null) return [r, c]; }
    return null;
  };
  window.__time = async (fn) => { const t = performance.now(); const res = fn(); await new Promise(r => setTimeout(r, 0)); return [Math.round(performance.now() - t), res]; };
});

async function step(name, fnSource) {
  const before = consoleErrors.length;
  let ms = null, info = null, err = null;
  try {
    [ms, info] = await page.evaluate(`window.__time(() => { ${fnSource} })`);
    await new Promise(r => setTimeout(r, 400)); // let deferred redraws / timers run
  } catch (e) { err = String(e.message).slice(0, 300); }
  const dump = await page.evaluate(() => window.__dump());
  out.dumps[name] = dump;
  const rec = { name, ms, info, err, formulas: Object.keys(dump).length, newErrors: consoleErrors.slice(before) };
  out.steps.push(rec);
  console.log(name.padEnd(38), String(ms).padStart(7), 'ms', info != null ? JSON.stringify(info) : '', err ? 'ERR ' + err : '', rec.newErrors.length ? 'errors: ' + JSON.stringify(rec.newErrors) : '');
}

const order = name => `luckysheet.getAllSheets().findIndex(s => s.name === ${JSON.stringify(name)})`;
await step('initial', 'return luckysheet.getAllSheets().length');
await step('activate Forecast', `luckysheet.setSheetActive(${order('Forecast')}); return luckysheet.getSheet().name`);
await step('Forecast: edit input', `const p = window.__pickInput(100, 5); window.__p1 = p; luckysheet.setCellValue(p[0], p[1], p[2] + 1); return p`);
await step('Forecast: undo', 'luckysheet.undo(); return luckysheet.getCellValue(window.__p1[0], window.__p1[1])');
await step('Forecast: redo', 'luckysheet.redo(); return luckysheet.getCellValue(window.__p1[0], window.__p1[1])');
await step('Forecast: type new formula', `const e = window.__pickEmpty(100), p = window.__p1; window.__e1 = e; const col = n => { let s = ''; n++; while (n > 0) { s = String.fromCharCode(65 + (n - 1) % 26) + s; n = Math.floor((n - 1) / 26); } return s; }; luckysheet.setCellValue(e[0], e[1], '=' + col(p[1]) + (p[0] + 1) + '*2'); return luckysheet.getCellValue(e[0], e[1])`);
await step('Forecast: edit precedent of new', 'const p = window.__p1; luckysheet.setCellValue(p[0], p[1], p[2] + 5); return luckysheet.getCellValue(window.__e1[0], window.__e1[1])');
await step('Forecast: overwrite formula w/ value', 'const e = window.__e1; luckysheet.setCellValue(e[0], e[1], 123); return luckysheet.getCellValue(e[0], e[1])');
await step('Forecast: range clear + undo', 'const p = window.__p1; luckysheet.clearRange({ range: { row: [p[0], p[0] + 2], column: [p[1], p[1] + 2] } }); luckysheet.undo(); return luckysheet.getCellValue(p[0], p[1])');
await step('activate Actuals', `luckysheet.setSheetActive(${order('Actuals')}); return luckysheet.getSheet().name`);
await step('Actuals: edit input', `const p = window.__pickInput(100, 5); window.__p2 = p; luckysheet.setCellValue(p[0], p[1], p[2] + 1); return p`);
await step('Actuals: set range values', 'const p = window.__p2; luckysheet.setRangeValue([[1, 2, 3], [4, 5, 6]], { range: { row: [p[0] + 1, p[0] + 2], column: [p[1], p[1] + 2] } }); return 1');
await step('Actuals: undo', 'luckysheet.undo(); return 1');
await step('Actuals: delete row', 'luckysheet.deleteRow(310, 310); return luckysheet.flowdata().length');
await step('Actuals: edit after delete', 'const p = window.__pickInput(100, 5); luckysheet.setCellValue(p[0], p[1], p[2] + 3); return p');

// ---- fill-down and paste through the internal entry points (hook builds only) ----
if (engine.includes('hooks')) {
  const astep = async (name, body) => {
    const before = consoleErrors.length;
    let ms = null, info = null, err = null;
    try {
      [ms, info] = await page.evaluate('(async () => { const t = performance.now(); const r = await (async () => { ' + body + ' })(); return [Math.round(performance.now() - t), r]; })()');
      await new Promise(r => setTimeout(r, 800));
    } catch (e) { err = String(e.message).slice(0, 300); }
    const dump = await page.evaluate(() => window.__dump());
    out.dumps[name] = dump;
    const rec = { name, ms, info, err, formulas: Object.keys(dump).length, newErrors: consoleErrors.slice(before) };
    out.steps.push(rec);
    console.log(name.padEnd(38), String(ms).padStart(7), 'ms', info != null ? JSON.stringify(info) : '', err ? 'ERR ' + err : '', rec.newErrors.length ? 'errors: ' + JSON.stringify(rec.newErrors) : '');
  };
  await step('activate Forecast (2)', `luckysheet.setSheetActive(${order('Forecast')}); return luckysheet.getSheet().name`);
  await page.evaluate(() => {
    window.__pickFormula = (minRow, minCol) => { const data = luckysheet.flowdata(); for (let r = minRow; r < data.length - 400; r++) for (let c = minCol; c < data[r].length; c++) { const cell = data[r][c]; if (cell && typeof cell.f === 'string' && /[A-Z]+\d+/.test(cell.f) && cell.f.indexOf('!') < 0) return [r, c, cell.f]; } };
  });
  await astep('Forecast: fill formula down 300', 'const I = luckysheet.__internals, d = I.dropCell, q = window.__q = window.__pickFormula(900, 5); d.copyRange = { row: [q[0], q[0]], column: [q[1], q[1]] }; d.applyRange = { row: [q[0] + 1, q[0] + 300], column: [q[1], q[1]] }; d.direction = "down"; d.applyType = "1"; I.h.luckysheet_select_save = [{ row: [q[0], q[0] + 300], column: [q[1], q[1]], row_focus: q[0], column_focus: q[1] }]; await d.update(); return q');
  await step('Forecast: undo fill', 'luckysheet.undo(); return 1');
  await astep('Forecast: copy 200x6 block, paste', 'const I = luckysheet.__internals, q = window.__q; const src = { row: [q[0], q[0] + 199], column: [q[1], q[1] + 5] }; I.h.luckysheet_select_save = [{ row: [q[0] + 400, q[0] + 400], column: [q[1], q[1]], row_focus: q[0] + 400, column_focus: q[1] }]; await I.selection.pasteHandlerOfCopyPaste({ dataSheetIndex: I.h.currentSheetIndex, copyRange: [src], RowlChange: false, HasMC: false }); return src');
  await step('Forecast: undo paste', 'luckysheet.undo(); return 1');
}
await step('activate Weekly Summary', `luckysheet.setSheetActive(${order('Weekly Summary')}); return luckysheet.getSheet().name`);
await step('activate Over Under', `luckysheet.setSheetActive(${order('Over Under')}); return luckysheet.getSheet().name`);

// last, because the original bundle crashes on this undo and is left in a broken state
await step('activate Actuals (2)', `luckysheet.setSheetActive(${order('Actuals')}); return luckysheet.getSheet().name`);
await step('Actuals: insert row', 'luckysheet.insertRow(300); return luckysheet.flowdata().length');
await step('Actuals: undo insert row', 'luckysheet.undo(); return luckysheet.flowdata().length');
out.diag = await page.evaluate(() => ({ builds: window.__depBuildCount, fallbacks: window.__depFallbackPath, sigMismatch: window.__depSigMismatch, heapMB: performance.memory ? Math.round(performance.memory.usedJSHeapSize / 1e6) : null }));
await page.screenshot({ path: `data/browser-${engine}.png` });
out.consoleErrors = consoleErrors;
fs.writeFileSync(`data/browser-${engine}.json`, JSON.stringify(out));
console.log('diag', JSON.stringify(out.diag), 'console errors:', consoleErrors.length);
consoleErrors.slice(0, 10).forEach(e => console.log('  ', e));
await browser.close();
