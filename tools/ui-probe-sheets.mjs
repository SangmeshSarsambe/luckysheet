// Probe on the test fixture: delete a sheet, then undo (API and Ctrl+Z); and typing into
// a cell right after a tab rename. Reports sheets, history and key values at each point.
// Usage: node tools/ui-probe-sheets.mjs <newhooks|orighooks>
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const engine = process.argv[2] || 'newhooks';
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', args: ['--window-size=1600,900'] });
const wait = ms => new Promise(r => setTimeout(r, ms));
async function open() {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900 });
  page.on('pageerror', e => console.log('   PAGE ERROR:', String(e.stack || e.message).split('\n').slice(0, 4).join(' | ')));
  page.on('dialog', d => { console.log('   DIALOG:', d.message().slice(0, 100)); d.dismiss(); });
  await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}&data=../test/fixtures/structure.json`);
  await page.waitForFunction('window.__t && window.__t.ready === true', { polling: 100 });
  await wait(800);
  await page.evaluate(() => {
    const I = luckysheet.__internals;
    window.__order = n => I.h.luckysheetfile.findIndex(s => s.name === n);
    window.__go = n => luckysheet.setSheetActive(window.__order(n));
    window.__info = () => ({ sheets: I.h.luckysheetfile.map(s => s.name + (s.hide ? '(hidden)' : '')).join(','), active: (I.h.luckysheetfile.find(s => s.index === I.h.currentSheetIndex) || {}).name, history: I.h.jfredo.map(e => e.type).join(',') + ' / ' + I.h.jfundo.length, mainA1: (I.h.luckysheetfile.find(s => s.name === 'Main').data[0][0] || {}).v, mainSum: I.h.luckysheetfile.find(s => s.name === 'Main').data[0][2].v });
  });
  for (const s of ['Data', 'Extra', 'Main']) { await page.evaluate(x => window.__go(x), s); await wait(300); }
  return page;
}
const show = async (page, label) => console.log(label.padEnd(40), JSON.stringify(await page.evaluate(() => window.__info())));
const pos = (page, r, c) => page.evaluate((r, c) => {
  const I = luckysheet.__internals, vr = I.h.visibledatarow, vc = I.h.visibledatacolumn;
  const rows = document.getElementById('luckysheet-rows-h').getBoundingClientRect(), cols = document.getElementById('luckysheet-cols-h-c').getBoundingClientRect();
  return { x: cols.left + ((c > 0 ? vc[c - 1] : 0) + vc[c]) / 2, y: rows.top + ((r > 0 ? vr[r - 1] : 0) + vr[r]) / 2 };
}, r, c);
try {
  console.log('--- delete a sheet, undo through the API');
  let page = await open();
  await show(page, 'start');
  await page.evaluate(() => luckysheet.setSheetDelete({ order: window.__order('Extra') })); await wait(900);
  await show(page, 'after deleting Extra');
  await page.evaluate(() => luckysheet.undo()); await wait(900);
  await show(page, 'after luckysheet.undo()');
  await page.close();

  console.log('--- delete a sheet, go to Main, click a cell, Ctrl+Z');
  page = await open();
  await page.evaluate(() => luckysheet.setSheetDelete({ order: window.__order('Extra') })); await wait(900);
  await show(page, 'after deleting Extra');
  await page.evaluate(() => window.__go('Main')); await wait(500);
  await show(page, 'after switching to Main');
  const p = await pos(page, 30, 12); await page.mouse.click(p.x, p.y); await page.keyboard.press('Escape'); await wait(200);
  await show(page, 'after clicking a cell');
  await page.keyboard.down('Control'); await page.keyboard.press('z'); await page.keyboard.up('Control'); await wait(900);
  await show(page, 'after Ctrl+Z');
  await page.close();

  console.log('--- rename a tab with Enter, then type into Main!A1');
  page = await open();
  const sel = await page.evaluate(() => { const sh = luckysheet.__internals.h.luckysheetfile.find(s => s.name === 'Data'); return '#luckysheet-sheets-item' + sh.index + ' .luckysheet-sheets-item-name'; });
  await page.click(sel); await wait(400);
  await page.$eval(sel, e => e.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))); await wait(300);
  await page.keyboard.down('Control'); await page.keyboard.press('a'); await page.keyboard.up('Control');
  await page.keyboard.type('Info', { delay: 20 }); await page.keyboard.press('Enter'); await wait(800);
  await show(page, 'after rename');
  console.log('   go Main returned:', await page.evaluate(() => { try { const r = window.__go('Main'); return typeof r === 'object' ? 'sheet ' + r.name : String(r); } catch (e) { return 'THROW ' + e.message; } })); await wait(500);
  await show(page, 'after setSheetActive(Main)');
  const a1 = await pos(page, 0, 0); await page.mouse.click(a1.x, a1.y); await wait(200);
  console.log('   focus:', await page.evaluate(() => document.activeElement && (document.activeElement.id || document.activeElement.className)), ' editing tab:', await page.$eval(sel, e => e.getAttribute('contenteditable')));
  await page.keyboard.type('11', { delay: 20 }); await page.keyboard.press('Enter'); await wait(700);
  await show(page, 'after typing 11 into A1');
  await page.close();
} finally { await browser.close(); }
