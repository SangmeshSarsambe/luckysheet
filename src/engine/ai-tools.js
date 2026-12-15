// AI assistant tool runner (prompt.txt session 4). The model (on the server) asks for tools by
// name; the panel (modules/126-ai-assistant.js) runs them here and sends the results back.
//   runTool(name, args)         -> { ok:true, result } | { ok:false, error }   never throws
//   toolSummary(name, args, r)  -> short text for the panel's tool line
//   beginAiBatch() / endAiBatch(label)
//                               everything written in between becomes ONE undo entry
//                               ({ type:"batch", items }, replayed by modules/079-Fo.js)
//   buildContext()              the compact sheet context (A8.1); also get_sheet_overview
// The catalog (names, schemas, descriptions for the model) is ai/tools.json, the same file the
// server sends to the model.
//
// Writes reuse the public API (setRangeValue / setRangeFormat), which records undo and
// recalculates only on the ACTIVE sheet. A tool aimed at another sheet therefore switches to
// it, writes, and switches back; undo of that change shows the sheet it changed.
import { trimUndoHistory } from "./undo-limit.js";
import { lsState } from "./state.js";
import catalog from "../../ai/tools.json";
import { settings } from "../modules/001-Sl.config.js";
import { store } from "../modules/002-Ze.store.js";
import { sheetPosition } from "../modules/013-Et.store-getters.js";
import { sheetManage } from "../modules/077-gl.sheet-manage.js";
import { Wc as api } from "../modules/092-pa.js";
import { validateArgs, parseA1, splitSheet, rangeText, a1Of, isColor, spansText } from "./ai-args.js";
import { structureTools } from "./ai-tools-structure.js";
import { dataTools } from "./ai-tools-data.js";
import { rulesTools } from "./ai-tools-rules.js";
import { sheetsTools } from "./ai-tools-sheets.js";
import { chartsTools } from "./ai-tools-charts.js";
import { apiTools } from "./ai-tools-api.js";

export const aiToolCatalog = catalog;

const CONFIRM_CELLS = 500, READ_DEFAULT_CELLS = 500, READ_MAX_CELLS = 2000, WRITE_MAX_CELLS = 10000, FORMAT_MAX_CELLS = 20000;
const CTX_MAX_COLS = 30, CTX_SAMPLE_ROWS = 5, CTX_MAX_BLOCKS = 20, CELL_CHARS = 60;

class ToolError extends Error { }
const fail = msg => { throw new ToolError(msg) };

// ------------------------------------------------------------------ reading cells

function clip(s, n = CELL_CHARS) {
    s = String(s);
    return s.length > n ? s.slice(0, n) : s
}

// a cell object -> number | boolean | string | null (what the user sees; numbers stay numbers)
function cellValue(cell, chars = CELL_CHARS) {
    if (cell == null)
        return null;
    if (typeof cell !== "object")
        return typeof cell === "number" || typeof cell === "boolean" ? cell : clip(cell, chars);
    let v = cell.v;
    // rich text keeps its pieces in ct.s
    if (v == null && cell.ct && Array.isArray(cell.ct.s))
        v = cell.ct.s.map(p => p && p.v != null ? p.v : "").join("");
    if (v == null || v === "")
        return null;
    // dates are numbers inside; the model needs the date the user sees, not the serial
    if (cell.ct && cell.ct.t === "d" && cell.m != null && cell.m !== "")
        return clip(cell.m, chars);
    if (typeof v === "number" || typeof v === "boolean")
        return v;
    return clip(cell.m != null && cell.m !== "" ? cell.m : v, chars)
}

// read access to one sheet's cells, loaded (data) or not loaded yet (celldata)
function sheetReader(file) {
    if (Array.isArray(file.data) && file.data.length) {
        const d = file.data;
        let rows = 0, cols = 0;
        for (let r = d.length - 1; r >= 0 && !rows; r--) {
            const row = d[r];
            if (row) for (let c = row.length - 1; c >= 0; c--) if (cellValue(row[c]) != null) { rows = r + 1; break }
        }
        for (let r = 0; r < rows; r++) {
            const row = d[r];
            if (row) for (let c = row.length - 1; c >= cols; c--) if (cellValue(row[c]) != null) { cols = c + 1; break }
        }
        return { rows, cols, raw: (r, c) => d[r] ? d[r][c] : null }
    }
    const map = new Map();
    let rows = 0, cols = 0;
    for (const x of file.celldata || []) {
        if (!x || x.v == null)
            continue;
        map.set(x.r + ":" + x.c, x.v);
        if (cellValue(x.v) != null)
            rows = Math.max(rows, x.r + 1), cols = Math.max(cols, x.c + 1)
    }
    return { rows, cols, raw: (r, c) => map.get(r + ":" + c) }
}

// the sheet's full size (rows x columns), loaded or not
function sheetSize(file) {
    const d = file.data;
    if (Array.isArray(d) && d.length)
        return { rows: d.length, cols: d[0] ? d[0].length : 0 };
    return { rows: +file.row || 0, cols: +file.column || 0 }
}

// ------------------------------------------------------------------ context (A8.1)

function trimRow(out) {
    while (out.length && out[out.length - 1] == null)
        out.pop();
    return out
}

function rowValues(reader, r, cols) {
    const out = [];
    for (let c = 0; c < Math.min(cols, CTX_MAX_COLS); c++)
        out.push(cellValue(reader.raw(r, c)));
    return trimRow(out)
}

// every selected block (Ctrl+click selects several): "A1:A5, C1:C5"
function selectionText() {
    const blocks = (store.luckysheet_select_save || []).filter(s => s && s.row && s.column).map(rangeText);
    const more = blocks.length - CTX_MAX_BLOCKS;
    return blocks.length ? blocks.slice(0, CTX_MAX_BLOCKS).join(", ") + (more > 0 ? ` (+${more} more)` : "") : null
}

export function buildContext() {
    const files = store.luckysheetfile || [];
    const activePos = sheetPosition(store.currentSheetIndex);
    const sheets = [], hiddenSheets = [];
    let active = null, reader = null;
    files.forEach((f, i) => {
        if (f.hide == 1)
            return void hiddenSheets.push(f.name);
        const rd = sheetReader(f);
        const s = { name: f.name, rows: rd.rows, cols: rd.cols, active: i === activePos };
        // protected sheets say so, so the model can tell the user before trying to change them
        f.config && f.config.authority && f.config.authority.sheet == 1 && (s.protected = true);
        sheets.push(s);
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
        ctx.usedRange = "A1:" + a1Of(reader.rows - 1, reader.cols - 1);
        // the header row: the first row with a value
        let h = 0;
        while (h < reader.rows && !rowValues(reader, h, reader.cols).length)
            h++;
        ctx.headers = rowValues(reader, h, reader.cols);
        for (let r = h + 1; r < reader.rows && ctx.sample.length < CTX_SAMPLE_ROWS; r++)
            ctx.sample.push(rowValues(reader, r, reader.cols))
    }
    // hidden rows / columns of the active sheet (only when there are any), e.g. ["C:CK"]
    const cfg = active && active.config || {};
    const hiddenRows = spansText("rows", Object.keys(cfg.rowhidden || {}));
    const hiddenColumns = spansText("columns", Object.keys(cfg.colhidden || {}));
    hiddenRows.length && (ctx.hiddenRows = hiddenRows);
    hiddenColumns.length && (ctx.hiddenColumns = hiddenColumns);
    // hidden sheets (only when there are any), so the model can show them again
    hiddenSheets.length && (ctx.hiddenSheets = hiddenSheets);
    // charts on the active sheet (only when there are any), so "change the chart title" needs no lookup
    const activeCharts = charts.contextCharts(active);
    activeCharts && (ctx.charts = activeCharts);
    return ctx
}

// ------------------------------------------------------------------ resolving sheet + range

function findSheet(name) {
    const files = store.luckysheetfile || [];
    if (name == null || name === "") {
        const f = files[sheetPosition(store.currentSheetIndex)];
        return f || fail("There is no active sheet.")
    }
    // exact first; then ignoring case and spaces at either end (sheet names can end in a space,
    // e.g. "Monthly Summary HC ", and the model may or may not keep it)
    const exact = String(name), want = exact.trim(), key = s => String(s).trim().toLowerCase();
    const f = files.find(x => x.name === exact) || files.find(x => String(x.name).trim() === want) || files.find(x => key(x.name) === want.toLowerCase());
    if (f)
        return f;
    const names = files.map(x => x.name);
    fail(`Sheet "${want}" not found. Sheets: ${names.slice(0, 30).join(", ")}${names.length > 30 ? ", ..." : ""}.`)
}

// args.sheet + args.range ("Data!A1:B2" also works) -> { file, rg:{row|null, column|null} }
function target(args) {
    const sp = splitSheet(args.range);
    if (sp.sheet && args.sheet && sp.sheet.toLowerCase() !== String(args.sheet).toLowerCase())
        fail(`The range names sheet "${sp.sheet}" but sheet is "${args.sheet}".`);
    const file = findSheet(sp.sheet || args.sheet);
    const rg = parseA1(sp.range);
    if (!rg)
        fail(`"${args.range}" is not an A1 range. Use forms like "B2", "B2:D20", "C:C" or "3:3".`);
    return { file, rg }
}

// fill whole rows/columns with the given extent; check the result against the sheet size
function fullRange(rg, rows, cols) {
    return { row: rg.row || [0, Math.max(rows - 1, 0)], column: rg.column || [0, Math.max(cols - 1, 0)] }
}

function checkInside(file, rg) {
    const { rows, cols } = sheetSize(file);
    if (rg.row[1] >= rows || rg.column[1] >= cols)
        fail(`${rangeText(rg)} is outside sheet "${file.name}" (${rows} rows, ${cols} columns; the last cell is ${a1Of(rows - 1, cols - 1)}). Add rows or columns at the end first (insert_rows_columns, structure group).`)
}

function cellCount(rg) {
    return (rg.row[1] - rg.row[0] + 1) * (rg.column[1] - rg.column[0] + 1)
}

// read-only mode and sheet protection (silent: the model gets the reason, no dialog)
function checkWritable(file, rg, what) {
    if (settings.allowEdit === false)
        fail("The workbook is read-only.");
    const auth = file.config && file.config.authority;
    if (!auth || auth.sheet != 1)
        return;
    if (what === "format") {
        if (auth.formatCells == 1 || auth.formatCells == null)
            return;
        fail(`Sheet "${file.name}" is protected: formatting cells is not allowed.`)
    }
    const d = file.data || [];
    for (let r = rg.row[0]; r <= rg.row[1]; r++)
        for (let c = rg.column[0]; c <= rg.column[1]; c++) {
            const cell = d[r] && d[r][c];
            if (!(cell && cell.lo === 0))
                fail(`Sheet "${file.name}" is protected and ${a1Of(r, c)} is locked.`)
        }
}

// run fn with `file` as the active sheet (API writes record undo only there), then go back
function onSheet(file, fn) {
    const back = store.currentSheetIndex;
    if (file.index == back)
        return fn();
    sheetManage.changeSheetExec(file.index);
    try {
        return fn()
    } finally {
        sheetManage.hasSheet(back) && sheetManage.changeSheetExec(back)
    }
}

function sheetPrefix(file) {
    return file.index == store.currentSheetIndex ? "" : file.name + "!"
}

// ------------------------------------------------------------------ the tools

function readRange(args) {
    const { file, rg: parsed } = target(args);
    const reader = sheetReader(file);
    const include = args.include && args.include.length ? args.include : ["values"];
    const max = Math.min(args.maxCells || READ_DEFAULT_CELLS, READ_MAX_CELLS);
    // whole rows/columns stop at the used part of the sheet
    const rg = fullRange(parsed, reader.rows, reader.cols);
    const result = { sheet: file.name, range: null, rows: [] };
    if ((!parsed.row && !reader.rows) || (!parsed.column && !reader.cols)) {
        result.empty = true;
        return result
    }
    let nCols = rg.column[1] - rg.column[0] + 1, nRows = rg.row[1] - rg.row[0] + 1;
    let truncated = false;
    if (nCols > max)
        nCols = max, truncated = true;
    const fitRows = Math.max(1, Math.floor(max / nCols));
    if (nRows > fitRows)
        nRows = fitRows, truncated = true;
    const out = { row: [rg.row[0], rg.row[0] + nRows - 1], column: [rg.column[0], rg.column[0] + nCols - 1] };
    result.range = rangeText(out);
    const wantValues = include.includes("values"), wantFormulas = include.includes("formulas"), wantFormats = include.includes("formats");
    if (wantFormulas) result.formulas = [];
    if (wantFormats) result.formats = [];
    if (!wantValues) delete result.rows;
    for (let r = out.row[0]; r <= out.row[1]; r++) {
        const vals = [], fs = [], fm = [];
        for (let c = out.column[0]; c <= out.column[1]; c++) {
            const cell = reader.raw(r, c);
            wantValues && vals.push(cellValue(cell, 1000));
            wantFormulas && fs.push(cell && typeof cell === "object" && cell.f ? cell.f : null);
            wantFormats && fm.push(formatOf(cell))
        }
        wantValues && result.rows.push(trimRow(vals));
        wantFormulas && result.formulas.push(trimRow(fs));
        wantFormats && result.formats.push(trimRow(fm))
    }
    truncated && (result.truncated = true, result.requested = rangeText(rg));
    return result
}

// the cell's format in format_range's terms (only what is set), or null
function formatOf(cell) {
    if (!cell || typeof cell !== "object")
        return null;
    const f = {};
    cell.bl == 1 && (f.bold = true);
    cell.it == 1 && (f.italic = true);
    cell.un != null && cell.un != 0 && (f.underline = true);
    cell.cl == 1 && (f.strikethrough = true);
    cell.fc && (f.fontColor = cell.fc);
    cell.bg && (f.bgColor = cell.bg);
    cell.fs != null && (f.fontSize = +cell.fs);
    cell.ff != null && cell.ff !== "" && (f.fontFamily = String(cell.ff));
    cell.ht != null && (f.hAlign = { 0: "center", 1: "left", 2: "right" }[cell.ht]);
    cell.vt != null && (f.vAlign = { 0: "middle", 1: "top", 2: "bottom" }[cell.vt]);
    cell.tb == 2 && (f.wrap = true);
    cell.ct && cell.ct.fa && cell.ct.fa !== "General" && (f.numberFormat = cell.ct.fa);
    for (const k in f) f[k] === undefined && delete f[k];
    return Object.keys(f).length ? f : null
}

// write_range's target cells: a single cell grows to the size of values
function writeTarget(args) {
    const { file, rg: parsed } = target(args);
    if (!parsed.row || !parsed.column)
        fail(`write_range needs a cell or a cell range such as "A1" or "A1:C3", not whole rows or columns ("${args.range}").`);
    const values = args.values;
    if (!values.length || !values[0].length)
        fail("values is empty: give at least one row with one value.");
    const w = values[0].length;
    const bad = values.findIndex(row => row.length !== w);
    if (bad >= 0)
        fail(`Every row of values must have the same length: row 1 has ${w}, row ${bad + 1} has ${values[bad].length}. Use null for empty cells.`);
    const single = parsed.row[0] === parsed.row[1] && parsed.column[0] === parsed.column[1];
    const rg = single ? { row: [parsed.row[0], parsed.row[0] + values.length - 1], column: [parsed.column[0], parsed.column[0] + w - 1] } : parsed;
    const h = rg.row[1] - rg.row[0] + 1, cw = rg.column[1] - rg.column[0] + 1;
    if (h !== values.length || cw !== w)
        fail(`${rangeText(rg)} is ${h}x${cw} cells but values is ${values.length}x${w}. Give just the top-left cell, or a range of the same size.`);
    return { file, rg }
}

// non-empty cells (a value or a formula) in rg
function filledCells(file, rg) {
    const d = file.data || [];
    let n = 0;
    for (let r = rg.row[0]; r <= rg.row[1]; r++) {
        const row = d[r];
        if (row)
            for (let c = rg.column[0]; c <= rg.column[1]; c++) {
                const cell = row[c];
                cell != null && (typeof cell !== "object" || cell.f || cell.v != null && cell.v !== "") && n++
            }
    }
    return n
}

function writeRange(args) {
    const { file, rg } = writeTarget(args);
    const values = args.values, w = values[0].length;
    if (cellCount(rg) > WRITE_MAX_CELLS)
        fail(`Too many cells (${cellCount(rg)}); write at most ${WRITE_MAX_CELLS} per call.`);
    const added = growFor(file, rg);
    checkInside(file, rg);
    checkWritable(file, rg, "write");
    const data = values.map(row => row.map(v => typeof v === "boolean" ? (v ? "TRUE" : "FALSE") : v === "" ? null : v));
    onSheet(file, () => api.setRangeValue(data, { range: { row: rg.row.slice(), column: rg.column.slice() }, order: sheetPosition(file.index) }));
    const formulas = data.reduce((n, row) => n + row.filter(v => typeof v === "string" && v[0] === "=").length, 0);
    return { sheet: file.name, changed: rangeText(rg), cells: cellCount(rg), ...(formulas ? { formulas } : {}), ...added }
}

// write_range past the last row/column adds what is missing at the end (as Excel has room there),
// within the turn's undo step. Not on protected sheets, and at most GROW_MAX_* at once.
const GROW_MAX_ROWS = 1000, GROW_MAX_COLS = 100;
function growFor(file, rg) {
    const { rows, cols } = sheetSize(file);
    const addRows = Math.max(0, rg.row[1] + 1 - rows), addCols = Math.max(0, rg.column[1] + 1 - cols);
    if (!addRows && !addCols)
        return {};
    const auth = file.config && file.config.authority;
    if (settings.allowEdit === false || (auth && auth.sheet == 1) || addRows > GROW_MAX_ROWS || addCols > GROW_MAX_COLS)
        return {};   // checkInside reports it
    const order = sheetPosition(file.index), out = {};
    onSheet(file, () => {
        addRows && api.insertRowBottom(rows - 1, { number: addRows, order });
        addCols && api.insertColumnRight(cols - 1, { number: addCols, order })
    });
    const now = sheetSize(file);
    if (now.rows < rows + addRows || now.cols < cols + addCols)
        fail('Could not add rows or columns to "' + file.name + '".');
    addRows && (out.addedRows = addRows);
    addCols && (out.addedColumns = addCols);
    return out
}

// format_range argument -> [cell attribute, value]
const FORMAT_ATTRS = {
    bold: v => ["bl", v ? 1 : 0],
    italic: v => ["it", v ? 1 : 0],
    underline: v => ["un", v ? 1 : 0],
    strikethrough: v => ["cl", v ? 1 : 0],
    fontColor: v => ["fc", v],
    bgColor: v => ["bg", v],
    fontSize: v => ["fs", v],
    fontFamily: v => ["ff", v],
    hAlign: v => ["ht", v],                     // updateFormatCell maps left/center/right
    vAlign: v => ["vt", v],                     // and top/middle/bottom to the cell codes
    wrap: v => ["tb", v ? "wrap" : "overflow"],
    numberFormat: v => ["ct", { fa: v, t: formatKind(v) }]
};

// format_range's border -> the engine's borderInfo entry (setRangeFormat "bd")
const BORDER_WHERE = { all: "border-all", outer: "border-outside", inner: "border-inside", top: "border-top", bottom: "border-bottom", left: "border-left", right: "border-right", none: "border-none" };
const BORDER_STYLE = { thin: "1", medium: "8", thick: "13", dashed: "4", dotted: "3", double: "7" };

// the cell type for a number format: "d" date/time, "s" text, "n" number, "g" General
function formatKind(fa) {
    if (fa === "@")
        return "s";
    if (/^general$/i.test(fa))
        return "g";
    // ignore "quoted text", [colour]/[$-409] sections and \-escaped characters
    const bare = String(fa).replace(/"[^"]*"|\[[^\]]*\]|\\./g, "");
    return /[ymdhs]/i.test(bare) ? "d" : "n"
}

function formatRange(args) {
    const { file, rg: parsed } = target(args);
    const changes = Object.keys(FORMAT_ATTRS).filter(k => args[k] !== undefined);
    args.border !== undefined && changes.push("border");
    if (!changes.length)
        fail("Nothing to change: give at least one of " + Object.keys(FORMAT_ATTRS).join(", ") + ", border.");
    const border = args.border;
    if (border && border.color !== undefined && !isColor(border.color))
        fail(`border.color must be a colour like "#000000", not ${JSON.stringify(border.color)}.`);
    for (const k of ["fontColor", "bgColor"])
        if (args[k] != null && !isColor(args[k]))
            fail(`${k} must be a colour like "#ff0000", not ${JSON.stringify(args[k])}.`);
    if (args.numberFormat !== undefined && !String(args.numberFormat).trim())
        fail("numberFormat is empty. Use a code such as \"0.00\", \"#,##0\", \"0%\" or \"General\".");
    const size = sheetSize(file);
    const rg = fullRange(parsed, size.rows, size.cols);
    if (cellCount(rg) > FORMAT_MAX_CELLS)
        fail(`Too many cells (${cellCount(rg)}); format at most ${FORMAT_MAX_CELLS} per call.`);
    const added = parsed.row && parsed.column ? growFor(file, rg) : {};
    checkInside(file, rg);
    checkWritable(file, rg, "format");
    onSheet(file, () => {
        const opts = () => ({ range: { row: rg.row.slice(), column: rg.column.slice() }, order: sheetPosition(file.index) });
        for (const k of changes) {
            const [attr, value] = k === "border"
                ? ["bd", { borderType: BORDER_WHERE[border.where], style: BORDER_STYLE[border.style || "thin"], color: border.color || "#000000" }]
                : FORMAT_ATTRS[k](args[k]);
            if (api.setRangeFormat(attr, value, opts()) === !1)
                fail(`Could not set ${k}.`)
        }
    });
    return { sheet: file.name, formatted: rangeText(rg), changed: changes, ...added }
}

// tools of the other groups get the shared helpers (no circular import)
const structure = structureTools({ fail, findSheet, sheetSize, onSheet });
const data = dataTools({ fail, findSheet, target, sheetSize, sheetReader, cellValue, onSheet, checkInside, checkWritable, cellCount, growFor });
const rules = rulesTools({ fail, findSheet, target, sheetSize, sheetReader, cellValue, onSheet, checkInside, checkWritable, cellCount, growFor });
const sheetOps = sheetsTools({ fail, findSheet });
const charts = chartsTools({ fail, findSheet, sheetReader });
const apiOps = apiTools({ fail, findSheet, onSheet, checkInside, checkWritable });

const HANDLERS = {
    get_sheet_overview: () => buildContext(),
    read_range: readRange,
    write_range: writeRange,
    format_range: formatRange,
    ...structure.handlers,
    ...data.handlers,
    ...rules.handlers,
    ...sheetOps.handlers,
    ...charts.handlers,
    ...apiOps.handlers
};

// the catalog entry (null for an unknown name)
export function toolEntry(name) {
    return entryOf(name)
}

// { title, detail, applyLabel } for the panel's confirm card, or null when the call needs no
// confirmation: tools marked destructive always ask; some others ask depending on the
// arguments (write_range over 500+ filled cells, clear_range of 500+ values, a merge that
// deletes values). A call that is going to fail does not ask: runTool reports the problem.
export function toolConfirm(name, args) {
    args = args || {};
    const entry = entryOf(name);
    if (!entry || validateArgs(entry.input_schema, args))
        return null;
    if (entry.destructive)
        return structure.confirmText(name, args) || sheetOps.confirmText(name, args) || charts.confirmText(name, args) || { title: "Run " + name + "?", detail: "" };
    return writeConfirm(name, args) || data.confirmText(name, args)
}

function writeConfirm(name, args) {
    if (name !== "write_range")
        return null;
    try {
        const { file, rg } = writeTarget(args);
        if (cellCount(rg) > WRITE_MAX_CELLS)
            return null;
        checkInside(file, rg);
        const n = filledCells(file, rg);
        if (n >= CONFIRM_CELLS)
            return {
                title: `Overwrite ${n} filled cells in ${rangeText(rg)}${args.sheet || splitSheet(args.range).sheet ? " on " + file.name : ""}?`,
                detail: "Their current values and formulas are replaced. Ctrl+Z undoes it.",
                applyLabel: "Overwrite"
            }
    } catch (e) { /* runTool reports it */ }
    return null
}

function entryOf(name) {
    return typeof name === "string" ? catalog.find(t => t.name === name) || null : null
}

// never throws: { ok:true, result } | { ok:false, error }
export function runTool(name, args) {
    const entry = entryOf(name);
    const handler = entry && Object.prototype.hasOwnProperty.call(HANDLERS, name) ? HANDLERS[name] : null;
    if (!handler)
        return { ok: false, error: `Unknown tool "${name}".` };
    if (args == null)
        args = {};
    const invalid = validateArgs(entry.input_schema, args);
    if (invalid)
        return { ok: false, error: invalid };
    const write = entry.kind === "write";
    write && beginAiBatch();
    try {
        return { ok: true, result: handler(args) }
    } catch (e) {
        if (!(e instanceof ToolError) && typeof console !== "undefined")
            console.error("AI tool " + name + " failed", e);
        return { ok: false, error: e instanceof ToolError ? e.message : `${name} failed: ${e && e.message ? e.message : e}` }
    } finally {
        write && endAiBatch(name)
    }
}

// ------------------------------------------------------------------ panel text

function where(args) {
    const r = args && typeof args.range === "string" ? args.range : "";
    return args && args.sheet && r.indexOf("!") < 0 ? args.sheet + "!" + r : r
}

const FORMAT_WORDS = {
    bold: v => v ? "bold" : "not bold",
    italic: v => v ? "italic" : "not italic",
    underline: v => v ? "underlined" : "not underlined",
    strikethrough: v => v ? "struck through" : "not struck through",
    fontColor: v => "text " + v,
    bgColor: v => v ? "fill " + v : "no fill",
    fontSize: v => "size " + v,
    fontFamily: v => "font " + v,
    hAlign: v => "aligned " + v,
    vAlign: v => "aligned " + v,
    wrap: v => v ? "wrapped" : "not wrapped",
    numberFormat: v => "format " + v,
    border: v => v.where === "none" ? "without borders" : `${v.style || "thin"} ${v.where === "all" ? "" : v.where + " "}borders`
};

// running: toolSummary(name, args); finished: toolSummary(name, args, { ok, result, error })
export function toolSummary(name, args, done) {
    args = args || {};
    const ok = done && done.ok, res = done && done.result;
    switch (name) {
        case "get_sheet_overview":
            return done ? "Looked at the sheet" : "Looking at the sheet";
        case "read_range":
            return !done ? "Reading " + where(args) : ok ? `Read ${res.range ? sheetPrefix(findSafe(res.sheet)) + res.range : where(args) + " (empty)"}${res.truncated ? " (first part)" : ""}` : "Read " + where(args);
        case "write_range":
            return !done ? "Writing " + where(args) : ok ? "Wrote " + sheetPrefix(findSafe(res.sheet)) + res.changed : "Write " + where(args);
        case "format_range": {
            if (!done || !ok)
                return (done ? "Format " : "Formatting ") + where(args);
            const words = res.changed.map(k => FORMAT_WORDS[k](args[k]));
            return "Made " + sheetPrefix(findSafe(res.sheet)) + res.formatted + " " + words.join(", ")
        }
        default:
            return structure.summary(name, args, done, sheet => sheetPrefix(findSafe(sheet)))
                || data.summary(name, args, done, sheet => sheetPrefix(findSafe(sheet)))
                || rules.summary(name, args, done, sheet => sheetPrefix(findSafe(sheet)))
                || sheetOps.summary(name, args, done)
                || charts.summary(name, args, done) || apiOps.summary(name, args, done) || (done ? "" : "Running ") + name
    }
}

function findSafe(name) {
    return (store.luckysheetfile || []).find(f => f.name === name) || { index: store.currentSheetIndex }
}

// ------------------------------------------------------------------ one undo per AI turn

let batchStart = 0;

export function beginAiBatch() {
    if (lsState.aiBatchDepth++ === 0)
        batchStart = store.jfredo.length
}

// Wrap the undo entries added since beginAiBatch into one { type:"batch" } entry. Nested
// calls (a tool inside a turn) only count down. Nothing added: nothing changes.
export function endAiBatch(label) {
    if (lsState.aiBatchDepth === 0 || --lsState.aiBatchDepth > 0)
        return;
    const start = Math.min(batchStart, store.jfredo.length);
    const added = store.jfredo.length - start;
    if (added > 1) {
        const items = store.jfredo.splice(start, added);
        const last = items[items.length - 1];
        store.jfredo.push({ type: "batch", label: label || "AI", items, sheetIndex: last && last.sheetIndex });
    }
    trimUndoHistory(store.jfredo)
}

export function aiBatchOpen() {
    return lsState.aiBatchDepth > 0
}
