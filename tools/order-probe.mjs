// Browser regression check: after a row insert/delete (and its undo/redo), a formula
// that reads another formula whose value the structural change altered must not be left
// stale, whatever the saved calcChain order. Fixture: test/fixtures/order.json, where
// A1 =B1 and A2 =A1*2 come before B1 =ROWS(C1:C10) in calcChain.
//   node tools/serve.mjs                  (in another terminal)
//   node tools/order-probe.mjs [new|newhooks|orig]
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const engine = process.argv[2] || 'new';
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new' });
let failures = 0;
try {
  const page = await browser.newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}&data=../test/fixtures/order.json`);
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 60000 });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(500);
  const values = () => page.evaluate(() => {
    const v = (name, r) => { const c = luckysheet.getAllSheets().find(s => s.name === name).data[r][0]; return c == null ? null : c.v; };
    const d = luckysheet.flowdata();
    return { A1: d[0][0].v, B1: d[0][1].v, A2: d[1][0].v, A3: d[2][0].v, B3: d[2][1].v, 'S2!A1': v('S2', 0), 'S2!A2': v('S2', 1) };
  });
  // n = number of rows in C1:Cn / D1:Dn after the step
  const expect = n => ({ A1: n, B1: n, A2: 2 * n, A3: n + 1, B3: n, 'S2!A1': 2 * n, 'S2!A2': n + 1 });
  const steps = [
    ['load', null, 10],
    ['insert a row at 5', () => luckysheet.insertRow(4), 11],
    ['undo', () => luckysheet.undo(), 10],
    ['redo', () => luckysheet.redo(), 11],
    ['delete rows 5-6', () => luckysheet.deleteRow(4, 5), 9],
    ['undo', () => luckysheet.undo(), 11],
  ];
  for (const [name, fn, n] of steps) {
    if (fn) { await page.evaluate(fn); await wait(400); }
    const got = await values(), want = expect(n);
    const bad = Object.keys(want).filter(k => got[k] !== want[k]).map(k => `${k}=${got[k]} (want ${want[k]})`);
    failures += bad.length;
    console.log(`${name.padEnd(20)} ${bad.length ? 'STALE: ' + bad.join(', ') : 'ok'}`);
  }
  if (errs.length) { failures += errs.length; console.log('page errors:', errs); }
} finally {
  await browser.close();
}
console.log(failures ? `${engine}: ${failures} problem(s)` : `${engine}: no stale values`);
process.exit(failures ? 1 : 0);
