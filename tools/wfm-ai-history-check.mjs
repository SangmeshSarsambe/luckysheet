// Session 11 manual check on WFM plan 3 (https://localhost:7141, any Ai:Provider; with Local the
// answers come from tools/local-llm-receiver.mjs). Saves are blocked as in wfm-ai-e2e.mjs.
//   1. a message: the reply bubble is sampled every 50 ms, so streaming shows as a growing text;
//   2. a second message, stopped after 3 s: the panel says "Stopped." (with Local, the receiver
//      marks that request .aborted: the server cancelled the model call);
//   3. the page is reloaded; History lists the chat; opening it shows the messages and tool
//      lines; a new message continues the same conversation.
//   node tools/wfm-ai-history-check.mjs "first message" "message to stop" "follow-up message"
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const [first, toStop, followUp] = process.argv.slice(2);
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(p => fs.existsSync(p));
const browser = await puppeteer.launch({ executablePath: exe, headless: 'new', acceptInsecureCerts: true, protocolTimeout: 0, args: ['--window-size=1500,950', '--ignore-certificate-errors'] });
const page = await browser.newPage();
await page.setViewport({ width: 1500, height: 950 });
const blocked = [], pageErrors = [], chatBodies = [];
await page.setRequestInterception(true);
page.on('request', r => {
  const u = r.url();
  if (/\/ai\/chat\b/i.test(u) && r.method() === 'POST') chatBodies.push(JSON.parse(r.postData() || '{}'));
  if (['GET', 'HEAD', 'OPTIONS'].includes(r.method()) || /\/ai\/(chat|conversations)\b/i.test(u) || /DocumentHub/i.test(u)) return r.continue();
  blocked.push(r.method() + ' ' + u.replace(/^https:\/\/localhost:7141/, ''));
  r.abort();
});
page.on('pageerror', e => pageErrors.push(String(e.message).slice(0, 200)));
page.on('dialog', d => d.dismiss());
const log = s => console.log(new Date().toISOString().slice(11, 19) + ' ' + s);
const wait = ms => new Promise(r => setTimeout(r, ms));

async function load() {
  await page.goto('https://localhost:7141/ResourcePlanner/ViewPlanSheet?planId=3', { timeout: 0 });
  await page.waitForFunction(() => window.luckysheet && luckysheet.getluckysheetfile && luckysheet.getluckysheetfile()?.some(f => f.data && f.data.length), { timeout: 0, polling: 500 });
  await wait(2000);
  await page.evaluate(() => luckysheet.openAiPanel());
}
async function send(text) {
  await page.focus('#luckysheet-ai-panel textarea');
  await page.evaluate(t => { const ta = document.querySelector('#luckysheet-ai-panel textarea'); ta.value = t; ta.dispatchEvent(new Event('input')); }, text);
  await page.keyboard.press('Enter');
}
const busy = () => page.evaluate(() => document.getElementById('luckysheet-ai-panel').classList.contains('lsai-busy'));
const panel = () => page.evaluate(() => {
  const p = document.getElementById('luckysheet-ai-panel');
  return { msgs: [...p.querySelectorAll('.lsai-msg')].map(m => m.className.replace('lsai-msg lsai-', '') + ': ' + m.textContent), tools: [...p.querySelectorAll('.lsai-tool')].map(e => e.textContent) };
});

await load();
// 1. streaming
await send(first);
log('SEND ' + first);
const lengths = [];
while (true) {
  const len = await page.evaluate(() => { const a = [...document.querySelectorAll('#luckysheet-ai-panel .lsai-msg.lsai-assistant')].pop(); return a ? a.textContent.length : 0; });
  if (!lengths.length || lengths[lengths.length - 1] !== len) lengths.push(len);
  if (!(await busy()) && len > 0) break;
  await wait(50);
}
let p = await panel();
log('  reply grew through ' + lengths.length + ' lengths: ' + lengths.slice(0, 12).join(' ') + (lengths.length > 12 ? ' ...' : ''));
log('  panel: ' + JSON.stringify(p));

// 2. Stop
await send(toStop);
log('SEND ' + toStop + ' (Stop in 3 s)');
await wait(3000);
await page.evaluate(() => document.querySelector('#luckysheet-ai-panel [data-act="stop"]').click());
await page.waitForFunction(() => !document.getElementById('luckysheet-ai-panel').classList.contains('lsai-busy'), { timeout: 10000 });
p = await panel();
log('  after Stop: ' + JSON.stringify(p.msgs.slice(-2)));

// 3. reload, History, open, continue
await wait(1000);
await load();
await page.evaluate(() => document.querySelector('#luckysheet-ai-panel [data-act="history"]').click());
await page.waitForFunction(() => document.querySelector('#luckysheet-ai-panel .lsai-hitem, #luckysheet-ai-panel .lsai-hnote:not(:empty)') && !/Loading/.test(document.querySelector('#luckysheet-ai-panel .lsai-history').textContent), { timeout: 10000 });
const items = await page.evaluate(() => [...document.querySelectorAll('#luckysheet-ai-panel .lsai-hitem')].map(e => ({ id: e.getAttribute('data-id'), title: e.querySelector('.lsai-htitle').textContent, when: e.querySelector('.lsai-hwhen').textContent })));
log('RELOADED. History: ' + JSON.stringify(items.slice(0, 5)));
const mine = items.find(i => i.title === first.slice(0, 100)) || items[0];
await page.evaluate(id => document.querySelector(`#luckysheet-ai-panel .lsai-hitem[data-id="${id}"]`).click(), mine.id);
await page.waitForFunction(() => document.querySelectorAll('#luckysheet-ai-panel .lsai-msg').length > 0, { timeout: 10000 });
p = await panel();
log('  opened ' + mine.id + ': ' + JSON.stringify(p));
const before = chatBodies.length;
await send(followUp);
log('SEND ' + followUp);
await wait(500);
await page.waitForFunction(() => !document.getElementById('luckysheet-ai-panel').classList.contains('lsai-busy'), { timeout: 0, polling: 200 });
p = await panel();
log('  sent with conversationId ' + chatBodies[before].conversationId + ' (opened ' + mine.id + ')');
log('  panel: ' + JSON.stringify(p.msgs.slice(-2)));
log('blocked non-GET: ' + (blocked.length ? blocked.join(', ') : 'none'));
log('page errors: ' + (pageErrors.length ? pageErrors.join(' | ') : 'none'));
await browser.close();
