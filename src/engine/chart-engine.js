// Chart engine (custom): everything about a chart that does not need the page.
//   - chart types and their defaults
//   - range text <-> range object ("Sheet 1!A1:D10")
//   - reading a range into typed cells, header / series-direction detection
//   - splitting the cells into categories and series
//   - building the ECharts option (works with ECharts 4 and 5)
//   - moving a chart's range when rows/columns are inserted or deleted
//   - converting charts saved by the old Vue "chartmix" plugin
// The page side (boxes, dragging, settings panel, undo) lives in modules/075-Io.js.
import { pivotCellText, pivotCellNumber } from "./pivot-engine.js";

export const CHART_TYPES = [
    { id: "column", label: "Column", family: "axis" },
    { id: "column-stacked", label: "Stacked column", family: "axis" },
    { id: "column-percent", label: "100% column", family: "axis" },
    { id: "bar", label: "Bar", family: "axis" },
    { id: "bar-stacked", label: "Stacked bar", family: "axis" },
    { id: "bar-percent", label: "100% bar", family: "axis" },
    { id: "line", label: "Line", family: "axis" },
    { id: "line-smooth", label: "Smooth line", family: "axis" },
    { id: "line-stacked", label: "Stacked line", family: "axis" },
    { id: "area", label: "Area", family: "axis" },
    { id: "area-stacked", label: "Stacked area", family: "axis" },
    { id: "area-percent", label: "100% area", family: "axis" },
    { id: "pie", label: "Pie", family: "pie" },
    { id: "doughnut", label: "Doughnut", family: "pie" },
    { id: "rose", label: "Rose", family: "pie" },
    { id: "scatter", label: "Scatter", family: "scatter" },
    { id: "radar", label: "Radar", family: "radar" },
];
const TYPE_BY_ID = Object.fromEntries(CHART_TYPES.map(t => [t.id, t]));
export const chartTypeInfo = id => TYPE_BY_ID[id] || TYPE_BY_ID.column;

export const PALETTES = {
    default: ["#4472C4", "#ED7D31", "#A5A5A5", "#FFC000", "#5B9BD5", "#70AD47", "#264478", "#9E480E", "#636363", "#997300"],
    vivid: ["#5470C6", "#91CC75", "#FAC858", "#EE6666", "#73C0DE", "#3BA272", "#FC8452", "#9A60B4", "#EA7CCC", "#2F4554"],
    pastel: ["#8DB3E2", "#F4B183", "#C9C9C9", "#FFD966", "#9DC3E6", "#A9D18E", "#B4A7D6", "#F8CBAD", "#D9D9D9", "#BDD7EE"],
    mono: ["#1F4E79", "#2E75B6", "#5B9BD5", "#9DC3E6", "#BDD7EE", "#DEEBF7", "#174A7C", "#3D85C6", "#6FA8DC", "#A4C2F4"],
};

// settings of a new chart; null means "decide from the data"
export function defaultSpec(over) {
    return Object.assign({
        version: 2,
        type: "column",
        range: null,          // { sheetIndex, row: [r0, r1], column: [c0, c1] }
        headerRow: null,      // first row holds series names
        headerCol: null,      // first column holds category labels
        seriesIn: null,       // "col" | "row"
        title: "",
        legend: "bottom",     // top | bottom | left | right | none
        xTitle: "",
        yTitle: "",
        yMin: null,
        yMax: null,
        dataLabels: false,
        palette: "default",
    }, over || {});
}

// ---------------------------------------------------------------- ranges

export function columnLetters(c) {
    let s = "";
    for (c = c + 1; c > 0; c = Math.floor((c - 1) / 26)) s = String.fromCharCode(65 + (c - 1) % 26) + s;
    return s;
}
export function columnNumber(letters) {
    let n = 0;
    for (const ch of letters.toUpperCase()) n = n * 26 + ch.charCodeAt(0) - 64;
    return n - 1;
}
const quoteSheet = name => /^[A-Za-z_À-￿][\w.À-￿]*$/.test(name) && !/^[A-Za-z]{1,3}\d+$/.test(name) ? name : "'" + name.replace(/'/g, "''") + "'";

// "A1:D10" (sheetName given -> "Sheet!A1:D10")
export function formatRange(range, sheetName) {
    if (!range) return "";
    const [r0, r1] = range.row, [c0, c1] = range.column;
    const a = columnLetters(c0) + (r0 + 1), b = columnLetters(c1) + (r1 + 1);
    return (sheetName != null ? quoteSheet(sheetName) + "!" : "") + (a === b ? a : a + ":" + b);
}

// "Sheet 1!A1:D10", "'My sheet'!B:C", "A1" -> { sheet: name|null, row, column }; rows of a
// whole-column reference are left open (row: null) for the caller to fill in
export function parseRange(text) {
    if (text == null) return null;
    text = String(text).trim().replace(/\$/g, "");
    if (!text) return null;
    let sheet = null, ref = text;
    const bang = text.lastIndexOf("!");
    if (bang >= 0) {
        sheet = text.slice(0, bang).trim();
        ref = text.slice(bang + 1).trim();
        if (sheet.startsWith("'") && sheet.endsWith("'") && sheet.length >= 2) sheet = sheet.slice(1, -1).replace(/''/g, "'");
        if (!sheet) return null;
    }
    const parts = ref.split(":");
    if (parts.length > 2) return null;
    const cells = parts.map(p => /^([A-Za-z]{1,3})?(\d+)?$/.exec(p.trim()));
    if (cells.some(m => !m || (!m[1] && !m[2]))) return null;
    const a = cells[0], b = cells[1] || cells[0];
    // A:C (whole columns) or 2:5 (whole rows) or A1:C9
    if (!!a[1] !== !!b[1] || !!a[2] !== !!b[2]) return null;
    const col = m => m[1] ? columnNumber(m[1]) : null, row = m => m[2] ? parseInt(m[2], 10) - 1 : null;
    const ra = row(a), rb = row(b), ca = col(a), cb = col(b);
    if ((ra != null && ra < 0) || (rb != null && rb < 0)) return null;
    return {
        sheet,
        row: ra == null ? null : [Math.min(ra, rb), Math.max(ra, rb)],
        column: ca == null ? null : [Math.min(ca, cb), Math.max(ca, cb)],
    };
}

// range after rows/columns are inserted or deleted on its sheet; null when every row
// (or column) of it was deleted
export function shiftRange(range, op) {
    if (!range || op.sheetIndex != range.sheetIndex) return range;
    const isRow = op.type === "insertRow" || op.type === "deleteRow";
    const key = isRow ? "row" : "column";
    let [a, b] = range[key];
    const at = op.index, n = op.count;
    if (op.type === "insertRow" || op.type === "insertCol") {
        if (at <= a) { a += n; b += n; } else if (at <= b) b += n;
    } else {
        const end = at + n - 1;
        if (end < a) { a -= n; b -= n; }
        else if (at > b) { /* after the range */ }
        else {
            const keepBefore = Math.max(0, at - a);           // rows of the range above the cut
            const keepAfter = Math.max(0, b - end);           // rows of the range below the cut
            if (keepBefore + keepAfter === 0) return null;
            a = Math.min(a, at);
            b = a + keepBefore + keepAfter - 1;
        }
    }
    return Object.assign({}, range, { [key]: [a, b] });
}

// ---------------------------------------------------------------- reading data

// a range of the sheet as typed cells: { t: "n" | "s" | "e", v: number|null, s: text }.
// Hidden rows/columns are skipped, as in Excel's default "show data in hidden rows: off".
export function readRange(getCell, range, hiddenRows, hiddenCols) {
    const out = [];
    if (!range || !range.row || !range.column) return out;
    const [r0, r1] = range.row, [c0, c1] = range.column;
    const cols = [];
    for (let c = c0; c <= c1; c++) if (!(hiddenCols && hiddenCols[c] != null)) cols.push(c);
    for (let r = r0; r <= r1; r++) {
        if (hiddenRows && hiddenRows[r] != null) continue;
        const row = new Array(cols.length);
        for (let i = 0; i < cols.length; i++) row[i] = typedCell(getCell(r, cols[i]));
        out.push(row);
    }
    return out;
}

const EMPTY = Object.freeze({ t: "e", v: null, s: "" });
export function typedCell(cell) {
    if (cell == null) return EMPTY;
    const s = pivotCellText(cell);
    // a date is a label, not a value. A date from a formula has type "n" and only its format tells
    // (quoted text and [colors] left out; "[h]:mm" is a duration, which is a value)
    const ct = typeof cell === "object" && cell.ct;
    const isDate = ct && (ct.t === "d" || ct.t === "n" && /y|d|mmm/i.test(String(ct.fa || "").replace(/"[^"]*"|\[[^\]]*\]|\\./g, "")));
    const v = isDate ? null : pivotCellNumber(cell);
    if (v != null) return { t: "n", v, s };
    if (s === "") return EMPTY;
    return { t: "s", v: null, s };
}

// which of: first row = series names, first column = category labels, series by columns
export function detectLayout(grid) {
    const R = grid.length, C = R ? grid[0].length : 0;
    if (!R || !C) return { headerRow: false, headerCol: false, seriesIn: "col" };
    const noNumbers = cells => cells.every(x => x.t !== "n");
    const anyText = cells => cells.some(x => x.t === "s");
    const anyNumber = cells => cells.some(x => x.t === "n");
    const row0 = grid[0], col0 = grid.map(r => r[0]);
    // first row is a header when it holds labels and the rows below hold values
    let headerRow = R > 1 && noNumbers(row0.slice(1).concat(C === 1 ? [row0[0]] : [])) && anyText(row0) && anyNumber(grid.slice(1).flat());
    // first column is a label column when it holds no numbers but other columns do
    let headerCol = C > 1 && noNumbers(col0.slice(headerRow ? 1 : 0)) && anyText(col0.slice(headerRow ? 1 : 0)) && anyNumber(grid.map(r => r.slice(1)).flat());
    // a blank top-left corner over a label row and label column means both
    if (!headerRow && headerCol && R > 1 && row0[0].t === "e" && noNumbers(row0.slice(1)) && anyText(row0.slice(1))) headerRow = true;
    const dataRows = R - (headerRow ? 1 : 0), dataCols = C - (headerCol ? 1 : 0);
    return { headerRow, headerCol, seriesIn: dataRows >= dataCols ? "col" : "row" };
}

// { categories: [text], series: [{ name, values: [number|null], texts: [text] }], layout }
export function extractSeries(grid, spec) {
    const auto = detectLayout(grid);
    const layout = {
        headerRow: spec && spec.headerRow != null ? !!spec.headerRow : auto.headerRow,
        headerCol: spec && spec.headerCol != null ? !!spec.headerCol : auto.headerCol,
        seriesIn: spec && (spec.seriesIn === "row" || spec.seriesIn === "col") ? spec.seriesIn : auto.seriesIn,
    };
    const R = grid.length, C = R ? grid[0].length : 0;
    const r0 = layout.headerRow ? 1 : 0, c0 = layout.headerCol ? 1 : 0;
    const categories = [], series = [];
    if (layout.seriesIn === "col") {
        for (let r = r0; r < R; r++) categories.push(c0 ? grid[r][0].s : String(r - r0 + 1));
        for (let c = c0; c < C; c++) {
            const s = { name: r0 ? grid[0][c].s || "Series " + (c - c0 + 1) : "Series " + (c - c0 + 1), values: [], texts: [] };
            for (let r = r0; r < R; r++) { s.values.push(grid[r][c].v); s.texts.push(grid[r][c].s); }
            series.push(s);
        }
    } else {
        for (let c = c0; c < C; c++) categories.push(r0 ? grid[0][c].s : String(c - c0 + 1));
        for (let r = r0; r < R; r++) {
            const s = { name: c0 ? grid[r][0].s || "Series " + (r - r0 + 1) : "Series " + (r - r0 + 1), values: [], texts: [] };
            for (let c = c0; c < C; c++) { s.values.push(grid[r][c].v); s.texts.push(grid[r][c].s); }
            series.push(s);
        }
    }
    return { categories, series, layout };
}

// cheap fingerprint of what a chart shows; the chart is redrawn only when it changes
export function dataSignature(grid) {
    let h = 2166136261 >>> 0;
    const mix = str => { for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619) >>> 0; };
    mix(grid.length + "x" + (grid[0] ? grid[0].length : 0));
    for (const row of grid) for (const x of row) mix(x.t === "e" ? "\u0001" : x.s + "\u0002" + (x.v == null ? "" : x.v));
    return h;
}

// ---------------------------------------------------------------- ECharts option

const fmtNumber = v => {
    if (v == null || !Number.isFinite(v)) return "";
    const a = Math.abs(v);
    if (a !== 0 && (a >= 1e15 || a < 1e-6)) return v.toExponential(3);
    return v.toLocaleString(undefined, { maximumFractionDigits: a >= 100 ? 2 : 6 });
};
const shortNumber = v => {
    const a = Math.abs(v);
    if (a >= 1e12) return +(v / 1e12).toFixed(2) + "T";
    if (a >= 1e9) return +(v / 1e9).toFixed(2) + "B";
    if (a >= 1e6) return +(v / 1e6).toFixed(2) + "M";
    if (a >= 1e4) return +(v / 1e3).toFixed(1) + "K";
    return fmtNumber(v);
};
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function legendOption(pos, show) {
    if (!show || pos === "none") return { show: false };
    const base = { show: true, type: "scroll", textStyle: { fontSize: 11 }, itemWidth: 14, itemHeight: 10 };
    if (pos === "top") return Object.assign(base, { top: 28, left: "center", orient: "horizontal" });
    if (pos === "left") return Object.assign(base, { left: 4, top: "middle", orient: "vertical" });
    if (pos === "right") return Object.assign(base, { right: 4, top: "middle", orient: "vertical" });
    return Object.assign(base, { bottom: 4, left: "center", orient: "horizontal" });
}

function gridOption(spec, hasTitle, legendShown, horizontal) {
    const g = { containLabel: true, left: 12, right: 18, top: hasTitle ? 36 : 14, bottom: 10 };
    const pos = legendShown ? spec.legend : "none";
    if (pos === "top") g.top += 26;
    if (pos === "bottom") g.bottom += 26;
    if (pos === "left") g.left += 90;
    if (pos === "right") g.right += 90;
    // room for the axis titles
    if (spec.xTitle) horizontal ? (g.left += 18) : (g.bottom += 20);
    if (spec.yTitle) horizontal ? (g.bottom += 20) : (g.left += 18);
    return g;
}

// option for echarts.setOption(option, true). `data` is extractSeries(...)
export function buildOption(spec, data) {
    spec = defaultSpec(spec);
    const info = chartTypeInfo(spec.type), type = info.id;
    const colors = PALETTES[spec.palette] || PALETTES.default;
    const series = (data && data.series || []).filter(s => s.values.some(v => v != null));
    const categories = data && data.categories || [];
    const points = series.reduce((n, s) => n + s.values.length, 0);
    const big = points > 4000;
    const hasTitle = !!(spec.title && String(spec.title).trim());
    const option = {
        color: colors,
        animation: !big,
        backgroundColor: "#ffffff",
        textStyle: { fontFamily: "Segoe UI, Roboto, Helvetica, Arial, sans-serif" },
        title: { show: hasTitle, text: hasTitle ? String(spec.title) : "", left: "center", top: 6, textStyle: { fontSize: 14, fontWeight: "bold", color: "#333" } },
    };
    if (!series.length) {
        option.title = { show: true, text: hasTitle ? String(spec.title) : "", subtext: spec.range ? "No numbers in the data range" : "No data range", left: "center", top: "middle", textStyle: { fontSize: 14, color: "#333" }, subtextStyle: { fontSize: 12, color: "#888" } };
        option.series = [];
        return option;
    }
    const legendShown = spec.legend !== "none" && (info.family === "pie" ? categories.length > 0 : series.length > 1 || info.family !== "axis");
    option.legend = legendOption(spec.legend, legendShown);

    if (info.family === "pie") {
        // one ring per chart: the first series; a single category over several series is
        // read the other way round (one slice per series)
        let items;
        if (categories.length === 1 && series.length > 1) items = series.map(s => ({ name: s.name, value: s.values[0], text: s.texts[0] }));
        else items = categories.map((name, i) => ({ name, value: series[0].values[i], text: series[0].texts[i] }));
        items = items.filter(x => x.value != null && x.value > 0);
        const center = ["50%", "54%"], pos = legendShown ? spec.legend : "none";
        if (pos === "left") center[0] = "58%"; if (pos === "right") center[0] = "42%";
        if (pos === "top") center[1] = hasTitle ? "60%" : "56%"; if (pos === "bottom") center[1] = hasTitle ? "50%" : "46%";
        option.legend.data = items.map(x => x.name);
        option.tooltip = { trigger: "item", confine: true, formatter: p => esc(p.name) + "<br/>" + esc(p.data.text || fmtNumber(p.value)) + " (" + p.percent + "%)" };
        option.series = [{
            name: series[0].name,
            type: "pie",
            radius: type === "doughnut" ? ["40%", "68%"] : type === "rose" ? ["12%", "70%"] : "68%",
            roseType: type === "rose" ? "radius" : undefined,
            center,
            data: items,
            avoidLabelOverlap: true,
            label: { show: spec.dataLabels || items.length <= 12, formatter: spec.dataLabels ? "{b}: {d}%" : "{b}", fontSize: 11 },
            labelLine: { show: spec.dataLabels || items.length <= 12 },
            itemStyle: { borderColor: "#fff", borderWidth: 1 },
        }];
        return option;
    }

    if (info.family === "radar") {
        const max = categories.map((_, i) => Math.max(0, ...series.map(s => s.values[i] == null ? 0 : s.values[i])));
        option.tooltip = { trigger: "item", confine: true };
        option.radar = { indicator: categories.map((name, i) => ({ name, max: max[i] > 0 ? max[i] * 1.1 : 1 })), radius: "62%", center: ["50%", hasTitle ? "56%" : "52%"], name: { textStyle: { color: "#555", fontSize: 11 } } };
        option.series = [{ type: "radar", data: series.map(s => ({ name: s.name, value: s.values.map(v => v == null ? 0 : v) })), label: { show: !!spec.dataLabels }, areaStyle: { opacity: 0.12 } }];
        return option;
    }

    const valueAxis = {
        type: "value",
        name: spec.yTitle || "",
        nameLocation: "middle",
        nameGap: 40,
        nameTextStyle: { color: "#555", fontSize: 12 },
        axisLabel: { color: "#666", fontSize: 11, formatter: shortNumber },
        splitLine: { lineStyle: { color: "#e8e8e8" } },
        axisLine: { show: false },
        axisTick: { show: false },
        scale: false,
    };
    if (spec.yMin != null && spec.yMin !== "" && Number.isFinite(+spec.yMin)) valueAxis.min = +spec.yMin;
    if (spec.yMax != null && spec.yMax !== "" && Number.isFinite(+spec.yMax)) valueAxis.max = +spec.yMax;

    if (info.family === "scatter") {
        // X from the label column when it is numeric, otherwise the first series is X when
        // there are at least two, otherwise 1..n
        const labelled = !data.layout || data.layout.headerCol;
        let xs = categories.map(c => { const n = Number(c); return labelled && c !== "" && Number.isFinite(n) ? n : null; });
        let ys = series;
        if (xs.some(x => x == null)) {
            if (series.length >= 2) { xs = series[0].values; ys = series.slice(1); }
            else xs = categories.map((_, i) => i + 1);
        }
        option.tooltip = { trigger: "item", confine: true, formatter: p => esc(p.seriesName) + "<br/>(" + fmtNumber(p.value[0]) + ", " + fmtNumber(p.value[1]) + ")" };
        option.grid = gridOption(spec, hasTitle, legendShown && ys.length > 1, false);
        option.legend = legendOption(spec.legend, legendShown && ys.length > 1);
        option.xAxis = Object.assign({}, valueAxis, { name: spec.xTitle || "", nameGap: 26, min: undefined, max: undefined, scale: true });
        option.yAxis = Object.assign({}, valueAxis, { scale: valueAxis.min == null });
        option.series = ys.map(s => ({
            name: s.name, type: "scatter", symbolSize: big ? 4 : 8, large: big,
            data: s.values.map((y, i) => [xs[i], y]).filter(p => p[0] != null && p[1] != null),
            label: { show: !!spec.dataLabels && !big, position: "top", fontSize: 10, formatter: p => fmtNumber(p.value[1]) },
        }));
        return option;
    }

    // column / bar / line / area
    const horizontal = type.startsWith("bar");
    const isLine = type.startsWith("line") || type.startsWith("area");
    const stacked = /-stacked$|-percent$/.test(type);
    const percent = /-percent$/.test(type);
    let values = series.map(s => s.values);
    if (percent) {
        const totals = categories.map((_, i) => series.reduce((t, s) => t + Math.abs(s.values[i] || 0), 0));
        values = series.map(s => s.values.map((v, i) => v == null ? null : totals[i] ? (Math.abs(v) / totals[i]) * 100 : 0));
        valueAxis.max = 100;
        valueAxis.min = 0;
        valueAxis.axisLabel.formatter = v => v + "%";
    }
    const categoryAxis = {
        type: "category",
        data: categories,
        name: spec.xTitle || "",
        nameLocation: "middle",
        nameGap: horizontal ? 60 : 28,
        nameTextStyle: { color: "#555", fontSize: 12 },
        boundaryGap: !isLine,
        axisLabel: { color: "#666", fontSize: 11, hideOverlap: true },
        axisLine: { lineStyle: { color: "#bbb" } },
        axisTick: { alignWithLabel: true },
        inverse: horizontal,   // first category on top, as in a bar chart in Excel
    };
    option.grid = gridOption(spec, hasTitle, legendShown, horizontal);
    if (horizontal) {
        option.xAxis = Object.assign({}, valueAxis, { name: spec.yTitle || "", nameGap: 26 });
        option.yAxis = categoryAxis;
    } else {
        option.xAxis = categoryAxis;
        option.yAxis = valueAxis;
    }
    option.tooltip = {
        trigger: "axis",
        confine: true,
        axisPointer: { type: isLine ? "line" : "shadow" },
        formatter: list => {
            if (!list || !list.length) return "";
            let html = esc(list[0].name);
            for (const p of list) {
                const s = series[p.seriesIndex];
                const text = s && s.texts[p.dataIndex] ? s.texts[p.dataIndex] : fmtNumber(s ? s.values[p.dataIndex] : p.value);
                html += "<br/>" + p.marker + esc(p.seriesName) + ": " + esc(text) + (percent && p.value != null ? " (" + (+p.value).toFixed(1) + "%)" : "");
            }
            return html;
        },
    };
    option.series = series.map((s, k) => {
        const o = {
            name: s.name,
            type: isLine ? "line" : "bar",
            data: values[k],
            label: { show: !!spec.dataLabels && !big, position: stacked ? "inside" : horizontal ? "right" : "top", fontSize: 10, formatter: p => percent ? (+p.value).toFixed(0) + "%" : shortNumber(p.value) },
        };
        if (stacked) o.stack = "total";
        if (isLine) {
            o.smooth = type === "line-smooth";
            o.showSymbol = !big && values[k].length <= 60;
            o.symbolSize = 5;
            o.connectNulls = false;
            if (big) o.sampling = "lttb";
            if (type.startsWith("area")) o.areaStyle = { opacity: stacked ? 0.85 : 0.3 };
            o.lineStyle = { width: 2 };
        } else {
            o.barMaxWidth = 48;
            if (big) o.large = true;
        }
        return o;
    });
    return option;
}

// ---------------------------------------------------------------- old charts

const LEGACY_TYPES = {
    "line|default": "line", "line|smooth": "line-smooth", "line|label": "line", "line|stack": "line-stacked",
    "area|default": "area", "area|stack": "area-stacked", "area|stackRatio": "area-percent",
    "column|default": "column", "column|stack": "column-stacked", "column|stackRatio": "column-percent", "column|label": "column",
    "bar|default": "bar", "bar|stack": "bar-stacked", "bar|stackRatio": "bar-percent", "bar|label": "bar",
    "pie|default": "pie", "pie|ring": "doughnut", "pie|rose": "rose", "pie|split": "pie",
    "scatter|default": "scatter", "scatter|label": "scatter", "radar|default": "radar",
};

// a chart saved by the old plugin ({ chartOptions: { chartAllType, rangeArray, defaultOption } })
// as a new chart; returns the input when it is already new
export function migrateChart(chart, sheetIndex) {
    if (!chart || typeof chart !== "object") return null;
    const o = chart.chartOptions;
    if (o && o.version === 2) return chart;
    const spec = defaultSpec();
    if (o && typeof o === "object") {
        const parts = String(o.chartAllType || "").split("|");
        spec.type = LEGACY_TYPES[(parts[1] || "column") + "|" + (parts[2] || "default")] || LEGACY_TYPES[(parts[1] || "column") + "|default"] || "column";
        const ra = Array.isArray(o.rangeArray) ? o.rangeArray[0] : null;
        if (ra && Array.isArray(ra.row) && Array.isArray(ra.column))
            spec.range = { sheetIndex: chart.dataSheetIndex != null ? chart.dataSheetIndex : sheetIndex, row: ra.row.slice(0, 2), column: ra.column.slice(0, 2) };
        const d = o.defaultOption || {};
        if (d.title && d.title.show !== false && d.title.text) spec.title = String(d.title.text);
        if (d.legend && d.legend.show === false) spec.legend = "none";
        else if (d.legend && d.legend.position) {
            const p = String(d.legend.position);
            spec.legend = /left/.test(p) ? "left" : /right/.test(p) ? "right" : /top/.test(p) ? "top" : "bottom";
        }
        if (o.rangeRowCheck && o.rangeRowCheck.exits != null) spec.headerRow = !!o.rangeRowCheck.exits;
        if (o.rangeColCheck && o.rangeColCheck.exits != null) spec.headerCol = !!o.rangeColCheck.exits;
    }
    return {
        chart_id: chart.chart_id,
        sheetIndex: chart.sheetIndex != null ? chart.sheetIndex : sheetIndex,
        left: +chart.left || 0,
        top: +chart.top || 0,
        width: +chart.width || 480,
        height: +chart.height || 288,
        chartOptions: spec,
    };
}
