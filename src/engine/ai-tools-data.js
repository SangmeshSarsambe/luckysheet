// AI assistant tools, group "data" (prompt.txt session 6): clear, merge, find/replace, sort and
// filter. Registered by engine/ai-tools.js, which passes the shared helpers in (kit), so this
// file does not import ai-tools.js.
//
// Undo: clear (values: clearRange's datachange; formats: our own refreshGrid datachange, with
// the config when borders are removed), merge (mergeChange), replace (datachange per sheet),
// sort (datachange), filter on ("filtershow") and off ("datachangeAll_filter_clear") all use
// the engine's own entries; runTool batches the ones of one call into a single step.
import { settings } from "../modules/001-Sl.config.js";
import { store } from "../modules/002-Ze.store.js";
import { sheetPosition } from "../modules/013-Et.store-getters.js";
import { lsDeepCopyObject, editor } from "../modules/026-Kt.flowdata-control.js";
import { mt } from "../modules/038-Al.js";
import { kn, Dl, clearFilterExec } from "../modules/044-kn.js";
import { refreshGrid } from "../modules/063-Gt.refresh-undo.js";
import { server } from "../modules/065-Jt.server-sync.js";
import { Vo, Ar as searchReplace } from "../modules/091-Vo.search-replace.js";
import { Wc as api } from "../modules/092-pa.js";
import { rangeText, a1Of, parseLines, columnLetters } from "./ai-args.js";

const CLEAR_MAX_CELLS = 200000, CONFIRM_CELLS = 500, FIND_LIST = 20, FIND_LIST_ALL = 10, MAX_SORT_KEYS = 5;
// cell style attributes that "clear formats" removes (number formats are reset separately)
const STYLE_KEYS = ["bl", "it", "un", "cl", "fc", "bg", "fs", "ff", "ht", "vt", "tb", "tr", "rt"];
const MERGE_TYPE = { merge: "all", merge_rows: "horizontal", merge_columns: "vertical" };

export function dataTools(kit) {
    const { fail, findSheet, target, sheetSize, sheetReader, cellValue, onSheet, checkInside, checkWritable, cellCount, growFor } = kit;

    const order = file => sheetPosition(file.index);
    const plain = rg => ({ row: rg.row.slice(), column: rg.column.slice() });
    const isObj = c => c != null && typeof c === "object";
    const hasValue = cell => isObj(cell) ? !!cell.f || cellValue(cell) != null : cell != null && cell !== "";

    // read-only mode and Excel's protection flags (sort, filter); silent
    function checkFlag(file, flag, what) {
        if (settings.allowEdit === false)
            fail("The workbook is read-only.");
        const auth = file.config && file.config.authority;
        if (auth && auth.sheet == 1 && !(auth[flag] == 1 || auth[flag] == null))
            fail(`Sheet "${file.name}" is protected: ${what} is not allowed.`)
    }

    // the sheet's cells as a grid (loaded or not)
    function grid(file) {
        const rd = sheetReader(file);
        return (r, c) => rd.raw(r, c)
    }

    // merged areas touching rg: inside (fully contained) and partial (sticking out)
    function mergesIn(file, rg) {
        const all = (file.config && file.config.merge) || {};
        const inside = [], partial = [];
        for (const k in all) {
            const m = all[k];
            if (!m) continue;
            const mr = [m.r, m.r + m.rs - 1], mc = [m.c, m.c + m.cs - 1];
            if (mr[1] < rg.row[0] || mr[0] > rg.row[1] || mc[1] < rg.column[0] || mc[0] > rg.column[1])
                continue;
            const box = { row: mr, column: mc };
            (mr[0] >= rg.row[0] && mr[1] <= rg.row[1] && mc[0] >= rg.column[0] && mc[1] <= rg.column[1] ? inside : partial).push(box)
        }
        return { inside, partial }
    }

    function noPartialMerge(file, rg, verb) {
        const { partial } = mergesIn(file, rg);
        if (partial.length)
            fail(`${rangeText(partial[0])} is merged and only partly inside ${rangeText(rg)}. ${verb} a range that covers the whole merged area, or unmerge it first.`)
    }

    // whole rows/columns -> the sheet's full extent; checked against the sheet size
    function fullTarget(args) {
        const { file, rg: parsed } = target(args);
        const size = sheetSize(file);
        const rg = { row: parsed.row || [0, Math.max(size.rows - 1, 0)], column: parsed.column || [0, Math.max(size.cols - 1, 0)] };
        checkInside(file, rg);
        return { file, rg, parsed }
    }

    // whole rows/columns -> the used part of the sheet
    function usedTarget(args) {
        const { file, rg: parsed } = target(args);
        const rd = sheetReader(file);
        const rg = { row: parsed.row || [0, rd.rows - 1], column: parsed.column || [0, rd.cols - 1] };
        if (rg.row[1] < rg.row[0] || rg.column[1] < rg.column[0])
            fail(`${args.range} is empty on sheet "${file.name}".`);
        checkInside(file, rg);
        return { file, rg, parsed, rd }
    }

    // ------------------------------------------------------------------ clear_range

    function hasFormat(cell) {
        if (!isObj(cell)) return false;
        if (STYLE_KEYS.some(k => cell[k] != null)) return true;
        return !!(cell.ct && ((cell.ct.fa && cell.ct.fa !== "General") || cell.ct.t === "inlineStr"))
    }

    function bordersTouch(file, rg) {
        const list = (file.config && file.config.borderInfo) || [];
        const hit = (r, c) => r >= rg.row[0] && r <= rg.row[1] && c >= rg.column[0] && c <= rg.column[1];
        return list.some(b => {
            if (!b) return false;
            if (b.rangeType === "cell")
                return b.value && hit(b.value.row_index, b.value.col_index);
            return (b.range || []).some(x => x && !(x.row[1] < rg.row[0] || x.row[0] > rg.row[1] || x.column[1] < rg.column[0] || x.column[0] > rg.column[1]))
        })
    }

    function countClear(file, rg) {
        const at = grid(file);
        let values = 0, formatted = 0;
        const d = Array.isArray(file.data) && file.data.length ? file.data : null;
        const r2 = d ? Math.min(rg.row[1], d.length - 1) : rg.row[1];
        for (let r = rg.row[0]; r <= r2; r++) {
            if (d && !d[r]) continue;
            for (let c = rg.column[0]; c <= rg.column[1]; c++) {
                const cell = at(r, c);
                if (cell == null) continue;
                hasValue(cell) && values++;
                hasFormat(cell) && formatted++
            }
        }
        return { values, formatted, borders: bordersTouch(file, rg) }
    }

    // remove the formatting of rg on the ACTIVE sheet (one datachange undo entry)
    function clearFormats(file, rg) {
        const d = editor.deepCopyFlowData(store.flowdata);
        for (let r = rg.row[0]; r <= Math.min(rg.row[1], d.length - 1); r++) {
            const row = d[r];
            if (!row) continue;
            for (let c = rg.column[0]; c <= rg.column[1]; c++) {
                const cell = row[c];
                if (!isObj(cell)) continue;
                STYLE_KEYS.forEach(k => delete cell[k]);
                const ct = cell.ct;
                if (ct && ct.t === "inlineStr") {
                    // rich text: keep the text, drop the styled pieces
                    const text = Array.isArray(ct.s) ? ct.s.map(p => p && p.v != null ? p.v : "").join("") : "";
                    cell.v = text, cell.m = text, cell.ct = { fa: "General", t: "g" }
                } else if (ct && ct.fa && ct.fa !== "General") {
                    const v = cell.v;
                    cell.ct = { fa: "General", t: typeof v === "number" ? "n" : typeof v === "boolean" ? "b" : ct.t === "e" ? "e" : "g" };
                    if (typeof v === "number")
                        cell.m = String(mt("General", v));
                    else if (v != null)
                        cell.m = String(v)
                }
                Object.keys(cell).length || (row[c] = null)
            }
        }
        let cfg;
        if (bordersTouch(file, rg)) {
            cfg = lsDeepCopyObject(file.config || {});
            Array.isArray(cfg.borderInfo) || (cfg.borderInfo = []);
            cfg.borderInfo.push({ rangeType: "range", borderType: "border-none", color: "#000", style: "1", range: [plain(rg)] })
        }
        refreshGrid(d, [plain(rg)], cfg ? { cfg } : void 0);
        cfg && server.saveParam("cg", file.index, cfg.borderInfo, { k: "borderInfo" })
    }

    function clearRange(args) {
        const { file, rg } = fullTarget(args);
        if (cellCount(rg) > CLEAR_MAX_CELLS)
            fail(`Too many cells (${cellCount(rg)}); clear at most ${CLEAR_MAX_CELLS} per call.`);
        const what = args.what;
        what !== "formats" && checkWritable(file, rg, "write");
        what !== "values" && checkWritable(file, rg, "format");
        noPartialMerge(file, rg, "Clear");
        const n = countClear(file, rg);
        const doValues = what !== "formats" && n.values > 0, doFormats = what !== "values" && (n.formatted > 0 || n.borders);
        const result = { sheet: file.name, range: rangeText(rg), what };
        if (!doValues && !doFormats)
            return { ...result, changed: false, note: what === "formats" ? "No formatting there." : "Those cells are already empty." };
        onSheet(file, () => {
            doValues && api.clearRange({ range: plain(rg), order: order(file) });
            doFormats && clearFormats(file, rg)
        });
        doValues && (result.values = n.values);
        doFormats && (result.formatted = n.formatted);
        return result
    }

    // ------------------------------------------------------------------ merge_cells

    // values a merge would delete (the engine keeps the first value of each merged area)
    function mergeLosses(file, rg, action) {
        const at = grid(file);
        const groups = action === "merge" ? [rg]
            : action === "merge_rows" ? Array.from({ length: rg.row[1] - rg.row[0] + 1 }, (_, i) => ({ row: [rg.row[0] + i, rg.row[0] + i], column: rg.column }))
                : Array.from({ length: rg.column[1] - rg.column[0] + 1 }, (_, i) => ({ row: rg.row, column: [rg.column[0] + i, rg.column[0] + i] }));
        let lost = 0;
        for (const g of groups) {
            let n = 0;
            for (let r = g.row[0]; r <= g.row[1]; r++)
                for (let c = g.column[0]; c <= g.column[1]; c++)
                    hasValue(at(r, c)) && n++;
            n > 1 && (lost += n - 1)
        }
        return lost
    }

    // run: a merge past the last row/column adds what is missing (as write_range does).
    // preview (the confirm card): nothing changes yet; the part outside the sheet is empty anyway
    function mergeTarget(args, run) {
        const { file, rg } = target(args);
        if (!rg.row || !rg.column)
            fail(`merge_cells needs a cell range such as "A1:D1", not whole rows or columns ("${args.range}").`);
        if (!run) {
            const { rows, cols } = sheetSize(file);
            const inside = { row: [rg.row[0], Math.min(rg.row[1], rows - 1)], column: [rg.column[0], Math.min(rg.column[1], cols - 1)] };
            if (inside.row[0] > inside.row[1] || inside.column[0] > inside.column[1])
                fail(`${rangeText(rg)} is outside sheet "${file.name}".`);
            return { file, rg: inside, added: {} }
        }
        const rows = rg.row[1] - rg.row[0] + 1, cols = rg.column[1] - rg.column[0] + 1, a = args.action;
        if (a !== "unmerge") {
            if (rows * cols === 1)
                fail(`${rangeText(rg)} is one cell; give a range such as "A1:D1".`);
            if (a === "merge_rows" && cols === 1)
                fail(`merge_rows merges each row across its columns, but ${rangeText(rg)} has one column. Use merge or merge_columns.`);
            if (a === "merge_columns" && rows === 1)
                fail(`merge_columns merges each column down its rows, but ${rangeText(rg)} has one row. Use merge or merge_rows.`);
        }
        const added = a === "unmerge" ? {} : growFor(file, rg);
        checkInside(file, rg);
        return { file, rg, added }
    }

    function mergeCells(args) {
        const { file, rg, added } = mergeTarget(args, true);
        checkWritable(file, rg, "format");
        const { inside, partial } = mergesIn(file, rg);
        if (partial.length)
            fail(`${rangeText(partial[0])} is merged and only partly inside ${rangeText(rg)}. Use a range that covers the whole merged area.`);
        const a = args.action;
        if (a === "unmerge") {
            if (!inside.length)
                return { sheet: file.name, range: rangeText(rg), changed: false, note: "There are no merged cells in that range." };
            onSheet(file, () => api.cancelRangeMerge({ range: plain(rg), order: order(file) }));
            return { sheet: file.name, unmerged: inside.map(rangeText) }
        }
        const lost = mergeLosses(file, rg, a);
        onSheet(file, () => {
            // the engine's merge toggles (unmerges) a range that already holds merged cells
            inside.length && api.cancelRangeMerge({ range: plain(rg), order: order(file) });
            api.setRangeMerge(MERGE_TYPE[a], { range: plain(rg), order: order(file) })
        });
        const key = rg.row[0] + "_" + rg.column[0], m = file.config && file.config.merge && file.config.merge[key];
        if (!m)
            fail(`${rangeText(rg)} was not merged.`);
        const r = { sheet: file.name, merged: rangeText(rg), mode: a, ...added };
        lost && (r.valuesRemoved = lost);
        return r
    }

    // ------------------------------------------------------------------ find_replace

    function findReplace(args) {
        if (args.allSheets && (args.sheet || args.range))
            fail("Give allSheets: true, or sheet/range, not both.");
        if (args.find === "")
            fail("find is empty.");
        const replacing = args.replace !== undefined;
        let files, range = null, single = null;
        if (args.allSheets)
            files = (store.luckysheetfile || []).filter(f => f && f.hide != 1).sort((a, b) => (a.order || 0) - (b.order || 0));
        else if (args.range) {
            const t = fullTarget(args);
            single = t.file, range = plain(t.rg), files = [t.file]
        } else
            single = findSheet(args.sheet), files = [single];
        if (replacing && settings.allowEdit === false)
            fail("The workbook is read-only.");
        Vo();
        const run = searchReplace.aiRun({
            text: args.find, replacement: replacing ? args.replace : null,
            matchCase: args.matchCase === true, wholeCell: args.wholeCell === true, inFormulas: args.inFormulas === true,
            files, range
        });
        if (run.error)
            fail("find is empty.");
        const ref = (f, r, c) => (args.allSheets ? f.name + "!" : "") + a1Of(r, c);
        const found = run.sheets.reduce((n, s) => n + s.found.length, 0);
        const skippedFormulas = run.sheets.reduce((n, s) => n + (s.skippedFormulas || 0), 0);
        const result = single ? { sheet: single.name } : { sheets: files.length };
        if (!replacing) {
            result.found = found;
            // all sheets: the count per sheet, and fewer example cells
            if (args.allSheets) {
                const per = {};
                run.sheets.forEach(s => s.found.length && (per[s.file.name] = s.found.length));
                Object.keys(per).length && (result.bySheet = per)
            }
            const cells = [], max = args.allSheets ? FIND_LIST_ALL : FIND_LIST;
            for (const s of run.sheets) {
                const at = grid(s.file);
                for (const p of s.found) {
                    if (cells.length >= max) break;
                    cells.push([ref(s.file, p.r, p.c), cellValue(at(p.r, p.c), 100)])
                }
            }
            cells.length && (result.cells = cells);
            found > cells.length && (result.truncated = true);
            return result
        }
        const replaced = run.sheets.reduce((n, s) => n + s.replaced, 0);
        result.replaced = replaced;
        if (args.allSheets) {
            const per = {};
            run.sheets.forEach(s => s.replaced && (per[s.file.name] = s.replaced));
            Object.keys(per).length && (result.bySheet = per)
        }
        // matched but not changed: locked cells, or a match only in the shown text ("1,000")
        found > replaced && (result.unchanged = found - replaced);
        skippedFormulas && (result.skippedFormulas = skippedFormulas);
        return result
    }

    // ------------------------------------------------------------------ sort_range

    function sortRange(args) {
        const { file, rg } = usedTarget(args);
        const keys = args.keys;
        if (!keys.length)
            fail('keys is empty: give at least one, e.g. [{"column":"C","order":"desc"}].');
        if (keys.length > MAX_SORT_KEYS)
            fail(`Give at most ${MAX_SORT_KEYS} sort keys.`);
        const cols = keys.map(k => {
            const span = parseLines("columns", k.column);
            if (!span || span[0] !== span[1])
                fail(`Sort column "${k.column}" must be one column letter such as "C".`);
            if (span[0] < rg.column[0] || span[0] > rg.column[1])
                fail(`Column ${columnLetters(span[0])} is outside ${rangeText(rg)}; sort by a column inside the range.`);
            return span[0]
        });
        const first = args.hasHeader ? rg.row[0] + 1 : rg.row[0];
        if (first >= rg.row[1])
            fail(`${rangeText(rg)} has ${args.hasHeader ? "no data rows below the header" : "only one row"}; nothing to sort.`);
        const body = { row: [first, rg.row[1]], column: rg.column };
        checkFlag(file, "sort", "sorting");
        checkWritable(file, body, "write");
        const { inside, partial } = mergesIn(file, body);
        if (inside.length || partial.length)
            fail(`${rangeText((inside[0] || partial[0]))} is merged; ranges with merged cells cannot be sorted. Unmerge first.`);
        // the engine sorts by the keys one after another (stable), so the main key goes last
        const spec = keys.map((k, i) => ({ i: cols[i], sort: k.order === "desc" ? "desc" : "asc" })).reverse();
        onSheet(file, () => api.setRangeSortMulti(!!args.hasHeader, spec, { range: plain(rg), order: order(file) }));
        return {
            sheet: file.name, sorted: rangeText(body), rows: body.row[1] - body.row[0] + 1,
            by: keys.map((k, i) => columnLetters(cols[i]) + " " + (k.order === "desc" ? "desc" : "asc")).join(", ")
        }
    }

    // ------------------------------------------------------------------ filter_range

    function filterOff(file) {
        onSheet(file, () => {
            kn();
            store.luckysheet_filter_save = lsDeepCopyObject(file.filter_select);
            clearFilterExec(false, true)
        })
    }

    function filterRange(args) {
        if (args.action === "off") {
            const file = args.range ? target(args).file : findSheet(args.sheet);
            if (!file.filter_select)
                return { sheet: file.name, changed: false, note: "The sheet has no filter." };
            checkFlag(file, "filter", "filtering");
            const was = rangeText(file.filter_select);
            filterOff(file);
            return { sheet: file.name, filter: "off", removed: was }
        }
        if (!args.range)
            fail('action "on" needs range: the table with its header row, e.g. "A1:F200".');
        const { file, rg, parsed, rd } = usedTarget(args);
        // whole columns: from the first row with a value; a header row alone: down to the last used row
        if (!parsed.row) {
            let r0 = 0;
            const at = grid(file);
            outer: for (; r0 < rd.rows; r0++)
                for (let c = rg.column[0]; c <= rg.column[1]; c++)
                    if (hasValue(at(r0, c))) break outer;
            rg.row = [Math.min(r0, rd.rows - 1), rd.rows - 1]
        } else if (rg.row[0] === rg.row[1] && rd.rows - 1 > rg.row[1])
            rg.row = [rg.row[0], rd.rows - 1];
        if (rg.row[1] - rg.row[0] < 1)
            fail(`${rangeText(rg)}: a filter needs a header row and at least one row below it.`);
        // merged cells may cross the table (Excel allows that for filters)
        checkFlag(file, "filter", "filtering");
        const old = file.filter_select;
        if (old && old.row[0] === rg.row[0] && old.row[1] === rg.row[1] && old.column[0] === rg.column[0] && old.column[1] === rg.column[1])
            return { sheet: file.name, changed: false, note: `The filter is already on ${rangeText(rg)}.` };
        old && filterOff(file);
        onSheet(file, () => {
            kn();
            const save = plain(rg);
            store.luckysheet_filter_save = lsDeepCopyObject(save);
            file.filter = null;
            Dl(save);
            server.saveParam("all", file.index, save, { k: "filter_select" });
            store.clearjfundo && (store.jfundo.length = 0,
                store.jfredo.push({ type: "filtershow", data: [], curdata: [], sheetIndex: file.index, filter_save: save }))
        });
        const r = { sheet: file.name, filter: "on", range: rangeText(rg) };
        old && (r.replaced = rangeText(old));
        return r
    }

    const handlers = {
        clear_range: clearRange,
        merge_cells: mergeCells,
        find_replace: findReplace,
        sort_range: sortRange,
        filter_range: filterRange
    };

    // ------------------------------------------------------------------ panel text

    const WHAT = { all: "", values: "values in ", formats: "formats in " };

    function summary(name, args, done, prefix) {
        const res = done && done.ok ? done.result : null;
        const p = res && res.sheet ? prefix(res.sheet) : "";
        const r = args.range || "";
        switch (name) {
            case "clear_range":
                if (res && res.changed === false)
                    return "Nothing to clear in " + p + res.range;
                return (res ? "Cleared " : done ? "Clear " : "Clearing ") + (WHAT[args.what] || "") + (res ? p + res.range : r);
            case "merge_cells": {
                if (res && res.changed === false)
                    return "No merged cells in " + p + res.range;
                const word = args.action === "unmerge" ? ["Unmerged ", "Unmerge ", "Unmerging "]
                    : args.action === "merge_rows" ? ["Merged each row of ", "Merge each row of ", "Merging each row of "]
                        : args.action === "merge_columns" ? ["Merged each column of ", "Merge each column of ", "Merging each column of "]
                            : ["Merged ", "Merge ", "Merging "];
                return word[res ? 0 : done ? 1 : 2] + p + r
            }
            case "find_replace": {
                const q = JSON.stringify(String(args.find == null ? "" : args.find));
                if (args.replace === undefined)
                    return res ? (res.found ? `Found ${res.found} cell${res.found === 1 ? "" : "s"} with ${q}` : "No cells with " + q) : (done ? "Find " : "Finding ") + q;
                const to = q + " → " + JSON.stringify(String(args.replace));
                return res ? (res.replaced ? `Replaced ${to} in ${res.replaced} cell${res.replaced === 1 ? "" : "s"}` : "Nothing replaced: " + to) : (done ? "Replace " : "Replacing ") + to
            }
            case "sort_range":
                return res ? `Sorted ${p}${res.sorted} by ${res.by}` : (done ? "Sort " : "Sorting ") + r;
            case "filter_range":
                if (res && res.changed === false)
                    return args.action === "off" ? "No filter to turn off" : "Filter already on " + p + r;
                if (args.action === "off")
                    return res ? "Turned off the filter" + (p ? " on " + res.sheet : "") : done ? "Turn off the filter" : "Turning off the filter";
                return res ? "Turned on the filter for " + p + res.range : (done ? "Filter " : "Turning on the filter for ") + r
        }
        return null
    }

    // { title, detail, applyLabel } when the call needs the user's OK first, else null
    // (clear_range over 500+ values, a merge that deletes values). Never throws.
    function confirmText(name, args) {
        try {
            // a call that is going to fail (here: a partly covered merge) does not ask first
            if (name === "clear_range" && args.what !== "formats") {
                const { file, rg } = fullTarget(args);
                if (mergesIn(file, rg).partial.length) return null;
                const n = countClear(file, rg).values;
                if (n >= CONFIRM_CELLS)
                    return {
                        title: `Clear ${n} cells in ${rangeText(rg)}${args.sheet ? " on " + file.name : ""}?`,
                        detail: (args.what === "values" ? "Their values are removed." : "Their values and formatting are removed.") + " Ctrl+Z undoes it.",
                        applyLabel: "Clear"
                    }
            }
            if (name === "merge_cells" && args.action !== "unmerge") {
                const { file, rg } = mergeTarget(args);
                if (mergesIn(file, rg).partial.length) return null;
                const lost = mergeLosses(file, rg, args.action);
                if (lost)
                    return {
                        title: `Merge ${rangeText(rg)}${args.sheet ? " on " + file.name : ""}?`,
                        detail: `Only the first value ${args.action === "merge" ? "is" : "of each " + (args.action === "merge_rows" ? "row" : "column") + " is"} kept; ${lost} other value${lost === 1 ? "" : "s"} will be deleted. Ctrl+Z undoes it.`,
                        applyLabel: "Merge"
                    }
            }
        } catch (e) { /* bad arguments: runTool reports them */ }
        return null
    }

    return { handlers, summary, confirmText }
}
