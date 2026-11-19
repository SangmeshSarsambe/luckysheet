// (custom) Row/column grouping (Excel "outline"): the strip next to the headers with the
// group brackets and +/- buttons, the level buttons, the actions, undo/redo and the API.
//
// The model and every rule (levels, nesting, collapse, insert/delete, which rows the outline
// may hide or show) are in engine/outline-model.js. This module only:
//   - keeps one axis per direction in sheet.config.outline = { rows, cols }
//   - hides/shows through config.rowhidden / colhidden, the same maps "Hide rows" and the
//     filter use, so drawing, scrolling, selection, copy and export need no change
//   - widens the row header by the strip (store.rowHeaderWidth, see modules/034-Ti.js) so
//     every position in the engine moves with it
// Because the outline lives in config, saving, sheet copy, collaboration ("cg") and undo of
// row/column insert/delete (which restore the whole config) carry it with no extra code.
import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { Pr, ot } from "./031-Pr.js";
import { Xl, nt } from "./032-Xl.js";
import { Qs, rr } from "./054-rr.js";
import { Gt, Ct, redrawGrid } from "./063-Gt.refresh-undo.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { outlineHooks } from "../engine/outline-hooks.js";
import {
    MAX_LEVEL, emptyAxis, normalizeAxis, isEmptyAxis, deriveGroups, groupAt, innermostGroupAt,
    groupsInRange, groupRange, ungroupRange, setCollapsed, showLevel, expandAll, collapseAll,
    clearAxis, shiftInsert, shiftDelete, applyVisibility, dropStaleOwnership,
} from "../engine/outline-model.js";

    // size of one level column of the strip (px, not zoomed: Excel keeps the strip fixed)
    const STEP = 16;
    const BTN = 9;
    const COLORS = { bg: "#f8f9fa", line: "#8a8f98", btnBorder: "#6b7079", btnFill: "#ffffff", sign: "#333333", sep: "#dadce0" };
    const TEXT = {
        maxLevel: "Groups can be nested at most " + MAX_LEVEL + " levels deep.",
        notGrouped: "The selected rows or columns are not in a group.",
        range: "Select the rows or columns to group.",
        noGroup: "There is no group there.",
    };
    const AXES = {
        rows: { hidden: "rowhidden", op: "Row" },
        cols: { hidden: "colhidden", op: "Col" },
    };

    // ------------------------------------------------------------ state

    function fileOf(idx) {
        if (idx == null) idx = store.currentSheetIndex;
        const i = sheetPosition(idx);
        return i == null || i < 0 ? null : store.luckysheetfile[i] || null
    }
    // the saved axis object -> { axis, derived }; keyed by object so it is worked out once per
    // change (operations always store a new object)
    const cache = new WeakMap();
    const EMPTY = { axis: emptyAxis(), derived: deriveGroups(emptyAxis()) };
    function stateOf(config, name) {
        const raw = config && config.outline && config.outline[name];
        if (raw == null || typeof raw !== "object") return EMPTY;
        let s = cache.get(raw);
        if (!s) {
            const axis = normalizeAxis(raw);
            s = { axis, derived: deriveGroups(axis) };
            cache.set(raw, s)
        }
        return s
    }
    function currentState(name) {
        return stateOf(store.config, name)
    }
    function gutterOf(state) {
        return state.derived.maxLevel ? (state.derived.maxLevel + 1) * STEP + 2 : 0
    }
    // rows hidden by a filter on this sheet: never shown by the outline
    function filterHidden(file) {
        const f = file && file.filter;
        if (!f) return null;
        let keep = null;
        for (const k in f) {
            const rh = f[k] && f[k].rowhidden;
            if (rh) for (const r in rh) (keep = keep || {})[r] = 1
        }
        return keep
    }
    function summaryBelow(config) {
        return !(config && config.outline && config.outline.summaryBelow === false)
    }

    // ------------------------------------------------------------ changing the outline

    // Run one model operation on a sheet's axis, apply the visibility it asks for, record
    // undo and refresh. -> { ok } or { error }
    function commit(sheetIndex, name, op, opts = {}) {
        const file = fileOf(sheetIndex);
        if (!file) return { error: "sheet" };
        const cfg = file.config || {};
        const hk = AXES[name].hidden;
        const cur = dropStaleOwnership(stateOf(cfg, name).axis, cfg[hk]);
        const r = op(cur);
        if (r.error) return { error: r.error };
        if (r.unchanged) return { ok: true };
        const v = applyVisibility(r.axis, cfg[hk], name === "rows" ? filterHidden(file) : null);
        const hidden = { ...(cfg[hk] || {}) };
        for (const i of v.hide) hidden[i] = 0;
        for (const i of v.show) delete hidden[i];
        const outline = { ...(cfg.outline || {}) };
        if (isEmptyAxis(v.axis)) delete outline[name];
        else outline[name] = v.axis;
        const before = { name, outline: cfg.outline, hidden: cfg[hk] };
        const after = { name, outline: hasAxes(outline) ? outline : undefined, hidden };
        if (opts.history !== false && store.clearjfundo) {
            store.jfundo.length = 0;
            store.jfredo.push({ type: "outlineChange", sheetIndex: file.index, before, after })
        }
        apply(file, after);
        return { ok: true }
    }
    function hasAxes(outline) {
        return !!(outline.rows || outline.cols)
    }
    // put an outline snapshot { name, outline, hidden } into the sheet and refresh
    function apply(file, snap) {
        const hk = AXES[snap.name].hidden;
        const cfg = { ...(file.config || {}) };
        if (snap.outline) cfg.outline = snap.outline;
        else delete cfg.outline;
        if (snap.hidden) cfg[hk] = snap.hidden;
        else delete cfg[hk];
        file.config = cfg;
        server.saveParam("cg", file.index, cfg[hk] || {}, { k: hk });
        server.saveParam("cg", file.index, cfg.outline || {}, { k: "outline" });
        if (file.index == store.currentSheetIndex) {
            store.config = cfg;
            refresh()
        }
    }
    // the header sizes this sheet needs (the last ones given to the layout)
    let laidOut = null;
    // re-measure rows/columns (hidden ones), and the whole grid when the strip changed size
    function refresh() {
        if (!store.flowdata || !store.flowdata.length) return;
        Ct(store.flowdata.length, store.flowdata[0].length, !1);
        relayoutIfNeeded(!0);
        syncLevelButtons();
        redrawGrid()
    }
    function relayoutIfNeeded(skipRedraw) {
        const key = store.rowHeaderWidth + "x" + store.columnHeaderHeight;
        if (laidOut === key) return !1;
        laidOut = key;
        Qs();
        skipRedraw || redrawGrid();
        return !0
    }

    // ------------------------------------------------------------ operations

    const ops = {
        group: (s, e) => a => groupRange(a, s, e),
        ungroup: (s, e) => a => ungroupRange(a, s, e),
        collapse: (level, i) => a => setCollapsed(a, level, i, !0),
        expand: (level, i) => a => setCollapsed(a, level, i, !1),
        level: k => a => showLevel(a, k),
        expandAll: () => a => expandAll(a),
        collapseAll: () => a => collapseAll(a),
        clear: () => a => clearAxis(a),
    };
    // the group to act on for "expand/collapse group" at index i: the innermost one in the
    // state that the action changes (Excel's Show/Hide Detail)
    function targetGroup(name, i, wantCollapsed, level, config) {
        const d = stateOf(config || store.config, name).derived;
        if (level != null) return groupAt(d, i, level);
        let g = innermostGroupAt(d, i, x => x.collapsed !== wantCollapsed);
        if (g) return g;
        // expanding from a summary row/column: the group whose button is there
        const below = summaryBelow(config || store.config);
        for (let L = d.maxLevel; L >= 1; L--) {
            const c = groupAt(d, below ? i - 1 : i + 1, L);
            if (c && (below ? c.end === i - 1 : c.start === i + 1) && c.collapsed !== wantCollapsed) return c
        }
        return null
    }
    function toggleGroup(name, i, collapse, level, sheetIndex) {
        const file = fileOf(sheetIndex);
        const g = file && targetGroup(name, i, collapse, level, file.config);
        if (!g) return { error: "noGroup" };
        return commit(file.index, name, collapse ? ops.collapse(g.level, g.start) : ops.expand(g.level, g.start))
    }
    function report(r) {
        r && r.error && TEXT[r.error] && tooltip.info(TEXT[r.error], "");
        return !!(r && r.ok)
    }

    // ------------------------------------------------------------ drawing

    function rowTop(i) {
        return i <= 0 ? 0 : store.visibledatarow[i - 1]
    }
    function rowVisible(i) {
        return i >= 0 && i < store.visibledatarow.length && store.visibledatarow[i] > rowTop(i)
    }
    function drawButton(ctx, x, y, collapsed) {
        const h = BTN / 2;
        ctx.fillStyle = COLORS.btnFill;
        ctx.fillRect(Math.round(x - h) + .5, Math.round(y - h) + .5, BTN - 1, BTN - 1);
        ctx.strokeStyle = COLORS.btnBorder;
        ctx.lineWidth = 1;
        ctx.strokeRect(Math.round(x - h) + .5, Math.round(y - h) + .5, BTN - 1, BTN - 1);
        ctx.beginPath();
        ctx.strokeStyle = COLORS.sign;
        ctx.moveTo(Math.round(x - h) + 2, Math.round(y) + .5);
        ctx.lineTo(Math.round(x + h) - 2, Math.round(y) + .5);
        if (collapsed) {
            ctx.moveTo(Math.round(x) + .5, Math.round(y - h) + 2);
            ctx.lineTo(Math.round(x) + .5, Math.round(y + h) - 2)
        }
        ctx.stroke()
    }
    // the row whose header holds the button of group g (-1: none on this sheet)
    function rowButtonIndex(g, below) {
        const n = store.visibledatarow.length;
        const b = below ? g.end + 1 : g.start - 1;
        if (b >= 0 && b < n) return b;
        return below ? g.end : g.start          // no summary row: put it on the group's edge
    }
    function drawRows(ctx, scrollTop, height, offsetTop, first, last) {
        const st = currentState("rows");
        const W = gutterOf(st);
        if (!W) return;
        const d = st.derived;
        const below = summaryBelow(store.config);
        const y = pos => pos - scrollTop + offsetTop;
        ctx.save();
        ctx.fillStyle = COLORS.bg;
        ctx.fillRect(0, offsetTop - 1, W, height + 1);
        ctx.beginPath();
        ctx.strokeStyle = COLORS.sep;
        ctx.lineWidth = 1;
        ctx.moveTo(W - .5, offsetTop - 1);
        ctx.lineTo(W - .5, offsetTop + height);
        ctx.stroke();
        for (const g of groupsInRange(d, Math.max(0, first - 1), last + 1)) {
            const x = (g.level - 1) * STEP + STEP / 2 + 1;
            const b = rowButtonIndex(g, below);
            const btnShown = rowVisible(b);
            const by = y((rowTop(b) + store.visibledatarow[b]) / 2);
            if (!g.collapsed) {
                // bracket: from the first detail row to the button, with a tick at the far end
                const top = y(rowTop(g.start)) + 2, bottom = y(store.visibledatarow[g.end]) - 1;
                if (bottom > top) {
                    ctx.beginPath();
                    ctx.strokeStyle = COLORS.line;
                    ctx.lineWidth = 1;
                    const xs = Math.round(x) + .5;
                    if (below) {
                        ctx.moveTo(xs + 4, Math.round(top) + .5);
                        ctx.lineTo(xs, Math.round(top) + .5);
                        ctx.lineTo(xs, btnShown && b > g.end ? by - BTN / 2 : Math.round(bottom) + .5)
                    } else {
                        ctx.moveTo(xs + 4, Math.round(bottom) + .5);
                        ctx.lineTo(xs, Math.round(bottom) + .5);
                        ctx.lineTo(xs, btnShown && b < g.start ? by + BTN / 2 : Math.round(top) + .5)
                    }
                    ctx.stroke()
                }
            }
            if (btnShown) drawButton(ctx, x, by, g.collapsed)
        }
        ctx.restore();
        syncLevelButtons()
    }

    // ------------------------------------------------------------ level buttons (corner)

    let levelBox = null, levelKey = "", styleEl = null;
    // the row-header selection and hover overlays span the whole header: keep them off the strip
    function syncOverlayStyle(rowGutter) {
        if (!styleEl || !styleEl.isConnected) {
            styleEl = document.getElementById("luckysheet-outline-style");
            if (!styleEl) {
                styleEl = document.createElement("style");
                styleEl.id = "luckysheet-outline-style";
                document.head.appendChild(styleEl)
            }
        }
        const css = rowGutter ? "#luckysheet-rows-h .luckysheet-rows-h-selected,#luckysheet-rows-h .luckysheet-rows-h-hover{width:calc(100% - " + rowGutter + "px)}" : "";
        styleEl.textContent !== css && (styleEl.textContent = css)
    }
    function syncLevelButtons() {
        const rows = currentState("rows").derived.maxLevel;
        const key = rows + "|" + store.columnHeaderHeight;
        syncOverlayStyle(gutterOf(currentState("rows")));
        const corner = document.getElementById("luckysheet-left-top");
        if (!corner) return;
        if (levelBox && levelBox.parentNode !== corner) levelBox = null, levelKey = "";
        if (key === levelKey) return;
        levelKey = key;
        if (!levelBox) {
            levelBox = document.createElement("div");
            levelBox.id = "luckysheet-outline-levels";
            levelBox.style.cssText = "position:absolute;left:0;top:0;width:0;height:0;z-index:5;";
            const stop = ev => ev.stopPropagation();
            levelBox.addEventListener("mousedown", stop);
            levelBox.addEventListener("dblclick", stop);
            levelBox.addEventListener("click", ev => {
                ev.stopPropagation();
                const b = ev.target.closest("[data-outline-level]");
                b && report(commit(store.currentSheetIndex, b.dataset.outlineAxis, ops.level(+b.dataset.outlineLevel)))
            });
            getComputedStyle(corner).position === "static" && (corner.style.position = "relative");
            corner.appendChild(levelBox)
        }
        let html = "";
        const size = Math.min(STEP - 2, Math.max(10, store.columnHeaderHeight - 6));
        const top = Math.max(1, Math.round((store.columnHeaderHeight - size) / 2) - 1);
        for (let k = 1; rows && k <= rows + 1; k++) {
            html += '<div data-outline-axis="rows" data-outline-level="' + k + '" title="Show level ' + k + '" ' +
                'style="position:absolute;left:' + ((k - 1) * STEP + 1) + "px;top:" + top + "px;width:" + size + "px;height:" + size + "px;" +
                "line-height:" + (size - 2) + "px;font-size:" + (size - 4) + "px;text-align:center;cursor:pointer;user-select:none;" +
                "border:1px solid " + COLORS.btnBorder + ";background:" + COLORS.btnFill + ";color:" + COLORS.sign + ';box-sizing:border-box;">' + k + "</div>"
        }
        levelBox.innerHTML = html
    }

    // ------------------------------------------------------------ mouse

    function rowHeaderMouseDown(ev) {
        const st = currentState("rows");
        const W = gutterOf(st);
        if (!W) return !1;
        const p = nt(ev.pageX, ev.pageY);
        const x = p[0] + store.rowHeaderWidth;
        if (x < 0 || x >= W) return !1;
        ev.preventDefault();
        if (ev.which != 1) return !0;
        const L = Math.floor((x - 1) / STEP) + 1;
        if (L < 1 || L > st.derived.maxLevel) return !0;
        const yy = p[1] + $("#luckysheet-rows-h").scrollTop();
        let r = ot(store.visibledatarow, yy);
        if (r < 0) return !0;
        const d = st.derived, below = summaryBelow(store.config);
        // a button on this row?
        for (const g of groupsInRange(d, Math.max(0, r - 1), r + 1)) {
            if (g.level === L && rowButtonIndex(g, below) === r) {
                report(commit(store.currentSheetIndex, "rows", g.collapsed ? ops.expand(g.level, g.start) : ops.collapse(g.level, g.start)));
                return !0
            }
        }
        // on the bracket of an open group: collapse it (Excel)
        const g = groupAt(d, r, L);
        g && !g.collapsed && report(commit(store.currentSheetIndex, "rows", ops.collapse(g.level, g.start)));
        return !0
    }

    // ------------------------------------------------------------ insert / delete

    // config: the sheet's new config (a copy owned by the caller), op: { type, index, count, filter }
    function shiftConfig(config, op) {
        if (!config || !config.outline) return;
        const name = /Row$/.test(op.type) ? "rows" : "cols";
        const st = stateOf(config, name);
        if (isEmptyAxis(st.axis)) return;
        const moved = /^insert/.test(op.type) ? shiftInsert(st.axis, op.index, op.count) : shiftDelete(st.axis, op.index, op.index + op.count - 1);
        const hk = AXES[name].hidden;
        // rows the engine just inserted inside a collapsed group get hidden too
        const v = applyVisibility(moved.axis, config[hk], name === "rows" ? filterHidden({ filter: op.filter }) : null);
        if (v.hide.length || v.show.length) {
            const hidden = { ...(config[hk] || {}) };
            for (const i of v.hide) hidden[i] = 0;
            for (const i of v.show) delete hidden[i];
            config[hk] = hidden
        }
        const outline = { ...config.outline };
        isEmptyAxis(v.axis) ? delete outline[name] : outline[name] = v.axis;
        hasAxes(outline) ? config.outline = outline : delete config.outline
    }

    // ------------------------------------------------------------ undo / redo

    function applyHistory(entry, which) {
        const file = fileOf(entry.sheetIndex);
        file && apply(file, which === "undo" ? entry.before : entry.after)
    }

    // ------------------------------------------------------------ API

    const AXIS_NAME = { row: "rows", rows: "rows", column: "cols", columns: "cols", col: "cols", cols: "cols" };
    function axisArg(type) {
        return AXIS_NAME[type] || null
    }
    function sheetArg(opts) {
        const o = opts && opts.order;
        if (o == null) return store.currentSheetIndex;
        const f = store.luckysheetfile[o];
        return f ? f.index : null
    }
    function bothAxes(type) {
        return type == null ? ["rows", "cols"] : [axisArg(type)].filter(Boolean)
    }
    const outlineApi = {
        groupRows: (start, end, opts) => report(commit(sheetArg(opts), "rows", ops.group(+start, +end))),
        ungroupRows: (start, end, opts) => report(commit(sheetArg(opts), "rows", ops.ungroup(+start, +end))),
        groupColumns: (start, end, opts) => report(commit(sheetArg(opts), "cols", ops.group(+start, +end))),
        ungroupColumns: (start, end, opts) => report(commit(sheetArg(opts), "cols", ops.ungroup(+start, +end))),
        // index: any row/column inside the group (or its summary row/column); level: optional
        collapseGroup: (type, index, level, opts) => axisArg(type) ? report(toggleGroup(axisArg(type), +index, !0, level, sheetArg(opts))) : !1,
        expandGroup: (type, index, level, opts) => axisArg(type) ? report(toggleGroup(axisArg(type), +index, !1, level, sheetArg(opts))) : !1,
        // Excel's level buttons: 1 shows only the top summaries
        setOutlineLevel: (type, level, opts) => axisArg(type) ? report(commit(sheetArg(opts), axisArg(type), ops.level(+level))) : !1,
        expandAllGroups: (type, opts) => bothAxes(type).map(n => commit(sheetArg(opts), n, ops.expandAll())).every(r => r.ok),
        collapseAllGroups: (type, opts) => bothAxes(type).map(n => commit(sheetArg(opts), n, ops.collapseAll())).every(r => r.ok),
        clearOutline: (type, opts) => bothAxes(type).map(n => commit(sheetArg(opts), n, ops.clear())).every(r => r.ok),
        getOutline(opts) {
            const file = fileOf(sheetArg(opts));
            const out = {};
            for (const n of ["rows", "cols"]) {
                const d = stateOf(file && file.config, n).derived;
                out[n] = {
                    maxLevel: d.maxLevel,
                    groups: d.groups.map(g => ({ level: g.level, start: g.start, end: g.end, collapsed: g.collapsed }))
                }
            }
            return out
        },
    };

    var ol = lazyInit(() => {
        Ze();
        Et();
        Pr();
        Xl();
        rr();
        Gt();
        Jt();
        el();
        Object.assign(outlineHooks, {
            rowGutter: () => gutterOf(currentState("rows")),
            colGutter: () => 0,
            drawRows,
            rowHeaderMouseDown,
            shiftConfig,
            applyHistory,
            // the switch redraws the grid itself
            showSheet() {
                relayoutIfNeeded(!0);
                syncLevelButtons()
            },
        })
    });

export { ol, outlineApi };
