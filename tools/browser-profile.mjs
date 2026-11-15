// CPU-profiles one snippet in headless Edge with the real workbook loaded.
// Usage: node tools/browser-profile.mjs <new|orig|newhooks|orighooks> <sheetName> "<js>" [topN]
// (server: node tools/serve.mjs)
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const [engine = 'new', sheet = 'Actuals', code = '1', topN = '25'] = process.argv.slice(2);
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 1800000, args: ['--window-size=1600,900', '--js-flags=--max-old-space-size=12000'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900 });
  page.on('pageerror', e => console.log('pageerror:', String(e.stack || e.message).slice(0, 600)));
  await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}`, { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 1500000, polling: 500 });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  await wait(1500);
  // activate by order without deep-copying every sheet (getAllSheets does)
  await page.evaluate(n => { const I = luckysheet.__internals; const files = I ? I.h.luckysheetfile : luckysheet.getAllSheets(); luckysheet.setSheetActive(files.findIndex(s => s.name === n)); }, sheet);
  await wait(1500);
  await page.evaluate(() => { window.__perfDiag = []; });
  const client = await page.createCDPSession();
  await client.send('Profiler.enable');
  await client.send('Profiler.setSamplingInterval', { interval: 500 });
  await client.send('Profiler.start');
  const res = await page.evaluate(`(async () => { try { const t = performance.now(); const r = await (async () => { ${code} })(); const ms = Math.round(performance.now() - t); await new Promise(r => setTimeout(r, 700)); return { ms, r }; } catch (e) { return { error: String(e.stack || e).slice(0, 800) }; } })()`);
  const { profile } = await client.send('Profiler.stop');
  console.log('result:', JSON.stringify(res));
  const diag = await page.evaluate(() => (window.__perfDiag || []).map(d => { const o = {}; for (const k in d) o[k] = typeof d[k] === 'number' ? Math.round(d[k]) : d[k]; return o; }));
  diag.slice(0, 12).forEach(d => console.log('  diag', JSON.stringify(d)));
  if (diag.length > 12) console.log('  diag …', diag.length, 'entries');
  const byId = new Map(profile.nodes.map(n => [n.id, n]));
  const parent = new Map(); profile.nodes.forEach(n => (n.children || []).forEach(c => parent.set(c, n.id)));
  const selfById = new Map();
  profile.samples.forEach((id, i) => selfById.set(id, (selfById.get(id) || 0) + (profile.timeDeltas[i] || 0)));
  const name = id => { const f = byId.get(id).callFrame; return (f.functionName || '(anon)') + ':' + (f.lineNumber + 1); };
  const self = new Map(), incl = new Map();
  for (const [id, v] of selfById) {
    self.set(name(id), (self.get(name(id)) || 0) + v);
    const seen = new Set();
    for (let cur = id; cur != null; cur = parent.get(cur)) { const k = name(cur); if (!seen.has(k)) { seen.add(k); incl.set(k, (incl.get(k) || 0) + v); } }
  }
  const show = (title, m) => { console.log(title); [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, +topN).forEach(([k, v]) => console.log('   ', (v / 1000).toFixed(0).padStart(6), 'ms', k)); };
  show('SELF time:', self);
  show('INCLUSIVE time:', incl);
} finally { await browser.close(); }
