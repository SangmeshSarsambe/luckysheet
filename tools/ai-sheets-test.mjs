// AI tools, group "sheets" (session 8, src/engine/ai-tools-sheets.js) in headless Edge: add,
// rename, delete, copy, move, activate, colour and hide/show sheets through luckysheet.aiRunTool;
// argument errors; undo/redo of each; hiddenSheets in the context; the delete confirm card; and
// one undo for a turn that makes a sheet and then writes to it.
//   node tools/serve.mjs                 (in another terminal)
//   node tools/ai-sheets-test.mjs
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const cellOf = v => v == null ? null : typeof v === 'number' ? { v, m: String(v), ct: { fa: 'General', t: 'n' } }
  : typeof v === 'string' && v[0] === '=' ? { f: v, v: null } : { v, m: v, ct: { fa: 'General', t: 'g' } };
const sheetOf = (name, index, order, rows, extra = {}) => {
  const celldata = [], calcChain = [];
  rows.forEach((row, r) => row.forEach((v, c) => { const cell = cellOf(v); if (cell) { celldata.push({ r, c, v: cell }); cell.f && calcChain.push({ r, c, index }); } }));
  return { name, index, order, status: order === 0 ? 1 : 0, row: 30, column: 10, celldata, calcChain, config: {}, ...extra };
};
// Data (active), Calc (3 formulas on Data), Other, Secret (hidden)
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/ai-sheets-fixture.json', JSON.stringify([
  sheetOf('Data', 0, 0, [['Item', 'Qty'], ['A', 10], ['B', 20], ['C', 30]]),
  sheetOf('Calc', 'calc', 1, [['Total', '=SUM(Data!B2:B4)'], ['First', '=Data!A2'], ['Quoted', "='Data'!B3"]]),
  sheetOf('Other', 'other', 2, [['x']]),
  sheetOf('Secret', 'secret', 3, [['s']], { hide: 1 })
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
  await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=new&data=../data/ai-sheets-fixture.json', { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
  await page.evaluate(async () => {
    const data = await (await fetch('../data/ai-sheets-fixture.json')).json();
    luckysheet.create({ container: 'luckysheet', lang: 'en', showinfobar: false, data, ai: { enabled: true, mock: true } });
    await new Promise(r => setTimeout(r, 1500));
  });

  const run = (name, args) => page.evaluate((n, a) => luckysheet.aiRunTool(n, a), name, args);
  const settle = () => wait(250);
  const undo = async () => { await page.evaluate(() => luckysheet.undo()); await settle(); };
  const redo = async () => { await page.evaluate(() => luckysheet.redo()); await settle(); };
  // visible tab order (also the DOM tabs), hidden sheets, active sheet, colours, indexes
  const state = () => page.evaluate(() => {
    const files = luckysheet.getluckysheetfile();
    const tabs = [...document.querySelectorAll('#luckysheet-sheet-container-c .luckysheet-sheets-item')].filter(e => e.style.display !== 'none').map(e => e.querySelector('.luckysheet-sheets-item-name').textContent);
    return {
      tabs: files.filter(f => f.hide != 1).map(f => f.name),
      domTabs: tabs,
      hidden: files.filter(f => f.hide == 1).map(f => f.name),
      active: luckysheet.getSheet().name,
      color: Object.fromEntries(files.map(f => [f.name, f.color || null])),
      index: Object.fromEntries(files.map(f => [f.name, f.index]))
    };
  });
  const formulas = async sheet => { const r = await run('read_range', { sheet, range: 'B1:B3', include: ['formulas'] }); return r.ok ? r.result.formulas.map(x => x[0]) : r.error; };
  const value = async (sheet, range) => { const r = await run('read_range', { sheet, range }); return r.ok ? (r.result.rows[0] || [])[0] : r.error; };
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  let s = await state();
  check('fixture: 3 visible tabs, Secret hidden, Data active', same(s.tabs, ['Data', 'Calc', 'Other']) && same(s.hidden, ['Secret']) && s.active === 'Data', JSON.stringify(s));
  let r = await run('get_sheet_overview', {});
  check('context lists hiddenSheets, not in sheets', r.ok && same(r.result.hiddenSheets, ['Secret']) && !r.result.sheets.some(x => x.name === 'Secret'), JSON.stringify(r.result && r.result.hiddenSheets));

  // ---- add_sheet
  r = await run('add_sheet', { name: 'Summary' });
  await settle();
  s = await state();
  check('add_sheet: last tab, active', r.ok && r.result.sheet === 'Summary' && r.result.position === 4 && r.result.active === 'Summary' && same(s.tabs, ['Data', 'Calc', 'Other', 'Summary']) && same(s.domTabs, s.tabs) && s.active === 'Summary', JSON.stringify([r, s.tabs]));
  const summaryIndex = s.index.Summary;
  await undo();
  s = await state();
  check('... undo removes it and goes back to Data', !('Summary' in s.index) && s.active === 'Data' && same(s.domTabs, ['Data', 'Calc', 'Other']), JSON.stringify(s));
  await redo();
  s = await state();
  check('... redo re-creates it with the same index', s.index.Summary === summaryIndex && same(s.tabs, ['Data', 'Calc', 'Other', 'Summary']), JSON.stringify(s));
  await undo();
  r = await run('add_sheet', { name: 'Front', position: 1 });
  await settle();
  s = await state();
  check('add_sheet position 1: first tab', r.ok && r.result.position === 1 && same(s.tabs, ['Front', 'Data', 'Calc', 'Other']) && same(s.domTabs, s.tabs), JSON.stringify(s.tabs));
  await undo();
  r = await run('add_sheet', { name: 'Mid', position: 2 });
  await settle();
  s = await state();
  check('add_sheet position 2 (counts visible tabs)', r.ok && same(s.tabs, ['Data', 'Mid', 'Calc', 'Other']), JSON.stringify(s.tabs));
  await undo();
  s = await state();
  check('... undone', same(s.tabs, ['Data', 'Calc', 'Other']) && s.active === 'Data', JSON.stringify(s));

  const errs = [
    ['add_sheet', { name: 'data' }, /already a sheet named "Data"/],
    ['add_sheet', { name: 'secret' }, /"Secret" \(hidden\)/],
    ['add_sheet', { name: 'a/b' }, /cannot contain/],
    ['add_sheet', { name: 'x'.repeat(32) }, /at most 31/],
    ['add_sheet', { name: '   ' }, /empty/],
    ['add_sheet', { name: "'Q'" }, /apostrophe/],
    ['rename_sheet', { sheet: 'Nope', newName: 'X' }, /Sheet "Nope" not found\. Sheets: Data, Calc, Other, Secret/],
    ['rename_sheet', { sheet: 'Calc', newName: 'Other' }, /already a sheet named "Other"/],
    ['delete_sheet', { sheet: 'Nope' }, /not found/],
    ['move_sheet', { sheet: 'Secret', position: 1 }, /hidden; show it/],
    ['activate_sheet', { sheet: 'Secret' }, /hidden; show it with hide_show_sheet/],
    ['set_sheet_color', { sheet: 'Calc', color: 'red' }, /like "#ff0000"/],
    ['copy_sheet', { sheet: 'Data', newName: 'Calc' }, /already a sheet named "Calc"/],
    ['add_sheet', { name: 'S', extra: 1 }, /Unknown argument "extra"/]
  ];
  for (const [tool, args, re] of errs) {
    r = await run(tool, args);
    check(`error: ${tool} ${JSON.stringify(args).slice(0, 40)}`, !r.ok && re.test(r.error), r.error || JSON.stringify(r));
  }
  s = await state();
  check('errors changed nothing', same(s.tabs, ['Data', 'Calc', 'Other']) && same(s.hidden, ['Secret']) && s.active === 'Data', JSON.stringify(s));

  // ---- rename_sheet (formulas follow)
  r = await run('rename_sheet', { sheet: 'Data', newName: 'Sales' });
  await settle();
  s = await state();
  let f = await formulas('Calc');
  check('rename Data -> Sales: tab and formulas follow', r.ok && r.result.oldName === 'Data' && same(s.tabs, ['Sales', 'Calc', 'Other']) && same(s.domTabs, s.tabs) && /'?Sales'?!B2:B4/.test(f[0]) && /'?Sales'?!A2/.test(f[1]) && /Sales/.test(f[2]) && !f.join().includes('Data'), JSON.stringify([r, f]));
  await undo();
  s = await state();
  f = await formulas('Calc');
  check('... undo: name and formulas back', same(s.tabs, ['Data', 'Calc', 'Other']) && /'?Data'?!B2:B4/.test(f[0]) && /'?Data'?!A2/.test(f[1]) && !f.join().includes('Sales'), JSON.stringify(f));
  r = await run('rename_sheet', { sheet: 'calc', newName: 'Calc' });
  check('rename to its own name: changed false', r.ok && r.result.changed === false, JSON.stringify(r));
  r = await run('rename_sheet', { sheet: 'Calc', newName: 'CALC' });
  s = await state();
  check('rename that only changes case is allowed', r.ok && s.tabs[1] === 'CALC', JSON.stringify(r));
  await undo();

  // ---- copy_sheet (undo of the rename above switched to Calc)
  await run('activate_sheet', { sheet: 'Data' });
  r = await run('copy_sheet', { sheet: 'Data', newName: 'Data backup' });
  await settle();
  s = await state();
  check('copy Data as "Data backup": after Data, active, values copied', r.ok && r.result.sheet === 'Data backup' && r.result.position === 2 && same(s.tabs, ['Data', 'Data backup', 'Calc', 'Other']) && same(s.domTabs, s.tabs) && s.active === 'Data backup' && await value('Data backup', 'B4') === 30, JSON.stringify([r, s.tabs]));
  const copyIndex = s.index['Data backup'];
  await undo();
  s = await state();
  check('... undo removes the copy, Data active again', same(s.tabs, ['Data', 'Calc', 'Other']) && s.active === 'Data', JSON.stringify(s));
  await redo();
  s = await state();
  check('... redo: same index and name', s.index['Data backup'] === copyIndex && same(s.tabs, ['Data', 'Data backup', 'Calc', 'Other']) && await value('Data backup', 'A2') === 'A', JSON.stringify(s));
  await undo();
  r = await run('copy_sheet', { sheet: 'Other' });
  await settle();
  s = await state();
  const defaultName = r.ok ? r.result.sheet : '';
  check('copy without a name: the engine\'s copy name, right after Other', r.ok && /^Other\(/.test(defaultName) && same(s.tabs, ['Data', 'Calc', 'Other', defaultName]), JSON.stringify([r, s.tabs]));
  await undo();
  r = await run('copy_sheet', { sheet: 'Calc', newName: 'Calc 2', position: 1 });
  await settle();
  s = await state();
  check('copy with position 1', r.ok && r.result.position === 1 && same(s.tabs, ['Calc 2', 'Data', 'Calc', 'Other']) && same(s.domTabs, s.tabs), JSON.stringify(s.tabs));
  await undo();
  s = await state();
  check('... undone', same(s.tabs, ['Data', 'Calc', 'Other']) && same(s.domTabs, s.tabs), JSON.stringify(s));

  // ---- move_sheet
  r = await run('move_sheet', { sheet: 'Other', position: 1 });
  s = await state();
  check('move Other to tab 1', r.ok && r.result.position === 1 && same(s.tabs, ['Other', 'Data', 'Calc']) && same(s.domTabs, s.tabs), JSON.stringify(s.tabs));
  await undo();
  s = await state();
  check('... undo', same(s.tabs, ['Data', 'Calc', 'Other']) && same(s.domTabs, s.tabs), JSON.stringify(s.tabs));
  await redo();
  s = await state();
  check('... redo', same(s.tabs, ['Other', 'Data', 'Calc']) && same(s.domTabs, s.tabs), JSON.stringify(s.tabs));
  await undo();
  r = await run('move_sheet', { sheet: 'Data', position: 99 });
  s = await state();
  check('move past the end = last', r.ok && r.result.position === 3 && same(s.tabs, ['Calc', 'Other', 'Data']), JSON.stringify(s.tabs));
  await undo();
  r = await run('move_sheet', { sheet: 'Calc', position: 2 });
  check('move to where it is: changed false', r.ok && r.result.changed === false, JSON.stringify(r));

  // ---- activate_sheet
  r = await run('activate_sheet', { sheet: 'Other' });
  s = await state();
  check('activate Other', r.ok && s.active === 'Other', JSON.stringify(r));
  r = await run('activate_sheet', { sheet: 'Other' });
  check('activate the active sheet: changed false', r.ok && r.result.changed === false);
  await run('activate_sheet', { sheet: 'Data' });

  // ---- set_sheet_color
  r = await run('set_sheet_color', { sheet: 'Calc', color: '#ff0000' });
  s = await state();
  let bar = await page.evaluate(i => { const e = document.querySelector('#luckysheet-sheets-item' + i + ' .luckysheet-sheets-item-color'); return e ? e.style.backgroundColor : null; }, s.index.Calc);
  check('colour Calc red (tab bar too)', r.ok && s.color.Calc === '#ff0000' && bar === 'rgb(255, 0, 0)', JSON.stringify([r, bar]));
  r = await run('set_sheet_color', { sheet: 'Calc', color: null });
  s = await state();
  bar = await page.evaluate(i => !!document.querySelector('#luckysheet-sheets-item' + i + ' .luckysheet-sheets-item-color'), s.index.Calc);
  check('remove the colour (null)', r.ok && s.color.Calc === null && !bar, JSON.stringify(r));
  await undo();
  s = await state();
  check('... undo: red again', s.color.Calc === '#ff0000');
  await undo();
  s = await state();
  check('... undo: no colour', s.color.Calc === null);
  r = await run('set_sheet_color', { sheet: 'Calc', color: null });
  check('remove a colour that is not there: changed false', r.ok && r.result.changed === false);

  // ---- hide_show_sheet (undo of the colour switched to Calc)
  await run('activate_sheet', { sheet: 'Data' });
  r = await run('hide_show_sheet', { sheet: 'Other', action: 'hide' });
  await settle();
  s = await state();
  check('hide Other: hidden, Data stays active', r.ok && same(s.tabs, ['Data', 'Calc']) && same(s.domTabs, s.tabs) && s.active === 'Data', JSON.stringify(s));
  r = await run('get_sheet_overview', {});
  check('... context lists it', same(r.result.hiddenSheets, ['Other', 'Secret']), JSON.stringify(r.result.hiddenSheets));
  await undo();
  s = await state();
  check('... undo shows it', same(s.tabs, ['Data', 'Calc', 'Other']) && same(s.domTabs, s.tabs), JSON.stringify(s));
  await run('activate_sheet', { sheet: 'Data' });
  r = await run('hide_show_sheet', { sheet: 'Secret', action: 'show' });
  await settle();
  s = await state();
  check('show Secret: visible and active', r.ok && same(s.tabs, ['Data', 'Calc', 'Other', 'Secret']) && same(s.domTabs, s.tabs) && s.active === 'Secret', JSON.stringify(s));
  await undo();
  s = await state();
  check('... undo hides it again', same(s.hidden, ['Secret']) && same(s.domTabs, ['Data', 'Calc', 'Other']) && s.active !== 'Secret', JSON.stringify(s));
  r = await run('hide_show_sheet', { sheet: 'Secret', action: 'hide' });
  check('hide a hidden sheet: changed false', r.ok && r.result.changed === false && r.result.alreadyHidden === true);
  await run('activate_sheet', { sheet: 'Data' });

  // ---- delete_sheet (console call: no confirm card)
  r = await run('delete_sheet', { sheet: 'Other' });
  await settle();
  s = await state();
  check('delete Other: gone, Data stays active, no broken formulas', r.ok && r.result.deleted === 'Other' && !r.result.brokenFormulas && same(s.tabs, ['Data', 'Calc']) && same(s.domTabs, s.tabs) && s.active === 'Data', JSON.stringify([r, s]));
  await undo();
  s = await state();
  check('... undo puts it back in place with its cell', same(s.tabs, ['Data', 'Calc', 'Other']) && same(s.domTabs, s.tabs) && await value('Other', 'A1') === 'x', JSON.stringify(s));
  await run('activate_sheet', { sheet: 'Calc' });
  r = await run('delete_sheet', { sheet: 'Data' });
  await settle();
  s = await state();
  check('delete Data: brokenFormulas 3 (Calc uses it)', r.ok && r.result.brokenFormulas === 3 && same(s.tabs, ['Calc', 'Other']) && s.active === 'Calc', JSON.stringify(r));
  await undo();
  s = await state();
  check('... undo', same(s.tabs, ['Data', 'Calc', 'Other']) && await value('Data', 'B4') === 30, JSON.stringify(s));
  await run('activate_sheet', { sheet: 'Data' });
  // the last visible sheet cannot go
  await run('hide_show_sheet', { sheet: 'Calc', action: 'hide' });
  await run('hide_show_sheet', { sheet: 'Other', action: 'hide' });
  const last1 = await run('delete_sheet', { sheet: 'Data' });
  const last2 = await run('hide_show_sheet', { sheet: 'Data', action: 'hide' });
  check('the only visible sheet cannot be deleted or hidden', !last1.ok && /only visible sheet/.test(last1.error) && !last2.ok && /only visible sheet/.test(last2.error), [last1.error, last2.error].join(' | '));
  await undo(); await undo();
  s = await state();
  check('... (shown again by undo)', same(s.tabs, ['Data', 'Calc', 'Other']), JSON.stringify(s));
  await run('activate_sheet', { sheet: 'Data' });

  // ---- the panel: confirm card, one undo per turn, sheets made in the turn
  await page.evaluate(() => luckysheet.openAiPanel());
  const send = async text => {
    await page.focus('#luckysheet-ai-panel textarea');
    await page.evaluate(t => { const ta = document.querySelector('#luckysheet-ai-panel textarea'); ta.value = t; ta.dispatchEvent(new Event('input')); }, text);
    await page.keyboard.press('Enter');
  };
  const idle = () => page.waitForFunction(() => !document.getElementById('luckysheet-ai-panel').classList.contains('lsai-busy'), { timeout: 20000 });
  const card = () => page.waitForFunction(() => { const c = [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm')].pop(); return c && !c.querySelector('button').disabled; }, { timeout: 10000 });
  const lines = k => page.evaluate(k => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-tool')].slice(-k).map(e => e.textContent), k);

  await send('/run delete_sheet {"sheet":"Data"}');
  await card();
  const cardText = await page.evaluate(() => { const c = [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm')].pop(); return [c.querySelector('.lsai-confirm-title').textContent, c.textContent]; });
  check('delete_sheet shows a confirm card naming the broken formulas', cardText[0] === 'Delete sheet Data?' && /3 formulas on other sheets use it/.test(cardText[1]), JSON.stringify(cardText));
  await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm [data-c="0"]')].pop().click());
  await idle();
  s = await state();
  check('Cancel: nothing deleted', same(s.tabs, ['Data', 'Calc', 'Other']));

  const t0 = await state();
  await send('/run [["add_sheet",{"name":"Summary"}],["write_range",{"sheet":"Summary","range":"A1","values":[["Report"],["=SUM(Data!B2:B4)"]]}],["format_range",{"sheet":"Summary","range":"A1","bold":true}],["set_sheet_color",{"sheet":"Summary","color":"#00aa00"}],["move_sheet",{"sheet":"Summary","position":1}],["rename_sheet",{"sheet":"Other","newName":"Notes"}]]');
  await idle();
  s = await state();
  const v1 = [await value('Summary', 'A1'), await value('Summary', 'A2')];
  check('a turn that makes Summary and writes to it', same(s.tabs, ['Summary', 'Data', 'Calc', 'Notes']) && same(s.domTabs, s.tabs) && s.color.Summary === '#00aa00' && v1[0] === 'Report' && v1[1] === 60, JSON.stringify([s.tabs, v1]));
  const pl = await lines(6);
  check('panel lines', same(pl, ['✓Added sheet Summary', '✓Wrote A1:A2', '✓Made A1 bold', '✓Coloured the Summary tab #00aa00', '✓Moved Summary to tab 1', '✓Renamed Other to Notes']), JSON.stringify(pl));
  await undo();
  s = await state();
  check('ONE undo reverts the whole turn', same(s.tabs, t0.tabs) && same(s.domTabs, t0.tabs) && !('Summary' in s.index) && s.active === t0.active, JSON.stringify(s));
  await redo();
  s = await state();
  const v2 = [await value('Summary', 'A1'), await value('Summary', 'A2')];
  check('ONE redo re-applies it (Summary written, coloured, first, Notes renamed)', same(s.tabs, ['Summary', 'Data', 'Calc', 'Notes']) && s.color.Summary === '#00aa00' && v2[0] === 'Report' && v2[1] === 60, JSON.stringify([s.tabs, v2]));
  await undo();

  await run('activate_sheet', { sheet: 'Data' });
  await send('/run [["copy_sheet",{"sheet":"Data","newName":"Copy1"}],["write_range",{"sheet":"Copy1","range":"A1","values":[["Changed"]]}]]');
  await idle();
  check('copy then write in one turn', await value('Copy1', 'A1') === 'Changed' && await value('Data', 'A1') === 'Item');
  await undo();
  s = await state();
  check('... one undo', !('Copy1' in s.index) && s.active === 'Data', JSON.stringify(s));
  await redo();
  check('... one redo: the copy has the written value', await value('Copy1', 'A1') === 'Changed' && await value('Copy1', 'B2') === 10);
  await undo();

  check('no page errors', pageErrors.length === 0, pageErrors.join(' | '));
} catch (e) {
  failures++;
  console.log('FAIL exception', e && e.stack || e);
} finally {
  await browser.close();
}
console.log(`\n${n - failures}/${n} passed`);
process.exit(failures ? 1 : 0);
