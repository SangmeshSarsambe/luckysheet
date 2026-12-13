// AI tools, group "data" (session 6, src/engine/ai-tools-data.js) in headless Edge:
// clear / merge / find-replace / sort / filter through luckysheet.aiRunTool; argument errors;
// protection; undo of each tool; the confirm card (clear of 500+ values, a merge that deletes
// values); and one undo for a turn that mixes them.
//   node tools/serve.mjs                 (in another terminal)
//   node tools/ai-data-test.mjs
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const cellOf = v => v == null ? null : typeof v === 'object' ? v : typeof v === 'number' ? { v, m: String(v), ct: { fa: 'General', t: 'n' } }
  : typeof v === 'string' && v[0] === '=' ? { f: v, v: null } : { v, m: v, ct: { fa: 'General', t: 'g' } };
const sheetOf = (name, index, order, rows, size = [40, 12], config = {}) => {
  const celldata = [], calcChain = [];
  rows.forEach((row, r) => row.forEach((v, c) => { const cell = cellOf(v); if (cell) { celldata.push({ r, c, v: cell }); cell.f && calcChain.push({ r, c, index }); } }));
  return { name, index, order, status: order === 0 ? 1 : 0, row: size[0], column: size[1], celldata, calcChain, config };
};
// Data: A1:D11 a table (Country, Rep, Units, Revenue); G2 = SUM(D2:D11) = 4775,
// G3 = COUNTIF(A2:A11,"USA") = 4; H1:I1 merged; A13, B13, A14 loose values
const data = [['Country', 'Rep', 'Units', 'Revenue'],
  ['USA', 'Ann', 4, 400], ['Canada', 'Bob', 2, 250], ['USA', 'Cid', 7, 700], ['Mexico', 'Dee', 1, 90], ['USA', 'Eve', 3, 310],
  ['Canada', 'Fay', 5, 520], ['Mexico', 'Gus', 6, 640], ['USA', 'Hal', 2, 150], ['Canada', 'Ivy', 8, 810], ['Mexico', 'Jon', 9, 905]];
data[0][6] = 'Total'; data[1][6] = '=SUM(D2:D11)'; data[2][6] = '=COUNTIF(A2:A11,"USA")';
data[0][7] = { v: 'Merged', m: 'Merged', ct: { fa: 'General', t: 'g' }, mc: { r: 0, c: 7, rs: 1, cs: 2 } };
data[0][8] = { mc: { r: 0, c: 7 } };
data[1][1] = { v: 'Ann', m: 'Ann', ct: { fa: 'General', t: 'g' }, bl: 1, bg: '#ff0000' };
data[1][2] = { v: 4, m: '4.00', ct: { fa: '0.00', t: 'n' } };
data[12] = ['x', 'y']; data[13] = ['p'];
const dataCfg = { merge: { '0_7': { r: 0, c: 7, rs: 1, cs: 2 } }, borderInfo: [{ rangeType: 'range', borderType: 'border-all', style: '1', color: '#000', range: [{ row: [0, 0], column: [0, 3] }] }] };
const big = [];
for (let r = 0; r < 30; r++) { big.push([]); for (let c = 0; c < 20; c++) big[r].push(r * 20 + c + 1); }
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/ai-data-fixture.json', JSON.stringify([sheetOf('Data', 0, 0, data, [40, 12], dataCfg), sheetOf('Other', 'other', 1, [['USA', 3], ['usa', 1], ['UK', 2]]), sheetOf('Big', 'big', 2, big, [40, 20])]));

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
  await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=new&data=../data/ai-data-fixture.json', { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
  await page.evaluate(async () => {
    const data = await (await fetch('../data/ai-data-fixture.json')).json();
    luckysheet.create({ container: 'luckysheet', lang: 'en', showinfobar: false, data, ai: { enabled: true, mock: true } });
    await new Promise(r => setTimeout(r, 1500));
  });

  const run = (name, args) => page.evaluate((n, a) => luckysheet.aiRunTool(n, a), name, args);
  const settle = () => wait(200);
  const undo = async () => { await page.evaluate(() => luckysheet.undo()); await settle(); };
  const redo = async () => { await page.evaluate(() => luckysheet.redo()); await settle(); };
  // a sheet: values (formula cells as "=f=v"), the raw cells asked for, config, filter
  const state = (i = 0) => page.evaluate(i => {
    const f = luckysheet.getluckysheetfile()[i];
    const d = f.data;
    const val = c => c == null ? null : c.f ? c.f + '=' + c.v : c.v === undefined ? null : c.v;
    return {
      v: d.slice(0, 15).map(r => r.slice(0, 10).map(val)),
      raw: JSON.parse(JSON.stringify(d.slice(0, 15).map(r => r.slice(0, 10)))),
      config: JSON.parse(JSON.stringify(f.config || {})),
      filter: f.filter_select ? JSON.parse(JSON.stringify(f.filter_select)) : null,
      filterDom: !!document.getElementById('luckysheet-filter-options-sheet' + f.index),
      active: luckysheet.getSheet().name
    };
  }, i);
  const col = (s, c) => s.v.slice(0, 11).map(r => r[c]);

  let s = await state();
  check('fixture: formulas and merge', s.v[1][6].startsWith('=SUM(D2:D11)=') && s.v[2][6].startsWith('=COUNTIF(A2:A11,"USA")=') && s.config.merge['0_7'], JSON.stringify([s.v[1][6], s.v[2][6]]));

  // ---- clear_range
  let r = await run('clear_range', { range: 'D2:D3', what: 'values' });
  await settle();
  s = await state();
  check('clear values D2:D3: the SUM follows', r.ok && r.result.values === 2 && s.v[1][3] == null && s.v[2][3] == null && s.v[1][6] === '=SUM(D2:D11)=4125', JSON.stringify([r, s.v[1][6]]));
  await undo();
  s = await state();
  check('... ONE undo brings them back', s.v[1][3] === 400 && s.v[2][3] === 250 && s.v[1][6] === '=SUM(D2:D11)=4775', JSON.stringify(s.v[1][6]));
  r = await run('clear_range', { range: 'B2:C2', what: 'formats' });
  await settle();
  s = await state();
  check('clear formats B2:C2: values stay, bold/fill/number format go', r.ok && r.result.formatted === 2 && s.raw[1][1].v === 'Ann' && !s.raw[1][1].bl && !s.raw[1][1].bg && s.raw[1][2].v === 4 && s.raw[1][2].m === '4' && s.raw[1][2].ct.fa === 'General', JSON.stringify([s.raw[1][1], s.raw[1][2]]));
  await undo();
  s = await state();
  check('... undone', s.raw[1][1].bl === 1 && s.raw[1][1].bg === '#ff0000' && s.raw[1][2].m === '4.00', JSON.stringify([s.raw[1][1], s.raw[1][2]]));
  const borders0 = s.config.borderInfo.length;
  r = await run('clear_range', { range: '1:1', what: 'formats' });
  await settle();
  s = await state();
  check('clear formats of row 1 removes its border', r.ok && s.config.borderInfo.length === borders0 + 1 && s.config.borderInfo.at(-1).borderType === 'border-none' && s.v[0][0] === 'Country', JSON.stringify(s.config.borderInfo.at(-1)));
  await undo();
  s = await state();
  check('... undo restores the border', s.config.borderInfo.length === borders0, String(s.config.borderInfo.length));
  r = await run('clear_range', { range: 'A13:B13', what: 'all' });
  await settle();
  s = await state();
  check('clear all A13:B13', r.ok && s.v[12][0] == null && s.v[12][1] == null, JSON.stringify(r));
  await undo();
  check('... undone', (await state()).v[12][0] === 'x');
  r = await run('clear_range', { range: 'J20:K25', what: 'all' });
  check('clear an empty area: changed false', r.ok && r.result.changed === false, JSON.stringify(r));

  // ---- merge_cells
  r = await run('merge_cells', { range: 'A13:C13', action: 'merge' });
  await settle();
  s = await state();
  check('merge A13:C13: one value dropped', r.ok && r.result.valuesRemoved === 1 && s.config.merge['12_0'] && s.config.merge['12_0'].cs === 3 && s.v[12][0] === 'x', JSON.stringify([r, s.config.merge['12_0']]));
  await undo();
  s = await state();
  check('... ONE undo unmerges and brings y back', !s.config.merge['12_0'] && s.v[12][1] === 'y', JSON.stringify(Object.keys(s.config.merge)));
  r = await run('merge_cells', { range: 'A13:C14', action: 'merge_rows' });
  await settle();
  s = await state();
  check('merge_rows A13:C14: two merges', r.ok && s.config.merge['12_0']?.cs === 3 && s.config.merge['13_0']?.cs === 3 && s.config.merge['12_0'].rs === 1, JSON.stringify(s.config.merge));
  r = await run('merge_cells', { range: 'A13:C14', action: 'unmerge' });
  await settle();
  s = await state();
  check('unmerge them', r.ok && r.result.unmerged.length === 2 && !s.config.merge['12_0'] && !s.config.merge['13_0'], JSON.stringify(r));
  await undo(); await undo();
  r = await run('merge_cells', { range: 'H1:J1', action: 'merge' });
  await settle();
  s = await state();
  check('merge over an existing merge H1:I1 -> H1:J1 (not toggled off)', r.ok && s.config.merge['0_7']?.cs === 3 && s.v[0][7] === 'Merged', JSON.stringify(s.config.merge['0_7']));
  await undo();
  s = await state();
  check('... undo: H1:I1 again', s.config.merge['0_7']?.cs === 2, JSON.stringify(s.config.merge['0_7']));
  r = await run('merge_cells', { range: 'E20:F21', action: 'unmerge' });
  check('unmerge where nothing is merged: changed false', r.ok && r.result.changed === false);

  // ---- find_replace
  r = await run('find_replace', { find: 'USA' });
  check('find USA: 4 cells (shown values; the COUNTIF formula shows 4)', r.ok && r.result.found === 4 && JSON.stringify(r.result.cells[0]) === '["A2","USA"]', JSON.stringify(r.result));
  r = await run('find_replace', { find: 'USA', inFormulas: true });
  check('find USA in formulas too: 5', r.ok && r.result.found === 5, JSON.stringify(r.result.found));
  r = await run('find_replace', { find: 'M?x*', wholeCell: true });
  check('wildcards: M?x* whole cell -> 3 Mexico', r.ok && r.result.found === 3, JSON.stringify(r.result));
  r = await run('find_replace', { find: 'usa', allSheets: true, matchCase: true });
  check('allSheets + matchCase: only Other!A2', r.ok && r.result.found === 1 && r.result.cells[0][0] === 'Other!A2' && JSON.stringify(r.result.bySheet) === '{"Other":1}', JSON.stringify(r.result));
  r = await run('find_replace', { find: 'USA', allSheets: true });
  check('allSheets: counts per sheet, at most 10 example cells', r.ok && r.result.found === 6 && JSON.stringify(r.result.bySheet) === '{"Data":4,"Other":2}' && r.result.cells.length === 6, JSON.stringify(r.result));
  r = await run('find_replace', { find: 'Canada', range: 'A2:A5' });
  check('limited to a range', r.ok && r.result.found === 1, JSON.stringify(r.result));
  r = await run('find_replace', { find: 'USA', replace: 'United States' });
  await settle();
  s = await state();
  check('replace USA: 4 cells, the formula text is left alone', r.ok && r.result.replaced === 4 && !r.result.skippedFormulas && col(s, 0).filter(x => x === 'United States').length === 4 && s.v[2][6] === '=COUNTIF(A2:A11,"USA")=0', JSON.stringify([r.result, s.v[2][6]]));
  await undo();
  s = await state();
  check('... ONE undo restores all 4', col(s, 0).filter(x => x === 'USA').length === 4 && s.v[2][6] === '=COUNTIF(A2:A11,"USA")=4', JSON.stringify(s.v[2][6]));
  r = await run('find_replace', { find: 'USA', replace: 'US', allSheets: true, inFormulas: true, wholeCell: false });
  await settle();
  s = await state();
  const o1 = await state(1);
  check('replace in all sheets and formulas', r.ok && r.result.replaced === 7 && r.result.bySheet.Data === 5 && r.result.bySheet.Other === 2 && s.v[2][6] === '=COUNTIF(A2:A11,"US")=4' && o1.v[0][0] === 'US' && o1.v[1][0] === 'US', JSON.stringify([r.result, s.v[2][6], o1.v[1][0]]));
  check('... and the active sheet is still Data', s.active === 'Data');
  await undo();
  s = await state();
  const o2 = await state(1);
  check('... ONE undo restores both sheets', s.v[1][0] === 'USA' && s.v[2][6] === '=COUNTIF(A2:A11,"USA")=4' && o2.v[0][0] === 'USA' && o2.v[1][0] === 'usa', JSON.stringify([s.v[2][6], o2.v[0][0], o2.v[1][0]]));

  // ---- sort_range
  r = await run('sort_range', { range: 'A1:D11', hasHeader: true, keys: [{ column: 'D', order: 'desc' }] });
  await settle();
  s = await state();
  check('sort by revenue desc, keep the header', r.ok && r.result.sorted === 'A2:D11' && s.v[0][0] === 'Country' && JSON.stringify(col(s, 3).slice(1)) === '[905,810,700,640,520,400,310,250,150,90]' && s.v[1][1] === 'Jon', JSON.stringify(col(s, 3)));
  check('... the SUM is unchanged', s.v[1][6] === '=SUM(D2:D11)=4775', s.v[1][6]);
  await undo();
  s = await state();
  check('... ONE undo restores the order', JSON.stringify(col(s, 3).slice(1)) === '[400,250,700,90,310,520,640,150,810,905]', JSON.stringify(col(s, 3)));
  r = await run('sort_range', { range: 'A1:D11', hasHeader: true, keys: [{ column: 'A', order: 'asc' }, { column: 'D', order: 'desc' }] });
  await settle();
  s = await state();
  check('two keys (country asc, then revenue desc)', r.ok && JSON.stringify(col(s, 0).slice(1)) === '["Canada","Canada","Canada","Mexico","Mexico","Mexico","USA","USA","USA","USA"]' && JSON.stringify(col(s, 3).slice(1, 4)) === '[810,520,250]' && JSON.stringify(col(s, 3).slice(7)) === '[700,400,310,150]' && s.v[12][0] === 'x', JSON.stringify([r.result, col(s, 3)]));
  await undo();
  r = await run('sort_range', { sheet: 'Other', range: 'A:B', hasHeader: false, keys: [{ column: 'B', order: 'asc' }] });
  await settle();
  const o3 = await state(1);
  check('sort another sheet by whole columns (stops at the used rows); Data stays active', r.ok && r.result.sorted === 'A1:B3' && JSON.stringify(o3.v.slice(0, 3).map(x => x[1])) === '[1,2,3]' && (await state()).active === 'Data', JSON.stringify(o3.v.slice(0, 3)));
  await undo();
  check('... undone', JSON.stringify((await state(1)).v.slice(0, 3).map(x => x[1])) === '[3,1,2]');
  // undoing a change on another sheet shows that sheet; go back to Data
  await page.evaluate(() => luckysheet.setSheetActive(0));
  await settle();

  // ---- filter_range
  r = await run('filter_range', { range: 'A1:D1', action: 'on' });
  await settle();
  s = await state();
  check('filter on from the header row: extends to row 14 (the last used row)', r.ok && r.result.range === 'A1:D14' && s.filter && s.filter.row[1] === 13 && s.filterDom, JSON.stringify([r, s.filter]));
  r = await run('filter_range', { range: 'A1:D11', action: 'on' });
  await settle();
  s = await state();
  check('filter on again with another range: replaced', r.ok && r.result.range === 'A1:D11' && r.result.replaced === 'A1:D14' && s.filter.row[1] === 10, JSON.stringify(r));
  await undo();
  s = await state();
  check('... undo: back to the first filter', s.filter && s.filter.row[1] === 13 && s.filterDom, JSON.stringify(s.filter));
  await undo();
  s = await state();
  check('... undo again: no filter (engine fix: the sheet forgets it too)', !s.filter && !s.filterDom, JSON.stringify(s.filter));
  await page.evaluate(() => { luckysheet.setSheetActive(1); });
  await settle();
  await page.evaluate(() => { luckysheet.setSheetActive(0); });
  await settle();
  check('... and it does not come back on a sheet switch', !(await state()).filterDom);
  await redo();
  s = await state();
  check('redo: the filter is back', s.filter && s.filterDom, JSON.stringify(s.filter));
  // a hidden row of the user's own and one hidden by the filter: off shows only the filter's
  await run('hide_show_rows_columns', { type: 'rows', range: '5', action: 'hide' });
  await page.evaluate(() => { const f = luckysheet.getluckysheetfile()[0]; f.filter = { 0: { rowhidden: { 7: 0 }, optionstate: true, str: 0, edr: 13, cindex: 0, stc: 0, edc: 3 } }; f.config.rowhidden[7] = 0; luckysheet.getConfig().rowhidden[7] = 0; });
  r = await run('filter_range', { action: 'off' });
  await settle();
  s = await state();
  check('filter off: row 8 (the filter\'s) shown, row 5 (the user\'s) stays hidden', r.ok && r.result.removed === 'A1:D14' && !s.filter && !s.filterDom && s.config.rowhidden[4] === 0 && s.config.rowhidden[7] == null, JSON.stringify([r, s.config.rowhidden]));
  r = await run('filter_range', { action: 'off' });
  check('off again: changed false', r.ok && r.result.changed === false);
  r = await run('filter_range', { range: 'G1:J3', action: 'on' });
  s = await state();
  check('a filter may cross a merged cell (H1:I1)', r.ok && r.result.range === 'G1:J3' && s.filter, JSON.stringify(r));
  await undo();
  await undo();
  s = await state();
  check('undo of off: the filter is back', s.filter && s.filterDom, JSON.stringify(s.filter));
  await undo(); await undo(); await undo();
  s = await state();
  check('... undo back to no filter, nothing hidden', !s.filter && !s.filterDom && !s.config.rowhidden?.[4], JSON.stringify([s.filter, s.config.rowhidden]));

  // ---- errors
  const errs = [
    ['clear without what', 'clear_range', { range: 'A1' }, /Missing "what"/],
    ['clear part of a merge', 'clear_range', { range: 'H1', what: 'all' }, /H1:I1 is merged and only partly inside H1/],
    ['merge one cell', 'merge_cells', { range: 'A1', action: 'merge' }, /is one cell/],
    ['merge whole columns', 'merge_cells', { range: 'A:B', action: 'merge' }, /not whole rows or columns/],
    ['merge_rows of one column', 'merge_cells', { range: 'A1:A3', action: 'merge_rows' }, /has one column/],
    ['merge part of a merge', 'merge_cells', { range: 'I1:J1', action: 'merge' }, /H1:I1 is merged and only partly inside/],
    ['merge across a merge edge', 'merge_cells', { range: 'G1:H2', action: 'merge' }, /H1:I1 is merged and only partly inside/],
    ['find empty', 'find_replace', { find: '' }, /find is empty/],
    ['allSheets with sheet', 'find_replace', { find: 'x', allSheets: true, sheet: 'Data' }, /not both/],
    ['sort key outside', 'sort_range', { range: 'A1:D11', hasHeader: true, keys: [{ column: 'G', order: 'asc' }] }, /Column G is outside A1:D11/],
    ['sort key not a column', 'sort_range', { range: 'A1:D11', hasHeader: true, keys: [{ column: '3', order: 'asc' }] }, /must be one column letter/],
    ['sort without keys', 'sort_range', { range: 'A1:D11', hasHeader: true, keys: [] }, /keys is empty/],
    ['sort bad order', 'sort_range', { range: 'A1:D11', hasHeader: true, keys: [{ column: 'A', order: 'up' }] }, /order must be one of/],
    ['sort a merged range', 'sort_range', { range: 'G1:J3', hasHeader: false, keys: [{ column: 'G', order: 'asc' }] }, /merged/],
    ['sort a header only', 'sort_range', { range: 'A1:D1', hasHeader: true, keys: [{ column: 'A', order: 'asc' }] }, /nothing to sort/],
    ['filter on without range', 'filter_range', { action: 'on' }, /needs range/],
    ['unknown sheet', 'sort_range', { sheet: 'Nope', range: 'A1:B2', hasHeader: false, keys: [{ column: 'A', order: 'asc' }] }, /Sheet "Nope" not found/],
  ];
  for (const [label, name, args, re] of errs) {
    r = await run(name, args);
    check('error: ' + label, r.ok === false && re.test(r.error), r.error);
  }
  s = await state();
  check('errors changed nothing', s.v[1][0] === 'USA' && s.v[1][3] === 400 && s.config.merge['0_7']?.cs === 2 && !s.filter);

  // ---- protection
  await page.evaluate(() => { const f = luckysheet.getluckysheetfile()[1]; f.config = f.config || {}; f.config.authority = { sheet: 1, sort: 0, filter: 0 }; });
  const p1 = await run('sort_range', { sheet: 'Other', range: 'A1:B3', hasHeader: false, keys: [{ column: 'B', order: 'asc' }] });
  const p2 = await run('filter_range', { sheet: 'Other', range: 'A1:B3', action: 'on' });
  const p3 = await run('find_replace', { sheet: 'Other', find: 'UK', replace: 'GB' });
  check('protected sheet: sort and filter refused, locked cells not replaced', !p1.ok && /sorting is not allowed/.test(p1.error) && !p2.ok && /filtering is not allowed/.test(p2.error) && p3.ok && p3.result.replaced === 0 && p3.result.unchanged === 1, [p1.error, p2.error, JSON.stringify(p3)].join(' | '));
  await page.evaluate(() => { delete luckysheet.getluckysheetfile()[1].config.authority; });

  // ---- the panel: confirm cards, and one undo for a mixed turn
  await page.evaluate(() => luckysheet.openAiPanel());
  const send = async text => {
    await page.focus('#luckysheet-ai-panel textarea');
    await page.evaluate(t => { const ta = document.querySelector('#luckysheet-ai-panel textarea'); ta.value = t; ta.dispatchEvent(new Event('input')); }, text);
    await page.keyboard.press('Enter');
  };
  const idle = () => page.waitForFunction(() => !document.getElementById('luckysheet-ai-panel').classList.contains('lsai-busy'), { timeout: 20000 });
  const card = () => page.waitForFunction(() => { const c = [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm')].pop(); return c && !c.querySelector('button').disabled; }, { timeout: 10000 });
  const cards = () => page.evaluate(() => document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm').length);
  const lastMsg = () => page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-msg')].pop().textContent);
  const cardTitle = () => page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm-title')].pop().textContent);
  const click = which => page.evaluate(w => [...document.querySelectorAll(`#luckysheet-ai-panel .lsai-confirm [data-c="${w}"]`)].pop().click(), which);

  await send('/run clear_range {"sheet":"Big","range":"A1:T30","what":"values"}');
  await card();
  check('clearing 600 values asks first', /^Clear 600 cells in A1:T30 on Big\?$/.test(await cardTitle()), await cardTitle());
  await click(0);
  await idle();
  check('Cancel: nothing cleared, the model is told', (await state(2)).v[0][0] === 1 && /cancelled/.test(await lastMsg()), await lastMsg());
  await send('/run clear_range {"sheet":"Big","range":"A1:T30","what":"values"}');
  await card();
  await click(1);
  await idle();
  check('Apply: cleared', (await state(2)).v[0][0] == null);
  await undo();
  check('... undone', (await state(2)).v[0][0] === 1);
  const c0 = await cards();
  await send('/run clear_range {"sheet":"Big","range":"A1:T2","what":"values"}');
  await idle();
  check('clearing 40 values does not ask', (await cards()) === c0 && (await state(2)).v[0][0] == null);
  await undo();
  await page.evaluate(() => luckysheet.setSheetActive(0));
  await settle();
  await send('/run merge_cells {"range":"A13:C13","action":"merge"}');
  await card();
  const mt = await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm')].pop().textContent);
  check('a merge that deletes a value asks first', /Merge A13:C13\?/.test(mt) && /1 other value will be deleted/.test(mt), mt);
  await click(0);
  await idle();
  check('... Cancel: not merged', !(await state()).config.merge['12_0']);
  const c1 = await cards();
  await send('/run merge_cells {"range":"G1:H3","action":"merge"}');
  await idle();
  check('a merge that is going to fail does not ask first', (await cards()) === c1 && /partly inside/.test(await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-tool')].pop().textContent)));

  const before = await state();
  await send('/run [["sort_range",{"range":"A1:D11","hasHeader":true,"keys":[{"column":"D","order":"desc"}]}],["find_replace",{"find":"USA","replace":"US"}],["merge_cells",{"range":"E1:F1","action":"merge"}],["filter_range",{"range":"A1:D11","action":"on"}],["clear_range",{"range":"B1:C1","what":"formats"}],["find_replace",{"find":"Mexico"}]]');
  await idle();
  s = await state();
  const tools = await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-tool')].slice(-6).map(e => e.textContent));
  check('a mixed turn of 6 tools ran', s.v[1][3] === 905 && col(s, 0).includes('US') && s.config.merge['0_4'] && s.filter, JSON.stringify(tools));
  check('panel lines', JSON.stringify(tools) === JSON.stringify(['✓Sorted A2:D11 by D desc', '✓Replaced "USA" → "US" in 4 cells', '✓Merged E1:F1', '✓Turned on the filter for A1:D11', '✓Cleared formats in B1:C1', '✓Found 3 cells with "Mexico"']), JSON.stringify(tools));
  await undo();
  s = await state();
  check('ONE undo reverts the whole mixed turn', JSON.stringify(s.v) === JSON.stringify(before.v) && !s.config.merge['0_4'] && !s.filter && !s.filterDom, JSON.stringify([col(s, 3), s.filter]));
  await redo();
  s = await state();
  check('ONE redo re-applies it', s.v[1][3] === 905 && s.v[1][0] === 'Mexico' && s.config.merge['0_4'] && s.filter && s.filterDom, JSON.stringify([col(s, 0), s.filter]));

  check('no page errors', pageErrors.length === 0, pageErrors.join(' | '));
} catch (e) {
  failures++;
  console.log('FAIL exception', e && e.stack || e);
} finally {
  await browser.close();
}
console.log(`\n${n - failures}/${n} passed`);
process.exit(failures ? 1 : 0);
