// AI assistant client loop (session 3, modules/126-ai-assistant.js, ai.mock false) in headless
// Edge against a scripted /ai/chat and /ai/chat/stream (request interception, no real server; the
// stream answers come as one SSE body: text pieces, then the result; session 11): the message goes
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
const requests = [], urls = [];
let offline = 0;   // the next N requests get no connection
let streamGone = false;   // true: /ai/chat/stream answers 404 (an older server)
const sse = (name, data) => `event: ${name}\ndata: ${JSON.stringify(data)}\n\n`;
const json = (req, status, body) => {
  // the stream endpoint: a 200 answer becomes text pieces + the result; errors stay JSON
  if (req.url().endsWith('/stream') && status === 200) {
    const pieces = body.text ? body.text.match(/\S+\s*/g) : [];
    return req.respond({ status, contentType: 'text/event-stream', body: pieces.map(p => sse('text', { delta: p })).join('') + sse('result', body) }).catch(() => { });
  }
  return req.respond({ status, contentType: 'application/json', body: JSON.stringify(body) }).catch(() => { });
};
// saved chats (session 11): GET list, GET one, DELETE
const history = [];   // [method, url]
const CHATS = [{ id: 'c_old1', title: 'Make the header bold', updated: new Date(Date.now() - 3 * 60000).toISOString() },
  { id: 'c_old2', title: 'Sort by revenue', updated: '2026-12-01T10:00:00Z' }];
function historyServer(req) {
  const url = req.url().replace(/^.*\/ai\//, '/ai/');
  history.push([req.method(), url]);
  if (req.method() === 'GET' && url.startsWith('/ai/conversations?'))
    return json(req, 200, { conversations: CHATS });
  if (req.method() === 'GET' && url === '/ai/conversations/c_old1')
    return json(req, 200, {
      conversationId: 'c_old1', title: 'Make the header bold', messages: [
        { role: 'user', text: 'Make the header bold' },
        { role: 'assistant', text: 'Doing it.' },
        { role: 'tool', name: 'write_range', args: { range: 'A1', values: [['Region', 'Rep']] }, ok: true, result: { sheet: 'Sales', changed: 'A1:B1', cells: 2 } },
        { role: 'tool', name: 'format_range', args: { range: 'A1:B1', bold: true }, ok: false, error: 'Sheet "Sales" is protected.' },
        { role: 'assistant', text: 'The sheet is protected.' },
      ]
    });
  if (req.method() === 'DELETE' && url === '/ai/conversations/c_old2')
    return req.respond({ status: 204, body: '' }).catch(() => { });
  return json(req, 404, { error: 'This chat no longer exists.' });
}
async function server(req) {
  if (req.url().endsWith('/stream') && streamGone)
    return req.respond({ status: 404, contentType: 'text/plain', body: 'Not found' }).catch(() => { });
  const body = JSON.parse(req.postData() || '{}');
  requests.push(body);
  urls.push(req.url().replace(/^.*\/ai\//, '/ai/'));
  if (offline > 0 && offline--)
    return req.abort('connectionrefused').catch(() => { });
  if (body.message === 'stream error')
    return req.respond({ status: 200, contentType: 'text/event-stream', body: sse('text', { delta: 'Working on it' }) + sse('error', { error: 'The AI provider returned an error.', status: 502 }) }).catch(() => { });
  if (body.toolResults)
    return json(req, 200, { conversationId: body.conversationId, text: 'Made row 2 bold.', toolCalls: [], done: true });
  const m = body.message || '';
  if (m === 'make the header bold')
    return json(req, 200, {
      conversationId: 'c_1', text: null, done: false,
      toolCalls: [{ id: 'call_1', name: 'get_sheet_overview', args: {} }, { id: 'call_2', name: 'no_such_tool', args: { x: 1 } }],
    });
  if (m === 'write once')
    return json(req, 200, { conversationId: 'c_w', text: null, done: false, toolCalls: [{ id: 'call_w', name: 'insert_rows_columns', args: { type: 'rows', at: '3', count: 1 } }] });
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
    if (/\/ai\/chat(\/stream)?$/.test(req.url()) && req.method() === 'POST') server(req);
    else if (/\/ai\/conversations/.test(req.url())) historyServer(req);
    else req.continue().catch(() => { });
  });
  await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=new&data=../data/ai-chat-fixture.json', { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
  // the real client: mock off, same-origin endpoint
  await page.evaluate(async () => {
    const data = await (await fetch('../data/ai-chat-fixture.json')).json();
    luckysheet.create({ container: 'luckysheet', lang: 'en', showinfobar: false, title: 'Sales 2026', data, ai: { enabled: true, mock: false, url: '/ai/chat', timeoutSeconds: 6 } });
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

  // every Ctrl+selected block is in the context
  const blocks = await page.evaluate(async () => { luckysheet.setRangeShow(['A1:A5', 'C1:C5', 'E2']); const r = await luckysheet.aiRunTool('get_sheet_overview', {}); luckysheet.setRangeShow('B3:C4'); return r.result && r.result.selection; });
  check('context: all selected blocks', blocks === 'A1:A5, C1:C5, E2', blocks);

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

  // 6. streaming: every request so far went to /ai/chat/stream; text came in pieces
  check('streaming: requests go to /ai/chat/stream', urls.length > 5 && urls.every(u => u === '/ai/chat/stream'), JSON.stringify([...new Set(urls)]));
  p = await panel();
  check('streamed answer shown once, whole', p.msgs[p.msgs.length - 1] === 'assistant:Answer to: fresh start' && p.msgs.filter(m => m.includes('fresh start')).length === 2, JSON.stringify(p.msgs.slice(-2)));
  const card = label => page.waitForFunction(() => document.querySelector('#luckysheet-ai-panel .lsai-confirm button:not([disabled])'), { timeout: 15000 })
    .then(() => page.evaluate(l => { const c = [...document.querySelectorAll('#luckysheet-ai-panel .lsai-confirm')].pop(), t = c.textContent; [...c.querySelectorAll('button')].find(b => b.textContent === l).click(); return t; }, label));
  await send('stream error');
  await card('Cancel');
  await idle();
  p = await panel();
  check('an error event after some text: the text stays, Retry is offered, Cancel ends the turn', p.msgs[p.msgs.length - 2] === 'assistant:Working on it' && p.msgs[p.msgs.length - 1] === 'error:Stopped.', JSON.stringify(p.msgs.slice(-2)));

  // 6b. no connection / no answer: Retry sends the same request again, so the sheet is changed once
  const rows = () => page.evaluate(() => luckysheet.getSheet().data.length);
  const had = await rows();
  offline = 1;
  await send('write once');
  const said = [await card('Retry')];
  await idle();
  check('no connection: says so, Retry goes on', /could not be reached/.test(said[0]) && await rows() === had + 1, JSON.stringify([said, had, await rows()]));
  await page.evaluate(() => luckysheet.undo());
  await wait(800);
  // the results of the tool get no answer at all
  const realServer = requests.length;
  await page.evaluate(() => { const f = window.fetch; window.__n = 0; window.fetch = (u, o) => { if (/ai\/chat/.test(u) && /call_w/.test(o.body) && !window.__n++) return new Promise((_, no) => o.signal.addEventListener('abort', () => no(new DOMException('x', 'AbortError')))); return f(u, o); }; });
  await send('write once');
  const quiet = await card('Retry');
  await idle();
  const last = requests[requests.length - 1];
  check('no answer in time: Retry sends the tool results again, not the message', /within 6 seconds/.test(quiet) && last.message == null && last.toolResults.length === 1 && requests.length === realServer + 2, quiet);
  check('... the sheet was changed once, one undo takes it back', await rows() === had + 1 && await page.evaluate(() => { luckysheet.undo(); return luckysheet.getSheet().data.length; }) === had, String(await rows()));

  await wait(800);   // undo moves the focus to the grid

  // 7. a server without the stream endpoint: falls back to /ai/chat and stays there
  streamGone = true;
  await send('old server');
  await idle();
  await send('old server again');
  await idle();
  p = await panel();
  check('no stream endpoint (404): falls back to /ai/chat', urls.slice(-2).join() === '/ai/chat,/ai/chat' && p.msgs[p.msgs.length - 1] === 'assistant:Answer to: old server again', JSON.stringify([urls.slice(-3), p.msgs.slice(-1)]));

  // 8. saved chats: the first message of a chat carries the workbook key; History lists, opens, deletes
  check('the first message of a chat sends gridKey (default: the workbook title); later ones do not',
    requests[0].gridKey === 'Sales 2026' && requests[2].gridKey === undefined && requests[requests.length - 1].gridKey === undefined && requests.filter(r => r.gridKey).length >= 2, JSON.stringify(requests.map(r => r.gridKey || null)));
  await page.evaluate(() => document.querySelector('#luckysheet-ai-panel [data-act="history"]').click());
  await page.waitForFunction(() => document.querySelectorAll('#luckysheet-ai-panel .lsai-hitem').length === 2, { timeout: 5000 });
  const items = await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-hitem')].map(e => e.querySelector('.lsai-htitle').textContent + '|' + e.querySelector('.lsai-hwhen').textContent));
  check('History lists the workbook\'s chats', items[0] === 'Make the header bold|3 min' && items[1].startsWith('Sort by revenue|') && history[0][1] === '/ai/conversations?gridKey=Sales%202026', JSON.stringify([items, history[0]]));
  await page.evaluate(() => document.querySelector('#luckysheet-ai-panel .lsai-hitem[data-id="c_old2"] .lsai-hdel').click());
  await page.waitForFunction(() => document.querySelectorAll('#luckysheet-ai-panel .lsai-hitem').length === 1, { timeout: 5000 });
  check('delete removes it (DELETE sent)', history.some(h => h[0] === 'DELETE' && h[1] === '/ai/conversations/c_old2'));
  await page.evaluate(() => document.querySelector('#luckysheet-ai-panel .lsai-hitem[data-id="c_old1"]').click());
  await page.waitForFunction(() => document.querySelectorAll('#luckysheet-ai-panel .lsai-msg').length === 3, { timeout: 5000 });
  p = await panel();
  check('opening a chat shows its messages and tool lines', JSON.stringify(p.msgs) === JSON.stringify(['user:Make the header bold', 'assistant:Doing it.', 'assistant:The sheet is protected.'])
    && JSON.stringify(p.tools) === JSON.stringify(['lsai-ok:✓Wrote A1:B1', 'lsai-fail:✗Failed: Sheet "Sales" is protected.']), JSON.stringify(p));
  check('... and the list closes', await page.evaluate(() => !document.querySelector('#luckysheet-ai-panel .lsai-history').classList.contains('lsai-show')));
  await send('continue it');
  await idle();
  check('the next message continues that chat (its id, no gridKey)', requests[requests.length - 1].conversationId === 'c_old1' && requests[requests.length - 1].gridKey === undefined);

  // 9. a long chat keeps its newest 200 items
  for (let i = 0; i < 3; i++) { await send('m' + i); await idle(); }
  check('the panel keeps at most 200 items', await page.evaluate(() => { const l = document.querySelector('#luckysheet-ai-panel .lsai-list'), t = l.querySelector('.lsai-msg'); for (let i = 0; i < 300; i++) l.insertBefore(t.cloneNode(true), l.firstChild); return l.children.length; }) > 300
    && (await send('one more'), await idle(), await page.evaluate(() => { const l = document.querySelector('#luckysheet-ai-panel .lsai-list'); return l.children.length === 201 && /one more/.test(l.children[199].textContent); })));

  check('no page errors', pageErrors.length === 0, pageErrors.join(' | '));
} catch (e) {
  failures++;
  console.log('FAIL exception', e && e.stack || e);
} finally {
  await browser.close();
}
console.log(`\n${n - failures}/${n} passed`);
process.exit(failures ? 1 : 0);
