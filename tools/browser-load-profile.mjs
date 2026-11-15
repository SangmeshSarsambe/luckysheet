// Profiles page load (script eval + fetch + create) of the dev page in headless Edge.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';
const engine = process.argv[2] || 'newhooks';
const exe = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 1800000, args: ['--window-size=1600,900', '--js-flags=--max-old-space-size=12000'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1600, height: 900 });
  const client = await page.createCDPSession();
  await client.send('Profiler.enable');
  await client.send('Profiler.setSamplingInterval', { interval: 500 });
  await client.send('Profiler.start');
  const t0 = Date.now();
  await page.goto(`http://127.0.0.1:8765/devpage/index.html?engine=${engine}`, { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 1500000, polling: 200 });
  await new Promise(r => setTimeout(r, 1500));
  const { profile } = await client.send('Profiler.stop');
  console.log('wall ms', Date.now() - t0, JSON.stringify(await page.evaluate(() => ({ fetchMs: window.__t.fetchMs, createMs: window.__t.createMs, diag: (window.__perfDiag || []).length, builds: window.__depBuildCount }))));
  const byId = new Map(profile.nodes.map(n => [n.id, n]));
  const parent = new Map(); profile.nodes.forEach(n => (n.children || []).forEach(c => parent.set(c, n.id)));
  const selfById = new Map(); profile.samples.forEach((id, i) => selfById.set(id, (selfById.get(id) || 0) + (profile.timeDeltas[i] || 0)));
  const name = id => { const f = byId.get(id).callFrame; return (f.functionName || '(anon)') + ':' + (f.lineNumber + 1); };
  const self = new Map(), incl = new Map();
  for (const [id, v] of selfById) { self.set(name(id), (self.get(name(id)) || 0) + v); const seen = new Set(); for (let cur = id; cur != null; cur = parent.get(cur)) { const k = name(cur); if (!seen.has(k)) { seen.add(k); incl.set(k, (incl.get(k) || 0) + v); } } }
  const show = (t, m, n) => { console.log(t); [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n).forEach(([k, v]) => console.log('   ', (v / 1000).toFixed(0).padStart(6), 'ms', k)); };
  show('SELF:', self, 16); show('INCLUSIVE:', incl, 26);
} finally { await browser.close(); }
