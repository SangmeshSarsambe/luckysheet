// Drive the AI panel on WFM plan 3 end to end, with whatever Ai:Provider WFM runs (Local with
// tools/local-llm-receiver.mjs, or a real OpenAI key). Start WFM first (https://localhost:7141).
// Saves are blocked: every non-GET request is aborted except /ai/chat and DocumentHub, so the
// plan is never saved. For each message (all in one chat): clicks Apply on confirm cards, records
// the panel's tool lines and reply, and when the sheet changed presses Ctrl+Z once and checks
// that the sheet is exactly as before. Freezing is not undoable, so it is reset instead.
// A message starting with "[keep] " is not undone, so the next message can build on it
// (e.g. "[keep] make a chart ..." then "change that chart's title").
//   node tools/wfm-ai-e2e.mjs inspect                                    sheets + top rows of plan 3
//   node tools/wfm-ai-e2e.mjs run tools/wfm-ai-e2e-messages.json [out]   default out: data/wfm-ai-e2e.json
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const mode = process.argv[2];
const out = process.argv[4] || 'data/wfm-ai-e2e.json';
fs.mkdirSync('data', { recursive: true });
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', acceptInsecureCerts: true, protocolTimeout: 0, args: ['--window-size=1500,950', '--ignore-certificate-errors'] });
const page = await browser.newPage();
await page.setViewport({ width: 1500, height: 950 });
const blocked = [], pageErrors = [];
await page.setRequestInterception(true);
page.on('request', r => {
  const u = r.url();
  if (['GET', 'HEAD', 'OPTIONS'].includes(r.method()) || /\/ai\/chat\b/i.test(u) || /DocumentHub/i.test(u)) return r.continue();
  blocked.push(r.method() + ' ' + u.replace(/^https:\/\/localhost:7141/, ''));
  r.abort();
});
page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 200)));
page.on('dialog', d => d.dismiss());
const log = s => console.log(new Date().toISOString().slice(11, 19) + ' ' + s);

await page.goto('https://localhost:7141/ResourcePlanner/ViewPlanSheet?planId=3', { timeout: 0 });
await page.waitForFunction(() => window.luckysheet && luckysheet.getluckysheetfile && luckysheet.getluckysheetfile()?.some(f => f.data && f.data.length), { timeout: 0, polling: 500 });
await new Promise(r => setTimeout(r, 3000));

if (mode === 'inspect') {
  const info = await page.evaluate(() => luckysheet.getluckysheetfile().map(f => {
    const d = f.data || [];
    const cell = c => c == null ? '' : String(c.m ?? c.v ?? '').slice(0, 25);
    return { name: f.name, active: f.status == 1, rows: d.length, cols: d[0]?.length, top: d.slice(0, 6).map(r => (r || []).slice(0, 14).map(cell)) };
  }));
  console.log(JSON.stringify(info, null, 1));
  await browser.close();
  process.exit(0);
}

const messages = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
// the sheet with the given name (default: the active one); sheet tools switch sheets, so before/after
// compare the sheet that was active before the message
const snap = name => page.evaluate(name => {
  const files = luckysheet.getluckysheetfile();
  const f = (name && files.find(x => x.name === name)) || files.find(x => x.index == luckysheet.getSheet().index);
  const fsel = f.filter_select && f.filter_select.row ? f.filter_select : null;
  const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h };
  // content: the same without formula results (a change can recalculate stale saved values)
  const content = f.data.map(r => (r || []).map(c => c && c.f ? { ...c, v: undefined, m: undefined } : c));
  return { sheet: f.name, rows: f.data.length, cols: f.data[0]?.length, hash: hash(JSON.stringify([f.data, f.config, f.name, fsel])), content: hash(JSON.stringify([content, f.config, f.name, fsel])), frozen: JSON.stringify(f.frozen || null), all: files.map(x => x.name).join('|'),
    // charts of every sheet (id, sheet, type, title, range, box)
    charts: JSON.stringify(files.map(x => (x.chart || []).map(c => [c.chart_id, c.left, c.top, c.width, c.height, c.chartOptions && [c.chartOptions.type, c.chartOptions.title, c.chartOptions.range]]))), active: luckysheet.getSheet().name };
}, name);
const panel = () => page.evaluate(() => {
  const p = document.getElementById('luckysheet-ai-panel');
  return { msgs: [...p.querySelectorAll('.lsai-msg')].map(e => e.className.replace('lsai-msg lsai-', '') + ': ' + e.textContent), tools: [...p.querySelectorAll('.lsai-tool')].map(e => e.textContent), busy: p.classList.contains('lsai-busy') };
});

await page.evaluate(() => luckysheet.openAiPanel());
await page.waitForSelector('#luckysheet-ai-panel textarea');
const results = [];
for (const message of messages) {
  const keep = message.startsWith('[keep] '), text = keep ? message.slice(7) : message;
  const before = await snap();
  const p0 = await panel();
  log('SEND ' + text);
  await page.evaluate(t => { const ta = document.querySelector('#luckysheet-ai-panel textarea'); ta.focus(); ta.value = t; ta.dispatchEvent(new Event('input')); }, text);
  await page.keyboard.press('Enter');
  await new Promise(r => setTimeout(r, 500));
  const confirms = [];
  for (;;) {
    const card = await page.evaluate(() => {
      const c = [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm')].pop();
      if (!c || c.dataset.e2eSeen) return null;
      const btn = c.querySelector('[data-c="1"]');
      if (!btn || btn.disabled) return null;
      c.dataset.e2eSeen = '1';
      const title = c.querySelector('.lsai-confirm-title')?.textContent;
      btn.click();
      return title;
    });
    if (card) { confirms.push(card); log('  confirm card "' + card + '" -> Apply'); }
    if (!(await panel()).busy) break;
    await new Promise(r => setTimeout(r, 700));
  }
  const p1 = await panel();
  const after = await snap(before.sheet);
  const r = { text, sheetBefore: before.sheet, tools: p1.tools.slice(p0.tools.length), msgs: p1.msgs.slice(p0.msgs.length + 1), confirms,
    changed: after.hash !== before.hash || after.all !== before.all || after.charts !== before.charts, size: `${before.rows}x${before.cols} -> ${after.rows}x${after.cols}`, frozen: after.frozen !== before.frozen ? after.frozen : undefined };
  keep && (r.kept = true);
  if (r.changed && !keep) {
    await page.evaluate(() => luckysheet.undo());
    await new Promise(res => setTimeout(res, 800));
    const u = await snap(before.sheet);
    r.oneUndoRestores = u.hash === before.hash && u.all === before.all && u.charts === before.charts;
    if (!r.oneUndoRestores) r.oneUndoRestoresContent = u.content === before.content && u.all === before.all && u.charts === before.charts;
    if (u.active !== before.sheet) r.note = 'active sheet after undo: ' + u.active;
  }
  if (r.frozen) { await page.evaluate(() => luckysheet.cancelFrozen()); r.frozenReset = true; }
  results.push(r);
  log('  tools: ' + JSON.stringify(r.tools));
  log('  reply: ' + JSON.stringify(r.msgs).slice(0, 400));
  r.note && log('  note: ' + r.note);
  log(`  changed=${r.changed} ${r.size}${r.kept ? ' (kept for the next message)' : r.changed ? ' oneUndoRestores=' + r.oneUndoRestores + (r.oneUndoRestoresContent != null ? ' (all but formula results: ' + r.oneUndoRestoresContent + ')' : '') : ''}${r.frozen ? ' frozen=' + r.frozen : ''}`);
  fs.writeFileSync(out, JSON.stringify({ results, blocked, pageErrors }, null, 1));
}
log('blocked non-GET: ' + (blocked.length ? blocked.join(', ') : 'none'));
log('page errors: ' + (pageErrors.length ? pageErrors.join(' | ') : 'none'));
fs.writeFileSync(out, JSON.stringify({ results, blocked, pageErrors }, null, 1));
await browser.close();
