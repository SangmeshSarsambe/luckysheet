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
import { Sl, settings } from "./001-Sl.config.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { It, _l } from "./055-_l.js";
import { dl, rt, ht } from "./099-ht.js";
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
    // English fallback for the strings in the locale files (getLocale().outline)
    const TEXT = {
        title: "Group / outline", groupRows: "Group rows", groupColumns: "Group columns",
        ungroupRows: "Ungroup rows", ungroupColumns: "Ungroup columns",
        expandGroup: "Expand group", collapseGroup: "Collapse group",
        expandAll: "Expand all groups", collapseAll: "Collapse all groups", clearOutline: "Clear outline",
        showLevel: "Show level",
        maxLevel: "Groups can be nested at most " + MAX_LEVEL + " levels deep.",
        notGrouped: "The selected rows or columns are not in a group.",
        range: "Select the rows or columns to group.",
        noGroup: "There is no group there.",
    };
    function T(key) {
        const o = getLocale() && getLocale().outline;
        return o && o[key] || TEXT[key] || key
    }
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
    function summaryRight(config) {
        return !(config && config.outline && config.outline.summaryRight === false)
    }

    // ------------------------------------------------------------ changing the outline

    // Run one model operation on a sheet's axis, apply the visibility it asks for, record
    // undo and refresh. -> { ok } or { error }
    function commit(sheetIndex, name, op, opts = {}) {
        const file = fileOf(sheetIndex);
        if (!file) return { error: "sheet" };
        // a protected sheet allows grouping only where it allows formatting rows/columns
        // (Excel); It() shows the sheet's protection message
        if (!It(file.index, name === "rows" ? "formatRows" : "formatColumns")) return { error: "protected" };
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
        else outline[name] = v.axis, cache.set(v.axis, { axis: v.axis, derived: v.derived });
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
    // re-measure rows/columns (hidden ones) now, and the whole grid when the strip changed
    // size; the canvas is redrawn by Ct's timer, so several changes in a row (API loops,
    // undo of many steps) cost one redraw
    function refresh() {
        if (!store.flowdata || !store.flowdata.length) return;
        Ct(store.flowdata.length, store.flowdata[0].length, !0);
        relayoutIfNeeded(!0);
        syncLevelButtons()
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
        const below = GEO[name].after(config || store.config);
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
        r && r.error && TEXT[r.error] && tooltip.info(T(r.error), "");
        return !!(r && r.ok)
    }

    // ------------------------------------------------------------ drawing
    //
    // One implementation for both strips. "along" is the direction of the rows/columns (y for
    // rows, x for columns), "across" is the depth of the strip (x for rows, y for columns).

    const GEO = {
        rows: {
            pos: () => store.visibledatarow,
            // canvas point from (across, along)
            pt: (a, b) => [a, b],
            after: config => summaryBelow(config),
        },
        cols: {
            pos: () => store.visibledatacolumn,
            pt: (a, b) => [b, a],
            after: config => summaryRight(config),
        },
    };
    function startOf(pos, i) {
        return i <= 0 ? 0 : pos[i - 1]
    }
    function shown(pos, i) {
        return i >= 0 && i < pos.length && pos[i] > startOf(pos, i)
    }
    // the row/column whose header holds the button of group g
    function buttonIndex(g, after, count) {
        const b = after ? g.end + 1 : g.start - 1;
        if (b >= 0 && b < count) return b;
        return after ? g.end : g.start          // no summary row/column: put it on the group's edge
    }
    function drawButton(ctx, x, y, collapsed) {
        const h = BTN / 2, l = Math.round(x - h), t = Math.round(y - h);
        ctx.fillStyle = COLORS.btnFill;
        ctx.fillRect(l + .5, t + .5, BTN - 1, BTN - 1);
        ctx.strokeStyle = COLORS.btnBorder;
        ctx.lineWidth = 1;
        ctx.strokeRect(l + .5, t + .5, BTN - 1, BTN - 1);
        ctx.beginPath();
        ctx.strokeStyle = COLORS.sign;
        ctx.moveTo(l + 2, Math.round(y) + .5);
        ctx.lineTo(Math.round(x + h) - 2, Math.round(y) + .5);
        if (collapsed) {
            ctx.moveTo(Math.round(x) + .5, t + 2);
            ctx.lineTo(Math.round(x) + .5, Math.round(y + h) - 2)
        }
        ctx.stroke()
    }
    // draw one strip: scroll = scrollTop/scrollLeft, length = visible height/width, offset =
    // where the first header row/column starts on the canvas, first..last = visible indexes
    function drawStrip(name, ctx, scroll, length, offset, first, last) {
        const geo = GEO[name], st = currentState(name), W = gutterOf(st);
        if (!W) return;
        const pos = geo.pos(), after = geo.after(store.config), pt = geo.pt;
        const at = p => p - scroll + offset;                      // canvas "along" of a position
        const line = (a1, b1, a2, b2) => { ctx.moveTo(...pt(a1, b1)); ctx.lineTo(...pt(a2, b2)) };
        ctx.save();
        ctx.fillStyle = COLORS.bg;
        const [bx, by] = pt(0, offset - 1), [bw, bh] = pt(W, length + 1);
        ctx.fillRect(bx, by, bw, bh);
        ctx.beginPath();
        ctx.strokeStyle = COLORS.sep;
        ctx.lineWidth = 1;
        line(W - .5, offset - 1, W - .5, offset + length);
        ctx.stroke();
        for (const g of groupsInRange(st.derived, Math.max(0, first - 1), last + 1)) {
            const a = Math.round((g.level - 1) * STEP + STEP / 2 + 1) + .5;
            const b = buttonIndex(g, after, pos.length);
            const btnShown = shown(pos, b);
            const bAlong = at((startOf(pos, b) + pos[b]) / 2);
            if (!g.collapsed) {
                // bracket from the first detail row/column to the button, with a tick at the far end
                const s = Math.round(at(startOf(pos, g.start)) + 2) + .5, e = Math.round(at(pos[g.end]) - 1) + .5;
                if (e > s) {
                    ctx.beginPath();
                    ctx.strokeStyle = COLORS.line;
                    ctx.lineWidth = 1;
                    if (after) {
                        line(a + 4, s, a, s);
                        line(a, s, a, btnShown && b > g.end ? bAlong - BTN / 2 : e)
                    } else {
                        line(a + 4, e, a, e);
                        line(a, e, a, btnShown && b < g.start ? bAlong + BTN / 2 : s)
                    }
                    ctx.stroke()
                }
            }
            if (btnShown) drawButton(ctx, ...pt(a, bAlong), g.collapsed)
        }
        ctx.restore();
        syncLevelButtons()
    }
    function drawRows(ctx, scrollTop, height, offsetTop, first, last) {
        drawStrip("rows", ctx, scrollTop, height, offsetTop, first, last)
    }
    function drawCols(ctx, scrollLeft, width, offsetLeft, first, last) {
        drawStrip("cols", ctx, scrollLeft, width, offsetLeft, first, last)
    }

    // ------------------------------------------------------------ level buttons (corner)

    let levelBox = null, levelKey = "", styleEl = null;
    // the header selection and hover overlays span the whole header: keep them off the strips
    function syncOverlayStyle(rowGutter, colGutter) {
        if (!styleEl || !styleEl.isConnected) {
            styleEl = document.getElementById("luckysheet-outline-style");
            if (!styleEl) {
                styleEl = document.createElement("style");
                styleEl.id = "luckysheet-outline-style";
                document.head.appendChild(styleEl)
            }
        }
        let css = "";
        rowGutter && (css += "#luckysheet-rows-h .luckysheet-rows-h-selected,#luckysheet-rows-h .luckysheet-rows-h-hover{width:calc(100% - " + rowGutter + "px)}");
        colGutter && (css += ".luckysheet-cols-h-selected,.luckysheet-cols-h-hover{height:calc(100% - " + colGutter + "px)}");
        styleEl.textContent !== css && (styleEl.textContent = css)
    }
    function levelButton(axis, k, left, top, size) {
        return '<div data-outline-axis="' + axis + '" data-outline-level="' + k + '" title="' + T("showLevel") + " " + k + '" ' +
            'style="position:absolute;left:' + left + "px;top:" + top + "px;width:" + size + "px;height:" + size + "px;" +
            "line-height:" + (size - 2) + "px;font-size:" + Math.max(8, size - 4) + "px;text-align:center;cursor:pointer;user-select:none;" +
            "border:1px solid " + COLORS.btnBorder + ";background:" + COLORS.btnFill + ";color:" + COLORS.sign + ';box-sizing:border-box;">' + k + "</div>"
    }
    // Corner layout (Excel): row level buttons in a row beside the column letters, under the
    // column strip; column level buttons in a column beside the row numbers, right of the
    // row strip.
    function syncLevelButtons() {
        const rows = currentState("rows").derived.maxLevel, cols = currentState("cols").derived.maxLevel;
        const gr = gutterOf(currentState("rows")), gc = gutterOf(currentState("cols"));
        syncOverlayStyle(gr, gc);
        const key = rows + "|" + cols + "|" + store.rowHeaderWidth + "|" + store.columnHeaderHeight;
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
        const baseH = store.columnHeaderHeight - gc, baseW = store.rowHeaderWidth - gr;
        if (rows) {
            const size = Math.min(STEP - 2, Math.max(10, baseH - 6)), top = gc + Math.max(1, Math.round((baseH - size) / 2) - 1);
            for (let k = 1; k <= rows + 1; k++) html += levelButton("rows", k, (k - 1) * STEP + 1, top, size)
        }
        if (cols) {
            const size = Math.min(STEP - 2, Math.max(10, baseW - 6)), left = gr + Math.max(1, Math.round((baseW - size) / 2) - 1);
            for (let k = 1; k <= cols + 1; k++) html += levelButton("cols", k, left, (k - 1) * STEP + 1, size)
        }
        levelBox.innerHTML = html
    }

    // ------------------------------------------------------------ mouse

    function headerMouseDown(name, ev) {
        const st = currentState(name), W = gutterOf(st);
        if (!W) return !1;
        const p = nt(ev.pageX, ev.pageY);
        const across = name === "rows" ? p[0] + store.rowHeaderWidth : p[1] + store.columnHeaderHeight;
        if (across < 0 || across >= W) return !1;
        ev.preventDefault();
        if (ev.which != 1) return !0;
        const L = Math.floor((across - 1) / STEP) + 1;
        if (L < 1 || L > st.derived.maxLevel) return !0;
        const along = name === "rows" ? p[1] + $("#luckysheet-rows-h").scrollTop() : p[0] + $("#luckysheet-cols-h-c").scrollLeft();
        const pos = GEO[name].pos();
        const r = ot(pos, along);
        if (r < 0) return !0;
        const d = st.derived, after = GEO[name].after(store.config);
        // a button here?
        for (const g of groupsInRange(d, Math.max(0, r - 1), r + 1)) {
            if (g.level === L && buttonIndex(g, after, pos.length) === r) {
                report(commit(store.currentSheetIndex, name, g.collapsed ? ops.expand(g.level, g.start) : ops.collapse(g.level, g.start)));
                return !0
            }
        }
        // on the bracket of an open group: collapse it (Excel)
        const g = groupAt(d, r, L);
        g && !g.collapsed && report(commit(store.currentSheetIndex, name, ops.collapse(g.level, g.start)));
        return !0
    }

    // ------------------------------------------------------------ selection actions
    //
    // What the toolbar, the right-click menus and the shortcuts do. Each action works on the
    // current selection (its last range, like the other header actions).

    function selRange() {
        const s = store.luckysheet_select_save;
        return s && s.length ? s[s.length - 1] : null
    }
    function selSpan(name) {
        const r = selRange();
        const span = r && (name === "rows" ? r.row : r.column);
        return span && span[0] != null ? [Math.min(span[0], span[1]), Math.max(span[0], span[1])] : null
    }
    // Excel's Group with a whole-column selection groups columns, anything else groups rows
    function selAxis() {
        const r = selRange();
        if (!r || !store.flowdata || !store.flowdata.length) return "rows";
        const allRows = r.row[0] <= 0 && r.row[1] >= store.flowdata.length - 1;
        const allCols = r.column[0] <= 0 && r.column[1] >= store.flowdata[0].length - 1;
        return allRows && !allCols ? "cols" : "rows"
    }
    function anyGroupedIn(name, span) {
        const lv = currentState(name).axis.level;
        if (span[1] - span[0] < 2000) {
            for (let i = span[0]; i <= span[1]; i++) if (lv[i]) return !0;
            return !1
        }
        for (const k in lv) if (+k >= span[0] && +k <= span[1]) return !0;
        return !1
    }
    // the group "expand/collapse group" acts on for the selection: tried at the first and last
    // selected row/column
    function selGroup(name, collapse) {
        const span = selSpan(name);
        if (!span) return null;
        return targetGroup(name, span[0], collapse) || (span[1] !== span[0] ? targetGroup(name, span[1], collapse) : null)
    }
    const actions = {
        group: name => { const s = selSpan(name); return s ? commit(store.currentSheetIndex, name, ops.group(s[0], s[1])) : { error: "range" } },
        ungroup: name => { const s = selSpan(name); return s ? commit(store.currentSheetIndex, name, ops.ungroup(s[0], s[1])) : { error: "range" } },
        expand: name => { const g = selGroup(name, !1); return g ? commit(store.currentSheetIndex, name, ops.expand(g.level, g.start)) : { error: "noGroup" } },
        collapse: name => { const g = selGroup(name, !0); return g ? commit(store.currentSheetIndex, name, ops.collapse(g.level, g.start)) : { error: "noGroup" } },
        expandAll: name => commit(store.currentSheetIndex, name, ops.expandAll()),
        collapseAll: name => commit(store.currentSheetIndex, name, ops.collapseAll()),
        clear: name => commit(store.currentSheetIndex, name, ops.clear()),
    };
    // is the action possible now? (menus grey out the others)
    function can(act, name) {
        const has = currentState(name).derived.maxLevel > 0;
        switch (act) {
            case "group": return !!selSpan(name);
            case "ungroup": { const s = selSpan(name); return !!s && has && anyGroupedIn(name, s) }
            case "expand": return has && !!selGroup(name, !1);
            case "collapse": return has && !!selGroup(name, !0);
            default: return has
        }
    }
    function run(act, names) {
        const list = Array.isArray(names) ? names : [names];
        const done = list.filter(n => act === "group" || can(act, n));
        if (!done.length) return report(actions[act](list[0]));
        let ok = !0;
        for (const n of done) ok = report(actions[act](n)) && ok;
        return ok
    }

    // ------------------------------------------------------------ menus

    const AX = { rows: "Rows", cols: "Columns" };
    function menuItem(it) {
        if (it === "-") return '<div class="luckysheet-menuseparator luckysheet-mousedown-cancel" role="separator"></div>';
        const off = !it.enabled;
        return '<div class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" data-outline-act="' + it.act + '" data-outline-axes="' + it.axes.join(",") + '"' +
            (off ? ' aria-disabled="true" style="opacity:.42;pointer-events:none;"' : "") + '>' +
            '<div class="luckysheet-cols-menuitem-content luckysheet-mousedown-cancel">' + it.text +
            (it.key ? '<span class="luckysheet-mousedown-cancel" style="float:right;margin-left:16px;color:#9aa0a6;">' + it.key + "</span>" : "") +
            "</div></div>"
    }
    function item(act, axes, text, key) {
        axes = Array.isArray(axes) ? axes : [axes];
        return { act, axes, text, key, enabled: axes.some(n => can(act, n)) }
    }
    // items of a row ("rows") or column ("cols") header menu
    function headerItems(name) {
        const isRows = name === "rows";
        return [
            item("group", name, T(isRows ? "groupRows" : "groupColumns"), "Alt+Shift+→"),
            item("ungroup", name, T(isRows ? "ungroupRows" : "ungroupColumns"), "Alt+Shift+←"),
            "-",
            item("expand", name, T("expandGroup")),
            item("collapse", name, T("collapseGroup")),
            "-",
            item("expandAll", name, T("expandAll")),
            item("collapseAll", name, T("collapseAll")),
            item("clear", name, T("clearOutline")),
        ]
    }
    function cellItems() {
        return [
            item("group", "rows", T("groupRows")),
            item("group", "cols", T("groupColumns")),
            item("ungroup", "rows", T("ungroupRows")),
            item("ungroup", "cols", T("ungroupColumns")),
        ]
    }
    function toolbarItems() {
        return [
            item("group", "rows", T("groupRows"), selAxis() === "rows" ? "Alt+Shift+→" : ""),
            item("group", "cols", T("groupColumns"), selAxis() === "cols" ? "Alt+Shift+→" : ""),
            item("ungroup", "rows", T("ungroupRows")),
            item("ungroup", "cols", T("ungroupColumns")),
            "-",
            item("expand", ["rows", "cols"], T("expandGroup")),
            item("collapse", ["rows", "cols"], T("collapseGroup")),
            "-",
            item("expandAll", ["rows", "cols"], T("expandAll")),
            item("collapseAll", ["rows", "cols"], T("collapseAll")),
            item("clear", ["rows", "cols"], T("clearOutline")),
        ]
    }
    function onMenuClick(ev, hide) {
        const el = ev.target.closest("[data-outline-act]");
        if (!el || el.getAttribute("aria-disabled")) return;
        ev.stopPropagation();
        hide();
        rt();
        run(el.dataset.outlineAct, el.dataset.outlineAxes.split(","))
    }

    // toolbar: Group / outline drop-down
    function openToolbarMenu(button) {
        let menu = document.getElementById("luckysheet-icon-outline-menuButton");
        if (!menu) {
            menu = document.createElement("div");
            menu.id = "luckysheet-icon-outline-menuButton";
            menu.className = "luckysheet-cols-menu luckysheet-rightgclick-menu luckysheet-menuButton luckysheet-mousedown-cancel";
            menu.style.minWidth = "190px";
            menu.addEventListener("click", ev => onMenuClick(ev, () => $(menu).hide()));
            document.body.appendChild(menu)
        }
        menu.innerHTML = toolbarItems().map(menuItem).join("");
        const $b = $(button), $m = $(menu);
        let left = $b.offset().left;
        $m.outerWidth() + left > $(window).width() && (left = left - $m.outerWidth() + $b.outerWidth());
        dl($m, left, $b.offset().top + 25, "lefttop")
    }

    // right-click menus: the engine shows one menu (#luckysheet-rightclick-menu) for row
    // headers, column headers and cells and only toggles its parts, from many places; the
    // outline section is added whenever that menu becomes visible, from what it is showing
    let menuEl = null, menuShown = !1;
    function watchContextMenu() {
        const m = document.getElementById("luckysheet-rightclick-menu");
        if (!m || m === menuEl || typeof MutationObserver === "undefined") return;
        menuEl = m;
        menuShown = !1;
        new MutationObserver(() => {
            const vis = m.style.display !== "none" && m.offsetParent !== null;
            vis && !menuShown && fillContextMenu(m);
            menuShown = vis
        }).observe(m, { attributes: !0, attributeFilter: ["style"] });
        m.addEventListener("click", ev => onMenuClick(ev, () => $(m).hide()))
    }
    function fillContextMenu(m) {
        let sec = m.querySelector("#luckysheet-outline-menu");
        if (!sec) {
            sec = document.createElement("div");
            sec.id = "luckysheet-outline-menu";
            sec.className = "luckysheet-mousedown-cancel";
            m.appendChild(sec)
        }
        const cfg = settings.cellRightClickConfig;
        if (cfg && cfg.outline === !1) {
            sec.innerHTML = "";
            return
        }
        const vis = id => { const e = document.getElementById(id); return !!e && e.style.display !== "none" && getComputedStyle(e).display !== "none" };
        const header = vis("luckysheet-cols-rows-add") && !vis("luckysheet-cols-rows-handleincell");
        const items = header ? headerItems(store.luckysheetRightHeadClickIs === "column" ? "cols" : "rows") : cellItems();
        sec.innerHTML = menuItem("-") + items.map(menuItem).join("");
        // the menu was placed for its old height: keep it on screen
        const r = m.getBoundingClientRect(), h = window.innerHeight;
        r.bottom > h && (m.style.top = Math.max(0, h - r.height - 4) + "px")
    }

    // Alt+Shift+Right / Left: group / ungroup the selection (Excel)
    function onKeyDown(ev) {
        if (!ev.altKey || !ev.shiftKey || ev.ctrlKey || ev.metaKey || ev.key !== "ArrowRight" && ev.key !== "ArrowLeft") return;
        const t = ev.target;
        if (t && (t.tagName == "INPUT" || t.tagName == "TEXTAREA" || t.tagName == "SELECT" || t.isContentEditable && t.id !== "luckysheet-rich-text-editor")) return;
        if (store.luckysheetCellUpdate && store.luckysheetCellUpdate.length) return;    // editing a cell
        const c = store.container && document.getElementById(store.container);
        if (!c || !store.luckysheet_select_save || !store.luckysheet_select_save.length) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        run(ev.key === "ArrowRight" ? "group" : "ungroup", selAxis())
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
        isEmptyAxis(v.axis) ? delete outline[name] : (outline[name] = v.axis, cache.set(v.axis, { axis: v.axis, derived: v.derived }));
        hasAxes(outline) ? config.outline = outline : delete config.outline
    }

    // a filter replaced config.rowhidden (applied or cleared): rows of collapsed groups go
    // back to hidden. Only hides, so whatever the filter hid stays hidden.
    function reapply(config) {
        if (!config || !config.outline || !config.outline.rows) return;
        const st = stateOf(config, "rows");
        if (!st.derived.maxLevel) return;
        const v = applyVisibility(st.axis, config.rowhidden, null);
        if (v.hide.length) {
            const hidden = { ...(config.rowhidden || {}) };
            for (const i of v.hide) hidden[i] = 0;
            config.rowhidden = hidden
        }
        // rows the outline owned but no longer wants are left to whoever hid them now
        cache.set(v.axis, { axis: v.axis, derived: v.derived });
        config.outline = { ...config.outline, rows: v.axis }
    }

    // Excel export: outline level of every grouped row/column and the outline settings. The
    // rows/columns of collapsed groups are already exported hidden (config.rowhidden/colhidden).
    function exportExcel(ws, sheet) {
        const cfg = sheet && sheet.config;
        if (!ws || !cfg || !cfg.outline) return;
        const rows = stateOf(cfg, "rows"), cols = stateOf(cfg, "cols");
        for (const k in rows.axis.level) ws.getRow(+k + 1).outlineLevel = rows.axis.level[k];
        for (const k in cols.axis.level) ws.getColumn(+k + 1).outlineLevel = cols.axis.level[k];
        ws.properties = ws.properties || {};
        rows.derived.maxLevel && (ws.properties.outlineLevelRow = rows.derived.maxLevel);
        cols.derived.maxLevel && (ws.properties.outlineLevelCol = cols.derived.maxLevel);
        ws.properties.outlineProperties = { summaryBelow: summaryBelow(cfg), summaryRight: summaryRight(cfg) }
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
        // (custom) for the AI tools (engine/ai-tools-structure.js): no tooltip on failure.
        // action group|ungroup|collapse|expand; start/end: 0-based rows or columns.
        // -> { ok:true } | { error: message }
        aiRun(action, type, start, end, opts) {
            const name = axisArg(type), sheet = sheetArg(opts);
            if (!name) return { error: "type must be rows or columns." };
            const r = action === "group" ? commit(sheet, name, ops.group(+start, +end))
                : action === "ungroup" ? commit(sheet, name, ops.ungroup(+start, +end))
                : action === "collapse" || action === "expand" ? toggleGroup(name, +start, action === "collapse", void 0, sheet)
                : { error: "action" };
            return r && r.ok ? { ok: true } : { error: r && r.error && TEXT[r.error] ? T(r.error) : "The " + action + " did not work (" + (r && r.error) + ")." }
        },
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
        if (typeof document != "undefined") {
            document.addEventListener("keydown", onKeyDown, !0);
            // capture phase: the toolbar's overflow area stops clicks from bubbling
            document.addEventListener("click", ev => {
                const b = ev.target && ev.target.closest && ev.target.closest("#luckysheet-icon-outline");
                b && openToolbarMenu(b)
            }, !0)
        }
        Sl();
        vt();
        _l();
        ht();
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
            colGutter: () => gutterOf(currentState("cols")),
            drawRows,
            drawCols,
            rowHeaderMouseDown: ev => headerMouseDown("rows", ev),
            colHeaderMouseDown: ev => headerMouseDown("cols", ev),
            shiftConfig,
            applyHistory,
            reapply,
            exportExcel,
            // the switch redraws the grid itself
            showSheet() {
                relayoutIfNeeded(!0);
                syncLevelButtons();
                watchContextMenu()
            },
        })
    });

export { ol, outlineApi };
