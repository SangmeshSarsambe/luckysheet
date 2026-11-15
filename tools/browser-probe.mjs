// Ad-hoc browser probe: loads the workbook, runs the "type formula, then edit its
// precedent" sequence and prints the engine's own diagnostics for the last step.
// Usage: node tools/browser-probe.mjs <new|orig>
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const engine = process.argv[2] || 'new';
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 1800000, args: ['--window-size=1600,900', '--js-flags=--max-old-space-size=12000'] });
const page = await browser.newPage();
await page.setViewport({ width: 1600, height: 900 });
page.on('pageerror', e => console.log('pageerror', String(e.message).slice(0, 200)));
await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}`, { timeout: 0 });
await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 1500000, polling: 500 });
const wait = ms => new Promise(r => setTimeout(r, ms));
await wait(1500);
const run = async (label, src) => {
  await page.evaluate(() => { window.__perfDiag = []; });
  const client = await page.createCDPSession();
  await client.send('Profiler.enable');
  await client.send('Profiler.start');
  const ms = await page.evaluate(`(() => { const t = performance.now(); ${src}; return Math.round(performance.now() - t); })()`);
  await wait(600);
  const { profile } = await client.send('Profiler.stop');
  const diag = await page.evaluate(() => window.__perfDiag.map(d => { const o = {}; for (const k in d) o[k] = typeof d[k] === 'number' ? Math.round(d[k]) : d[k]; return o; }));
  console.log(`\n== ${label}: ${ms} ms`);
  diag.forEach(d => console.log('   ', JSON.stringify(d)));
  const self = new Map(), byId = new Map(profile.nodes.map(n => [n.id, n]));
  profile.samples.forEach((id, i) => { const n = byId.get(id); const k = `${n.callFrame.functionName || '(anon)'}:${n.callFrame.lineNumber + 1}`; self.set(k, (self.get(k) || 0) + (profile.timeDeltas[i] || 0)); });
  { const parent = new Map(); profile.nodes.forEach(n => (n.children || []).forEach(c => parent.set(c, n.id))); const selfById = new Map(); profile.samples.forEach((id, i) => selfById.set(id, (selfById.get(id) || 0) + (profile.timeDeltas[i] || 0))); const chains = new Map(); for (const [id, v] of selfById) { const n = byId.get(id); if (!/extend|_cloneGridValue/.test(n.callFrame.functionName)) continue; let cur = id, names = []; while (parent.has(cur)) { cur = parent.get(cur); const f = byId.get(cur).callFrame; if (/extend/.test(f.functionName)) continue; names.push((f.functionName || '(anon)') + ':' + (f.lineNumber + 1)); if (names.length >= 5) break; } const k = names.join(' < '); chains.set(k, (chains.get(k) || 0) + v); } [...chains.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4).forEach(([k, v]) => console.log('      COPY', (v / 1000).toFixed(0).padStart(6), 'ms via', k)); }
  [...self.entries()].sort((a, b) => b[1] - a[1]).slice(0, 9).forEach(([k, v]) => console.log('      ', (v / 1000).toFixed(0).padStart(6), 'ms', k));
};
await page.evaluate(() => {
  window.__pickInput = (minRow, minCol) => { const data = luckysheet.flowdata(); for (let r = minRow; r < data.length; r++) for (let c = minCol; c < data[r].length; c++) { const cell = data[r][c]; if (cell && cell.f == null && typeof cell.v === 'number') return [r, c, cell.v]; } };
  window.__col = n => { let s = ''; n++; while (n > 0) { s = String.fromCharCode(65 + (n - 1) % 26) + s; n = Math.floor((n - 1) / 26); } return s; };
});
await run('activate Forecast', `luckysheet.setSheetActive(luckysheet.getAllSheets().findIndex(s => s.name === 'Forecast'))`);
await run('edit input', `const p = window.__p1 = window.__pickInput(100, 5); luckysheet.setCellValue(p[0], p[1], p[2] + 1)`);
await run('range clear + undo', `const p = window.__p1; luckysheet.clearRange({ range: { row: [p[0], p[0] + 2], column: [p[1], p[1] + 2] } }); luckysheet.undo()`);
await run('activate Actuals', `luckysheet.setSheetActive(luckysheet.getAllSheets().findIndex(s => s.name === 'Actuals'))`);
await run('activate Forecast again', `luckysheet.setSheetActive(luckysheet.getAllSheets().findIndex(s => s.name === 'Forecast'))`);
await run('activate Actuals again', `luckysheet.setSheetActive(luckysheet.getAllSheets().findIndex(s => s.name === 'Actuals'))`);
await browser.close();
