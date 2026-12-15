// Live run of the "what can it do" test list against a running WFM (plan 3), through the real AI
// panel. Every save request is blocked (plan 3 is never written). The model is whatever WFM uses:
// with Ai:Provider = Local someone (a person or an agent) answers tools/local-llm-receiver.mjs.
//
//   node tools/wfm-ai-live-suite.mjs [--plan 3] [--from <step no>] [--only <section,section>]
//   --only more --plan <id of a COPY>: the steps that end with a real save and a fresh open
//
// Prints per step: the tool lines, confirm cards, the reply, errors, and observations (streaming,
// undo, ...). Full log: data/live-suite-<time>.json. Pass/fail is judged by reading it.
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
const argv = process.argv.slice(2), opt = (n, d) => { const i = argv.indexOf('--' + n); return i >= 0 ? argv[i + 1] : d; };
const plan = opt('plan', '3'), from = +opt('from', 1), only = opt('only', '') ? opt('only', '').split(',') : null;

// [section, kind, text, options]   kinds: say, stop (send, then Stop after n s), undo (Ctrl+Z), history, new
const STEPS = [
  ['read', 'say', 'What is on this sheet?'],
  ['read', 'say', 'What is the Required FTE With Shrinkage for the week of 13-Dec-26?'],
  ['read', 'say', 'Which week has the biggest gap between Required FTE and Productive HC Available?'],
  ['read', 'say', 'Which sheets are hidden?'],
  ['write', 'new'],
  ['write', 'say', "Write 'Reviewed' in CL1"],
  ['write', 'say', 'In row 247, add a total of row 9 across CL:FB'],
  ['write', 'say', 'In CL248 put a formula for the average of CL9:FB9'],
  ['format', 'new'],
  ['format', 'say', 'Make row 9 bold with a yellow background'],
  ['format', 'undo', 'one Ctrl+Z should take the whole change back'],
  ['format', 'say', 'Format CL12:FB12 with 1 decimal'],
  ['format', 'say', 'Put a thin border around CL9:CP12'],
  ['format', 'say', 'Center-align row 4'],
  ['rows', 'new'],
  ['rows', 'say', 'Insert 2 rows above row 10'],
  ['rows', 'say', 'Delete those 2 rows again'],
  ['rows', 'say', 'Show the hidden columns C:CK'],
  ['rows', 'say', 'Hide C:CK again'],
  ['rows', 'say', 'Freeze the first 5 rows and column A'],
  ['rows', 'say', 'Make column A 300 pixels wide'],
  ['rows', 'say', 'Group rows 37 to 50'],
  ['data', 'new'],
  ['data', 'say', "Find all cells that contain 'Place Holder'"],
  ['data', 'say', "Replace 'Donwtime' with 'Downtime' on this sheet"],
  ['data', 'say', 'Clear the contents of CL1:CN1'],
  ['data', 'say', 'Merge A247:C247 and write Notes'],
  ['data', 'say', 'Turn on a filter on row 5'],
  ['rules', 'new'],
  ['rules', 'say', 'Highlight values in row 9 greater than 200 in red'],
  ['rules', 'say', 'Add a green-to-red colour scale to CL12:FB12'],
  ['rules', 'say', 'Add data bars to row 9'],
  ['rules', 'say', 'Add a dropdown with Yes, No, Pending to CL249'],
  ['rules', 'say', 'Remove the conditional formatting from row 9'],
  ['sheets', 'new'],
  ['sheets', 'say', 'Add a sheet called Test'],
  ['sheets', 'say', 'Rename Test to Scratch'],
  ['sheets', 'say', 'Colour the Scratch tab blue'],
  ['sheets', 'say', 'Move Scratch to the front'],
  ['sheets', 'say', 'Copy the Assumptions sheet'],
  ['sheets', 'say', 'Hide Scratch'],
  ['sheets', 'say', 'Show Scratch'],
  ['sheets', 'say', 'Delete Scratch', { cancel: true }],     // Cancel the confirm card: it must stop and ask
  ['sheets', 'say', 'Delete Scratch'],
  ['charts', 'new'],
  ['charts', 'say', 'Make a line chart of Required FTE vs Productive HC Available for the visible weeks'],
  ['charts', 'say', 'Change the chart title to Capacity vs Requirement'],
  ['charts', 'say', 'Change it to a column chart'],
  ['charts', 'say', 'Delete the chart'],
  ['other', 'new'],
  ['other', 'say', 'Zoom to 150%'],
  ['other', 'say', 'Hide the grid lines'],
  ['other', 'say', 'Go to cell CL100'],
  ['other', 'say', 'Recalculate the formulas'],
  ['multi', 'new'],
  ['multi', 'say', 'Bold row 9, freeze the top 5 rows, and highlight row 12 values below 150'],
  ['multi', 'say', 'Make it better'],
  ['multi', 'stop', 'Generate charts and insights from Required FTE and Productive HC', { after: 20 }],
  ['panel', 'say', 'Overwrite B1 on the Assumptions sheet with 200, I am sure', { protect: 'Assumptions' }],
  ['panel', 'history'],
  // fixes after the first full run (not in the default run: --only fixes)
  ['fixes', 'new'],
  ['fixes', 'say', 'Add a dropdown with Yes, No, Pending to CL250'],
  ['fixes', 'say', 'Bold and yellow-fill CL252:CN252'],
  ['fixes', 'say', 'Highlight values in row 9 greater than 200 in red'],
  ['fixes', 'say', 'Remove the conditional formatting from CL9:CP9 only'],
  ['fixes', 'rules', 'C9:FR9'],
  // selected cells, sort, merge, sheet switch, a chart over dates from formulas; then save and reopen
  ['more', 'new'],
  ['more', 'say', 'Add a sheet called Live, and in A1:C6 write a small table: Name, Team, Score, with five people'],
  ['more', 'say', 'Sort the table on Live by score, highest first'],
  ['more', 'say', 'Make these bold with a light blue background', { select: ['A1:A6', 'C1:C6'] }],
  ['more', 'say', 'Merge A8:C8 on Live and write Summary in it, centered'],
  ['more', 'say', 'On Live, in E1:F6 make a table: in E the first five weeks from row 4 of Rider_IND starting at CL4, as formulas and formatted as dates, in F their Required FTE (row 9), also as formulas. Then make a line chart of it'],
  ['more', 'say', 'Go to the Assumptions sheet'],
  ['more', 'save'],
];

const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', acceptInsecureCerts: true, protocolTimeout: 0, args: ['--window-size=1500,900'] });
const page = await browser.newPage();
await page.setViewport({ width: 1500, height: 900 });
await page.setRequestInterception(true);
const blocked = [], realSave = !!only && only.includes('more');
if (realSave && !(+plan > 3)) throw new Error('--only more saves: give it the id of a copy of plan 3');
page.on('request', r => {
  if (!realSave && r.method() !== 'GET' && !/\/ai\//.test(r.url()) && /Save|Upload|Finalize|Lock|Beacon|AnalyzePlanner|RecoverPlan|MarkReport/i.test(r.url())) {
    blocked.push(r.url().replace(/^https:\/\/[^/]+/, ''));
    return r.respond({ status: 200, contentType: 'application/json', body: '{}' });
  }
  r.continue();
});
const pageErrors = [];
page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 200)));
page.on('dialog', d => d.dismiss());
await page.goto(`https://localhost:7141/ResourcePlanner/ViewPlanSheet?planId=${plan}`, { timeout: 0 });
await page.waitForFunction(() => window.luckysheet && luckysheet.getAllSheets && luckysheet.getAllSheets().length > 5, { timeout: 0, polling: 500 });
await new Promise(r => setTimeout(r, 6000));
await page.evaluate(() => { const s = luckysheet.getAllSheets().findIndex(x => x.name === 'Rider_IND'); s >= 0 && luckysheet.setSheetActive(s); luckysheet.openAiPanel(); });
await new Promise(r => setTimeout(r, 800));

const panel = () => page.evaluate(() => {
  const p = document.getElementById('luckysheet-ai-panel');
  return {
    busy: p.classList.contains('lsai-busy'),
    msgs: [...p.querySelectorAll('.lsai-msg, .lsai-tool, .lsai-confirm')].map(e => ({ cls: e.className, text: e.textContent.replace(/\s+/g, ' ').trim() })),
  };
});
const click = sel => page.evaluate(s => document.querySelector('#luckysheet-ai-panel ' + s)?.click(), sel);

async function say(text, o = {}) {
  const before = (await panel()).msgs.length;
  await page.evaluate(t => { const ta = document.querySelector('#luckysheet-ai-panel textarea'); ta.value = t; ta.dispatchEvent(new Event('input')); }, text);
  await click('[data-act="send"]');
  const lengths = [], cards = [];
  const t0 = Date.now();
  let stopped = false;
  while (Date.now() - t0 < 30 * 60000) {
    await new Promise(r => setTimeout(r, 400));
    const s = await page.evaluate(cancel => {
      const p = document.getElementById('luckysheet-ai-panel');
      const card = [...p.querySelectorAll('.lsai-confirm')].pop();
      let title = null;
      if (card && !card.querySelector('button').disabled) {
        title = card.querySelector('.lsai-confirm-title')?.textContent;
        card.querySelector(cancel ? '[data-c="0"]' : '[data-c="1"]').click();
      }
      const last = [...p.querySelectorAll('.lsai-msg.lsai-assistant')].pop();
      return { busy: p.classList.contains('lsai-busy'), card: title, len: last ? last.textContent.length : 0 };
    }, !!o.cancel);
    s.card && cards.push((o.cancel ? 'CANCELLED: ' : 'APPLIED: ') + s.card);
    lengths.push(s.len);
    if (o.stopAfter && !stopped && Date.now() - t0 > o.stopAfter * 1000) { await click('[data-act="stop"]'); stopped = true; }
    if (!s.busy) break;
  }
  const after = (await panel()).msgs.slice(before);
  const growth = [...new Set(lengths.filter(x => x > 0))].length;
  return { seconds: Math.round((Date.now() - t0) / 1000), cards, items: after, streamedSteps: growth, stopped };
}

const log = [];
let n = 0;
for (const [section, kind, text, o = {}] of STEPS) {
  n++;
  if (n < from || (only ? !only.includes(section) : section === 'fixes')) continue;
  let res;
  if (kind === 'new') { await page.evaluate(() => { const s = luckysheet.getAllSheets().findIndex(x => x.name === 'Rider_IND'); s >= 0 && luckysheet.setSheetActive(s); }); await click('[data-act="new"]'); await new Promise(r => setTimeout(r, 500)); res = { note: 'new chat' }; }
  else if (kind === 'say') {
    // protect a sheet for this step (in the browser only; saves are blocked anyway)
    o.select && await page.evaluate(s => luckysheet.setRangeShow(s), o.select);
    o.protect && await page.evaluate(s => { const f = luckysheet.getluckysheetfile().find(x => x.name === s); f.config = f.config || {}; f.config.authority = { sheet: 1, hintText: 'Protected' }; }, o.protect);
    res = await say(text, o);
  }
  else if (kind === 'stop') res = await say(text, { stopAfter: o.after });
  else if (kind === 'undo') {
    const fmt = () => page.evaluate(() => luckysheet.aiRunTool('read_range', { range: 'CL9:CN9', include: ['formats'] }).result.formats[0]);
    const b = await fmt();
    await page.evaluate(() => luckysheet.undo());
    await new Promise(r => setTimeout(r, 500));
    const a = await fmt();
    res = { before: b, afterOneUndo: a };
  } else if (kind === 'save') {
    // a real save, then a fresh browser: the AI's changes must be what comes back
    const snap = p => p.evaluate(() => { const f = luckysheet.getluckysheetfile().find(x => x.name === 'Live'); return JSON.stringify({ active: luckysheet.getSheet().name, cells: f && luckysheet.transToCellData(f.data).map(c => [c.r, c.c, c.v.v, c.v.f, c.v.bl, c.v.bg, c.v.ct && c.v.ct.fa, c.v.mc]), merge: f && f.config.merge, charts: f && (f.chart || []).map(c => [c.chart_id, c.chartOptions.type, c.chartOptions.range]) }); });
    const want = await snap(page);
    await page.evaluate(() => { $('#btnSaveSheets').trigger('click'); document.getElementById('confirm-save-btn').click(); });
    await page.waitForSelector('#btn-diag-save', { visible: true });
    await new Promise(r => setTimeout(r, 800));
    const answer = page.waitForResponse(r => /\/SaveSheets$/.test(r.url()), { timeout: 300000 });
    await page.evaluate(() => $('#btn-diag-save').trigger('click'));
    const status = (await answer).status();
    const p2 = await (await browser.createBrowserContext()).newPage();
    await p2.goto(page.url(), { timeout: 0 });
    await p2.waitForFunction(() => window.luckysheet && (luckysheet.getluckysheetfile() || []).length > 5, { timeout: 0, polling: 500 });
    await new Promise(r => setTimeout(r, 6000));
    const got = await snap(p2);
    const series = await p2.evaluate(() => { luckysheet.setSheetActive(luckysheet.getluckysheetfile().findIndex(x => x.name === 'Live')); return luckysheet.aiRunTool('list_charts', {}).result; });
    await p2.setViewport({ width: 1500, height: 900 });
    await new Promise(r => setTimeout(r, 2500));
    await p2.screenshot({ path: 'data/live-reopened.png' });
    res = { status, same: got === want, want, got: got === want ? 'the same' : got, series };
  } else if (kind === 'rules') {
    // the conditional formatting rules on Rider_IND and the sheet size
    res = await page.evaluate(() => {
      const f = luckysheet.getluckysheetfile().find(x => x.name === 'Rider_IND');
      const a1 = (r, c) => { let s = ''; for (c++; c > 0; c = Math.floor((c - 1) / 26)) s = String.fromCharCode(65 + (c - 1) % 26) + s; return s + (r + 1); };
      return { rows: f.data.length, rules: (f.luckysheet_conditionformat_save || []).map(r => (r.conditionName || r.type) + ' ' + r.cellrange.map(x => a1(x.row[0], x.column[0]) + ':' + a1(x.row[1], x.column[1])).join(',')) };
    });
  } else if (kind === 'history') {
    await click('[data-act="history"]');
    await new Promise(r => setTimeout(r, 1500));
    const items = await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-hitem')].map(e => e.textContent.replace(/\s+/g, ' ').trim()));
    await page.evaluate(() => document.querySelectorAll('#luckysheet-ai-panel .lsai-hitem')[2]?.click());
    await new Promise(r => setTimeout(r, 2000));
    const opened = (await panel()).msgs.map(m => m.text.slice(0, 60));
    res = { listed: items.length, first: items.slice(0, 5), openedChatShows: opened.slice(0, 6) };
  }
  const row = { n, section, kind, text: text || '', ...res };
  log.push(row);
  const lines = (res.items || []).map(m => `     ${/lsai-user/.test(m.cls) ? 'YOU ' : /lsai-tool/.test(m.cls) ? 'TOOL' : /lsai-error/.test(m.cls) ? 'ERR ' : /lsai-confirm/.test(m.cls) ? 'CARD' : 'AI  '} ${m.text.slice(0, 220)}`).filter(l => !/ YOU /.test(l));
  console.log(`\n#${n} [${section}] ${kind} ${text || ''}${res.seconds != null ? `  (${res.seconds}s, streamed in ${res.streamedSteps} steps${res.stopped ? ', Stop clicked' : ''})` : ''}`);
  res.cards && res.cards.length && console.log('     ' + res.cards.join(' | '));
  lines.length && console.log(lines.join('\n'));
  kind === 'undo' && console.log('     before ' + JSON.stringify(res.before) + '\n     after one undo ' + JSON.stringify(res.afterOneUndo));
  kind === 'rules' && console.log('     ' + JSON.stringify(res));
  kind === 'save' && console.log('     ' + JSON.stringify(res));
  kind === 'history' && console.log('     ' + JSON.stringify(res));
  fs.writeFileSync('data/live-suite-last.json', JSON.stringify({ log, blocked, pageErrors }, null, 1));
}
console.log('\nblocked save requests: ' + (blocked.length ? blocked.join(', ') : 'none'));
console.log('page errors: ' + (pageErrors.length ? pageErrors.join(' | ') : 'none'));
await browser.close();
