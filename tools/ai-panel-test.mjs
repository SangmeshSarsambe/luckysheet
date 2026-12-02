// AI assistant panel (session 1, modules/126-ai-assistant.js) in headless Edge: toolbar
// button, panel open/close and grid width, sending with Enter, mock replies, Shift+Enter,
// Stop, New chat, safe text, keys kept away from the sheet, sheet switch, window resize,
// and the options that hide the button.
//   node tools/serve.mjs                 (in another terminal)
//   node tools/ai-panel-test.mjs [--shot]
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const cellOf = v => v == null ? null : typeof v === 'number' ? { v, m: String(v), ct: { fa: 'General', t: 'n' } } : { v, m: v, ct: { fa: 'General', t: 'g' } };
const sheetOf = (name, index, order, rows) => {
  const celldata = [];
  rows.forEach((row, r) => row.forEach((v, c) => { const cell = cellOf(v); if (cell) celldata.push({ r, c, v: cell }); }));
  return { name, index, order, status: order === 0 ? 1 : 0, row: 60, column: 26, celldata, config: {} };
};
const sales = [['Region', 'Rep', 'Units', 'Revenue']];
for (let i = 1; i <= 20; i++) sales.push([['West', 'East', 'North'][i % 3], 'Rep' + i, i * 3, i * 120]);
fs.mkdirSync('data', { recursive: true });
fs.writeFileSync('data/ai-fixture.json', JSON.stringify([sheetOf('Sales', 0, 0, sales), sheetOf('Other', 'other', 1, [['x'], [1]])]));

const shot = process.argv.includes('--shot');
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', protocolTimeout: 600000, args: ['--window-size=1400,900'] });
let failures = 0, n = 0;
const check = (name, ok, info = '') => { n++; if (!ok) failures++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (info ? '  ' + info : '')); };
const wait = ms => new Promise(r => setTimeout(r, ms));
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  const pageErrors = [];
  page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 300)));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) pageErrors.push('console: ' + m.text().slice(0, 300)); });
  page.on('dialog', d => d.dismiss());
  await page.goto('http://127.0.0.1:8765/devpage/index.html?engine=newhooks&data=../data/ai-fixture.json', { timeout: 0 });
  await page.waitForFunction('window.__t && window.__t.ready === true', { timeout: 300000, polling: 100 });
  await wait(800);

  const info = () => page.evaluate(() => {
    const p = document.getElementById('luckysheet-ai-panel');
    const ws = document.querySelector('#luckysheet .luckysheet');
    const c = document.getElementById('luckysheet');
    return {
      open: !!p && getComputedStyle(p).display !== 'none',
      panelW: p ? p.getBoundingClientRect().width : 0,
      panelRight: p ? Math.round(p.getBoundingClientRect().right) : 0,
      wsW: ws.getBoundingClientRect().width, containerW: c.getBoundingClientRect().width,
      canvasW: document.getElementById('luckysheetTableContent').getBoundingClientRect().width,
      msgs: p ? [...p.querySelectorAll('.lsai-msg')].map(m => m.className.replace('lsai-msg lsai-', '') + ':' + m.textContent) : [],
      tools: p ? [...p.querySelectorAll('.lsai-tool')].map(m => m.className.replace('lsai-tool ', '') + ':' + m.textContent) : [],
      empty: !!(p && p.querySelector('.lsai-empty')),
      busy: !!(p && p.classList.contains('lsai-busy')),
      value: p ? p.querySelector('textarea').value : null,
      btnOn: !!document.querySelector('#luckysheet-icon-ai.lsai-on'),
    };
  });
  const clickAct = act => page.evaluate(a => document.querySelector('#luckysheet-ai-panel [data-act="' + a + '"]').click(), act);
  const typeAndEnter = async text => { await page.focus('#luckysheet-ai-panel textarea'); await page.keyboard.type(text); await page.keyboard.press('Enter'); };

  // toolbar button
  const btn = await page.evaluate(() => {
    const b = document.getElementById('luckysheet-icon-ai');
    if (!b) return null;
    const r = b.getBoundingClientRect();
    return { inMore: !!b.closest('#luckysheet-icon-morebtn-div'), visible: r.width > 0 && getComputedStyle(b).visibility !== 'hidden', x: r.left + r.width / 2, y: r.top + r.height / 2 };
  });
  check('AI button is visible in the toolbar (not in "More")', !!btn && btn.visible && !btn.inMore, JSON.stringify(btn));
  const sep = await page.evaluate(() => !!document.getElementById('toolbar-separator-ai'));
  check('separator after the AI button', sep);
  const before = await info();
  if (btn && btn.visible && !btn.inMore) await page.mouse.click(btn.x, btn.y);
  else await page.evaluate(() => document.getElementById('luckysheet-icon-ai').click());
  await wait(400);
  let s = await info();
  check('button opens the panel', s.open && s.btnOn, JSON.stringify({ open: s.open, btnOn: s.btnOn }));
  check('workbook gets narrower by the panel width', Math.abs((before.wsW - s.wsW) - s.panelW) <= 2 && s.panelW >= 300, `${before.wsW} -> ${s.wsW}, panel ${s.panelW}`);
  check('grid canvas shrinks too', s.canvasW < before.canvasW - 300, `${before.canvasW} -> ${s.canvasW}`);
  check('panel sits at the right edge of the container', Math.abs(s.panelRight - s.containerW) <= 2, `${s.panelRight} vs ${s.containerW}`);
  check('empty state with examples', s.empty && (await page.evaluate(() => document.querySelectorAll('#luckysheet-ai-panel .lsai-example').length)) === 3);
  if (shot) await page.screenshot({ path: 'data/ai-panel-empty.png' });

  // typing goes into the textarea, not into a cell
  const a1Before = await page.evaluate(() => luckysheet.getCellValue(0, 0));
  await page.focus('#luckysheet-ai-panel textarea');
  await page.keyboard.type('hello there');
  s = await info();
  const editing = await page.evaluate(() => parseInt(getComputedStyle(document.getElementById('luckysheet-input-box')).top) > 0);
  check('typing stays in the panel (no cell editor)', s.value === 'hello there' && !editing, JSON.stringify({ v: s.value, editing }));
  await page.keyboard.down('Shift'); await page.keyboard.press('Enter'); await page.keyboard.up('Shift');
  await page.keyboard.type('second line');
  s = await info();
  check('Shift+Enter adds a new line', s.value === 'hello there\nsecond line', JSON.stringify(s.value));
  await page.keyboard.press('Enter');
  await wait(100);
  s = await info();
  check('Enter sends: user bubble, input cleared, busy', s.msgs[0] === 'user:hello there\nsecond line' && s.value === '' && s.busy, JSON.stringify(s));
  await wait(1300);
  s = await info();
  check('mock reply and tool line arrive', s.msgs[1] === 'assistant:(mock) You said: hello there\nsecond line' && /^lsai-ok:✓/.test(s.tools[0] || '') && !s.busy, JSON.stringify({ msgs: s.msgs, tools: s.tools, busy: s.busy }));
  check('cell A1 untouched', (await page.evaluate(() => luckysheet.getCellValue(0, 0))) === a1Before);

  // Ctrl+Z inside the textarea must not undo the sheet
  await page.evaluate(() => luckysheet.setCellValue(1, 1, 'keep'));
  await wait(300);
  await page.focus('#luckysheet-ai-panel textarea');
  await page.keyboard.down('Control'); await page.keyboard.press('z'); await page.keyboard.up('Control');
  await wait(1000);
  check('Ctrl+Z in the panel does not undo the sheet', (await page.evaluate(() => luckysheet.getCellValue(1, 1))) === 'keep');

  // safe text: markup is shown literally
  await typeAndEnter('<img src=x onerror="window.__xss=1"> **bold**');
  await wait(1300);
  const safe = await page.evaluate(() => ({ img: document.querySelectorAll('#luckysheet-ai-panel img').length, xss: window.__xss, strong: [...document.querySelectorAll('#luckysheet-ai-panel .lsai-msg strong')].map(e => e.textContent) }));
  check('user text is never parsed as HTML; **bold** renders', safe.img === 0 && safe.xss === undefined && safe.strong.includes('bold'), JSON.stringify(safe));

  // Stop
  await typeAndEnter('stop me');
  await wait(150);
  await clickAct('stop');
  await wait(900);
  s = await info();
  check('Stop ends the turn with "Stopped." and no reply', !s.busy && s.msgs[s.msgs.length - 1] === 'error:Stopped.' && !s.msgs.some(m => m.includes('You said: stop me')), JSON.stringify(s.msgs.slice(-2)));

  // example button sends
  await clickAct('new');
  await wait(100);
  s = await info();
  check('New chat clears the conversation', s.msgs.length === 0 && s.tools.length === 0 && s.empty);
  await page.evaluate(() => document.querySelector('#luckysheet-ai-panel .lsai-example').click());
  await wait(1200);
  s = await info();
  check('clicking an example sends it', s.msgs.length === 2 && s.msgs[0].startsWith('user:Make the header row bold'), JSON.stringify(s.msgs));

  // sheet switch and window resize
  await page.evaluate(() => luckysheet.setSheetActive(1));
  await wait(600);
  s = await info();
  check('panel stays open after a sheet switch', s.open && s.msgs.length === 2);
  await page.setViewport({ width: 1100, height: 800 });
  await wait(1000);
  s = await info();
  check('after a window resize the workbook still leaves room for the panel', s.open && Math.abs((s.containerW - s.wsW) - s.panelW) <= 3, `container ${s.containerW}, workbook ${s.wsW}, panel ${s.panelW}`);
  await page.setViewport({ width: 1400, height: 900 });
  await wait(1000);
  await page.evaluate(() => luckysheet.setSheetActive(0));
  await wait(400);
  if (shot) await page.screenshot({ path: 'data/ai-panel-chat.png' });

  // close
  await clickAct('close');
  await wait(400);
  s = await info();
  check('close hides the panel and restores the width', !s.open && !s.btnOn && Math.abs(s.wsW - before.wsW) <= 1, `${s.wsW} vs ${before.wsW}`);
  check('API: openAiPanel / closeAiPanel', await page.evaluate(async () => {
    luckysheet.openAiPanel(); await new Promise(r => setTimeout(r, 200));
    const a = getComputedStyle(document.getElementById('luckysheet-ai-panel')).display === 'flex';
    luckysheet.closeAiPanel(); await new Promise(r => setTimeout(r, 200));
    return a && getComputedStyle(document.getElementById('luckysheet-ai-panel')).display === 'none';
  }));

  // options that hide the button
  const recreate = opts => page.evaluate(async o => {
    const data = await (await fetch('../data/ai-fixture.json')).json();
    luckysheet.create(Object.assign({ container: 'luckysheet', lang: 'en', showinfobar: false, data }, o));
    await new Promise(r => setTimeout(r, 1500));
    return { btn: !!document.getElementById('luckysheet-icon-ai'), sep: !!document.getElementById('toolbar-separator-ai'), undo: !!document.getElementById('luckysheet-icon-undo'), panel: !!document.getElementById('luckysheet-ai-panel'), opened: luckysheet.openAiPanel() };
  }, opts);
  let r = await recreate({ showtoolbarConfig: { ai: false } });
  check('showtoolbarConfig {ai:false} hides the button and its separator, keeps the rest', !r.btn && !r.sep && r.undo, JSON.stringify(r));
  await page.evaluate(() => luckysheet.closeAiPanel());
  r = await recreate({ ai: { enabled: false } });
  check('ai.enabled false hides the button and the panel cannot open', !r.btn && r.opened === false, JSON.stringify(r));
  r = await recreate({});
  check('a new workbook has the button again and a fresh panel', r.btn && r.opened === true && (await info()).msgs.length === 0, JSON.stringify(r));

  check('no page errors', pageErrors.length === 0, pageErrors.slice(0, 5).join(' | '));
} finally {
  await browser.close();
}
console.log(`\n${n - failures}/${n} passed`);
process.exit(failures ? 1 : 0);
