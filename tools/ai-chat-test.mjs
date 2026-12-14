// AI assistant client loop (session 3, modules/126-ai-assistant.js, ai.mock false) in headless
// Edge against a scripted /ai/chat (request interception, no real server): the message goes
// out with a compact sheet context; tool calls run in order and ALL results go back in one
// request without a context; the conversationId is reused; server errors show in the panel;
// Stop aborts; New chat forgets the conversation.
//   node tools/serve.mjs                 (in another terminal)
//   node tools/ai-chat-test.mjs
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const cellOf = v => v == null ? null : typeof v === 'number' ? { v, m: String(v), ct: { fa: 'General', t: 'n' } } : { v, m: v, ct: { fa: 'General', t: 'g' } };
const sheetOf = (name, index, order, rows) => {
  const celldata = [];
  rows.forEach((row, r) => row.forEach((v, c) => { const cell = cellOf(v); if (cell) celldata.push({ r, c, v: cell }); }));
  return { name, index, order, status: order === 0 ? 1 : 0, row: 60, column: 26, celldata, config: {} };
};
const LONG = 'A note that is much longer than sixty characters, so the context must cut it short.';
const sales = [[null], ['Region', 'Rep', 'Units', 'Revenue']];          // row 1 empty: headers are row 2
for (let i = 1; i <= 20; i++) sales.push([['West', 'East', 'North'][i % 3], 'Rep' + i, i * 3, i * 120, i === 1 ? LONG : null]);
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/ai-chat-fixture.json', JSON.stringify([sheetOf('Sales', 0, 0, sales), sheetOf('Other', 'other', 1, [['x'], [1]])]));

const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 600000, args: ['--window-size=1400,900'] });
let failures = 0, n = 0;
const check = (name, ok, info = '') => { n++; if (!ok) failures++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); };
const wait = ms => new Promise(r => setTimeout(r, ms));

// ---- the scripted server: answers by the message text; records every request body
const requests = [];
const json = (req, status, body) => req.respond({ status, contentType: 'application/json', body: JSON.stringify(body) }).catch(() => { });
async function server(req) {
  const body = JSON.parse(req.postData() || '{}');
  requests.push(body);
  if (body.toolResults)
    return json(req, 200, { conversationId: body.conversationId, text: 'Made row 2 bold.', toolCalls: [], done: true });
  const m = body.message || '';
  if (m === 'make the header bold')
    return json(req, 200, {
      conversationId: 'c_1', text: null, done: false,
      toolCalls: [{ id: 'call_1', name: 'get_sheet_overview', args: {} }, { id: 'call_2', name: 'no_such_tool', args: { x: 1 } }],
    });
  if (m === 'delete row 3')
    return json(req, 200, {
      conversationId: body.conversationId || 'c_del', text: null, done: false,
      toolCalls: [{ id: 'call_d', name: 'delete_rows_columns', args: { type: 'rows', range: '3' } }],
    });
  if (m === 'too fast')
    return json(req, 429, { error: 'Too many messages. Wait 20 seconds and try again.' });
  if (m === 'over budget')
    return json(req, 429, { error: "You have used today's AI allowance. It resets at midnight UTC." });
  if (m === 'slow') {
    await wait(4000);
    return json(req, 200, { conversationId: body.conversationId || 'c_2', text: 'late', toolCalls: [], done: true });
  }
  return json(req, 200, { conversationId: body.conversationId || 'c_new', text: 'Answer to: ' + m, toolCalls: [], done: true });
}

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 300)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|status of 429/.test(m.text())) pageErrors.push('console: ' + m.text().slice(0, 300)); });
  page.on('dialog', d => d.dismiss());
  await page.setRequestInterception(true);
  page.on('request', req => {
    if (req.url().endsWith('/ai/chat') && req.method() === 'POST') server(req);
    else req.continue().catch(() => { });
  });
  await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=new&data=../data/ai-chat-fixture.json', { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
  // the real client: mock off, same-origin endpoint
  await page.evaluate(async () => {
    const data = await (await fetch('../data/ai-chat-fixture.json')).json();
    luckysheet.create({ container: 'luckysheet', lang: 'en', showinfobar: false, title: 'Sales 2026', data, ai: { enabled: true, mock: false, url: '/ai/chat' } });
    await new Promise(r => setTimeout(r, 1500));
    luckysheet.setRangeShow('B3:C4');
    luckysheet.openAiPanel();
  });
  await wait(500);

  const panel = () => page.evaluate(() => {
    const p = document.getElementById('luckysheet-ai-panel');
    return {
      msgs: [...p.querySelectorAll('.lsai-msg')].map(m => m.className.replace('lsai-msg lsai-', '') + ':' + m.textContent),
      tools: [...p.querySelectorAll('.lsai-tool')].map(m => m.className.replace('lsai-tool ', '') + ':' + m.textContent),
      busy: p.classList.contains('lsai-busy'),
    };
  });
  const send = async text => { await page.focus('#luckysheet-ai-panel textarea'); await page.keyboard.type(text); await page.keyboard.press('Enter'); };
  const idle = () => page.waitForFunction(() => !document.getElementById('luckysheet-ai-panel').classList.contains('lsai-busy'), { timeout: 20000 });

  // 1. message + context, two tool calls, results, final answer
  await send('make the header bold');
  await idle();
  const [first, second] = requests;
  check('first request: message, no conversation, no results', first.message === 'make the header bold' && first.conversationId == null && first.toolResults == null, JSON.stringify({ c: first.conversationId, r: first.toolResults }));
  const ctx = first.context || {};
  check('context: workbook, active sheet, selection', ctx.workbookName === 'Sales 2026' && ctx.activeSheet === 'Sales' && ctx.selection === 'B3:C4', JSON.stringify({ w: ctx.workbookName, a: ctx.activeSheet, s: ctx.selection }));
  check('context: sheets with used sizes', JSON.stringify(ctx.sheets) === JSON.stringify([{ name: 'Sales', rows: 22, cols: 5, active: true }, { name: 'Other', rows: 2, cols: 1, active: false }]), JSON.stringify(ctx.sheets));
  check('context: used range and the header row (first non-empty row)', ctx.usedRange === 'A1:E22' && JSON.stringify(ctx.headers) === '["Region","Rep","Units","Revenue"]', ctx.usedRange + ' ' + JSON.stringify(ctx.headers));
  const sample = ctx.sample || [];
  check('context: 5 sample rows, numbers stay numbers, no trailing empty cells', sample.length === 5 && sample[0][2] === 3 && sample[0][3] === 120 && sample[1].length === 4, JSON.stringify(sample.slice(0, 2)));
  check('context: long text cut to 60 characters', sample[0][4] === LONG.slice(0, 60), JSON.stringify(sample[0][4]));
  check('context is small', JSON.stringify(ctx).length < 1500, JSON.stringify(ctx).length + ' chars');

  check('second request: ALL results in one request, same conversation, no message, no context',
    second && second.conversationId === 'c_1' && second.message == null && second.context == null && Array.isArray(second.toolResults) && second.toolResults.length === 2,
    JSON.stringify(second && { c: second.conversationId, m: second.message, ctx: second.context, n: second.toolResults && second.toolResults.length }));
  const [r1, r2] = second.toolResults;
  check('results in call order; get_sheet_overview returns the context shape', r1.id === 'call_1' && r1.ok === true && r1.result.activeSheet === 'Sales' && r1.result.usedRange === 'A1:E22');
  check('unknown tool -> ok:false with a message', r2.id === 'call_2' && r2.ok === false && /Unknown tool "no_such_tool"/.test(r2.error), JSON.stringify(r2));
  let p = await panel();
  check('panel: tool lines and the final answer', p.tools.length === 2 && p.tools[0] === 'lsai-ok:✓Looked at the sheet' && /^lsai-fail:✗Failed: Unknown tool/.test(p.tools[1]) && p.msgs[p.msgs.length - 1] === 'assistant:Made row 2 bold.', JSON.stringify(p));
  check('exactly two requests for the turn', requests.length === 2, String(requests.length));

  // 2. the next message continues the conversation
  await send('and the next one');
  await idle();
  check('next message reuses the conversationId and sends a fresh context', requests[2].conversationId === 'c_1' && requests[2].context && requests[2].context.activeSheet === 'Sales');

  // 3. server error shows in the panel
  await send('over budget');
  await idle();
  p = await panel();
  check('server error message shown in the panel', p.msgs[p.msgs.length - 1] === "error:You have used today's AI allowance. It resets at midnight UTC.", p.msgs[p.msgs.length - 1]);

  // 3b. a declined action goes back to the model as a failed call, and nothing changes
  const rows0 = await page.evaluate(() => luckysheet.getSheetData().length);
  const b3 = await page.evaluate(() => luckysheet.getCellValue(2, 0));
  await send('delete row 3');
  await page.waitForFunction(() => { const c = [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm')].pop(); return c && !c.querySelector('button').disabled; }, { timeout: 10000 });
  await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm [data-c="0"]')].pop().click());
  await idle();
  const declined = requests[requests.length - 1];
  check('Cancel on the confirm card: the model gets "The user declined this action"', declined.toolResults && declined.toolResults[0].id === 'call_d' && declined.toolResults[0].ok === false && declined.toolResults[0].error === 'The user declined this action; nothing was changed.', JSON.stringify(declined.toolResults));
  check('... and the row is still there', await page.evaluate(() => luckysheet.getCellValue(2, 0)) === b3 && await page.evaluate(() => luckysheet.getSheetData().length) === rows0);
  await send('too fast');
  await idle();
  p = await panel();
  check('rate limit message shown in the panel', p.msgs[p.msgs.length - 1] === 'error:Too many messages. Wait 20 seconds and try again.', p.msgs[p.msgs.length - 1]);

  // 4. Stop aborts the request and ends the loop
  const before = requests.length;
  await send('slow');
  await wait(600);
  await page.evaluate(() => document.querySelector('#luckysheet-ai-panel [data-act="stop"]').click());
  await idle();
  await wait(4500);   // the late answer must not appear
  p = await panel();
  check('Stop: "Stopped." and the late answer is ignored', p.msgs[p.msgs.length - 1] === 'error:Stopped.' && !p.msgs.some(m => m.includes('late')) && requests.length === before + 1, JSON.stringify(p.msgs.slice(-2)));

  // 5. New chat forgets the conversation
  await page.evaluate(() => document.querySelector('#luckysheet-ai-panel [data-act="new"]').click());
  await send('fresh start');
  await idle();
  check('New chat: the next request has no conversationId', requests[requests.length - 1].conversationId == null);

  check('no page errors', pageErrors.length === 0, pageErrors.join(' | '));
} catch (e) {
  failures++;
  console.log('FAIL exception', e && e.stack || e);
} finally {
  await browser.close();
}
console.log(`\n${n - failures}/${n} passed`);
process.exit(failures ? 1 : 0);
