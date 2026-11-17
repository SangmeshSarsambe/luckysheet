// Probe: type a value into a cell, then Ctrl+Z / Ctrl+Y, on the test fixture.
// Reports A3 and SUM(A1:A10) after each key and any page error with its stack.
// Usage: node tools/ui-probe-keys.mjs <newhooks|orighooks> [focusRow] [focusCol]
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const [engine = 'newhooks', fr = '-1', fc = '-1'] = process.argv.slice(2);
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', args: ['--window-size=1600,900'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900 });
  page.on('pageerror', e => console.log('   PAGE ERROR:', String(e.stack || e.message).split('\n').slice(0, 5).join(' | ')));
  await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}&data=../test/fixtures/structure.json`);
  await page.waitForFunction('window.__t && window.__t.ready === true', { polling: 100 });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(800);
  const pos = (r, c) => page.evaluate((r, c) => {
    const I = luckysheet.__internals, vr = I.h.visibledatarow, vc = I.h.visibledatacolumn;
    const rows = document.getElementById('luckysheet-rows-h').getBoundingClientRect(), cols = document.getElementById('luckysheet-cols-h-c').getBoundingClientRect();
    return { x: cols.left + ((c > 0 ? vc[c - 1] : 0) + vc[c]) / 2, y: rows.top + ((r > 0 ? vr[r - 1] : 0) + vr[r]) / 2 };
  }, r, c);
  const show = async label => console.log(label.padEnd(30), JSON.stringify(await page.evaluate(() => { const I = luckysheet.__internals, d = I.h.flowdata; return { A3: d[2][0] && d[2][0].v, sum: d[0][2].v, history: I.h.jfredo.length + '/' + I.h.jfundo.length, sel: JSON.stringify(I.h.luckysheet_select_save && I.h.luckysheet_select_save[0] && [I.h.luckysheet_select_save[0].row, I.h.luckysheet_select_save[0].column]) }; })));
  const key = async k => {
    if (+fr >= 0) { const p = await pos(+fr, +fc); await page.mouse.click(p.x, p.y); await page.keyboard.press('Escape'); await wait(150); }
    await page.keyboard.down('Control'); await page.keyboard.press(k); await page.keyboard.up('Control'); await wait(900);
  };
  await show('start');
  const p = await pos(2, 0); await page.mouse.click(p.x, p.y); await wait(150);
  await page.keyboard.type('100', { delay: 15 }); await page.keyboard.press('Enter'); await wait(600);
  await show('typed 100 into A3');
  await key('z'); await show('Ctrl+Z');
  await key('y'); await show('Ctrl+Y');
  await key('z'); await show('Ctrl+Z');
  await key('y'); await show('Ctrl+Y');
} finally { await browser.close(); }
