// UI-level test in headless Edge on test/fixtures/structure.json: real mouse clicks,
// typing, Ctrl+Z / Ctrl+Y, right-click row/column header menus, the "+" sheet button,
// tab rename by double-click, and undo of sheet add/copy/delete.
//   node tools/serve.mjs                (in another terminal)
//   node tools/ui-test.mjs [newhooks|orighooks]
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const engine = process.argv[2] || 'newhooks';
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 600000, args: ['--window-size=1600,900'] });
let failures = 0, n = 0;
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900 });
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 200)));
  const dialogs = [];
  page.on('dialog', d => { dialogs.push(d.message().split(/\r?\n/)[0].slice(0, 90)); d.dismiss(); });
  await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}&data=../test/fixtures/structure.json`, { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 120000, polling: 100 });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(800);
  await page.evaluate(() => {
    const I = luckysheet.__internals;
    const files = () => I.h.luckysheetfile;
    window.__order = name => files().findIndex(s => s.name === name);
    window.__go = name => luckysheet.setSheetActive(window.__order(name));
    window.__state = () => {
      const st = {};
      for (const sh of files()) {
        const data = sh.data;
        if (!Array.isArray(data) || !data.length) continue;
        for (let r = 0; r < data.length; r++) { const row = data[r]; if (!row) continue; for (let c = 1; c < row.length; c++) {
          const lab = row[c];
          if (lab && typeof lab.v === 'string' && /^[a-z_0-9]+$/.test(lab.v) && lab.f == null) {
            const cell = row[c - 1], v = cell == null ? null : cell.v;
            st[sh.name + '.' + lab.v] = { f: cell == null ? null : (cell.f == null ? null : cell.f), v: typeof v === 'number' ? Math.round(v * 1e6) / 1e6 : (v === undefined ? null : v) };
          }
        } }
      }
      st['#sheets'] = files().filter(s => !s.hide).map(s => s.name).join(',');
      st['#history'] = I.h.jfredo.map(e => e.type).join(',') + ' | redo: ' + I.h.jfundo.map(e => e.type).join(',');
      return st;
    };
    // screen position of a cell / row header / column header on the active sheet (no scrolling)
    window.__pos = (kind, r, c) => {
      const vr = I.h.visibledatarow, vc = I.h.visibledatacolumn;
      const top = r > 0 ? vr[r - 1] : 0, bottom = vr[r];
      const left = c > 0 ? vc[c - 1] : 0, right = vc[c];
      const rows = document.getElementById('luckysheet-rows-h').getBoundingClientRect();
      const cols = document.getElementById('luckysheet-cols-h-c').getBoundingClientRect();
      if (kind === 'row') return { x: rows.left + rows.width / 2, y: rows.top + (top + bottom) / 2 };
      if (kind === 'col') return { x: cols.left + (left + right) / 2, y: cols.top + cols.height / 2 };
      return { x: cols.left + (left + right) / 2, y: rows.top + (top + bottom) / 2 };
    };
  });
  for (const s of ['Data', 'Extra', 'Main']) { await page.evaluate(x => window.__go(x), s); await wait(300); }

  const pos = (k, r, c) => page.evaluate((k, r, c) => window.__pos(k, r, c), k, r, c);
  const clickCell = async (r, c) => { const p = await pos('cell', r, c); await page.mouse.click(p.x, p.y); await wait(150); };
  const typeInto = async (r, c, text) => { await clickCell(r, c); await page.keyboard.type(String(text), { delay: 15 }); await page.keyboard.press('Enter'); await wait(500); };
  const key = async combo => { const fp = await pos('cell', 30, 12); await page.mouse.click(fp.x, fp.y); await page.keyboard.press('Escape'); await wait(150); await page.keyboard.down('Control'); await page.keyboard.press(combo); await page.keyboard.up('Control'); await wait(700); };
  const headerMenu = async (kind, i, itemId, count) => {
    const p = await pos(kind, i, i);
    await page.mouse.click(p.x, p.y);            // select the whole row/column
    await wait(150);
    await page.mouse.click(p.x, p.y, { button: 'right' });
    await wait(300);
    if (count == null) count = 1;
    await page.evaluate((id, nn) => { const inp = document.querySelector('#' + id + ' input'); if (inp) inp.value = String(nn); }, itemId, count);
    await page.evaluate(id => { const el = document.getElementById(id); if (!el || el.offsetParent === null) throw new Error('menu item not visible: ' + id); }, itemId);
    await page.click('#' + itemId + ' .luckysheet-cols-menuitem-content');
    await wait(900);
  };

  async function check(name, action, expect, wantAlert) {
    let error = null;
    dialogs.length = 0;
    try { await action(); } catch (e) { error = String(e.message).split('\n')[0].slice(0, 160); }
    await wait(300);
    const state = await page.evaluate(() => window.__state());
    const wrong = [];
    for (const [k, v] of Object.entries(expect || {})) { const got = k === '#sheets' ? state[k] : (state[k] ? state[k].v : undefined); if (JSON.stringify(got) !== JSON.stringify(v)) wrong.push(`${k}: expected ${JSON.stringify(v)}, got ${JSON.stringify(got)}${state[k] && state[k].f ? '  ' + state[k].f : ''}`); }
    const errs = pageErrors.splice(0);
    if (wantAlert && !dialogs.some(d => d.indexOf(wantAlert) > -1)) wrong.push('expected an alert containing "' + wantAlert + '", got ' + JSON.stringify(dialogs));
    if (!wantAlert && dialogs.length) wrong.push('unexpected alert: ' + JSON.stringify(dialogs));
    failures += wrong.length + (error ? 1 : 0) + errs.length;
    console.log(`${String(n++).padStart(2)} ${name.padEnd(52)} ${error ? 'ERROR ' + error : wrong.length ? 'WRONG (' + wrong.length + ')' : 'ok'}${errs.length ? '  page errors: ' + errs.join(' | ') : ''}`);
    wrong.slice(0, 8).forEach(w => console.log('      ' + w));
    if (wrong.length) console.log('      history: ' + state['#history']);
  }

  const BASE = { 'Main.sum': 55, 'Main.a5x2': 10, 'Main.sumcol': 55, 'Main.cross': 103, 'Main.vlookup': 30, 'Main.sumifs': 400, 'Main.last': 10, 'Main.chain': 65, 'Main.index': 4, 'Main.count': 10, 'Main.sumb': 550, 'Main.mixed': 9, 'Main.avg': 5.5, 'Data.d_sum': 55, 'Data.d_a5': 5, 'Data.d_twice': 110, 'Data.d_mix': 665, 'Data.d_vlookup': 70, 'Extra.x_both': 110, 'Extra.x_data': 200, 'Extra.x_ratio': 5.5, '#sheets': 'Main,Data,Extra' };
  const A3_100 = { ...BASE, 'Main.sum': 152, 'Main.sumcol': 152, 'Main.cross': 200, 'Main.chain': 162, 'Main.mixed': 106, 'Main.count': 10, 'Main.avg': 15.2, 'Main.vlookup': '#N/A', 'Main.sumifs': 430, 'Data.d_sum': 152, 'Data.d_twice': 304, 'Data.d_mix': 762, 'Extra.x_both': 304 };
  const INS3 = { ...BASE, 'Main.index': 3 };
  const INS3_100 = { ...INS3, 'Main.sum': 155, 'Main.sumcol': 155, 'Main.chain': 165, 'Main.count': 11, 'Main.avg': Math.round(155 / 11 * 1e6) / 1e6, 'Data.d_sum': 155, 'Data.d_twice': 310, 'Data.d_mix': 765, 'Extra.x_both': 310 };

  await check('initial', async () => {}, BASE);
  // ---- typing, Ctrl+Z / Ctrl+Y ----
  await check('type 100 into A3', () => typeInto(2, 0, 100), A3_100);
  await check('Ctrl+Z', () => key('z'), BASE);
  await check('Ctrl+Y', () => key('y'), A3_100);
  await check('Ctrl+Z', () => key('z'), BASE);
  await check('type a formula into J1: =C1*2', async () => { await typeInto(0, 9, '=C1*2'); }, BASE);
  await check('  ... its value', async () => {}, {});
  const f1 = await page.evaluate(() => luckysheet.__internals.h.luckysheetfile[window.__order('Main')].data[0][9]);
  if (!f1 || f1.v !== 110) { failures++; console.log('      J1 expected 110, got ' + JSON.stringify(f1 && f1.v)); }
  await check('Ctrl+Z removes the formula', () => key('z'), BASE);
  // ---- right-click row header menu ----
  await check('right-click row 3 > insert above', () => headerMenu('row', 2, 'luckysheet-top-left-add-selected'), INS3);
  await check('type 100 into the new A3', () => typeInto(2, 0, 100), INS3_100);
  await check('Ctrl+Z (the typing)', () => key('z'), INS3);
  await check('Ctrl+Z (the insert)', () => key('z'), BASE);
  await check('Ctrl+Y (the insert again)', () => key('y'), INS3);
  await check('right-click row 3 > delete is refused (inside SUM ranges)', () => headerMenu('row', 2, 'luckysheet-del-selected'), INS3, 'Cannot delete');
  await check('Ctrl+Z (the insert)', () => key('z'), BASE);
  await check('right-click row 2 > insert 2 below', () => headerMenu('row', 1, 'luckysheet-bottom-right-add-selected', 2), { ...BASE, 'Main.index': 0 });
  await check('Ctrl+Z', () => key('z'), BASE);
  await check('right-click row 5 > delete is refused (referenced)', () => headerMenu('row', 4, 'luckysheet-del-selected'), BASE, 'Cannot delete');
  await check('right-click row 20 > insert 3 above', () => headerMenu('row', 19, 'luckysheet-top-left-add-selected', 3), BASE);
  await check('right-click row 21 > delete (unreferenced)', () => headerMenu('row', 20, 'luckysheet-del-selected'), BASE);
  await check('Ctrl+Z (the delete)', () => key('z'), BASE);
  await check('Ctrl+Z (the insert)', () => key('z'), BASE);
  await check('Ctrl+Y (the insert again)', () => key('y'), BASE);
  await check('Ctrl+Z', () => key('z'), BASE);
  // ---- right-click column header menu ----
  await check('right-click column A > insert left', () => headerMenu('col', 0, 'luckysheet-top-left-add-selected'), BASE);
  await check('type 7 into old A1 (now B1)', () => typeInto(0, 1, 7), { 'Main.sum': 61, 'Data.d_sum': 61, 'Extra.x_both': 122 });
  await check('Ctrl+Z twice', async () => { await key('z'); await key('z'); }, BASE);
  await check('right-click column B > delete is refused (referenced)', () => headerMenu('col', 1, 'luckysheet-del-selected'), BASE, 'Cannot delete');
  await check('right-click column H > insert right', () => headerMenu('col', 7, 'luckysheet-bottom-right-add-selected'), BASE);
  await check('right-click column I > delete (unreferenced)', () => headerMenu('col', 8, 'luckysheet-del-selected'), BASE);
  await check('Ctrl+Z twice', async () => { await key('z'); await key('z'); }, BASE);
  // ---- sheets ----
  await check('click the + button (add sheet)', async () => { await page.click('#luckysheet-sheets-add'); await wait(900); }, { 'Main.sum': 55 });
  const added = await page.evaluate(() => luckysheet.__internals.h.luckysheetfile.length);
  if (added !== 4) { failures++; console.log('      expected 4 sheets, got ' + added); }
  await check('Ctrl+Z removes the added sheet', () => key('z'), BASE);
  await check('rename Data by double-clicking the tab', async () => {
    const sel = await page.evaluate(() => { const sh = luckysheet.__internals.h.luckysheetfile.find(s => s.name === 'Data'); return '#luckysheet-sheets-item' + sh.index + ' .luckysheet-sheets-item-name'; });
    await page.click(sel); await wait(400);
    await page.$eval(sel, e => e.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))); await wait(300);
    await page.keyboard.down('Control'); await page.keyboard.press('a'); await page.keyboard.up('Control');
    await page.keyboard.type('Info', { delay: 20 });
    await page.keyboard.press('Enter'); await wait(800);
  }, { 'Main.cross': 103, 'Info.d_sum': 55, 'Extra.x_ratio': 5.5, '#sheets': 'Main,Info,Extra' });
  const crossF = await page.evaluate(() => window.__state()['Main.cross'].f);
  if (!/'?Info'?!A1/.test(crossF)) { failures++; console.log('      Main.cross formula not renamed: ' + crossF); }
  await check('go to Main, type 11 into A1', async () => { await page.evaluate(() => window.__go('Main')); await wait(500); await typeInto(0, 0, 11); }, { 'Main.sum': 65, 'Info.d_sum': 65, 'Extra.x_both': 130 });
  await check('Ctrl+Z (the typing)', () => key('z'), { 'Main.sum': 55, 'Info.d_sum': 55 });
  await check('Ctrl+Z (the rename)', () => key('z'), BASE);
  await check('rename to a name that already exists is refused', async () => {
    const sel = await page.evaluate(() => { const sh = luckysheet.__internals.h.luckysheetfile.find(s => s.name === 'Data'); return '#luckysheet-sheets-item' + sh.index + ' .luckysheet-sheets-item-name'; });
    await page.click(sel); await wait(400);
    await page.$eval(sel, e => e.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))); await wait(300);
    await page.keyboard.down('Control'); await page.keyboard.press('a'); await page.keyboard.up('Control');
    await page.keyboard.type('Extra', { delay: 20 });
    await page.keyboard.press('Enter'); await wait(800);
    // the refusal is shown in a message box; close it like a user would
    const msg = await page.evaluate(() => { const b = [...document.querySelectorAll('.luckysheet-model-close-btn')].find(x => x.offsetParent !== null); const t = b ? (b.closest('.luckysheet-modal-dialog') || {}).textContent : null; b && b.click(); return t; });
    if (!msg) { failures++; console.log('      expected a message about the duplicate name'); } else console.log('      message shown: ' + msg.replace(/s+/g, ' ').trim().slice(0, 80));
    await wait(400);
    await page.evaluate(() => window.__go('Main')); await wait(400);
  }, BASE);
  await check('delete sheet Extra (API)', async () => { await page.evaluate(() => luckysheet.setSheetDelete({ order: window.__order('Extra') })); await wait(900); }, { 'Main.sum': 55, '#sheets': 'Main,Data' });
  await check('Ctrl+Z restores Extra', async () => { await page.evaluate(() => window.__go('Main')); await wait(400); await key('z'); await wait(500); }, { '#sheets': 'Main,Data,Extra' });
  await check('Extra still follows Main after the restore', async () => { await page.evaluate(() => window.__go('Main')); await wait(400); await typeInto(0, 0, 21); }, { 'Main.sum': 75, 'Extra.x_both': 150, 'Data.d_sum': 75 });
  await check('Ctrl+Z', () => key('z'), BASE);
  await check('delete sheet Data (others read it)', async () => { await page.evaluate(() => luckysheet.setSheetDelete({ order: window.__order('Data') })); await wait(900); }, { '#sheets': 'Main,Extra' });
  await check('Ctrl+Z restores Data and the values that read it', async () => { await page.evaluate(() => window.__go('Main')); await wait(400); await key('z'); await wait(800); }, BASE);
  await check('copy Main (API), Ctrl+Z removes the copy', async () => { await page.evaluate(() => luckysheet.setSheetCopy({ order: window.__order('Main') })); await wait(1000); await page.evaluate(() => window.__go('Main')); await wait(400); await key('z'); }, BASE);
  await check('final: type into A1, values follow everywhere', async () => { await page.evaluate(() => window.__go('Main')); await wait(400); await typeInto(0, 0, 2); }, { 'Main.sum': 56, 'Main.cross': 103, 'Data.d_sum': 56, 'Extra.x_both': 112 });
} finally { await browser.close(); }
console.log(failures ? `\n${engine}: ${failures} problem(s)` : `\n${engine}: every UI step is right`);
