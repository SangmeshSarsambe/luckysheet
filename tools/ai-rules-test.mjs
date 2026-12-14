// AI tools, group "rules" (session 7, src/engine/ai-tools-rules.js) and format_range borders in
// headless Edge: conditional formats, data validation and borders through luckysheet.aiRunTool;
// argument errors; protection; undo of each; one undo for a turn that mixes them.
//   node tools/serve.mjs                 (in another terminal)
//   node tools/ai-rules-test.mjs
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const cellOf = v => v == null ? null : typeof v === 'object' ? v : typeof v === 'number' ? { v, m: String(v), ct: { fa: 'General', t: 'n' } }
  : typeof v === 'string' && v[0] === '=' ? { f: v, v: null } : { v, m: v, ct: { fa: 'General', t: 'g' } };
const sheetOf = (name, index, order, rows, size = [40, 12], config = {}) => {
  const celldata = [], calcChain = [];
  rows.forEach((row, r) => row.forEach((v, c) => { const cell = cellOf(v); if (cell) { celldata.push({ r, c, v: cell }); cell.f && calcChain.push({ r, c, index }); } }));
  return { name, index, order, status: order === 0 ? 1 : 0, row: size[0], column: size[1], celldata, calcChain, config };
};
// Data: A1:E11 tasks (Task, Owner, Status, Due, Score); 3 rows are Late; Owner Ann x3, Bob x2;
// F2:F11 empty (checkboxes); G2:G4 a list of statuses; H2 "x" (not a checkbox value)
const data = [['Task', 'Owner', 'Status', 'Due', 'Score'],
  ['T1', 'Ann', 'Open', '2026-01-05', 40], ['T2', 'Bob', 'Late', '2026-02-10', 75], ['T3', 'Cid', 'Closed', '2026-03-01', 90],
  ['T4', 'Ann', 'Late', '2026-01-20', 15], ['T5', 'Dee', 'Open', '2026-04-11', 60], ['T6', 'Bob', 'Closed', '2026-02-02', 55],
  ['T7', 'Eve', 'Late', '2026-05-30', 120], ['T8', 'Ann', 'Open', '2026-06-15', 5], ['T9', 'Fay', 'Done?', '2026-07-01', 85], ['T10', 'Gus', 'Closed', '2026-08-08', 30]];
data[1][6] = 'Open'; data[2][6] = 'Closed'; data[3][6] = 'Late';
data[1][7] = 'x';
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/ai-rules-fixture.json', JSON.stringify([sheetOf('Data', 0, 0, data, [40, 12]), sheetOf('Other', 'other', 1, [['Red'], ['Green'], ['Blue'], [5], [50]])]));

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
  await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=new&data=../data/ai-rules-fixture.json', { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
  await page.evaluate(async () => {
    const data = await (await fetch('../data/ai-rules-fixture.json')).json();
    luckysheet.create({ container: 'luckysheet', lang: 'en', showinfobar: false, data, ai: { enabled: true, mock: true } });
    await new Promise(r => setTimeout(r, 1500));
  });

  const run = (name, args) => page.evaluate((n, a) => luckysheet.aiRunTool(n, a), name, args);
  const settle = () => wait(200);
  const undo = async () => { await page.evaluate(() => luckysheet.undo()); await settle(); };
  const redo = async () => { await page.evaluate(() => luckysheet.redo()); await settle(); };
  const state = (i = 0) => page.evaluate(i => {
    const f = luckysheet.getluckysheetfile()[i];
    const val = c => c == null ? null : c.v === undefined ? null : c.v;
    return {
      v: f.data ? f.data.slice(0, 12).map(r => r.slice(0, 9).map(val)) : null,
      cf: JSON.parse(JSON.stringify(f.luckysheet_conditionformat_save || [])),
      dv: JSON.parse(JSON.stringify(f.dataVerification || {})),
      borders: JSON.parse(JSON.stringify((f.config && f.config.borderInfo) || [])),
      active: luckysheet.getSheet().name
    };
  }, i);

  let s = await state();
  check('fixture: no rules, no validation', s.cf.length === 0 && Object.keys(s.dv).length === 0);

  // ---- conditional_format
  let r = await run('conditional_format', { range: 'E2:E11', rule: 'greater_than', value: 50 });
  await settle();
  s = await state();
  check('greater_than 50: 6 cells, default red style', r.ok && r.result.cells === 6 && r.result.rulesOnSheet === 1 && s.cf[0].conditionName === 'greaterThan' && s.cf[0].conditionValue[0] === 50 && s.cf[0].format.cellColor === '#ffc7ce' && JSON.stringify(s.cf[0].cellrange) === '[{"row":[1,10],"column":[4,4]}]', JSON.stringify([r, s.cf[0]]));
  await undo();
  check('... ONE undo removes it', (await state()).cf.length === 0);
  await redo();
  check('... redo brings it back', (await state()).cf.length === 1);
  await undo();

  r = await run('conditional_format', { range: 'A2:E11', rule: 'formula', formula: '=$C2="Late"', style: { bgColor: '#ff0000', fontColor: '#ffffff' } });
  await settle();
  s = await state();
  check('formula =$C2="Late" on A2:E11: 3 whole rows (15 cells)', r.ok && r.result.cells === 15 && !r.result.warning && s.cf[0].conditionValue[0] === '=$C2="Late"' && s.cf[0].format.textColor === '#ffffff', JSON.stringify(r));
  const cases = [
    [{ range: 'C2:C11', rule: 'equal', value: 'Late' }, 3],
    [{ range: 'C2:C11', rule: 'text_contains', value: 'los' }, 3],
    [{ range: 'E2:E11', rule: 'between', value: 80, value2: 50 }, 3],
    [{ range: 'E2:E11', rule: 'less_than', value: '20' }, 2],
    [{ range: 'B2:B11', rule: 'duplicate' }, 5],
    [{ range: 'E2:E11', rule: 'top_n', value: 3 }, 3],
    [{ range: 'E2:E11', rule: 'bottom_n', value: 2 }, 2],
    [{ range: 'E2:E11', rule: 'color_scale' }, 10],
    [{ range: 'E2:E11', rule: 'data_bar', colors: ['#00aa00'] }, 10],
  ];
  for (const [args, want] of cases) {
    r = await run('conditional_format', args);
    check(`${args.rule} ${JSON.stringify(args.value ?? '')}: ${want} cells`, r.ok && r.result.cells === want, JSON.stringify(r));
  }
  s = await state();
  check('10 rules stored; the between bounds are sorted; colour scale in the engine\'s order', s.cf.length === 10 && JSON.stringify(s.cf[3].conditionValue) === '[50,80]' && s.cf[8].type === 'colorGradation' && s.cf[8].format[0] === 'rgb(99, 190, 123)' && JSON.stringify(s.cf[9].format) === '["#00aa00","#ffffff"]', JSON.stringify([s.cf[3], s.cf[8].format]));
  r = await run('conditional_format', { range: 'E2:E11', rule: 'color_scale', colors: ['#ffffff', '#0000ff'] });
  s = await state();
  check('custom colour scale: low white, high blue', r.ok && JSON.stringify(s.cf[10].format) === '["rgb(0, 0, 255)","rgb(255, 255, 255)"]', JSON.stringify(s.cf[10]));
  r = await run('conditional_format', { range: 'E2:E11', rule: 'formula', formula: 'NOPE(E2)>1' });
  check('a formula that errors: added, with a warning', r.ok && /gives #NAME\?/.test(r.result.warning || '') && r.result.cells === 0, JSON.stringify(r));
  r = await run('conditional_format', { sheet: 'Other', range: 'A4:A5', rule: 'greater_than', value: 10 });
  await settle();
  s = await state();
  const o1 = await state(1);
  check('on another sheet: 1 cell, Data stays active', r.ok && r.result.cells === 1 && o1.cf.length === 1 && s.active === 'Data', JSON.stringify(r));

  // ---- remove_conditional_format
  r = await run('remove_conditional_format', { range: 'C5' });
  await settle();
  s = await state();
  check('remove from C5: 3 rules trimmed, none removed, their other cells kept', r.ok && r.result.removed === 0 && r.result.trimmed === 3 && s.cf.length === 15 && r.result.rules[0] === 'formula A2:E11 (kept on A2:E4,A6:E11,A5:B5,D5:E5)' && r.result.rules[1] === 'equal C2:C11 (kept on C2:C4,C6:C11)', JSON.stringify(r));
  {
    const f = s.cf.filter(x => x.conditionName === 'formula' && !/NOPE/.test(x.conditionValue[0]));
    const at = t => (f.find(x => JSON.stringify(x.cellrange) === t) || { conditionValue: [] }).conditionValue[0];
    check('... each formula piece is shifted to its own top-left cell', f.length === 4 && at('[{"row":[1,3],"column":[0,4]}]') === '=$C2="Late"' && at('[{"row":[5,10],"column":[0,4]}]') === '=$C6="Late"' && at('[{"row":[4,4],"column":[0,1]}]') === '=$C5="Late"' && at('[{"row":[4,4],"column":[3,4]}]') === '=$C5="Late"', JSON.stringify(f.map(x => [x.cellrange, x.conditionValue])));
  }
  await undo();
  check('... undone', (await state()).cf.length === 12);
  r = await run('remove_conditional_format', {});
  await settle();
  check('remove all on the sheet', r.ok && r.result.removed === 12 && (await state()).cf.length === 0 && (await state(1)).cf.length === 1, JSON.stringify(r));
  r = await run('remove_conditional_format', { range: 'A1:B2' });
  check('nothing to remove: changed false', r.ok && r.result.changed === false);
  await undo();
  check('... undo of remove-all brings all 12 back', (await state()).cf.length === 12);

  // ---- data_validation
  r = await run('data_validation', { range: 'C2:C11', type: 'list', values: ['Open', 'Closed', 'Late'], message: 'Pick a status' });
  await settle();
  s = await state();
  check('dropdown on C2:C11: 10 cells, 1 value not in the list (C10)', r.ok && r.result.cells === 10 && r.result.invalidValues === 1 && r.result.firstInvalid === 'C10' && s.dv['1_2'].type === 'dropdown' && s.dv['1_2'].value1 === 'Open,Closed,Late' && s.dv['1_2'].prohibitInput === true && s.dv['1_2'].hintShow === true && s.dv['10_2'] && !s.dv['11_2'], JSON.stringify([r, s.dv['1_2']]));
  await undo();
  check('... ONE undo removes it', Object.keys((await state()).dv).length === 0);
  await redo();
  check('... redo', Object.keys((await state()).dv).length === 10);
  r = await run('data_validation', { range: 'C2:C11', type: 'list', source: 'G2:G4', reject: false });
  s = await state();
  check('dropdown from a range on the same sheet; replaces the old one', r.ok && r.result.replaced === 10 && s.dv['1_2'].value1 === 'G2:G4' && s.dv['1_2'].prohibitInput === false && r.result.invalidValues === 1, JSON.stringify([r, s.dv['1_2']]));
  r = await run('data_validation', { range: 'C2:C3', type: 'list', source: 'Other!A1:A3' });
  s = await state();
  check('dropdown from another sheet', r.ok && s.dv['1_2'].value1 === 'Other!A1:A3' && r.result.invalidValues === 2, JSON.stringify([r, s.dv['1_2']]));
  r = await run('data_validation', { range: 'E2:E11', type: 'number', min: 0, max: 100, integer: true });
  s = await state();
  check('whole numbers 0-100: E8 (120) is invalid', r.ok && s.dv['1_4'].type === 'number_integer' && s.dv['1_4'].type2 === 'bw' && s.dv['1_4'].value1 === '0' && s.dv['1_4'].value2 === '100' && r.result.invalidValues === 1 && r.result.firstInvalid === 'E8', JSON.stringify([r, s.dv['1_4']]));
  r = await run('data_validation', { range: 'D2:D11', type: 'date', min: '2026-2-1' });
  s = await state();
  check('dates from 2026-02-01: the 2 January ones invalid', r.ok && s.dv['1_3'].type === 'date' && s.dv['1_3'].type2 === 'nbf' && s.dv['1_3'].value1 === '2026-02-01' && r.result.invalidValues === 2 && r.result.firstInvalid === 'D2', JSON.stringify([r, s.dv['1_3']]));
  r = await run('data_validation', { range: 'A2:A11', type: 'text_length', max: 2 });
  s = await state();
  check('text of at most 2 characters: T10 is invalid', r.ok && s.dv['1_0'].type2 === 'lte' && s.dv['1_0'].value1 === '2' && r.result.invalidValues === 1, JSON.stringify([r, s.dv['1_0']]));
  r = await run('data_validation', { range: 'F2:F6', type: 'checkbox' });
  await settle();
  s = await state();
  check('checkboxes on empty F2:F6: FALSE written, unchecked', r.ok && r.result.cells === 5 && r.result.checked === 0 && s.dv['1_5'].type === 'checkbox' && s.dv['1_5'].value1 === 'TRUE' && String(s.v[1][5]).toUpperCase() === 'FALSE' && String(s.v[5][5]).toUpperCase() === 'FALSE', JSON.stringify([r, s.v[1][5], s.dv['1_5']]));
  await undo();
  s = await state();
  check('... ONE undo: cells empty again, no checkboxes', s.v[1][5] == null && s.v[5][5] == null && !s.dv['1_5'], JSON.stringify([s.v[1][5], s.dv['1_5']]));
  await redo();
  s = await state();
  check('... ONE redo', String(s.v[1][5]).toUpperCase() === 'FALSE' && s.dv['1_5']?.type === 'checkbox', JSON.stringify([s.v[1][5], s.dv['1_5']]));
  await page.evaluate(() => luckysheet.setCellValue(2, 5, 'TRUE'));
  r = await run('data_validation', { range: 'F2:F6', type: 'checkbox', values: ['TRUE', 'FALSE'] });
  s = await state();
  check('checkboxes again: F3 (TRUE) comes out checked', r.ok && r.result.checked === 1 && s.dv['2_5'].checked === true && s.dv['1_5'].checked === false, JSON.stringify(r));
  r = await run('data_validation', { range: 'A2:E11', type: 'none' });
  s = await state();
  check('none removes validation from A2:E11 only (A, C, D, E: 40 cells)', r.ok && r.result.removed === 40 && !s.dv['1_2'] && s.dv['1_5'], JSON.stringify(r));
  r = await run('data_validation', { range: 'A2:E11', type: 'none' });
  check('none again: changed false', r.ok && r.result.changed === false);
  r = await run('data_validation', { sheet: 'Other', range: 'A1:A3', type: 'list', values: ['Red', 'Green'] });
  await settle();
  check('validation on another sheet; Data stays active', r.ok && (await state(1)).dv['0_0']?.type === 'dropdown' && (await state()).active === 'Data' && r.result.invalidValues === 1, JSON.stringify(r));
  const dvActive = await page.evaluate(() => Object.keys(luckysheet.getluckysheetfile()[0].dataVerification || {}).length);
  check('... and the Data sheet keeps its own', dvActive === 5, String(dvActive));

  // ---- borders (format_range)
  const b0 = (await state()).borders.length;
  r = await run('format_range', { range: 'A1:E11', border: { where: 'outer', style: 'medium', color: '#333333' } });
  await settle();
  s = await state();
  check('outer medium border', r.ok && s.borders.length === b0 + 1 && s.borders.at(-1).borderType === 'border-outside' && s.borders.at(-1).style === '8' && s.borders.at(-1).color === '#333333', JSON.stringify(s.borders.at(-1)));
  await undo();
  check('... undone', (await state()).borders.length === b0);
  r = await run('format_range', { range: 'A1:E1', bold: true, border: { where: 'bottom', style: 'double' } });
  await settle();
  s = await state();
  check('bold + double bottom border in one call', r.ok && s.borders.at(-1).borderType === 'border-bottom' && s.borders.at(-1).style === '7' && s.borders.at(-1).color === '#000000' && JSON.stringify(r.result.changed) === '["bold","border"]', JSON.stringify(r));
  await undo();
  s = await state();
  check('... ONE undo reverts both', s.borders.length === b0 && !(await page.evaluate(() => luckysheet.getluckysheetfile()[0].data[0][0].bl)), JSON.stringify(s.borders));
  r = await run('format_range', { range: 'A1:B2', border: { where: 'none' } });
  s = await state();
  check('border none adds a border-none entry', r.ok && s.borders.at(-1).borderType === 'border-none');
  await undo();

  // ---- errors
  const errs = [
    ['greater_than with text', 'conditional_format', { range: 'E2:E11', rule: 'greater_than', value: 'big' }, /needs value as a number/],
    ['between without value2', 'conditional_format', { range: 'E2:E11', rule: 'between', value: 1 }, /needs value2 as a number/],
    ['equal without value', 'conditional_format', { range: 'E2:E11', rule: 'equal' }, /equal needs value/],
    ['top_n of 0', 'conditional_format', { range: 'E2:E11', rule: 'top_n', value: 0 }, /whole number from 1 to 1000/],
    ['formula empty', 'conditional_format', { range: 'E2:E11', rule: 'formula' }, /formula needs formula/],
    ['colors on a highlight rule', 'conditional_format', { range: 'E2:E11', rule: 'equal', value: 1, colors: ['#ff0000'] }, /colors is only for/],
    ['bad style colour', 'conditional_format', { range: 'E2:E11', rule: 'duplicate', style: { bgColor: 'red' } }, /style.bgColor must be a colour/],
    ['empty style', 'conditional_format', { range: 'E2:E11', rule: 'duplicate', style: {} }, /style is empty/],
    ['color_scale of 1 colour', 'conditional_format', { range: 'E2:E11', rule: 'color_scale', colors: ['#ff0000'] }, /2 or 3 colours/],
    ['too many cells', 'conditional_format', { range: 'A1:L2000', rule: 'duplicate' }, /outside sheet|at most 20000/],
    ['list with values and source', 'data_validation', { range: 'C2', type: 'list', values: ['a'], source: 'G2:G4' }, /not both/],
    ['list with a comma', 'data_validation', { range: 'C2', type: 'list', values: ['a,b'] }, /cannot contain commas/],
    ['list source not a range', 'data_validation', { range: 'C2', type: 'list', source: 'Statuses' }, /must be a cell range/],
    ['number without limits', 'data_validation', { range: 'E2', type: 'number' }, /needs min and\/or max/],
    ['number min > max', 'data_validation', { range: 'E2', type: 'number', min: 5, max: 1 }, /greater than max/],
    ['bad date', 'data_validation', { range: 'D2', type: 'date', max: '31/12/2026' }, /yyyy-mm-dd/],
    ['values with number', 'data_validation', { range: 'E2', type: 'number', min: 1, values: ['x'] }, /values is not used by type number/],
    ['checkbox over text', 'data_validation', { range: 'H2:H3', type: 'checkbox' }, /H2 holds "x"/],
    ['checkbox with one value', 'data_validation', { range: 'F8', type: 'checkbox', values: ['Y'] }, /two different texts/],
    ['border colour', 'format_range', { range: 'A1', border: { where: 'all', color: 'black' } }, /border.color must be a colour/],
    ['unknown sheet', 'data_validation', { sheet: 'Nope', range: 'A1', type: 'none' }, /Sheet "Nope" not found/],
  ];
  const before = await state();
  for (const [label, name, args, re] of errs) {
    r = await run(name, args);
    check('error: ' + label, r.ok === false && re.test(r.error), r.error);
  }
  s = await state();
  check('errors changed nothing', s.cf.length === before.cf.length && JSON.stringify(s.dv) === JSON.stringify(before.dv) && s.borders.length === before.borders.length);

  // ---- protection
  await page.evaluate(() => { const f = luckysheet.getluckysheetfile()[1]; f.config = f.config || {}; f.config.authority = { sheet: 1, formatCells: 0 }; });
  const p1 = await run('conditional_format', { sheet: 'Other', range: 'A1:A3', rule: 'duplicate' });
  const p2 = await run('data_validation', { sheet: 'Other', range: 'A1:A3', type: 'none' });
  const p3 = await run('format_range', { sheet: 'Other', range: 'A1:A3', border: { where: 'all' } });
  check('protected sheet: rules, validation and borders refused', !p1.ok && /formatting cells is not allowed/.test(p1.error) && !p2.ok && /data validation cannot be changed/.test(p2.error) && !p3.ok, [p1.error, p2.error, p3.error].join(' | '));
  await page.evaluate(() => { delete luckysheet.getluckysheetfile()[1].config.authority; });

  // ---- the panel: one undo for a mixed turn
  await page.evaluate(() => luckysheet.openAiPanel());
  const send = async text => {
    await page.focus('#luckysheet-ai-panel textarea');
    await page.evaluate(t => { const ta = document.querySelector('#luckysheet-ai-panel textarea'); ta.value = t; ta.dispatchEvent(new Event('input')); }, text);
    await page.keyboard.press('Enter');
  };
  const idle = () => page.waitForFunction(() => !document.getElementById('luckysheet-ai-panel').classList.contains('lsai-busy'), { timeout: 20000 });
  const t0 = await state();
  await send('/run [["remove_conditional_format",{}],["conditional_format",{"range":"A2:E11","rule":"formula","formula":"=$C2=\\"Late\\""}],["data_validation",{"range":"C2:C11","type":"list","values":["Open","Closed","Late"]}],["data_validation",{"range":"F8:F11","type":"checkbox"}],["format_range",{"range":"A1:E11","border":{"where":"all","style":"thin"}}],["data_validation",{"range":"E2:E11","type":"number","min":0,"max":100}]]');
  await idle();
  s = await state();
  const tools = await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-tool')].slice(-6).map(e => e.textContent));
  check('a mixed turn of 6 tools ran', s.cf.length === 1 && s.dv['1_2']?.type === 'dropdown' && s.dv['7_5']?.type === 'checkbox' && s.borders.length === t0.borders.length + 1, JSON.stringify(tools));
  check('panel lines', JSON.stringify(tools) === JSON.stringify(['✓Removed 12 conditional formats', '✓Highlighted cells where =$C2="Late" in A2:E11 (15 cells)', '✓Added a dropdown (Open, Closed, Late) to C2:C11', '✓Added checkboxes to F8:F11', '✓Made A1:E11 thin borders', '✓Allowed numbers 0–100 in E2:E11']), JSON.stringify(tools));
  await undo();
  s = await state();
  check('ONE undo reverts the whole mixed turn', JSON.stringify(s.cf) === JSON.stringify(t0.cf) && JSON.stringify(s.dv) === JSON.stringify(t0.dv) && JSON.stringify(s.v) === JSON.stringify(t0.v) && s.borders.length === t0.borders.length, JSON.stringify([s.cf.length, Object.keys(s.dv).length]));
  await redo();
  s = await state();
  check('ONE redo re-applies it', s.cf.length === 1 && s.dv['1_2']?.type === 'dropdown' && String(s.v[7][5]).toUpperCase() === 'FALSE' && s.borders.length === t0.borders.length + 1);

  check('no page errors', pageErrors.length === 0, pageErrors.join(' | '));
} catch (e) {
  failures++;
  console.log('FAIL exception', e && e.stack || e);
} finally {
  await browser.close();
}
console.log(`\n${n - failures}/${n} passed`);
process.exit(failures ? 1 : 0);
