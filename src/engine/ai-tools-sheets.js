// AI assistant tools, group "sheets" (prompt.txt session 8): add, rename, delete, copy, move,
// activate, colour and hide/show sheets. Registered by engine/ai-tools.js, which passes the
// shared helpers in (kit), so this file does not import ai-tools.js.
//
// Undo (one panel turn = one undo step, also with sheets made earlier in the turn):
//   add_sheet      the engine's "addSheet" (setSheetAdd); undo deletes it, redo re-creates it
//                  with the same index, so later entries of the turn still find it
//   copy_sheet     sheetManage.copySheet, but its "copySheet" entry is replaced by an "addSheet"
//                  entry holding the copy: redoing "copySheet" makes a NEW index (and the default
//                  name), and the turn's later entries on the copy would then miss it
//   rename_sheet   the engine's "sheetName" (setSheetName, which also fixes formulas)
//   delete_sheet   the engine's "deleteSheet" (the sheet itself; undo puts it back)
//   set_sheet_color "sheetColor" (written here: setSheetColor cannot remove a colour)
//   move_sheet     "aiSheetOrder" {order, curOrder}  (custom, modules/079-Fo.js)
//   hide_show_sheet "aiSheetHide" {index, hide}      (custom; the engine records none)
//   activate_sheet  nothing (switching sheets is not an edit)
import { settings } from "../modules/001-Sl.config.js";
import { store } from "../modules/002-Ze.store.js";
import { sheetPosition } from "../modules/013-Et.store-getters.js";
import { lsDeepCopyObject } from "../modules/026-Kt.flowdata-control.js";
import { server } from "../modules/065-Jt.server-sync.js";
import { sheetManage } from "../modules/077-gl.sheet-manage.js";
import { Wc as api } from "../modules/092-pa.js";
import { isColor } from "./ai-args.js";

const MAX_NAME = 31;

export function sheetsTools(kit) {
    const { fail, findSheet } = kit;

    const files = () => store.luckysheetfile || [];
    const visible = () => files().filter(f => f.hide != 1);
    const tab = f => $("#luckysheet-sheets-item" + f.index);
    const activeName = () => {
        const f = files()[sheetPosition(store.currentSheetIndex)];
        return f ? f.name : null
    };

    function checkEditable() {
        if (settings.allowEdit === false || store.allowEdit === false)
            fail("The workbook is read-only.");
        if (settings.editMode)
            fail("The workbook is in edit mode; sheets cannot be changed now.")
    }

    // Excel's rules: 1-31 characters, none of : \ / ? * [ ], no ' at either end, unique
    // (ignoring case); `self` may keep its own name in another case
    function checkName(name, self) {
        const n = String(name == null ? "" : name).trim();
        if (!n)
            fail("The sheet name is empty.");
        if (n.length > MAX_NAME)
            fail(`"${n}" has ${n.length} characters; a sheet name has at most ${MAX_NAME}.`);
        if (/[:\\/?*[\]]/.test(n))
            fail(`"${n}" is not a valid sheet name: it cannot contain : \\ / ? * [ or ].`);
        if (/^'|'$/.test(n))
            fail(`"${n}" is not a valid sheet name: it cannot start or end with an apostrophe.`);
        const other = files().find(f => f !== self && String(f.name).toLowerCase() === n.toLowerCase());
        if (other)
            fail(`There is already a sheet named "${other.name}"${other.hide == 1 ? " (hidden)" : ""}.`);
        return n
    }

    function checkPosition(position) {
        if (position == null)
            return null;
        if (!Number.isInteger(position) || position < 1)
            fail(`position must be a whole number from 1 (the first tab), not ${JSON.stringify(position)}.`);
        return position
    }

    // the luckysheetfile index at which a sheet goes to become visible tab number `position`
    // (1-based; past the end = last). `moving` is left out of the count.
    function insertAt(position, moving) {
        const list = files().filter(f => f !== moving);
        const shown = list.filter(f => f.hide != 1);
        if (position == null || position > shown.length)
            return list.length;
        return list.indexOf(shown[position - 1])
    }

    // the visible tab number of a sheet (1-based), or null when it is hidden
    function tabNumber(file) {
        const i = visible().indexOf(file);
        return i < 0 ? null : i + 1
    }

    function record(entry) {
        if (!store.clearjfundo)
            return;
        store.jfundo.length = 0;
        store.jfredo.push(entry)
    }

    // switch back to `index` after an engine call that activated another sheet
    function restoreActive(index) {
        const f = files()[sheetPosition(index)];
        f && f.hide != 1 && store.currentSheetIndex != index && sheetManage.changeSheetExec(index)
    }

    // formulas on other sheets that name the sheet (they break when it is deleted)
    function formulasNaming(file) {
        const name = String(file.name).toLowerCase();
        const plain = name + "!", quoted = "'" + name.replace(/'/g, "''") + "'!";
        let n = 0;
        const check = cell => {
            const f = cell && typeof cell === "object" && cell.f;
            if (typeof f === "string") {
                const low = f.toLowerCase();
                (low.includes(quoted) || low.includes(plain)) && n++
            }
        };
        for (const f of files()) {
            if (f === file)
                continue;
            if (Array.isArray(f.data) && f.data.length) {
                for (const row of f.data)
                    if (row) for (const cell of row) check(cell)
            } else
                for (const x of f.celldata || []) check(x && x.v)
        }
        return n
    }

    // ------------------------------------------------------------------ the tools

    function addSheet(args) {
        checkEditable();
        const name = checkName(args.name);
        checkPosition(args.position);
        const at = insertAt(args.position, null);
        const made = api.setSheetAdd({ sheetObject: { name }, order: at });
        if (!made || made.name !== name)
            fail(`Could not add sheet "${name}".`);
        return { sheet: name, position: tabNumber(made), active: activeName() }
    }

    function renameSheet(args) {
        checkEditable();
        const file = findSheet(args.sheet);
        const name = checkName(args.newName, file);
        const old = file.name;
        if (name === old)
            return { sheet: old, changed: false };
        api.setSheetName(name, { order: sheetPosition(file.index) });
        if (file.name !== name)
            fail(`Could not rename "${old}".`);
        return { sheet: name, oldName: old }
    }

    function deleteSheet(args) {
        checkEditable();
        const file = findSheet(args.sheet);
        if (file.hide != 1 && visible().length <= 1)
            fail(`"${file.name}" is the only visible sheet; a workbook needs at least one. Add or show another sheet first.`);
        const broken = formulasNaming(file);
        const back = store.currentSheetIndex, name = file.name;
        api.setSheetDelete({ order: sheetPosition(file.index) });
        if (sheetManage.hasSheet(file.index))
            fail(`Could not delete "${name}".`);
        // deleting hides the sheet first, which activates its neighbour: go back unless it was active
        back != file.index && restoreActive(back);
        return { deleted: name, active: activeName(), ...(broken ? { brokenFormulas: broken } : {}) }
    }

    function copySheet(args) {
        checkEditable();
        const file = findSheet(args.sheet);
        const name = args.newName != null ? checkName(args.newName) : null;
        checkPosition(args.position);
        const back = store.currentSheetIndex, before = store.jfredo.length;
        sheetManage.copySheet(file.index);
        const copy = files()[sheetPosition(file.index) + 1];
        if (!copy || copy === file || store.currentSheetIndex != copy.index)
            fail(`Could not copy "${file.name}".`);
        // the engine's entry -> an "addSheet" entry for the finished copy (see the top)
        store.jfredo.length > before && store.jfredo[store.jfredo.length - 1].type === "copySheet" && store.jfredo.pop();
        if (name) {
            copy.name = name;
            tab(copy).find(".luckysheet-sheets-item-name").text(name);
            server.saveParam("all", copy.index, name, { k: "name" })
        }
        if (args.position != null) {
            const list = files().filter(f => f !== copy);
            list.splice(insertAt(args.position, copy), 0, copy);
            sheetManage.applySheetOrder(list.map(f => f.index))
        }
        copy.hide = 0;
        record({ type: "addSheet", sheetconfig: lsDeepCopyObject(copy), index: copy.index, currentSheetIndex: back });
        return { sheet: copy.name, copiedFrom: file.name, position: tabNumber(copy), active: activeName() }
    }

    function moveSheet(args) {
        checkEditable();
        const file = findSheet(args.sheet);
        checkPosition(args.position);
        if (file.hide == 1)
            fail(`"${file.name}" is hidden; show it before moving it.`);
        const order = files().map(f => f.index);
        const list = files().filter(f => f !== file);
        list.splice(insertAt(args.position, file), 0, file);
        const curOrder = list.map(f => f.index);
        if (curOrder.every((ix, i) => ix === order[i]))
            return { sheet: file.name, position: tabNumber(file), changed: false };
        sheetManage.applySheetOrder(curOrder);
        record({ type: "aiSheetOrder", order, curOrder });
        return { sheet: file.name, position: tabNumber(file) }
    }

    function activateSheet(args) {
        const file = findSheet(args.sheet);
        if (file.hide == 1)
            fail(`"${file.name}" is hidden; show it with hide_show_sheet instead (that also activates it).`);
        if (store.currentSheetIndex == file.index)
            return { sheet: file.name, changed: false };
        sheetManage.changeSheetExec(file.index);
        return { sheet: file.name }
    }

    function setSheetColor(args) {
        checkEditable();
        const file = findSheet(args.sheet);
        const color = args.color == null || args.color === "" ? null : args.color;
        if (color != null && (!isColor(color) || !/^#/.test(color)))
            fail(`color must be a colour like "#ff0000" (or null to remove it), not ${JSON.stringify(args.color)}.`);
        const old = file.color == null || file.color === "" ? null : file.color;
        if (old === color)
            return { sheet: file.name, color, changed: false };
        file.color = color;
        const t = tab(file);
        t.find(".luckysheet-sheets-item-color").remove();
        color != null && t.append('<div class="luckysheet-sheets-item-color" style=" position: absolute; width: 100%; height: 3px; bottom: 0px; left: 0px; background-color: ' + color + ';"></div>');
        server.saveParam("all", file.index, color, { k: "color" });
        record({ type: "sheetColor", sheetIndex: file.index, oldcolor: old, color });
        return { sheet: file.name, color }
    }

    function hideShowSheet(args) {
        checkEditable();
        const file = findSheet(args.sheet);
        const hide = args.action === "hide";
        if (hide === (file.hide == 1))
            return { sheet: file.name, changed: false, ...(hide ? { alreadyHidden: true } : { alreadyShown: true }) };
        const back = store.currentSheetIndex;
        if (hide) {
            if (visible().length <= 1)
                fail(`"${file.name}" is the only visible sheet; a workbook needs at least one.`);
            sheetManage.setSheetHide(file.index);
            if (file.hide != 1)
                fail(`Could not hide "${file.name}".`);
            // hiding activates the next sheet: go back unless the hidden one was active
            back != file.index && restoreActive(back)
        } else {
            sheetManage.setSheetShow(file.index);
            if (file.hide == 1)
                fail(`Could not show "${file.name}".`);
            tab(file).show()
        }
        record({ type: "aiSheetHide", index: file.index, hide: hide ? 1 : 0 });
        return { sheet: file.name, hidden: hide, active: activeName() }
    }

    const handlers = {
        add_sheet: addSheet,
        rename_sheet: renameSheet,
        delete_sheet: deleteSheet,
        copy_sheet: copySheet,
        move_sheet: moveSheet,
        activate_sheet: activateSheet,
        set_sheet_color: setSheetColor,
        hide_show_sheet: hideShowSheet
    };

    // ------------------------------------------------------------------ panel text

    function summary(name, args, done) {
        const res = done && done.ok ? done.result : null;
        const s = args.sheet || "";
        const same = res && res.changed === false;
        switch (name) {
            case "add_sheet":
                return res ? `Added sheet ${res.sheet}` : (done ? "Add sheet " : "Adding sheet ") + (args.name || "");
            case "rename_sheet":
                return res ? (same ? `${res.sheet} already has that name` : `Renamed ${res.oldName} to ${res.sheet}`) : (done ? "Rename " : "Renaming ") + s;
            case "delete_sheet":
                return res ? `Deleted sheet ${res.deleted}` : (done ? "Delete sheet " : "Deleting sheet ") + s;
            case "copy_sheet":
                return res ? `Copied ${res.copiedFrom} to ${res.sheet}` : (done ? "Copy " : "Copying ") + s;
            case "move_sheet":
                return res ? (same ? `${res.sheet} is already tab ${res.position}` : `Moved ${res.sheet} to tab ${res.position}`) : (done ? "Move " : "Moving ") + s;
            case "activate_sheet":
                return res ? `Switched to ${res.sheet}` : (done ? "Switch to " : "Switching to ") + s;
            case "set_sheet_color":
                return res ? (same ? `${res.sheet} already has that colour` : res.color ? `Coloured the ${res.sheet} tab ${res.color}` : `Removed the ${res.sheet} tab colour`) : (done ? "Colour " : "Colouring ") + s;
            case "hide_show_sheet": {
                const verb = args.action === "hide" ? ["Hid", "Hide", "Hiding"] : ["Showed", "Show", "Showing"];
                return res ? (same ? `${res.sheet} is already ${args.action === "hide" ? "hidden" : "visible"}` : `${verb[0]} sheet ${res.sheet}`) : `${verb[done ? 1 : 2]} sheet ${s}`
            }
        }
        return null
    }

    function confirmText(name, args) {
        if (name !== "delete_sheet")
            return null;
        let file = null;
        try { file = findSheet(args.sheet) } catch (e) { }
        const broken = file ? formulasNaming(file) : 0;
        return {
            title: `Delete sheet ${file ? file.name : args.sheet}?`,
            detail: "Everything on it is removed. " + (broken ? `${broken} formula${broken === 1 ? "" : "s"} on other sheets use${broken === 1 ? "s" : ""} it and will show errors. ` : "") + "Ctrl+Z undoes it.",
            applyLabel: "Delete"
        }
    }

    return { handlers, summary, confirmText }
}
