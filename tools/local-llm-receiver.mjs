// A stand-in LLM for testing the AI assistant end to end: an OpenAI-compatible Chat Completions
// endpoint whose answers are written by hand (by a person, or by an agent in a shell).
// WFM uses it with Ai:Provider = Local (Ai:LocalEndpoint, default http://localhost:8787/v1).
// Switching to a real model later is configuration only (Ai:Provider = OpenAI + key + model).
//
//   node tools/local-llm-receiver.mjs serve  --dir <folder> [--port 8787]
//   node tools/local-llm-receiver.mjs next   --dir <folder> [--wait 590]   wait for the next unanswered
//                                                                           request, print a digest, exit
//   then write <folder>/responses/<id>.json, one of:
//     {"text": "answer"}
//     {"calls": [["tool_name", {args}], ...], "text": "optional text before the calls"}
//
// Each request waits (HTTP stays open) until its response file appears. Everything is kept:
// requests/<id>.json (the raw OpenAI request), responses/<id>.json, and a log. A request whose
// caller went away (Stop, timeout) is marked requests/<id>.aborted and skipped by "next".
// Token counts in "usage" are estimates (characters / 4): only a real model reports real ones.
// "stream": true is answered as OpenAI does (Server-Sent Events of chat.completion.chunk): the text
// in small pieces a little apart (so streaming can be seen), then the tool calls, then usage.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';

const args = process.argv.slice(2);
const cmd = args[0];
const opt = (name, def) => { const i = args.indexOf('--' + name); return i >= 0 ? args[i + 1] : def; };
const dir = path.resolve(opt('dir', 'data/llm-exchange'));
const reqDir = path.join(dir, 'requests'), resDir = path.join(dir, 'responses');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const idOf = n => String(n).padStart(4, '0');

if (cmd === 'serve') serve();
else if (cmd === 'next') next();
else { console.error('usage: serve --dir D [--port P] | next --dir D [--wait S]'); process.exit(1); }

// ------------------------------------------------------------------ serve
function serve() {
  fs.mkdirSync(reqDir, { recursive: true });
  fs.mkdirSync(resDir, { recursive: true });
  const port = Number(opt('port', 8787));
  let n = fs.readdirSync(reqDir).filter(f => f.endsWith('.json')).length;
  const log = line => { const s = new Date().toISOString().slice(11, 19) + ' ' + line; console.log(s); fs.appendFileSync(path.join(dir, 'receiver.log'), s + '\n'); };

  http.createServer(async (req, res) => {
    const url = req.url.replace(/\/+$/, '');
    if (req.method === 'GET' && url.endsWith('/health')) return send(res, 200, { ok: true, waiting: pendingIds().length });
    if (req.method !== 'POST' || !url.endsWith('/chat/completions')) return send(res, 404, { error: { message: 'Only POST /v1/chat/completions is served here.' } });
    let raw = '';
    for await (const chunk of req) raw += chunk;
    let body;
    try { body = JSON.parse(raw); } catch { return send(res, 400, { error: { message: 'Body is not JSON.' } }); }

    const id = idOf(++n);
    fs.writeFileSync(path.join(reqDir, id + '.json'), JSON.stringify(body, null, 1));
    log(`REQUEST ${id} messages=${body.messages?.length} tools=${body.tools?.length ?? 0}`);
    let gone = false;
    res.on('close', () => { if (!res.writableEnded) { gone = true; fs.writeFileSync(path.join(reqDir, id + '.aborted'), ''); log(`ABORTED ${id} (the caller went away)`); } });

    const file = path.join(resDir, id + '.json');
    let answer = null;
    while (!gone && !answer) {
      await sleep(300);
      if (!fs.existsSync(file)) continue;
      try { answer = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { /* still being written */ }
    }
    if (gone) return;
    const out = completion(id, body, answer);
    if (body.stream) await sendStream(res, out, body);
    else send(res, 200, out);
    const m = out.choices[0].message;
    log(`ANSWER  ${id} ${m.tool_calls ? 'calls=' + m.tool_calls.map(c => c.function.name).join(',') : 'text'}${m.content ? ' "' + m.content.slice(0, 60).replace(/\n/g, ' ') + '"' : ''}`);
  }).listen(port, '127.0.0.1', () => log(`local LLM receiver on http://localhost:${port}/v1, folder ${dir}`));
}

function completion(id, body, answer) {
  const calls = (answer.calls || []).map(([name, a], i) => ({
    id: `call_${id}_${i}`, type: 'function', function: { name, arguments: JSON.stringify(a ?? {}) },
  }));
  const text = typeof answer.text === 'string' && answer.text.length ? answer.text : null;
  const promptTokens = Math.ceil(JSON.stringify(body.messages ?? []).length / 4 + JSON.stringify(body.tools ?? []).length / 4);
  const completionTokens = Math.max(1, Math.ceil(((text ?? '').length + JSON.stringify(calls).length) / 4));
  return {
    id: 'chatcmpl-local-' + id, object: 'chat.completion', created: Math.floor(Date.now() / 1000), model: body.model,
    choices: [{ index: 0, message: { role: 'assistant', content: text, ...(calls.length ? { tool_calls: calls } : {}) }, finish_reason: calls.length ? 'tool_calls' : 'stop' }],
    usage: { prompt_tokens: promptTokens, completion_tokens: completionTokens, total_tokens: promptTokens + completionTokens },
  };
}

async function sendStream(res, out, body) {
  res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-cache' });
  const base = { id: out.id, object: 'chat.completion.chunk', created: out.created, model: out.model };
  const chunk = (delta, finish = null) => res.write('data: ' + JSON.stringify({ ...base, choices: [{ index: 0, delta, finish_reason: finish }] }) + '\n\n');
  const m = out.choices[0].message;
  chunk({ role: 'assistant', content: '' });
  for (const piece of (m.content || '').match(/[\s\S]{1,12}/g) || []) {
    if (res.destroyed) return;
    chunk({ content: piece });
    await sleep(40);
  }
  (m.tool_calls || []).forEach((c, index) => chunk({ tool_calls: [{ index, id: c.id, type: 'function', function: { name: c.function.name, arguments: c.function.arguments } }] }));
  chunk({}, out.choices[0].finish_reason);
  if (body.stream_options && body.stream_options.include_usage)
    res.write('data: ' + JSON.stringify({ ...base, choices: [], usage: out.usage }) + '\n\n');
  res.end('data: [DONE]\n\n');
}

function send(res, status, obj) {
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(obj));
}

function pendingIds() {
  if (!fs.existsSync(reqDir)) return [];
  return fs.readdirSync(reqDir).filter(f => f.endsWith('.json')).map(f => f.slice(0, -5)).sort()
    .filter(id => !fs.existsSync(path.join(resDir, id + '.json')) && !fs.existsSync(path.join(reqDir, id + '.aborted')));
}

// ------------------------------------------------------------------ next
async function next() {
  const until = Date.now() + Number(opt('wait', 590)) * 1000;
  let id;
  while (!(id = pendingIds()[0])) {
    if (Date.now() > until) { console.log('no request waiting'); process.exit(2); }
    await sleep(500);
  }
  await sleep(200);
  const body = JSON.parse(fs.readFileSync(path.join(reqDir, id + '.json'), 'utf8'));
  console.log(digest(id, body));
}

// A compact view: the system prompt and tool schemas in full only when they change.
function digest(id, body) {
  const seenFile = path.join(dir, 'seen.json');
  const seen = fs.existsSync(seenFile) ? JSON.parse(fs.readFileSync(seenFile, 'utf8')) : { system: {}, tools: {} };
  const out = [];
  const tools = body.tools || [];
  out.push(`REQUEST ${id}  model=${body.model}  max_tokens=${body.max_completion_tokens ?? body.max_tokens ?? '-'}  tool_choice=${JSON.stringify(body.tool_choice ?? null)}  parallel=${body.parallel_tool_calls ?? '-'}`);
  const toolLines = [];
  for (const t of tools) {
    const f = t.function, h = hash(JSON.stringify(f));
    if (seen.tools[f.name] === h) continue;
    seen.tools[f.name] = h;
    toolLines.push(`  ${f.name}: ${f.description}\n    params ${JSON.stringify(f.parameters)}`);
  }
  out.push(`TOOLS (${tools.length}): ${tools.map(t => t.function.name).join(', ')}`);
  if (toolLines.length) out.push('NEW/CHANGED TOOL DEFINITIONS:\n' + toolLines.join('\n'));
  for (const m of body.messages || []) {
    const text = contentText(m.content);
    if (m.role === 'system' || m.role === 'developer') {
      const h = hash(text);
      if (seen.system[h]) { out.push(`[${m.role}] (same as request ${seen.system[h]}, ${text.length} chars)`); continue; }
      seen.system[h] = id;
      out.push(`[${m.role}]\n${text}`);
    } else if (m.role === 'assistant') {
      const calls = (m.tool_calls || []).map(c => `${c.function.name}(${c.function.arguments}) #${c.id}`);
      out.push(`[assistant] ${text ?? ''}${calls.length ? (text ? '\n  ' : '') + 'CALLS ' + calls.join('\n        ') : ''}`);
    } else if (m.role === 'tool') {
      out.push(`[tool #${m.tool_call_id}] ${text}`);
    } else {
      out.push(`[${m.role}] ${text}`);
    }
  }
  fs.writeFileSync(seenFile, JSON.stringify(seen));
  out.push(`\nANSWER: write ${path.join(resDir, id + '.json')}`);
  return out.join('\n');
}

function contentText(c) {
  if (c == null) return null;
  if (typeof c === 'string') return c;
  return c.map(p => p.text ?? JSON.stringify(p)).join('');
}

function hash(s) { return crypto.createHash('sha1').update(s).digest('hex').slice(0, 12); }
