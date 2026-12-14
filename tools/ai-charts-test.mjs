// AI tools, group "charts" (session 9, src/engine/ai-tools-charts.js) in headless Edge: insert,
// update, delete and list charts through luckysheet.aiRunTool; the series found; anchors; charts
// in the context; argument errors; protection; undo/redo of each; the delete confirm card; one
// undo for a turn that writes data and charts it.
//   node tools/serve.mjs                 (in another terminal)
//   node tools/ai-charts-test.mjs
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const cellOf = v => v == null ? null : typeof v === 'number' ? { v, m: String(v), ct: { fa: 'General', t: 'n' } } : { v, m: v, ct: { fa: 'General', t: 'g' } };
const sheetOf = (name, index, order, rows, extra = {}) => {
  const celldata = [];
  rows.forEach((row, r) => row.forEach((v, c) => { const cell = cellOf(v); if (cell) celldata.push({ r, c, v: cell }); }));
  return { name, index, order, status: order === 0 ? 1 : 0, row: 60, column: 20, celldata, config: {}, ...extra };
};
// Data: A1:C13 Month / Sales / Costs; E1:E5 text only
const data = [['Month', 'Sales', 'Costs'], ...MONTHS.map((m, i) => [m, 100 + i * 10, 60 + i * 5])];
['Notes', 'a', 'b', 'c', 'd'].forEach((v, i) => { data[i][4] = v; });
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/ai-charts-fixture.json', JSON.stringify([
  sheetOf('Data', 0, 0, data),
  sheetOf('Other', 'other', 1, [['x']]),
  sheetOf('Sum HC ', 'sumhc', 3, [['Month', 'HC'], ['Jan', 5], ['Feb', 7]]),
  // column B hidden (plan 3's Monthly Summary HC hides B:R)
  sheetOf('Hid', 'hid', 4, [['Month', 'Old', 'New', 'Next'], ['Jan', 1, 2, 3], ['Feb', 4, 5, 6]], { config: { colhidden: { 1: 0 } } }),
  sheetOf('Locked', 'locked', 2, [['Item', 'Qty'], ['A', 1], ['B', 2]], { config: { authority: { sheet: 1, editObjects: 0 } } })
]));

const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 600000, args: ['--window-size=1400,900'] });
let failures = 0, n = 0;
const check = (name, ok, info = '') => { n++; if (!ok) failures++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); };
const wait = ms => new Promise(r => setTimeout(r, ms));

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 300)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) pageErrors.push('console: ' + m.text().slice(0, 300)); });
  page.on('dialog', d => d.dismiss());
  await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=newhooks&data=../data/ai-charts-fixture.json', { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
  await page.evaluate(async () => {
    const data = await (await fetch('../data/ai-charts-fixture.json')).json();
    luckysheet.create({ container: 'luckysheet', lang: 'en', showinfobar: false, data, plugins: [{ name: 'chart' }], ai: { enabled: true, mock: true } });
    await new Promise(r => setTimeout(r, 1500));
  });

  const run = (name, args) => page.evaluate((n, a) => luckysheet.aiRunTool(n, a), name, args);
  const settle = () => wait(400);
  const undo = async () => { await page.evaluate(() => luckysheet.undo()); await settle(); };
  const redo = async () => { await page.evaluate(() => luckysheet.redo()); await settle(); };
  const charts = name => page.evaluate(nm => JSON.parse(JSON.stringify(luckysheet.getluckysheetfile().find(f => f.name === nm).chart || [])), name);
  // what ECharts draws for a chart (null when it is not on screen)
  const drawn = id => page.evaluate(id => {
    const e = luckysheet.__internals.chart._live.get(id);
    if (!e || !e.ec) return null;
    const o = e.ec.getOption();
    return { series: o.series.map(s => s.name), types: o.series.map(s => s.type), title: o.title && o.title[0] ? o.title[0].text : '', x: o.xAxis && o.xAxis[0] ? o.xAxis[0].data : null };
  }, id);
  const until = async (fn, ms = 4000) => { const t = Date.now(); let v; while (Date.now() - t < ms) { v = await fn(); if (v) return v; await wait(150); } return v; };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  // ---- insert_chart
  { const c = await run('get_sheet_overview', {}); check('context marks the protected sheet (and only it)', c.ok && c.result.sheets.find(s => s.name === 'Locked')?.protected === true && c.result.sheets.filter(s => s.protected).length === 1, JSON.stringify(c.result && c.result.sheets)); }
  let r = await run('insert_chart', { range: 'A1:C13', title: 'Sales and costs' });
  const id1 = r.ok && r.result.chartId;
  check('insert column chart of A1:C13: series found, right of the data', r.ok && r.result.type === 'column' && same(r.result.series, ['Sales', 'Costs']) && r.result.categories === 12 && r.result.data === 'A1:C13' && r.result.anchor === 'D1' && !r.result.warning, JSON.stringify(r));
  let d = await until(() => drawn(id1));
  check('... drawn by ECharts with 2 series and 12 months', d && same(d.series, ['Sales', 'Costs']) && d.x && d.x.join() === MONTHS.join() && d.title === 'Sales and costs', JSON.stringify(d));
  check('... not left selected (Delete in the grid would remove it)', await page.evaluate(() => luckysheet.__internals.chart._active) == null);
  await undo();
  check('... ONE undo removes it', (await charts('Data')).length === 0);
  await redo();
  let cs = await charts('Data');
  check('... redo brings it back with the same id', cs.length === 1 && cs[0].chart_id === id1);
  r = await run('get_sheet_overview', {});
  check('context lists the active sheet\'s charts', r.ok && same(r.result.charts, [{ chartId: id1, type: 'column', title: 'Sales and costs', data: 'A1:C13' }]), JSON.stringify(r.result && r.result.charts));

  r = await run('insert_chart', { sheet: 'Other', range: 'Data!A1:B13', type: 'pie', anchor: 'B3', width: 400, height: 300, legend: 'right' });
  const id2 = r.ok && r.result.chartId;
  cs = await charts('Other');
  check('insert a pie on Other from Data!A1:B13 at B3', r.ok && r.result.sheet === 'Other' && r.result.data === 'Data!A1:B13' && r.result.anchor === 'B3' && cs.length === 1 && cs[0].width === 400 && cs[0].height === 300 && cs[0].chartOptions.legend === 'right' && cs[0].chartOptions.range.sheetIndex === 0, JSON.stringify([r, cs[0] && cs[0].chartOptions.range]));
  await undo();
  check('... undo (on Other)', (await charts('Other')).length === 0);
  // undo showed Other; go back to Data
  await page.evaluate(() => luckysheet.setSheetActive(0));
  await settle();
  r = await run('insert_chart', { range: 'A:C', type: 'line' });
  check('whole columns stop at the used rows', r.ok && r.result.data === 'A1:C13' && r.result.seriesCount === 2, JSON.stringify(r));
  await undo();
  r = await run('insert_chart', { range: 'A1:C13', type: 'bar', seriesIn: 'rows' });
  check('seriesIn rows: 12 series, 2 categories', r.ok && r.result.seriesCount === 12 && r.result.categories === 2 && r.result.series.length === 10, JSON.stringify(r));
  await undo();
  { const n0 = await page.evaluate(() => (luckysheet.getluckysheetfile()[0].chart || []).length);
    r = await run('insert_chart', { range: 'E1:E5' });
    const n1 = await page.evaluate(() => (luckysheet.getluckysheetfile()[0].chart || []).length);
    check('a range with no numbers: refused, no empty chart added', !r.ok && /no numbers/.test(r.error || '') && n1 === n0, JSON.stringify([r, n0, n1])); }

  // a sheet name with a space at the end (plan 3 has "Monthly Summary HC ")
  r = await run('insert_chart', { range: 'Sum HC!A1:B3' });
  const rr = await run('read_range', { sheet: 'sum hc', range: 'B3' });
  check('a sheet name ending in a space is found; the data range comes back quoted', r.ok && r.result.data === "'Sum HC '!A1:B3" && r.result.seriesCount === 1 && rr.ok && rr.result.rows[0][0] === 7, JSON.stringify([r, rr]));
  await undo();

  r = await run('insert_chart', { range: 'Hid!A1:B3' });
  check('numbers only in hidden columns: refused, and the reason says so', !r.ok && /numbers are in hidden columns B/.test(r.error || ''), JSON.stringify(r));
  r = await run('insert_chart', { range: 'Hid!A1:D3' });
  check('some columns hidden: 2 series, and the hidden one is named', r.ok && r.result.seriesCount === 2 && r.result.warning === 'Hidden columns B are left out of the chart.', JSON.stringify(r));
  await undo();

  // ---- update_chart
  r = await run('update_chart', { chartId: id1, title: 'Q1-Q4', type: 'line-smooth', legend: 'top', yTitle: 'USD' });
  await settle();
  cs = await charts('Data');
  d = await until(async () => { const x = await drawn(id1); return x && x.title === 'Q1-Q4' ? x : null; });
  check('update title, type, legend, yTitle', r.ok && same(r.result.changed, ['title', 'type', 'legend', 'yTitle']) && cs[0].chartOptions.type === 'line-smooth' && cs[0].chartOptions.yTitle === 'USD' && d && d.types[0] === 'line', JSON.stringify([r, d]));
  await undo();
  cs = await charts('Data');
  check('... undo: title and type back', cs[0].chartOptions.title === 'Sales and costs' && cs[0].chartOptions.type === 'column');
  r = await run('update_chart', { chartId: id1, range: 'A1:B13' });
  cs = await charts('Data');
  check('update the range: 1 series now', r.ok && r.result.seriesCount === 1 && r.result.data === 'A1:B13' && same(cs[0].chartOptions.range, { sheetIndex: 0, row: [0, 12], column: [0, 1] }), JSON.stringify(r));
  await undo();
  r = await run('update_chart', { chartId: id1, anchor: 'H20', width: 600 });
  cs = await charts('Data');
  check('move to H20 and widen', r.ok && r.result.anchor === 'H20' && cs[0].width === 600, JSON.stringify(r));
  await undo();
  check('... undo: back at D1, 480 wide', (await charts('Data'))[0].width === 480 && (await run('list_charts', {})).result.charts[0].anchor === 'D1');

  // ---- list_charts
  await run('insert_chart', { sheet: 'Other', range: 'Data!A1:B13', type: 'doughnut', title: 'Mix' });
  r = await run('list_charts', {});
  check('list_charts: both sheets', r.ok && r.result.charts.length === 2 && r.result.charts[1].sheet === 'Other' && r.result.charts[1].title === 'Mix' && r.result.charts[1].data === 'Data!A1:B13', JSON.stringify(r));
  r = await run('list_charts', { sheet: 'Other' });
  check('list_charts on one sheet', r.ok && r.result.charts.length === 1);
  await undo();

  // ---- delete_chart (console call: no confirm card)
  r = await run('delete_chart', { chartId: id1 });
  check('delete_chart', r.ok && r.result.title === 'Sales and costs' && (await charts('Data')).length === 0, JSON.stringify(r));
  await undo();
  cs = await charts('Data');
  check('... undo: back with the same id', cs.length === 1 && cs[0].chart_id === id1);

  // ---- errors
  const errs = [
    ['insert_chart', { range: 'nonsense' }, /not an A1 range/],
    ['insert_chart', { range: 'Nope!A1:B2' }, /Sheet "Nope" not found/],
    ['insert_chart', { range: 'A1:C13', anchor: 'H' }, /anchor must be one cell/],
    ['insert_chart', { range: 'A1:C13', width: 100 }, /width/],
    ['insert_chart', { range: 'A1:C13', type: 'histogram' }, /type must be one of/],
    ['insert_chart', { sheet: 'Locked', range: 'A1:B3' }, /protected: charts cannot be changed/],
    ['update_chart', { chartId: 'chart_nope', title: 'x' }, /No chart with id "chart_nope"\. Charts: chart_/],
    ['update_chart', { chartId: id1 }, /Nothing to change/],
    ['delete_chart', { chartId: 'chart_nope' }, /No chart with id/],
    ['list_charts', { sheet: 'Nope' }, /not found/]
  ];
  for (const [tool, args, re] of errs) {
    r = await run(tool, args);
    check(`error: ${tool} ${JSON.stringify(args).slice(0, 50)}`, !r.ok && re.test(r.error), r.error || JSON.stringify(r));
  }
  check('errors changed nothing', (await charts('Data')).length === 1 && (await charts('Other')).length === 0 && (await charts('Locked')).length === 0);

  // ---- the panel
  await page.evaluate(() => luckysheet.openAiPanel());
  const send = async text => {
    await page.focus('#luckysheet-ai-panel textarea');
    await page.evaluate(t => { const ta = document.querySelector('#luckysheet-ai-panel textarea'); ta.value = t; ta.dispatchEvent(new Event('input')); }, text);
    await page.keyboard.press('Enter');
  };
  const idle = () => page.waitForFunction(() => !document.getElementById('luckysheet-ai-panel').classList.contains('lsai-busy'), { timeout: 20000 });
  const card = () => page.waitForFunction(() => { const c = [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm')].pop(); return c && !c.querySelector('button').disabled; }, { timeout: 10000 });
  const lines = k => page.evaluate(k => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-tool')].slice(-k).map(e => e.textContent), k);

  await send(`/run delete_chart {"chartId":"${id1}"}`);
  await card();
  const title = await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm-title')].pop().textContent);
  check('delete_chart shows a confirm card with the title', title === 'Delete chart "Sales and costs"?', title);
  await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm [data-c="0"]')].pop().click());
  await idle();
  check('Cancel: the chart stays', (await charts('Data')).length === 1);

  await send('/run [["write_range",{"range":"G1","values":[["Region","Units"],["North",5],["South",8],["West",3]]}],["format_range",{"range":"G1:H1","bold":true}],["insert_chart",{"range":"G1:H4","type":"pie","title":"Units by region","anchor":"J1"}],["update_chart",{"chartId":"' + id1 + '","title":"Year"}]]');
  await idle();
  cs = await charts('Data');
  const pl = await lines(4);
  const id3 = cs[1] && cs[1].chart_id;
  check('a turn that writes data and charts it', cs.length === 2 && cs[1].chartOptions.title === 'Units by region' && cs[0].chartOptions.title === 'Year', JSON.stringify(cs.map(c => c.chartOptions.title)));
  check('panel lines', same(pl, ['✓Wrote G1:H4', '✓Made G1:H1 bold', '✓Added a pie chart of G1:H4', '✓Changed "Year": title']), JSON.stringify(pl));
  await undo();
  cs = await charts('Data');
  const g1 = await run('read_range', { range: 'G1' });
  check('ONE undo reverts the turn (data, chart, title)', cs.length === 1 && cs[0].chartOptions.title === 'Sales and costs' && g1.result.empty !== false && (g1.result.rows[0] || [])[0] == null, JSON.stringify([cs.length, g1.result]));
  await redo();
  cs = await charts('Data');
  d = await until(() => drawn(id3));
  check('ONE redo re-applies it (same chart id, drawn)', cs.length === 2 && cs[1].chart_id === id3 && cs[0].chartOptions.title === 'Year' && d && same(d.series.length, 1), JSON.stringify(d));

  check('no page errors', pageErrors.length === 0, pageErrors.join(' | '));
} catch (e) {
  failures++;
  console.log('FAIL exception', e && e.stack || e);
} finally {
  await browser.close();
}
console.log(`\n${n - failures}/${n} passed`);
process.exit(failures ? 1 : 0);
