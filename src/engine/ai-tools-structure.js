// AI assistant tools, group "structure" (prompt.txt session 5): insert, delete, hide/show,
// resize, freeze and group rows or columns. Registered by engine/ai-tools.js, which passes
// the shared helpers in (kit), so this file does not import ai-tools.js.
//
// Undo: insert/delete/hide/show/group use the engine's own undo entries; set_size records a
// "resize" entry itself (setRowHeight/setColumnWidth record none). Freezing is not on the undo
// stack (as in Excel).
import { settings } from "../modules/001-Sl.config.js";
import { store } from "../modules/002-Ze.store.js";
import { sheetPosition } from "../modules/013-Et.store-getters.js";
import { lsDeepCopyObject } from "../modules/026-Kt.flowdata-control.js";
import { yl, Xd } from "../modules/033-dr.js";
import { Ct, redrawGrid } from "../modules/063-Gt.refresh-undo.js";
import { server } from "../modules/065-Jt.server-sync.js";
import { Wc as api } from "../modules/092-pa.js";
import { ol, outlineApi } from "../modules/125-outline.js";
import { parseLines, linesText, spansText, parseA1 } from "./ai-args.js";

const NOUN = { rows: ["row", "rows"], columns: ["column", "columns"] };

export function structureTools(kit) {
    const { fail, findSheet, sheetSize, onSheet } = kit;

    function count(type, span) {
        return span[1] - span[0] + 1
    }

    function lines(type, span) {
        const n = count(type, span);
        return NOUN[type][n === 1 ? 0 : 1] + " " + linesText(type, span)
    }

    // sheet + rows/columns from the arguments; checked against the sheet size
    function target(args, field = "range") {
        const file = findSheet(args.sheet);
        const span = parseLines(args.type, args[field]);
        if (!span)
            fail(`${field} "${args[field]}" does not name ${args.type}. Use ${args.type === "rows" ? '"5" or "5:7"' : '"C" or "C:E"'}.`);
        const size = sheetSize(file), max = args.type === "rows" ? size.rows : size.cols;
        if (span[1] >= max)
            fail(`${linesText(args.type, span)} is outside sheet "${file.name}", which has ${max} ${args.type}.`);
        return { file, span, max }
    }

    // read-only mode and sheet protection (Excel's flags: insertRows, deleteColumns, formatRows, ...)
    function checkAllowed(file, flag, what) {
        if (settings.allowEdit === false)
            fail("The workbook is read-only.");
        const auth = file.config && file.config.authority;
        if (auth && auth.sheet == 1 && !(auth[flag] == 1 || auth[flag] == null))
            fail(`Sheet "${file.name}" is protected: ${what} is not allowed.`)
    }

    const order = file => sheetPosition(file.index);
    const flagOf = (type, verb) => verb + (type === "rows" ? "Rows" : "Columns");

    function insertRowsColumns(args) {
        const file = findSheet(args.sheet);
        const span = parseLines(args.type, args.at);
        if (!span || span[0] !== span[1])
            fail(`at "${args.at}" must be one ${NOUN[args.type][0]}: ${args.type === "rows" ? 'a row number such as "5"' : 'a column letter such as "C"'}.`);
        const size = sheetSize(file), max = args.type === "rows" ? size.rows : size.cols;
        if (span[0] >= max)
            fail(`${linesText(args.type, span)} is outside sheet "${file.name}", which has ${max} ${args.type}.`);
        checkAllowed(file, flagOf(args.type, "insert"), "inserting " + args.type);
        const n = args.count == null ? 1 : args.count;
        const after = args.position === "after";
        const at = span[0];
        onSheet(file, () => {
            const opts = { number: n, order: order(file) };
            args.type === "rows"
                ? (after ? api.insertRowBottom(at, opts) : api.insertRow(at, opts))
                : (after ? api.insertColumnRight(at, opts) : api.insertColumn(at, opts))
        });
        const now = sheetSize(file);
        if ((args.type === "rows" ? now.rows : now.cols) !== max + n)
            fail(`The ${args.type} were not inserted.`);
        const first = after ? at + 1 : at;
        return { sheet: file.name, inserted: linesText(args.type, [first, first + n - 1]), count: n }
    }

    function deleteRowsColumns(args) {
        const { file, span, max } = target(args);
        if (span[0] === 0 && span[1] === max - 1)
            fail(`Deleting every ${NOUN[args.type][0]} of "${file.name}" is not possible; leave at least one.`);
        checkAllowed(file, flagOf(args.type, "delete"), "deleting " + args.type);
        onSheet(file, () => args.type === "rows"
            ? api.deleteRow(span[0], span[1], { order: order(file) })
            : api.deleteColumn(span[0], span[1], { order: order(file) }));
        const now = sheetSize(file);
        if ((args.type === "rows" ? now.rows : now.cols) !== max - count(args.type, span))
            fail(`The ${args.type} were not deleted.`);
        return { sheet: file.name, deleted: linesText(args.type, span), count: count(args.type, span) }
    }

    function hideShowRowsColumns(args) {
        const { file, span } = target(args);
        checkAllowed(file, flagOf(args.type, "format"), (args.action === "hide" ? "hiding " : "showing ") + args.type);
        const hide = args.action === "hide";
        // which lines are hidden now: the model cannot see that, so the result says what changed
        const now = (file.config || {})[args.type === "rows" ? "rowhidden" : "colhidden"] || {};
        const todo = [], already = [];
        for (let i = span[0]; i <= span[1]; i++)
            ((now[i] != null) === hide ? already : todo).push(i);
        todo.length && onSheet(file, () => {
            const o = { order: order(file) };
            args.type === "rows"
                ? (hide ? api.hideRow(span[0], span[1], o) : api.showRow(span[0], span[1], o))
                : (hide ? api.hideColumn(span[0], span[1], o) : api.showColumn(span[0], span[1], o))
        });
        const r = { sheet: file.name };
        todo.length && (r[hide ? "hidden" : "shown"] = spansText(args.type, todo).join(", "));
        already.length && (r[hide ? "alreadyHidden" : "alreadyShown"] = spansText(args.type, already).join(", "));
        todo.length || (r.changed = false);
        return r
    }

    function setSize(args) {
        const { file, span } = target(args);
        const auto = args.auto === true;
        if (auto === (args.size != null))
            fail("Give either size (pixels) or auto: true, not both and not neither.");
        checkAllowed(file, flagOf(args.type, "format"), "resizing " + args.type);
        const rows = args.type === "rows", key = rows ? "rowlen" : "columnlen", custom = rows ? "customHeight" : "customWidth";
        let sizes = null;
        onSheet(file, () => {
            const before = lsDeepCopyObject(file.config || {});
            let after = lsDeepCopyObject(before);
            after[key] == null && (after[key] = {});
            after[custom] == null && (after[custom] = {});
            if (!auto)
                for (let i = span[0]; i <= span[1]; i++)
                    after[key][i] = args.size, after[custom][i] = 1;
            else if (rows) {
                // the engine's own row-height measuring (wrapped text, font sizes)
                for (let i = span[0]; i <= span[1]; i++)
                    delete after[custom][i], delete after[key][i];
                after = yl(store.flowdata, span[0], span[1], after)
            } else
                for (let i = span[0]; i <= span[1]; i++) {
                    const w = Xd(store.flowdata, i, store.flowdata.length);
                    delete after[custom][i];
                    w > 0 ? after[key][i] = Math.min(Math.ceil(w) + 6, 1000) : delete after[key][i]
                }
            if (store.clearjfundo) {
                store.jfundo.length = 0;
                // the engine's resize entry (also restores images, which do not change here)
                store.jfredo.push({ type: "resize", ctrlType: rows ? "resizeR" : "resizeC", sheetIndex: file.index, config: before, curconfig: after, images: file.images, curImages: file.images })
            }
            file.config = after;
            server.saveParam("cg", file.index, after[key], { k: key });
            store.config = after;
            Ct(store.flowdata.length, store.flowdata[0].length);
            redrawGrid();
            sizes = auto ? "auto" : args.size
        });
        return { sheet: file.name, resized: linesText(args.type, span), size: sizes }
    }

    function freezePanes(args) {
        const file = findSheet(args.sheet);
        let rows = 0, cols = 0;
        if (args.at != null) {
            if (args.mode != null || args.rows != null || args.columns != null)
                fail("Give either at, or mode with rows/columns, not both.");
            const rg = parseA1(args.at);
            if (!rg || !rg.row || !rg.column || rg.row[0] !== rg.row[1] || rg.column[0] !== rg.column[1])
                fail(`at "${args.at}" must be one cell such as "B3" (freezes the rows above it and the columns left of it).`);
            rows = rg.row[0], cols = rg.column[0]
        } else {
            if (args.mode == null)
                fail("Give mode (none, rows, columns or both), or at (a cell such as \"B3\").");
            if (args.mode === "rows" || args.mode === "both") rows = args.rows == null ? 1 : args.rows;
            if (args.mode === "columns" || args.mode === "both") cols = args.columns == null ? 1 : args.columns;
            if ((args.mode === "none" && (args.rows || args.columns)) || (args.mode === "rows" && args.columns) || (args.mode === "columns" && args.rows))
                fail(`mode "${args.mode}" does not match the rows/columns given.`)
        }
        const size = sheetSize(file);
        if (rows >= size.rows || cols >= size.cols)
            fail(`Cannot freeze ${rows} rows and ${cols} columns of "${file.name}" (${size.rows} rows, ${size.cols} columns).`);
        if (settings.allowEdit === false)
            fail("The workbook is read-only.");
        onSheet(file, () => {
            const o = order(file);
            // freezing starts from the top-left of the view: scroll there first
            const main = document.getElementById("luckysheet-cell-main");
            main && (main.scrollTop = 0, main.scrollLeft = 0);
            if (!rows && !cols)
                api.cancelFrozen(o);
            else if (rows && cols)
                api.setBothFrozen(true, { range: { row_focus: rows - 1, column_focus: cols - 1 }, order: o });
            else if (rows)
                api.setHorizontalFrozen(true, { range: { row_focus: rows - 1, column_focus: 0 }, order: o });
            else
                api.setVerticalFrozen(true, { range: { row_focus: 0, column_focus: cols - 1 }, order: o })
        });
        return { sheet: file.name, frozen: { rows, columns: cols } }
    }

    function groupRowsColumns(args) {
        const { file, span } = target(args);
        checkAllowed(file, flagOf(args.type, "format"), "grouping " + args.type);
        ol();
        const r = outlineApi.aiRun(args.action, args.type, span[0], span[1], { order: order(file) });
        if (!r.ok)
            fail(r.error);
        return { sheet: file.name, action: args.action, [args.type]: linesText(args.type, span) }
    }

    const handlers = {
        insert_rows_columns: insertRowsColumns,
        delete_rows_columns: deleteRowsColumns,
        hide_show_rows_columns: hideShowRowsColumns,
        set_size: setSize,
        freeze: freezePanes,
        group_rows_columns: groupRowsColumns
    };

    // panel text: running (done undefined) and finished ({ ok, result })
    function summary(name, args, done, prefix) {
        const t = args.type === "rows" || args.type === "columns" ? args.type : "rows";
        const res = done && done.ok ? done.result : null;
        const span = parseLines(t, args.range || args.at || "");
        const what = span ? lines(t, span) : (args.range || args.at || "");
        const p = res ? prefix(res.sheet) : "";
        switch (name) {
            case "insert_rows_columns": {
                const n = args.count == null ? 1 : args.count, noun = NOUN[t][n === 1 ? 0 : 1];
                const rel = t === "rows" ? (args.position === "after" ? "below" : "above") : (args.position === "after" ? "right of" : "left of");
                return (res ? "Inserted " : done ? "Insert " : "Inserting ") + `${n} ${noun} ${rel} ${p}${span ? linesText(t, span) : args.at}`
            }
            case "delete_rows_columns":
                return (res ? "Deleted " : done ? "Delete " : "Deleting ") + p + what;
            case "hide_show_rows_columns": {
                const hide = args.action === "hide", word = hide ? "hidden" : "shown";
                if (res && res.changed === false)
                    return "Already " + word + ": " + p + what;
                const already = res && (res.alreadyHidden || res.alreadyShown);
                return (res ? (hide ? "Hid " : "Showed ") : done ? (hide ? "Hide " : "Show ") : (hide ? "Hiding " : "Showing ")) + p + what
                    + (already ? " (" + already + " already " + word + ")" : "")
            }
            case "set_size":
                return res ? (res.size === "auto" ? "Auto-fit " + p + what : `Set ${p}${what} to ${res.size} px`) : (done ? "Resize " : "Resizing ") + what;
            case "freeze": {
                if (!res)
                    return done ? "Freeze panes" : "Freezing panes";
                const f = res.frozen, parts = [];
                f.rows && parts.push(f.rows === 1 ? "the top row" : f.rows + " rows");
                f.columns && parts.push(f.columns === 1 ? "the first column" : f.columns + " columns");
                return parts.length ? "Froze " + parts.join(" and ") + (p ? " on " + res.sheet : "") : "Unfroze panes" + (p ? " on " + res.sheet : "")
            }
            case "group_rows_columns": {
                const verb = { group: ["Grouped", "Grouping"], ungroup: ["Ungrouped", "Ungrouping"], collapse: ["Collapsed", "Collapsing"], expand: ["Expanded", "Expanding"] }[args.action] || ["Changed", "Changing"];
                return (res ? verb[0] + " " : done ? args.action + " " : verb[1] + " ") + p + what
            }
        }
        return null
    }

    // text for the confirm card of destructive tools
    function confirmText(name, args) {
        if (name !== "delete_rows_columns")
            return null;
        const t = args.type === "rows" ? "rows" : "columns";
        const span = parseLines(t, args.range || "");
        return {
            title: "Delete " + (span ? lines(t, span) : args.range) + (args.sheet ? " on " + args.sheet : "") + "?",
            detail: "Everything in them is removed. Ctrl+Z undoes it.",
            applyLabel: "Delete"
        }
    }

    return { handlers, summary, confirmText }
}
