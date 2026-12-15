// Tools that do not change cell contents must leave every value and formula exactly as it was, on the
// active sheet and on another one. Cells include formulas and values that are easy to damage when they
// are written again: text that looks like a number or a date, TRUE as text, errors, rich text, spills.
//   node tools/serve.mjs   (another terminal), then   node tools/ai-content-test.mjs
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 0 });
let n = 0, failures = 0;
const check = (name, ok, info = '') => { n++; ok || failures++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (ok ? '' : '  ' + info)); };
const all = 'A1:L6';
// [tool, args, m: the shown text may change]
const CASES = [
  ...[{ bold: true }, { italic: true }, { underline: true }, { strikethrough: true }, { fontColor: '#ff0000' }, { bgColor: '#ffff00' }, { bgColor: null }, { fontSize: 14 }, { fontFamily: 'Arial' },
    { hAlign: 'center' }, { vAlign: 'top' }, { wrap: true }, { border: { where: 'all' } }].map(f => ['format_range', { range: all, ...f }]),
  ...['0.00', '#,##0', '0%', 'dd-MMM-yy', 'General', '@'].flatMap(f => ['A1:F6', 'I1:K6'].map(range => ['format_range', { range, numberFormat: f }, true])),
  // a code such as 00100 keeps its value (the next load of the sheet reads it as a number, as after the toolbar)
  ['format_range', { range: 'G1:L6', numberFormat: '0.00' }, true, 'active'], ['format_range', { range: 'G1:L6', numberFormat: 'General' }, true, 'active'],
  ['hide_show_rows_columns', { type: 'rows', range: '2:3', action: 'hide' }],
  ['format_range', { range: all, bold: true, italic: true }],
  ['hide_show_rows_columns', { type: 'rows', range: '2:3', action: 'show' }],
  ['hide_show_rows_columns', { type: 'columns', range: 'B:C', action: 'hide' }],
  ['hide_show_rows_columns', { type: 'columns', range: 'B:C', action: 'show' }],
  ['set_size', { type: 'columns', range: 'A:L', size: 120 }], ['set_size', { type: 'rows', range: '1:6', auto: true }],
  ['freeze', { mode: 'both', rows: 1, columns: 1 }], ['freeze', { mode: 'none' }],
  ['group_rows_columns', { type: 'rows', range: '2:3', action: 'group' }], ['group_rows_columns', { type: 'rows', range: '2:3', action: 'collapse' }],
  ['group_rows_columns', { type: 'rows', range: '2:3', action: 'expand' }], ['group_rows_columns', { type: 'rows', range: '2:3', action: 'ungroup' }],
  ['conditional_format', { range: all, rule: 'greater_than', value: 3, style: { bgColor: '#ff0000' } }], ['conditional_format', { range: all, rule: 'color_scale' }], ['conditional_format', { range: all, rule: 'data_bar' }],
  ['remove_conditional_format', { range: all }],
  ['data_validation', { range: all, type: 'list', values: ['Yes', 'No'] }], ['data_validation', { range: all, type: 'number', min: 0 }], ['data_validation', { range: all, type: 'none' }],
  ['filter_range', { range: all, action: 'on' }], ['filter_range', { action: 'off' }],
  ['merge_cells', { range: 'A8:C8', action: 'merge' }], ['merge_cells', { range: 'A8:C8', action: 'unmerge' }],
  ['merge_cells', { range: 'B2:B2', action: 'unmerge' }],
  ['clear_range', { range: all, what: 'formats' }, true],
  ['find_replace', { find: 'no such text', replace: 'x' }],
  ['insert_chart', { range: 'A1:B4', type: 'line' }],
  ['set_sheet_color', { color: '#00ff00' }], ['hide_show_sheet', { action: 'hide' }], ['hide_show_sheet', { action: 'show' }], ['move_sheet', { position: 1 }], ['move_sheet', { position: 2 }],
  ['call_sheet_api', { method: 'hideGridLines', args: [] }], ['call_sheet_api', { method: 'showGridLines', args: [] }], ['call_sheet_api', { method: 'setSheetZoom', args: [1.2] }], ['call_sheet_api', { method: 'refreshFormula', args: [] }],
];
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e.message).slice(0, 200)));
  await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=new&data=../data/ai-chat-fixture.json', { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
  for (const active of [true, false]) {
    await page.evaluate(async () => {
      const num = v => ({ v, m: String(v), ct: { fa: 'General', t: 'n' } }), text = (v, ct) => ({ v, m: v, ct: ct || { fa: 'General', t: 'g' } });
      const cells = [];
      for (let r = 0; r < 6; r++) [num(r + 1), num(10 * r), null, null, null, null, text('00' + (100 + r)), text('2026-11-1' + r), text('TRUE', { fa: '@', t: 's' }), { ct: { fa: 'General', t: 'inlineStr', s: [{ v: 'rich ', bl: 1 }, { v: 'text' }] } }, text('5%'), text("12345678901234567890")].forEach((v, c) => v && cells.push({ r, c, v }));
      luckysheet.create({ container: 'luckysheet', lang: 'en', showinfobar: false, ai: { enabled: true, mock: true }, data: [{ name: 'Data', index: 'd', status: 1, order: 0, row: 30, column: 20, celldata: cells }, { name: 'Other', index: 'o', status: 0, order: 1, row: 10, column: 5, celldata: [] }] });
      await new Promise(r => setTimeout(r, 1500));
      for (let r = 1; r <= 6; r++) await luckysheet.aiRunTool('write_range', { sheet: 'Data', range: 'C' + r, values: [[`=A${r}*B${r}`, `=TEXT(A${r},"000")`, `=1/(A${r}-2)`, `=A${r}>3`]] });
      await luckysheet.aiRunTool('write_range', { sheet: 'Data', range: 'N1', values: [['=SEQUENCE(3)']] });
      await new Promise(r => setTimeout(r, 1000));
    });
    if (!active) await page.evaluate(() => luckysheet.setSheetActive(1));
    const snap = () => page.evaluate(() => luckysheet.getluckysheetfile().find(f => f.name === 'Data').data.flatMap((row, r) => row.map((c, k) => c && (c.v != null || c.f || c.ct && c.ct.s) ? [String.fromCharCode(65 + k) + (r + 1), JSON.stringify([c.v, c.f, c.ct && c.ct.s && c.ct.s.map(x => x.v).join('')]), c.m] : null).filter(Boolean)));
    const where = active ? '(active sheet)' : '(other sheet)';
    const formulas = (await snap()).filter(c => /"=/.test(c[1])).length;
    check(`the sheet has its formulas ${where}`, formulas >= 25, String(formulas));
    for (const [tool, args, shown, only] of CASES) {
      if (only && !active) continue;
      const before = await snap();
      const r = await page.evaluate(async (t, a) => { const r = await luckysheet.aiRunTool(t, a); await new Promise(r => setTimeout(r, 250)); return r; }, tool, { ...args, ...(tool === 'call_sheet_api' && args.method === 'refreshFormula' ? {} : { sheet: 'Data' }) });
      const compare = list => { const m = new Map(list.map(c => [c[0], c])); return before.filter(c => { const o = m.get(c[0]); return !o || o[1] !== c[1] && !(args.what === 'formats' && /rich/.test(c[1])) || !shown && String(o[2]).toLowerCase() !== String(c[2]).toLowerCase(); }).map(c => c[0] + ' ' + c.slice(1) + ' -> ' + (m.get(c[0]) || ['', 'gone']).slice(1)); };
      const bad = compare(await snap());
      check(`${tool} ${JSON.stringify(args)} ${where}`, r.ok && !bad.length, (r.ok ? '' : r.error + ' ') + bad.length + ' changed: ' + bad.slice(0, 4).join(' ; '));
    }
    // tools that move or change cells: the formulas in and around them stay formulas
    const tool = (t, a) => page.evaluate(async (t, a) => { const r = await luckysheet.aiRunTool(t, { sheet: 'Data', ...a }); await new Promise(r => setTimeout(r, 500)); return r; }, t, a);
    const read = range => page.evaluate(g => { const r = luckysheet.aiRunTool('read_range', { sheet: 'Data', range: g, include: ['values', 'formulas'] }); return Promise.resolve(r).then(r => JSON.stringify([r.result.rows, r.result.formulas])); }, range);
    const undone = async (name, t, a, range, test) => { const was = await read('A1:L12'), r = await tool(t, a), now = await page.evaluate(g => { const f = luckysheet.getluckysheetfile().find(f => f.name === 'Data'); return g.map(([r, c]) => { const x = f.data[r][c]; return x ? [x.v, x.f || null] : null; }); }, range); check(`${name} ${where}`, r.ok && test(now), (r.error || '') + JSON.stringify(now)); await page.evaluate(() => luckysheet.undo()); await new Promise(r => setTimeout(r, 900)); const back = await read('A1:L12'); check(`... and undo brings everything back ${where}`, back === was, back.slice(0, 600) + ' <> ' + was.slice(0, 600)); };
    await undone('merge keeps the formula of the first cell', 'merge_cells', { range: 'C2:C3', action: 'merge' }, [[1, 2]], x => x[0][1] === '=A2*B2' && x[0][0] === 20);
    await undone('sort moves formulas with their rows', 'sort_range', { range: 'A1:C6', hasHeader: false, keys: [{ column: 'A', order: 'desc' }] }, [[0, 0], [0, 2], [5, 2]], x => x[0][0] === 6 && x[1][0] === 300 && x[1][1] === '=A1*B1' && x[2][1] === '=A6*B6');
    // a formula in one row only: after the sort it calculates from its new row
    await tool('write_range', { range: 'P1:R3', values: [[1, 5, null], [2, 6, null], [3, 7, '=P3*Q3+$P$1']] });
    await tool('sort_range', { range: 'P1:R3', hasHeader: false, keys: [{ column: 'P', order: 'desc' }] });
    const moved = await read('P1:R3');
    await tool('write_range', { range: 'Q1', values: [[100]] });
    const then = await read('P1:R3');
    check(`a sorted formula calculates from its new row ${where}`, /=P1\*Q1\+\$P\$1/.test(moved) && JSON.parse(then)[0][0][2] === 303, moved + ' then ' + then);
    await undone('replace in values leaves formulas alone', 'find_replace', { range: 'A1:C6', find: '0', replace: '7' }, [[1, 1], [1, 2]], x => x[0][0] === 17 && x[1][1] === '=A2*B2' && x[1][0] === 34);
    await undone('a row inserted above', 'insert_rows_columns', { type: 'rows', at: '2' }, [[2, 2], [2, 6]], x => x[0][1] === '=A3*B3' && x[0][0] === 20 && x[1][0] === '00101');
    const live = await page.evaluate(async () => { await luckysheet.aiRunTool('write_range', { sheet: 'Data', range: 'A2', values: [[50]] }); await new Promise(r => setTimeout(r, 600)); return luckysheet.getluckysheetfile().find(f => f.name === 'Data').data[1].slice(2, 6).map(c => c.v); });
    check(`afterwards the formulas still calculate ${where}`, JSON.stringify(live) === JSON.stringify([500, '050', 1 / 48, true]), JSON.stringify(live));
  }
  check('no page errors', !errors.length, errors.join(' | '));
} catch (e) { failures++; console.log('FAIL exception', e && e.stack || e); } finally { await browser.close(); }
console.log(`\n${n - failures}/${n} passed`);
process.exit(failures ? 1 : 0);
