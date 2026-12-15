// (custom) AI assistant: the "AI" toolbar button and the chat side panel.
//
// prompt.txt sessions 1 and 3:
//   - ai.mock true: the panel answers locally with mock replies (no server)
//   - ai.mock false: httpTransport talks to the server (POST ai.url, contract A4): it sends the
//     message with a compact sheet context, runs the returned tool calls in order, sends all
//     results back, and repeats until done. Stop aborts the request and ends the loop.
//   - setTransport(fn) can still replace the transport (tests)
//   - tool activity, errors and the destructive-action confirm card are rendered here
// The tools themselves (and one-undo-per-turn batching) are in src/engine/ai-tools.js.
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
import { runTool, toolSummary, toolConfirm, buildContext, beginAiBatch, endAiBatch, aiToolCatalog } from "../engine/ai-tools.js";

    // stream: use <url>/stream (Server-Sent Events, session 11) and fall back to <url> when the
    // server has no such endpoint
    const DEFAULTS = { enabled: true, url: "/ai/chat", mock: true, confirmDestructive: true, stream: true, timeoutSeconds: 90 };
    const MAX_ITEMS = 200;   // messages and tool lines kept in the panel; older ones are dropped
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
#${PANEL_ID} .lsai-history{position:absolute;top:44px;left:8px;right:8px;max-height:60%;overflow:auto;background:#fff;border:1px solid #dadce0;border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,.14);z-index:2;padding:4px 0;display:none}
#${PANEL_ID} .lsai-history.lsai-show{display:block}
#${PANEL_ID} .lsai-hitem{display:flex;align-items:center;gap:6px;padding:6px 6px 6px 12px;cursor:pointer}
#${PANEL_ID} .lsai-hitem:hover{background:#f1f3f4}
#${PANEL_ID} .lsai-hitem.lsai-current{background:#e8f1fd}
#${PANEL_ID} .lsai-htitle{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#${PANEL_ID} .lsai-hwhen{flex:none;font-size:11px;color:#5f6368}
#${PANEL_ID} .lsai-hdel{flex:none;border:0;background:none;cursor:pointer;color:#80868b;font-size:15px;line-height:1;padding:2px 6px;border-radius:4px}
#${PANEL_ID} .lsai-hdel:hover{background:#fce8e6;color:#a50e0e}
#${PANEL_ID} .lsai-hnote{padding:8px 12px;color:#5f6368;font-size:12px}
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
            (cfg().mock ? '' : '<button type="button" class="lsai-iconbtn" data-act="history" title="Saved chats of this workbook" aria-haspopup="true">History</button>') +
            '<button type="button" class="lsai-iconbtn" data-act="new" title="Start a new chat">New chat</button>' +
            '<button type="button" class="lsai-iconbtn lsai-close" data-act="close" title="Close" aria-label="Close">×</button></div>' +
            '<div class="lsai-history" role="menu"></div>' +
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
            } else if (ev.key === "Escape" && historyEl().classList.contains("lsai-show")) {
                ev.preventDefault();
                hideHistory()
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
            act !== "history" && act !== "open-chat" && act !== "delete-chat" && hideHistory();
            act === "close" ? close() : act === "new" ? newChat() : act === "send" ? submit() : act === "stop" ? stop() :
                act === "history" ? toggleHistory() : act === "open-chat" ? openChat(a.getAttribute("data-id")) :
                    act === "delete-chat" ? deleteChat(a.getAttribute("data-id"), a.closest(".lsai-hitem")) :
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
        while (l.children.length > MAX_ITEMS + 1)
            l.firstElementChild.remove();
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
            let settled = false;
            const finish = (ok, text) => {
                if (settled)
                    return;
                settled = true;
                card.querySelectorAll("button").forEach(x => x.disabled = true);
                const d = document.createElement("div");
                d.className = "lsai-confirm-done";
                d.textContent = text;
                card.appendChild(d);
                resolve(ok)
            };
            card.addEventListener("click", ev => {
                const b = ev.target.closest("[data-c]");
                if (!b)
                    return;
                const ok = b.getAttribute("data-c") === "1";
                finish(ok, ok ? opts.doneText || "Applied." : "Cancelled.")
            });
            // Stop (or New chat) while the card is open counts as Cancel
            opts.signal && (opts.signal.aborted ? finish(!1, "Cancelled.") : opts.signal.addEventListener("abort", () => finish(!1, "Cancelled."), { once: true }));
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
    // run one tool call with its panel line; returns the result for the server.
    // Destructive tools (catalog "destructive": true) and some risky calls (toolConfirm) ask
    // the user first, unless settings.ai.confirmDestructive is false. Cancel is reported to the
    // model as a failed call; the system prompt tells it to stop and ask.
    async function runCall(id, name, args, onEvent, signal) {
        onEvent({ type: "toolStart", id, name, summary: toolSummary(name, args) });
        const ask = cfg().confirmDestructive === false ? null : toolConfirm(name, args);
        if (ask && !(await confirmAction({ ...ask, signal }))) {
            if (signal && signal.aborted)
                throw abortError();
            const error = "The user declined this action; nothing was changed.";
            onEvent({ type: "toolDone", id, ok: !1, error: "cancelled", summary: toolSummary(name, args) });
            return { id, ok: !1, error }
        }
        if (signal && signal.aborted)
            throw abortError();
        const r = runTool(name, args);
        onEvent({ type: "toolDone", id, ok: r.ok, error: r.error, summary: toolSummary(name, args, r) });
        return r.ok ? { id, ok: !0, result: r.result } : { id, ok: !1, error: r.error }
    }

    // Mock-mode developer commands (no server):
    //   /run <tool> <json args>   run one tool, show its result
    //   /run [["tool",{args}],...] run several tools in one turn (one undo step)
    //   /demo                     write a small table, make its header bold, put a SUM under it
    const DEMO = [
        ["write_range", { range: "A1", values: [["Item", "Units"], ["Apples", 3], ["Pears", 5], ["Plums", 7]] }],
        ["format_range", { range: "A1:B1", bold: true, bgColor: "#fff2cc" }],
        ["write_range", { range: "A5", values: [["Total", "=SUM(B2:B4)"]] }]
    ];
    async function mockCommand(message, onEvent, signal) {
        if (message === "/demo") {
            const out = [];
            for (let i = 0; i < DEMO.length; i++)
                out.push(await runCall("demo_" + i, DEMO[i][0], DEMO[i][1], onEvent, signal));
            onEvent({ type: "text", text: out.every(r => r.ok) ? "Demo done: a table in A1:B5. One Ctrl+Z undoes all of it." : "Demo stopped: " + out.find(r => !r.ok).error });
            return true
        }
        const list = /^\/run\s*(\[[\s\S]*\])\s*$/.exec(message);
        if (list) {
            let calls;
            try {
                calls = JSON.parse(list[1])
            } catch (e) {
                onEvent({ type: "error", message: "The list is not valid JSON: " + e.message });
                return true
            }
            const out = [];
            for (let i = 0; i < calls.length; i++)
                out.push(await runCall("run_" + (i + 1), calls[i][0], calls[i][1] || {}, onEvent, signal));
            onEvent({ type: "text", text: out.map(r => r.ok ? "ok" : "Error: " + r.error).join("\n") });
            return true
        }
        const m = /^\/run\s+([a-z_]+)\s*([\s\S]*)$/.exec(message);
        if (!m)
            return false;
        let args = {};
        try {
            args = m[2].trim() ? JSON.parse(m[2]) : {}
        } catch (e) {
            onEvent({ type: "error", message: "The arguments are not valid JSON: " + e.message });
            return true
        }
        const r = await runCall("run_1", m[1], args, onEvent, signal);
        onEvent({ type: "text", text: r.ok ? JSON.stringify(r.result).slice(0, 1500) : "Error: " + r.error });
        return true
    }

    function mockTransport(message, onEvent, signal) {
        const wait = ms => new Promise((res, rej) => {
            const t = setTimeout(res, ms);
            signal && signal.addEventListener("abort", () => { clearTimeout(t); rej(abortError()) }, { once: true })
        });
        return (async () => {
            if (await mockCommand(message, onEvent, signal)) {
                onEvent({ type: "done" });
                return
            }
            await wait(600);
            onEvent({ type: "toolStart", id: "mock_1", summary: "Looking at the sheet (mock)" });
            await wait(300);
            onEvent({ type: "toolDone", id: "mock_1", ok: true, summary: "Looked at the sheet (mock)" });
            onEvent({ type: "text", text: "(mock) You said: " + message });
            onEvent({ type: "done" })
        })()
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
        return readJson(res, signal)
    }

    async function readJson(res, signal) {
        let data = null;
        try {
            data = await res.json()
        } catch (e) {
            if (signal && signal.aborted)
                throw abortError()
        }
        if (!res.ok)
            throw serviceError(data && data.error ? data.error : "The AI service answered with an error (HTTP " + res.status + ").", res.status);
        if (!data || !data.conversationId)
            throw new Error("The AI service sent an answer this panel does not understand.");
        return data
    }

    // The streaming variant: the same body to <url>/stream. The answer is Server-Sent Events:
    // "text" {delta} while the model writes (onText gets the text so far), then "result" (the
    // same object as postChat returns) or "error" {error}. A refusal before streaming starts is
    // a plain JSON error. A server without the endpoint (404/405) switches streaming off.
    let streamMissing = false;
    async function postChatStream(body, signal, onText, alive) {
        if (streamMissing || cfg().stream === false)
            return postChat(body, signal);
        const res = await fetch(cfg().url.replace(/\/+$/, "") + "/stream", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "text/event-stream, application/json" },
            credentials: "same-origin",
            body: JSON.stringify(body),
            signal
        });
        if (res.status === 404 || res.status === 405) {
            streamMissing = true;
            return postChat(body, signal)
        }
        if (!/text\/event-stream/i.test(res.headers.get("content-type") || ""))
            return readJson(res, signal);
        const reader = res.body.getReader(), decoder = new TextDecoder();
        let buf = "", text = "";
        try {
            for (; ;) {
                const { value, done } = await reader.read();
                alive();
                if (done)
                    break;
                buf += decoder.decode(value, { stream: true }).replace(/\r\n/g, "\n");
                let end;
                while ((end = buf.indexOf("\n\n")) >= 0) {
                    const block = buf.slice(0, end);
                    buf = buf.slice(end + 2);
                    let name = "message", data = "";
                    block.split("\n").forEach(line => {
                        line.startsWith("event:") ? name = line.slice(6).trim() : line.startsWith("data:") && (data += line.slice(5).trim())
                    });
                    let payload = null;
                    try {
                        payload = data ? JSON.parse(data) : null
                    } catch (e) { }
                    if (name === "text" && payload && typeof payload.delta === "string")
                        onText(text += payload.delta);
                    else if (name === "error")
                        throw serviceError(payload && payload.error ? payload.error : "The AI service answered with an error.", payload && payload.status);
                    else if (name === "result") {
                        if (!payload || !payload.conversationId)
                            throw new Error("The AI service sent an answer this panel does not understand.");
                        return payload
                    }
                }
            }
        } catch (e) {
            if (signal && signal.aborted)
                throw abortError();
            throw e
        }
        if (signal && signal.aborted)
            throw abortError();
        throw serviceError("The AI service stopped before it finished answering.", 502)
    }

    const UNREACHABLE = "The AI service could not be reached. Check your connection.";
    function serviceError(message, status) {
        return Object.assign(new Error(message), { status })
    }

    // One request, given up when nothing arrives for timeoutSeconds. When the service could not be
    // reached or did not answer, the user can send the SAME request again: the changes the tools
    // already made are not made twice, and the turn stays one undo step.
    async function ask(body, signal, onText) {
        for (; ;) {
            const ctrl = new AbortController(), seconds = cfg().timeoutSeconds;
            let timer, timedOut = false;
            const cancel = () => ctrl.abort();
            const alive = () => {
                clearTimeout(timer);
                timer = setTimeout(() => { timedOut = true; cancel() }, seconds * 1000)
            };
            signal.addEventListener("abort", cancel);
            alive();
            let problem;
            try {
                return await postChatStream(body, ctrl.signal, onText, alive)
            } catch (e) {
                if (signal.aborted)
                    throw abortError();
                problem = timedOut ? "The AI service did not answer within " + seconds + " seconds."
                    : e instanceof TypeError ? UNREACHABLE
                        : e.status === 502 || e.status === 504 ? e.message : null;
                if (!problem)
                    throw e
            } finally {
                clearTimeout(timer);
                signal.removeEventListener("abort", cancel)
            }
            if (!(await confirmAction({ title: "No answer from the AI", detail: problem, applyLabel: "Retry", doneText: "Trying again.", signal }))) {
                stop();
                throw abortError()
            }
        }
    }

    // POST the message and the sheet context; run the tool calls in order; POST all their
    // results (no context); repeat until done. Stop aborts the fetch and ends the loop.
    // Streamed text shows as it comes; the round's final text replaces it when they differ.
    async function httpTransport(message, onEvent, signal) {
        let context = null;
        try {
            context = buildContext()
        } catch (e) { }
        let shown = "";
        const onText = text => {
            shown = text;
            onEvent({ type: "text", text })
        };
        const first = { conversationId: state.conversationId, message, toolResults: null, context };
        state.conversationId || (first.gridKey = gridKey());
        let data = await ask(first, signal, onText);
        for (let round = 0; round < 100; round++) {
            state.conversationId = data.conversationId;
            data.text && data.text !== shown && onEvent({ type: "text", text: data.text });
            shown = "";
            const calls = Array.isArray(data.toolCalls) ? data.toolCalls : [];
            if (data.done || !calls.length)
                break;
            const results = [];
            for (const call of calls) {
                if (signal && signal.aborted)
                    throw abortError();
                results.push(await runCall(call.id, call.name, call.args, onEvent, signal))
            }
            data = await ask({ conversationId: state.conversationId, message: null, toolResults: results, context: null }, signal, onText)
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
        // everything the AI changes in this turn is ONE undo step (closed in finally)
        beginAiBatch();
        try {
            await sendToAi(text, onEvent, ctrl.signal)
        } catch (e) {
            if (!ctrl.signal.aborted)
                addMessage("error", e && e.message ? e.message : "Something went wrong.")
        } finally {
            endAiBatch("AI: " + text.slice(0, 40));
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

    // ------------------------------------------------------------ saved chats (session 11)
    // History lists this user's chats of this workbook (GET <url base>/conversations?gridKey=);
    // a chat opens with its messages and tool lines and goes on from there. Server mode only.

    function gridKey() {
        const c = cfg();
        return String(c.gridKey || settings && (settings.gridKey || settings.title) || "")
    }

    // "/ai/chat" -> "/ai/conversations"
    function conversationsUrl(id) {
        const base = cfg().url.replace(/\/+$/, "").replace(/\/chat$/, "");
        return base + "/conversations" + (id ? "/" + encodeURIComponent(id) : "?gridKey=" + encodeURIComponent(gridKey()))
    }

    function historyEl() {
        return panelEl().querySelector(".lsai-history")
    }

    function hideHistory() {
        const h = panel() && historyEl();
        h && h.classList.remove("lsai-show")
    }

    function historyNote(text) {
        const h = historyEl();
        h.textContent = "";
        const n = document.createElement("div");
        n.className = "lsai-hnote";
        n.textContent = text;
        h.appendChild(n)
    }

    function when(iso) {
        const d = new Date(iso);
        if (isNaN(d))
            return "";
        const mins = Math.round((Date.now() - d.getTime()) / 60000);
        return mins < 1 ? "now" : mins < 60 ? mins + " min" : mins < 1440 ? Math.round(mins / 60) + " h" :
            d.toLocaleDateString(undefined, { day: "numeric", month: "short" })
    }

    async function fetchJson(url, method) {
        const res = await fetch(url, { method: method || "GET", headers: { "Accept": "application/json" }, credentials: "same-origin" }).catch(() => { throw new Error(UNREACHABLE) });
        if (res.status === 204)
            return null;
        let data = null;
        try {
            data = await res.json()
        } catch (e) { }
        if (!res.ok)
            throw new Error(data && data.error ? data.error : "The AI service answered with an error (HTTP " + res.status + ").");
        return data
    }

    async function toggleHistory() {
        const h = historyEl();
        if (h.classList.contains("lsai-show"))
            return hideHistory();
        h.classList.add("lsai-show");
        historyNote("Loading…");
        try {
            const data = await fetchJson(conversationsUrl());
            const chats = data && Array.isArray(data.conversations) ? data.conversations : [];
            if (!chats.length)
                return historyNote("No saved chats for this workbook yet.");
            h.textContent = "";
            for (const c of chats) {
                const item = document.createElement("div");
                item.className = "lsai-hitem" + (c.id === state.conversationId ? " lsai-current" : "");
                item.setAttribute("role", "menuitem");
                item.setAttribute("data-act", "open-chat");
                item.setAttribute("data-id", c.id);
                item.innerHTML = '<span class="lsai-htitle"></span><span class="lsai-hwhen"></span>' +
                    '<button type="button" class="lsai-hdel" data-act="delete-chat" title="Delete this chat" aria-label="Delete this chat">×</button>';
                item.querySelector(".lsai-htitle").textContent = c.title || "(untitled)";
                item.querySelector(".lsai-htitle").title = c.title || "";
                item.querySelector(".lsai-hwhen").textContent = when(c.updated);
                item.querySelector(".lsai-hdel").setAttribute("data-id", c.id);
                h.appendChild(item)
            }
        } catch (e) {
            historyNote(e && e.message ? e.message : "The saved chats could not be loaded.")
        }
    }

    // the panel line of a stored tool call, as it looked when it ran
    function storedToolLine(m) {
        const args = m.args || {};
        let start = m.name, end = m.name;
        try {
            start = toolSummary(m.name, args);
            end = m.ok === false ? "Failed: " + (m.error || start) : m.ok ? toolSummary(m.name, args, { ok: !0, result: m.result || {} }) : start + " (stopped)"
        } catch (e) { }
        addToolLine(start).done(m.ok === true, end)
    }

    async function openChat(id) {
        if (!id || state.busy)
            return;
        hideHistory();
        let chat;
        try {
            chat = await fetchJson(conversationsUrl(id))
        } catch (e) {
            addMessage("error", e && e.message ? e.message : "The chat could not be opened.");
            return
        }
        newChat();
        state.conversationId = chat.conversationId;
        for (const m of chat.messages || [])
            m.role === "user" || m.role === "assistant" ? addMessage(m.role, m.text || "") : m.role === "tool" && storedToolLine(m)
    }

    async function deleteChat(id, item) {
        if (!id)
            return;
        try {
            await fetchJson(conversationsUrl(id), "DELETE")
        } catch (e) {
            if (!/no longer exists/.test(e && e.message || ""))
                return historyNote(e && e.message ? e.message : "The chat could not be deleted.")
        }
        item && item.remove();
        historyEl().querySelector(".lsai-hitem") || historyNote("No saved chats for this workbook yet.");
        id === state.conversationId && newChat()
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
        openChat,
        // install the real client loop (session 3); null goes back to mock / not connected
        setTransport(fn) { customTransport = typeof fn === "function" ? fn : null },
        confirm: confirmAction,
        config: cfg,
        // the sheet context and the tool runner (engine/ai-tools.js), for tests and the console
        buildContext,
        runTool,
        tools: aiToolCatalog,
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
