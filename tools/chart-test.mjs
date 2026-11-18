// Chart test in headless Edge: creates charts from the toolbar and the API, edits them in the
// settings panel, drags, resizes, deletes, undoes/redoes, inserts rows, switches/copies sheets,
// zooms, loads a chart saved by the old plugin, and times a 60,000-row chart.
//   node tools/serve.mjs                 (in another terminal)
//   node tools/chart-test.mjs
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const cellOf = v => v == null ? null : typeof v === 'number' ? { v, m: String(v), ct: { fa: 'General', t: 'n' } } : { v, m: v, ct: { fa: 'General', t: 'g' } };
const sheetOf = (name, index, order, rows, extra = {}) => {
  const celldata = [];
  rows.forEach((row, r) => row.forEach((v, c) => { const cell = cellOf(v); if (cell) celldata.push({ r, c, v: cell }); }));
  return Object.assign({ name, index, order, status: order === 0 ? 1 : 0, row: Math.max(rows.length + 20, 60), column: 26, celldata, config: {} }, extra);
};
const dataRows = [['Month', 'Sales', 'Cost'], ...MONTHS.map((m, i) => [m, 100 + i * 10, 50 + i * 3])];
const big = [['i', 'value']];
for (let i = 0; i < 60000; i++) big.push([i, Math.round(Math.sin(i / 500) * 1000) / 10]);
// a chart as the old Vue plugin saved it
const legacy = {
  chart_id: 'chart_legacy1', width: 400, height: 260, left: 300, top: 20, sheetIndex: 'other',
  chartOptions: { chart_id: 'chart_legacy1', chartAllType: 'echarts|pie|ring', rangeArray: [{ row: [0, 4], column: [0, 1] }], defaultOption: { title: { show: true, text: 'Old pie' } } },
};
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/chart-fixture.json', JSON.stringify([
  sheetOf('Data', 0, 0, dataRows),
  sheetOf('Other', 'other', 1, [['k', 'v'], ['a', 5], ['b', 3], ['c', 2], ['d', 1]], { chart: [legacy] }),
  sheetOf('Big', 'big', 2, big, { row: 60010, column: 4 }),
]));

const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 600000, args: ['--window-size=1600,900'] });
let failures = 0, n = 0;
const check = (name, ok, info = '') => { n++; if (!ok) failures++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); };
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900 });
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 200)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) pageErrors.push('console: ' + m.text().slice(0, 200)); });
  page.on('dialog', d => d.dismiss());
  await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=newhooks&data=../data/chart-fixture.json', { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(800);
  await page.evaluate(() => {
    const I = luckysheet.__internals;
    window.__C = I.chart;
    window.__file = name => I.h.luckysheetfile.find(s => s.name === name);
    window.__charts = name => window.__file(name).chart || [];
    window.__opt = id => { const e = window.__C._live.get(id); return e && e.ec ? e.ec.getOption() : null; };
    window.__box = id => { const b = document.getElementById(id + '_c'); if (!b) return null; const r = b.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, visible: b.offsetParent !== null }; };
  });
  const key = async (k, mod) => { if (mod) await page.keyboard.down(mod); await page.keyboard.press(k); if (mod) await page.keyboard.up(mod); await wait(1000); };

  // 1. toolbar button over a selection
  await page.evaluate(() => luckysheet.setRangeShow('A1:C13'));
  await wait(200);
  await page.click('#luckysheet-chart-btn-title');
  await wait(600);
  let st = await page.evaluate(() => {
    const c = __charts('Data')[0];
    return c && { id: c.chart_id, range: c.chartOptions.range, panel: getComputedStyle(document.getElementById('luckysheet-chart-panel')).display, opt: __opt(c.chart_id), box: __box(c.chart_id), active: __C._active };
  });
  const id = st && st.id;
  check('toolbar creates a chart from the selection', !!st && JSON.stringify(st.range) === JSON.stringify({ sheetIndex: 0, row: [0, 12], column: [0, 2] }), JSON.stringify(st && st.range));
  check('chart is drawn with 2 series and 12 months', !!st && st.opt && st.opt.series.length === 2 && st.opt.xAxis[0].data.join() === MONTHS.join() && st.opt.series[0].name === 'Sales');
  check('settings panel opens and chart is selected', !!st && st.panel === 'block' && st.active === id);
  check('chart box is on screen', !!st && st.box && st.box.visible && st.box.w > 300);

  // 2. single cell -> current region
  await page.evaluate(() => { luckysheet.setRangeShow('B5'); });
  await wait(100);
  await page.click('#luckysheet-chart-btn-title');
  await wait(400);
  st = await page.evaluate(() => { const c = __charts('Data')[1]; return c && c.chartOptions.range; });
  check('one selected cell charts its whole block', JSON.stringify(st) === JSON.stringify({ sheetIndex: 0, row: [0, 12], column: [0, 2] }), JSON.stringify(st));
  const id2 = await page.evaluate(() => __charts('Data')[1].chart_id);
  await page.evaluate(i => __C.deleteChart(i), id2);
  await wait(200);

  // 3. panel: type tile, title, legend
  await page.evaluate(i => __C.openChartSettings(i), id);
  await page.click('#luckysheet-chart-panel .lcp-type[data-type="line-smooth"]');
  await wait(300);
  await page.click('#luckysheet-chart-panel [data-k="title"]', { count: 3 });
  await page.keyboard.type('Sales 2024');
  await page.keyboard.press('Enter');
  await wait(300);
  await page.select('#luckysheet-chart-panel [data-k="legend"]', 'top');
  await wait(300);
  st = await page.evaluate(i => { const o = __opt(i); const c = __charts('Data')[0].chartOptions; return { type: o.series[0].type, smooth: o.series[0].smooth, title: o.title[0].text, legend: c.legend, spec: c.type }; }, id);
  check('panel changes type, title and legend', st.type === 'line' && st.smooth === true && st.title === 'Sales 2024' && st.legend === 'top' && st.spec === 'line-smooth', JSON.stringify(st));

  // 4. panel: bad range text, then a good one
  await page.click('#luckysheet-chart-panel [data-k="range"]', { count: 3 });
  await page.keyboard.type('Nope!A1:B2');
  await page.keyboard.press('Enter');
  await wait(300);
  st = await page.evaluate(() => document.querySelector('#luckysheet-chart-panel [data-err="range"]').textContent);
  check('panel rejects a range on a missing sheet', /No sheet named/.test(st), st);
  await page.click('#luckysheet-chart-panel [data-k="range"]', { count: 3 });
  await page.keyboard.type('Data!A1:B7');
  await page.keyboard.press('Enter');
  await wait(400);
  st = await page.evaluate(i => ({ r: __charts('Data')[0].chartOptions.range, n: __opt(i).series.length, cats: __opt(i).xAxis[0].data.length }), id);
  check('panel accepts a typed range', JSON.stringify(st.r) === JSON.stringify({ sheetIndex: 0, row: [0, 6], column: [0, 1] }) && st.n === 1 && st.cats === 6, JSON.stringify(st));
  // undo the range (one step), then put the full range back through the API
  await page.evaluate(i => __C.updateChart(i, { range: 'A1:C13', type: 'column' }), id);
  await wait(300);

  // 5. live data: a cell edit redraws the chart
  await page.evaluate(() => luckysheet.setCellValue(1, 1, 999));
  await wait(600);
  st = await page.evaluate(i => __opt(i).series[0].data[0], id);
  check('editing a cell in the range updates the chart', st === 999, String(st));
  // a formula in the range follows its inputs
  await page.evaluate(() => { luckysheet.setCellValue(2, 1, '=B2*2'); });
  await wait(600);
  st = await page.evaluate(i => __opt(i).series[0].data[1], id);
  check('formula cells in the range are charted by value', st === 1998, String(st));

  // 6. drag to move, undo, redo
  await page.evaluate(() => luckysheet.setRangeShow('H30'));
  await wait(200);
  let b = await page.evaluate(i => __box(i), id);
  const before = await page.evaluate(() => { const c = __charts('Data')[0]; return { left: c.left, top: c.top, width: c.width, height: c.height }; });
  await page.mouse.move(b.x + b.w / 2, b.y + b.h - 20);
  await page.mouse.down();
  await page.mouse.move(b.x + b.w / 2 + 60, b.y + b.h - 20 + 40, { steps: 6 });
  await page.mouse.up();
  await wait(300);
  await page.mouse.click(120, 820);
  await wait(200);
  let moved = await page.evaluate(() => { const c = __charts('Data')[0]; return { left: c.left, top: c.top }; });
  check('dragging moves the chart', moved.left === before.left + 60 && moved.top === before.top + 40, JSON.stringify([before, moved]));
  await key('z', 'Control');
  let after = await page.evaluate(() => { const c = __charts('Data')[0]; return { left: c.left, top: c.top }; });
  check('undo puts the chart back', after.left === before.left && after.top === before.top, JSON.stringify(after));
  await key('y', 'Control');
  after = await page.evaluate(() => { const c = __charts('Data')[0]; return { left: c.left, top: c.top }; });
  check('redo moves it again', after.left === moved.left && after.top === moved.top, JSON.stringify(after));

  // 7. resize from the bottom-right handle
  await page.evaluate(i => __C.selectChart(i), id);
  await wait(100);
  b = await page.evaluate(i => __box(i), id);
  await page.mouse.move(b.x + b.w - 1, b.y + b.h - 1);
  await page.mouse.down();
  await page.mouse.move(b.x + b.w + 99, b.y + b.h + 49, { steps: 5 });
  await page.mouse.up();
  await wait(400);
  st = await page.evaluate(i => { const c = __charts('Data')[0]; const e = __C._live.get(i); return { w: c.width, h: c.height, ecw: e.ec.getWidth() }; }, id);
  check('resizing changes the size and the drawing', st.w === before.width + 100 && st.h === before.height + 50 && Math.abs(st.ecw - st.w) <= 3, JSON.stringify(st));

  // 8. insert rows above the data: the range moves; undo moves it back
  await page.evaluate(() => luckysheet.insertRow(0, { number: 2 }));
  await wait(800);
  st = await page.evaluate(() => __charts('Data')[0].chartOptions.range.row);
  check('inserting rows above moves the range down', JSON.stringify(st) === '[2,14]', JSON.stringify(st));
  st = await page.evaluate(i => __opt(i).xAxis[0].data[0], id);
  check('chart still shows the same data after the insert', st === 'Jan', st);
  await page.mouse.click(120, 820);
  await wait(200);
  await key('z', 'Control');
  st = await page.evaluate(() => __charts('Data')[0].chartOptions.range.row);
  check('undo of the insert puts the range back', JSON.stringify(st) === '[0,12]', JSON.stringify(st));
  await key('y', 'Control');
  st = await page.evaluate(() => __charts('Data')[0].chartOptions.range.row);
  check('redo of the insert moves it again', JSON.stringify(st) === '[2,14]', JSON.stringify(st));
  await key('z', 'Control');
  // delete a row inside the range
  await page.evaluate(() => luckysheet.deleteRow(5, 6));
  await wait(800);
  st = await page.evaluate(i => ({ r: __charts('Data')[0].chartOptions.range.row, n: __opt(i).xAxis[0].data.length }), id);
  check('deleting rows inside the range shrinks it', JSON.stringify(st.r) === '[0,10]' && st.n === 10, JSON.stringify(st));
  await key('z', 'Control');
  st = await page.evaluate(() => __charts('Data')[0].chartOptions.range.row);
  check('undo of the delete restores the range', JSON.stringify(st) === '[0,12]', JSON.stringify(st));

  // 9. Delete key removes the selected chart; undo brings it back
  b = await page.evaluate(i => __box(i), id);
  await page.mouse.click(b.x + b.w / 2, b.y + b.h / 2);
  await wait(200);
  await key('Delete');
  st = await page.evaluate(() => ({ n: __charts('Data').length, a: luckysheet.getCellValue(0, 0) }));
  check('Delete removes the selected chart and leaves cells alone', st.n === 0 && st.a === 'Month', JSON.stringify(st));
  await key('z', 'Control');
  st = await page.evaluate(i => ({ n: __charts('Data').length, box: !!__box(i) }), id);
  check('undo restores the deleted chart', st.n === 1 && st.box, JSON.stringify(st));
  // clicking a cell deselects
  await page.evaluate(i => __C.selectChart(i), id);
  await page.mouse.click(120, 820);
  await wait(200);
  check('clicking a cell deselects the chart', await page.evaluate(() => __C._active == null));

  // 10. other sheet: old plugin chart is converted and drawn
  await page.evaluate(() => __C.closeChartSettings());
  await page.evaluate(() => luckysheet.setSheetActive(1));
  await wait(800);
  st = await page.evaluate(() => {
    const c = __charts('Other')[0], o = __opt('chart_legacy1');
    return { v: c.chartOptions.version, type: c.chartOptions.type, n: o && o.series[0].data.length, title: o && o.title[0].text, dataBoxGone: !__box(__charts('Data')[0].chart_id) };
  });
  check('old plugin chart is converted and drawn', st.v === 2 && st.type === 'doughnut' && st.n === 4 && st.title === 'Old pie', JSON.stringify(st));
  check('charts of other sheets are not shown', st.dataBoxGone);

  // 11. API chart on this sheet reading the Data sheet
  const id3 = await page.evaluate(() => luckysheet.insertChart({ range: 'Data!A1:B13', type: 'pie', title: 'Share', left: 20, top: 300 }));
  await wait(500);
  st = await page.evaluate(i => { const o = __opt(i); return { n: o.series[0].data.length, type: o.series[0].type }; }, id3);
  check('insertChart reads another sheet', st.n === 12 && st.type === 'pie', JSON.stringify(st));
  // the data changes while its sheet is not shown
  await page.evaluate(() => luckysheet.setCellValue(1, 1, 5, { order: 0 }));
  await page.evaluate(() => luckysheet.setSheetActive(0));
  await wait(500);
  await page.evaluate(() => luckysheet.setSheetActive(1));
  await wait(700);
  st = await page.evaluate(i => __opt(i).series[0].data.find(x => x.name === 'Jan').value, id3);
  check('chart on another sheet sees data changed elsewhere', st === 5, String(st));

  // 12. copy the Data sheet: new chart ids, ranges point at the copy
  await page.evaluate(() => luckysheet.setSheetActive(0));
  await wait(500);
  await page.evaluate(() => luckysheet.setSheetCopy({ targetOrder: 3 }));
  await wait(1000);
  st = await page.evaluate(() => {
    const files = luckysheet.__internals.h.luckysheetfile, copy = files.find(f => f.name !== 'Data' && /Data/.test(f.name));
    const c = copy && copy.chart[0], o = __charts('Data')[0];
    return copy && { idDiff: c.chart_id !== o.chart_id, sheet: c.chartOptions.range.sheetIndex === copy.index, row: c.chartOptions.range.row, sheetIndex: c.sheetIndex === copy.index };
  });
  check('copying a sheet copies its charts with new ids', !!st && st.idDiff && st.sheet && st.sheetIndex && JSON.stringify(st.row) === '[0,12]', JSON.stringify(st));

  // 13. zoom scales the box
  await page.evaluate(() => luckysheet.setSheetActive(0));
  await wait(500);
  const w1 = await page.evaluate(i => __box(i).w, id);
  await page.evaluate(() => luckysheet.setSheetZoom(1.5));
  await wait(800);
  const w2 = await page.evaluate(i => __box(i).w, id);
  check('zoom scales the chart', Math.abs(w2 / w1 - 1.5) < 0.03, w1 + ' -> ' + w2);
  await page.evaluate(() => luckysheet.setSheetZoom(1));
  await wait(600);

  // 14. saved workbook keeps plain chart data
  st = await page.evaluate(() => { const s = luckysheet.getAllSheets(); return JSON.stringify(s.map(f => f.chart || [])).length > 0 && s[0].chart[0].chartOptions.version; });
  check('getAllSheets returns plain chart data', st === 2, String(st));

  // 15. 60,000 rows
  await page.evaluate(() => luckysheet.setSheetActive(2));
  await wait(1500);
  const t = await page.evaluate(async () => {
    const t0 = performance.now();
    const cid = luckysheet.insertChart({ range: 'Big!A1:B60001', type: 'line' });
    const t1 = performance.now();
    return { ms: Math.round(t1 - t0), n: __opt(cid).series[1].data.length, cid };
  });
  check('60,000-row line chart', t.n === 60000 && t.ms < 1500, t.ms + ' ms');
  const t2 = await page.evaluate(async cid => { const t0 = performance.now(); luckysheet.setCellValue(5, 1, 12345); await new Promise(r => setTimeout(r, 400)); return { ok: __opt(cid).series[1].data[4] === 12345, ms: Math.round(performance.now() - t0 - 400) }; }, t.cid);
  check('editing a cell under a 60,000-row chart redraws it', t2.ok, t2.ms + ' ms after the debounce');

  // 16. read-only / protection: no move
  check('no page errors', pageErrors.length === 0, pageErrors.slice(0, 5).join(' | '));
} finally {
  await browser.close();
}
console.log(failures ? `\n${failures} of ${n} chart checks failed` : `\nall ${n} chart checks pass`);
process.exit(failures ? 1 : 0);
