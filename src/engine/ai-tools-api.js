// AI assistant tool call_sheet_api, group "more" (prompt.txt session 10): a last resort for the
// few features that have no tool of their own. It runs one luckysheet API method, and only the
// methods in METHODS below. Everything else is refused, notably destroy, create, setConfig,
// refresh and other whole-workbook resets, and anything that loads a URL (insertImage, ...).
//
// Each entry checks its own arguments first, because the API answers bad arguments with a
// tooltip dialog for the user instead of an error the model could read.
// Left out on purpose:
//   - matrixCalculation: it rounds the results of / and roots to 4 decimals;
//   - matrixOperation removeDuplicate*: it drops every copy of a repeated value, not only the
//     extra ones (and the column variant writes the wrong block);
//   - matrixOperation transpose / rotate: the result has another shape and the old cells
//     outside it keep their values.
// Registered by engine/ai-tools.js, which passes the shared helpers in (kit).
import { store } from "../modules/002-Ze.store.js";
import { sheetPosition } from "../modules/013-Et.store-getters.js";
import { Wc as api } from "../modules/092-pa.js";
import { parseA1, splitSheet, rangeText, a1Of } from "./ai-args.js";

export function apiTools(kit) {
    const { fail, findSheet, onSheet, checkInside, checkWritable } = kit;

    function noArgs(method, args) {
        args.length && fail(`${method} takes no arguments: give "args": [].`)
    }

    // a range argument, which may name its sheet ("Data!A2:C9")
    function rangeArg(method, value, sheet, what) {
        if (typeof value !== "string" || !value.trim())
            fail(`${method} needs ${what} such as "A2:C9" as its ${what === "a cell" ? "only" : "last"} argument.`);
        const sp = splitSheet(value);
        if (sp.sheet && sheet && sp.sheet.toLowerCase() !== String(sheet).toLowerCase())
            fail(`The range names sheet "${sp.sheet}" but sheet is "${sheet}".`);
        const file = findSheet(sp.sheet || sheet);
        const rg = parseA1(sp.range);
        if (!rg || !rg.row || !rg.column)
            fail(`"${value}" is not ${what} in A1 notation (whole rows or columns are not allowed here).`);
        checkInside(file, rg);
        return { file, rg }
    }

    // make `file` the active sheet (scrolling and selecting are for the sheet the user sees)
    function show(file) {
        file.index != store.currentSheetIndex && api.setSheetActive(sheetPosition(file.index))
    }

    const METHODS = {
        showGridLines: {
            run(args, sheet) {
                noArgs("showGridLines", args);
                const file = findSheet(sheet);
                api.showGridLines({ order: sheetPosition(file.index) });
                return { sheet: file.name, gridLines: true }
            },
            summary: () => "Showed grid lines"
        },
        hideGridLines: {
            run(args, sheet) {
                noArgs("hideGridLines", args);
                const file = findSheet(sheet);
                api.hideGridLines({ order: sheetPosition(file.index) });
                return { sheet: file.name, gridLines: false }
            },
            summary: () => "Hid grid lines"
        },
        setSheetZoom: {
            run(args, sheet) {
                const z = args[0];
                if (args.length !== 1 || typeof z !== "number" || !(z >= 0.1 && z <= 4))
                    fail(`setSheetZoom needs one number from 0.1 to 4 (1 = 100%), e.g. "args": [1.5].`);
                const file = findSheet(sheet);
                api.setSheetZoom(z, { order: sheetPosition(file.index) });
                return { sheet: file.name, zoom: z }
            },
            summary: (args, res) => "Zoomed to " + Math.round((res ? res.zoom : args[0]) * 100) + "%"
        },
        scroll: {
            run(args, sheet) {
                args.length !== 1 && fail(`scroll needs one cell, e.g. "args": ["A500"].`);
                const { file, rg } = rangeArg("scroll", args[0], sheet, "a cell");
                show(file);
                api.scroll({ targetRow: rg.row[0], targetColumn: rg.column[0] });
                return { sheet: file.name, topLeft: a1Of(rg.row[0], rg.column[0]) }
            },
            summary: (args, res) => "Scrolled to " + (res ? res.topLeft : args[0])
        },
        setRangeShow: {
            run(args, sheet) {
                args.length !== 1 && fail(`setRangeShow needs one range, e.g. "args": ["B2:D9"].`);
                const { file, rg } = rangeArg("setRangeShow", args[0], sheet, "a range");
                show(file);
                api.setRangeShow({ row: rg.row.slice(), column: rg.column.slice() });
                return { sheet: file.name, selected: rangeText(rg) }
            },
            summary: (args, res) => "Selected " + (res ? res.selected : args[0])
        },
        refreshFormula: {
            run(args) {
                noArgs("refreshFormula", args);
                api.refreshFormula();
                return { recalculated: true }
            },
            summary: () => "Recalculated the formulas"
        },
        matrixOperation: {
            run(args, sheet) {
                const type = args[0];
                if (args.length !== 2 || (type !== "flipUpDown" && type !== "flipLeftRight"))
                    fail(`matrixOperation needs ["flipUpDown" or "flipLeftRight", range], e.g. "args": ["flipUpDown", "A2:C9"].`);
                const { file, rg } = rangeArg("matrixOperation", args[1], sheet, "a range");
                checkWritable(file, rg, "write");
                const d = file.data || [];
                for (let r = rg.row[0]; r <= rg.row[1]; r++)
                    for (let c = rg.column[0]; c <= rg.column[1]; c++) {
                        const cell = d[r] && d[r][c];
                        cell && typeof cell === "object" && cell.f && fail(`${a1Of(r, c)} has a formula; flipping would not adjust its references. Flip a range of plain values.`);
                        cell && typeof cell === "object" && cell.mc && fail(`${rangeText(rg)} has merged cells; unmerge them first.`)
                    }
                onSheet(file, () => api.matrixOperation(type, { range: { row: rg.row.slice(), column: rg.column.slice() } }));
                return { sheet: file.name, changed: rangeText(rg), type }
            },
            summary: (args, res) => (args[0] === "flipLeftRight" ? "Flipped left to right " : "Flipped upside down ") + (res ? res.changed : args[1] || "")
        },
    };
    const has = m => typeof m === "string" && Object.prototype.hasOwnProperty.call(METHODS, m);

    function callSheetApi(args) {
        const method = args.method;
        if (!has(method))
            fail(`"${method}" is not allowed. Allowed methods: ${Object.keys(METHODS).join(", ")}.`);
        const list = args.args == null ? [] : args.args;
        Array.isArray(list) || fail(`args must be an array, e.g. [] or ["A500"].`);
        return { method, ...METHODS[method].run(list, args.sheet) }
    }

    function summary(name, args, done) {
        if (name !== "call_sheet_api")
            return null;
        const m = has(args.method) ? METHODS[args.method] : null;
        const list = Array.isArray(args.args) ? args.args : [];
        if (!done)
            return "Running " + (m ? args.method : "an API call");
        if (!done.ok || !m)
            return "API call " + (typeof args.method === "string" ? args.method : "");
        try {
            return m.summary(list, done.result)
        } catch (e) {
            return "Ran " + args.method
        }
    }

    return { handlers: { call_sheet_api: callSheetApi }, summary, methods: Object.keys(METHODS) }
}
