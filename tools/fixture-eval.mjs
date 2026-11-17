// Runs a snippet in headless Edge on the test fixture (Main active) and prints its result.
// Usage: node tools/fixture-eval.mjs <newhooks|orighooks> "<async js body>"
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const [engine = 'newhooks', code = 'return 1'] = process.argv.slice(2);
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', args: ['--window-size=1600,900'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900 });
  page.on('pageerror', e => console.log('PAGE ERROR:', String(e.stack || e.message).split('\n').slice(0, 4).join(' | ')));
  page.on('dialog', d => { console.log('DIALOG:', d.message().slice(0, 100)); d.dismiss(); });
  await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}&data=../test/fixtures/structure.json`);
  await page.waitForFunction('window.__t && window.__t.ready === true', { polling: 100 });
  await new Promise(r => setTimeout(r, 600));
  await page.evaluate(() => {
    const I = luckysheet.__internals;
    window.I = I;
    window.__order = n => I.h.luckysheetfile.findIndex(s => s.name === n);
    window.__go = n => luckysheet.setSheetActive(window.__order(n));
    window.sleep = ms => new Promise(r => setTimeout(r, ms));
    window.cell = (n, r, c) => { const x = I.h.luckysheetfile[window.__order(n)].data[r][c]; return x == null ? null : { v: x.v, f: x.f }; };
    // copy / cut / paste-values of block [r0, r1, c0, c1] to top-left [r, c] on the active sheet
    window.__paste = async (mode, src, at, fromSheet) => {
      const save = { dataSheetIndex: fromSheet || I.h.currentSheetIndex, copyRange: [{ row: [src[0], src[1]], column: [src[2], src[3]] }], RowlChange: false, HasMC: false };
      I.h.luckysheet_copy_save = save;
      I.h.luckysheet_select_save = [{ row: [at[0], at[0]], column: [at[1], at[1]], row_focus: at[0], column_focus: at[1] }];
      if (mode === 'cut') { I.h.luckysheet_paste_iscut = true; await I.selection.pasteHandlerOfCutPaste(save); I.h.luckysheet_paste_iscut = false; }
      else if (mode === 'values') await I.selection.pasteHandlerOfCopyPasteValues(save);
      else await I.selection.pasteHandlerOfCopyPaste(save);
      await new Promise(r => setTimeout(r, 300));
    };
    window.full = () => { I.p.execFunctionGroup(undefined, undefined, undefined, undefined, undefined, false, undefined, true); I.p.groupValuesRefresh(); I.p.execFunctionGlobalData = null; };
  });
  for (const s of ['Data', 'Extra', 'Main']) { await page.evaluate(x => window.__go(x), s); await new Promise(r => setTimeout(r, 250)); }
  const res = await page.evaluate(`(async () => { try { ${code} } catch (e) { return 'THROW ' + (e.stack || e).toString().split(String.fromCharCode(10)).slice(0, 3).join(' | '); } })()`);
  console.log(typeof res === 'string' ? res : JSON.stringify(res, null, 1));
} finally { await browser.close(); }
