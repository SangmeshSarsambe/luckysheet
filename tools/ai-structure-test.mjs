// AI tools, group "structure" (session 5, src/engine/ai-tools-structure.js) in headless Edge:
// insert / delete / hide-show / size / freeze / group rows and columns through
// luckysheet.aiRunTool; argument errors; protection; undo of each tool; the confirm card for
// delete (Apply, Cancel, Stop); and one undo for a turn that mixes structure and cell tools.
//   node tools/serve.mjs                 (in another terminal)
//   node tools/ai-structure-test.mjs
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const cellOf = v => v == null ? null : typeof v === 'number' ? { v, m: String(v), ct: { fa: 'General', t: 'n' } }
  : typeof v === 'string' && v[0] === '=' ? { f: v, v: null } : { v, m: v, ct: { fa: 'General', t: 'g' } };
const sheetOf = (name, index, order, rows, size = [40, 12]) => {
  const celldata = [], calcChain = [];
  rows.forEach((row, r) => row.forEach((v, c) => { const cell = cellOf(v); if (cell) { celldata.push({ r, c, v: cell }); cell.f && calcChain.push({ r, c, index }); } }));
  return { name, index, order, status: order === 0 ? 1 : 0, row: size[0], column: size[1], celldata, calcChain, config: {} };
};
// Data: A = label, B = number 1..20 in rows 2..21, B22 = SUM(B2:B21) = 210
const data = [['Label', 'Value', 'A much longer header text that needs a wide column']];
for (let i = 1; i <= 20; i++) data.push(['L' + i, i]);
data.push(['Total', '=SUM(B2:B21)']);
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/ai-structure-fixture.json', JSON.stringify([sheetOf('Data', 0, 0, data), sheetOf('Other', 'other', 1, [['x', 1], ['y', 2], ['z', 3]])]));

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
  await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=new&data=../data/ai-structure-fixture.json', { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
  await page.evaluate(async () => {
    const data = await (await fetch('../data/ai-structure-fixture.json')).json();
    luckysheet.create({ container: 'luckysheet', lang: 'en', showinfobar: false, data, ai: { enabled: true, mock: true } });
    await new Promise(r => setTimeout(r, 1500));
  });

  const run = (name, args) => page.evaluate((n, a) => luckysheet.aiRunTool(n, a), name, args);
  const settle = () => wait(200);
  const undo = async () => { await page.evaluate(() => luckysheet.undo()); await settle(); };
  const redo = async () => { await page.evaluate(() => luckysheet.redo()); await settle(); };
  // the Data sheet: size, column A/B values, B formula cells, config
  const state = () => page.evaluate(() => {
    const f = luckysheet.getluckysheetfile()[0];
    const d = f.data;
    const col = c => d.map(r => r[c] ? (r[c].f ? r[c].f + '=' + r[c].v : r[c].v) : null);
    return { rows: d.length, cols: d[0].length, a: col(0), b: col(1), config: JSON.parse(JSON.stringify(f.config || {})), frozen: f.frozen || null };
  });
  const tooltips = () => page.evaluate(() => [...document.querySelectorAll('#luckysheet-tooltip-up, .luckysheet-modal-dialog-tooltip')].filter(e => e.offsetParent !== null).length);

  const s0 = await state();
  check('fixture: 40 rows, total formula in B22', s0.rows === 40 && s0.b[21].startsWith('=SUM(B2:B21)='), JSON.stringify(s0.b[21]));

  // ---- insert
  let r = await run('insert_rows_columns', { type: 'rows', at: '5', count: 3 });
  await settle();
  let s = await state();
  check('insert 3 rows above row 5: rows move down, the SUM follows', r.ok && r.result.inserted === '5:7' && s.rows === 43 && s.a[4] == null && s.a[7] === 'L4' && s.b[24] === '=SUM(B2:B24)=210', JSON.stringify([r, s.a.slice(3, 9), s.b[24]]));
  await undo();
  s = await state();
  check('... ONE undo removes them again', s.rows === 40 && s.a[4] === 'L4' && s.b[21] === '=SUM(B2:B21)=210', JSON.stringify([s.rows, s.b[21]]));
  r = await run('insert_rows_columns', { type: 'columns', at: 'A', position: 'after' });
  await settle();
  s = await state();
  check('insert 1 column after A', r.ok && r.result.inserted === 'B' && s.cols === 13 && s.b[1] == null && s.a[1] === 'L1', JSON.stringify(r));
  await undo();
  check('... undone', (await state()).cols === 12);

  // ---- delete (console call: no confirm card; the panel asks, see below)
  r = await run('delete_rows_columns', { type: 'rows', range: '3:4' });
  await settle();
  s = await state();
  check('delete rows 3:4: the rest moves up, the SUM shrinks', r.ok && r.result.deleted === '3:4' && s.rows === 38 && s.a[2] === 'L4' && s.b[19] === '=SUM(B2:B19)=205', JSON.stringify([r, s.a.slice(1, 4), s.b[19]]));
  await undo();
  s = await state();
  check('... ONE undo brings them back', s.rows === 40 && s.a[2] === 'L2' && s.b[21] === '=SUM(B2:B21)=210', JSON.stringify(s.b[21]));

  // ---- hide / show
  r = await run('hide_show_rows_columns', { type: 'columns', range: 'B:C', action: 'hide' });
  await settle();
  s = await state();
  check('hide columns B:C', r.ok && s.config.colhidden && s.config.colhidden[1] === 0 && s.config.colhidden[2] === 0, JSON.stringify(s.config.colhidden));
  r = await run('hide_show_rows_columns', { type: 'columns', range: 'B', action: 'show' });
  await settle();
  s = await state();
  const live = await page.evaluate(() => JSON.stringify(luckysheet.getConfig().colhidden || {}));
  check('show column B: the sheet itself keeps it shown (engine fix)', r.ok && s.config.colhidden && !(1 in s.config.colhidden) && s.config.colhidden[2] === 0 && live === JSON.stringify(s.config.colhidden), JSON.stringify([s.config.colhidden, live]));
  await undo();
  check('... undo hides B again', (await state()).config.colhidden[1] === 0);
  await undo();
  s = await state();
  check('... undo again: nothing hidden', !s.config.colhidden || Object.keys(s.config.colhidden).length === 0, JSON.stringify(s.config.colhidden));
  // the result says what was already hidden; a request that changes nothing records no undo
  await run('hide_show_rows_columns', { type: 'columns', range: 'C:D', action: 'hide' });
  r = await run('hide_show_rows_columns', { type: 'columns', range: 'B:D', action: 'hide' });
  check('hide B:D with C:D hidden: says only B changed', r.ok && r.result.hidden === 'B' && r.result.alreadyHidden === 'C:D' && r.result.changed === undefined, JSON.stringify(r));
  r = await run('hide_show_rows_columns', { type: 'columns', range: 'C', action: 'hide' });
  check('hide C again: changed false', r.ok && r.result.changed === false && r.result.alreadyHidden === 'C' && !('hidden' in r.result), JSON.stringify(r));
  r = await run('get_sheet_overview', {});
  check('the context lists hidden columns', r.ok && JSON.stringify(r.result.hiddenColumns) === '["B:D"]' && !('hiddenRows' in r.result), JSON.stringify([r.result.hiddenColumns, r.result.hiddenRows]));
  r = await run('hide_show_rows_columns', { type: 'columns', range: 'E', action: 'show' });
  check('show a column that is not hidden: changed false', r.ok && r.result.changed === false && r.result.alreadyShown === 'E', JSON.stringify(r));
  await undo(); await undo();
  s = await state();
  check('... two undos clear both real hides (no-ops added no undo entries)', !s.config.colhidden || Object.keys(s.config.colhidden).length === 0, JSON.stringify(s.config.colhidden));

  // ---- size
  r = await run('set_size', { type: 'rows', range: '1:2', size: 40 });
  await settle();
  s = await state();
  check('set rows 1:2 to 40 px', r.ok && s.config.rowlen[0] === 40 && s.config.rowlen[1] === 40 && s.config.customHeight[0] === 1, JSON.stringify(s.config.rowlen));
  await undo();
  s = await state();
  check('... ONE undo restores the heights', !s.config.rowlen || s.config.rowlen[0] == null, JSON.stringify(s.config.rowlen));
  await redo();
  check('... redo sets them again', (await state()).config.rowlen[0] === 40);
  r = await run('set_size', { type: 'columns', range: 'C', auto: true });
  await settle();
  s = await state();
  check('auto-fit column C to its long header', r.ok && r.result.size === 'auto' && s.config.columnlen && s.config.columnlen[2] > 200, JSON.stringify(s.config.columnlen));
  r = await run('set_size', { type: 'rows', range: '1:2', auto: true });
  await settle();
  s = await state();
  check('auto row height: back to the measured height', r.ok && (s.config.rowlen[0] == null || s.config.rowlen[0] < 40) && !(s.config.customHeight || {})[0], JSON.stringify([s.config.rowlen, s.config.customHeight]));

  // ---- freeze
  r = await run('freeze', { at: 'B3' });
  await settle();
  s = await state();
  check('freeze at B3: rows 1-2 and column A', r.ok && r.result.frozen.rows === 2 && r.result.frozen.columns === 1 && s.frozen && s.frozen.type === 'rangeBoth' && s.frozen.range.row_focus === 1 && s.frozen.range.column_focus === 0, JSON.stringify(s.frozen));
  r = await run('freeze', { mode: 'rows' });
  await settle();
  s = await state();
  check('freeze the header row', r.ok && s.frozen.type === 'rangeRow' && s.frozen.range.row_focus === 0, JSON.stringify(s.frozen));
  r = await run('freeze', { mode: 'none' });
  await settle();
  check('unfreeze', r.ok && (await state()).frozen.type === 'cancel');

  // ---- group
  r = await run('group_rows_columns', { type: 'rows', range: '10:20', action: 'group' });
  await settle();
  let o = await page.evaluate(() => luckysheet.getOutline());
  check('group rows 10:20', r.ok && o.rows.groups.length === 1 && o.rows.groups[0].start === 9 && o.rows.groups[0].end === 19, JSON.stringify(o.rows));
  r = await run('group_rows_columns', { type: 'rows', range: '15', action: 'collapse' });
  await settle();
  s = await state();
  check('collapse it (by any row inside): rows hidden', r.ok && s.config.rowhidden && s.config.rowhidden[9] === 0 && s.config.rowhidden[19] === 0, JSON.stringify(Object.keys(s.config.rowhidden || {}).length));
  await undo();
  s = await state();
  check('... undo expands it again', !s.config.rowhidden || s.config.rowhidden[9] == null);
  await undo();
  o = await page.evaluate(() => luckysheet.getOutline());
  check('... undo again removes the group', o.rows.groups.length === 0);
  const tipsBefore = await tooltips();
  r = await run('group_rows_columns', { type: 'rows', range: '30', action: 'expand' });
  check('expand where there is no group: an error for the model, no tooltip', !r.ok && /no group/i.test(r.error) && (await tooltips()) === tipsBefore, r.error);

  // ---- errors
  const errs = [
    ['at with a column for rows', 'insert_rows_columns', { type: 'rows', at: 'C' }, /at "C" must be one row/],
    ['range of several for at', 'insert_rows_columns', { type: 'rows', at: '3:4' }, /must be one row/],
    ['too many', 'insert_rows_columns', { type: 'rows', at: '1', count: 500 }, /count must be at most 100/],
    ['outside the sheet', 'delete_rows_columns', { type: 'rows', range: '50:60' }, /outside sheet "Data", which has 40 rows/],
    ['every row', 'delete_rows_columns', { type: 'rows', range: '1:40' }, /leave at least one/],
    ['columns given as rows', 'hide_show_rows_columns', { type: 'columns', range: '3:4', action: 'hide' }, /does not name columns/],
    ['size and auto', 'set_size', { type: 'rows', range: '1', size: 30, auto: true }, /either size .* or auto/],
    ['neither size nor auto', 'set_size', { type: 'rows', range: '1' }, /either size .* or auto/],
    ['freeze at and mode', 'freeze', { at: 'B2', mode: 'rows' }, /either at, or mode/],
    ['freeze without anything', 'freeze', {}, /Give mode/],
    ['freeze at a range', 'freeze', { at: 'B2:C3' }, /must be one cell/],
    ['bad action', 'group_rows_columns', { type: 'rows', range: '1:2', action: 'fold' }, /action must be one of/],
    ['unknown sheet', 'insert_rows_columns', { sheet: 'Nope', type: 'rows', at: '1' }, /Sheet "Nope" not found/],
  ];
  for (const [label, name, args, re] of errs) {
    r = await run(name, args);
    check('error: ' + label, r.ok === false && re.test(r.error), r.error);
  }
  s = await state();
  check('errors changed nothing', s.rows === 40 && s.cols === 12 && s.b[21] === '=SUM(B2:B21)=210');

  // ---- protection (Excel's flags)
  await page.evaluate(() => { const f = luckysheet.getluckysheetfile()[1]; f.config = f.config || {}; f.config.authority = { sheet: 1, insertRows: 0, deleteColumns: 0, formatRows: 1 }; });
  const p1 = await run('insert_rows_columns', { sheet: 'Other', type: 'rows', at: '1' });
  const p2 = await run('delete_rows_columns', { sheet: 'Other', type: 'columns', range: 'A' });
  const p3 = await run('set_size', { sheet: 'Other', type: 'rows', range: '1', size: 30 });
  check('protected sheet: insert rows and delete columns refused, resizing rows allowed', !p1.ok && /inserting rows is not allowed/.test(p1.error) && !p2.ok && /deleting columns is not allowed/.test(p2.error) && p3.ok, [p1.error, p2.error, p3.ok].join(' | '));
  check('... and the active sheet is still Data', (await page.evaluate(() => luckysheet.getSheet().name)) === 'Data');
  await page.evaluate(() => { delete luckysheet.getluckysheetfile()[1].config.authority; });

  // ---- the panel: confirm card for delete, and one undo for a mixed turn
  await page.evaluate(() => luckysheet.openAiPanel());
  const send = async text => {
    await page.focus('#luckysheet-ai-panel textarea');
    await page.evaluate(t => { const ta = document.querySelector('#luckysheet-ai-panel textarea'); ta.value = t; ta.dispatchEvent(new Event('input')); }, text);
    await page.keyboard.press('Enter');
  };
  const idle = () => page.waitForFunction(() => !document.getElementById('luckysheet-ai-panel').classList.contains('lsai-busy'), { timeout: 20000 });
  const card = () => page.waitForFunction(() => { const c = [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm')].pop(); return c && !c.querySelector('button').disabled; }, { timeout: 10000 });
  const lastMsg = () => page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-msg')].pop().textContent);

  await send('/run delete_rows_columns {"type":"rows","range":"2:3"}');
  await card();
  const title = await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm-title')].pop().textContent);
  check('delete shows a confirm card', title === 'Delete rows 2:3?', title);
  await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm [data-c="0"]')].pop().click());
  await idle();
  s = await state();
  check('Cancel: nothing deleted, the model is told', s.rows === 40 && /cancelled/.test(await lastMsg()), await lastMsg());

  await send('/run delete_rows_columns {"type":"rows","range":"2:3"}');
  await card();
  await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm [data-c="1"]')].pop().click());
  await idle();
  s = await state();
  check('Apply: rows deleted', s.rows === 38 && s.a[1] === 'L3', JSON.stringify(s.a.slice(0, 3)));
  await undo();
  check('... undone', (await state()).rows === 40);

  await send('/run delete_rows_columns {"type":"rows","range":"2"}');
  await card();
  await page.evaluate(() => document.querySelector('#luckysheet-ai-panel [data-act="stop"]').click());
  await idle();
  s = await state();
  const cardText = await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm-done')].pop().textContent);
  check('Stop while the card is open: cancelled, nothing deleted, the panel is free again', s.rows === 40 && cardText === 'Cancelled.', cardText);

  const before = await state();
  await send('/run [["insert_rows_columns",{"type":"rows","at":"1"}],["write_range",{"range":"A1","values":[["Report"]]}],["format_range",{"range":"A1","bold":true}],["set_size",{"type":"rows","range":"1","size":30}],["hide_show_rows_columns",{"type":"columns","range":"C","action":"hide"}],["hide_show_rows_columns",{"type":"columns","range":"C","action":"hide"}]]');
  await idle();
  s = await state();
  const tools = await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-tool')].slice(-6).map(e => e.textContent));
  check('a mixed turn of 6 tools ran', s.rows === 41 && s.a[0] === 'Report' && s.config.rowlen[0] === 30 && s.config.colhidden[2] === 0, JSON.stringify(tools));
  check('panel lines', JSON.stringify(tools) === JSON.stringify(['✓Inserted 1 row above 1', '✓Wrote A1', '✓Made A1 bold', '✓Set row 1 to 30 px', '✓Hid column C', '✓Already hidden: column C']), JSON.stringify(tools));
  await undo();
  s = await state();
  check('ONE undo reverts the whole mixed turn', s.rows === 40 && s.a[0] === 'Label' && JSON.stringify(s.a) === JSON.stringify(before.a) && (!s.config.colhidden || s.config.colhidden[2] == null) && (!s.config.rowlen || s.config.rowlen[0] === before.config.rowlen?.[0]), JSON.stringify([s.rows, s.a[0], s.config.colhidden, s.config.rowlen]));
  await redo();
  s = await state();
  check('ONE redo re-applies it', s.rows === 41 && s.a[0] === 'Report' && s.config.colhidden[2] === 0 && s.config.rowlen[0] === 30, JSON.stringify([s.rows, s.a[0]]));

  check('no page errors', pageErrors.length === 0, pageErrors.join(' | '));
} catch (e) {
  failures++;
  console.log('FAIL exception', e && e.stack || e);
} finally {
  await browser.close();
}
console.log(`\n${n - failures}/${n} passed`);
process.exit(failures ? 1 : 0);
