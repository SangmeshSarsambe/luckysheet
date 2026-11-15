// Loads the workbook in headless Edge and evaluates one snippet (after activating a sheet).
// Usage: node tools/browser-eval.mjs <new|orig> <sheetName> "<js returning a value>"
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const [engine = 'new', sheet = 'Forecast', code = '1'] = process.argv.slice(2);
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 1800000, args: ['--window-size=1600,900', '--js-flags=--max-old-space-size=12000'] });
const page = await browser.newPage();
await page.setViewport({ width: 1600, height: 900 });
page.on('pageerror', e => console.log('pageerror:', String(e.stack || e.message).slice(0, 1200)));
await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}`, { timeout: 0 });
await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 1500000, polling: 500 });
await new Promise(r => setTimeout(r, 1500));
await page.evaluate(n => { luckysheet.setSheetActive(luckysheet.getAllSheets().findIndex(s => s.name === n)); }, sheet);
await new Promise(r => setTimeout(r, 1000));
const res = await page.evaluate(`(async () => { try { const t = performance.now(); const r = await (async () => { ${code} })(); await new Promise(r => setTimeout(r, 500)); return { ms: Math.round(performance.now() - t - 500), r }; } catch (e) { return { error: String(e.stack || e).slice(0, 1500) }; } })()`);
console.log(JSON.stringify(res, null, 1));
await browser.close();
