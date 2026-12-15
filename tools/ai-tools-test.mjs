// AI tools (session 4, src/engine/ai-tools.js) in headless Edge: read_range, write_range,
// format_range, get_sheet_overview through luckysheet.aiRunTool; argument errors; protection;
// another sheet; and batch undo: one AI turn (the panel's mock "/demo", 3 tools) is undone by
// ONE undo and redone by ONE redo, and normal undo still works around it.
//   node tools/serve.mjs                 (in another terminal)
//   node tools/ai-tools-test.mjs
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const cellOf = v => v == null ? null : typeof v === 'number' ? { v, m: String(v), ct: { fa: 'General', t: 'n' } } : { v, m: v, ct: { fa: 'General', t: 'g' } };
const sheetOf = (name, index, order, rows, size = [40, 12]) => {
  const celldata = [];
  rows.forEach((row, r) => row.forEach((v, c) => { const cell = cellOf(v); if (cell) celldata.push({ r, c, v: cell }); }));
  return { name, index, order, status: order === 0 ? 1 : 0, row: size[0], column: size[1], celldata, config: {} };
};
const sales = [['Region', 'Rep', 'Units', 'Revenue']];
for (let i = 1; i <= 20; i++) sales.push([['West', 'East', 'North'][i % 3], 'Rep' + i, i, i * 100]);
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/ai-tools-fixture.json', JSON.stringify([
  sheetOf('Sales', 0, 0, sales),
  sheetOf('Notes', 'notes', 1, [['x', 1], ['y', 2]]),
  sheetOf('Big', 'big', 2, Array.from({ length: 100 }, (_, r) => Array.from({ length: 30 }, (_, c) => r * 30 + c)), [120, 40]),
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
  await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=new&data=../data/ai-tools-fixture.json', { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
  await page.evaluate(async () => {
    const data = await (await fetch('../data/ai-tools-fixture.json')).json();
    luckysheet.create({ container: 'luckysheet', lang: 'en', showinfobar: false, data, ai: { enabled: true, mock: true } });
    await new Promise(r => setTimeout(r, 1500));
  });

  const run = (name, args) => page.evaluate((n, a) => luckysheet.aiRunTool(n, a), name, args);
  const cell = (r, c, order) => page.evaluate((r, c, o) => {
    const f = luckysheet.getluckysheetfile()[o == null ? luckysheet.getSheet().order : o];
    const x = f.data && f.data[r] ? f.data[r][c] : null;
    return x == null ? null : JSON.parse(JSON.stringify(x));
  }, r, c, order);
  const active = () => page.evaluate(() => luckysheet.getSheet().name);
  const settle = () => wait(150);

  // ---- read_range
  let r = await run('read_range', { range: 'A1:D3' });
  check('read_range: rows of values, numbers stay numbers', r.ok && JSON.stringify(r.result.rows) === JSON.stringify([['Region', 'Rep', 'Units', 'Revenue'], ['East', 'Rep1', 1, 100], ['North', 'Rep2', 2, 200]]) && r.result.range === 'A1:D3', JSON.stringify(r));
  r = await run('read_range', { range: 'C:C' });
  check('read_range: a whole column stops at the used rows', r.ok && r.result.range === 'C1:C21' && r.result.rows.length === 21 && !r.result.truncated, JSON.stringify(r.result).slice(0, 120));
  r = await run('read_range', { sheet: 'Big', range: 'A1:AD100' });
  check('read_range: default 500 cells, truncated:true and the range actually returned', r.ok && r.result.truncated === true && r.result.range === 'A1:AD16' && r.result.rows.length === 16 && r.result.requested === 'A1:AD100', JSON.stringify({ ...r.result, rows: r.result.rows.length }));
  r = await run('read_range', { sheet: 'Big', range: 'A1:AD100', maxCells: 2000 });
  check('read_range: maxCells 2000', r.ok && r.result.rows.length === 66 && r.result.truncated, String(r.result.rows.length));
  check('read_range of another sheet does not switch sheets', (await active()) === 'Sales');

  // ---- write_range
  r = await run('write_range', { range: 'F1', values: [['Name', 'Email', 'Phone']] });
  await settle();
  check('write_range: header from the top-left cell', r.ok && r.result.changed === 'F1:H1' && (await cell(0, 5)).v === 'Name' && (await cell(0, 7)).v === 'Phone', JSON.stringify(r));
  r = await run('write_range', { range: 'C22:D22', values: [['=SUM(C2:C21)', '=SUM(D2:D21)']] });
  await settle();
  const sumC = await cell(21, 2);
  check('write_range: formulas calculate', r.ok && r.result.formulas === 2 && sumC.f === '=SUM(C2:C21)' && sumC.v === 210 && (await cell(21, 3)).v === 21000, JSON.stringify(sumC));
  await run('write_range', { range: 'C2', values: [[11]] });
  await settle();
  check('dependent formula recalculates after a write', (await cell(21, 2)).v === 220, JSON.stringify(await cell(21, 2)));
  r = await run('write_range', { range: 'I1', values: [[true, 2.5, null]] });
  await settle();
  check('write_range: booleans and numbers; null leaves an empty cell', r.ok && String((await cell(0, 8)).v).toUpperCase() === 'TRUE' && (await cell(0, 9)).v === 2.5 && ((await cell(0, 10)) == null || (await cell(0, 10)).v == null), JSON.stringify([await cell(0, 8), await cell(0, 10)]));
  r = await run('write_range', { sheet: 'Notes', range: 'C1', values: [['added']] });
  await settle();
  check('write_range on another sheet: written, and the active sheet is back', r.ok && (await active()) === 'Sales' && (await page.evaluate(() => luckysheet.getluckysheetfile()[1].data[0][2].v)) === 'added', JSON.stringify(r));

  // ---- format_range
  r = await run('format_range', { range: '1:1', bold: true, bgColor: '#fff2cc', hAlign: 'center' });
  await settle();
  const a1 = await cell(0, 0), l1 = await cell(0, 11);
  check('format_range: a whole row gets bold, fill, centred', r.ok && r.result.formatted === 'A1:L1' && a1.bl == 1 && a1.bg === '#fff2cc' && a1.ht == 0 && l1 && l1.bl == 1, JSON.stringify(a1));
  r = await run('format_range', { range: 'D2:D3', numberFormat: '#,##0.00', italic: true, fontColor: '#c00000', fontSize: 14 });
  await settle();
  const d2 = await cell(1, 3);
  check('format_range: number format changes the shown text', r.ok && d2.ct && d2.ct.fa === '#,##0.00' && d2.m === '100.00' && d2.it == 1 && d2.fc === '#c00000' && d2.fs == 14, JSON.stringify(d2));
  r = await run('write_range', { range: 'K5', values: [[46358]] });
  r = await run('format_range', { range: 'K5', numberFormat: 'yyyy-MM-dd' });
  await settle();
  const k5 = await cell(4, 10);
  r = await run('read_range', { range: 'K5' });
  check('a date format makes a date cell; read_range returns the date text, not the serial', k5.ct.t === 'd' && k5.m === '2026-12-02' && r.result.rows[0][0] === '2026-12-02', JSON.stringify([k5, r.result.rows]));
  r = await run('read_range', { range: 'D2', include: ['values', 'formats'] });
  check('read_range formats come back in format_range terms', r.ok && JSON.stringify(r.result.formats[0][0]) === JSON.stringify({ italic: true, fontColor: '#c00000', fontSize: 14, numberFormat: '#,##0.00' }), JSON.stringify(r.result.formats));
  r = await run('read_range', { range: 'C22', include: ['formulas'] });
  check('read_range formulas', r.ok && r.result.formulas[0][0] === '=SUM(C2:C21)' && !r.result.rows, JSON.stringify(r.result));
  r = await run('format_range', { range: 'B2:B3', wrap: true, vAlign: 'top', underline: true, strikethrough: true, fontFamily: 'Arial' });
  await settle();
  const b2 = await cell(1, 1);
  check('format_range: wrap, vAlign, underline, strikethrough, font', r.ok && b2.tb == 2 && b2.vt == 1 && b2.un == 1 && b2.cl == 1 && b2.ff === 'Arial', JSON.stringify(b2));

  // ---- errors (the model gets a clear message; nothing changes; no dialog)
  const errs = [
    ['missing range', 'write_range', { values: [[1]] }, /Missing "range"/],
    ['bad colour', 'format_range', { range: 'A1', bgColor: 'yellow' }, /bgColor must be a colour like "#ff0000"/],
    ['size mismatch', 'write_range', { range: 'A1:B2', values: [[1, 2, 3]] }, /A1:B2 is 2x2 cells but values is 1x3/],
    ['ragged rows', 'write_range', { range: 'A1', values: [[1, 2], [3]] }, /same length/],
    ['unknown sheet', 'read_range', { sheet: 'Nope', range: 'A1' }, /Sheet "Nope" not found\. Sheets: Sales, Notes, Big/],
    ['unknown tool', 'delete_everything', {}, /Unknown tool "delete_everything"/],
    ['bad range', 'read_range', { range: 'A0:B' }, /is not an A1 range/],
    ['too far outside the sheet', 'write_range', { range: 'A2000', values: [[1]] }, /outside sheet "Sales" \(40 rows, 12 columns.*insert_rows_columns/],
    ['whole column write', 'write_range', { range: 'C:C', values: [[1]] }, /not whole rows or columns/],
    ['nothing to format', 'format_range', { range: 'A1' }, /Nothing to change/],
    ['unknown argument', 'format_range', { range: 'A1', colour: '#ffffff' }, /Unknown argument "colour"/],
  ];
  for (const [label, name, args, re] of errs) {
    r = await run(name, args);
    check('error: ' + label, r.ok === false && re.test(r.error), r.error);
  }
  check('errors changed nothing', (await cell(0, 0)).v === 'Region' && (await cell(0, 1)).v === 'Rep');

  // ---- writing past the end grows the sheet (one undo step takes it back)
  let r2;
  const size = () => page.evaluate(() => { const f = luckysheet.getluckysheetfile()[0]; return [f.data.length, f.data[0].length]; });
  const s0 = await size();
  r = await run('write_range', { range: 'L44', values: [['x', 'y'], [1, 2]] });
  const s1 = await size();
  check('write past the end adds rows and columns', r.ok && r.result.addedRows === 5 && r.result.addedColumns === 1 && s1[0] === s0[0] + 5 && s1[1] === s0[1] + 1 && (await cell(43, 11)).v === 'x' && (await cell(44, 12)).v === 2, JSON.stringify([r, s0, s1]));
  await page.evaluate(() => { luckysheet.undo(); luckysheet.undo(); luckysheet.undo(); });
  const s2 = await size();
  check('... undo takes the rows, columns and values back', s2[0] === s0[0] && s2[1] === s0[1], JSON.stringify([s0, s2]));
  await page.evaluate(() => { const f = luckysheet.getluckysheetfile()[1]; f.config = f.config || {}; f.config.authority = { sheet: 1 }; });
  r = await run('write_range', { sheet: 'Notes', range: 'A500', values: [['z']] });
  check('... not on a protected sheet', !r.ok && /outside sheet/.test(r.error), r.error);
  await page.evaluate(() => { delete luckysheet.getluckysheetfile()[1].config.authority; });

  // the other tools that put something into given cells grow the sheet the same way
  const back = async () => { for (let i = 0; i < 6 && (await size())[0] !== s0[0]; i++) await page.evaluate(() => luckysheet.undo()); return (await size())[0] === s0[0]; };
  const n = s0[0];
  for (const [label, name, args, rows] of [
    ['dropdown', 'data_validation', { range: 'A' + (n + 2), type: 'list', values: ['a', 'b'] }, 2],
    ['conditional format', 'conditional_format', { range: 'B' + (n + 1), rule: 'greater_than', value: 1 }, 1],
    ['merge', 'merge_cells', { range: `A${n + 1}:B${n + 1}`, action: 'merge' }, 1],
    ['format', 'format_range', { range: 'A' + (n + 3), bold: true }, 3],
  ]) {
    r = await run(name, args);
    check(`${label} past the end adds ${rows} row(s)`, r.ok && r.result.addedRows === rows && (await size())[0] === n + rows, JSON.stringify(r));
    check('... undo takes them back', await back());
  }
  r = await run('format_range', { range: `${n + 3}:${n + 3}`, bold: true });
  check('whole rows past the end: refused, nothing added', !r.ok && /outside sheet/.test(r.error) && (await size())[0] === n, r.error);
  r = await run('data_validation', { range: 'A' + (n + 2), type: 'number' });
  r2 = await run('merge_cells', { range: 'A' + (n + 2), action: 'merge' });
  check('bad arguments past the end: refused before any row is added', !r.ok && !r2.ok && (await size())[0] === n, r.error + ' | ' + r2.error);

  // ---- protection
  await page.evaluate(() => { const f = luckysheet.getluckysheetfile()[1]; f.config = f.config || {}; f.config.authority = { sheet: 1, formatCells: 0 }; });
  r = await run('write_range', { sheet: 'Notes', range: 'A1', values: [['z']] });
  r2 = await run('format_range', { sheet: 'Notes', range: 'A1', bold: true });
  check('protected sheet: write and format refused with the reason', !r.ok && /protected and A1 is locked/.test(r.error) && !r2.ok && /formatting cells is not allowed/.test(r2.error), r.error + ' | ' + r2.error);
  await page.evaluate(() => { delete luckysheet.getluckysheetfile()[1].config.authority; });

  // ---- formatting keeps the formulas, and they still calculate (active sheet and another one)
  for (const sheet of ['Sales', 'Notes']) {
    const i = sheet === 'Sales' ? 0 : 1;
    await run('write_range', { sheet, range: 'J30:L30', values: [[5, '=J30*2', '="a"&J30']] });
    const ok = [];
    for (const f of [{ bold: true }, { bgColor: '#ffff00' }, { numberFormat: '0.00' }, { numberFormat: 'dd-MMM-yy' }, { numberFormat: 'General' }, { border: { where: 'all' } }])
      ok.push((await run('format_range', { sheet, range: 'K30:L30', ...f })).ok);
    await run('write_range', { sheet, range: 'J30', values: [[7]] });
    await settle();
    const [k, l] = [await cell(29, 10, i), await cell(29, 11, i)];
    check(`formatting a formula keeps it (${sheet})`, ok.every(Boolean) && k.f === '=J30*2' && k.v == 14 && k.bl == 1 && k.bg === '#ffff00' && l.f === '="a"&J30' && l.v === 'a7', JSON.stringify([k, l]));
    await run('clear_range', { sheet, range: 'J30:L30' });
  }

  // ---- get_sheet_overview
  r = await run('get_sheet_overview', {});
  check('get_sheet_overview: the context shape', r.ok && r.result.activeSheet === 'Sales' && r.result.sheets.length === 3 && Array.isArray(r.result.headers), JSON.stringify(r.result).slice(0, 160));

  // ---- one undo per tool call (format_range with 3 properties = 1 undo step)
  await page.evaluate(() => luckysheet.setRangeShow('E5'));
  const fmtBefore = await cell(4, 4);
  await run('format_range', { range: 'E5', bold: true, italic: true, bgColor: '#00ff00' });
  await settle();
  await page.evaluate(() => luckysheet.undo());
  await settle();
  const fmtAfter = (await cell(4, 4)) || {};
  check('one format_range call (3 properties) is undone by ONE undo', fmtAfter.bl != 1 && fmtAfter.it != 1 && !fmtAfter.bg, JSON.stringify([fmtBefore, fmtAfter]));
  await page.evaluate(() => luckysheet.redo());
  await settle();
  const fmtRedo = await cell(4, 4);
  check('... and redone by ONE redo', fmtRedo.bl == 1 && fmtRedo.it == 1 && fmtRedo.bg === '#00ff00', JSON.stringify(fmtRedo));

  // ---- batch undo through the panel: normal edit, then an AI turn with 3 tools (/demo)
  await page.evaluate(() => luckysheet.setSheetActive(1));
  await settle();
  await page.evaluate(() => luckysheet.setRangeValue([['manual']], { range: 'E1' }));
  await settle();
  const snapshot = () => page.evaluate(() => { const d = luckysheet.getluckysheetfile()[1].data; return JSON.stringify([0, 1, 2, 3, 4].map(r => [0, 1].map(c => d[r] && d[r][c] ? [d[r][c].v, d[r][c].bl || 0, d[r][c].bg || null] : null))); });
  const before = await snapshot();
  await page.evaluate(() => luckysheet.openAiPanel());
  await page.focus('#luckysheet-ai-panel textarea');
  await page.keyboard.type('/demo');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => !document.getElementById('luckysheet-ai-panel').classList.contains('lsai-busy'), { timeout: 20000 });
  await settle();
  const panel = await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-tool')].map(e => e.textContent));
  check('panel: human tool lines', JSON.stringify(panel) === JSON.stringify(['✓Wrote A1:B4', '✓Made A1:B1 bold, fill #fff2cc', '✓Wrote A5:B5']), JSON.stringify(panel));
  const afterDemo = await snapshot();
  const total = await cell(4, 1, 1);
  check('/demo wrote the table; the SUM calculates', total && total.v === 15 && afterDemo !== before, JSON.stringify(total));
  await page.evaluate(() => luckysheet.undo());
  await settle();
  check('ONE undo reverts the whole AI turn (3 tools)', (await snapshot()) === before, await snapshot());
  check('... and the manual edit before it is still there', (await cell(0, 4, 1)).v === 'manual');
  await page.evaluate(() => luckysheet.redo());
  await settle();
  check('ONE redo re-applies the whole turn', (await snapshot()) === afterDemo && (await cell(4, 1, 1)).v === 15, await snapshot());
  await page.evaluate(() => luckysheet.undo());
  await settle();
  await page.evaluate(() => luckysheet.undo());
  await settle();
  const manual = await cell(0, 4, 1);
  check('normal undo still works around a batch (the next undo removes the manual edit)', manual == null || manual.v == null, JSON.stringify(manual));
  await page.evaluate(() => { luckysheet.redo(); });
  await settle();
  await page.evaluate(() => { luckysheet.redo(); });
  await settle();
  check('redo twice: manual edit and the AI turn are back', (await cell(0, 4, 1)).v === 'manual' && (await snapshot()) === afterDemo);

  // ---- /run in mock mode
  await page.focus('#luckysheet-ai-panel textarea');
  await page.keyboard.type('/run read_range {"range":"A1:B1"}');
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => !document.getElementById('luckysheet-ai-panel').classList.contains('lsai-busy'), { timeout: 20000 });
  const last = await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-msg')].pop().textContent);
  check('/run shows the tool result', /"rows":\[\["Item","Units"\]\]/.test(last), last.slice(0, 120));

  check('no page errors', pageErrors.length === 0, pageErrors.join(' | '));
} catch (e) {
  failures++;
  console.log('FAIL exception', e && e.stack || e);
} finally {
  await browser.close();
}
console.log(`\n${n - failures}/${n} passed`);
process.exit(failures ? 1 : 0);
