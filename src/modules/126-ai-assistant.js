// (custom) AI assistant: the "AI" toolbar button and the chat side panel.
//
// prompt.txt sessions 1 and 3:
//   - ai.mock true: the panel answers locally with mock replies (no server)
//   - ai.mock false: httpTransport talks to the server (POST ai.url, contract A4): it sends the
//     message with a compact sheet context, runs the returned tool calls in order, sends all
//     results back, and repeats until done. Stop aborts the request and ends the loop.
//   - setTransport(fn) can still replace the transport (tests)
//   - tool activity, errors and the destructive-action confirm card are rendered here
// Session 4 moves the tool runner to src/engine/ai-tools.js; for now only get_sheet_overview.
//
// Layout: like the chart panel (modules/075-Io.js) the panel is a child of the container,
// pinned to its right edge; modules/054-rr.js ($t) subtracts its width from the workbook, so
// the grid, toolbar and sheet bar shrink instead of being covered.
//
// Safety: text from the user or the model is never inserted as HTML. renderText() builds
// text nodes and only understands **bold** and line breaks.
import { lazyInit } from "./000-runtime-header.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";
import { $t, rr } from "./054-rr.js";
import { sheetPosition } from "./013-Et.store-getters.js";
import { columnIndexToLetters } from "./099-ht.js";

    const DEFAULTS = { enabled: true, url: "/ai/chat", mock: true };
    const PANEL_ID = "luckysheet-ai-panel";
    const EXAMPLES = [
        "Make the header row bold with a light grey background",
        "Add a total row under the data",
        "Freeze the first row and sort by the first column",
    ];
    const ICON = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
        '<path d="M10 2.5l1.9 5.1 5.1 1.9-5.1 1.9L10 16.5l-1.9-5.1L3 9.5l5.1-1.9z"/><path d="M18 13l.95 2.55L21.5 16.5l-2.55.95L18 20l-.95-2.55L14.5 16.5l2.55-.95z"/></svg>';

    function cfg() {
        return Object.assign({}, DEFAULTS, settings && settings.ai || {})
    }

    // ------------------------------------------------------------ styles

    function ensureStyle() {
        if (document.getElementById("luckysheet-ai-style"))
            return;
        const st = document.createElement("style");
        st.id = "luckysheet-ai-style";
        st.textContent = `
#luckysheet-icon-ai .lsai-btn{display:inline-flex;align-items:center;gap:4px;padding:0 6px;height:24px;border-radius:12px;color:#1a5fb4;font-weight:600;font-size:12px;line-height:24px}
#luckysheet-icon-ai:hover .lsai-btn,#luckysheet-icon-ai.lsai-on .lsai-btn{background:#e8f1fd}
#${PANEL_ID}{position:absolute;top:1px;bottom:1px;right:0;width:360px;display:none;flex-direction:column;background:#fff;border-left:1px solid #dadce0;box-shadow:-2px 0 8px rgba(0,0,0,.08);z-index:1004;font:13px/1.45 -apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#202124;box-sizing:border-box;user-select:text}
#${PANEL_ID} *{box-sizing:border-box}
#${PANEL_ID} .lsai-head{flex:none;height:44px;display:flex;align-items:center;gap:6px;padding:0 8px 0 14px;border-bottom:1px solid #e8eaed}
#${PANEL_ID} .lsai-title{flex:1;display:flex;align-items:center;gap:6px;font-size:14px;font-weight:600}
#${PANEL_ID} .lsai-title svg{color:#1a73e8}
#${PANEL_ID} .lsai-iconbtn{border:0;background:none;cursor:pointer;color:#5f6368;border-radius:4px;padding:4px 8px;font:inherit;font-size:12px}
#${PANEL_ID} .lsai-iconbtn:hover{background:#f1f3f4;color:#202124}
#${PANEL_ID} .lsai-close{font-size:18px;line-height:1;padding:2px 8px}
#${PANEL_ID} .lsai-list{flex:1;min-height:0;overflow-y:auto;padding:12px 12px 4px}
#${PANEL_ID} .lsai-empty{color:#5f6368;padding:18px 6px}
#${PANEL_ID} .lsai-empty h4{margin:0 0 4px;font-size:15px;color:#202124}
#${PANEL_ID} .lsai-empty p{margin:0 0 12px}
#${PANEL_ID} .lsai-example{display:block;width:100%;text-align:left;margin:0 0 6px;padding:8px 10px;border:1px solid #dadce0;border-radius:8px;background:#fff;cursor:pointer;font:inherit;color:#1a5fb4}
#${PANEL_ID} .lsai-example:hover{background:#f6f9fe;border-color:#aecbfa}
#${PANEL_ID} .lsai-msg{margin:0 0 10px;display:flex}
#${PANEL_ID} .lsai-msg>div{max-width:88%;padding:7px 11px;border-radius:12px;white-space:pre-wrap;word-wrap:break-word;overflow-wrap:anywhere}
#${PANEL_ID} .lsai-user{justify-content:flex-end}
#${PANEL_ID} .lsai-user>div{background:#1a73e8;color:#fff;border-bottom-right-radius:4px}
#${PANEL_ID} .lsai-assistant>div{background:#f1f3f4;border-bottom-left-radius:4px}
#${PANEL_ID} .lsai-error>div{background:#fce8e6;color:#a50e0e;border-radius:8px;max-width:100%}
#${PANEL_ID} .lsai-tool{margin:-4px 0 8px 4px;font-size:12px;color:#5f6368;display:flex;gap:6px;align-items:baseline}
#${PANEL_ID} .lsai-tool .lsai-mark{width:12px;flex:none;text-align:center}
#${PANEL_ID} .lsai-tool.lsai-ok .lsai-mark{color:#188038}
#${PANEL_ID} .lsai-tool.lsai-fail{color:#a50e0e}
#${PANEL_ID} .lsai-confirm{margin:0 0 10px;border:1px solid #f9ab00;background:#fef7e0;border-radius:8px;padding:10px 12px}
#${PANEL_ID} .lsai-confirm-title{font-weight:600;margin-bottom:2px}
#${PANEL_ID} .lsai-confirm-actions{display:flex;gap:8px;margin-top:8px}
#${PANEL_ID} .lsai-confirm-done{margin-top:6px;font-size:12px;color:#5f6368}
#${PANEL_ID} .lsai-btn2{height:28px;padding:0 14px;border-radius:14px;border:1px solid #dadce0;background:#fff;cursor:pointer;font:inherit}
#${PANEL_ID} .lsai-btn2:hover{background:#f1f3f4}
#${PANEL_ID} .lsai-btn2.lsai-primary{background:#1a73e8;border-color:#1a73e8;color:#fff}
#${PANEL_ID} .lsai-btn2.lsai-primary:hover{background:#1765cc}
#${PANEL_ID} .lsai-btn2:disabled{opacity:.5;cursor:default}
#${PANEL_ID} .lsai-thinking{display:none;margin:0 0 10px;color:#5f6368;font-size:12px}
#${PANEL_ID} .lsai-thinking i{display:inline-block;width:5px;height:5px;margin-right:3px;border-radius:50%;background:#9aa0a6;animation:lsai-dot 1s infinite ease-in-out}
#${PANEL_ID} .lsai-thinking i:nth-child(2){animation-delay:.15s}
#${PANEL_ID} .lsai-thinking i:nth-child(3){animation-delay:.3s;margin-right:6px}
@keyframes lsai-dot{0%,80%,100%{opacity:.3}40%{opacity:1}}
#${PANEL_ID}.lsai-busy .lsai-thinking{display:block}
#${PANEL_ID} .lsai-foot{flex:none;padding:8px 12px 12px;border-top:1px solid #e8eaed}
#${PANEL_ID} .lsai-inputbox{display:flex;align-items:flex-end;gap:6px;border:1px solid #dadce0;border-radius:18px;padding:5px 5px 5px 12px;background:#fff}
#${PANEL_ID} .lsai-inputbox:focus-within{border-color:#1a73e8;box-shadow:0 0 0 1px #1a73e8}
#${PANEL_ID} textarea{flex:1;border:0;outline:0;resize:none;font:inherit;line-height:20px;height:20px;max-height:140px;padding:3px 0;margin:0;background:transparent;color:inherit}
#${PANEL_ID} .lsai-send,#${PANEL_ID} .lsai-stop{flex:none;width:30px;height:30px;border-radius:50%;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#fff;background:#1a73e8}
#${PANEL_ID} .lsai-send:disabled{background:#dadce0;cursor:default}
#${PANEL_ID} .lsai-stop{display:none;background:#5f6368}
#${PANEL_ID}.lsai-busy .lsai-send{display:none}
#${PANEL_ID}.lsai-busy .lsai-stop{display:flex}
#${PANEL_ID} .lsai-hint{margin-top:6px;font-size:11px;color:#80868b;text-align:center}
`;
        document.head.appendChild(st)
    }

    // ------------------------------------------------------------ state

    // conversationId is used from session 3 on (POST /ai/chat)
    const state = { busy: false, abort: null, conversationId: null, count: 0 };

    function panel() {
        const p = document.getElementById(PANEL_ID);
        return p && p.isConnected ? p : null
    }

    function panelEl() {
        let p = panel();
        if (p)
            return p;
        ensureStyle();
        const host = document.getElementById(store.container) || document.body;
        // the container is emptied when a workbook is (re)created: start a fresh chat
        resetState();
        host !== document.body && getComputedStyle(host).position === "static" && (host.style.position = "relative");
        p = document.createElement("div");
        p.id = PANEL_ID;
        p.className = "luckysheet-mousedown-cancel";
        p.setAttribute("role", "complementary");
        p.setAttribute("aria-label", "AI assistant");
        p.innerHTML =
            '<div class="lsai-head"><div class="lsai-title">' + ICON + '<span>AI Assistant</span></div>' +
            '<button type="button" class="lsai-iconbtn" data-act="new" title="Start a new chat">New chat</button>' +
            '<button type="button" class="lsai-iconbtn lsai-close" data-act="close" title="Close" aria-label="Close">×</button></div>' +
            '<div class="lsai-list" aria-live="polite"><div class="lsai-thinking"><i></i><i></i><i></i>Thinking…</div></div>' +
            '<div class="lsai-foot"><div class="lsai-inputbox">' +
            '<textarea class="luckysheet-mousedown-cancel" rows="1" placeholder="Ask AI to change the sheet…" aria-label="Message"></textarea>' +
            '<button type="button" class="lsai-send" data-act="send" title="Send (Enter)" aria-label="Send" disabled>' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 20.5 21 12 3 3.5v6.6L15 12 3 13.9z"/></svg></button>' +
            '<button type="button" class="lsai-stop" data-act="stop" title="Stop" aria-label="Stop">' +
            '<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><rect width="12" height="12" rx="2"/></svg></button>' +
            '</div><div class="lsai-hint">Enter to send · Shift+Enter for a new line · AI can make mistakes</div></div>';
        host.appendChild(p);
        // keep the sheet's shortcuts (typing into cells, Delete, arrows, Ctrl+Z, zoom) away from the panel
        for (const t of ["mousedown", "keydown", "keyup", "keypress", "dblclick", "click", "contextmenu", "paste", "copy", "cut", "wheel"])
            p.addEventListener(t, ev => ev.stopPropagation());
        const ta = p.querySelector("textarea");
        ta.addEventListener("input", () => { autoGrow(ta); syncSend() });
        ta.addEventListener("keydown", ev => {
            if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing) {
                ev.preventDefault();
                submit()
            } else if (ev.key === "Escape" && state.busy) {
                ev.preventDefault();
                stop()
            }
        });
        p.addEventListener("click", ev => {
            const a = ev.target.closest("[data-act]");
            if (!a || !p.contains(a))
                return;
            const act = a.getAttribute("data-act");
            act === "close" ? close() : act === "new" ? newChat() : act === "send" ? submit() : act === "stop" ? stop() :
                act === "example" && (ta.value = a.textContent, autoGrow(ta), submit())
        });
        renderEmpty();
        return p
    }

    function resetState() {
        state.abort && state.abort.abort();
        state.busy = false;
        state.abort = null;
        state.conversationId = null;
        state.count = 0
    }

    // ------------------------------------------------------------ rendering

    // text -> nodes: line breaks and **bold** only; everything else is literal text
    function renderText(el, text) {
        el.textContent = "";
        String(text == null ? "" : text).split(/(\*\*[^*\n]+\*\*)/).forEach(part => {
            if (/^\*\*[^*\n]+\*\*$/.test(part)) {
                const b = document.createElement("strong");
                b.textContent = part.slice(2, -2);
                el.appendChild(b)
            } else if (part)
                el.appendChild(document.createTextNode(part))
        });
        return el
    }

    function list() {
        return panelEl().querySelector(".lsai-list")
    }

    // new items go above the "thinking" indicator, which stays last
    function append(node) {
        const l = list();
        const empty = l.querySelector(".lsai-empty");
        empty && empty.remove();
        l.insertBefore(node, l.querySelector(".lsai-thinking"));
        l.scrollTop = l.scrollHeight;
        return node
    }

    function renderEmpty() {
        const l = list();
        if (l.querySelector(".lsai-empty"))
            return;
        const box = document.createElement("div");
        box.className = "lsai-empty";
        box.innerHTML = "<h4>What should I do with this sheet?</h4><p>Describe a change in plain words. Try:</p>";
        for (const t of EXAMPLES) {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "lsai-example";
            b.setAttribute("data-act", "example");
            b.textContent = t;
            box.appendChild(b)
        }
        l.insertBefore(box, l.firstChild)
    }

    // role: "user" | "assistant" | "error". Returns { el, set(text) } so streamed text can grow.
    function addMessage(role, text) {
        const row = document.createElement("div");
        row.className = "lsai-msg lsai-" + role;
        const bubble = document.createElement("div");
        row.appendChild(bubble);
        renderText(bubble, text);
        append(row);
        state.count++;
        return {
            el: row,
            set(t) { renderText(bubble, t); list().scrollTop = list().scrollHeight }
        }
    }

    // a grey line under the conversation: "… Writing B2:D9" -> "✓ Wrote B2:D9" / "✗ Failed: …"
    function addToolLine(text) {
        const row = document.createElement("div");
        row.className = "lsai-tool lsai-running";
        row.innerHTML = '<span class="lsai-mark">…</span><span class="lsai-text"></span>';
        row.querySelector(".lsai-text").textContent = text;
        append(row);
        return {
            el: row,
            done(ok, t) {
                row.className = "lsai-tool " + (ok ? "lsai-ok" : "lsai-fail");
                row.querySelector(".lsai-mark").textContent = ok ? "✓" : "✗";
                t != null && (row.querySelector(".lsai-text").textContent = t)
            }
        }
    }

    // Confirm card for destructive actions (session 10). Resolves true (Apply) or false (Cancel).
    function confirmAction(opts = {}) {
        return new Promise(resolve => {
            const card = document.createElement("div");
            card.className = "lsai-confirm";
            card.innerHTML = '<div class="lsai-confirm-title"></div><div class="lsai-confirm-detail"></div>' +
                '<div class="lsai-confirm-actions"><button type="button" class="lsai-btn2 lsai-primary" data-c="1"></button>' +
                '<button type="button" class="lsai-btn2" data-c="0">Cancel</button></div>';
            card.querySelector(".lsai-confirm-title").textContent = opts.title || "Apply this change?";
            renderText(card.querySelector(".lsai-confirm-detail"), opts.detail || "");
            card.querySelector('[data-c="1"]').textContent = opts.applyLabel || "Apply";
            card.addEventListener("click", ev => {
                const b = ev.target.closest("[data-c]");
                if (!b)
                    return;
                const ok = b.getAttribute("data-c") === "1";
                card.querySelectorAll("button").forEach(x => x.disabled = true);
                const d = document.createElement("div");
                d.className = "lsai-confirm-done";
                d.textContent = ok ? "Applied." : "Cancelled.";
                card.appendChild(d);
                resolve(ok)
            });
            append(card)
        })
    }

    function setBusy(b) {
        state.busy = b;
        const p = panelEl();
        p.classList.toggle("lsai-busy", b);
        syncSend();
        const l = list();
        l.scrollTop = l.scrollHeight
    }

    function syncSend() {
        const p = panel();
        p && (p.querySelector(".lsai-send").disabled = state.busy || !p.querySelector("textarea").value.trim())
    }

    function autoGrow(ta) {
        ta.style.height = "20px";
        ta.style.height = Math.min(ta.scrollHeight, 140) + "px"
    }

    // ------------------------------------------------------------ transport

    // Transport seam. The panel only knows sendToAi(message, onEvent, signal) -> Promise.
    // onEvent receives:
    //   { type: "text", text }                         assistant text (whole text so far)
    //   { type: "toolStart", id, summary }             a tool started ("Writing B2:D9")
    //   { type: "toolDone", id, ok, summary, error }   it finished
    //   { type: "error", message }                     shown as an error line
    //   { type: "done" }                               the turn is over
    // and may call ctx.confirm({ title, detail }) -> Promise<boolean> before destructive tools.
    function mockTransport(message, onEvent, signal) {
        const wait = ms => new Promise((res, rej) => {
            const t = setTimeout(res, ms);
            signal && signal.addEventListener("abort", () => { clearTimeout(t); rej(abortError()) }, { once: true })
        });
        return (async () => {
            await wait(600);
            onEvent({ type: "toolStart", id: "mock_1", summary: "Looking at the sheet (mock)" });
            await wait(300);
            onEvent({ type: "toolDone", id: "mock_1", ok: true, summary: "Looked at the sheet (mock)" });
            onEvent({ type: "text", text: "(mock) You said: " + message });
            onEvent({ type: "done" })
        })()
    }
    // ------------------------------------------------------------ sheet context (A8.1)

    // Session 3: the context sent once per user message, and the temporary tool
    // get_sheet_overview (same shape). Compact on purpose: names, used size, the header row and
    // at most 5 rows, cells cut to 60 characters, numbers as numbers, no trailing empty cells.
    // The model calls read tools when it needs more (session 4).
    const CTX_MAX_COLS = 30, CTX_SAMPLE_ROWS = 5, CTX_CELL_CHARS = 60;

    function clip(s) {
        s = String(s);
        return s.length > CTX_CELL_CHARS ? s.slice(0, CTX_CELL_CHARS) : s
    }

    // a cell object -> number | boolean | string | null
    function cellOut(cell) {
        if (cell == null)
            return null;
        if (typeof cell !== "object")
            return typeof cell === "number" || typeof cell === "boolean" ? cell : clip(cell);
        let v = cell.v;
        // rich text keeps its pieces in ct.s
        if (v == null && cell.ct && Array.isArray(cell.ct.s))
            v = cell.ct.s.map(p => p && p.v != null ? p.v : "").join("");
        if (v == null || v === "")
            return null;
        if (typeof v === "number" || typeof v === "boolean")
            return v;
        return clip(cell.m != null && cell.m !== "" ? cell.m : v)
    }

    // read access to one sheet's cells, loaded (data) or not yet loaded (celldata)
    function sheetReader(file) {
        if (Array.isArray(file.data) && file.data.length) {
            const d = file.data;
            let rows = 0, cols = 0;
            for (let r = d.length - 1; r >= 0 && !rows; r--) {
                const row = d[r];
                if (row) for (let c = row.length - 1; c >= 0; c--) if (cellOut(row[c]) != null) { rows = r + 1; break }
            }
            for (let r = 0; r < rows; r++) {
                const row = d[r];
                if (row) for (let c = row.length - 1; c >= cols; c--) if (cellOut(row[c]) != null) { cols = c + 1; break }
            }
            return { rows, cols, get: (r, c) => d[r] ? cellOut(d[r][c]) : null }
        }
        const map = new Map();
        let rows = 0, cols = 0;
        for (const x of file.celldata || []) {
            if (!x || cellOut(x.v) == null)
                continue;
            map.set(x.r + ":" + x.c, x.v);
            rows = Math.max(rows, x.r + 1);
            cols = Math.max(cols, x.c + 1)
        }
        return { rows, cols, get: (r, c) => cellOut(map.get(r + ":" + c)) }
    }

    function a1(r, c) {
        return columnIndexToLetters(c) + (r + 1)
    }

    function selectionText() {
        const sel = store.luckysheet_select_save;
        const s = Array.isArray(sel) && sel.length ? sel[sel.length - 1] : null;
        if (!s || !s.row || !s.column)
            return null;
        const start = a1(s.row[0], s.column[0]), end = a1(s.row[1], s.column[1]);
        return start === end ? start : start + ":" + end
    }

    // values of row r in columns 0..cols-1 (at most CTX_MAX_COLS), trailing empty cells removed
    function rowValues(reader, r, cols) {
        const out = [];
        for (let c = 0; c < Math.min(cols, CTX_MAX_COLS); c++)
            out.push(reader.get(r, c));
        while (out.length && out[out.length - 1] == null)
            out.pop();
        return out
    }

    function buildContext() {
        const files = store.luckysheetfile || [];
        const activePos = sheetPosition(store.currentSheetIndex);
        const sheets = [];
        let active = null, reader = null;
        files.forEach((f, i) => {
            if (f.hide == 1)
                return;
            const rd = sheetReader(f);
            sheets.push({ name: f.name, rows: rd.rows, cols: rd.cols, active: i === activePos });
            i === activePos && (active = f, reader = rd)
        });
        const ctx = {
            workbookName: settings && settings.title ? clip(settings.title) : null,
            activeSheet: active ? active.name : null,
            selection: selectionText(),
            sheets,
            usedRange: null,
            headers: [],
            sample: []
        };
        if (reader && reader.rows) {
            ctx.usedRange = "A1:" + a1(reader.rows - 1, reader.cols - 1);
            // the header row: the first row with a value
            let h = 0;
            while (h < reader.rows && !rowValues(reader, h, reader.cols).length)
                h++;
            ctx.headers = rowValues(reader, h, reader.cols);
            for (let r = h + 1; r < reader.rows && ctx.sample.length < CTX_SAMPLE_ROWS; r++)
                ctx.sample.push(rowValues(reader, r, reader.cols))
        }
        return ctx
    }

    // ------------------------------------------------------------ tools (temporary, session 3)

    // Session 4 moves this to src/engine/ai-tools.js with the real catalog (ai/tools.json).
    const TOOLS = {
        get_sheet_overview: {
            run: () => buildContext(),
            start: () => "Looking at the sheet",
            done: () => "Looked at the sheet"
        }
    };

    function toolOf(name) {
        return typeof name === "string" && Object.prototype.hasOwnProperty.call(TOOLS, name) ? TOOLS[name] : null
    }

    // never throws: { ok, result } or { ok:false, error }
    function runTool(name, args) {
        const t = toolOf(name);
        if (!t)
            return { ok: !1, error: "Unknown tool \"" + name + "\"." };
        try {
            return { ok: !0, result: t.run(args || {}) }
        } catch (e) {
            return { ok: !1, error: e && e.message ? e.message : String(e) }
        }
    }

    // ------------------------------------------------------------ server transport (contract A4)

    async function postChat(body, signal) {
        const res = await fetch(cfg().url, {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify(body),
            signal
        });
        let data = null;
        try {
            data = await res.json()
        } catch (e) {
            if (signal && signal.aborted)
                throw abortError()
        }
        if (!res.ok)
            throw new Error(data && data.error ? data.error : "The AI service answered with an error (HTTP " + res.status + ").");
        if (!data || !data.conversationId)
            throw new Error("The AI service sent an answer this panel does not understand.");
        return data
    }

    // POST the message and the sheet context; run the tool calls in order; POST all their
    // results (no context); repeat until done. Stop aborts the fetch and ends the loop.
    async function httpTransport(message, onEvent, signal) {
        let context = null;
        try {
            context = buildContext()
        } catch (e) { }
        let data = await postChat({ conversationId: state.conversationId, message, toolResults: null, context }, signal);
        for (let round = 0; round < 100; round++) {
            state.conversationId = data.conversationId;
            data.text && onEvent({ type: "text", text: data.text });
            const calls = Array.isArray(data.toolCalls) ? data.toolCalls : [];
            if (data.done || !calls.length)
                break;
            const results = [];
            for (const call of calls) {
                if (signal && signal.aborted)
                    throw abortError();
                const t = toolOf(call.name);
                onEvent({ type: "toolStart", id: call.id, name: call.name, summary: t ? t.start(call.args) : "Running " + call.name });
                const r = runTool(call.name, call.args);
                onEvent({ type: "toolDone", id: call.id, ok: r.ok, error: r.error, summary: t && r.ok ? t.done(call.args, r.result) : call.name });
                results.push(r.ok ? { id: call.id, ok: !0, result: r.result } : { id: call.id, ok: !1, error: r.error })
            }
            data = await postChat({ conversationId: state.conversationId, message: null, toolResults: results, context: null }, signal)
        }
        onEvent({ type: "done" })
    }

    function abortError() {
        const e = new Error("aborted");
        e.name = "AbortError";
        return e
    }

    let customTransport = null;
    function sendToAi(message, onEvent, signal) {
        const t = customTransport || (cfg().mock ? mockTransport : httpTransport);
        return t(message, onEvent, signal, { confirm: confirmAction, config: cfg() })
    }

    // ------------------------------------------------------------ actions

    async function submit() {
        const p = panelEl(), ta = p.querySelector("textarea");
        const text = ta.value.trim();
        if (!text || state.busy)
            return;
        ta.value = "";
        autoGrow(ta);
        addMessage("user", text);
        const ctrl = new AbortController();
        state.abort = ctrl;
        setBusy(true);
        let reply = null;
        const tools = new Map();
        const onEvent = ev => {
            if (ctrl.signal.aborted || !ev)
                return;
            if (ev.type === "text")
                reply ? reply.set(ev.text) : reply = addMessage("assistant", ev.text);
            else if (ev.type === "toolStart") {
                // text after a tool call starts a new bubble
                reply = null;
                tools.set(ev.id, addToolLine(ev.summary || ev.name || "Working…"))
            } else if (ev.type === "toolDone") {
                const line = tools.get(ev.id) || addToolLine(ev.summary || ev.name || "");
                line.done(ev.ok !== false, ev.ok === false ? "Failed: " + (ev.error || ev.summary || "unknown error") : ev.summary)
            } else if (ev.type === "error")
                addMessage("error", ev.message || "Something went wrong.")
            // "done": the turn ends when the transport's promise settles
        };
        try {
            await sendToAi(text, onEvent, ctrl.signal)
        } catch (e) {
            if (!ctrl.signal.aborted)
                addMessage("error", e && e.message ? e.message : "Something went wrong.")
        } finally {
            if (state.abort === ctrl) {
                state.abort = null;
                setBusy(false);
                // tool lines left running (stopped or failed mid-turn) are marked as not finished
                tools.forEach(l => l.el.classList.contains("lsai-running") && l.done(false, l.el.querySelector(".lsai-text").textContent + " (stopped)"));
                ctrl.signal.aborted && addMessage("error", "Stopped.")
            }
        }
    }

    function stop() {
        state.abort && state.abort.abort()
    }

    function newChat() {
        stop();
        const l = list();
        l.querySelectorAll(":scope > :not(.lsai-thinking)").forEach(n => n.remove());
        resetState();
        setBusy(false);
        renderEmpty();
        const ta = panelEl().querySelector("textarea");
        ta.value = "";
        autoGrow(ta);
        syncSend();
        ta.focus()
    }

    function isOpen() {
        const p = panel();
        return !!p && p.style.display === "flex"
    }

    function open() {
        if (cfg().enabled === false)
            return false;
        const p = panelEl();
        if (!isOpen()) {
            p.style.display = "flex";
            $t()
        }
        syncButton();
        p.querySelector("textarea").focus();
        return true
    }

    function close() {
        const p = panel();
        if (p && isOpen()) {
            p.style.display = "none";
            $t()
        }
        syncButton();
        return true
    }

    function toggle() {
        return isOpen() ? close() : open()
    }

    function syncButton() {
        const b = document.getElementById("luckysheet-icon-ai");
        b && b.classList.toggle("lsai-on", isOpen())
    }

    // Used by the public API (modules/092-pa.js) and by later sessions.
    const aiAssistant = {
        open,
        close,
        toggle,
        isOpen,
        newChat,
        // install the real client loop (session 3); null goes back to mock / not connected
        setTransport(fn) { customTransport = typeof fn === "function" ? fn : null },
        confirm: confirmAction,
        config: cfg,
        // session 3: the sheet context and the temporary tool runner (for tests and the console)
        buildContext,
        runTool,
        get conversationId() { return state.conversationId },
        set conversationId(v) { state.conversationId = v },
    };

    var ai1 = lazyInit(() => {
        if (typeof document != "undefined") {
            ensureStyle();
            // capture phase: the toolbar's overflow area stops clicks from bubbling
            document.addEventListener("click", ev => {
                const b = ev.target && ev.target.closest && ev.target.closest("#luckysheet-icon-ai");
                b && toggle()
            }, !0)
        }
        Sl();
        Ze();
        rr()
    });

export { ai1, aiAssistant };
