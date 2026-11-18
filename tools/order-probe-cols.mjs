// Column version of tools/order-probe.mjs: after a column insert/delete (and undo/redo),
// a formula that reads another formula whose value the change altered must not be stale.
// Fixture test/fixtures/order-cols.json: A1 =A2 and B1 =A1*2 come before A2 =COLUMNS(C3:L3)
// in calcChain; B2 =A4+1 comes before A4 =COUNTBLANK(C5:L5); sheet S2 reads S1.
//   node tools/serve.mjs                  (in another terminal)
//   node tools/order-probe-cols.mjs [new|newhooks|orig]
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const engine = process.argv[2] || 'new';
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new' });
let failures = 0;
try {
  const page = await browser.newPage();
  const errs = []; page.on('pageerror', e => errs.push(e.message));
  await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}&data=../test/fixtures/order-cols.json`);
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 60000 });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(500);
  const values = () => page.evaluate(() => {
    const sh = n => luckysheet.getAllSheets().find(s => s.name === n).data;
    const d = luckysheet.flowdata(), v = (r, c) => d[r][c] == null ? null : d[r][c].v;
    return { A1: v(0, 0), A2: v(1, 0), B1: v(0, 1), B2: v(1, 1), A4: v(3, 0), 'S2!A1': sh('S2')[0][0].v, 'S2!A2': sh('S2')[1][0].v, f: d[1][0].f };
  });
  // n = number of columns in C..L after the step
  const expect = n => ({ A1: n, A2: n, B1: 2 * n, B2: n + 1, A4: n, 'S2!A1': 2 * n, 'S2!A2': n + 1 });
  const steps = [
    ['load', null, 10],
    ['insert a column at F', () => luckysheet.insertColumn(5), 11],
    ['undo', () => luckysheet.undo(), 10],
    ['redo', () => luckysheet.redo(), 11],
    ['insert 2 columns at D', () => luckysheet.insertColumn(3, { number: 2 }), 13],
    ['delete columns E-G', () => luckysheet.deleteColumn(4, 6), 10],
    ['undo', () => luckysheet.undo(), 13],
    ['undo', () => luckysheet.undo(), 11],
    ['insert right of H', () => luckysheet.insertColumnRight(7), 12],
  ];
  for (const [name, fn, n] of steps) {
    if (fn) { await page.evaluate(fn); await wait(500); }
    const got = await values(), want = expect(n);
    const bad = Object.keys(want).filter(k => got[k] !== want[k]).map(k => `${k}=${got[k]} (want ${want[k]})`);
    failures += bad.length;
    console.log(`${name.padEnd(24)} ${bad.length ? 'STALE: ' + bad.join(', ') : 'ok'}   A2 ${got.f}`);
  }
  if (errs.length) { failures += errs.length; console.log('page errors:', errs); }
} finally {
  await browser.close();
}
console.log(failures ? `${engine}: ${failures} problem(s)` : `${engine}: no stale values`);
process.exit(failures ? 1 : 0);
