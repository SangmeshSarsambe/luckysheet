// Charts (custom, replaces the Vue "chartmix" plugin glue).
// A chart is a plain object in sheet.chart[]:
//   { chart_id, sheetIndex, left, top, width, height,   (px at zoom 1, in grid coordinates)
//     chartOptions: { version: 2, type, range: { sheetIndex, row, column }, title, ... } }
// Data reading, header detection and the ECharts option are in engine/chart-engine.js.
// This module owns the boxes on the grid (move, resize, select, delete), the settings panel,
// undo, live refresh after edits, and the public API. ECharts is used from window.echarts,
// loaded on first use when the page has not loaded it.
import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Mt, de } from "./003-Mt.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { Hl, freeze } from "./053-Hl.freeze.js";
import { $t, rr } from "./054-rr.js";
import { It, _l } from "./055-_l.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { chartHooks } from "../engine/chart-hooks.js";
import {
    CHART_TYPES, PALETTES, chartTypeInfo, defaultSpec, parseRange, formatRange, shiftRange,
    readRange, extractSeries, buildOption, migrateChart, dataSignature,
} from "../engine/chart-engine.js";

    // folder of the engine script, to find chart/echarts.min.js next to it
    const lsChartScriptBase = (() => {
        try {
            const s = typeof document != "undefined" && document.currentScript && document.currentScript.src;
            return s ? s.replace(/[^/]*$/, "") : ""
        } catch (err) {
            return ""
        }
    })();
    const MIN_W = 160, MIN_H = 100;
    const clone = x => x == null ? x : JSON.parse(JSON.stringify(x));
    const escHtml = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

    // chart_id -> { sheetIndex, box, host, ec, sig }
    const live = new Map();
    let shownSheet = null, activeId = null, panelId = null, echartsLoading = null, echartsFailed = !1, redrawTimer = null, drag = null;

    // ------------------------------------------------------------ sheets and charts

    function fileOf(idx) {
        if (idx == null)
            return null;
        const i = sheetPosition(idx);
        return i == null || i < 0 ? null : store.luckysheetfile[i] || null
    }
    // the charts of a sheet; charts saved by the old plugin are converted on first read
    function chartsOf(file) {
        if (!file)
            return [];
        Array.isArray(file.chart) || (file.chart = []);
        for (let i = 0; i < file.chart.length; i++) {
            let c = file.chart[i];
            if (!c || !c.chartOptions || c.chartOptions.version !== 2) {
                c = migrateChart(c, file.index);
                if (!c || !c.chart_id) {
                    file.chart.splice(i--, 1);
                    continue
                }
                file.chart[i] = c
            }
            c.sheetIndex = file.index
        }
        return file.chart
    }
    function findChart(id) {
        for (const f of store.luckysheetfile || [])
            for (const c of chartsOf(f))
                if (c.chart_id == id)
                    return { file: f, chart: c };
        return null
    }
    function newId() {
        return "chart_" + Math.random().toString(36).slice(2, 10) + "_" + Date.now()
    }
    function readOnly(sheetIndex, hint = !0) {
        return de() || store.allowEdit === !1 || !It(sheetIndex, "editObjects", hint)
    }

    // ------------------------------------------------------------ data

    function sheetData(file) {
        if (file.index == store.currentSheetIndex && Array.isArray(store.flowdata) && store.flowdata.length)
            return store.flowdata;
        file.data == null && sheetManage.buildGridData && (file.data = sheetManage.buildGridData(file));
        return file.data || []
    }
    function sheetConfig(file) {
        return (file.index == store.currentSheetIndex ? store.config : file.config) || {}
    }
    // last row (column) with a value inside the given columns (rows); -1 when none
    function lastUsed(d, range, alongRows) {
        if (alongRows) {
            for (let r = d.length - 1; r >= 0; r--) {
                const row = d[r];
                if (row)
                    for (let c = range.column[0]; c <= range.column[1]; c++)
                        if (hasValue(row[c]))
                            return r
            }
            return -1
        }
        let best = -1;
        for (let r = range.row[0]; r <= Math.min(range.row[1], d.length - 1); r++) {
            const row = d[r];
            if (row)
                for (let c = row.length - 1; c > best; c--)
                    if (hasValue(row[c])) {
                        best = c;
                        break
                    }
        }
        return best
    }
    function hasValue(cell) {
        if (cell == null)
            return !1;
        if (typeof cell != "object")
            return cell !== "";
        let v = cell.v;
        v != null && typeof v == "object" && (v = v.v);
        return v != null && v !== "" || cell.ct != null && cell.ct.t == "inlineStr" && Array.isArray(cell.ct.s) && cell.ct.s.length > 0
    }
    // a range with whole rows/columns (or a selection running past the data) cut to the used cells
    function trimRange(file, range) {
        const d = sheetData(file), rows = d.length, cols = d[0] ? d[0].length : 0;
        let r = range.row ? range.row.slice() : [0, rows - 1], c = range.column ? range.column.slice() : [0, cols - 1];
        r[1] = Math.min(r[1], rows - 1), c[1] = Math.min(c[1], cols - 1);
        if (r[1] < r[0] || c[1] < c[0])
            return null;
        if (!range.row || r[1] - r[0] > 2000) {
            const last = lastUsed(d, { row: r, column: c }, !0);
            last >= r[0] && (r[1] = last)
        }
        if (!range.column || c[1] - c[0] > 200) {
            const last = lastUsed(d, { row: r, column: c }, !1);
            last >= c[0] && (c[1] = last)
        }
        return { sheetIndex: file.index, row: r, column: c }
    }
    // the block of filled cells around one cell (Excel's "current region")
    function currentRegion(file, r, c) {
        const d = sheetData(file), rows = d.length, cols = d[0] ? d[0].length : 0;
        const filled = (y, x) => y >= 0 && x >= 0 && y < rows && x < cols && d[y] && hasValue(d[y][x]);
        let r0 = r, r1 = r, c0 = c, c1 = c, grew = !0;
        const anyRow = (y, a, b) => { for (let x = a; x <= b; x++) if (filled(y, x)) return !0; return !1 };
        const anyCol = (x, a, b) => { for (let y = a; y <= b; y++) if (filled(y, x)) return !0; return !1 };
        for (let guard = 0; grew && guard < 100000; guard++) {
            grew = !1;
            r0 > 0 && anyRow(r0 - 1, Math.max(0, c0 - 1), Math.min(cols - 1, c1 + 1)) && (r0--, grew = !0);
            r1 < rows - 1 && anyRow(r1 + 1, Math.max(0, c0 - 1), Math.min(cols - 1, c1 + 1)) && (r1++, grew = !0);
            c0 > 0 && anyCol(c0 - 1, Math.max(0, r0 - 1), Math.min(rows - 1, r1 + 1)) && (c0--, grew = !0);
            c1 < cols - 1 && anyCol(c1 + 1, Math.max(0, r0 - 1), Math.min(rows - 1, r1 + 1)) && (c1++, grew = !0)
        }
        return { sheetIndex: file.index, row: [r0, r1], column: [c0, c1] }
    }
    function chartGrid(spec) {
        const range = spec && spec.range, file = range && fileOf(range.sheetIndex);
        if (!file)
            return [];
        const d = sheetData(file), cfg = sheetConfig(file);
        return readRange((r, c) => d[r] ? d[r][c] : null, range, cfg.rowhidden, cfg.colhidden)
    }
    function rangeText(range, chartSheet) {
        if (!range)
            return "";
        const f = fileOf(range.sheetIndex);
        return f ? formatRange(range, f.name) : "#REF!"
    }
    // text typed in the panel or given to the API -> range, or a message
    function rangeFromText(text, defaultSheet) {
        const p = parseRange(text);
        if (!p)
            return { error: "Not a valid range (example: Sheet1!A1:D10)" };
        let file = fileOf(defaultSheet);
        if (p.sheet != null && (file = (store.luckysheetfile || []).find(f => f.name == p.sheet) || null, !file))
            return { error: 'No sheet named "' + p.sheet + '"' };
        if (!file)
            return { error: "No sheet" };
        const range = trimRange(file, { row: p.row, column: p.column });
        return range ? { range } : { error: "The range is outside the sheet" }
    }

    // ------------------------------------------------------------ ECharts

    function echartsReady() {
        return typeof window != "undefined" && window.echarts && typeof window.echarts.init == "function"
    }
    function chartConfig() {
        const p = (store.plugins || []).find(x => x === "chart" || x && x.name === "chart");
        return p && typeof p == "object" && p.config || {}
    }
    function loadEcharts() {
        if (echartsReady())
            return Promise.resolve(window.echarts);
        if (echartsLoading)
            return echartsLoading;
        const urls = [chartConfig().echartsUrl, lsChartScriptBase && lsChartScriptBase + "chart/echarts.min.js"].filter(Boolean);
        echartsLoading = new Promise((resolve, reject) => {
            const next = i => {
                if (echartsReady())
                    return resolve(window.echarts);
                if (i >= urls.length)
                    return reject(new Error("ECharts could not be loaded"));
                const s = document.createElement("script");
                s.src = urls[i];
                s.onload = () => echartsReady() ? resolve(window.echarts) : next(i + 1);
                s.onerror = () => next(i + 1);
                document.head.appendChild(s)
            };
            next(0)
        });
        echartsLoading.then(() => {
            echartsFailed = !1;
            refreshShown(!0)
        }, err => {
            echartsLoading = null;
            echartsFailed || (echartsFailed = !0, console.warn("[charts] " + err.message + "; set window.echarts or plugins: [{ name: 'chart', config: { echartsUrl } }]"));
            for (const e of live.values())
                e.host.innerHTML = '<div class="ls-chart-msg">Chart library (ECharts) not available</div>'
        });
        return echartsLoading
    }

    // ------------------------------------------------------------ DOM

    const ICON_EDIT = '<svg viewBox="0 0 16 16" width="14" height="14"><path fill="currentColor" d="M11.7 1.3a1 1 0 0 1 1.4 0l1.6 1.6a1 1 0 0 1 0 1.4L5.6 13.4 2 14l.6-3.6 9.1-9.1zM3.5 11l-.3 1.8 1.8-.3 7.4-7.4-1.5-1.5L3.5 11z"/></svg>';
    const ICON_DEL = '<svg viewBox="0 0 16 16" width="14" height="14"><path fill="currentColor" d="M6 1h4l1 1h3v2H2V2h3l1-1zm-3 4h10l-.8 9.1A1 1 0 0 1 11.2 15H4.8a1 1 0 0 1-1-.9L3 5zm3 2v6h1V7H6zm3 0v6h1V7H9z"/></svg>';
    function ensureStyle() {
        if (document.getElementById("ls-chart-css"))
            return;
        const st = document.createElement("style");
        st.id = "ls-chart-css";
        st.textContent = `
.ls-chart-box{position:absolute;background:#fff;border:1px solid #d9d9d9;box-sizing:border-box;z-index:16;cursor:default}
.ls-chart-box.ls-chart-active{border-color:#2a7de1;box-shadow:0 0 0 1px #2a7de1}
.ls-chart-box .ls-chart-host{position:absolute;inset:0;overflow:hidden}
.ls-chart-box .ls-chart-msg{display:flex;align-items:center;justify-content:center;height:100%;color:#888;font:12px sans-serif;text-align:center;padding:8px;box-sizing:border-box}
.ls-chart-box .ls-chart-h{position:absolute;width:8px;height:8px;background:#fff;border:1px solid #2a7de1;box-sizing:border-box;display:none;z-index:3}
.ls-chart-box.ls-chart-active .ls-chart-h{display:block}
.ls-chart-h[data-h=nw]{left:-5px;top:-5px;cursor:nwse-resize}.ls-chart-h[data-h=n]{left:calc(50% - 4px);top:-5px;cursor:ns-resize}
.ls-chart-h[data-h=ne]{right:-5px;top:-5px;cursor:nesw-resize}.ls-chart-h[data-h=e]{right:-5px;top:calc(50% - 4px);cursor:ew-resize}
.ls-chart-h[data-h=se]{right:-5px;bottom:-5px;cursor:nwse-resize}.ls-chart-h[data-h=s]{left:calc(50% - 4px);bottom:-5px;cursor:ns-resize}
.ls-chart-h[data-h=sw]{left:-5px;bottom:-5px;cursor:nesw-resize}.ls-chart-h[data-h=w]{left:-5px;top:calc(50% - 4px);cursor:ew-resize}
.ls-chart-box .ls-chart-tools{position:absolute;top:4px;right:4px;display:none;gap:2px;z-index:4}
.ls-chart-box.ls-chart-active .ls-chart-tools,.ls-chart-box:hover .ls-chart-tools{display:flex}
.ls-chart-tools button{width:24px;height:22px;border:1px solid #d0d0d0;border-radius:3px;background:#fff;color:#444;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer}
.ls-chart-tools button:hover{background:#eef4fd;color:#1a5fb4}
.ls-chart-box.ls-chart-moving{opacity:.85;cursor:move}
.ls-chart-range{position:absolute;box-sizing:border-box;pointer-events:none;z-index:15}
#luckysheet-chart-panel{position:absolute;top:1px;bottom:1px;right:0;width:290px;background:#fff;border-left:1px solid #d9d9d9;box-shadow:-2px 0 6px rgba(0,0,0,.08);z-index:1004;display:none;font:12px/1.4 "Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#333;user-select:none}
#luckysheet-chart-panel .lcp-head{height:40px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;border-bottom:1px solid #e6e6e6;font-size:14px;font-weight:600}
#luckysheet-chart-panel .lcp-close{cursor:pointer;font-size:18px;line-height:1;color:#666;border:0;background:none;padding:4px}
#luckysheet-chart-panel .lcp-body{position:absolute;top:41px;bottom:0;left:0;right:0;overflow-y:auto;padding:8px 12px 16px}
#luckysheet-chart-panel .lcp-sec{margin:10px 0 4px;font-weight:600;color:#555;text-transform:uppercase;font-size:11px;letter-spacing:.04em}
#luckysheet-chart-panel .lcp-types{display:grid;grid-template-columns:repeat(3,1fr);gap:4px}
#luckysheet-chart-panel .lcp-type{border:1px solid #ddd;border-radius:3px;padding:5px 2px;text-align:center;cursor:pointer;background:#fafafa;font-size:11px}
#luckysheet-chart-panel .lcp-type:hover{border-color:#9bbcec}
#luckysheet-chart-panel .lcp-type.on{border-color:#2a7de1;background:#e8f1fd;color:#1a5fb4}
#luckysheet-chart-panel .lcp-row{display:flex;align-items:center;gap:6px;margin:5px 0}
#luckysheet-chart-panel .lcp-row>label{width:82px;flex:none;color:#555}
#luckysheet-chart-panel input[type=text],#luckysheet-chart-panel select{flex:1;min-width:0;height:26px;border:1px solid #ccc;border-radius:3px;padding:0 6px;font:inherit;box-sizing:border-box;background:#fff}
#luckysheet-chart-panel input.lcp-bad{border-color:#d9534f;background:#fff5f5}
#luckysheet-chart-panel .lcp-err{color:#c9302c;min-height:14px;font-size:11px}
#luckysheet-chart-panel .lcp-check{display:flex;align-items:center;gap:6px;margin:5px 0;cursor:pointer}
#luckysheet-chart-panel button.lcp-btn{height:26px;border:1px solid #ccc;border-radius:3px;background:#f7f7f7;cursor:pointer;font:inherit;padding:0 8px}
#luckysheet-chart-panel button.lcp-btn:hover{background:#eef4fd;border-color:#9bbcec}
#luckysheet-chart-panel button.lcp-danger{color:#c9302c;margin-top:14px;width:100%}
#luckysheet-chart-panel .lcp-pal{display:flex;gap:1px;height:10px;margin-left:4px}
#luckysheet-chart-panel .lcp-pal i{width:8px;display:block}
`;
        document.head.appendChild(st)
    }
    function gridMain() {
        const m = document.getElementById("luckysheet-cell-main");
        return m
    }
    function makeBox(chart) {
        const box = document.createElement("div");
        box.className = "luckysheet-data-visualization-chart ls-chart-box";
        box.id = chart.chart_id + "_c";
        box.setAttribute("data-chart", chart.chart_id);
        box.innerHTML = '<div class="ls-chart-host"></div>' + ["nw", "n", "ne", "e", "se", "s", "sw", "w"].map(h => '<div class="ls-chart-h" data-h="' + h + '"></div>').join("") + '<div class="ls-chart-tools"><button type="button" data-act="edit" title="Edit chart">' + ICON_EDIT + '</button><button type="button" data-act="delete" title="Delete chart">' + ICON_DEL + "</button></div>";
        box.addEventListener("mousedown", onBoxMouseDown);
        box.addEventListener("dblclick", ev => {
            ev.stopPropagation();
            openPanel(chart.chart_id)
        });
        box.addEventListener("contextmenu", ev => {
            ev.preventDefault();
            ev.stopPropagation();
            select(chart.chart_id)
        });
        // the grid scrolls on wheel over a chart, as over cells
        return box
    }
    function place(e, chart) {
        const z = store.zoomRatio || 1, s = e.box.style;
        s.left = Math.round(chart.left * z) + "px";
        s.top = Math.round(chart.top * z) + "px";
        const w = Math.max(MIN_W, Math.round(chart.width * z)), h = Math.max(MIN_H, Math.round(chart.height * z));
        if (e.w !== w || e.h !== h) {
            s.width = w + "px";
            s.height = h + "px";
            e.w = w, e.h = h;
            e.ec && e.ec.resize()
        }
    }
    function render(chart, force) {
        const main = gridMain();
        if (!main)
            return;
        let e = live.get(chart.chart_id);
        if (!e || !e.box.isConnected) {
            e && dispose(chart.chart_id);
            const box = makeBox(chart);
            main.appendChild(box);
            e = { sheetIndex: chart.sheetIndex, box, host: box.querySelector(".ls-chart-host"), ec: null, sig: null };
            live.set(chart.chart_id, e)
        }
        place(e, chart);
        e.box.classList.toggle("ls-chart-active", activeId == chart.chart_id);
        if (!echartsReady()) {
            echartsFailed ? e.host.innerHTML = '<div class="ls-chart-msg">Chart library (ECharts) not available</div>' : (e.host.innerHTML = '<div class="ls-chart-msg">Loading chart…</div>', loadEcharts().catch(() => {}));
            return
        }
        if (!e.ec) {
            e.host.innerHTML = "";
            e.ec = window.echarts.init(e.host, null, { renderer: "canvas" });
            e.sig = null
        }
        const spec = chart.chartOptions, grid = chartGrid(spec);
        const sig = dataSignature(grid) + "|" + JSON.stringify(spec);
        if (!force && sig === e.sig)
            return;
        e.sig = sig;
        const data = extractSeries(grid, spec);
        e.layout = data.layout;
        try {
            e.ec.setOption(buildOption(spec, data), !0)
        } catch (err) {
            console.error("[charts] could not draw " + chart.chart_id, err)
        }
        panelId == chart.chart_id && syncPanelLayout(e.layout)
    }
    function dispose(id) {
        const e = live.get(id);
        if (!e)
            return;
        try {
            e.ec && e.ec.dispose()
        } catch (err) {}
        e.box.remove();
        live.delete(id)
    }
    // puts the charts of a sheet on the grid (and removes everyone else's)
    function showSheet(idx, force) {
        const file = fileOf(idx), list = chartsOf(file), ids = new Set(list.map(c => c.chart_id));
        for (const id of [...live.keys()])
            (live.get(id).sheetIndex != idx || !ids.has(id)) && dispose(id);
        shownSheet = gridMain() ? idx : null;
        activeId != null && !ids.has(activeId) && deselect();
        panelId != null && !ids.has(panelId) && closePanel();
        if (!list.length || !gridMain())
            return;
        ensureStyle();
        for (const c of list)
            render(c, force);
        activeId != null && showRange(activeId);
        clipFrozen()
    }
    function refreshShown(force) {
        if (store.currentSheetIndex == null)
            return;
        if (shownSheet != store.currentSheetIndex)
            return showSheet(store.currentSheetIndex, force);
        for (const c of chartsOf(fileOf(store.currentSheetIndex)))
            render(c, force);
        activeId != null && showRange(activeId)
    }
    function relayout() {
        if (!live.size)
            return;
        for (const c of chartsOf(fileOf(store.currentSheetIndex))) {
            const e = live.get(c.chart_id);
            e && place(e, c)
        }
        activeId != null && showRange(activeId);
        clipFrozen()
    }
    // frozen rows/columns stay on screen; the part of a chart scrolled under them is cut off
    function clipFrozen() {
        if (!live.size)
            return;
        const h = freeze.freezenhorizontaldata, v = freeze.freezenverticaldata, main = gridMain();
        if (!main)
            return;
        const st = main.scrollTop, sl = main.scrollLeft, z = store.zoomRatio || 1;
        const lineY = h ? st + (h[0] - h[2]) : null, lineX = v ? sl + (v[0] - v[2]) : null;
        for (const c of chartsOf(fileOf(store.currentSheetIndex))) {
            const e = live.get(c.chart_id);
            if (!e)
                continue;
            const top = c.top * z, left = c.left * z;
            const ct = lineY != null && top < lineY ? lineY - top : 0, cl = lineX != null && left < lineX ? lineX - left : 0;
            e.box.style.clipPath = ct || cl ? "inset(" + ct + "px 0 0 " + cl + "px)" : "";
            e.box.style.visibility = ct >= e.h || cl >= e.w ? "hidden" : ""
        }
    }

    // ------------------------------------------------------------ selection and range highlight

    function select(id) {
        if (activeId == id) {
            showRange(id);
            return
        }
        activeId = id;
        let z = 20;
        for (const [k, e] of live) {
            e.box.classList.toggle("ls-chart-active", k == id);
            k == id && (e.box.style.zIndex = 17)
        }
        for (const [k, e] of live)
            k != id && (e.box.style.zIndex = 16);
        showRange(id);
        panelId != null && panelId != id && openPanel(id)
    }
    function deselect() {
        if (activeId == null)
            return;
        activeId = null;
        for (const e of live.values())
            e.box.classList.remove("ls-chart-active");
        showRange(null)
    }
    function rowTop(r) {
        return r <= 0 ? 0 : store.visibledatarow[r - 1] || 0
    }
    function colLeft(c) {
        return c <= 0 ? 0 : store.visibledatacolumn[c - 1] || 0
    }
    // the chart's data on the grid: labels purple, series names red, values blue (as in Excel)
    function showRange(id) {
        const holder = document.getElementById("luckysheet-chart-rangeShow");
        if (!holder)
            return;
        holder.innerHTML = "";
        const f = id != null && findChart(id), spec = f && f.chart.chartOptions, range = spec && spec.range;
        if (!range || range.sheetIndex != store.currentSheetIndex || !store.visibledatarow || !store.visibledatarow.length)
            return;
        const e = live.get(id), layout = e && e.layout || { headerRow: !1, headerCol: !1, seriesIn: "col" };
        const [r0, r1] = range.row, [c0, c1] = range.column;
        const box = (a, b, c, d, color, fill) => {
            if (a > b || c > d)
                return;
            const div = document.createElement("div");
            div.className = "ls-chart-range";
            const top = rowTop(a), left = colLeft(c);
            div.style.cssText = "top:" + top + "px;left:" + left + "px;width:" + Math.max(0, colLeft(d + 1) - left) + "px;height:" + Math.max(0, rowTop(b + 1) - top) + "px;border:2px solid " + color + ";background:" + fill;
            holder.appendChild(div)
        };
        const hr = layout.headerRow ? 1 : 0, hc = layout.headerCol ? 1 : 0;
        const labelsAreRows = layout.seriesIn == "row";
        hr && box(r0, r0, c0 + hc, c1, labelsAreRows ? "#9667C0" : "#C65151", "rgba(198,81,81,.06)");
        hc && box(r0 + hr, r1, c0, c0, labelsAreRows ? "#C65151" : "#9667C0", "rgba(150,103,192,.06)");
        box(r0 + hr, r1, c0 + hc, c1, "#4970D1", "rgba(73,112,209,.06)")
    }

    // ------------------------------------------------------------ move / resize

    function onBoxMouseDown(ev) {
        const box = ev.currentTarget, id = box.getAttribute("data-chart");
        ev.stopPropagation();
        if (ev.button !== 0) {
            select(id);
            return
        }
        const act = ev.target.closest && ev.target.closest("[data-act]");
        if (act) {
            ev.preventDefault();
            act.getAttribute("data-act") == "delete" ? deleteChart(id) : openPanel(id);
            return
        }
        // keep the keyboard focus where it was, so Delete reaches the sheet's key handler
        ev.preventDefault();
        select(id);
        const f = findChart(id);
        if (!f || readOnly(f.file.index, !1))
            return;
        const handle = ev.target.closest && ev.target.closest(".ls-chart-h");
        drag = {
            id, mode: handle ? handle.getAttribute("data-h") : "move", x: ev.clientX, y: ev.clientY, moved: !1,
            start: { left: f.chart.left, top: f.chart.top, width: f.chart.width, height: f.chart.height },
            before: clone(f.file.chart), sheetIndex: f.file.index
        };
        document.addEventListener("mousemove", onDragMove, !0);
        document.addEventListener("mouseup", onDragEnd, !0)
    }
    function onDragMove(ev) {
        if (!drag)
            return;
        const f = findChart(drag.id), e = live.get(drag.id);
        if (!f || !e)
            return;
        const z = store.zoomRatio || 1, dx = (ev.clientX - drag.x) / z, dy = (ev.clientY - drag.y) / z;
        if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 3)
            return;
        drag.moved = !0;
        ev.preventDefault();
        ev.stopPropagation();
        const s = drag.start, c = f.chart, m = drag.mode, minW = MIN_W / z, minH = MIN_H / z;
        if (m == "move") {
            c.left = Math.max(0, Math.round(s.left + dx));
            c.top = Math.max(0, Math.round(s.top + dy));
            e.box.classList.add("ls-chart-moving")
        } else {
            let { left, top, width, height } = s;
            m.includes("e") && (width = Math.max(minW, s.width + dx));
            m.includes("s") && (height = Math.max(minH, s.height + dy));
            m.includes("w") && (width = Math.max(minW, s.width - dx), left = Math.max(0, s.left + s.width - width));
            m.includes("n") && (height = Math.max(minH, s.height - dy), top = Math.max(0, s.top + s.height - height));
            Object.assign(c, { left: Math.round(left), top: Math.round(top), width: Math.round(width), height: Math.round(height) })
        }
        place(e, c);
        clipFrozen()
    }
    function onDragEnd() {
        document.removeEventListener("mousemove", onDragMove, !0);
        document.removeEventListener("mouseup", onDragEnd, !0);
        const d = drag;
        drag = null;
        if (!d)
            return;
        const e = live.get(d.id);
        e && e.box.classList.remove("ls-chart-moving");
        d.moved && commit(d.sheetIndex, d.before)
    }

    // Delete / Backspace remove the selected chart, Escape deselects it. Runs before the sheet's
    // own key handler so the selected cells are not cleared instead.
    function onKeyDown(ev) {
        if (activeId == null)
            return;
        const t = ev.target, panel = document.getElementById("luckysheet-chart-panel");
        if (panel && panel.contains(t) || t && (t.tagName == "INPUT" || t.tagName == "TEXTAREA" || t.tagName == "SELECT"))
            return;
        if (ev.key == "Delete" || ev.key == "Backspace") {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            deleteChart(activeId)
        } else if (ev.key == "Escape") {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            deselect()
        }
    }

    // ------------------------------------------------------------ changes, undo, sync

    // records one undo step (when something changed) and tells the server
    function commit(sheetIndex, before) {
        const file = fileOf(sheetIndex);
        if (!file)
            return;
        const after = clone(chartsOf(file));
        if (JSON.stringify(before) === JSON.stringify(after))
            return;
        store.clearjfundo && (store.jfundo.length = 0, store.jfredo.push({ type: "chartChange", sheetIndex, before, after }));
        server.saveParam("all", sheetIndex, after, { k: "chart" })
    }
    function applyHistory(entry, which) {
        const file = fileOf(entry.sheetIndex);
        if (!file)
            return;
        file.chart = clone(which == "undo" ? entry.before : entry.after) || [];
        server.saveParam("all", entry.sheetIndex, file.chart, { k: "chart" });
        if (entry.sheetIndex == store.currentSheetIndex) {
            activeId != null && !file.chart.some(c => c.chart_id == activeId) && deselect();
            showSheet(entry.sheetIndex, !0);
            panelId != null && fillPanel()
        }
    }
    function addChart(sheetIndex, spec, box) {
        const file = fileOf(sheetIndex);
        if (!file)
            return null;
        const before = clone(chartsOf(file));
        const chart = Object.assign({ chart_id: newId(), sheetIndex: file.index, left: 40, top: 40, width: 480, height: 288 }, box || {}, { chartOptions: defaultSpec(spec) });
        file.chart.push(chart);
        commit(file.index, before);
        file.index == store.currentSheetIndex && (showSheet(file.index), select(chart.chart_id));
        return chart
    }
    function updateChart(id, patch, noUndo) {
        const f = findChart(id);
        if (!f)
            return null;
        const before = clone(f.file.chart), c = f.chart;
        for (const k of ["left", "top", "width", "height"])
            patch[k] != null && Number.isFinite(+patch[k]) && (c[k] = Math.max(k == "width" ? MIN_W : k == "height" ? MIN_H : 0, Math.round(+patch[k])));
        const spec = c.chartOptions;
        for (const k in patch)
            k in spec && k != "version" && (spec[k] = patch[k]);
        noUndo || commit(f.file.index, before);
        if (f.file.index == store.currentSheetIndex) {
            const e = live.get(id);
            e ? (place(e, c), render(c, !0)) : showSheet(f.file.index);
            activeId == id && showRange(id)
        }
        return c
    }
    function deleteChart(id) {
        const f = findChart(id);
        if (!f || readOnly(f.file.index))
            return !1;
        const before = clone(f.file.chart);
        f.file.chart = f.file.chart.filter(c => c.chart_id != id);
        activeId == id && deselect();
        panelId == id && closePanel();
        dispose(id);
        commit(f.file.index, before);
        return !0
    }
    // rows/columns inserted or deleted: ranges on that sheet move; the old and new ranges go on
    // the history entry of the change so undo/redo can put them back exactly
    function onRowCol(op) {
        const before = [], after = [];
        for (const f of store.luckysheetfile || [])
            for (const c of chartsOf(f)) {
                const r = c.chartOptions.range;
                if (!r || r.sheetIndex != op.sheetIndex)
                    continue;
                const n = shiftRange(r, op);
                if (JSON.stringify(n) === JSON.stringify(r))
                    continue;
                before.push({ sheetIndex: f.index, chart_id: c.chart_id, range: clone(r) });
                after.push({ sheetIndex: f.index, chart_id: c.chart_id, range: clone(n) });
                c.chartOptions.range = n
            }
        if (!before.length)
            return;
        const top = store.jfredo[store.jfredo.length - 1];
        top && (top.type == "addRC" || top.type == "delRC") && top.sheetIndex == op.sheetIndex && !top.chartRanges && (top.chartRanges = { before, after });
        refreshShown(!0)
    }
    function restoreRanges(list) {
        if (!Array.isArray(list))
            return;
        for (const x of list) {
            const f = findChart(x.chart_id);
            f && (f.chart.chartOptions.range = clone(x.range))
        }
        refreshShown(!0)
    }

    // ------------------------------------------------------------ create from the selection

    function createFromSelection() {
        const idx = store.currentSheetIndex, file = fileOf(idx);
        if (!file || readOnly(idx))
            return null;
        const sel = (store.luckysheet_select_save || [])[(store.luckysheet_select_save || []).length - 1];
        if (!sel || !sel.row || !sel.column) {
            tooltip.info("", "Select the data for the chart first");
            return null
        }
        let range = sel.row[0] == sel.row[1] && sel.column[0] == sel.column[1] ? currentRegion(file, sel.row[0], sel.column[0]) : trimRange(file, { row: sel.row.slice(), column: sel.column.slice() });
        range || (range = { sheetIndex: idx, row: sel.row.slice(), column: sel.column.slice() });
        // next to the data when it fits on screen, otherwise in the middle of the screen
        const z = store.zoomRatio || 1, main = gridMain(), w = 480, h = 288;
        const viewL = main ? main.scrollLeft / z : 0, viewT = main ? main.scrollTop / z : 0;
        const viewW = main ? main.clientWidth / z : 900, viewH = main ? main.clientHeight / z : 500;
        let left = colLeft(range.column[1] + 1) / z + 24, top = rowTop(range.row[0]) / z;
        (left + w > viewL + viewW || left < viewL) && (left = viewL + Math.max(10, (viewW - w) / 2));
        (top + h > viewT + viewH || top < viewT) && (top = viewT + Math.max(10, (viewH - h) / 2));
        const chart = addChart(idx, { range }, { left: Math.round(left), top: Math.round(top), width: w, height: h });
        chart && openPanel(chart.chart_id);
        return chart
    }

    // ------------------------------------------------------------ settings panel

    const TYPE_ICON = {
        column: "M3 13V8h2v5zm4 0V4h2v9zm4 0V6h2v7z", bar: "M2 3h7v2H2zm0 4h11v2H2zm0 4h5v2H2z",
        line: "M2 12l4-5 3 3 5-7", area: "M2 13V9l4-4 3 3 5-5v10z", pie: "M8 2a6 6 0 1 0 6 6H8z",
        scatter: "M4 11h1v1H4zm3-4h1v1H7zm3 2h1v1h-1zm2-5h1v1h-1z", radar: "M8 2l6 4.5-2.3 7H4.3L2 6.5z",
    };
    function typeIcon(id) {
        const fam = id.startsWith("column") ? "column" : id.startsWith("bar") ? "bar" : id.startsWith("line") ? "line" : id.startsWith("area") ? "area" : chartTypeInfo(id).family == "pie" ? "pie" : chartTypeInfo(id).family;
        const p = TYPE_ICON[fam] || TYPE_ICON.column, stroke = fam == "line" || fam == "radar";
        return '<svg viewBox="0 0 16 16" width="22" height="18"><path d="' + p + '" fill="' + (stroke ? "none" : "currentColor") + '" stroke="' + (stroke ? "currentColor" : "none") + '" stroke-width="1.5"/></svg>'
    }
    function panelEl() {
        let p = document.getElementById("luckysheet-chart-panel");
        if (p)
            return p;
        ensureStyle();
        const host = document.getElementById(store.container) || document.body;
        p = document.createElement("div");
        p.id = "luckysheet-chart-panel";
        p.className = "chartSetting luckysheet-mousedown-cancel";
        const opt = (v, t) => '<option value="' + v + '">' + t + "</option>";
        p.innerHTML = '<div class="lcp-head"><span>Chart</span><button type="button" class="lcp-close" title="Close">×</button></div><div class="lcp-body">' +
            '<div class="lcp-sec">Type</div><div class="lcp-types">' + CHART_TYPES.map(t => '<div class="lcp-type" data-type="' + t.id + '" title="' + t.label + '">' + typeIcon(t.id) + "<div>" + t.label + "</div></div>").join("") + "</div>" +
            '<div class="lcp-sec">Data</div>' +
            '<div class="lcp-row"><input type="text" data-k="range" placeholder="Sheet1!A1:D10"><button type="button" class="lcp-btn" data-act="use-selection" title="Use the selected cells">Selection</button></div><div class="lcp-err" data-err="range"></div>' +
            '<div class="lcp-row"><label>Series in</label><select data-k="seriesIn">' + opt("col", "Columns") + opt("row", "Rows") + "</select></div>" +
            '<label class="lcp-check"><input type="checkbox" data-k="headerRow"> First row is series names</label>' +
            '<label class="lcp-check"><input type="checkbox" data-k="headerCol"> First column is labels</label>' +
            '<div class="lcp-sec">Labels</div>' +
            '<div class="lcp-row"><label>Title</label><input type="text" data-k="title"></div>' +
            '<div class="lcp-row"><label>X axis title</label><input type="text" data-k="xTitle"></div>' +
            '<div class="lcp-row"><label>Y axis title</label><input type="text" data-k="yTitle"></div>' +
            '<div class="lcp-row"><label>Legend</label><select data-k="legend">' + opt("bottom", "Bottom") + opt("top", "Top") + opt("right", "Right") + opt("left", "Left") + opt("none", "None") + "</select></div>" +
            '<label class="lcp-check"><input type="checkbox" data-k="dataLabels"> Show data labels</label>' +
            '<div class="lcp-sec">Style</div>' +
            '<div class="lcp-row"><label>Colors</label><select data-k="palette">' + Object.keys(PALETTES).map(k => opt(k, k[0].toUpperCase() + k.slice(1))).join("") + '</select><span class="lcp-pal"></span></div>' +
            '<div class="lcp-row"><label>Y axis min</label><input type="text" data-k="yMin" placeholder="auto"></div>' +
            '<div class="lcp-row"><label>Y axis max</label><input type="text" data-k="yMax" placeholder="auto"></div>' +
            '<button type="button" class="lcp-btn lcp-danger" data-act="delete">Delete chart</button></div>';
        host.appendChild(p);
        // keep sheet shortcuts (Delete, arrows, typing) away from the panel's inputs
        for (const t of ["mousedown", "keydown", "keyup", "keypress", "dblclick", "click", "contextmenu"])
            p.addEventListener(t, ev => ev.stopPropagation());
        p.querySelector(".lcp-close").addEventListener("click", closePanel);
        p.addEventListener("click", ev => {
            const t = ev.target.closest(".lcp-type"), a = ev.target.closest("[data-act]");
            t && panelId != null && setFromPanel({ type: t.getAttribute("data-type") });
            if (a && panelId != null) {
                const act = a.getAttribute("data-act");
                if (act == "delete")
                    deleteChart(panelId);
                else if (act == "use-selection") {
                    const sel = (store.luckysheet_select_save || [])[store.luckysheet_select_save.length - 1];
                    if (sel) {
                        const file = fileOf(store.currentSheetIndex);
                        const r = sel.row[0] == sel.row[1] && sel.column[0] == sel.column[1] ? currentRegion(file, sel.row[0], sel.column[0]) : trimRange(file, { row: sel.row.slice(), column: sel.column.slice() });
                        r && setFromPanel({ range: r, headerRow: null, headerCol: null, seriesIn: null })
                    }
                }
            }
        });
        p.addEventListener("change", ev => {
            const k = ev.target.getAttribute("data-k");
            if (!k || panelId == null)
                return;
            const t = ev.target;
            if (k == "range") {
                const f = findChart(panelId), res = rangeFromText(t.value, f ? f.file.index : store.currentSheetIndex);
                t.classList.toggle("lcp-bad", !!res.error);
                p.querySelector('[data-err="range"]').textContent = res.error || "";
                res.range && setFromPanel({ range: res.range, headerRow: null, headerCol: null, seriesIn: null });
                return
            }
            if (k == "yMin" || k == "yMax") {
                const v = t.value.trim(), n = v === "" ? null : Number(v);
                t.classList.toggle("lcp-bad", n != null && !Number.isFinite(n));
                (n == null || Number.isFinite(n)) && setFromPanel({ [k]: n });
                return
            }
            setFromPanel({ [k]: t.type == "checkbox" ? t.checked : t.value })
        });
        // Enter commits a text box
        p.addEventListener("keydown", ev => {
            ev.key == "Enter" && ev.target.matches("input[type=text]") && ev.target.blur()
        });
        return p
    }
    function setFromPanel(patch) {
        const f = panelId != null && findChart(panelId);
        if (!f || readOnly(f.file.index))
            return fillPanel();
        updateChart(panelId, patch);
        fillPanel()
    }
    function syncPanelLayout(layout) {
        const p = document.getElementById("luckysheet-chart-panel");
        if (!p || !layout)
            return;
        p.querySelector('[data-k="seriesIn"]').value = layout.seriesIn;
        p.querySelector('[data-k="headerRow"]').checked = !!layout.headerRow;
        p.querySelector('[data-k="headerCol"]').checked = !!layout.headerCol
    }
    function fillPanel() {
        const p = document.getElementById("luckysheet-chart-panel"), f = panelId != null && findChart(panelId);
        if (!p || !f)
            return;
        const s = f.chart.chartOptions;
        p.querySelectorAll(".lcp-type").forEach(el => el.classList.toggle("on", el.getAttribute("data-type") == s.type));
        const set = (k, v) => {
            const el = p.querySelector('[data-k="' + k + '"]');
            el && (el.type == "checkbox" ? el.checked = !!v : el.value = v == null ? "" : v, el.classList.remove("lcp-bad"))
        };
        set("range", rangeText(s.range, f.file.index));
        p.querySelector('[data-err="range"]').textContent = s.range && !fileOf(s.range.sheetIndex) ? "The data sheet was deleted" : s.range ? "" : "Choose the data range";
        for (const k of ["title", "xTitle", "yTitle", "legend", "dataLabels", "palette", "yMin", "yMax"])
            set(k, s[k]);
        const e = live.get(panelId);
        syncPanelLayout(e && e.layout || { seriesIn: s.seriesIn || "col", headerRow: s.headerRow, headerCol: s.headerCol });
        p.querySelector(".lcp-pal").innerHTML = (PALETTES[s.palette] || PALETTES.default).slice(0, 6).map(c => '<i style="background:' + c + '"></i>').join("");
        const ro = readOnly(f.file.index, !1);
        p.querySelectorAll("input,select,button.lcp-btn").forEach(el => el.disabled = ro)
    }
    function openPanel(id) {
        const f = findChart(id);
        if (!f)
            return;
        f.file.index != store.currentSheetIndex && sheetManage.changeSheetExec(f.file.index);
        const p = panelEl(), wasOpen = p.style.display == "block";
        panelId = id;
        select(id);
        fillPanel();
        p.style.display = "block";
        wasOpen || $t()
    }
    function closePanel() {
        const p = document.getElementById("luckysheet-chart-panel");
        panelId = null;
        if (p && p.style.display == "block") {
            p.style.display = "none";
            $t()
        }
    }

    // ------------------------------------------------------------ public API

    function resolveSheet(order) {
        if (order == null)
            return fileOf(store.currentSheetIndex);
        return typeof order == "number" ? store.luckysheetfile.find(f => f.order == order) || null : store.luckysheetfile.find(f => f.name == order || f.index == order) || null
    }
    // luckysheet.insertChart({ range: "A1:D10" | "Sheet1!A1:D10", type, title, legend, ..., left, top, width, height, order })
    function apiInsertChart(opts = {}) {
        const file = resolveSheet(opts.order != null ? opts.order : opts.sheet);
        if (!file)
            throw new Error("insertChart: no such sheet");
        let range = null;
        if (opts.range != null) {
            const res = typeof opts.range == "string" ? rangeFromText(opts.range, file.index) : { range: { sheetIndex: opts.range.sheetIndex != null ? opts.range.sheetIndex : file.index, row: opts.range.row, column: opts.range.column } };
            if (res.error)
                throw new Error("insertChart: " + res.error);
            range = res.range
        }
        const spec = {};
        for (const k of Object.keys(defaultSpec()))
            k in opts && k != "range" && k != "version" && (spec[k] = opts[k]);
        spec.range = range;
        if (spec.type && !CHART_TYPES.some(t => t.id == spec.type))
            throw new Error("insertChart: unknown type " + spec.type);
        const box = {};
        for (const k of ["left", "top", "width", "height"])
            opts[k] != null && (box[k] = +opts[k]);
        const c = addChart(file.index, spec, box);
        return c ? c.chart_id : null
    }
    function apiUpdateChart(id, patch = {}) {
        patch = Object.assign({}, patch);
        if (typeof patch.range == "string") {
            const f = findChart(id), res = rangeFromText(patch.range, f ? f.file.index : store.currentSheetIndex);
            if (res.error)
                throw new Error("updateChart: " + res.error);
            patch.range = res.range
        }
        if (patch.type && !CHART_TYPES.some(t => t.id == patch.type))
            throw new Error("updateChart: unknown type " + patch.type);
        const c = updateChart(id, patch);
        panelId == id && fillPanel();
        return !!c
    }
    function apiGetCharts(order) {
        const files = order == null ? store.luckysheetfile : [resolveSheet(order)].filter(Boolean);
        const out = [];
        for (const f of files)
            for (const c of chartsOf(f))
                out.push(Object.assign(clone(c), { rangeText: rangeText(c.chartOptions.range, f.index) }));
        return out
    }
    // the chart as a PNG data URL (null when it is not on screen)
    function apiChartImage(id) {
        const e = live.get(id);
        return e && e.ec ? e.ec.getDataURL({ type: "png", pixelRatio: 2, backgroundColor: "#fff" }) : null
    }
    const chartApi = {
        insertChart: apiInsertChart, updateChart: apiUpdateChart, deleteChart: deleteChart, getCharts: apiGetCharts, getChartImage: apiChartImage,
        selectChart: select, openChartSettings: openPanel, closeChartSettings: closePanel, chartTypes: () => CHART_TYPES.map(t => t.id),
        // test helpers
        _live: live, get _active() { return activeId }, get _panel() { return panelId }
    };

    // ------------------------------------------------------------ old entry points

    // plugins: ["chart"] / [{ name: "chart", config }] used to load Vue and the chart plugin;
    // charts no longer need it, but the option can still give config.echartsUrl
    function Mf(e, n) {
        Io();
        refreshShown(!0)
    }
    // toolbar / right-click "chart"
    function Sc() {
        Io();
        return createFromSelection()
    }
    // a cell was clicked
    function $c() {
        deselect()
    }
    // sheet e became the current one
    function Ic(e) {
        Io();
        showSheet(e)
    }
    var Io = lazyInit(() => {
        Ze();
        Mt();
        Et();
        Hl();
        rr();
        _l();
        Jt();
        el();
        gl();
        typeof document != "undefined" && document.addEventListener("keydown", onKeyDown, !0);
        Object.assign(chartHooks, {
            redraw() {
                if (!live.size && !(fileOf(store.currentSheetIndex) || {}).chart?.length && shownSheet == store.currentSheetIndex)
                    return;
                clearTimeout(redrawTimer);
                redrawTimer = setTimeout(() => refreshShown(!1), 80)
            },
            relayout,
            scroll: clipFrozen,
            showSheet: (idx, force) => showSheet(idx, force),
            rowCol: onRowCol,
            restoreRanges,
            applyHistory,
            hasSelection: () => activeId != null,
            deleteSelected: () => activeId != null && deleteChart(activeId),
            deselect,
            destroy() {
                for (const id of [...live.keys()])
                    dispose(id);
                shownSheet = null, activeId = null, panelId = null;
                const p = document.getElementById("luckysheet-chart-panel");
                p && p.remove()
            }
        })
    });

export { $c, Ic, Io, Mf, Sc, chartApi };
