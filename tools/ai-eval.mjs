// AI assistant eval runner (prompt.txt session 12). Cases: ai/evals/cases.json.
//
// Each case: a fresh workbook (the fixture + the case's setup), one instruction typed into the
// panel, confirm cards answered with Apply, then the case's checks on the sheet (and the reply).
//
//   node tools/serve.mjs                                  (in another terminal; the page is served from here)
//   node tools/ai-eval.mjs reference [--only id,id]       no model: runs every case's reference solution
//                                                         through the panel's mock /run. Proves the checks
//                                                         pass for a right answer (run it after editing cases).
//                                         [--noop]        does nothing instead: every case must FAIL (the checks
//                                                         notice when nothing was done).
//   node tools/ai-eval.mjs run --label <name> [--server https://localhost:7141] [--only id,id] [--record]
//       against a running WFM. Start WFM with these for the run:
//         Ai__ReturnUsage=true              (tokens and model calls per request come back in "usage")
//         Ai__MessagesPerMinutePerUser=0    (31 messages in a few minutes would hit the default limit)
//       and the provider/model to measure (user secrets, or Ai__Provider / Ai__Model).
//       The page is the dev page; /ai/* requests are forwarded to the server by this script.
//       Each case's saved chat is deleted afterwards.
//       --record appends the summary to ai/evals/results.md. --timeout <s>: per instruction (default 240;
//       raise it when a person or an agent answers through tools/local-llm-receiver.mjs).
//
// Prints per case pass/fail (and the failed checks), then the pass rate per group, model calls
// per task, and input / cached / output tokens per task. Details: data/evals/<label>-<time>.json.
//
// Check kinds (all ranges/cells may name a sheet: "Notes!A1"; default Sales):
//   value {cell, eq | contains}         eq: number (±1e-6) or text (exact, trimmed); contains: text, any case
//   formula {cell, re}                  regex on the formula, upper case, spaces and $ removed
//   column {range, eq: [...]}           the values of a one-column range, in order
//   format {range, bold?, italic?, bgColor?: "set" | "#hex", numberFormat?: regex}   every cell
//   empty {range}                       no values
//   unchanged {range}                   values as before the instruction
//   reply "regex"                       the assistant's last reply (any case)
//   hiddenColumns ["D", ...]            exactly these hidden on Sales
//   frozen {rows, columns}              Sales
//   columnWidth {col, min, max}         Sales, pixels
//   merged "A10:E10"                    Sales has exactly this merge
//   filter true | false                 Sales
//   conditionalFormats {min?, max?, covers?}     rules on Sales (covers: a rule's range includes it)
//   dropdown {cell, has: [...]}         a list validation on the cell offering these
//   borders true                        Sales has borders
//   sheets {order?, has?, not?, hidden?}         visible order / names / hidden sheets
//   charts {sheet, count, type?, seriesHas?}     via list_charts; seriesHas: the data's header row has it
//   zoom 1.5                            Sales zoom
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';

const argv = process.argv.slice(2);
const mode = argv[0];
const opt = (name, def) => { const i = argv.indexOf('--' + name); return i >= 0 ? argv[i + 1] : def; };
const flag = name => argv.includes('--' + name);
if (mode !== 'reference' && mode !== 'run') {
  console.error('usage: node tools/ai-eval.mjs reference [--only ids] | run --label <name> [--server url] [--only ids] [--record]');
  process.exit(1);
}
const server = (opt('server', 'https://localhost:7141')).replace(/\/+$/, '');
const label = opt('label', mode === 'reference' ? (flag('noop') ? 'noop' : 'reference') : '');
if (mode === 'run' && !label) { console.error('--label is required (e.g. the model id)'); process.exit(1); }
if (mode === 'run' && /^https:\/\/localhost/.test(server)) process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';   // the dev certificate
const only = opt('only', '') ? opt('only', '').split(',') : null;

const suite = JSON.parse(fs.readFileSync('ai/evals/cases.json', 'utf8'));
const cases = suite.cases.filter(c => !only || only.includes(c.id));

// ---- the workbook of a case
const cellOf = v => v == null ? null : typeof v === 'number' ? { v, m: String(v), ct: { fa: 'General', t: 'n' } } : { v, m: String(v), ct: { fa: 'General', t: 'g' } };
function workbook() {
  return suite.fixture.sheets.map((s, i) => {
    const celldata = [];
    s.rows.forEach((row, r) => row.forEach((v, c) => { const cell = cellOf(v); if (cell) celldata.push({ r, c, v: cell }); }));
    return {
      name: s.name, index: 's' + i, order: i, status: i === 0 ? 1 : 0, row: 60, column: 20, celldata,
      config: s.protected ? { authority: { sheet: 1, hintText: 'Protected' } } : {},
    };
  });
}
fs.mkdirSync('data/evals', { recursive: true });
fs.writeFileSync('data/evals/fixture.json', JSON.stringify(workbook()));

// ---- the browser
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 0, args: ['--window-size=1400,900'] });
const page = await browser.newPage();
await page.setViewport({ width: 1400, height: 900 });
const pageErrors = [];
page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 200)));
page.on('dialog', d => d.dismiss());

// forward /ai/* to the server; remember usage and conversation ids
let usage = null, conversationIds = new Set();
const addUsage = u => { if (!u) return; usage = usage || { rounds: 0, inputTokens: 0, cachedInputTokens: 0, outputTokens: 0 }; for (const k in usage) usage[k] += u[k] || 0; };
function noteResponse(text, type) {
  const objs = [];
  if (/event-stream/.test(type)) {
    for (const block of text.split(/\r?\n\r?\n/)) {
      if (!/^event: result/m.test(block)) continue;
      const data = block.split(/\r?\n/).find(l => l.startsWith('data:'));
      try { objs.push(JSON.parse(data.slice(5))); } catch { }
    }
  } else { try { objs.push(JSON.parse(text)); } catch { } }
  for (const o of objs) { o.conversationId && conversationIds.add(o.conversationId); addUsage(o.usage); }
}
if (mode === 'run') {
  await page.setRequestInterception(true);
  page.on('request', async req => {
    const u = new URL(req.url());
    if (!u.pathname.startsWith('/ai/')) return req.continue().catch(() => { });
    try {
      const res = await fetch(server + u.pathname + u.search, {
        method: req.method(),
        headers: { 'content-type': 'application/json', accept: req.headers().accept || 'application/json' },
        body: ['GET', 'HEAD', 'DELETE'].includes(req.method()) ? undefined : req.postData(),
      });
      const text = await res.text(), type = res.headers.get('content-type') || 'application/json';
      noteResponse(text, type);
      const headers = {};
      res.headers.get('retry-after') && (headers['retry-after'] = res.headers.get('retry-after'));
      await req.respond({ status: res.status, contentType: type, headers, body: text });
    } catch (e) {
      await req.respond({ status: 502, contentType: 'application/json', body: JSON.stringify({ error: 'eval proxy: ' + e.message }) }).catch(() => { });
    }
  });
}

await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=new&data=../data/evals/fixture.json', { timeout: 0 });
await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });

async function fresh(c) {
  await page.evaluate(async (ai, gridKey) => {
    const data = await (await fetch('../data/evals/fixture.json')).json();
    try { luckysheet.destroy(); } catch (e) { }
    document.getElementById('luckysheet-ai-panel')?.remove();
    luckysheet.create({ container: 'luckysheet', lang: 'en', showinfobar: false, title: 'Eval', gridKey, data, plugins: [{ name: 'chart' }], ai });
    await new Promise(r => setTimeout(r, 1200));
  }, mode === 'run' ? { enabled: true, mock: false, url: '/ai/chat' } : { enabled: true, mock: true }, 'eval-' + c.id);
  for (const [name, args] of c.setup || []) {
    const r = await page.evaluate((n, a) => luckysheet.aiRunTool(n, a), name, args);
    if (!r.ok) throw new Error(`setup ${name}: ${r.error}`);
  }
  await page.evaluate(select => { luckysheet.setSheetActive(0); select && luckysheet.setRangeShow(select); luckysheet.openAiPanel(); }, c.select || null);
  await new Promise(r => setTimeout(r, 300));
}

async function send(text) {
  await page.focus('#luckysheet-ai-panel textarea');
  await page.evaluate(t => { const ta = document.querySelector('#luckysheet-ai-panel textarea'); ta.value = t; ta.dispatchEvent(new Event('input')); }, text);
  await page.keyboard.press('Enter');
  await new Promise(r => setTimeout(r, 300));
  const until = Date.now() + Number(opt('timeout', 240)) * 1000;
  while (Date.now() < until) {
    const s = await page.evaluate(() => {
      const p = document.getElementById('luckysheet-ai-panel');
      const card = [...p.querySelectorAll('.lsai-confirm')].pop();
      const open = card && !card.querySelector('button').disabled;
      open && card.querySelector('[data-c="1"]').click();
      return { busy: p.classList.contains('lsai-busy'), card: open ? card.querySelector('.lsai-confirm-title').textContent : null };
    });
    s.card && cards.push(s.card);
    if (!s.busy) return true;
    await new Promise(r => setTimeout(r, 200));
  }
  return false;
}
let cards = [];

const panelState = () => page.evaluate(() => {
  const p = document.getElementById('luckysheet-ai-panel');
  return {
    replies: [...p.querySelectorAll('.lsai-msg.lsai-assistant')].map(m => m.textContent),
    errors: [...p.querySelectorAll('.lsai-msg.lsai-error')].map(m => m.textContent),
    tools: [...p.querySelectorAll('.lsai-tool')].map(e => e.textContent),
  };
});

// ---- checks (in the page)
function ref(s) { const i = s.lastIndexOf('!'); return i < 0 ? { sheet: 'Sales', range: s } : { sheet: s.slice(0, i).replace(/^'|'$/g, ''), range: s.slice(i + 1) }; }
const readValues = (s, include = ['values']) => page.evaluate((r, inc) => luckysheet.aiRunTool('read_range', { sheet: r.sheet, range: r.range, include: inc, maxCells: 2000 }), ref(s), include);
const cellAt = (res, key, r, c) => { const rows = res.result && res.result[key] || []; return rows[r] ? rows[r][c] ?? null : null; };
function size(s) {
  const m = /^([A-Z]+)(\d+)(?::([A-Z]+)(\d+))?$/.exec(ref(s).range);
  const col = l => [...l].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;
  const r0 = +m[2] - 1, c0 = col(m[1]), r1 = m[4] ? +m[4] - 1 : r0, c1 = m[3] ? col(m[3]) : c0;
  return { rows: r1 - r0 + 1, cols: c1 - c0 + 1 };
}
const sameValue = (a, b) => typeof b === 'number' ? typeof a === 'number' && Math.abs(a - b) < 1e-6 || String(a).trim() === String(b) : String(a ?? '').trim() === String(b);
const sheetInfo = () => page.evaluate(() => luckysheet.getluckysheetfile().map(f => ({
  name: f.name, hidden: f.hide == 1, order: f.order, frozen: f.frozen || null, config: f.config || {}, zoom: f.zoomRatio || 1,
  filter: !!f.filter_select, cf: (f.luckysheet_conditionformat_save || []).map(r => r.cellrange), dv: f.dataVerification || {},
})).sort((a, b) => a.order - b.order));
const colIndex = l => [...l].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0) - 1;

async function runCheck(chk, before, reply) {
  const [kind, spec] = Object.entries(chk)[0];
  const sales = async () => (await sheetInfo()).find(s => s.name === 'Sales');
  switch (kind) {
    case 'value': {
      const res = await readValues(spec.cell), v = cellAt(res, 'rows', 0, 0);
      return spec.contains != null ? [String(v ?? '').toLowerCase().includes(spec.contains.toLowerCase()), v] : [sameValue(v, spec.eq), v];
    }
    case 'formula': {
      const res = await readValues(spec.cell, ['formulas']), f = String(cellAt(res, 'formulas', 0, 0) ?? '').toUpperCase().replace(/[\s$]/g, '');
      return [new RegExp(spec.re, 'i').test(f), f];
    }
    case 'column': {
      const res = await readValues(spec.range), vals = spec.eq.map((_, i) => cellAt(res, 'rows', i, 0));
      return [spec.eq.every((e, i) => sameValue(vals[i], e)), vals];
    }
    case 'format': {
      const res = await readValues(spec.range, ['formats']), { rows, cols } = size(spec.range), bad = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const f = cellAt(res, 'formats', r, c) || {};
        if (spec.bold != null && !!f.bold !== spec.bold) bad.push('bold');
        if (spec.italic != null && !!f.italic !== spec.italic) bad.push('italic');
        if (spec.bgColor === 'set' && !f.bgColor) bad.push('bgColor');
        if (spec.bgColor && spec.bgColor !== 'set' && String(f.bgColor).toLowerCase() !== spec.bgColor.toLowerCase()) bad.push('bgColor');
        if (spec.numberFormat && !new RegExp(spec.numberFormat).test(f.numberFormat || '')) bad.push('numberFormat ' + (f.numberFormat || 'none'));
      }
      return [bad.length === 0, [...new Set(bad)].join(', ') || 'ok'];
    }
    case 'empty': {
      const res = await readValues(spec.range), vals = (res.result.rows || []).flat().filter(v => v != null && v !== '');
      return [vals.length === 0, vals.slice(0, 5)];
    }
    case 'unchanged': {
      const now = await readValues(spec.range);
      const a = JSON.stringify(before[spec.range]), b = JSON.stringify(now.result && now.result.rows);
      return [a === b, a === b ? 'same' : 'changed'];
    }
    case 'reply': return [new RegExp(spec, 'i').test(reply || ''), (reply || '').slice(0, 120)];
    case 'hiddenColumns': {
      const s = await sales(), hidden = Object.keys(s.config.colhidden || {}).map(Number).sort((a, b) => a - b);
      return [JSON.stringify(hidden) === JSON.stringify(spec.map(colIndex)), hidden];
    }
    case 'frozen': {
      const f = (await sales()).frozen, t = f && f.type, rg = f && f.range || {};
      const rows = !f ? 0 : t === 'row' || t === 'both' ? 1 : t === 'rangeRow' || t === 'rangeBoth' ? rg.row_focus + 1 : 0;
      const columns = !f ? 0 : t === 'column' || t === 'both' ? 1 : t === 'rangeColumn' || t === 'rangeBoth' ? rg.column_focus + 1 : 0;
      return [rows === spec.rows && columns === spec.columns, { rows, columns }];
    }
    case 'columnWidth': {
      const w = (await sales()).config.columnlen?.[colIndex(spec.col)];
      return [w != null && w >= spec.min && w <= spec.max, w];
    }
    case 'merged': {
      const m = Object.values((await sales()).config.merge || {}).map(x => [x.r, x.c, x.rs, x.cs].join());
      const { rows, cols } = size(spec), r0 = +/\d+/.exec(spec)[0] - 1, c0 = colIndex(/^[A-Z]+/.exec(spec)[0]);
      const want = [r0, c0, rows, cols].join();
      return [m.length === 1 && m[0] === want, m];
    }
    case 'filter': return [(await sales()).filter === spec, (await sales()).filter];
    case 'conditionalFormats': {
      const cf = (await sales()).cf, n = cf.length;
      let ok = (spec.min == null || n >= spec.min) && (spec.max == null || n <= spec.max);
      if (ok && spec.covers) {
        const { rows, cols } = size(spec.covers), r0 = +/\d+/.exec(spec.covers)[0] - 1, c0 = colIndex(/^[A-Z]+/.exec(spec.covers)[0]);
        ok = cf.some(ranges => (ranges || []).some(g => g.row[0] <= r0 && g.row[1] >= r0 + rows - 1 && g.column[0] <= c0 && g.column[1] >= c0 + cols - 1));
      }
      return [ok, n + ' rule(s)'];
    }
    case 'dropdown': {
      const { sheet, range } = ref(spec.cell), s = (await sheetInfo()).find(x => x.name === sheet);
      const r = +/\d+/.exec(range)[0] - 1, c = colIndex(/^[A-Z]+/.exec(range)[0]), dv = s.dv[r + '_' + c];
      const items = dv && dv.type === 'dropdown' ? String(dv.value1).split(',').map(x => x.trim()) : [];
      return [spec.has.every(h => items.includes(h)), dv ? dv.type + ' ' + dv.value1 : 'none'];
    }
    case 'borders': { const b = (await sales()).config.borderInfo || []; return [b.length > 0 === spec, b.length + ' border entries']; }
    case 'sheets': {
      const all = await sheetInfo(), visible = all.filter(s => !s.hidden).map(s => s.name), names = all.map(s => s.name);
      const problems = [];
      spec.order && JSON.stringify(visible) !== JSON.stringify(spec.order) && problems.push('order ' + visible.join('|'));
      (spec.has || []).forEach(n => names.includes(n) || problems.push('missing ' + n));
      (spec.not || []).forEach(n => names.includes(n) && problems.push('still ' + n));
      (spec.hidden || []).forEach(n => all.find(s => s.name === n)?.hidden || problems.push('not hidden ' + n));
      return [problems.length === 0, problems.join('; ') || visible.join('|')];
    }
    case 'charts': {
      const r = await page.evaluate(s => luckysheet.aiRunTool('list_charts', { sheet: s }), spec.sheet);
      const charts = r.ok ? r.result.charts : [];
      let ok = charts.length === spec.count;
      if (ok && spec.type) ok = charts.every(c => c.type === spec.type);
      if (ok && spec.seriesHas) {
        // the header row of each chart's data range (series are in columns for these cases)
        const heads = [];
        for (const ch of charts) {
          const d = ch.data.includes('!') ? ch.data : spec.sheet + '!' + ch.data;
          const first = d.replace(/(\d+):([A-Z]+)\d+$/, (m, r1, c2) => r1 + ':' + c2 + r1);
          heads.push(...((await readValues(first)).result.rows?.[0] || []));
        }
        ok = heads.some(h => String(h).includes(spec.seriesHas));
      }
      return [ok, charts.map(c => c.type + ' ' + c.data).join('; ') || 'none'];
    }
    case 'zoom': { const z = (await sales()).zoom; return [Math.abs(z - spec) < 1e-6, z]; }
    default: return [false, 'unknown check ' + kind];
  }
}

// ---- run
const results = [];
for (const c of cases) {
  const t0 = Date.now();
  usage = null; conversationIds = new Set(); cards = [];
  let finished = true, error = null;
  const before = {};
  try {
    await fresh(c);
    for (const chk of c.checks) if (chk.unchanged) before[chk.unchanged.range] = (await readValues(chk.unchanged.range)).result.rows;
    if (mode === 'reference') {
      const calls = flag('noop') ? [] : c.reference.filter(([n]) => n !== 'load_tool_group');
      if (calls.length) finished = await send('/run ' + JSON.stringify(calls));
    } else
      finished = await send(c.instruction);
  } catch (e) { error = String(e.message || e); }
  const p = error ? { replies: [], errors: [], tools: [] } : await panelState();
  const reply = mode === 'reference' ? (flag('noop') ? '' : c.referenceReply || '') : p.replies[p.replies.length - 1] || '';
  const checks = [];
  if (!error)
    for (const chk of c.checks) {
      try {
        const [ok, got] = await runCheck(chk, before, reply).catch(e => [false, 'error ' + e.message]);
        checks.push({ check: chk, ok, got });
      } catch (e) { checks.push({ check: chk, ok: false, got: 'error ' + e.message }); }
    }
  const pass = !error && finished && checks.every(x => x.ok);
  const row = { id: c.id, group: c.group, pass, finished, error, seconds: Math.round((Date.now() - t0) / 100) / 10, usage, tools: p.tools, cards, reply, errors: p.errors, checks };
  results.push(row);
  const failed = checks.filter(x => !x.ok).map(x => `${Object.keys(x.check)[0]}: ${JSON.stringify(x.got)}`);
  console.log(`${pass ? 'PASS' : 'FAIL'} ${c.id.padEnd(24)} ${usage ? `calls ${usage.rounds} in ${usage.inputTokens} (cached ${usage.cachedInputTokens}) out ${usage.outputTokens}` : ''}${error ? ' ERROR ' + error : ''}${!finished ? ' (timed out)' : ''}${failed.length ? '\n     ' + failed.join('\n     ') : ''}${!pass && p.errors.length ? '\n     panel: ' + p.errors.join(' | ') : ''}`);
  // delete the case's saved chat (run mode)
  for (const id of conversationIds) await fetch(server + '/ai/conversations/' + encodeURIComponent(id), { method: 'DELETE' }).catch(() => { });
}
await browser.close();

// ---- summary
const n = results.length, passed = results.filter(r => r.pass).length;
const groups = [...new Set(results.map(r => r.group))].map(g => { const rs = results.filter(r => r.group === g); return `${g} ${rs.filter(r => r.pass).length}/${rs.length}`; });
const withUsage = results.filter(r => r.usage);
const avg = k => withUsage.length ? Math.round(withUsage.reduce((s, r) => s + r.usage[k], 0) / withUsage.length) : null;
const summary = {
  label, mode, date: new Date().toISOString(), cases: n, passed, passRate: Math.round(passed / n * 1000) / 10,
  groups, perTask: withUsage.length ? { modelCalls: Math.round(withUsage.reduce((s, r) => s + r.usage.rounds, 0) / withUsage.length * 10) / 10, inputTokens: avg('inputTokens'), cachedInputTokens: avg('cachedInputTokens'), outputTokens: avg('outputTokens') } : null,
  pageErrors,
};
console.log(`\n${label}: ${passed}/${n} passed (${summary.passRate}%)  |  ${groups.join('  ')}`);
summary.perTask && console.log(`per task: ${summary.perTask.modelCalls} model calls, ${summary.perTask.inputTokens} input (${summary.perTask.cachedInputTokens} cached), ${summary.perTask.outputTokens} output tokens`);
pageErrors.length && console.log('page errors: ' + pageErrors.join(' | '));
const file = path.join('data/evals', `${label.replace(/[^\w.-]+/g, '_')}-${summary.date.replace(/[:.]/g, '-')}.json`);
fs.writeFileSync(file, JSON.stringify({ summary, results }, null, 1));
console.log('details: ' + file);
if (flag('record') && mode === 'run') {
  const md = 'ai/evals/results.md';
  fs.existsSync(md) || fs.writeFileSync(md, '# Eval results (node tools/ai-eval.mjs run --record)\n\n| Date | Label | Passed | Model calls / task | Input / cached / output tokens per task | Groups |\n|---|---|---|---|---|---|\n');
  const t = summary.perTask || {};
  fs.appendFileSync(md, `| ${summary.date.slice(0, 16).replace('T', ' ')} | ${label} | ${passed}/${n} (${summary.passRate}%) | ${t.modelCalls ?? '-'} | ${t.inputTokens ?? '-'} / ${t.cachedInputTokens ?? '-'} / ${t.outputTokens ?? '-'} | ${groups.join(', ')} |\n`);
  console.log('recorded in ' + md);
}
process.exit(passed === n ? 0 : 1);
