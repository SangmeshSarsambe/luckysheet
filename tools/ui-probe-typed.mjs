// Probe: what a typed number looks like in the cell, and how formulas treat it.
// Usage: node tools/ui-probe-typed.mjs <newhooks|orighooks>
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const engine = process.argv[2] || 'newhooks';
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', args: ['--window-size=1600,900'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900 });
  await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}&data=../test/fixtures/structure.json`);
  await page.waitForFunction('window.__t && window.__t.ready === true', { polling: 100 });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(800);
  const pos = (r, c) => page.evaluate((r, c) => {
    const I = luckysheet.__internals, vr = I.h.visibledatarow, vc = I.h.visibledatacolumn;
    const rows = document.getElementById('luckysheet-rows-h').getBoundingClientRect(), cols = document.getElementById('luckysheet-cols-h-c').getBoundingClientRect();
    return { x: cols.left + ((c > 0 ? vc[c - 1] : 0) + vc[c]) / 2, y: rows.top + ((r > 0 ? vr[r - 1] : 0) + vr[r]) / 2 };
  }, r, c);
  const type = async (r, c, text) => { const p = await pos(r, c); await page.mouse.click(p.x, p.y); await wait(100); await page.keyboard.type(text, { delay: 10 }); await page.keyboard.press('Enter'); await wait(500); };
  await type(2, 0, '100');
  await type(20, 7, '=ISNUMBER(A3)');
  await type(21, 7, '=A3=100');
  await type(22, 7, '=MATCH(100,A1:A10,0)');
  await type(23, 7, '=VLOOKUP(100,A1:B10,2,0)');
  await type(24, 7, '=COUNTIF(A1:A10,">50")');
  await type(25, 7, '=TYPE(A3)');
  await type(26, 0, '12.5');
  await type(27, 0, '-7');
  await type(28, 0, '1,234');
  const out = await page.evaluate(() => { const d = luckysheet.__internals.h.flowdata; const g = (r, c) => d[r][c] && { v: d[r][c].v, ct: d[r][c].ct && d[r][c].ct.t, m: d[r][c].m }; return { A3: g(2, 0), A27: g(26, 0), A28: g(27, 0), A29: g(28, 0), ISNUMBER: g(20, 7), equals100: g(21, 7), MATCH: g(22, 7), VLOOKUP: g(23, 7), COUNTIF: g(24, 7), TYPE: g(25, 7), SUM: d[0][2].v }; });
  for (const [k, v] of Object.entries(out)) console.log(k.padEnd(10), JSON.stringify(v));
} finally { await browser.close(); }
