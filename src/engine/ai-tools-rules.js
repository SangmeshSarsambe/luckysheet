// AI assistant tools, group "rules" (prompt.txt session 7): conditional formatting and data
// validation. Registered by engine/ai-tools.js, which passes the shared helpers in (kit), so this
// file does not import ai-tools.js. Borders are part of format_range (core, ai-tools.js).
//
// The engine's API methods for these (setRangeConditionalFormatDefault, setDataVerification, ...)
// show tooltips/dialogs on bad input, copy the whole workbook for undo and have bugs (the
// duplicate rule is always refused, deleting a rule saves an undefined variable). So the rules are
// built here, in the shapes 067-mr.condition-format.js and 046-pr.data-verification.js read, and
// stored with the engine's own undo entries:
//   conditional formats  "updateCF" (historyRules/currentRules of the one sheet, plus sheetIndex
//                        so undo shows that sheet like the other entries do)
//   data validation      "updateDataVerification" through dataVerificationCtrl.ref; checkboxes
//                        first write their TRUE/FALSE values with setRangeValue (a datachange);
//                        runTool batches the two into one undo step.
import { settings } from "../modules/001-Sl.config.js";
import { store } from "../modules/002-Ze.store.js";
import { sheetPosition } from "../modules/013-Et.store-getters.js";
import { lsDeepCopyObject } from "../modules/026-Kt.flowdata-control.js";
import { dataVerificationCtrl, pr as initVerification } from "../modules/046-pr.data-verification.js";
import { redrawGrid } from "../modules/063-Gt.refresh-undo.js";
import { server } from "../modules/065-Jt.server-sync.js";
import { $e as cf, mr as initCF } from "../modules/067-mr.condition-format.js";
import { formula } from "../modules/078-Ht.formula-engine.js";
import { Wc as api } from "../modules/092-pa.js";
import { rangeText, a1Of, splitSheet, parseA1, isColor } from "./ai-args.js";

const MAX_CELLS = 20000, MAX_LIST = 200;
// Excel's default highlight: light red fill, dark red text (also the engine dialog's default)
const DEFAULT_STYLE = { textColor: "#9c0006", cellColor: "#ffc7ce" };
// the engine's defaults; its colour scales list the HIGHEST value's colour first
const SCALE_DEFAULT = ["rgb(248, 105, 107)", "rgb(255, 235, 132)", "rgb(99, 190, 123)"];   // low -> high
const BAR_DEFAULT = "#638ec6";
const CONDITION = { greater_than: "greaterThan", less_than: "lessThan", equal: "equal", between: "betweenness", text_contains: "textContains", duplicate: "duplicateValue", top_n: "top10", bottom_n: "last10", formula: "formula" };

export function rulesTools(kit) {
    const { fail, findSheet, target, sheetSize, sheetReader, cellValue, onSheet, checkInside, checkWritable, cellCount, growFor } = kit;

    const plain = rg => ({ row: rg.row.slice(), column: rg.column.slice() });
    const clone = x => x == null ? x : JSON.parse(JSON.stringify(x));
    const overlaps = (a, b) => !(a.row[1] < b.row[0] || a.row[0] > b.row[1] || a.column[1] < b.column[0] || a.column[0] > b.column[1]);

    // whole rows/columns -> the sheet's full extent; checked against the sheet size and MAX_CELLS
    // grow: cell ranges past the last row/column add what is missing (as write_range does)
    function fullTarget(args, grow) {
        const { file, rg: parsed } = target(args);
        const size = sheetSize(file);
        const rg = { row: parsed.row || [0, Math.max(size.rows - 1, 0)], column: parsed.column || [0, Math.max(size.cols - 1, 0)] };
        if (cellCount(rg) > MAX_CELLS)
            fail(`${rangeText(rg)} has ${cellCount(rg)} cells; use a range of at most ${MAX_CELLS} cells (only the rows in use).`);
        const added = grow && parsed.row && parsed.column ? growFor(file, rg) : {};
        checkInside(file, rg);
        return { file, rg, added }
    }

    const hex = c => /^#[0-9a-f]{3}$/i.test(c) ? "#" + c.slice(1).split("").map(x => x + x).join("") : c;
    function rgbOf(c) {
        const h = hex(c).slice(1);
        return `rgb(${parseInt(h.slice(0, 2), 16)}, ${parseInt(h.slice(2, 4), 16)}, ${parseInt(h.slice(4, 6), 16)})`
    }
    function checkColor(name, v) {
        if (!isColor(v) || !/^#/.test(v))
            fail(`${name} must be a colour like "#ff0000", not ${JSON.stringify(v)}.`);
        return hex(v).toLowerCase()
    }

    // ------------------------------------------------------------------ conditional_format

    function numberArg(v, name, rule) {
        const n = typeof v === "number" ? v : typeof v === "string" && v.trim() !== "" && isFinite(+v) ? +v : NaN;
        if (!isFinite(n))
            fail(`${rule} needs ${name} as a number, not ${JSON.stringify(v)}.`);
        return n
    }

    // the engine's rule object for the arguments
    function buildRule(args, rg) {
        const rule = args.rule, cellrange = [plain(rg)];
        if (rule === "color_scale" || rule === "data_bar") {
            const colors = (args.colors || []).map((c, i) => checkColor(`colors[${i}]`, c));
            if (rule === "color_scale") {
                if (colors.length && (colors.length < 2 || colors.length > 3))
                    fail("color_scale takes 2 or 3 colours, lowest value first, e.g. [\"#f8696b\",\"#ffeb84\",\"#63be7b\"].");
                const low2high = colors.length ? colors.map(rgbOf) : SCALE_DEFAULT;
                return { type: "colorGradation", cellrange, format: low2high.slice().reverse() }
            }
            if (colors.length > 1)
                fail("data_bar takes one colour.");
            return { type: "dataBar", cellrange, format: [colors[0] || BAR_DEFAULT, "#ffffff"] }
        }
        if (args.colors)
            fail(`colors is only for color_scale and data_bar; use style for ${rule}.`);
        let format = DEFAULT_STYLE;
        if (args.style) {
            const s = args.style;
            if (s.fontColor == null && s.bgColor == null)
                fail("style is empty: give fontColor and/or bgColor.");
            format = { textColor: s.fontColor != null ? checkColor("style.fontColor", s.fontColor) : null, cellColor: s.bgColor != null ? checkColor("style.bgColor", s.bgColor) : null }
        }
        let value;
        switch (rule) {
            case "greater_than":
            case "less_than":
                value = [numberArg(args.value, "value", rule)];
                break;
            case "between": {
                const a = numberArg(args.value, "value", rule), b = numberArg(args.value2, "value2", rule);
                value = [Math.min(a, b), Math.max(a, b)];
                break
            }
            case "equal":
                if (args.value == null || args.value === "")
                    fail("equal needs value (a number or a text).");
                value = [typeof args.value === "string" && args.value.trim() !== "" && isFinite(+args.value) ? +args.value : args.value];
                break;
            case "text_contains":
                if (args.value == null || String(args.value) === "")
                    fail("text_contains needs value (the text to look for).");
                value = [String(args.value)];
                break;
            case "duplicate":
                value = ["0"];
                break;
            case "top_n":
            case "bottom_n": {
                const n = args.value == null ? 10 : numberArg(args.value, "value", rule);
                if (n !== Math.floor(n) || n < 1 || n > 1000)
                    fail(`${rule} needs value as a whole number from 1 to 1000 (how many cells).`);
                value = [n];
                break
            }
            case "formula": {
                let f = args.formula == null ? "" : String(args.formula).trim();
                if (!f || f === "=")
                    fail('formula needs formula, e.g. "=$D2=\\"Late\\"" (written for the top-left cell of range).');
                f[0] !== "=" && (f = "=" + f);
                value = [f];
                break
            }
            default:
                fail(`Unknown rule "${rule}".`)
        }
        return { type: "default", cellrange, format, conditionName: CONDITION[rule], conditionRange: [], conditionValue: value }
    }

    // replace a sheet's rules, with the engine's "updateCF" undo entry
    function setRules(file, rules) {
        const before = clone(file.luckysheet_conditionformat_save || []), after = clone(rules);
        onSheet(file, () => {
            file.luckysheet_conditionformat_save = rules;
            if (store.clearjfundo) {
                store.jfundo.length = 0;
                store.jfredo.push({
                    type: "updateCF", sheetIndex: file.index,
                    data: { historyRules: [{ sheetIndex: file.index, luckysheet_conditionformat_save: before }], currentRules: [{ sheetIndex: file.index, luckysheet_conditionformat_save: after }] }
                })
            }
            server.allowUpdate && server.saveParam("all", file.index, rules, { k: "luckysheet_conditionformat_save" });
            window.markConditionalFormatDirty && window.markConditionalFormatDirty(file.index);
            setTimeout(redrawGrid, 1)
        })
    }

    // how many cells one rule colours now (the engine's own computation)
    function matches(file, rule) {
        try {
            return onSheet(file, () => Object.keys(cf.compute([rule], file.data || []) || {}).length)
        } catch (e) {
            return null
        }
    }

    function conditionalFormat(args) {
        initCF();
        buildRule(args, { row: [0, 0], column: [0, 0] });   // bad arguments fail before any row is added
        const { file, rg, added } = fullTarget(args, true);
        checkWritable(file, rg, "format");
        const rule = buildRule(args, rg);
        const result = { sheet: file.name, range: rangeText(rg), rule: args.rule, ...added };
        // a formula that errors in the top-left cell colours nothing: say so
        if (rule.conditionName === "formula") {
            let v;
            try { v = onSheet(file, () => formula.execfunction(rule.conditionValue[0])[1]) } catch (e) { v = "#ERROR" }
            typeof v === "string" && /^#[A-Z/0!?]+[!?]?$/i.test(v) && (result.warning = `The formula gives ${v} for ${a1Of(rg.row[0], rg.column[0])}; check it.`)
        }
        setRules(file, (file.luckysheet_conditionformat_save || []).concat([rule]));
        const n = matches(file, rule);
        n != null && (result.cells = n);
        result.rulesOnSheet = file.luckysheet_conditionformat_save.length;
        return result
    }

    const KIND = { dataBar: "data_bar", colorGradation: "color_scale", icons: "icons" };
    const NAME = Object.fromEntries(Object.entries(CONDITION).map(([k, v]) => [v, k]));

    function removeConditionalFormat(args) {
        initCF();
        let file, rg = null;
        if (args.range)
            ({ file, rg } = fullTarget(args));
        else
            file = findSheet(args.sheet);
        const all = file.luckysheet_conditionformat_save || [];
        const valid = x => x && x.row && x.column;
        const hit = r => !rg || (r.cellrange || []).some(x => valid(x) && overlaps(x, rg));
        const touched = all.filter(hit);
        if (!touched.length)
            return { sheet: file.name, changed: false, note: rg ? `No conditional formatting applies to ${rangeText(rg)}.` : "The sheet has no conditional formatting." };
        checkWritable(file, rg || { row: [0, 0], column: [0, 0] }, "format");
        // like Excel's "clear rules from selected cells": a rule that also covers other cells keeps them
        const next = [], lines = [];
        let removed = 0, trimmed = 0;
        for (const r of all) {
            if (!hit(r)) { next.push(r); continue }
            const kept = rg ? trimRule(file, r, rg) : [];
            next.push(...kept);
            const name = (KIND[r.type] || NAME[r.conditionName] || r.conditionName || r.type) + " " + (r.cellrange || []).filter(valid).map(rangeText).join(",");
            if (kept.length) {
                trimmed++;
                lines.push(name + " (kept on " + kept.flatMap(k => k.cellrange.map(rangeText)).join(",") + ")")
            } else {
                removed++;
                lines.push(name)
            }
        }
        setRules(file, next);
        const out = { sheet: file.name, removed, rules: lines.slice(0, 10) };
        trimmed && (out.trimmed = trimmed);
        return out
    }

    // area x without the cells of rg (x overlaps rg): up to 4 rectangles
    function minus(x, rg) {
        const out = [];
        x.row[0] < rg.row[0] && out.push({ row: [x.row[0], rg.row[0] - 1], column: x.column.slice() });
        x.row[1] > rg.row[1] && out.push({ row: [rg.row[1] + 1, x.row[1]], column: x.column.slice() });
        const r0 = Math.max(x.row[0], rg.row[0]), r1 = Math.min(x.row[1], rg.row[1]);
        x.column[0] < rg.column[0] && out.push({ row: [r0, r1], column: [x.column[0], rg.column[0] - 1] });
        x.column[1] > rg.column[1] && out.push({ row: [r0, r1], column: [rg.column[1] + 1, x.column[1]] });
        return out
    }

    // the formula of a rule, moved from one area's top-left cell by dr rows and dc columns
    function shiftFormula(file, f, dr, dc) {
        const eq = String(f)[0] === "=";
        let t = eq ? String(f) : "=" + f;
        onSheet(file, () => {
            dr > 0 && (t = "=" + formula.functionCopy(t, "down", dr));
            dc > 0 && (t = "=" + formula.functionCopy(t, "right", dc))
        });
        return eq ? t : t.slice(1)
    }

    // what is left of rule r outside rg (0 or more rules). The engine applies a formula rule
    // from the top-left cell of each area, so each cut piece gets its own, shifted formula.
    function trimRule(file, r, rg) {
        const areas = (r.cellrange || []).filter(x => x && x.row && x.column);
        const keep = areas.filter(x => !overlaps(x, rg));
        if (r.conditionName !== "formula") {
            const left = areas.flatMap(x => overlaps(x, rg) ? minus(x, rg) : [plain(x)]);
            return left.length ? [{ ...clone(r), cellrange: left }] : []
        }
        const out = keep.length ? [{ ...clone(r), cellrange: keep.map(plain) }] : [];
        for (const x of areas.filter(x => overlaps(x, rg)))
            for (const p of minus(x, rg)) {
                const cv = clone(r.conditionValue) || [];
                cv[0] = shiftFormula(file, cv[0], p.row[0] - x.row[0], p.column[0] - x.column[0]);
                out.push({ ...clone(r), cellrange: [p], conditionValue: cv })
            }
        return out
    }

    // ------------------------------------------------------------------ data_validation

    function checkProtected(file) {
        if (settings.allowEdit === false)
            fail("The workbook is read-only.");
        const auth = file.config && file.config.authority;
        if (auth && auth.sheet == 1)
            fail(`Sheet "${file.name}" is protected: data validation cannot be changed.`)
    }

    function limits(args, kind) {
        const has = v => v != null && v !== "";
        if (!has(args.min) && !has(args.max))
            fail(`${kind} needs min and/or max.`);
        let min = args.min, max = args.max;
        if (kind === "date") {
            const day = (v, name) => {
                const s = String(v).trim().replace(/\//g, "-");
                const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(s);
                const d = m && new Date(+m[1], +m[2] - 1, +m[3]);
                if (!d || d.getMonth() !== +m[2] - 1 || d.getDate() !== +m[3])
                    fail(`${name} must be a date as yyyy-mm-dd, not ${JSON.stringify(v)}.`);
                return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`
            };
            has(min) && (min = day(min, "min"));
            has(max) && (max = day(max, "max"));
            if (has(min) && has(max) && min > max)
                fail(`min (${min}) is after max (${max}).`);
            return has(min) && has(max) ? { type2: "bw", value1: min, value2: max } : has(min) ? { type2: "nbf", value1: min, value2: "" } : { type2: "naf", value1: max, value2: "" }
        }
        const num = (v, name) => {
            const n = typeof v === "number" ? v : String(v).trim() !== "" && isFinite(+v) ? +v : NaN;
            if (!isFinite(n))
                fail(`${name} must be a number, not ${JSON.stringify(v)}.`);
            if (kind === "text_length" && (n < 0 || n !== Math.floor(n)))
                fail(`${name} must be a whole number of characters, not ${n}.`);
            return n
        };
        has(min) && (min = num(min, "min"));
        has(max) && (max = num(max, "max"));
        if (has(min) && has(max) && min > max)
            fail(`min (${min}) is greater than max (${max}).`);
        return has(min) && has(max) ? { type2: "bw", value1: String(min), value2: String(max) } : has(min) ? { type2: "gte", value1: String(min), value2: "" } : { type2: "lte", value1: String(max), value2: "" }
    }

    // the engine's validation item for the arguments (not checkbox)
    function buildItem(args, file) {
        const t = args.type;
        const base = { checked: false, remote: false, prohibitInput: args.reject !== false, hintShow: !!args.message, hintText: args.message || "" };
        if (t === "list") {
            if (!!args.values === !!args.source)
                fail("list needs values (the choices) or source (a range holding them), not both.");
            if (args.values) {
                const vals = args.values.map(v => String(v).trim()).filter(v => v !== "");
                if (!vals.length)
                    fail("values is empty: give the choices, e.g. [\"Open\",\"Closed\"].");
                if (vals.length > MAX_LIST)
                    fail(`Give at most ${MAX_LIST} values, or put them in cells and use source.`);
                const comma = vals.find(v => v.includes(","));
                if (comma)
                    fail(`List values cannot contain commas ("${comma}"). Put them in cells and use source.`);
                return { type: "dropdown", type2: null, value1: [...new Set(vals)].join(","), value2: "", ...base }
            }
            const sp = splitSheet(args.source), src = parseA1(sp.range);
            if (!src || !src.row || !src.column)
                fail(`source "${args.source}" must be a cell range such as "H2:H10" or "Lists!A1:A5".`);
            const srcFile = findSheet(sp.sheet || file.name);
            const name = /^[A-Za-z_][A-Za-z0-9_.]*$/.test(srcFile.name) ? srcFile.name : "'" + String(srcFile.name).replace(/'/g, "''") + "'";
            return { type: "dropdown", type2: null, value1: (srcFile === file ? "" : name + "!") + rangeText(src), value2: "", ...base }
        }
        if (t === "number")
            return { type: args.integer ? "number_integer" : "number", ...limits(args, "number"), ...base };
        if (t === "text_length")
            return { type: "text_length", ...limits(args, "text_length"), ...base };
        if (t === "date")
            return { type: "date", ...limits(args, "date"), ...base };
        fail(`Unknown type "${t}".`)
    }

    function checkExtra(args) {
        const extra = { list: ["values", "source"], number: ["min", "max", "integer"], date: ["min", "max"], text_length: ["min", "max"], checkbox: ["values"], none: [] }[args.type] || [];
        const wrong = ["values", "source", "min", "max", "integer"].filter(k => args[k] !== undefined && !extra.includes(k));
        if (wrong.length)
            fail(`${wrong.join(", ")} ${wrong.length === 1 ? "is" : "are"} not used by type ${args.type}.`)
    }

    function dataValidation(args) {
        initVerification();
        checkExtra(args);
        const file0 = target(args).file;
        checkProtected(file0);
        args.type !== "none" && args.type !== "checkbox" && buildItem(args, file0);   // bad arguments fail before any row is added
        const { file, rg, added } = fullTarget(args, args.type !== "none");
        const old = file.dataVerification || {};
        const next = lsDeepCopyObject(old);
        const keys = [];
        for (let r = rg.row[0]; r <= rg.row[1]; r++)
            for (let c = rg.column[0]; c <= rg.column[1]; c++)
                keys.push(r + "_" + c);
        const replaced = keys.filter(k => old[k] != null).length;
        const result = { sheet: file.name, range: rangeText(rg), type: args.type, ...added };
        if (args.type === "none") {
            if (!replaced)
                return { ...result, changed: false, note: "Those cells have no data validation." };
            keys.forEach(k => delete next[k]);
            onSheet(file, () => dataVerificationCtrl.ref(lsDeepCopyObject(old), next, file.index));
            return { ...result, removed: replaced }
        }
        const rd = sheetReader(file);
        if (args.type === "checkbox") {
            const vals = args.values || ["TRUE", "FALSE"];
            if (vals.length !== 2 || vals.some(v => String(v).trim() === "") || String(vals[0]).toUpperCase() === String(vals[1]).toUpperCase())
                fail("checkbox values must be two different texts: [checked, unchecked], e.g. [\"Yes\",\"No\"].");
            const [on, off] = vals.map(String);
            const grid = [];
            let writes = 0;
            for (let r = rg.row[0]; r <= rg.row[1]; r++) {
                const row = [];
                for (let c = rg.column[0]; c <= rg.column[1]; c++) {
                    const raw = rd.raw(r, c), v = cellValue(raw, 1000);
                    if (raw && typeof raw === "object" && raw.f)
                        fail(`${a1Of(r, c)} holds a formula; checkbox cells must be empty or ${on}/${off}.`);
                    const s = v == null ? null : String(v).toUpperCase();
                    if (s != null && s !== on.toUpperCase() && s !== off.toUpperCase())
                        fail(`${a1Of(r, c)} holds ${JSON.stringify(v)}; checkbox cells must be empty or ${on}/${off}. Clear them first or pick other cells.`);
                    s == null && writes++;
                    row.push(s === on.toUpperCase() ? on : off)
                }
                grid.push(row)
            }
            checkWritable(file, rg, "write");
            const base = { type: "checkbox", type2: null, value1: on, value2: off, remote: false, prohibitInput: false, hintShow: !!args.message, hintText: args.message || "" };
            let checked = 0;
            keys.forEach((k, i) => {
                const isOn = grid[Math.floor(i / grid[0].length)][i % grid[0].length] === on;
                isOn && checked++;
                next[k] = { ...base, checked: isOn }
            });
            onSheet(file, () => {
                writes && api.setRangeValue(grid, { range: plain(rg), order: sheetPosition(file.index) });
                dataVerificationCtrl.ref(lsDeepCopyObject(old), next, file.index)
            });
            return { ...result, cells: keys.length, checked, ...(replaced ? { replaced } : {}) }
        }
        const item = buildItem(args, file);
        keys.forEach(k => next[k] = { ...item });
        // values already there that the rule refuses
        let invalid = 0, first = null;
        for (let r = rg.row[0]; r <= rg.row[1]; r++)
            for (let c = rg.column[0]; c <= rg.column[1]; c++) {
                const v = cellValue(rd.raw(r, c), 1000);
                if (v == null) continue;
                let ok = true;
                try { ok = dataVerificationCtrl.validateCellData(typeof v === "boolean" ? String(v).toUpperCase() : v, item) } catch (e) { }
                ok || (invalid++, first || (first = a1Of(r, c)))
            }
        onSheet(file, () => dataVerificationCtrl.ref(lsDeepCopyObject(old), next, file.index));
        result.cells = keys.length;
        replaced && (result.replaced = replaced);
        invalid && (result.invalidValues = invalid, result.firstInvalid = first);
        return result
    }

    const handlers = {
        conditional_format: conditionalFormat,
        remove_conditional_format: removeConditionalFormat,
        data_validation: dataValidation
    };

    // ------------------------------------------------------------------ panel text

    const q = v => typeof v === "number" ? String(v) : JSON.stringify(String(v));
    function ruleText(a) {
        switch (a.rule) {
            case "greater_than": return "> " + a.value;
            case "less_than": return "< " + a.value;
            case "between": return `between ${a.value} and ${a.value2}`;
            case "equal": return "= " + q(a.value);
            case "text_contains": return "containing " + q(a.value);
            case "duplicate": return "duplicates";
            case "top_n": return "top " + (a.value == null ? 10 : a.value);
            case "bottom_n": return "bottom " + (a.value == null ? 10 : a.value);
            case "formula": return "where " + a.formula;
            case "color_scale": return "colour scale";
            case "data_bar": return "data bars";
        }
        return a.rule
    }

    function summary(name, args, done, prefix) {
        const res = done && done.ok ? done.result : null;
        const p = res && res.sheet ? prefix(res.sheet) : "";
        const r = args.range || "";
        switch (name) {
            case "conditional_format": {
                if (!res)
                    return (done ? "Add rule to " : "Adding a rule to ") + r;
                const shade = args.rule === "color_scale" || args.rule === "data_bar";
                return (shade ? `Added ${ruleText(args)} to ` : `Highlighted cells ${ruleText(args)} in `) + p + res.range + (res.cells != null && !shade ? ` (${res.cells} cell${res.cells === 1 ? "" : "s"})` : "")
            }
            case "remove_conditional_format":
                if (!res)
                    return (done ? "Remove" : "Removing") + " conditional formatting" + (r ? " from " + r : "");
                if (res.changed === false)
                    return "No conditional formatting" + (r ? " in " + p + r : "");
                if (res.trimmed && !res.removed)
                    return "Cleared conditional formatting from " + p + r;
                return `Removed ${res.removed} conditional format${res.removed === 1 ? "" : "s"}` + (r ? " from " + p + r : p ? " on " + res.sheet : "") + (res.trimmed ? ` (${res.trimmed} kept on other cells)` : "");
            case "data_validation": {
                if (!res)
                    return (done ? "Set validation on " : "Setting validation on ") + r;
                const at = p + res.range;
                if (res.changed === false)
                    return "No validation to remove in " + at;
                switch (args.type) {
                    case "none": return "Removed validation from " + at;
                    case "list": {
                        const vals = args.values ? args.values.slice(0, 5).join(", ") + (args.values.length > 5 ? ", ..." : "") : args.source;
                        return `Added a dropdown (${vals}) to ${at}`
                    }
                    case "checkbox": return "Added checkboxes to " + at;
                    case "number": return `Allowed ${args.integer ? "whole " : ""}numbers ${limitText(args)} in ${at}`;
                    case "date": return `Allowed dates ${limitText(args)} in ${at}`;
                    case "text_length": return `Allowed text of ${limitText(args)} characters in ${at}`;
                }
                return "Set validation on " + at
            }
        }
        return null
    }

    function limitText(a) {
        const has = v => v != null && v !== "";
        return has(a.min) && has(a.max) ? `${a.min}–${a.max}` : has(a.min) ? "≥ " + a.min : "≤ " + a.max
    }

    return { handlers, summary }
}
