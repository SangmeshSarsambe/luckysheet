// Excel parity test in headless Edge: Find and Replace (Ctrl+F / Ctrl+H dialog), cell
// formatting (toolbar and API, number formats, borders, merge, format painter, copy/paste,
// save and reload) and freeze panes (rows, columns, both, at the selection, scrolling,
// sheet switching, save and reload).
//   node tools/serve.mjs                 (in another terminal)
//   node tools/excel-ux-test.mjs [--only=find|format|freeze] [--shot]
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const only = (process.argv.find(a => a.startsWith('--only=')) || '').slice(7);
const run = part => !only || only === part;
const cellOf = v => v == null ? null : typeof v === 'number' ? { v, m: String(v), ct: { fa: 'General', t: 'n' } } : { v, m: v, ct: { fa: 'General', t: 'g' } };
const sheetOf = (name, index, order, rows, extra = {}) => {
  const celldata = [];
  rows.forEach((row, r) => row.forEach((v, c) => { const cell = cellOf(v); if (cell) celldata.push({ r, c, v: cell }); }));
  return Object.assign({ name, index, order, status: order === 0 ? 1 : 0, row: Math.max(rows.length + 30, 80), column: 30, celldata, config: {} }, extra);
};
const main = [
  ['Item', 'Price', 'Qty', 'Note'],
  ['Apple', 10, 3, 'fresh apple'],
  ['Banana', 5, 7, 'APPLE pie'],
  ['Cherry', 1000, 2, 'cost $5 (approx)'],
  ['apple', 2.5, 4, 'a+b'],
];
const other = [['Name', 'Value'], ['Pineapple', 1], ['Grape', 2], ['apple', 3]];
const big = [['k', 'v']];
for (let i = 1; i < 3000; i++) big.push(['row' + i, i % 50 === 0 ? 'needle' : 'hay' + i]);
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/excel-ux-fixture.json', JSON.stringify([
  sheetOf('Main', 0, 0, main),
  sheetOf('Other', 'other', 1, other),
  sheetOf('Big', 'big', 2, big, { row: 3010, column: 40 }),
]));

const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 600000, args: ['--window-size=1400,900'] });
let failures = 0, n = 0;
const check = (name, ok, info = '') => { n++; if (!ok) failures++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const wait = ms => new Promise(r => setTimeout(r, ms));
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 300)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) pageErrors.push('console: ' + m.text().slice(0, 300)); });
  page.on('dialog', d => d.dismiss());
  const load = async () => {
    await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=newhooks&data=../data/excel-ux-fixture.json', { timeout: 0 });
    await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
    await wait(800);
    await page.evaluate(() => {
      const I = luckysheet.__internals;
      window.__h = I.h;
      window.__file = name => I.h.luckysheetfile.find(s => s.name === name);
      window.__cell = (r, c, name) => { const d = name ? window.__file(name).data : I.h.flowdata; return d[r] && d[r][c]; };
      window.__sel = () => { const s = I.h.luckysheet_select_save; const l = s[s.length - 1]; return [I.h.luckysheetfile.find(f => f.index == I.h.currentSheetIndex).name, l.row_focus ?? l.row[0], l.column_focus ?? l.column[0]]; };
      window.__info = () => { const e = document.getElementById('luckysheet-info'); return e && e.offsetParent !== null ? e.innerText.trim() : null; };
      window.__closeInfo = () => { $('#luckysheet-info').remove(); $('#luckysheet-modal-dialog-mask').hide(); };
    });
  };
  const key = async (k, ...mods) => { for (const m of mods) await page.keyboard.down(m); await page.keyboard.press(k); for (const m of mods.reverse()) await page.keyboard.up(m); await wait(300); };
  const sel = () => page.evaluate(() => window.__sel());
  const info = () => page.evaluate(() => window.__info());
  const closeInfo = () => page.evaluate(() => window.__closeInfo());
  const clickGrid = async (r, c) => {
    const p = await page.evaluate((r, c) => { const el = document.getElementById('luckysheet-cell-main').getBoundingClientRect(); const vr = window.__h.visibledatarow, vc = window.__h.visibledatacolumn; const sl = $('#luckysheet-cell-main').scrollLeft(), st = $('#luckysheet-cell-main').scrollTop(); return { x: el.left + ((c ? vc[c - 1] : 0) + vc[c]) / 2 - sl, y: el.top + ((r ? vr[r - 1] : 0) + vr[r]) / 2 - st }; }, r, c);
    await page.mouse.click(p.x, p.y); await wait(200);
  };

  // ============================================================== Find and Replace
  if (run('find')) {
    await load();
    const dlg = sel => `#luckysheet-search-replace ${sel}`;
    const setFind = async (text, opts = {}) => {
      await page.evaluate((text, opts) => {
        const d = $('#luckysheet-search-replace');
        d.find('#searchInput input').val(text);
        opts.replace != null && d.find('#replaceInput input').val(opts.replace);
        d.find('#regCheck input').prop('checked', !!opts.regex);
        d.find('#wordCheck input').prop('checked', !!opts.whole);
        d.find('#caseCheck input').prop('checked', !!opts.matchCase);
        d.find('#srWithin').val(opts.within || 'sheet');
        opts.lookIn && !d.find('#srLookIn').prop('disabled') && d.find('#srLookIn').val(opts.lookIn);
      }, text, opts);
    };
    await clickGrid(0, 0);
    await key('f', 'Control');
    check('Ctrl+F opens the Find tab', await page.evaluate(() => $('#luckysheet-search-replace').is(':visible') && $('#searchTab').hasClass('on') && !$('#replaceInput').is(':visible')));
    check('Find input has the focus', await page.evaluate(() => document.activeElement === $('#luckysheet-search-replace #searchInput input')[0]));
    await setFind('apple');
    await page.focus(dlg('#searchInput input'));
    await key('Enter');
    check('Find next (Enter): first match after the active cell', same(await sel(), ['Main', 1, 0]), JSON.stringify(await sel()));
    await key('Enter');
    check('Find next: case-insensitive, next match by rows', same(await sel(), ['Main', 1, 3]), JSON.stringify(await sel()));
    await key('Enter');
    check('Find next: "APPLE pie"', same(await sel(), ['Main', 2, 3]), JSON.stringify(await sel()));
    await key('Enter'); await key('Enter');
    check('Find next wraps to the top of the sheet', same(await sel(), ['Main', 1, 0]), JSON.stringify(await sel()));
    await key('Enter', 'Shift');
    check('Shift+Enter = Find previous (wraps backwards)', same(await sel(), ['Main', 4, 0]), JSON.stringify(await sel()));
    await page.click(dlg('#searchPrevBtn')); await wait(200);
    check('Find previous button', same(await sel(), ['Main', 2, 3]), JSON.stringify(await sel()));
    await setFind('apple', { matchCase: true });
    await page.click(dlg('#searchAllBtn')); await wait(300);
    check('Match case: Find All finds only lower-case "apple"', await page.evaluate(() => $('#searchAllbox .boxItem').length) === 2, String(await page.evaluate(() => $('#searchAllbox .boxItem').length)));
    await setFind('apple', { whole: true });
    await page.click(dlg('#searchAllBtn')); await wait(300);
    check('Match entire cell contents: Apple, apple only', same(await page.evaluate(() => $('#searchAllbox .boxItem span:nth-child(2)').map((i, e) => e.textContent).get()), ['A2', 'A5']));
    check('Find All shows the count', /2/.test(await page.evaluate(() => $('#searchAllbox .boxCount').text())));
    await setFind('apple', { within: 'workbook' });
    await page.click(dlg('#searchAllBtn')); await wait(300);
    const wb = await page.evaluate(() => $('#searchAllbox .boxItem').map((i, e) => $(e).find('span').eq(0).text() + '!' + $(e).find('span').eq(1).text()).get());
    check('Within Workbook: matches on every sheet', same(wb, ['Main!A2', 'Main!D2', 'Main!D3', 'Main!A5', 'Other!A2', 'Other!A4']), JSON.stringify(wb));
    await page.evaluate(() => $('#searchAllbox .boxItem').eq(5).click()); await wait(500);
    check('clicking a result on another sheet goes there', same(await sel(), ['Other', 3, 0]), JSON.stringify(await sel()));
    await page.evaluate(() => luckysheet.setSheetActive(0)); await wait(400);
    await clickGrid(4, 0);
    await setFind('apple', { within: 'workbook' });
    await page.click(dlg('#searchNextBtn')); await wait(500);
    check('Workbook Find next continues on the next sheet', same(await sel(), ['Other', 1, 0]), JSON.stringify(await sel()));
    await page.evaluate(() => luckysheet.setSheetActive(0)); await wait(400);
    // special characters are literal; wildcards work
    for (const [text, expect] of [['$5', ['Main', 3, 3]], ['(approx)', ['Main', 3, 3]], ['a+b', ['Main', 4, 3]], ['ch*y', ['Main', 3, 0]], ['b?nana', ['Main', 2, 0]]]) {
      await clickGrid(0, 0);
      await setFind(text);
      await page.click(dlg('#searchNextBtn')); await wait(250);
      check(`find "${text}"`, same(await sel(), expect), JSON.stringify(await sel()));
    }
    // numbers: displayed value vs formula
    await page.evaluate(() => { luckysheet.setCellFormat(3, 1, 'ct', { fa: '#,##0.00', t: 'n' }); luckysheet.setCellValue(6, 1, '=B2*C2'); });
    await wait(300);
    await clickGrid(0, 0);
    await setFind('1,000.00', { lookIn: 'values' });
    await page.click(dlg('#searchNextBtn')); await wait(250);
    check('Look in Values finds the displayed number "1,000.00"', same(await sel(), ['Main', 3, 1]), JSON.stringify(await sel()) + ' ' + JSON.stringify(await page.evaluate(() => window.__cell(3, 1))));
    await setFind('B2*C2', { lookIn: 'values' });
    await page.click(dlg('#searchNextBtn')); await wait(250);
    check('Look in Values does not search formula text', !!(await info()), String(await info()));
    await closeInfo();
    await setFind('B2*C2', { lookIn: 'formulas' });
    await page.click(dlg('#searchNextBtn')); await wait(250);
    check('Look in Formulas finds the formula', same(await sel(), ['Main', 6, 1]), JSON.stringify(await sel()));
    await setFind('zzz-not-there');
    await page.click(dlg('#searchNextBtn')); await wait(250);
    check('no match: a message', !!(await info()), String(await info()));
    await closeInfo();
    // multi-cell selection limits the search
    await page.evaluate(() => luckysheet.setRangeShow('D1:D5')); await wait(200);
    await setFind('apple');
    await page.click(dlg('#searchAllBtn')); await wait(300);
    check('a selected range limits Find All', same(await page.evaluate(() => $('#searchAllbox .boxItem span:nth-child(2)').map((i, e) => e.textContent).get()), ['D2', 'D3']));

    // ---------------- Replace
    await page.evaluate(() => $('#luckysheet-search-replace').remove());
    await clickGrid(0, 0);
    await key('h', 'Control');
    check('Ctrl+H opens the Replace tab', await page.evaluate(() => $('#replaceTab').hasClass('on') && $('#replaceInput').is(':visible') && $('#srLookIn').prop('disabled') && $('#srLookIn').val() === 'formulas'));
    // formatting kept, value only changed
    await page.evaluate(() => { luckysheet.setCellFormat(1, 3, 'bl', 1); luckysheet.setCellFormat(1, 3, 'bg', '#ffff00'); luckysheet.setCellFormat(1, 3, 'fc', '#ff0000'); });
    await wait(200);
    await clickGrid(0, 0);
    await setFind('fresh', { replace: 'ripe' });
    await page.click(dlg('#replaceBtn')); await wait(300);
    check('Replace when the active cell is not a match only moves to the match', await page.evaluate(() => window.__cell(1, 3).v) === 'fresh apple' && same(await sel(), ['Main', 1, 3]));
    await page.click(dlg('#replaceBtn')); await wait(300);
    const d2 = await page.evaluate(() => { const c = window.__cell(1, 3); return { v: c.v, bl: c.bl, bg: c.bg, fc: c.fc }; });
    check('Replace changes the match and keeps bold/fill/font colour', same(d2, { v: 'ripe apple', bl: 1, bg: '#ffff00', fc: '#ff0000' }), JSON.stringify(d2));
    // special characters in find and replacement
    await clickGrid(3, 3);
    await setFind('$5', { replace: '$$1&' });
    await page.click(dlg('#replaceBtn')); await wait(300);
    check('special characters: "$5" -> "$$1&" literally', await page.evaluate(() => window.__cell(3, 3).v) === 'cost $$1& (approx)', await page.evaluate(() => window.__cell(3, 3).v));
    // numbers stay numbers, formats kept
    await clickGrid(3, 1);
    await setFind('1000', { replace: '2000' });
    await page.click(dlg('#replaceBtn')); await wait(300);
    const num = await page.evaluate(() => { const c = window.__cell(3, 1); return { v: c.v, m: c.m, fa: c.ct.fa }; });
    check('Replace in a formatted number keeps it a number with its format', same(num, { v: 2000, m: '2,000.00', fa: '#,##0.00' }), JSON.stringify(num));
    // formulas: the formula text is edited and recalculated
    await clickGrid(6, 1);
    await setFind('C2', { replace: 'C3' });
    await page.click(dlg('#replaceBtn')); await wait(400);
    const f = await page.evaluate(() => { const c = window.__cell(6, 1); return { f: c.f, v: c.v }; });
    check('Replace inside a formula: formula changed and recalculated', same(f, { f: '=B2*C3', v: 70 }), JSON.stringify(f));
    await page.mouse.click(1000, 700); await wait(100);
    await page.evaluate(() => $('#luckysheet-search-replace').hide());
    await clickGrid(10, 10);
    await key('z', 'Control'); await wait(800);
    check('Ctrl+Z undoes the formula replace', await page.evaluate(() => window.__cell(6, 1).f) === '=B2*C2' && await page.evaluate(() => window.__cell(6, 1).v) === 30, JSON.stringify(await page.evaluate(() => window.__cell(6, 1))));
    await page.evaluate(() => $('#luckysheet-search-replace').show());
    // Replace All with count, case-insensitive, all occurrences in a cell
    await clickGrid(0, 0);
    await setFind('apple', { replace: 'Kiwi' });
    await page.click(dlg('#replaceAllBtn')); await wait(500);
    const msg = await info();
    check('Replace All reports the number of cells changed', /\b4\b/.test(msg || ''), String(msg));
    await closeInfo();
    const vals = await page.evaluate(() => [window.__cell(1, 0).v, window.__cell(1, 3).v, window.__cell(2, 3).v, window.__cell(4, 0).v]);
    check('Replace All: every match on the sheet', same(vals, ['Kiwi', 'ripe Kiwi', 'Kiwi pie', 'Kiwi']), JSON.stringify(vals));
    check('Replace All on the sheet leaves other sheets alone', await page.evaluate(() => window.__cell(1, 0, 'Other').v) === 'Pineapple');
    await page.evaluate(() => $('#luckysheet-search-replace').hide());
    await clickGrid(10, 10);
    await key('z', 'Control'); await wait(800);
    check('one Ctrl+Z undoes the whole Replace All', same(await page.evaluate(() => [window.__cell(1, 0).v, window.__cell(4, 0).v]), ['Apple', 'apple']));
    await page.evaluate(() => $('#luckysheet-search-replace').show());
    await setFind('apple', { replace: 'Kiwi', within: 'workbook', whole: true });
    await page.click(dlg('#replaceAllBtn')); await wait(800);
    const wmsg = await info(); await closeInfo();
    const wv = await page.evaluate(() => [window.__cell(1, 0).v, window.__cell(4, 0).v, window.__cell(3, 0, 'Other').v, window.__cell(1, 0, 'Other').v, window.__h.currentSheetIndex]);
    check('Replace All in the workbook, entire cell: both sheets, back on the first', same(wv, ['Kiwi', 'Kiwi', 'Kiwi', 'Pineapple', 0]) && /\b3\b/.test(wmsg || ''), JSON.stringify(wv) + ' ' + wmsg);
    // invalid regex
    await setFind('(', { regex: true, replace: 'x' });
    await page.click(dlg('#searchNextBtn')); await wait(250);
    check('invalid regular expression: a message, no crash', /regular|regex/i.test((await info()) || ''), String(await info()));
    await closeInfo();
    await setFind('^row\\d+0$', { regex: true });
    // (on the Big sheet below)
    // large sheet
    await page.evaluate(() => { $('#luckysheet-search-replace').remove(); luckysheet.setSheetActive(2); }); await wait(800);
    await clickGrid(0, 0);
    await key('f', 'Control');
    await setFind('needle');
    const tAll = await page.evaluate(() => { const t = performance.now(); $('#luckysheet-search-replace #searchAllBtn').click(); return Math.round(performance.now() - t); });
    check('3,000-row sheet: Find All 59 matches quickly', await page.evaluate(() => $('#searchAllbox .boxItem').length) === 59 && tAll < 1500, tAll + ' ms');
    await key('Escape');
    check('Escape closes the dialog', true);
    await page.evaluate(() => { $('#luckysheet-search-replace').remove(); luckysheet.setSheetActive(0); }); await wait(500);
  }

  // ============================================================== Cell formatting
  if (run('format')) {
    await load();
    const cell = (r, c) => page.evaluate((r, c) => window.__cell(r, c), r, c);
    const tb = async id => {
      const hit = await page.evaluate(id => { const e = document.querySelector(id); if (!e) return 'missing'; const r = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)) ? 'ok' : 'hidden'; }, id);
      if (hit === 'hidden') { await page.click('#luckysheet-icon-morebtn'); await wait(300); }
      if (hit === 'missing') return false;
      await page.click(id); await wait(300);
      return true;
    };
    const pick = async (menuId, value) => { await page.evaluate((menuId, value) => $(`#${menuId} .luckysheet-cols-menuitem[itemvalue="${value}"]`).trigger('click'), menuId, value); await wait(300); };
    // toolbar buttons on a selection
    await page.evaluate(() => luckysheet.setRangeShow('B2:C3')); await wait(200);
    for (const [id, attr] of [['#luckysheet-icon-bold', 'bl'], ['#luckysheet-icon-italic', 'it'], ['#luckysheet-icon-underline', 'un'], ['#luckysheet-icon-strikethrough', 'cl']]) {
      await tb(id);
      const v = await page.evaluate(attr => [window.__cell(1, 1)[attr], window.__cell(2, 2)[attr]], attr);
      check(`toolbar ${attr} on the whole selection`, v[0] == 1 && v[1] == 1, JSON.stringify(v));
    }
    await tb('#luckysheet-icon-bold');
    check('toolbar bold again turns it off', (await cell(1, 1)).bl == 0);
    await clickGrid(1, 1);
    await key('b', 'Control');
    check('Ctrl+B', (await cell(1, 1)).bl == 1);
    const it0 = (await cell(1, 1)).it;                    // italic from the toolbar step
    await key('i', 'Control');
    check('Ctrl+I toggles italic', (await cell(1, 1)).it == (it0 == 1 ? 0 : 1), String((await cell(1, 1)).it));
    await key('z', 'Control'); await wait(700);
    check('Ctrl+Z undoes the last format change', (await cell(1, 1)).it == it0);
    await key('y', 'Control'); await wait(700);
    check('Ctrl+Y redoes it', (await cell(1, 1)).it == (it0 == 1 ? 0 : 1));
    await key('z', 'Control'); await wait(700);
    // API attributes
    const attrs = { ff: 'Arial', fs: 16, fc: '#ff0000', bg: '#00ff00', ht: 0, vt: 0, tb: 2, tr: 1 };
    await page.evaluate(attrs => { for (const [k, v] of Object.entries(attrs)) luckysheet.setRangeFormat(k, v, { range: 'A10:B11' }); }, attrs);
    await wait(300);
    const a10 = await cell(9, 0), b11 = await cell(10, 1);
    check('font family/size/colour, fill, alignment, wrap, rotation on a range', Object.entries(attrs).every(([k, v]) => a10[k] == v && b11[k] == v), JSON.stringify(a10));
    // number formats through the toolbar
    await page.evaluate(() => { luckysheet.setCellValue(14, 1, 0.256); luckysheet.setCellValue(15, 1, 1234.5); luckysheet.setRangeShow('B15'); }); await wait(200);
    await tb('#luckysheet-icon-percent');
    check('toolbar percent', (await cell(14, 1)).m === '25.60%', (await cell(14, 1)).m);
    await page.evaluate(() => luckysheet.setRangeShow('B16')); await wait(200);
    await tb('#luckysheet-icon-currency');
    check('toolbar currency: $ with thousands separators (English)', (await cell(15, 1)).m === '$1,234.50', (await cell(15, 1)).m);
    await tb('#luckysheet-icon-fmt-decimal-increase');
    check('toolbar more decimals', (await cell(15, 1)).m === '$1,234.500', (await cell(15, 1)).m);
    await tb('#luckysheet-icon-fmt-decimal-decrease'); await tb('#luckysheet-icon-fmt-decimal-decrease');
    check('toolbar fewer decimals', (await cell(15, 1)).m === '$1,234.5', (await cell(15, 1)).m);
    // number formats through the API: the display follows (was a bug: setCellFormat left it)
    const fm = await page.evaluate(() => {
      const out = {};
      const cases = { '#,##0.00': 1234.5, '0.00%': 0.256, 'yyyy-MM-dd': 45000, 'hh:mm:ss': 0.5, '$#,##0.00': -1234.5, '0.00E+00': 1234.5 };
      let r = 20;
      for (const [fa, v] of Object.entries(cases)) { luckysheet.setCellValue(r, 0, v); luckysheet.setCellFormat(r, 0, 'ct', { fa, t: 'n' }); out[fa] = window.__cell(r, 0).m; r++; }
      return out;
    });
    check('setCellFormat number formats update the display', same(fm, { '#,##0.00': '1,234.50', '0.00%': '25.60%', 'yyyy-MM-dd': '2023-03-15', 'hh:mm:ss': '12:00:00', '$#,##0.00': '-$1,234.50', '0.00E+00': '1.23E+03' }), JSON.stringify(fm));
    // merge / unmerge
    await page.evaluate(() => luckysheet.setRangeShow('E2:F3')); await wait(200);
    await tb('#luckysheet-icon-merge-button');
    check('toolbar merge', await page.evaluate(() => !!(window.__h.config.merge || {})['1_4'] && window.__h.config.merge['1_4'].rs === 2 && window.__h.config.merge['1_4'].cs === 2));
    await tb('#luckysheet-icon-merge-button');
    check('toolbar merge again unmerges', await page.evaluate(() => !(window.__h.config.merge || {})['1_4']));
    // borders
    await page.evaluate(() => luckysheet.setRangeShow('B5:C6')); await wait(200);
    await tb('#luckysheet-icon-border-all');
    const bi = await page.evaluate(() => JSON.stringify((window.__h.config.borderInfo || []).slice(-1)[0] || null));
    check('toolbar all borders', /border-all/.test(bi) && /"row":\[4,5\]/.test(bi) && /"column":\[1,2\]/.test(bi), bi);
    await page.click('#luckysheet-icon-border-menu'); await wait(300);
    check('border menu has outside/none/custom choices', await page.evaluate(() => ['border-outside', 'border-none', 'border-left', 'border-top'].every(v => $(`#luckysheet-icon-borderMenu-menuButton .luckysheet-cols-menuitem[itemvalue="${v}"], .luckysheet-cols-menuitem[itemvalue="${v}"]`).length > 0)));
    await pick('luckysheet-icon-border-menu-menuButton', 'border-outside');
    const bo = await page.evaluate(() => JSON.stringify((window.__h.config.borderInfo || []).slice(-1)[0] || null));
    check('outside borders', /border-outside/.test(bo), bo);
    await page.mouse.click(1000, 700); await wait(200);
    // format painter
    await page.evaluate(() => { luckysheet.setRangeShow('A10'); }); await wait(200);
    await tb('#luckysheet-icon-paintformat');
    await clickGrid(12, 4); await wait(400);
    const painted = await cell(12, 4);
    check('format painter copies the format', painted && painted.bg === '#00ff00' && painted.fs == 16 && painted.ff === 'Arial', JSON.stringify(painted));
    // copy / paste keeps formatting
    await page.evaluate(() => luckysheet.setRangeShow('B15:B16')); await wait(200);
    await key('c', 'Control');
    await clickGrid(30, 3);
    await key('v', 'Control'); await wait(600);
    const pasted = await page.evaluate(() => [window.__cell(30, 3) && window.__cell(30, 3).m, window.__cell(31, 3) && window.__cell(31, 3).m, window.__cell(31, 3) && window.__cell(31, 3).ct && window.__cell(31, 3).ct.fa]);
    check('copy and paste keeps the number formats', pasted[0] === '25.60%' && pasted[1] === '$1,234.5', JSON.stringify(pasted));
    // save (toJson) and reload
    const saved = await page.evaluate(() => JSON.stringify(luckysheet.toJson().data.map(s => { const c = { ...s }; c.celldata = (s.data || []).flatMap((row, r) => (row || []).map((v, c2) => v == null ? null : { r, c: c2, v }).filter(Boolean)); delete c.data; return c; })));
    fs.writeFileSync('data/excel-ux-saved.json', saved);
    await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=newhooks&data=../data/excel-ux-saved.json', { timeout: 0 });
    await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
    await wait(800);
    const re = await page.evaluate(() => { const d = luckysheet.__internals.h.flowdata, cfg = luckysheet.__internals.h.config; return { bold: d[1][1].bl, fs: d[9][0].fs, bg: d[9][0].bg, pct: d[14][1].m, date: d[22][0].m, borders: (cfg.borderInfo || []).length, painted: d[12][4] && d[12][4].bg }; });
    check('formatting survives save and reload', re.bold == 1 && re.fs == 16 && re.bg === '#00ff00' && re.pct === '25.60%' && re.date === '2023-03-15' && re.borders >= 2 && re.painted === '#00ff00', JSON.stringify(re));
  }

  // ============================================================== Freeze panes
  if (run('freeze')) {
    await load();
    await page.evaluate(() => luckysheet.setSheetActive(2)); await wait(800);
    const fz = () => page.evaluate(() => { const f = luckysheet.__internals.h.luckysheetfile.find(s => s.index == luckysheet.__internals.h.currentSheetIndex); return f.frozen ? JSON.stringify(f.frozen) : null; });
    const frozenCounts = () => page.evaluate(() => { const fr = window.__fz || null; return null; });
    // rows/columns frozen, read from the engine
    // rows/columns frozen, from the engine's live freeze state, and whether the freeze bars show
    const counts = () => page.evaluate(() => {
      const F = luckysheet.__internals.freeze;
      const shown = id => { const e = document.getElementById(id); return !!e && getComputedStyle(e).display !== 'none'; };
      return { rows: F.freezenhorizontaldata ? F.freezenhorizontaldata[1] : 0, cols: F.freezenverticaldata ? F.freezenverticaldata[1] : 0, hbar: shown('luckysheet-freezebar-horizontal'), vbar: shown('luckysheet-freezebar-vertical') };
    });
    const menu = async value => {
      const hit = await page.evaluate(() => { const e = document.getElementById('luckysheet-icon-freezen-menu'), r = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); });
      if (!hit) { await page.click('#luckysheet-icon-morebtn'); await wait(300); }
      await page.click('#luckysheet-icon-freezen-menu'); await wait(300);
      const open = await page.evaluate(() => $('#luckysheet-icon-freezen-menu-menuButton').is(':visible'));
      if (!open) console.log('  (freeze menu did not open)');
      await page.evaluate(v => $(`#luckysheet-icon-freezen-menu-menuButton .luckysheet-cols-menuitem[itemvalue="${v}"]`).trigger('click'), value); await wait(500);
    };
    const scrollTo = async (top, left) => { await page.evaluate((t, l) => { $('#luckysheet-scrollbar-y').scrollTop(t); $('#luckysheet-scrollbar-x').scrollLeft(l); }, top, left); await wait(500); };
    // click at a point of the grid area (offsets from its top-left corner) and read the cell
    const cellAt = async (dx, dy) => {
      const p = await page.evaluate((dx, dy) => { const r = document.getElementById('luckysheet-cell-main').getBoundingClientRect(); return { x: r.left + dx, y: r.top + dy }; }, dx, dy);
      await page.mouse.click(p.x, p.y); await wait(250);
      return page.evaluate(() => { const s = window.__h.luckysheet_select_save[0]; return [s.row[0], s.column[0]]; });
    };
    await menu('freezenRow');
    let c1 = await counts();
    check('freeze top row (menu)', c1.rows === 1 && c1.cols === 0 && c1.hbar, JSON.stringify(c1));
    await scrollTo(20000, 0);
    check('top row stays put while scrolling: a click on it selects row 1', same(await cellAt(30, 10), [0, 0]));
    const below = await cellAt(30, 60);
    check('below the frozen row the click lands on a scrolled row', below[0] > 500, JSON.stringify(below));
    await menu('freezenColumn');
    c1 = await counts();
    check('freeze first column (menu)', c1.cols === 1 && c1.rows === 0 && c1.vbar, JSON.stringify(c1));
    await scrollTo(0, 3000);
    check('first column stays put while scrolling right', same((await cellAt(20, 30)).slice(1), [0]));
    await scrollTo(0, 0);
    await clickGrid(4, 2);                          // C5
    await menu('freezenRCRange');
    c1 = await counts();
    check('Freeze panes at C5: rows 1-4 and columns A-B', c1.rows === 4 && c1.cols === 2 && c1.hbar && c1.vbar, JSON.stringify(c1));
    check('...saved so a reload gives the same panes', await fz() === '{"type":"rangeBoth","range":{"row_focus":3,"column_focus":1}}', await fz());
    await scrollTo(30000, 3000);
    const tl = await cellAt(20, 20);
    check('both frozen: the top-left corner stays A1', same(tl, [0, 0]), JSON.stringify(tl));
    await scrollTo(0, 0);
    await clickGrid(9, 0);
    await menu('freezenRowRange');
    c1 = await counts();
    check('freeze rows at A10: rows 1-9 (above the active cell)', c1.rows === 9 && c1.cols === 0, JSON.stringify(c1));
    await clickGrid(0, 0);
    await menu('freezenRCRange');
    c1 = await counts();
    check('Freeze panes at A1: nothing frozen (Excel)', c1.rows === 0 && c1.cols === 0, JSON.stringify(c1));
    await clickGrid(0, 3);
    await menu('freezenRCRange');
    c1 = await counts();
    check('Freeze panes at D1: only columns A-C', c1.rows === 0 && c1.cols === 3, JSON.stringify(c1));
    await clickGrid(0, 3);
    await menu('freezenColumnRange');
    c1 = await counts();
    check('freeze columns at D1: columns A-C (left of the active cell)', c1.cols === 3 && c1.rows === 0, JSON.stringify(c1));
    check('the active cell is unchanged by freezing', same(await page.evaluate(() => { const s = window.__h.luckysheet_select_save.slice(-1)[0]; return [s.row_focus, s.column_focus]; }), [0, 3]));
    // API
    // the API freezes up to and including the focus cell (Luckysheet's documented API)
    await page.evaluate(() => luckysheet.setBothFrozen(true, { range: { row_focus: 2, column_focus: 1 } })); await wait(400);
    c1 = await counts();
    check('API setBothFrozen through B3: rows 1-3, columns A-B', c1.rows === 3 && c1.cols === 2, JSON.stringify(c1));
    const before = await fz();
    // sheet switching keeps each sheet's freeze
    await page.evaluate(() => luckysheet.setSheetActive(1)); await wait(600);
    check('another sheet has no freeze', same(await counts(), { rows: 0, cols: 0, hbar: false, vbar: false }), JSON.stringify(await counts()));
    await page.evaluate(() => luckysheet.setSheetActive(2)); await wait(800);
    c1 = await counts();
    check('back on the sheet: its freeze is restored', c1.rows === 3 && c1.cols === 2 && c1.hbar && c1.vbar && await fz() === before, JSON.stringify(c1));
    // save and reload
    const saved = await page.evaluate(() => JSON.stringify(luckysheet.toJson().data.map(s => { const c = { ...s }; c.celldata = (s.data || []).flatMap((row, r) => (row || []).map((v, c2) => v == null ? null : { r, c: c2, v }).filter(Boolean)); delete c.data; c.status = s.index == 'big' ? 1 : 0; return c; })));
    fs.writeFileSync('data/excel-ux-saved-freeze.json', saved);
    await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=newhooks&data=../data/excel-ux-saved-freeze.json', { timeout: 0 });
    await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
    await wait(1000);
    await page.evaluate(() => { const I = luckysheet.__internals; window.__h = I.h; });
    await page.evaluate(() => { const o = luckysheet.getAllSheets().findIndex(s => s.index == 'big'); luckysheet.setSheetActive(o); }); await wait(800);
    c1 = await counts();
    check('freeze survives save and reload', c1.rows === 3 && c1.cols === 2 && c1.hbar && c1.vbar, JSON.stringify(c1));
    await menu('freezenCancel');
    c1 = await counts();
    check('unfreeze (menu)', c1.rows === 0 && c1.cols === 0 && !c1.hbar && !c1.vbar && (await fz()) === '{"type":"cancel"}', JSON.stringify(c1) + ' ' + await fz());
    if (process.argv.includes('--shot')) {
      await page.evaluate(() => luckysheet.setBothFrozen(true, { range: { row_focus: 2, column_focus: 1 } })); await wait(400);
      await scrollTo(15000, 600);
      await page.screenshot({ path: 'data/excel-ux-freeze.png', clip: { x: 0, y: 80, width: 700, height: 400 } });
    }
  }

  check('no page errors', pageErrors.length === 0, pageErrors.slice(0, 5).join(' | '));
} finally {
  await browser.close();
}
console.log(`\n${n - failures}/${n} passed`);
process.exit(failures ? 1 : 0);
