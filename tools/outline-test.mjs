// Row/column grouping (outline) test in headless Edge: API and mouse on the outline strips,
// nesting, level buttons, undo/redo, rows hidden by the user, insert/delete rows and columns,
// rows and columns together, sheet switch and copy, save (toJson) and reload, and timing on
// 50,000 rows and 600 columns.
//   node tools/serve.mjs                 (in another terminal)
//   node tools/outline-test.mjs [--shot]
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const cellOf = v => v == null ? null : typeof v === 'number' ? { v, m: String(v), ct: { fa: 'General', t: 'n' } } : { v, m: v, ct: { fa: 'General', t: 'g' } };
const sheetOf = (name, index, order, rows, extra = {}) => {
  const celldata = [];
  rows.forEach((row, r) => row.forEach((v, c) => { const cell = cellOf(v); if (cell) celldata.push({ r, c, v: cell }); }));
  return Object.assign({ name, index, order, status: order === 0 ? 1 : 0, row: Math.max(rows.length + 20, 60), column: 26, celldata, config: {} }, extra);
};
const people = [['Employee', 'Department', 'Team', 'Salary']];
for (let i = 1; i <= 30; i++) people.push(['Emp' + i, i <= 15 ? 'IT' : 'HR', 'T' + Math.ceil(i / 5), 1000 + i]);
const big = [['i', 'v']];
for (let i = 0; i < 50000; i++) big.push([i, i % 97]);
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/outline-fixture.json', JSON.stringify([
  sheetOf('People', 0, 0, people),
  sheetOf('Plain', 'plain', 1, [['a'], [1], [2]]),
  // saved by an earlier session: rows 2-4 grouped and collapsed
  sheetOf('Saved', 'saved', 2, people, { config: { rowhidden: { 2: 0, 3: 0, 4: 0 }, outline: { rows: { level: { 2: 1, 3: 1, 4: 1 }, collapsed: [[1, 2, 4]], hidden: { 2: 1, 3: 1, 4: 1 } } } } }),
  sheetOf('Big', 'big', 3, big, { row: 50010, column: 4 }),
  sheetOf('Wide', 'wide', 4, [[...Array(600)].map((_, c) => 'c' + c)], { row: 40, column: 600, config: { columnlen: { 2: 140, 3: 30 } } }),
]));

const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 600000, args: ['--window-size=1400,900'] });
let failures = 0, n = 0;
const check = (name, ok, info = '') => { n++; if (!ok) failures++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 300)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) pageErrors.push('console: ' + m.text().slice(0, 300)); });
  page.on('dialog', d => d.dismiss());
  await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=newhooks&data=../data/outline-fixture.json', { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(800);
  await page.evaluate(() => {
    const I = luckysheet.__internals;
    window.__h = I.h;
    window.__file = name => I.h.luckysheetfile.find(s => s.name === name);
    window.__hidden = () => Object.keys(I.h.config.rowhidden || {}).map(Number).sort((a, b) => a - b);
    window.__groups = () => luckysheet.getOutline().rows.groups.map(g => [g.level, g.start, g.end, g.collapsed ? 'c' : 'o']);
    window.__cgroups = () => luckysheet.getOutline().cols.groups.map(g => [g.level, g.start, g.end, g.collapsed ? 'c' : 'o']);
    window.__chidden = () => Object.keys(I.h.config.colhidden || {}).map(Number).sort((a, b) => a - b);
    // page coordinates in the column strip: level row L, middle of column c
    window.__colStripPoint = (L, c) => {
      const el = document.getElementById('luckysheet-cols-h-c'), rect = el.getBoundingClientRect();
      const vc = I.h.visibledatacolumn, left = c === 0 ? 0 : vc[c - 1];
      return { x: rect.left + (left + vc[c]) / 2 - el.scrollLeft, y: rect.top + (L - 1) * 16 + 9 };
    };
    // page coordinates of a point in the row-header strip: level column L, middle of row r
    window.__stripPoint = (L, r) => {
      const rect = document.getElementById('luckysheet-rows-h').getBoundingClientRect();
      const vr = I.h.visibledatarow, top = r === 0 ? 0 : vr[r - 1];
      const sc = document.getElementById('luckysheet-rows-h').scrollTop;
      return { x: rect.left + (L - 1) * 16 + 9, y: rect.top + (top + vr[r]) / 2 - sc };
    };
  });
  const hidden = () => page.evaluate(() => window.__hidden());
  const groups = () => page.evaluate(() => window.__groups());
  const headerW = () => page.evaluate(() => window.__h.rowHeaderWidth);
  const headerH = () => page.evaluate(() => window.__h.columnHeaderHeight);
  const cgroups = () => page.evaluate(() => window.__cgroups());
  const chidden = () => page.evaluate(() => window.__chidden());
  const clickColStrip = async (L, c) => { const p = await page.evaluate((L, c) => window.__colStripPoint(L, c), L, c); await page.mouse.click(p.x, p.y); await wait(250); };
  const clickStrip = async (L, r) => { const p = await page.evaluate((L, r) => window.__stripPoint(L, r), L, r); await page.mouse.click(p.x, p.y); await wait(250); };
  const key = async (k, mod) => { if (mod) await page.keyboard.down(mod); await page.keyboard.press(k); if (mod) await page.keyboard.up(mod); await wait(1000); };
  const baseW = await headerW();

  // 1. a single group from the API widens the header and shows level buttons
  check('groupRows returns true', await page.evaluate(() => luckysheet.groupRows(1, 3)));
  check('one group', same(await groups(), [[1, 1, 3, 'o']]), JSON.stringify(await groups()));
  check('header widened by the strip', await headerW() === baseW + 34, `${baseW} -> ${await headerW()}`);
  check('level buttons 1 and 2', await page.evaluate(() => [...document.querySelectorAll('#luckysheet-outline-levels [data-outline-level]')].map(b => b.textContent).join(',')) === '1,2');
  check('grid canvas starts after the wider header', await page.evaluate(() => Math.abs(document.getElementById('luckysheet-cell-main').getBoundingClientRect().left - document.getElementById('luckysheet-rows-h').getBoundingClientRect().right) < 4));

  // 2. mouse: the - button sits on the summary row (4); clicking collapses, clicking + expands
  await page.evaluate(() => luckysheet.setRangeShow('C20'));
  await clickStrip(1, 4);
  check('click - collapses rows 1-3', same(await hidden(), [1, 2, 3]), JSON.stringify(await hidden()));
  check('clicking the strip does not select rows', await page.evaluate(() => JSON.stringify(window.__h.luckysheet_select_save[0].row)) === '[19,19]');
  await clickStrip(1, 4);
  check('click + expands', same(await hidden(), []));
  await clickStrip(1, 2);
  check('click on the bracket collapses (Excel)', same(await hidden(), [1, 2, 3]));
  await page.evaluate(() => luckysheet.expandGroup('row', 2));

  // 3. nesting: dept 1-15 > teams 2-5, 7-10 ; second dept 17-29 > team 18-22
  await page.evaluate(() => { luckysheet.clearOutline(); luckysheet.groupRows(1, 15); luckysheet.groupRows(2, 5); luckysheet.groupRows(7, 10); luckysheet.groupRows(17, 29); luckysheet.groupRows(18, 22); });
  check('nested groups', same(await groups(), [[1, 1, 15, 'o'], [2, 2, 5, 'o'], [2, 7, 10, 'o'], [1, 17, 29, 'o'], [2, 18, 22, 'o']]), JSON.stringify(await groups()));
  check('three level buttons', await page.evaluate(() => document.querySelectorAll('#luckysheet-outline-levels [data-outline-level]').length) === 3);
  await clickStrip(2, 6);                                       // - of team 2-5
  check('collapse child 2-5', same(await hidden(), [2, 3, 4, 5]));
  await clickStrip(1, 16);                                      // - of dept 1-15
  check('collapse parent hides all of it', same(await hidden(), [...Array(15)].map((_, i) => i + 1)));
  check('other department untouched', !(await hidden()).includes(18));
  await clickStrip(1, 16);
  check('expand parent keeps the child collapsed', same(await hidden(), [2, 3, 4, 5]), JSON.stringify(await hidden()));

  // 4. level buttons
  await page.click('#luckysheet-outline-levels [data-outline-level="1"]'); await wait(200);
  check('level 1: only the top summaries', same(await hidden(), [...[...Array(15)].map((_, i) => i + 1), ...[...Array(13)].map((_, i) => i + 17)]));
  await page.click('#luckysheet-outline-levels [data-outline-level="2"]'); await wait(200);
  check('level 2', same(await hidden(), [2, 3, 4, 5, 7, 8, 9, 10, 18, 19, 20, 21, 22]), JSON.stringify(await hidden()));
  await page.click('#luckysheet-outline-levels [data-outline-level="3"]'); await wait(200);
  check('level 3: everything', same(await hidden(), []));

  // 5. undo / redo
  await page.evaluate(() => luckysheet.setRangeShow('C20'));
  await page.click('#luckysheet-outline-levels [data-outline-level="1"]'); await wait(200);
  await page.mouse.click(700, 500); await wait(200);
  await key('z', 'Control');
  check('undo of level 1', same(await hidden(), []), JSON.stringify(await hidden()));
  await key('y', 'Control');
  check('redo of level 1', (await hidden()).length === 28);
  await page.evaluate(() => luckysheet.setOutlineLevel('row', 3));
  await page.evaluate(() => luckysheet.groupRows(40, 42));
  await key('z', 'Control');
  check('undo of a new group', !(await groups()).some(g => g[1] === 40));
  await key('y', 'Control');
  check('redo of a new group', (await groups()).some(g => g[1] === 40));
  await page.evaluate(() => luckysheet.ungroupRows(40, 42));

  // 6. rows the user hid stay hidden
  await page.evaluate(() => { luckysheet.hideRow(8, 8); luckysheet.collapseGroup('row', 1, 1); luckysheet.expandGroup('row', 1, 1); });
  check('user-hidden row 8 stays hidden after collapse/expand', (await hidden()).includes(8));
  await page.evaluate(() => { luckysheet.collapseAllGroups('row'); luckysheet.clearOutline('row'); });
  check('clear outline shows only what the outline hid', same(await hidden(), [8]), JSON.stringify(await hidden()));
  check('clear outline removes the strip', await headerW() === baseW);
  check('no level buttons left', await page.evaluate(() => document.querySelectorAll('#luckysheet-outline-levels [data-outline-level]').length) === 0);
  await page.evaluate(() => luckysheet.showRow(8, 8));

  // 7. insert / delete rows
  await page.evaluate(() => { luckysheet.groupRows(1, 10); luckysheet.groupRows(3, 5); });
  await page.evaluate(() => luckysheet.insertRow(4, { number: 2 }));
  check('insert inside nested group: both grow', same(await groups(), [[1, 1, 12, 'o'], [2, 3, 7, 'o']]), JSON.stringify(await groups()));
  await key('z', 'Control');
  check('undo insert restores the groups', same(await groups(), [[1, 1, 10, 'o'], [2, 3, 5, 'o']]), JSON.stringify(await groups()));
  await page.evaluate(() => luckysheet.collapseGroup('row', 3));
  await page.evaluate(() => luckysheet.insertRow(4, { number: 1 }));
  check('row inserted inside a collapsed group is hidden', same(await hidden(), [3, 4, 5, 6]), JSON.stringify(await hidden()));
  await page.evaluate(() => luckysheet.deleteRow(0, 0));
  check('delete above shifts groups up', same(await groups(), [[1, 0, 10, 'o'], [2, 2, 5, 'c']]), JSON.stringify(await groups()));
  check('...and the hidden rows', same(await hidden(), [2, 3, 4, 5]));
  await key('z', 'Control');
  check('undo delete', same(await groups(), [[1, 1, 11, 'o'], [2, 3, 6, 'c']]), JSON.stringify(await groups()));

  // 8. save: the outline is in the sheet config
  const saved = await page.evaluate(() => JSON.stringify(luckysheet.toJson().data[0].config.outline));
  check('toJson has the outline', saved && saved.includes('"rows"'), saved && saved.slice(0, 80));

  // 9. sheet switch: each sheet has its own strip
  const wPeople = await headerW();
  await page.evaluate(() => luckysheet.setSheetActive(1)); await wait(500);
  check('sheet without outline: normal header', await headerW() === baseW, String(await headerW()));
  check('...no level buttons', await page.evaluate(() => document.querySelectorAll('#luckysheet-outline-levels [data-outline-level]').length) === 0);
  await page.evaluate(() => luckysheet.setSheetActive(2)); await wait(500);
  check('saved outline loads collapsed', same(await groups(), [[1, 2, 4, 'c']]) && same(await hidden(), [2, 3, 4]));
  check('saved outline: strip shown', await headerW() === baseW + 34);
  await clickStrip(1, 5);
  check('saved outline: expand by click', same(await hidden(), []));
  await page.evaluate(() => luckysheet.setSheetActive(0)); await wait(500);
  check('back to the first sheet: its strip', await headerW() === wPeople);

  // 10. sheet copy carries the outline
  await page.evaluate(() => luckysheet.setSheetCopy({ targetOrder: 4 })); await wait(800);
  const copyOutline = await page.evaluate(() => { const f = window.__h.luckysheetfile.find(s => /People/.test(s.name) && s.index !== 0); return f && JSON.stringify(f.config.outline && f.config.outline.rows && f.config.outline.rows.level); });
  check('copied sheet has the groups', !!copyOutline && copyOutline.includes('"3":2'), copyOutline);
  await page.evaluate(() => luckysheet.setSheetActive(0)); await wait(500);

  // 11. columns: same behaviour above the column letters
  const baseH = await headerH();
  await page.evaluate(() => { luckysheet.clearOutline(); luckysheet.setRangeShow('A20'); });
  check('groupColumns', await page.evaluate(() => luckysheet.groupColumns(1, 3)));
  check('column strip: header taller', await headerH() === baseH + 34, `${baseH} -> ${await headerH()}`);
  check('row header unchanged by a column outline', await headerW() === baseW);
  check('grid starts below the taller header', await page.evaluate(() => Math.abs(document.getElementById('luckysheet-cell-main').getBoundingClientRect().top - document.getElementById('luckysheet-cols-h-c').getBoundingClientRect().bottom) < 4));
  const widthsBefore = await page.evaluate(() => JSON.stringify(window.__h.config.columnlen || {}));
  await clickColStrip(1, 4);
  check('click - collapses columns B-D', same(await chidden(), [1, 2, 3]), JSON.stringify(await chidden()));
  check('clicking the column strip does not select columns', await page.evaluate(() => JSON.stringify(window.__h.luckysheet_select_save[0].column)) === '[0,0]');
  await clickColStrip(1, 4);
  check('click + expands columns', same(await chidden(), []));
  check('column widths untouched', await page.evaluate(() => JSON.stringify(window.__h.config.columnlen || {})) === widthsBefore);
  await page.evaluate(() => { luckysheet.groupColumns(0, 7); luckysheet.groupColumns(5, 6); });
  check('nested column groups', same(await cgroups(), [[1, 0, 7, 'o'], [2, 1, 3, 'o'], [2, 5, 6, 'o']]), JSON.stringify(await cgroups()));
  await page.click('#luckysheet-outline-levels [data-outline-axis="cols"][data-outline-level="2"]'); await wait(200);
  check('column level 2', same(await chidden(), [1, 2, 3, 5, 6]), JSON.stringify(await chidden()));
  await page.mouse.click(700, 500); await wait(200);
  await key('z', 'Control');
  check('undo column level', same(await chidden(), []));
  await key('y', 'Control');
  check('redo column level', same(await chidden(), [1, 2, 3, 5, 6]));
  await page.evaluate(() => luckysheet.setOutlineLevel('column', 3));
  await page.evaluate(() => luckysheet.insertColumn(2, { number: 2 }));
  check('insert columns inside a group', same(await cgroups(), [[1, 0, 9, 'o'], [2, 1, 5, 'o'], [2, 7, 8, 'o']]), JSON.stringify(await cgroups()));
  await page.evaluate(() => luckysheet.deleteColumn(0, 0));
  check('delete a column shifts column groups', same(await cgroups(), [[1, 0, 8, 'o'], [2, 0, 4, 'o'], [2, 6, 7, 'o']]), JSON.stringify(await cgroups()));
  await key('z', 'Control');
  check('undo column delete', same(await cgroups(), [[1, 0, 9, 'o'], [2, 1, 5, 'o'], [2, 7, 8, 'o']]), JSON.stringify(await cgroups()));
  // rows and columns together
  await page.evaluate(() => { luckysheet.groupRows(1, 5); luckysheet.collapseGroup('row', 1); luckysheet.collapseGroup('column', 7); });
  check('both strips', await headerW() === baseW + 34 && await headerH() === baseH + 50, `${await headerW()} x ${await headerH()}`);
  check('both level button sets', await page.evaluate(() => [...document.querySelectorAll('#luckysheet-outline-levels [data-outline-level]')].map(b => b.dataset.outlineAxis[0] + b.textContent).join(',')) === 'r1,r2,c1,c2,c3');
  check('rows and columns hidden independently', same(await hidden(), [1, 2, 3, 4, 5]) && same(await chidden(), [7, 8]));
  await clickStrip(1, 6);
  check('row click with both strips', same(await hidden(), []));
  if (process.argv.includes('--shot')) await page.screenshot({ path: 'data/outline-both.png', clip: { x: 0, y: 0, width: 700, height: 500 } });
  await page.evaluate(() => luckysheet.clearOutline('column'));
  check('clear columns keeps rows', (await groups()).length === 1 && (await cgroups()).length === 0 && await headerH() === baseH);
  await page.evaluate(() => luckysheet.clearOutline());

  // 12. frozen rows: the strip still works below the frozen part
  await page.evaluate(() => { luckysheet.setHorizontalFrozen(false); });
  await wait(300);
  if (process.argv.includes('--shot')) await page.screenshot({ path: 'data/outline-rows.png', clip: { x: 0, y: 0, width: 500, height: 700 } });
  await page.evaluate(() => luckysheet.cancelFrozen());

  // 13. 50,000 rows, 500 groups of 100 with 50-row inner groups. Each action is timed three
  // times after the page settles (the setup loop leaves a redraw and garbage behind), and the
  // best time is checked, so a garbage collection landing in one call does not fail the test.
  const timeActions = async actions => {
    await wait(1500);
    const out = {};
    for (let rep = 0; rep < 3; rep++) {
      const r = await page.evaluate(names => names.map(([name, code]) => {
        const t0 = performance.now();
        (0, eval)(code);
        return [name, performance.now() - t0];
      }), actions);
      for (const [name, ms] of r) out[name] = Math.min(out[name] ?? Infinity, Math.round(ms));
      await wait(300);
    }
    return out;
  };
  await page.evaluate(() => luckysheet.setSheetActive(3)); await wait(800);
  const tBuild = await page.evaluate(() => {
    const t0 = performance.now();
    for (let b = 0; b < 500; b++) { const s = b * 100 + 1; luckysheet.groupRows(s, s + 97); luckysheet.groupRows(s + 10, s + 59); }
    return Math.round(performance.now() - t0);
  });
  const t = await timeActions([
    ['collapseAll', "luckysheet.collapseAllGroups('row')"],
    ['expandAll', "luckysheet.expandAllGroups('row')"],
    ['level2', "luckysheet.setOutlineLevel('row', 2)"],
    ['one', "luckysheet.collapseGroup('row', 25001, 1); luckysheet.expandGroup('row', 25001, 1)"],
  ]);
  t.group1000 = tBuild;
  t.hidden = await page.evaluate(() => Object.keys(window.__h.config.rowhidden).length);
  check('50k rows: level 2 hides the inner groups', t.hidden === 500 * 50, JSON.stringify(t));
  check('50k rows: collapse all < 100 ms', t.collapseAll < 100, t.collapseAll + ' ms');
  check('50k rows: expand all < 100 ms', t.expandAll < 100, t.expandAll + ' ms');
  check('50k rows: collapse + expand one group < 100 ms', t.one < 100, t.one + ' ms');

  // 14. 600 columns, 60 groups of 10 with inner groups of 4
  await page.evaluate(() => luckysheet.setSheetActive(luckysheet.getAllSheets().findIndex(s => s.name === 'Wide'))); await wait(800);
  await page.evaluate(() => { for (let b = 0; b < 60; b++) { const s = b * 10; luckysheet.groupColumns(s, s + 8); luckysheet.groupColumns(s + 2, s + 5); } });
  const tc = await timeActions([
    ['collapseAll', "luckysheet.collapseAllGroups('column')"],
    ['level2', "luckysheet.setOutlineLevel('column', 2)"],
    ['expandAll', "luckysheet.expandAllGroups('column')"],
  ]);
  tc.widths = await page.evaluate(() => JSON.stringify(window.__h.config.columnlen));
  check('600 columns: collapse/level/expand < 100 ms each', tc.collapseAll < 100 && tc.level2 < 100 && tc.expandAll < 100, JSON.stringify(tc));
  check('600 columns: widths kept', !!tc.widths && tc.widths.includes('"2":140') && tc.widths.includes('"3":30'), tc.widths && tc.widths.slice(0, 60));

  // 15. toolbar menu, right-click menus, shortcuts, protection
  await page.evaluate(() => luckysheet.setSheetActive(0)); await wait(600);
  await page.evaluate(() => { luckysheet.clearOutline(); luckysheet.setRangeShow('A2:D4'); }); await wait(200);
  const menuItems = sel => page.evaluate(sel => [...document.querySelectorAll(sel + ' [data-outline-act]')].filter(e => e.offsetParent !== null).map(e => e.dataset.outlineAct + ':' + e.dataset.outlineAxes + (e.getAttribute('aria-disabled') ? ':off' : ':on')), sel);
  const clickItem = async (sel, act, axes) => { await page.click(`${sel} [data-outline-act="${act}"][data-outline-axes="${axes}"]`); await wait(300); };
  check('toolbar button present', await page.evaluate(() => !!document.getElementById('luckysheet-icon-outline')));
  // at this width the button may sit in the toolbar's "more" panel: open that first, as a user would
  const openOutlineToolbar = async () => {
    const hittable = () => page.evaluate(() => { const e = document.getElementById('luckysheet-icon-outline'), r = e.getBoundingClientRect(); return e.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)); });
    const inMore = !(await hittable());
    if (inMore) { await page.click('#luckysheet-icon-morebtn'); await wait(300); }
    await page.click('#luckysheet-icon-outline'); await wait(300);
  };
  await openOutlineToolbar();
  const tb = await menuItems('#luckysheet-icon-outline-menuButton');
  check('toolbar menu: group on, ungroup/expand/clear off with no outline', tb.includes('group:rows:on') && tb.includes('ungroup:rows:off') && tb.includes('expandAll:rows,cols:off') && tb.includes('clear:rows,cols:off'), tb.join(' '));
  await clickItem('#luckysheet-icon-outline-menuButton', 'group', 'rows');
  check('toolbar Group rows groups the selected rows', same(await groups(), [[1, 1, 3, 'o']]), JSON.stringify(await groups()));
  check('toolbar menu closes', await page.evaluate(() => getComputedStyle(document.getElementById('luckysheet-icon-outline-menuButton')).display === 'none'));
  await openOutlineToolbar();
  const tb2 = await menuItems('#luckysheet-icon-outline-menuButton');
  check('toolbar menu: ungroup rows and collapse now on', tb2.includes('ungroup:rows:on') && tb2.includes('collapse:rows,cols:on') && tb2.includes('ungroup:cols:off'), tb2.join(' '));
  await clickItem('#luckysheet-icon-outline-menuButton', 'collapse', 'rows,cols');
  check('toolbar Collapse group', same(await hidden(), [1, 2, 3]));
  // the toolbar's "more" panel stays open over the top of the grid: close it
  await page.evaluate(() => { const d = document.getElementById('luckysheet-icon-morebtn-div'); d && (d.style.display = 'none'); });
  await page.evaluate(() => luckysheet.expandGroup('row', 2));

  // row header right-click: on the number of row 3 (inside the group)
  const rowHeaderPoint = await page.evaluate(() => { const p = window.__stripPoint(1, 2); return { x: p.x + window.__h.rowHeaderWidth - 15, y: p.y }; });
  await page.mouse.click(rowHeaderPoint.x, rowHeaderPoint.y); await wait(200);
  await page.mouse.click(rowHeaderPoint.x, rowHeaderPoint.y, { button: 'right' }); await wait(400);
  const rm = await menuItems('#luckysheet-rightclick-menu');
  check('row header menu: row items only', rm.length === 7 && rm.every(x => x.includes(':rows:')) && rm.includes('ungroup:rows:on') && rm.includes('collapse:rows:on') && rm.includes('expand:rows:off'), rm.join(' '));
  check('row header menu keeps the engine items', await page.evaluate(() => getComputedStyle(document.getElementById('luckysheet-top-left-add-selected')).display !== 'none'));
  await clickItem('#luckysheet-rightclick-menu', 'collapse', 'rows');
  check('row menu Collapse group', same(await hidden(), [1, 2, 3]), JSON.stringify(await hidden()));
  check('context menu closes', await page.evaluate(() => document.getElementById('luckysheet-rightclick-menu').style.display === 'none'));
  await page.evaluate(() => luckysheet.expandAllGroups());

  // column header right-click on column C
  const colPoint = await page.evaluate(() => { const r = document.getElementById('luckysheet-cols-h-c').getBoundingClientRect(); const vc = window.__h.visibledatacolumn; return { x: r.left + (vc[1] + vc[2]) / 2, y: r.bottom - 8 }; });
  await page.mouse.click(colPoint.x, colPoint.y); await wait(200);
  await page.mouse.click(colPoint.x, colPoint.y, { button: 'right' }); await wait(400);
  const cm = await menuItems('#luckysheet-rightclick-menu');
  check('column header menu: column items', cm.length === 7 && cm.every(x => x.includes(':cols:')) && cm.includes('group:cols:on') && cm.includes('ungroup:cols:off'), cm.join(' '));
  await clickItem('#luckysheet-rightclick-menu', 'group', 'cols');
  check('column menu Group columns groups column C', same(await cgroups(), [[1, 2, 2, 'o']]), JSON.stringify(await cgroups()));

  // cell right-click
  await page.evaluate(() => luckysheet.setRangeShow('B10:C12')); await wait(200);
  const cellPoint = await page.evaluate(() => { const r = document.getElementById('luckysheet-cell-main').getBoundingClientRect(); const vc = window.__h.visibledatacolumn, vr = window.__h.visibledatarow; return { x: r.left + (vc[1] + vc[2]) / 2 - 2, y: r.top + (vr[9] + vr[10]) / 2 }; });
  await page.mouse.click(cellPoint.x, cellPoint.y, { button: 'right' }); await wait(400);
  const ce = await menuItems('#luckysheet-rightclick-menu');
  check('cell menu: group/ungroup rows and columns (column C is grouped)', same(ce, ['group:rows:on', 'group:cols:on', 'ungroup:rows:off', 'ungroup:cols:on']), ce.join(' '));
  await page.keyboard.press('Escape'); await page.mouse.click(700, 600); await wait(200);
  await page.evaluate(() => { document.getElementById('luckysheet-rightclick-menu').style.display = 'none'; });

  // shortcuts
  await page.evaluate(() => { luckysheet.clearOutline(); luckysheet.setRangeShow('A6:B8'); }); await wait(200);
  await page.keyboard.down('Alt'); await page.keyboard.down('Shift'); await page.keyboard.press('ArrowRight'); await page.keyboard.up('Shift'); await page.keyboard.up('Alt'); await wait(300);
  check('Alt+Shift+Right groups the selected rows', same(await groups(), [[1, 5, 7, 'o']]), JSON.stringify(await groups()));
  check('...and does not move the selection', await page.evaluate(() => JSON.stringify(window.__h.luckysheet_select_save[0].row)) === '[5,7]');
  await page.keyboard.down('Alt'); await page.keyboard.down('Shift'); await page.keyboard.press('ArrowLeft'); await page.keyboard.up('Shift'); await page.keyboard.up('Alt'); await wait(300);
  check('Alt+Shift+Left ungroups', same(await groups(), []));
  await page.evaluate(() => { const rows = window.__h.flowdata.length; window.__h.luckysheet_select_save = [{ row: [0, rows - 1], column: [3, 4], row_focus: 0, column_focus: 3 }]; });
  await page.keyboard.down('Alt'); await page.keyboard.down('Shift'); await page.keyboard.press('ArrowRight'); await page.keyboard.up('Shift'); await page.keyboard.up('Alt'); await wait(300);
  check('Alt+Shift+Right on whole columns groups columns', same(await cgroups(), [[1, 3, 4, 'o']]), JSON.stringify(await cgroups()));
  await page.evaluate(() => luckysheet.clearOutline());

  // protection: formatting rows not allowed -> no grouping
  const prot = await page.evaluate(() => {
    const f = window.__file('People');
    f.config.authority = { sheet: 1, formatRows: 0, formatColumns: 1, hintText: 'protected' };
    window.__h.config = f.config;
    const r = luckysheet.groupRows(1, 2), c = luckysheet.groupColumns(1, 2);
    delete f.config.authority;
    const out = { rows: r, cols: c, groups: luckysheet.getOutline() };
    luckysheet.clearOutline();
    return { rows: out.rows, cols: out.cols, nRows: out.groups.rows.groups.length, nCols: out.groups.cols.groups.length };
  });
  check('protected sheet: rows refused, columns allowed', prot.rows === false && prot.nRows === 0 && prot.cols === true && prot.nCols === 1, JSON.stringify(prot));
  check('protected sheet: the protection message is shown', await page.evaluate(() => !!document.getElementById('luckysheet-info') && getComputedStyle(document.getElementById('luckysheet-modal-dialog-mask')).display !== 'none'));
  // close it as a user would (its close button)
  await page.evaluate(() => { const b = document.querySelector('#luckysheet-info .luckysheet-model-close-btn, #luckysheet-info .luckysheet-modal-dialog-title-close'); b ? b.click() : ($('#luckysheet-info').remove(), $('#luckysheet-modal-dialog-mask').hide()); });
  await wait(200);

  // 16. with other features: data integrity, filter, sort, merge, formulas, zoom, Excel export
  await page.evaluate(() => { luckysheet.setSheetActive(0); luckysheet.clearOutline(); }); await wait(500);
  // data integrity: cell values, formulas and formats are never touched by grouping
  await page.evaluate(() => { luckysheet.setCellValue(31, 3, '=SUM(D2:D11)'); luckysheet.setCellFormat(3, 0, 'bl', 1); });
  await wait(300);
  const cellsBefore = await page.evaluate(() => JSON.stringify(window.__h.flowdata));
  // (an empty {} and a missing map mean the same; the engine's layout refresh creates empty ones)
  const cfgKeys = () => page.evaluate(() => { const c = window.__h.config, v = o => o && Object.keys(o).length ? o : null; return JSON.stringify({ merge: v(c.merge), rowlen: v(c.rowlen), columnlen: v(c.columnlen), borderInfo: v(c.borderInfo) }); });
  const cfgBefore = await cfgKeys();
  await page.evaluate(() => { luckysheet.groupRows(1, 10); luckysheet.groupRows(3, 5); luckysheet.groupColumns(1, 2); luckysheet.collapseAllGroups(); luckysheet.setOutlineLevel('row', 2); luckysheet.expandAllGroups(); luckysheet.ungroupRows(3, 5); luckysheet.clearOutline(); });
  await wait(300);
  check('grouping leaves every cell (value, formula, format) unchanged', await page.evaluate(() => JSON.stringify(window.__h.flowdata)) === cellsBefore);
  const cfgAfter = await cfgKeys();
  check('grouping leaves merges, row heights, column widths and borders unchanged', cfgAfter === cfgBefore, cfgBefore === cfgAfter ? '' : cfgBefore.slice(0, 200) + ' => ' + cfgAfter.slice(0, 200));
  const sumCheck = await page.evaluate(() => { const before = luckysheet.getCellValue(31, 3); luckysheet.groupRows(1, 10); luckysheet.collapseGroup('row', 1); const v = luckysheet.getCellValue(31, 3); luckysheet.clearOutline(); return { before, v }; });
  check('SUM over a collapsed range keeps its value', sumCheck.v === sumCheck.before && typeof sumCheck.v === 'number', JSON.stringify(sumCheck));

  // filter: rows the filter hides stay hidden, rows of collapsed groups stay hidden when the filter changes
  await page.evaluate(() => { luckysheet.groupRows(1, 10); luckysheet.collapseGroup('row', 1); luckysheet.setRangeFilter('open', { range: 'A1:D31' }); });
  await wait(500);
  const optB = await page.evaluate(() => { const all = document.querySelectorAll('#luckysheet-filter-options-sheet0 .luckysheet-filter-options'); const o = all[1]; const r = o.getBoundingClientRect(); const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { x: r.x + r.width / 2, y: r.y + r.height / 2, n: all.length, hit: t ? (t.id || t.className) + ' < ' + (t.parentElement && (t.parentElement.id || t.parentElement.className)) : null }; });
  await page.mouse.click(optB.x, optB.y); await wait(800);
  const fm = await page.evaluate(() => { const m = document.getElementById('luckysheet-filter-menu'); return m ? getComputedStyle(m).display + ' ' + document.querySelectorAll('#luckysheet-filter-byvalue-select .textBox').length : 'none'; });
  check('filter menu opens', fm.startsWith('block'), fm + ' at ' + JSON.stringify(optB));
  await page.evaluate(() => { const b = [...document.querySelectorAll('#luckysheet-filter-byvalue-select .textBox')].find(e => e.getAttribute('title') === 'HR'); b && b.click(); });
  await wait(200);
  await page.click('#luckysheet-filter-confirm'); await wait(600);
  // HR rows inside the filter range A1:D31
  const hrRows = await page.evaluate(() => { const out = []; for (let r = 1; r <= 30; r++) luckysheet.getCellValue(r, 1) === 'HR' && out.push(r); return out; });
  check('filter applied while a group is collapsed: both hidden', same(await hidden(), [...[...Array(10)].map((_, i) => i + 1), ...hrRows]), JSON.stringify(await hidden()));
  await page.evaluate(() => luckysheet.expandGroup('row', 1));
  check('expanding shows the group but not the filtered rows', same(await hidden(), hrRows), JSON.stringify(await hidden()));
  await page.evaluate(() => luckysheet.collapseGroup('row', 1));
  await page.evaluate(() => document.getElementById('luckysheet-filter-initial').click()); await wait(500);
  check('clearing the filter keeps the collapsed group hidden', same(await hidden(), [...Array(10)].map((_, i) => i + 1)), JSON.stringify(await hidden()));
  await page.evaluate(() => { luckysheet.setRangeFilter('close', { range: 'A1:D31' }); luckysheet.clearOutline(); }); await wait(300);
  check('after clear outline nothing is hidden', same(await hidden(), []), JSON.stringify(await hidden()));

  // sort inside a group (on the untouched "Saved" sheet): data moves, the outline stays on its rows (Excel)
  await page.evaluate(() => luckysheet.setSheetActive(luckysheet.getAllSheets().findIndex(s => s.name === 'Saved'))); await wait(500);
  const sortRes = await page.evaluate(() => {
    const before = JSON.stringify(luckysheet.getOutline().rows);
    luckysheet.setRangeSort('desc', { range: 'A2:D11' });
    const names = []; for (let r = 1; r <= 10; r++) names.push(String(luckysheet.getCellValue(r, 0)));
    const after = JSON.stringify(luckysheet.getOutline().rows);
    luckysheet.setRangeSort('asc', { range: 'A2:D11' });
    return { names, same: before === after, groups: after };
  });
  check('sort inside a group: rows sorted, outline unchanged', sortRes.same && sortRes.names.every((x, i) => i === 0 || sortRes.names[i - 1] >= x), JSON.stringify(sortRes).slice(0, 200));
  await page.evaluate(() => luckysheet.setSheetActive(0)); await wait(500);

  // merged cells inside a group
  await page.evaluate(() => { luckysheet.setRangeMerge('all', { range: 'E3:F4' }); luckysheet.groupRows(1, 10); luckysheet.collapseGroup('row', 1); luckysheet.expandGroup('row', 1); }); await wait(300);
  check('merged cells inside a group survive collapse/expand', await page.evaluate(() => JSON.stringify(window.__h.config.merge)).then(m => m.includes('"2_4"')));
  await page.evaluate(() => { luckysheet.cancelRangeMerge({ range: 'E3:F4' }); luckysheet.clearOutline(); }); await wait(300);

  // zoom: the strip keeps its size; clicks still hit the buttons
  await page.evaluate(() => { luckysheet.groupRows(1, 3); luckysheet.setSheetZoom(1.5); }); await wait(800);
  check('zoom 150%: strip width unchanged', await page.evaluate(() => window.__h.rowHeaderWidth - window.__h.zoomRatio * 46) === 34);
  await clickStrip(1, 4);
  check('zoom 150%: click - collapses', same(await hidden(), [1, 2, 3]), JSON.stringify(await hidden()));
  await clickStrip(1, 4);
  await page.evaluate(() => { luckysheet.setSheetZoom(1); luckysheet.clearOutline(); }); await wait(800);

  // Excel export: outline levels on rows and columns
  await page.addScriptTag({ url: '/lib/luckysheet/js/exceljs.min.js' });
  const xl = await page.evaluate(async () => {
    luckysheet.groupRows(1, 10); luckysheet.groupRows(3, 5); luckysheet.collapseGroup('row', 3); luckysheet.groupColumns(1, 2);
    const wb = new ExcelJS.Workbook(), ws = wb.addWorksheet('People');
    // the exporters write the cells first; ExcelJS only writes rows that have cells
    for (let r = 1; r <= 14; r++) ws.getCell(r, 1).value = r;
    luckysheet.__internals.outline.exportExcel(ws, window.__file('People'));
    const buf = await wb.xlsx.writeBuffer();
    const wb2 = new ExcelJS.Workbook(); await wb2.xlsx.load(buf);
    const w2 = wb2.getWorksheet('People');
    const out = { r2: w2.getRow(2).outlineLevel, r4: w2.getRow(4).outlineLevel, r12: w2.getRow(12).outlineLevel, cB: w2.getColumn(2).outlineLevel, cD: w2.getColumn(4).outlineLevel, maxRow: w2.properties.outlineLevelRow, maxCol: w2.properties.outlineLevelCol };
    luckysheet.clearOutline();
    return out;
  });
  check('Excel export: row and column outline levels survive a round trip', xl.r2 === 1 && xl.r4 === 2 && !xl.r12 && xl.cB === 1 && !xl.cD && xl.maxRow === 2 && xl.maxCol === 1, JSON.stringify(xl));

  check('no page errors', pageErrors.length === 0, pageErrors.slice(0, 5).join(' | '));
} finally {
  await browser.close();
}
console.log(`\n${n - failures}/${n} passed`);
process.exit(failures ? 1 : 0);
