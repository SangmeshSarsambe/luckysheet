// AI assistant tools, group "charts" (prompt.txt session 9): insert, update, delete and list
// charts. Registered by engine/ai-tools.js, which passes the shared helpers in (kit), so this
// file does not import ai-tools.js.
//
// The chart module (modules/075-Io.js, through the luckysheet API) records its own undo entry,
// "chartChange" {sheetIndex, before, after} with whole chart lists, so chart ids survive undo and
// redo and a chart made earlier in a turn can be changed later in the same turn.
// Positions: charts are placed in unzoomed pixels; anchor cells are converted with the sheet's
// column widths / row heights (hidden ones count 0), like the grid does.
import { settings } from "../modules/001-Sl.config.js";
import { store } from "../modules/002-Ze.store.js";
import { sheetPosition } from "../modules/013-Et.store-getters.js";
import { Wc as api } from "../modules/092-pa.js";
import { chartHooks } from "./chart-hooks.js";
import { CHART_TYPES, readRange as readChartRange, extractSeries } from "./chart-engine.js";
import { splitSheet, parseA1, rangeText, a1Of, spansText } from "./ai-args.js";

const TYPES = CHART_TYPES.map(t => t.id);
const SIZE = { width: [200, 2000, 480], height: [150, 1500, 288] };
const MAX_SERIES_NAMES = 10;

export function chartsTools(kit) {
    const { fail, findSheet, sheetReader } = kit;

    const files = () => store.luckysheetfile || [];
    // a sheet name as a range prefix: quoted when it has spaces or other characters ('Monthly HC '!A1)
    const ref = f => (/^[A-Za-z_][\w.]*$/.test(f.name) ? f.name : "'" + String(f.name).replace(/'/g, "''") + "'") + "!";
    const fileByIndex = idx => files()[sheetPosition(idx)] || null;
    const activeName = () => { const f = fileByIndex(store.currentSheetIndex); return f ? f.name : null };

    function checkEditable(file) {
        if (settings.allowEdit === false || store.allowEdit === false)
            fail("The workbook is read-only.");
        const auth = file.config && file.config.authority;
        if (auth && auth.sheet == 1 && auth.editObjects != 1)
            fail(`Sheet "${file.name}" is protected: charts cannot be changed.`)
    }

    // ------------------------------------------------------------------ cells <-> pixels

    const colLen = (cfg, c) => cfg.colhidden && cfg.colhidden[c] != null ? 0 : (cfg.columnlen && cfg.columnlen[c] != null ? +cfg.columnlen[c] : store.defaultcollen || 73) + 1;
    const rowLen = (cfg, r) => cfg.rowhidden && cfg.rowhidden[r] != null ? 0 : (cfg.rowlen && cfg.rowlen[r] != null ? +cfg.rowlen[r] : store.defaultrowlen || 19) + 1;
    function cellLeft(file, c) {
        const cfg = file.config || {};
        let x = 0;
        for (let i = 0; i < c; i++) x += colLen(cfg, i);
        return x
    }
    function cellTop(file, r) {
        const cfg = file.config || {};
        let y = 0;
        for (let i = 0; i < r; i++) y += rowLen(cfg, i);
        return y
    }
    // the cell under a pixel position (for list_charts)
    function cellAt(file, left, top) {
        const cfg = file.config || {};
        let c = 0, r = 0, x = 0, y = 0;
        while (c < 16384 && x + colLen(cfg, c) <= left) x += colLen(cfg, c++);
        while (r < 1048576 && y + rowLen(cfg, r) <= top) y += rowLen(cfg, r++);
        return a1Of(r, c)
    }

    function anchorBox(file, anchor) {
        const rg = parseA1(String(anchor || ""));
        if (!rg || !rg.row || !rg.column)
            fail(`anchor must be one cell such as "H2", not ${JSON.stringify(anchor)}.`);
        return { left: cellLeft(file, rg.column[0]), top: cellTop(file, rg.row[0]) }
    }

    function sizeArg(name, v) {
        if (v == null)
            return null;
        const [min, max] = SIZE[name];
        if (!Number.isFinite(v) || v < min || v > max)
            fail(`${name} must be ${min}-${max} pixels, not ${JSON.stringify(v)}.`);
        return Math.round(v)
    }

    // ------------------------------------------------------------------ data range

    // "A1:D10", "Data!A1:D10", "B:D" (whole columns stop at the used rows) -> { file, rg }
    function dataRange(text, defaultSheet) {
        const sp = splitSheet(text);
        const file = findSheet(sp.sheet || defaultSheet);
        const parsed = parseA1(sp.range);
        if (!parsed)
            fail(`"${text}" is not an A1 range. Use a range such as "A1:D10" or "Data!A1:D10".`);
        const reader = sheetReader(file);
        const rg = { row: parsed.row || [0, Math.max(reader.rows - 1, 0)], column: parsed.column || [0, Math.max(reader.cols - 1, 0)] };
        if ((!parsed.row && !reader.rows) || (!parsed.column && !reader.cols))
            fail(`${text} is empty on sheet "${file.name}".`);
        return { file, rg, reader }
    }

    // what the chart will show: series names and the number of categories (the engine's own
    // detection), so the model can check it picked the right range
    function describeData(file, rg, reader, spec) {
        const cfg = file.config || {};
        const grid = readChartRange(reader.raw, rg, cfg.rowhidden, cfg.colhidden);
        const data = extractSeries(grid, spec || {});
        const numbers = data.series.reduce((n, s) => n + s.values.filter(v => v != null).length, 0);
        const out = { seriesCount: data.series.length, series: data.series.slice(0, MAX_SERIES_NAMES).map(s => s.name), categories: data.categories.length };
        // charts leave hidden rows/columns out (as in Excel): say which, the model can't see it
        const inside = (map, a, b) => Object.keys(map || {}).filter(k => +k >= a && +k <= b);
        const hc = spansText("columns", inside(cfg.colhidden, rg.column[0], rg.column[1]));
        const hr = spansText("rows", inside(cfg.rowhidden, rg.row[0], rg.row[1]));
        const hidden = [hc.length ? "columns " + hc.join(", ") : "", hr.length ? "rows " + hr.join(", ") : ""].filter(Boolean).join(" and ");
        hidden && (out.hidden = hidden);
        if (!numbers)
            out.empty = true, out.warning = hidden ? `The chart would be empty: the numbers are in hidden ${hidden}, and charts leave hidden cells out. Show them, or chart a visible range.`
                : "The range has no numbers, so the chart would be empty. Include the value columns.";
        else if (hidden)
            out.warning = `Hidden ${hidden} are left out of the chart.`;
        return out
    }

    const SERIES_IN = { rows: "row", columns: "col" };

    // update_chart / insert_chart arguments -> the engine's spec fields
    function specOf(args) {
        const spec = {};
        for (const k of ["type", "title", "xTitle", "yTitle", "legend", "dataLabels"])
            args[k] !== undefined && (spec[k] = args[k]);
        args.seriesIn !== undefined && (spec.seriesIn = SERIES_IN[args.seriesIn]);
        return spec
    }

    function findChart(id) {
        for (const f of files())
            for (const c of f.chart || [])
                if (c && c.chart_id === id)
                    return { file: f, chart: c };
        const ids = files().flatMap(f => (f.chart || []).map(c => c && c.chart_id)).filter(Boolean);
        fail(`No chart with id "${id}". ${ids.length ? "Charts: " + ids.slice(0, 20).join(", ") + "." : "The workbook has no charts."} Use list_charts.`)
    }

    function chartInfo(file, c) {
        const o = c.chartOptions || {};
        const data = o.range ? fileByIndex(o.range.sheetIndex) : null;
        return {
            chartId: c.chart_id,
            sheet: file.name,
            type: o.type || "column",
            title: o.title || "",
            data: o.range ? (data ? (data === file ? "" : ref(data)) + rangeText(o.range) : "#REF!") : null,
            anchor: cellAt(file, c.left || 0, c.top || 0),
            width: c.width, height: c.height
        }
    }

    // ------------------------------------------------------------------ the tools

    function insertChart(args) {
        const file = findSheet(args.sheet);
        checkEditable(file);
        const { file: dataFile, rg, reader } = dataRange(args.range, file.name);
        const spec = specOf(args);
        const info = describeData(dataFile, rg, reader, spec);
        // an empty chart is no use: say why instead of adding one
        info.empty && fail(info.warning);
        // next to the data (same sheet) or at the top left, unless an anchor cell is given
        const box = args.anchor != null ? anchorBox(file, args.anchor)
            : dataFile === file ? { left: cellLeft(file, rg.column[1] + 1) + 24, top: cellTop(file, rg.row[0]) } : { left: 40, top: 40 };
        box.width = sizeArg("width", args.width) || SIZE.width[2];
        box.height = sizeArg("height", args.height) || SIZE.height[2];
        const before = (file.chart || []).length;
        const id = api.insertChart(Object.assign({ sheet: file.name, range: { sheetIndex: dataFile.index, row: rg.row.slice(), column: rg.column.slice() } }, spec, box));
        if (!id || (file.chart || []).length !== before + 1)
            fail("Could not insert the chart.");
        // the engine selects a new chart; a Delete key in the grid would then remove it
        chartHooks.deselect();
        const c = file.chart[file.chart.length - 1];
        return Object.assign({ chartId: id, sheet: file.name, type: c.chartOptions.type, data: (dataFile === file ? "" : ref(dataFile)) + rangeText(rg), anchor: cellAt(file, c.left, c.top) }, info)
    }

    function updateChart(args) {
        const { file, chart } = findChart(args.chartId);
        checkEditable(file);
        const patch = specOf(args);
        let info = null;
        if (args.range !== undefined) {
            const cur = chart.chartOptions.range && fileByIndex(chart.chartOptions.range.sheetIndex);
            const { file: dataFile, rg, reader } = dataRange(args.range, cur ? cur.name : file.name);
            patch.range = { sheetIndex: dataFile.index, row: rg.row.slice(), column: rg.column.slice() };
            info = describeData(dataFile, rg, reader, Object.assign({}, chart.chartOptions, patch))
        }
        if (args.anchor !== undefined)
            Object.assign(patch, anchorBox(file, args.anchor));
        for (const k of ["width", "height"])
            args[k] !== undefined && (patch[k] = sizeArg(k, args[k]));
        const changed = Object.keys(args).filter(k => k !== "chartId");
        if (!changed.length)
            fail("Nothing to change: give at least one of title, type, range, xTitle, yTitle, legend, dataLabels, seriesIn, anchor, width, height.");
        const ok = api.updateChart(args.chartId, patch);
        if (!ok)
            fail(`Could not update chart "${args.chartId}".`);
        return Object.assign(chartInfo(file, chart), { changed }, info || {})
    }

    function deleteChart(args) {
        const { file, chart } = findChart(args.chartId);
        checkEditable(file);
        const title = (chart.chartOptions && chart.chartOptions.title) || "";
        if (!api.deleteChart(args.chartId))
            fail(`Could not delete chart "${args.chartId}".`);
        return { deleted: args.chartId, sheet: file.name, ...(title ? { title } : {}) }
    }

    function listCharts(args) {
        const list = args.sheet != null ? [findSheet(args.sheet)] : files();
        const charts = [];
        for (const f of list) {
            // the API converts charts saved by the old plugin
            (f.chart || []).length && api.getCharts(f.name);
            for (const c of f.chart || [])
                c && c.chart_id && charts.push(chartInfo(f, c))
        }
        return { charts }
    }

    // the active sheet's charts for the context (only when there are any), at most 10
    function contextCharts(file) {
        if (!file || !(file.chart || []).length)
            return null;
        api.getCharts(file.name);
        const out = (file.chart || []).filter(c => c && c.chart_id).slice(0, 10).map(c => {
            const i = chartInfo(file, c);
            return { chartId: i.chartId, type: i.type, title: i.title, data: i.data }
        });
        return out.length ? out : null
    }

    const handlers = {
        insert_chart: insertChart,
        update_chart: updateChart,
        delete_chart: deleteChart,
        list_charts: listCharts
    };

    // ------------------------------------------------------------------ panel text

    const label = (res, args) => res && res.title ? `"${res.title}"` : args.title ? `"${args.title}"` : "chart";
    function summary(name, args, done, prefix) {
        const res = done && done.ok ? done.result : null;
        switch (name) {
            case "insert_chart": {
                const what = (args.type || "column").replace(/-/g, " ");
                return res ? `Added a ${res.type.replace(/-/g, " ")} chart of ${res.data}${res.sheet !== activeName() ? " on " + res.sheet : ""}` : (done ? "Add" : "Adding") + ` a ${what} chart of ${args.range || ""}`
            }
            case "update_chart":
                return res ? `Changed ${label(res, args)}: ${res.changed.join(", ")}` : (done ? "Change " : "Changing ") + "chart";
            case "delete_chart":
                return res ? `Deleted ${res.title ? `chart "${res.title}"` : "a chart"}` : (done ? "Delete " : "Deleting ") + "chart";
            case "list_charts":
                return res ? `Found ${res.charts.length} chart${res.charts.length === 1 ? "" : "s"}` : "Listing charts";
        }
        return null
    }

    function confirmText(name, args) {
        if (name !== "delete_chart")
            return null;
        let title = "";
        for (const f of files())
            for (const c of f.chart || [])
                c && c.chart_id === args.chartId && (title = (c.chartOptions && c.chartOptions.title) || "");
        return { title: title ? `Delete chart "${title}"?` : "Delete this chart?", detail: "Ctrl+Z undoes it.", applyLabel: "Delete" }
    }

    return { handlers, summary, confirmText, contextCharts }
}
