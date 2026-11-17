// Small UI probe on the test fixture: double-click a sheet tab, type a new name, press
// Enter, and report what happened to the sheet name, the formulas and the undo stack.
// Usage: node tools/ui-probe.mjs <newhooks|orighooks> [newName]
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const [engine = 'newhooks', newName = 'Info'] = process.argv.slice(2);
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', args: ['--window-size=1600,900'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900 });
  const dialogs = [];
  page.on('dialog', d => { dialogs.push(d.message().slice(0, 120)); d.dismiss(); });
  page.on('pageerror', e => console.log('pageerror', e.message));
  await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}&data=../test/fixtures/structure.json`);
  await page.waitForFunction('window.__t && window.__t.ready === true', { polling: 100 });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(800);
  const info = () => page.evaluate(() => {
    const I = luckysheet.__internals, f = I.h.luckysheetfile;
    const main = f.find(s => s.name === 'Main');
    const cell = main && main.data ? main.data[3][2] : null;
    return { names: f.map(s => s.name).join(','), mainC4: cell && { f: cell.f, v: cell.v }, undoTop: (I.h.jfredo[I.h.jfredo.length - 1] || {}).type, active: document.activeElement && (document.activeElement.className || document.activeElement.id) };
  });
  const sel = await page.evaluate(() => { const sh = luckysheet.__internals.h.luckysheetfile.find(s => s.name === 'Data'); return '#luckysheet-sheets-item' + sh.index + ' .luckysheet-sheets-item-name'; });
  await page.click(sel); await wait(500);
  await page.$eval(sel, e => e.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }))); await wait(400);
  console.log('after double-click: editable =', await page.$eval(sel, e => e.getAttribute('contenteditable')), ' focus =', (await info()).active);
  await page.keyboard.down('Control'); await page.keyboard.press('a'); await page.keyboard.up('Control');
  await page.keyboard.type(newName, { delay: 20 });
  console.log('typed: tab text =', await page.$eval(sel, e => e.textContent));
  await page.keyboard.press('Enter'); await wait(800);
  console.log('after Enter:', JSON.stringify(await info()), ' tab text =', await page.$eval(sel, e => e.textContent), ' editable =', await page.$eval(sel, e => e.getAttribute('contenteditable')));
  // click somewhere else (this blurs the tab if it still has focus)
  const p = await page.evaluate(() => { const r = document.getElementById('luckysheet-cell-main').getBoundingClientRect(); return { x: r.left + 200, y: r.top + 100 }; });
  await page.mouse.click(p.x, p.y); await wait(800);
  console.log('after clicking the grid:', JSON.stringify(await info()));
  console.log('dialogs:', JSON.stringify(dialogs));
} finally { await browser.close(); }
