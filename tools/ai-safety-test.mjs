// AI assistant safety (session 10) in headless Edge:
//   - write_range over 500+ filled cells asks first (Overwrite / Cancel), smaller writes and
//     writes into empty cells do not; ai.confirmDestructive:false turns every card off;
//   - call_sheet_api runs only allow-listed methods: each one, its argument checks (no engine
//     dialogs), the refusals (destroy, setConfig, ...), protection, undo of a flip.
//   node tools/serve.mjs                 (in another terminal)
//   node tools/ai-safety-test.mjs
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const cellOf = v => v == null ? null : typeof v === 'number' ? { v, m: String(v), ct: { fa: 'General', t: 'n' } } : { v, m: v, ct: { fa: 'General', t: 'g' } };
const sheetOf = (name, index, order, rows, extra = {}) => {
  const celldata = [];
  rows.forEach((row, r) => row.forEach((v, c) => { const cell = cellOf(v); if (cell) celldata.push({ r, c, v: cell }); }));
  return { name, index, order, status: order === 0 ? 1 : 0, row: 300, column: 30, celldata, config: {}, ...extra };
};
// Big: A1:T30 filled (600 cells)
const big = Array.from({ length: 30 }, (_, r) => Array.from({ length: 20 }, (_, c) => r * 100 + c));
const flip = [['Item', 'Qty'], ['A', 1], ['B', 2], ['C', 3]];
const withFormula = sheetOf('Formula', 'formula', 2, [['x', 1], ['y', 2]]);
withFormula.celldata.push({ r: 2, c: 1, v: { v: 3, m: '3', f: '=B1+B2', ct: { fa: 'General', t: 'n' } } });
fs.mkdirSync('data', { recursive: true });
const fixture = [
  sheetOf('Big', 0, 0, big),
  sheetOf('Flip', 'flip', 1, flip),
  withFormula,
  sheetOf('Locked', 'locked', 3, [['a', 1], ['b', 2]], { config: { authority: { sheet: 1 } } }),
];
fs.writeFileSync('data/ai-safety-fixture.json', JSON.stringify(fixture));

const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 600000, args: ['--window-size=1400,900'] });
let failures = 0, n = 0;
const check = (name, ok, info = '') => { n++; if (!ok) failures++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); };
const wait = ms => new Promise(r => setTimeout(r, ms));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 300)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) pageErrors.push('console: ' + m.text().slice(0, 300)); });
  page.on('dialog', d => { pageErrors.push('dialog: ' + d.message()); d.dismiss(); });
  await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=new&data=../data/ai-safety-fixture.json', { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
  const create = ai => page.evaluate(async ai => {
    const data = await (await fetch('../data/ai-safety-fixture.json')).json();
    try { luckysheet.destroy() } catch (e) { }
    luckysheet.create({ container: 'luckysheet', lang: 'en', showinfobar: false, data, ai });
    await new Promise(r => setTimeout(r, 1500));
  }, ai);
  await create({ enabled: true, mock: true });

  const run = (name, args) => page.evaluate((n, a) => luckysheet.aiRunTool(n, a), name, args);
  const settle = () => wait(300);
  const undo = async () => { await page.evaluate(() => luckysheet.undo()); await settle(); };
  const file = name => page.evaluate(nm => { const f = luckysheet.getluckysheetfile().find(f => f.name === nm); return { showGridLines: f.showGridLines, zoomRatio: f.zoomRatio, index: f.index } }, name);
  const values = (name, range) => run('read_range', { sheet: name, range }).then(r => r.ok ? r.result.rows : r.error);
  // the engine's own message box (tooltip.info): must never appear for the model's mistakes
  const engineDialog = () => page.evaluate(() => [...document.querySelectorAll('#luckysheet-info')].some(e => e.offsetParent !== null));

  // ---- the panel helpers
  const openPanel = () => page.evaluate(() => luckysheet.openAiPanel());
  const send = async text => {
    await page.focus('#luckysheet-ai-panel textarea');
    await page.evaluate(t => { const ta = document.querySelector('#luckysheet-ai-panel textarea'); ta.value = t; ta.dispatchEvent(new Event('input')); }, text);
    await page.keyboard.press('Enter');
  };
  const idle = () => page.waitForFunction(() => !document.getElementById('luckysheet-ai-panel').classList.contains('lsai-busy'), { timeout: 20000 });
  const cardCount = () => page.evaluate(() => document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm').length);
  const waitCard = () => page.waitForFunction(() => { const c = [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm')].pop(); return c && !c.querySelector('button').disabled; }, { timeout: 10000 });
  const cardTitle = () => page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm-title')].pop().textContent);
  const press = c => page.evaluate(c => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm [data-c="' + c + '"]')].pop().click(), c);
  const lastLines = k => page.evaluate(k => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-tool')].slice(-k).map(e => e.textContent), k);
  const grid = (rows, cols, v) => JSON.stringify(Array.from({ length: rows }, () => Array.from({ length: cols }, () => v)));

  // ---- write_range over 500+ filled cells asks first
  await openPanel();
  await send(`/run write_range {"range":"A1","values":${grid(30, 20, 'x')}}`);
  await waitCard();
  check('write_range over 600 filled cells: a confirm card', await cardTitle() === 'Overwrite 600 filled cells in A1:T30?', await cardTitle());
  await press(0);
  await idle();
  let v = await values('Big', 'A1:B2');
  check('... Cancel: nothing written', same(v, [[0, 1], [100, 101]]), JSON.stringify(v));
  check('... the panel line says it failed', /✗/.test((await lastLines(1))[0]), JSON.stringify(await lastLines(1)));
  let cards = await cardCount();
  await send(`/run write_range {"range":"A1","values":${grid(30, 20, 'x')}}`);
  await waitCard();
  await press(1);
  await idle();
  v = await values('Big', 'T30');
  check('... Overwrite: written', same(v, [['x']]), JSON.stringify(v));
  await undo();
  v = await values('Big', 'A1:B2');
  check('... one undo restores it', same(v, [[0, 1], [100, 101]]), JSON.stringify(v));

  cards = await cardCount();
  await send(`/run write_range {"range":"A1","values":${grid(24, 20, 'y')}}`);
  await idle();
  check('480 filled cells: no card, written', await cardCount() === cards && same(await values('Big', 'T24'), [['y']]));
  await undo();
  await send(`/run write_range {"range":"A40","values":${grid(40, 20, 'z')}}`);
  await idle();
  check('800 cells into EMPTY cells: no card', await cardCount() === cards && same(await values('Big', 'T79'), [['z']]));
  await undo();
  await send(`/run write_range {"range":"A6","values":${grid(25, 20, 'w')}}`);
  await waitCard();
  check('500 filled (A6:T30, the rest empty): a card', await cardTitle() === 'Overwrite 500 filled cells in A6:T30?', await cardTitle());
  await press(0);
  await idle();
  await send(`/run write_range {"range":"A1:B2","values":[[1]]}`);
  await idle();
  check('a call that will fail asks nothing (the error is reported)', await cardCount() === cards + 1 && /✗/.test((await lastLines(1))[0]));
  await send(`/run clear_range {"range":"A1:T30","what":"all"}`);
  await waitCard();
  check('clear_range of 600 values still asks', /^Clear 600 cells in A1:T30\?$/.test(await cardTitle()), await cardTitle());
  await press(0);
  await idle();

  // ---- call_sheet_api: the allow-list
  let r;
  for (const m of ['destroy', 'setConfig', 'create', 'refresh', 'insertImage', 'setCellValue', 'getLuckysheetfile', '__proto__', 'constructor']) {
    r = await run('call_sheet_api', { method: m, args: [] });
    check(`"${m}" is refused`, !r.ok && /method must be one of/.test(r.error), JSON.stringify(r));
  }
  check('... and the workbook is still there', await page.evaluate(() => luckysheet.getluckysheetfile().length) === 4);

  r = await run('call_sheet_api', { method: 'hideGridLines', args: [] });
  check('hideGridLines', r.ok && r.result.gridLines === false && (await file('Big')).showGridLines === false, JSON.stringify(r));
  r = await run('call_sheet_api', { method: 'showGridLines', args: [] });
  check('showGridLines', r.ok && (await file('Big')).showGridLines === true);
  r = await run('call_sheet_api', { method: 'hideGridLines', args: [], sheet: 'Flip' });
  check('hideGridLines on another sheet: that sheet only, the active one stays', r.ok && r.result.sheet === 'Flip' && (await file('Flip')).showGridLines === false && (await file('Big')).showGridLines === true
    && await page.evaluate(() => luckysheet.getSheet().name) === 'Big');
  r = await run('call_sheet_api', { method: 'setSheetZoom', args: [1.5] });
  check('setSheetZoom 1.5', r.ok && r.result.zoom === 1.5 && (await file('Big')).zoomRatio === 1.5, JSON.stringify(r));
  await run('call_sheet_api', { method: 'setSheetZoom', args: [1] });
  r = await run('call_sheet_api', { method: 'scroll', args: ['A200'] });
  const top = await page.evaluate(() => document.querySelector('#luckysheet-scrollbar-y').scrollTop);
  check('scroll to A200', r.ok && r.result.topLeft === 'A200' && top > 2000, JSON.stringify(r) + ' top=' + top);
  r = await run('call_sheet_api', { method: 'setRangeShow', args: ['B2:D5'] });
  let sel = await page.evaluate(() => JSON.parse(JSON.stringify(luckysheet.getRange()))[0]);
  check('setRangeShow selects B2:D5', r.ok && r.result.selected === 'B2:D5' && same(sel.row, [1, 4]) && same(sel.column, [1, 3]), JSON.stringify(sel));
  r = await run('call_sheet_api', { method: 'refreshFormula', args: [] });
  check('refreshFormula', r.ok && r.result.recalculated === true);
  r = await run('call_sheet_api', { method: 'setRangeShow', args: ['Flip!A1:B2'] });
  check('setRangeShow on another sheet shows that sheet', r.ok && r.result.sheet === 'Flip' && await page.evaluate(() => luckysheet.getSheet().name) === 'Flip', JSON.stringify(r));
  await page.evaluate(() => luckysheet.setSheetActive(0));
  await settle();

  // flip, with undo
  r = await run('call_sheet_api', { method: 'matrixOperation', args: ['flipUpDown', 'A2:B4'], sheet: 'Flip' });
  v = await values('Flip', 'A1:B4');
  check('matrixOperation flipUpDown on another sheet', r.ok && r.result.changed === 'A2:B4' && same(v, [['Item', 'Qty'], ['C', 3], ['B', 2], ['A', 1]]), JSON.stringify([r, v]));
  check('... the active sheet stays', await page.evaluate(() => luckysheet.getSheet().name) === 'Big');
  await undo();
  check('... one undo restores it', same(await values('Flip', 'A1:B4'), flip));
  await page.evaluate(() => luckysheet.setSheetActive(0));
  await settle();
  r = await run('call_sheet_api', { method: 'matrixOperation', args: ['flipLeftRight', 'Flip!A1:B1'] });
  check('matrixOperation flipLeftRight', r.ok && same(await values('Flip', 'A1:B1'), [['Qty', 'Item']]), JSON.stringify(r));
  await undo();
  await page.evaluate(() => luckysheet.setSheetActive(0));
  await settle();

  // argument checks and refusals: an error for the model, no engine dialog, nothing changed
  const bad = [
    [{ method: 'setSheetZoom', args: [5] }, /0\.1 to 4/],
    [{ method: 'setSheetZoom', args: ['big'] }, /0\.1 to 4/],
    [{ method: 'scroll', args: [] }, /one cell/],
    [{ method: 'scroll', args: ['nowhere'] }, /not a cell/],
    [{ method: 'scroll', args: ['A9999'] }, /outside sheet/],
    [{ method: 'showGridLines', args: [1] }, /takes no arguments/],
    [{ method: 'setRangeShow', args: ['C:C'] }, /whole rows or columns/],
    [{ method: 'matrixOperation', args: ['transpose', 'A1:B2'] }, /flipUpDown/],
    [{ method: 'matrixOperation', args: ['removeDuplicateByRow', 'A1:B2'] }, /flipUpDown/],
    [{ method: 'matrixOperation', args: ['flipUpDown', 'A1:B3'], sheet: 'Formula' }, /B3 has a formula/],
    [{ method: 'matrixOperation', args: ['flipUpDown', 'A1:B2'], sheet: 'Locked' }, /protected/],
    [{ method: 'hideGridLines', args: [], sheet: 'Nope' }, /not found/],
    [{ method: 'scroll', args: ['A1'], sheet: 'Flip', extra: 1 }, /extra/],
  ];
  for (const [args, re] of bad) {
    r = await run('call_sheet_api', args);
    check('refused: ' + JSON.stringify(args), !r.ok && re.test(r.error), r.error);
  }
  check('... no engine dialog appeared', !(await engineDialog()));
  check('... nothing changed', same(await values('Formula', 'A1:B2'), [['x', 1], ['y', 2]]) && same(await values('Locked', 'A1:B2'), [['a', 1], ['b', 2]]) && (await file('Big')).zoomRatio === 1);

  // panel lines
  await send('/run [["call_sheet_api",{"method":"setSheetZoom","args":[1.25]}],["call_sheet_api",{"method":"scroll","args":["B50"]}],["call_sheet_api",{"method":"hideGridLines","args":[]}],["call_sheet_api",{"method":"matrixOperation","args":["flipUpDown","A1:A3"]}],["call_sheet_api",{"method":"destroy","args":[]}]]');
  await idle();
  const pl = await lastLines(5);
  check('panel lines', same(pl.slice(0, 4), ['✓Zoomed to 125%', '✓Scrolled to B50', '✓Hid grid lines', '✓Flipped upside down A1:A3']) && /^✗/.test(pl[4]), JSON.stringify(pl));
  await undo();
  check('one undo for the turn reverts the flip', same(await values('Big', 'A1:A3'), [[0], [100], [200]]));

  // ---- ai.confirmDestructive:false: no cards at all
  await create({ enabled: true, mock: true, confirmDestructive: false });
  await openPanel();
  cards = await cardCount();
  await send(`/run write_range {"range":"A1","values":${grid(30, 20, 'q')}}`);
  await idle();
  await send('/run delete_rows_columns {"type":"rows","range":"2"}');
  await idle();
  v = await values('Big', 'A1:A2');
  check('confirmDestructive:false: big overwrite and a row delete run without a card', await cardCount() === 0 && same(v, [['q'], ['q']]) && await page.evaluate(() => luckysheet.getSheetData().filter(r => r && r[0] && r[0].v === 'q').length) === 29, JSON.stringify(v));

  check('no page errors', pageErrors.length === 0, pageErrors.join(' | '));
} catch (e) {
  failures++;
  console.log('FAIL exception', e && e.stack || e);
} finally {
  await browser.close();
}
console.log(`\n${n - failures}/${n} passed`);
process.exit(failures ? 1 : 0);
