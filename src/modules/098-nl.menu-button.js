import { lazyInit } from "./000-runtime-header.js";
import { outlineHooks } from "../engine/outline-hooks.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";
import { isRealNumber, Dt, Fl, Mt, de, isRealNull } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Jr, Ul, jt } from "./012-jt.js";
import { Et, getAllSheets, sheetPosition, rangeToAddress } from "./013-Et.store-getters.js";
import { Sn, setAllSheets } from "./014-Sn.store-setters.js";
import { Kt, lsDeepCopyArray, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { _r, mn } from "./028-mn.js";
import { Bd, Da, Hs, Pd, pn, xl, zd } from "./029-pn.js";
import { Cr, Yt, _i } from "./030-Yt.js";
import { Pr, ot } from "./031-Pr.js";
import { Qt, Rt, Xl } from "./032-Xl.js";
import { dr, yl } from "./033-dr.js";
import { Nn, zr } from "./036-zr.js";
import { Al, Zd, generateCellValue, mt } from "./038-Al.js";
import { setCellValue, fr } from "./039-fr.js";
import { Ma, wl } from "./040-Ma.js";
import { Na, Zt } from "./042-Na.alternate-format.js";
import { Si, kn } from "./044-kn.js";
import { Ve, jr } from "./050-jr.postil.js";
import { Hl, freeze } from "./053-Hl.freeze.js";
import { $t, rr } from "./054-rr.js";
import { $r, _l, _o, qr } from "./055-_l.js";
import { ia, oc } from "./056-ia.js";
import { Gt, redrawGrid, refreshGrid } from "./063-Gt.refresh-undo.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { $e, mr } from "./067-mr.condition-format.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Rl, ga } from "./089-ga.js";
import { Ar, Vo } from "./091-Vo.search-replace.js";
import { Za, jo, pa, qo } from "./092-pa.js";
import { Lt, Xt, Yr } from "./093-Xt.js";
import { Yc, cm } from "./094-cm.more-format.js";
import { Xr, um } from "./095-um.location-cell.js";
import { Ja, Xc } from "./096-Xc.if-formula-generator.js";
import { Kc, un } from "./097-Kc.insert-formula.js";
import { typeOf, dl, ht, rt, xe } from "./099-ht.js";

    var Ty, be, nl = lazyInit(() => {
        Xt();
        jt();
        Sl();
        cm();
        Na();
        mr();
        Jt();
        Pr();
        Hl();
        rr();
        kn();
        Vo();
        um();
        Xc();
        ga();
        Kc();
        gl();
        jr();
        Mt();
        el();
        Kt();
        Al();
        Gt();
        ia();
        Ht();
        Xl();
        zr();
        dr();
        fr();
        Yt();
        Ma();
        mn();
        Et();
        Sn();
        pn();
        ht();
        _l();
        Ze();
        vt();
        pa();
        Ty = {
            menu: '<div class="luckysheet-cols-menu luckysheet-rightgclick-menu luckysheet-menuButton ${subclass} luckysheet-mousedown-cancel" id="luckysheet-icon-${id}-menuButton">${item}</div>',
            item: '<div itemvalue="${value}" itemname="${name}" class="luckysheet-cols-menuitem ${sub} luckysheet-mousedown-cancel"><div class="luckysheet-cols-menuitem-content luckysheet-mousedown-cancel" style="padding: 3px 0px 3px 1px;"><span style="margin-right:3px;width:13px;display:inline-block;" class="icon luckysheet-mousedown-cancel"></span> ${name} <span class="luckysheet-submenu-arrow luckysheet-mousedown-cancel ${iconClass}" style="user-select: none;">${example}</span></div></div>',
            split: '<div class="luckysheet-menuseparator luckysheet-mousedown-cancel" role="separator"></div>',
            color: '<div class="luckysheet-cols-menu luckysheet-rightgclick-menu luckysheet-rightgclick-menu-sub luckysheet-mousedown-cancel luckysheet-menuButton ${sub}" id="${id}"><div class="luckysheet-cols-menuitem luckysheet-mousedown-cancel luckysheet-color-reset"><div class="luckysheet-cols-menuitem-content luckysheet-mousedown-cancel">${resetColor}</div></div> <div class="luckysheet-mousedown-cancel"> <div class="luckysheet-mousedown-cancel"> <input type="text" class="luckysheet-color-selected" /> </div> </div> <div class="luckysheet-menuseparator luckysheet-mousedown-cancel" role="separator"></div> ${coloritem}</div>',
            coloritem: '<div class="luckysheet-cols-menuitem luckysheet-mousedown-cancel ${class}"><div class="luckysheet-cols-menuitem-content luckysheet-mousedown-cancel">${name}</div></div>',
            subcolor: '<div id="luckysheet-icon-${id}-menuButton" class="luckysheet-cols-menu luckysheet-rightgclick-menu luckysheet-rightgclick-menu-sub luckysheet-menuButton-sub luckysheet-mousedown-cancel"> <div class="luckysheet-mousedown-cancel"> <div class="luckysheet-mousedown-cancel"> <input type="text" class="luckysheet-color-selected" /> </div> </div></div>',
            rightclickmenu: null,
            submenuhide: {},
            focus: function (e, n) {
                e.attr("id") == "luckysheet-icon-font-family-menuButton" && Nn(n).num && (n = getLocale().fontarray[parseInt(n)],
                    n == null && (n = this.defualtFont[itemvalue])),
                    e.find(".luckysheet-cols-menuitem").find("span.icon").html(""),
                    n == null ? e.find(".luckysheet-cols-menuitem").eq(0).find("span.icon").html('<i class="fa fa-check luckysheet-mousedown-cancel"></i>') : e.find(".luckysheet-cols-menuitem[itemvalue='" + n + "']").find("span.icon").html('<i class="fa fa-check luckysheet-mousedown-cancel"></i>')
            },
            createButtonMenu: function (e) {
                let n = ""
                    , t = this;
                for (let l = 0; l < e.length; l++) {
                    let a = e[l];
                    a.value == "split" ? n += t.split : a.example == "more" ? n += xe(t.item, {
                        value: a.value,
                        name: a.text,
                        example: "",
                        sub: "luckysheet-cols-submenu",
                        iconClass: "iconfont luckysheet-iconfont-youjiantou"
                    }) : n += xe(t.item, {
                        value: a.value,
                        name: a.text,
                        example: a.example,
                        sub: "",
                        iconClass: ""
                    })
                }
                return n
            },
            cancelPaintModel: function () {
                let e = this;
                $("#luckysheet-sheettable_0").removeClass("luckysheetPaintCursor"),
                    store.luckysheet_copy_save.dataSheetIndex == store.currentSheetIndex ? (store.luckysheet_selection_range = [],
                        Lt()) : store.luckysheetfile[sheetPosition(store.luckysheet_copy_save.dataSheetIndex)].luckysheet_selection_range = [],
                    store.luckysheet_copy_save = {},
                    e.luckysheetPaintModelOn = !1,
                    $("#luckysheetpopover").fadeOut(200, function () {
                        $("#luckysheetpopover").remove()
                    })
            },
            luckysheetPaintModelOn: !1,
            luckysheetPaintSingle: !1,
            initialMenuButton: function () {
                let e = this;
                $("#luckysheet-icon-paintformat").click(function (t) {
                    if (!Fl()) {
                        tooltip.info("", getLocale().pivotTable.errorNotAllowEdit);
                        return
                    }
                    t.stopPropagation();
                    let l = getLocale()
                        , a = l.paint;
                    if (store.luckysheet_select_save == null || store.luckysheet_select_save.length == 0) {
                        de() ? alert(a.tipSelectRange) : tooltip.info("", a.tipSelectRange);
                        return
                    } else if (store.luckysheet_select_save.length > 1) {
                        de() ? alert(a.tipNotMulti) : tooltip.info("", a.tipNotMulti);
                        return
                    }
                    let o = !1
                        , s = store.luckysheet_select_save[0].row[0]
                        , u = store.luckysheet_select_save[0].row[1]
                        , d = store.luckysheet_select_save[0].column[0]
                        , f = store.luckysheet_select_save[0].column[1];
                    if (o = Dt(store.config, s, u, d, f),
                        o) {
                        tooltip.info(l.merge.partiallyError, "");
                        return
                    }
                    tooltip.popover("<i class='fa fa-paint-brush'></i> " + a.start + "", "topCenter", !0, null, a.end, function () {
                        e.cancelPaintModel()
                    }),
                        $("#luckysheet-sheettable_0").addClass("luckysheetPaintCursor"),
                        store.luckysheet_selection_range = [{
                            row: store.luckysheet_select_save[0].row,
                            column: store.luckysheet_select_save[0].column
                        }],
                        Lt();
                    let m = !1
                        , g = !1;
                    for (let y = store.luckysheet_select_save[0].row[0]; y <= store.luckysheet_select_save[0].row[1]; y++)
                        if (!(store.config.rowhidden != null && store.config.rowhidden[y] != null)) {
                            store.config.rowlen != null && y in store.config.rowlen && (m = !0);
                            for (let v = store.luckysheet_select_save[0].column[0]; v <= store.luckysheet_select_save[0].column[1]; v++) {
                                let k = store.flowdata[y][v];
                                typeOf(k) == "object" && "mc" in k && k.mc.rs != null && (g = !0)
                            }
                        }
                    store.luckysheet_copy_save = {
                        dataSheetIndex: store.currentSheetIndex,
                        copyRange: [{
                            row: store.luckysheet_select_save[0].row,
                            column: store.luckysheet_select_save[0].column
                        }],
                        RowlChange: m,
                        HasMC: g
                    },
                        e.luckysheetPaintModelOn = !0,
                        e.luckysheetPaintSingle = !0
                }),
                    $("#luckysheet-icon-paintformat").dblclick(function () {
                        if (!Fl()) {
                            tooltip.info("", getLocale().pivotTable.errorNotAllowEdit);
                            return
                        }
                        let l = getLocale().paint;
                        if (store.luckysheet_select_save == null || store.luckysheet_select_save.length == 0) {
                            de() ? alert(l.tipSelectRange) : tooltip.info("", l.tipSelectRange);
                            return
                        } else if (store.luckysheet_select_save.length > 1) {
                            de() ? alert(l.tipNotMulti) : tooltip.info("", l.tipNotMulti);
                            return
                        }
                        tooltip.popover("<i class='fa fa-paint-brush'></i> " + l.start, "topCenter", !0, null, l.end, function () {
                            e.cancelPaintModel()
                        }),
                            $("#luckysheet-sheettable_0").addClass("luckysheetPaintCursor"),
                            store.luckysheet_selection_range = [{
                                row: store.luckysheet_select_save[0].row,
                                column: store.luckysheet_select_save[0].column
                            }],
                            Lt();
                        let a = !1
                            , o = !1;
                        for (let s = store.luckysheet_select_save[0].row[0]; s <= store.luckysheet_select_save[0].row[1]; s++)
                            if (!(store.config.rowhidden != null && store.config.rowhidden[s] != null)) {
                                store.config.rowlen != null && s in store.config.rowlen && (a = !0);
                                for (let u = store.luckysheet_select_save[0].column[0]; u <= store.luckysheet_select_save[0].column[1]; u++) {
                                    let d = store.flowdata[s][u];
                                    typeOf(d) == "object" && "mc" in d && d.mc.rs != null && (o = !0)
                                }
                            }
                        store.luckysheet_copy_save = {
                            dataSheetIndex: store.currentSheetIndex,
                            copyRange: [{
                                row: store.luckysheet_select_save[0].row,
                                column: store.luckysheet_select_save[0].column
                            }],
                            RowlChange: a,
                            HasMC: o
                        },
                            e.luckysheetPaintModelOn = !0,
                            e.luckysheetPaintSingle = !1
                    }),
                    $("#luckysheet-icon-currency").click(function () {
                        let t = editor.deepCopyFlowData(store.flowdata);
                        // (custom) the currency of the sheet language with thousands separators, as Excel;
                        // it was "\xA5 #.00" (yen, no separators) for every language
                        e.updateFormat(t, "ct", { en: "$#,##0.00", zh: "\xA5#,##0.00", zh_tw: "NT$#,##0.00", es: "#,##0.00 \u20AC" }[store.lang] || "$#,##0.00")
                    }),
                    $("#luckysheet-icon-percent").click(function () {
                        let t = editor.deepCopyFlowData(store.flowdata);
                        e.updateFormat(t, "ct", "0.00%")
                    }),

                    $("#luckysheet-icon-excel_").click(async function () {
                        try {
                            // --- Helpers ---
                            function hexToARGB(color) {
                                if (!color) return undefined;
                                if (color.startsWith("rgb")) {
                                    const nums = color.match(/\d+/g).map(Number);
                                    const [r, g, b] = nums;
                                    return "FF" + [r, g, b].map(n => n.toString(16).padStart(2, "0")).join("").toUpperCase();
                                }
                                let hex = color.replace("#", "");
                                if (hex.length === 3) hex = hex.split("").map(h => h + h).join("");
                                if (!/^[0-9A-Fa-f]{6}$/.test(hex)) {
                                    console.warn("Invalid HEX color:", color);
                                    return undefined;
                                }
                                return "FF" + hex.toUpperCase();
                            }

                            function pxToExcelWidth(px) {
                                if (!px) return 10;
                                return Math.max(3, Math.round(px / 7));
                            }

                            function normalizeFormula(formula, sheetNames) {
                                if (!formula) return formula;
                                sheetNames.forEach(name => {
                                    if (/\s/.test(name) && formula.includes(name + "!")) {
                                        const re = new RegExp(name.replace(/[-\/\\^$*+?.()|[\]{ }]/g, '\\$&') + '!', 'g');
                                        formula = formula.replace(re, `'${name}'!`);
                                    }
                                });
                                return formula;
                            }

                            const sheets = luckysheet.getAllSheets();
                            const workbook = new ExcelJS.Workbook();
                            workbook.creator = "LuckySheet";
                            workbook.created = new Date();
                            const sheetNames = sheets.map(s => s.name || 'Sheet');

                            for (let si = 0; si < sheets.length; si++) {
                                const sheet = sheets[si];
                                const ws = workbook.addWorksheet(sheet.name || `Sheet${si + 1}`);
                                const data = sheet.data || [];

                                // 🔹 Column widths (set per column; avoids resetting column props)
                                if (sheet.config?.columnlen) {
                                    for (const [colIndex, px] of Object.entries(sheet.config.columnlen)) {
                                        ws.getColumn(Number(colIndex) + 1).width = pxToExcelWidth(px);
                                    }
                                }

                                // 🔹 Fill cell data
                                for (let r = 0; r < data.length; r++) {
                                    const row = data[r] || [];
                                    for (let c = 0; c < row.length; c++) {
                                        const cell = row[c];
                                        if (!cell) continue;
                                        const cellRef = ws.getCell(r + 1, c + 1);

                                        // --- Normalize numeric, percentage, and date-like values ---
                                        if (!cell.f && cell.v !== null && cell.v !== undefined) {
                                            let val = cell.v;
                                            const strVal = String(val).trim();

                                            // Percentage "12%" → 0.12
                                            if (/^-?\d+(\.\d+)?%$/.test(strVal)) {
                                                const num = parseFloat(strVal.replace('%', ''));
                                                cell.v = num / 100;
                                                cell.ct = cell.ct || {};
                                                cell.ct.fa = "0.00%";
                                            }
                                            // Numeric string → number
                                            else if (/^-?\d+(\.\d+)?$/.test(strVal)) {
                                                cell.v = parseFloat(strVal);
                                            }
                                            // Date-like strings → keep as text to avoid TZ shift
                                            else if (
                                                /^\d{4}[-/]\d{2}[-/]\d{2}$/.test(strVal) ||           // 2025-08-20 / 2025/08/20
                                                /^[0-9]{1,2}-[A-Za-z]{3}-[0-9]{2,4}$/.test(strVal)    // 02-Mar-25 / 02-Mar-2025
                                            ) {
                                                cell.v = strVal;
                                                cell.ct = cell.ct || {};
                                                cell.ct.fa = "@"; // Excel text format
                                            }
                                        }

                                        // --- Value / Formula
                                        if (cell.f) {
                                            let f = normalizeFormula(cell.f, sheetNames);
                                            if (f.startsWith('=')) f = f.slice(1); // see note (2) below
                                            // Fix common mis-name: MINIF -> MINIFS
                                            f = f.replace(/\bMINIF\b/gi, 'MINIFS');

                                            cellRef.value = { formula: f, result: cell.v ?? null };

                                        } else {
                                            cellRef.value = cell.v ?? null;
                                        }

                                        // --- Font
                                        if (cell.fc || cell.bl || cell.it || cell.ff || cell.fs) {
                                            cellRef.font = {};
                                            if (cell.fc) cellRef.font.color = { argb: hexToARGB(cell.fc) };
                                            if (cell.bl) cellRef.font.bold = true;
                                            if (cell.it) cellRef.font.italic = true;
                                            if (cell.ff) cellRef.font.name = cell.ff;
                                            if (cell.fs) cellRef.font.size = Number(cell.fs);
                                        }

                                        // --- Fill
                                        if (cell.bg) {
                                            cellRef.fill = {
                                                type: 'pattern',
                                                pattern: 'solid',
                                                fgColor: { argb: hexToARGB(cell.bg) }
                                            };
                                        }

                                        // --- Alignment
                                        if (cell.ht || cell.vt || cell.tb) {
                                            cellRef.alignment = {};
                                            if (cell.ht) cellRef.alignment.horizontal = cell.ht;
                                            if (cell.vt) cellRef.alignment.vertical = cell.vt;
                                            if (cell.tb) cellRef.alignment.wrapText = cell.tb === 2;
                                        }

                                        // --- Border
                                        if (cell.border) {
                                            const border = {};
                                            for (const [side, val] of Object.entries(cell.border)) {
                                                if (val?.color) {
                                                    border[side] = {
                                                        style: 'thin',
                                                        color: { argb: hexToARGB(val.color) }
                                                    };
                                                }
                                            }
                                            cellRef.border = border;
                                        }

                                        // --- Number format
                                        if (cell.ct?.fa) {
                                            const fmt = cell.ct.fa;
                                            const val = cell.v;
                                            if (typeof val === "number") {
                                                cellRef.numFmt = fmt;
                                            } else if (typeof val === "string" && fmt === "@") {
                                                cellRef.numFmt = "@";
                                            }
                                        }
                                    }
                                }

                                // 🔹 Merged cells
                                if (sheet.config?.merge) {
                                    Object.values(sheet.config.merge).forEach(m => {
                                        if (m) {
                                            try {
                                                ws.mergeCells(
                                                    m.r + 1,
                                                    m.c + 1,
                                                    m.r + (m.rowspan || 1),
                                                    m.c + (m.colspan || 1)
                                                );
                                            } catch (e) {
                                                console.warn("Merge skipped:", e);
                                            }
                                        }
                                    });
                                }

                                // 🔹 Row heights
                                if (sheet.config?.rowlen) {
                                    Object.entries(sheet.config.rowlen).forEach(([k, px]) => {
                                        ws.getRow(Number(k) + 1).height = Math.round(px / 1.3333);
                                    });
                                }

                                // 🔹 Visibility (INLINE): export hidden columns/rows as hidden
                                // Luckysheet keeps hidden indices in config.colhidden / rowhidden (0-based) → ExcelJS .hidden flags (1-based)
                                if (sheet.config?.colhidden) {
                                    Object.keys(sheet.config.colhidden).forEach(k => {
                                        ws.getColumn(Number(k) + 1).hidden = true; // ExcelJS preserves hidden state on open
                                    });
                                }
                                if (sheet.config?.rowhidden) {
                                    Object.keys(sheet.config.rowhidden).forEach(k => {
                                        ws.getRow(Number(k) + 1).hidden = true;
                                    });
                                }
                                // (custom) row/column grouping: outline levels (Excel shows the +/- strip)
                                outlineHooks.exportExcel(ws, sheet);

                                // 🔹 Hide whole sheet if Luckysheet marks it hidden
                                if (sheet.hide === 1) {
                                    ws.state = 'hidden';
                                }
                            }

                            // 🔹 Save as Excel

                            const activeIndex = sheets.findIndex(s => s.status === 1) || 0;


                            // Set the workbook’s active tab (focus) to match
                            if (activeIndex >= 0) {
                                workbook.views = [{
                                    x: 0, y: 0, width: 10000, height: 20000,
                                    firstSheet: activeIndex,     // optional
                                    activeTab: activeIndex,     // <-- sets focus/tab selected on open
                                    visibility: 'visible'
                                }];
                            }



                            const buf = await workbook.xlsx.writeBuffer();
                            const fileName = (store.exportFileName || 'Export') + '.xlsx';
                            saveAs(new Blob([buf], { type: "application/octet-stream" }), fileName);
                        } catch (err) {
                            console.error("❌ Export failed:", err);
                            alert("Export failed. See console for details.");
                        }
                    }),
                    $("#luckysheet-icon-excel_n1").click(async function () {
                        try {
                            // --- Helpers ---
                            function hexToARGB(color) {
                                if (!color) return undefined;
                                if (color.startsWith("rgb")) {
                                    const nums = color.match(/\d+/g).map(Number);
                                    const [r, g, b] = nums;
                                    return "FF" + [r, g, b].map(n => n.toString(16).padStart(2, "0")).join("").toUpperCase();
                                }
                                let hex = color.replace("#", "");
                                if (hex.length === 3) hex = hex.split("").map(h => h + h).join("");
                                if (!/^[0-9A-Fa-f]{6}$/.test(hex)) {
                                    console.warn("Invalid HEX color:", color);
                                    return undefined;
                                }
                                return "FF" + hex.toUpperCase();
                            }

                            function pxToExcelWidth(px) {
                                if (!px) return 10;
                                return Math.max(3, Math.round(px / 7));
                            }

                            function normalizeFormula(formula, sheetNames) {
                                if (!formula) return formula;
                                sheetNames.forEach(name => {
                                    if (/\s/.test(name) && formula.includes(name + "!")) {
                                        const re = new RegExp(name.replace(/[-\/\\^$*+?.()|[\]{ }]/g, '\\$&') + '!', 'g');
                                        formula = formula.replace(re, `'${name}'!`);
                                    }
                                });
                                return formula;
                            }

                            const sheets = luckysheet.getAllSheets();
                            const workbook = new ExcelJS.Workbook();
                            workbook.creator = "LuckySheet";
                            workbook.created = new Date();
                            const sheetNames = sheets.map(s => s.name || 'Sheet');

                            for (let si = 0; si < sheets.length; si++) {
                                const sheet = sheets[si];
                                const ws = workbook.addWorksheet(sheet.name || `Sheet${si + 1}`);
                                const data = sheet.data || [];

                                // 🔹 Column widths
                                if (sheet.config?.columnlen) {
                                    for (const [colIndex, px] of Object.entries(sheet.config.columnlen)) {
                                        ws.getColumn(Number(colIndex) + 1).width = pxToExcelWidth(px);
                                    }
                                }

                                // 🔹 Fill cell data
                                for (let r = 0; r < data.length; r++) {
                                    const row = data[r] || [];
                                    for (let c = 0; c < row.length; c++) {
                                        const cell = row[c];
                                        if (!cell) continue;
                                        const cellRef = ws.getCell(r + 1, c + 1);

                                        // --- Normalize values (percents, numbers, dates) ---
                                        if (!cell.f && cell.v !== null && cell.v !== undefined) {
                                            let val = cell.v;
                                            const strVal = String(val).trim();

                                            if (/^-?\d+(\.\d+)?%$/.test(strVal)) {
                                                const num = parseFloat(strVal.replace('%', ''));
                                                cell.v = num / 100;
                                                cell.ct = cell.ct || {};
                                                cell.ct.fa = "0.00%";
                                            }
                                            else if (/^-?\d+(\.\d+)?$/.test(strVal)) {
                                                cell.v = parseFloat(strVal);
                                            }
                                            else if (
                                                /^\d{4}[-/]\d{2}[-/]\d{2}$/.test(strVal) ||
                                                /^[0-9]{1,2}-[A-Za-z]{3}-[0-9]{2,4}$/.test(strVal)
                                            ) {
                                                cell.v = strVal;
                                                cell.ct = cell.ct || {};
                                                cell.ct.fa = "@";
                                            }
                                        }

                                        // --- Revised Formula Handling ---
                                        if (cell.f) {
                                            let f = normalizeFormula(cell.f, sheetNames);
                                            if (f.startsWith('=')) f = f.slice(1);

                                            // 1. Fix common mis-names
                                            f = f.replace(/\bMINIF\b/gi, 'MINIFS');

                                            // 2. Future Functions (require _xlfn. prefix)
                                            const futureFunctions = ["MINIFS", "MAXIFS", "IFS", "SWITCH", "CONCAT", "TEXTJOIN"];
                                            let isFuture = false;
                                            futureFunctions.forEach(func => {
                                                const reg = new RegExp(`(?<!_xlfn\\.)\\b${func}\\b`, 'gi');
                                                if (reg.test(f)) {
                                                    f = f.replace(reg, `_xlfn.${func}`);
                                                    isFuture = true;
                                                }
                                            });

                                            // 3. Dynamic Array Functions (require _xlfn._xlws. prefix)
                                            const dynamicFunctions = ["UNIQUE", "FILTER", "SORT", "XLOOKUP", "SEQUENCE"];
                                            let isDynamic = false;
                                            dynamicFunctions.forEach(func => {
                                                const reg = new RegExp(`(?<!_xlfn\\._xlws\\.)\\b${func}\\b`, 'gi');
                                                if (reg.test(f)) {
                                                    f = f.replace(reg, `_xlfn._xlws.${func}`);
                                                    isDynamic = true;
                                                }
                                            });

                                            // 4. Handle INDEX and others that get the "@" symbol
                                            // If the formula contains INDEX but is NOT a "Future" or "Dynamic" function,
                                            // we set it as an array type to prevent the "@" symbol.
                                            if (!isFuture && !isDynamic && f.toUpperCase().includes("INDEX")) {
                                                let cleanF = f;  // Keep INDEX as-is
                                                cellRef.value = {
                                                    formula: `N(${cleanF})`,
                                                    result: null
                                                };
                                            }
                                            else {
                                                cellRef.value = {
                                                    formula: f,
                                                    result: cell.v ?? null
                                                };
                                            }
                                        } else {
                                            cellRef.value = cell.v ?? null;
                                        }

                                        // --- Styles (Font) ---
                                        if (cell.fc || cell.bl || cell.it || cell.ff || cell.fs) {
                                            cellRef.font = {};
                                            if (cell.fc) cellRef.font.color = { argb: hexToARGB(cell.fc) };
                                            if (cell.bl) cellRef.font.bold = true;
                                            if (cell.it) cellRef.font.italic = true;
                                            if (cell.ff) cellRef.font.name = cell.ff;
                                            if (cell.fs) cellRef.font.size = Number(cell.fs);
                                        }

                                        // --- Styles (Fill) ---
                                        if (cell.bg) {
                                            cellRef.fill = {
                                                type: 'pattern',
                                                pattern: 'solid',
                                                fgColor: { argb: hexToARGB(cell.bg) }
                                            };
                                        }

                                        // --- Styles (Alignment) ---
                                        if (cell.ht || cell.vt || cell.tb) {
                                            cellRef.alignment = {};
                                            if (cell.ht) cellRef.alignment.horizontal = { 0: 'center', 1: 'left', 2: 'right' }[cell.ht] || 'left';
                                            if (cell.vt) cellRef.alignment.vertical = { 0: 'middle', 1: 'top', 2: 'bottom' }[cell.vt] || 'middle';
                                            if (cell.tb) cellRef.alignment.wrapText = cell.tb === 2;
                                        }

                                        // --- Styles (Border) ---
                                        if (cell.border) {
                                            const border = {};
                                            for (const [side, val] of Object.entries(cell.border)) {
                                                if (val?.color) {
                                                    border[side] = {
                                                        style: 'thin',
                                                        color: { argb: hexToARGB(val.color) }
                                                    };
                                                }
                                            }
                                            cellRef.border = border;
                                        }

                                        // --- Number format ---
                                        if (cell.ct?.fa) {
                                            const fmt = cell.ct.fa;
                                            if (typeof cell.v === "number" || (typeof cell.v === "string" && fmt === "@")) {
                                                cellRef.numFmt = fmt;
                                            }
                                        }

                                        // --- Comments / Notes (Luckysheet -> Excel Notes) ---
                                        try {
                                            const noteText =
                                                (cell.ps && (cell.ps.value ?? cell.ps.v ?? cell.ps.text)) ??
                                                (typeof cell.comment === 'string' ? cell.comment : (cell.comment && (cell.comment.value ?? cell.comment.text))) ??
                                                null;

                                            if (noteText) {
                                                const txt = String(noteText).trim();
                                                if (txt) {
                                                    cellRef.note = {
                                                        texts: [{ text: txt }],
                                                        author: "LuckySheet"
                                                    };
                                                }
                                            }
                                        } catch (e) {
                                            console.warn("Note export skipped:", e);
                                        }

                                    }
                                }

                                // 🔹 Merged cells
                                if (sheet.config?.merge) {
                                    Object.values(sheet.config.merge).forEach(m => {
                                        if (m) {
                                            try {
                                                ws.mergeCells(
                                                    m.r + 1,
                                                    m.c + 1,
                                                    m.r + (m.rowspan || 1),
                                                    m.c + (m.colspan || 1)
                                                );
                                            } catch (e) { console.warn("Merge skipped:", e); }
                                        }
                                    });
                                }

                                // 🔹 Row heights
                                if (sheet.config?.rowlen) {
                                    Object.entries(sheet.config.rowlen).forEach(([k, px]) => {
                                        ws.getRow(Number(k) + 1).height = Math.round(px / 1.3333);
                                    });
                                }

                                // 🔹 Visibility
                                if (sheet.config?.colhidden) {
                                    Object.keys(sheet.config.colhidden).forEach(k => {
                                        ws.getColumn(Number(k) + 1).hidden = true;
                                    });
                                }
                                if (sheet.config?.rowhidden) {
                                    Object.keys(sheet.config.rowhidden).forEach(k => {
                                        ws.getRow(Number(k) + 1).hidden = true;
                                    });
                                }
                                // (custom) row/column grouping: outline levels (Excel shows the +/- strip)
                                outlineHooks.exportExcel(ws, sheet);
                                if (sheet.hide === 1) ws.state = 'hidden';
                            }

                            // 🔹 Finalize and Save
                            const activeIndex = sheets.findIndex(s => s.status === 1);
                            if (activeIndex >= 0) {
                                workbook.views = [{
                                    x: 0, y: 0, width: 10000, height: 20000,
                                    firstSheet: 0,
                                    activeTab: activeIndex,
                                    visibility: 'visible'
                                }];
                            }
                            workbook.calcProperties.fullCalcOnLoad = true;
                            workbook.calcProperties.iterate = true;
                            const buf = await workbook.xlsx.writeBuffer();
                            const fileName = (store.exportFileName || 'Export') + '.xlsx';
                            saveAs(new Blob([buf], { type: "application/octet-stream" }), fileName);

                        } catch (err) {
                            console.error("❌ Export failed:", err);
                            alert("Export failed. See console for details.");
                        }
                    }),

 $("#luckysheet-icon-excel").click(async function () {
                        try {
                            // --- Helpers ---
                            function hexToARGB(color) {
                                if (!color) return undefined;
                                if (color.startsWith("rgb")) {
                                    const nums = color.match(/\d+/g).map(Number);
                                    const [r, g, b] = nums;
                                    return "FF" + [r, g, b].map(n => n.toString(16).padStart(2, "0")).join("").toUpperCase();
                                }
                                let hex = color.replace("#", "");
                                if (hex.length === 3) hex = hex.split("").map(h => h + h).join("");
                                if (!/^[0-9A-Fa-f]{6}$/.test(hex)) {
                                    console.warn("Invalid HEX color:", color);
                                    return undefined;
                                }
                                return "FF" + hex.toUpperCase();
                            }

                            function pxToExcelWidth(px) {
                                if (!px) return 10;
                                return Math.max(3, Math.round(px / 7));
                            }

                            function normalizeFormula(formula, sheetNames) {
                                if (!formula) return formula;
                                sheetNames.forEach(name => {
                                    if (/\s/.test(name) && formula.includes(name + "!")) {
                                        const re = new RegExp(name.replace(/[-\/\\^$*+?.()|[\]{ }]/g, '\\$&') + '!', 'g');
                                        formula = formula.replace(re, `'${name}'!`);
                                    }
                                });
                                return formula;
                            }

                            // --- Helper: Apply freeze and zoom (views) ---
                            function applyFreezeAndZoom(ws, sheet) {
                                const view = {};

                                // Try to find frozen config in common Luckysheet locations
                                const frozen = sheet.frozen || sheet.freezen || sheet.config?.freeze;
                                if (frozen) {
                                    const type = (frozen.type || frozen.freezeType || '').toLowerCase();
                                    const range = frozen.range || frozen.freezenRange || {};
                                    const rFocus = Number.isInteger(frozen.row_focus) ? frozen.row_focus
                                        : Number.isInteger(range.row_focus) ? range.row_focus
                                            : undefined;
                                    const cFocus = Number.isInteger(frozen.column_focus) ? frozen.column_focus
                                        : Number.isInteger(range.column_focus) ? range.column_focus
                                            : undefined;

                                    if (type.includes('row') || type.includes('both')) {
                                        if (Number.isInteger(rFocus)) view.ySplit = rFocus + 1; // Excel is 1-based
                                    }
                                    if (type.includes('col') || type.includes('column') || type.includes('both')) {
                                        if (Number.isInteger(cFocus)) view.xSplit = cFocus + 1; // Excel is 1-based
                                    }

                                    if (view.xSplit || view.ySplit) {
                                        view.state = 'frozen';
                                    }
                                }

                                // Zoom (10..400). Luckysheet: 1.0 -> 100
                                const zr = (typeof sheet.zoomRatio === 'number') ? sheet.zoomRatio
                                    : (typeof sheet.zoomratio === 'number') ? sheet.zoomratio
                                        : undefined;
                                if (typeof zr === 'number') {
                                    const scale = zr > 10 ? Math.round(zr) : Math.round(zr * 100);
                                    view.zoomScale = Math.max(10, Math.min(400, scale));
                                }

                                if (Object.keys(view).length) {
                                    ws.views = [view];
                                }
                            }

                            function autoFitColumns(ws) {
				 if (!ws.columns)
                                	return;
                                ws.columns.forEach(column => {
                                    let maxLength = 10;

                                    column.eachCell({ includeEmpty: true }, cell => {
                                        let value = cell.value;

                                        if (value == null) return;

                                        if (typeof value === 'object') {
                                            if (value.richText) {
                                                value = value.richText.map(r => r.text).join('');
                                            } else if (value.formula) {
                                                value = value.result ?? '';
                                            } else {
                                                value = String(value);
                                            }
                                        }

                                        const length = String(value).length;

                                        if (length > maxLength) {
                                            maxLength = length;
                                        }
                                    });

                                    // ✅ Add padding so it doesn't cut off
                                    column.width = Math.min(maxLength + 3, 10);
                                });
                            }

                            const sheets = luckysheet.getAllSheets();
                            const workbook = new ExcelJS.Workbook();
                            workbook.creator = "LuckySheet";
                            workbook.created = new Date();
                            const sheetNames = sheets.map(s => s.name || 'Sheet');

                            for (let si = 0; si < sheets.length; si++) {
                                const sheet = sheets[si];
                                const ws = workbook.addWorksheet(sheet.name || `Sheet${si + 1}`);

                                // 🔹 Apply freeze panes and zoom for this sheet
                                applyFreezeAndZoom(ws, sheet);

                                const data = sheet.data || [];

                                // 🔹 Column widths
                                if (sheet.config?.columnlen) {
                                    for (const [colIndex, px] of Object.entries(sheet.config.columnlen)) {
                                        ws.getColumn(Number(colIndex) + 1).width = pxToExcelWidth(px);
                                    }
                                }

                                // 🔹 Fill cell data
                                for (let r = 0; r < data.length; r++) {
                                    const row = data[r] || [];
                                    for (let c = 0; c < row.length; c++) {
                                        const cell = row[c];
                                        if (!cell) continue;
                                        const cellRef = ws.getCell(r + 1, c + 1);

                                        // --- Normalize values (percents, numbers, dates) ---
                                        if (!cell.f && cell.v !== null && cell.v !== undefined) {
                                            let val = cell.v;
                                            const strVal = String(val).trim();

                                            if (/^-?\d+(\.\d+)?%$/.test(strVal)) {
                                                const num = parseFloat(strVal.replace('%', ''));
                                                cell.v = num / 100;
                                                cell.ct = cell.ct || {};
                                                cell.ct.fa = "0.00%";
                                            }
                                            else if (/^-?\d+(\.\d+)?$/.test(strVal)) {
                                                cell.v = parseFloat(strVal);
                                            }
                                            else if (
                                                /^\d{4}[-/]\d{2}[-/]\d{2}$/.test(strVal) ||
                                                /^[0-9]{1,2}-[A-Za-z]{3}-[0-9]{2,4}$/.test(strVal)
                                            ) {
                                                cell.v = strVal;
                                                cell.ct = cell.ct || {};
                                                cell.ct.fa = "@";
                                            }
                                        }

                                        // --- Revised Formula Handling ---
                                        if (cell.f) {
                                            let f = normalizeFormula(cell.f, sheetNames);
                                            if (f.startsWith('=')) f = f.slice(1);


                                            const hasEmptyString = /""/.test(f);

                                            // ✅ Replace "" with 0
                                            if (hasEmptyString) {
                                                f = f.replace(/""/g, '0');
                                                cellRef.numFmt = '0;-0;;@';
                                            }

                                            f = f.replace(/\bDATEVALUE\s*\(([^)]*)\)/gi, (match, inner) => {
                                                // Keep DATEVALUE if it contains a double-quoted string
                                                if (/".*?"/.test(inner)) {
                                                    return `DATEVALUE(${inner})`;
                                                }
                                                // Otherwise remove DATEVALUE and keep the inner expression
                                                return inner;
                                            });
                                            // 1. Fix common mis-names
                                            f = f.replace(/\bMINIF\b/gi, 'MINIFS');

                                            // 2. Future Functions (require _xlfn. prefix)
                                            const futureFunctions = ["MINIFS", "MAXIFS", "IFS", "SWITCH", "CONCAT", "TEXTJOIN"];
                                            let isFuture = false;
                                            futureFunctions.forEach(func => {
                                                const reg = new RegExp(`(?<!_xlfn\\.)\\b${func}\\b`, 'gi');
                                                if (reg.test(f)) {
                                                    f = f.replace(reg, `_xlfn.${func}`);
                                                    isFuture = true;
                                                }
                                            });

                                            // 3. Dynamic Array Functions (require _xlfn._xlws. prefix)
                                            const dynamicFunctions = ["UNIQUE", "FILTER", "SORT", "XLOOKUP", "SEQUENCE"];
                                            let isDynamic = false;
                                            dynamicFunctions.forEach(func => {
                                                const reg = new RegExp(`(?<!_xlfn\\._xlws\\.)\\b${func}\\b`, 'gi');
                                                if (reg.test(f)) {
                                                    f = f.replace(reg, `_xlfn._xlws.${func}`);
                                                    isDynamic = true;
                                                }
                                            });

                                            // 4. Handle INDEX and others that get the "@" symbol
                                            if (!isFuture && !isDynamic && f.toUpperCase().includes("INDEX")) {
                                                let cleanF = f;  // Keep INDEX as-is
                                                cellRef.value = {
                                                    formula: `N(${cleanF})`,
                                                    result: null
                                                };
                                            }
                                            else {
                                                cellRef.value = {
                                                    formula: f,
                                                    result: cell.v ?? null
                                                };
                                            }
                                        } else {
                                            cellRef.value = cell.v ?? null;
                                        }

                                        // --- Styles (Font) ---
                                        if (cell.fc || cell.bl || cell.it || cell.ff || cell.fs) {
                                            cellRef.font = {};
                                            if (cell.fc) cellRef.font.color = { argb: hexToARGB(cell.fc) };
                                            if (cell.bl) cellRef.font.bold = true;
                                            if (cell.it) cellRef.font.italic = true;
                                            if (cell.ff) cellRef.font.name = cell.ff;
                                            if (cell.fs) cellRef.font.size = Number(cell.fs);
                                        }

                                        // --- Styles (Fill) ---
                                        if (cell.bg) {
                                            cellRef.fill = {
                                                type: 'pattern',
                                                pattern: 'solid',
                                                fgColor: { argb: hexToARGB(cell.bg) }
                                            };
                                        }

                                        // --- Styles (Alignment) ---
                                        if (cell.ht || cell.vt || cell.tb) {
                                            cellRef.alignment = {};
                                            if (cell.ht) cellRef.alignment.horizontal = { 0: 'center', 1: 'left', 2: 'right' }[cell.ht] || 'left';
                                            if (cell.vt) cellRef.alignment.vertical = { 0: 'middle', 1: 'top', 2: 'bottom' }[cell.vt] || 'middle';
                                            if (cell.tb) cellRef.alignment.wrapText = cell.tb === 2;
                                        }

                                        // --- Styles (Border) ---
                                        if (cell.border) {
                                            const border = {};
                                            for (const [side, val] of Object.entries(cell.border)) {
                                                if (val?.color) {
                                                    border[side] = {
                                                        style: 'thin',
                                                        color: { argb: hexToARGB(val.color) }
                                                    };
                                                }
                                            }
                                            cellRef.border = border;
                                        }

                                        // --- Number format ---
                                        if (cell.ct?.fa) {
                                            const fmt = cell.ct.fa;
                                            if (typeof cell.v === "number" || (typeof cell.v === "string" && fmt === "@")) {
                                                cellRef.numFmt = fmt;
                                            }
                                        }

                                        // --- Comments / Notes (Luckysheet -> Excel Notes) ---
                                        try {
                                            const noteText =
                                                (cell.ps && (cell.ps.value ?? cell.ps.v ?? cell.ps.text)) ??
                                                (typeof cell.comment === 'string' ? cell.comment : (cell.comment && (cell.comment.value ?? cell.comment.text))) ??
                                                null;

                                            if (noteText) {
                                                const txt = String(noteText).trim();
                                                if (txt) {
                                                    cellRef.note = {
                                                        texts: [{ text: txt }],
                                                        author: "LuckySheet"
                                                    };
                                                }
                                            }
                                        } catch (e) {
                                            console.warn("Note export skipped:", e);
                                        }
                                    }
                                }
                                autoFitColumns(ws);

				// ✅ FINAL FIX FOR YOUR BORDER FORMAT
                                if (sheet.config?.borderInfo) {

                                    sheet.config.borderInfo.forEach(item => {

                                        const v = item.value;
                                        if (!v) return;

                                        const r = v.row_index;
                                        const c = v.col_index;

                                        // Skip invalid
                                        if (r == null || c == null) return;

                                        const cell = ws.getCell(r + 1, c + 1);

                                        let border = {};

                                        // ✅ Map Luckysheet style → ExcelJS
                                        function getStyle(obj) {
                                            if (!obj || !obj.color) return undefined;

                                            const styleMap = {
                                                1: 'thin',
                                                2: 'hair',
                                                3: 'dotted',
                                                4: 'dashDot',
                                                5: 'dashDotDot',
                                                6: 'dashed',
                                                7: 'mediumDashed',
                                                8: 'mediumDashDot',
                                                9: 'mediumDashDotDot',
                                                10: 'slantDashDot',
                                                11: 'medium',
                                                12: 'thick'
                                            };

                                            return {
                                                style: styleMap[obj.style] || 'thin',
                                                color: { argb: hexToARGB(obj.color) }
                                            };
                                        }

                                        // ✅ Apply all sides
                                        const top = getStyle(v.t);
                                        const bottom = getStyle(v.b);
                                        const left = getStyle(v.l);
                                        const right = getStyle(v.r);

                                        if (top) border.top = top;
                                        if (bottom) border.bottom = bottom;
                                        if (left) border.left = left;
                                        if (right) border.right = right;

                                        // ✅ Apply ONLY if exists
                                        if (Object.keys(border).length > 0) {
                                            cell.border = border;
                                        }

                                    });
                                }
                                // 🔹 Conditional Formatting (FINAL PRODUCTION FIX)
                                if (sheet.luckysheet_conditionformat_save) {

                                    const seen = new Set(); // ✅ remove duplicates

                                    sheet.luckysheet_conditionformat_save.forEach((cf, index) => {
                                        try {
                                            if (!cf?.cellrange) return;

                                            // ✅ Normalize condition name
                                            let conditionName = (cf.conditionName || "").toLowerCase();

                                            if (conditionName === "betweenness") conditionName = "between";

                                            const operatorMap = {
                                                greaterthan: 'greaterThan',
                                                lessthan: 'lessThan',
                                                between: 'between',
                                                equal: 'equal',
                                                notequal: 'notEqual',
                                                greaterthanorequal: 'greaterThanOrEqual',
                                                lessthanorequal: 'lessThanOrEqual'
                                            };


                                            const style = {
                                                fill: cf.format?.cellColor ? {
                                                    type: 'pattern',
                                                    pattern: 'solid',
                                                    fgColor: { argb: hexToARGB(cf.format.cellColor) },
                                                    bgColor: { argb: hexToARGB(cf.format.cellColor) } // ✅ CRITICAL FIX
                                                } : undefined,

                                                font: cf.format?.textColor ? {
                                                    color: { argb: hexToARGB(cf.format.textColor) }
                                                } : undefined
                                            };


                                            if (cf.format?.textColor === "#ffffff" && cf.format?.cellColor) {
                                                style.border = {
                                                    top: { style: 'thin', color: { argb: 'FF000000' } },
                                                    left: { style: 'thin', color: { argb: 'FF000000' } },
                                                    bottom: { style: 'thin', color: { argb: 'FF000000' } },
                                                    right: { style: 'thin', color: { argb: 'FF000000' } }
                                                };
                                            }



                                            const values = (cf.conditionValue || []).map(v => String(v));

                                            cf.cellrange.forEach(r => {

                                                const key = JSON.stringify({ r, conditionName, values });
                                                if (seen.has(key)) return; // ✅ skip duplicate
                                                seen.add(key);

                                                const r1 = r.row[0] + 1;
                                                const r2 = r.row[1] + 1;
                                                const c1 = r.column[0] + 1;
                                                const c2 = r.column[1] + 1;

                                                const ref = `${ws.getColumn(c1).letter}${r1}:${ws.getColumn(c2).letter}${r2}`;

                                                let rule = null;

                                                // ✅ FORMULA RULE
                                                if (conditionName === "formula") {
                                                    let formula = values[0] || "TRUE";

                                                    if (!formula.startsWith("=")) {
                                                        formula = ref.split(":")[0] + formula;
                                                    }

                                                    rule = {
                                                        type: 'expression',
                                                        formulae: [formula],
                                                        style
                                                    };
                                                }

                                                // ✅ NORMAL RULES
                                                else if (operatorMap[conditionName]) {
                                                    rule = {
                                                        type: 'cellIs',
                                                        operator: operatorMap[conditionName],
                                                        formulae: values,
                                                        style
                                                    };
                                                }

                                                // ✅ APPLY
                                                if (rule) {
                                                    ws.addConditionalFormatting({
                                                        ref,
                                                        rules: [rule]
                                                    });
                                                }

                                            });

                                        } catch (e) {
                                            console.warn("CF ERROR:", e);
                                        }
                                    });
                                }
                                // 🔹 Merged cells
                                if (sheet.config?.merge) {
                                    Object.values(sheet.config.merge).forEach(m => {
                                        if (m) {
                                            try {
                                                ws.mergeCells(
                                                    m.r + 1,
                                                    m.c + 1,
                                                    m.r + (m.rowspan || 1),
                                                    m.c + (m.colspan || 1)
                                                );
                                            } catch (e) { console.warn("Merge skipped:", e); }
                                        }
                                    });
                                }

                                // 🔹 Row heights
                                if (sheet.config?.rowlen) {
                                    Object.entries(sheet.config.rowlen).forEach(([k, px]) => {
                                        ws.getRow(Number(k) + 1).height = Math.round(px / 1.3333);
                                    });
                                }

                                // 🔹 Visibility
                                if (sheet.config?.colhidden) {
                                    Object.keys(sheet.config.colhidden).forEach(k => {
                                        ws.getColumn(Number(k) + 1).hidden = true;
                                    });
                                }
                                if (sheet.config?.rowhidden) {
                                    Object.keys(sheet.config.rowhidden).forEach(k => {
                                        ws.getRow(Number(k) + 1).hidden = true;
                                    });
                                }
                                // (custom) row/column grouping: outline levels (Excel shows the +/- strip)
                                outlineHooks.exportExcel(ws, sheet);
                                if (sheet.hide === 1) ws.state = 'hidden';
                            }

                            // 🔹 Finalize and Save
                            const activeIndex = sheets.findIndex(s => s.status === 1);
                            if (activeIndex >= 0) {
                                workbook.views = [{
                                    x: 0, y: 0, width: 10000, height: 20000,
                                    firstSheet: 0,
                                    activeTab: activeIndex,
                                    visibility: 'visible'
                                }];
                            }
                            workbook.calcProperties.fullCalcOnLoad = true;
                            workbook.calcProperties.iterate = true;
                            const buf = await workbook.xlsx.writeBuffer();
                            const fileName = (store.exportFileName || 'Export') + '.xlsx';
                            saveAs(new Blob([buf], { type: "application/octet-stream" }), fileName);

                        } catch (err) {
                            console.error("❌ Export failed:", err);
                            alert("Export failed. See console for details.");
                        }
                    }),

                   
                    $("#luckysheet-icon-fmt-decimal-decrease").click(function () {
                        let t = editor.deepCopyFlowData(store.flowdata)
                            , l = store.luckysheet_select_save[0].row_focus
                            , a = store.luckysheet_select_save[0].column_focus
                            , o = e.checkstatus(t, l, a, "ct")
                            , s = t[l][a];

                        if (o == null || s == null || isNaN(Number(s.v))) return;
                        //if (o == null || o.t != "n")
                        //    return;
                        if (o.fa == "General" && (o = generateCellValue(s.v)[1]),
                            /^(w|W)((0?)|(0\.0+))$/.test(o.fa)) {
                            o.fa.indexOf(".") > -1 ? o.fa.substr(-2) == ".0" ? e.updateFormat(t, "ct", o.fa.split(".")[0]) : e.updateFormat(t, "ct", o.fa.substr(0, o.fa.length - 1)) : e.updateFormat(t, "ct", o.fa);
                            return
                        }
                        let d = ""
                            , f = ""
                            , m = [];
                        if (o.fa.indexOf(".") > -1)
                            m = o.fa.split("."),
                                d = m[0],
                                f = m[1];
                        else
                            return;
                        m = f.split("");
                        let g = "";
                        for (let v = m.length - 1; v >= 0; v--) {
                            let k = m[v];
                            if (k != "#" && k != "0" && k != "," && isNaN(parseInt(k)))
                                g = k + g;
                            else
                                break
                        }
                        let y = "";
                        if (o.fa.indexOf(".") > -1) {
                            let v = f;
                            g.length > 0 && (v = f.replace(g, ""));
                            let k = v.replace(/#/g, "0");
                            k = k.substr(0, k.length - 1),
                                k == "" ? y = d + g : y = d + "." + k + g
                        }
                        e.updateFormat(t, "ct", y)
                    }),
                    $("#luckysheet-icon-fmt-decimal-increase").click(function () {
                        let t = editor.deepCopyFlowData(store.flowdata)
                            , l = store.luckysheet_select_save[0].row_focus
                            , a = store.luckysheet_select_save[0].column_focus
                            , o = e.checkstatus(t, l, a, "ct")
                            , s = t[l][a];

                        if (o == null || s == null || isNaN(Number(s.v))) return;
                        //if (o == null || o.t != "n")
                        //    return;
                        if (o.fa == "General" && (o = generateCellValue(s.v)[1]),
                            o.fa == "General") {
                            e.updateFormat(t, "ct", "#.0");
                            return
                        }
                        if (/^(w|W)((0?)|(0\.0+))$/.test(o.fa)) {
                            o.fa.indexOf(".") > -1 ? e.updateFormat(t, "ct", o.fa + "0") : o.fa.substr(-1) == "0" ? e.updateFormat(t, "ct", o.fa + ".0") : e.updateFormat(t, "ct", o.fa + "0.0");
                            return
                        }
                        let d = ""
                            , f = ""
                            , m = [];
                        o.fa.indexOf(".") > -1 ? (m = o.fa.split("."),
                            d = m[0],
                            f = m[1]) : f = o.fa,
                            m = f.split("");
                        let g = "";
                        for (let v = m.length - 1; v >= 0; v--) {
                            let k = m[v];
                            if (k != "#" && k != "0" && k != "," && isNaN(parseInt(k)))
                                g = k + g;
                            else
                                break
                        }
                        let y = "";
                        if (o.fa.indexOf(".") > -1) {
                            let v = f;
                            g.length > 0 && (v = f.replace(g, ""));
                            let k = v.replace(/#/g, "0");
                            k += "0",
                                y = d + "." + k + g
                        } else
                            g.length > 0 ? y = f.replace(g, "") + ".0" + g : y = f + ".0" + g;
                        e.updateFormat(t, "ct", y)
                    }),
                    $("#luckysheet-icon-fmt-other").click(function () {
                        let t = getLocale()
                            , l = t.format
                            , a = t.defaultFmt
                            , o = $(this).attr("id") + "-menuButton"
                            , s = $("#" + o);
                        if (s.length == 0) {
                            let m = a
                                , g = e.createButtonMenu(m)
                                , y = xe(e.menu, {
                                    id: "fmt-other",
                                    item: g,
                                    subclass: "",
                                    sub: ""
                                })
                                , v = [{
                                    text: l.moreCurrency + "...",
                                    value: "morecurrency",
                                    example: ""
                                }, {
                                    text: l.moreDateTime + "...",
                                    value: "moredatetime",
                                    example: ""
                                }, {
                                    text: l.moreNumber + "...",
                                    value: "moredigit",
                                    example: ""
                                }]
                                , k = e.createButtonMenu(v)
                                , b = xe(e.menu, {
                                    id: "fmtOtherSelf",
                                    item: k,
                                    subclass: "luckysheet-menuButton-sub"
                                });
                            $("body").append(y + b),
                                s = $("#" + o).width(250),
                                e.focus(s),
                                s.find(".luckysheet-cols-menuitem").click(function () {
                                    s.hide(),
                                        rt();
                                    let w = $(this)
                                        , x = w.attr("itemvalue")
                                        , C = w.attr("itemname");
                                    if ($("#luckysheet-icon-fmt-other").find(".luckysheet-toolbar-menu-button-caption").html(" " + C + " "),
                                        x == "fmtOtherSelf")
                                        return;
                                    let S = editor.deepCopyFlowData(store.flowdata);
                                    e.focus(s, x),
                                        e.updateFormat(S, "ct", x)
                                }),
                                $("#luckysheet-icon-fmtOtherSelf-menuButton").find(".luckysheet-cols-menuitem").click(function () {
                                    s.hide(),
                                        $("#luckysheet-icon-fmtOtherSelf-menuButton").hide(),
                                        rt();
                                    let w = $(this).attr("itemvalue");
                                    Yc.createDialog(w),
                                        Yc.init()
                                })
                        } else {
                            let m = $(this).find(".luckysheet-toolbar-menu-button-caption").text().trim()
                                , g = a.find(y => y.text === m);
                            g && e.focus(s, g.value)
                        }
                        let u = $(this).outerWidth()
                            , d = s.outerWidth()
                            , f = $(this).offset().left;
                        d > u && d + f > $("#" + store.container).width() && (f = f - d + u),
                            dl(s, f, $(this).offset().top + 25, "lefttop")
                    }),
                    $("#luckysheet-icon-font-family").mousedown(function (t) {
                        _r(t),
                            t.stopPropagation()
                    }).click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t);
                        if (l.length == 0) {
                            let u = e.createButtonMenu(e.fontSelectList)
                                , d = xe(e.menu, {
                                    id: "font-family",
                                    item: u,
                                    subclass: "",
                                    sub: ""
                                });
                            $("body").append(d),
                                l = $("#" + t).width(200),
                                e.focus(l),
                                l.on("click", ".luckysheet-cols-menuitem", function () {
                                    l.hide(),
                                        rt();
                                    let f = $(this)
                                        , m = f.attr("itemvalue")
                                        , g = f.attr("itemname");
                                    e.focus(l, m),
                                        $("#luckysheet-icon-font-family").find(".luckysheet-toolbar-menu-button-caption").html(" " + g + " ");
                                    let y = editor.deepCopyFlowData(store.flowdata);
                                    e.updateFormat(y, "ff", m)
                                })
                        }
                        let a = $(this).outerWidth()
                            , o = l.outerWidth()
                            , s = $(this).offset().left;
                        o > a && o + s > $("#" + store.container).width() && (s = s - o + a),
                            dl(l, s, $(this).offset().top + 25, "lefttop")
                    }),
                    $("#luckysheet-icon-text-color").mousedown(function (t) {
                        _r(t),
                            t.stopPropagation()
                    }).click(function () {
                        let t = editor.deepCopyFlowData(store.flowdata)
                            , l = $(this).attr("color");
                        l == null && (l = "#000000"),
                            e.updateFormat(t, "fc", l)
                    }),
                    $("#luckysheet-icon-text-color-menu").mousedown(function (t) {
                        _r(t),
                            t.stopPropagation()
                    }).click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t);
                        if (l.length == 0) {
                            let d = getLocale()
                                , f = d.toolbar
                                , m = d.button
                                , g = d.alternatingColors
                                , y = [{
                                    name: f.alternatingColors + "...",
                                    id: "luckysheet-color-alternate",
                                    example: ""
                                }]
                                , v = e.createButtonMenu(y)
                                , k = "text-color-self"
                                , b = xe(e.coloritem, {
                                    class: "luckysheet-icon-alternateformat",
                                    name: f.alternatingColors + "..."
                                })
                                , w = xe(e.color, {
                                    id: t,
                                    coloritem: b,
                                    colorself: k,
                                    sub: "",
                                    resetColor: f.resetColor
                                });
                            $("body").append(w),
                                l = $("#" + t),
                                $("#" + t).find(".luckysheet-color-selected").spectrum({
                                    showPalette: !0,
                                    showPaletteOnly: !0,
                                    preferredFormat: "hex",
                                    clickoutFiresChange: !1,
                                    showInitial: !0,
                                    showInput: !0,
                                    flat: !0,
                                    hideAfterPaletteSelect: !0,
                                    showSelectionPalette: !0,
                                    maxPaletteSize: 8,
                                    maxSelectionSize: 8,
                                    cancelText: m.cancel,
                                    chooseText: m.confirm,
                                    togglePaletteMoreText: f.customColor,
                                    togglePaletteLessText: f.collapse,
                                    togglePaletteOnly: !0,
                                    clearText: f.clearText,
                                    color: settings.defaultTextColor,
                                    noColorSelectedText: f.noColorSelectedText,
                                    localStorageKey: "spectrum.textcolor" + server.gridKey,
                                    palette: [["#000", "#444", "#666", "#999", "#ccc", "#eee", "#f3f3f3", "#fff"], ["#f00", "#f90", "#ff0", "#0f0", "#0ff", "#00f", "#90f", "#f0f"], ["#f4cccc", "#fce5cd", "#fff2cc", "#d9ead3", "#d0e0e3", "#cfe2f3", "#d9d2e9", "#ead1dc"], ["#ea9999", "#f9cb9c", "#ffe599", "#b6d7a8", "#a2c4c9", "#9fc5e8", "#b4a7d6", "#d5a6bd"], ["#e06666", "#f6b26b", "#ffd966", "#93c47d", "#76a5af", "#6fa8dc", "#8e7cc3", "#c27ba0"], ["#c00", "#e69138", "#f1c232", "#6aa84f", "#45818e", "#3d85c6", "#674ea7", "#a64d79"], ["#900", "#b45f06", "#bf9000", "#38761d", "#134f5c", "#0b5394", "#351c75", "#741b47"], ["#600", "#783f04", "#7f6000", "#274e13", "#0c343d", "#073763", "#20124d", "#4c1130"]],
                                    change: function (x) {
                                        let C = $(this);
                                        x != null ? x = x.toHexString() : x = "#000";
                                        let S = null;
                                        $("#luckysheet-icon-text-color .text-color-bar").css("background-color", x),
                                            $("#luckysheet-icon-text-color").attr("color", x);
                                        let _ = editor.deepCopyFlowData(store.flowdata);
                                        e.updateFormat(_, "fc", x),
                                            l.hide(),
                                            rt()
                                    }
                                }),
                                l.find(".luckysheet-color-reset").click(function () {
                                    l.hide(),
                                        rt();
                                    let x = $("#" + t).find(".luckysheet-color-selected");
                                    x.val("#000000"),
                                        $("#luckysheet-icon-text-color").attr("color", null),
                                        x.spectrum("set", "#000000"),
                                        $("#luckysheet-icon-text-color .luckysheet-color-menu-button-indicator").css("border-bottom-color", "#000000");
                                    let C = editor.deepCopyFlowData(store.flowdata);
                                    e.updateFormat(C, "fc", null)
                                }),
                                l.find(".luckysheet-icon-alternateformat").click(function () {
                                    if (l.hide(),
                                        rt(),
                                        store.luckysheet_select_save.length > 1) {
                                        de() ? alert(g.errorInfo) : tooltip.info(g.errorInfo, "");
                                        return
                                    }
                                    let x = lsDeepCopyObject(store.luckysheet_select_save[0]);
                                    Zt.rangeIsExists(x)[0] || (Zt.modelfocusIndex = 0,
                                        Zt.new(x)),
                                        Zt.init(),
                                        Zt.perfect()
                                })
                        }
                        let a = $(this).outerWidth()
                            , o = l.outerWidth()
                            , s = $(this).offset().left;
                        o > a && o + s > $("#" + store.container).width() && (s = s - o + a);
                        let u = $(this).offset().top + 26;
                        setTimeout(function () {
                            let d = $("#" + t).find(".luckysheet-color-selected");
                            d.spectrum("set", d.val()),
                                dl(l, s - 28, u, "lefttop")
                        }, 1)
                    }),
                    $("#luckysheet-icon-cell-color").click(function () {
                        let t = editor.deepCopyFlowData(store.flowdata)
                            , l = $(this).attr("color");
                        l == null && (l = "#ffffff"),
                            e.updateFormat(t, "bg", l)
                    }),
                    $("#luckysheet-icon-cell-color-menu").click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t);
                        if (l.length == 0) {
                            let d = "cell-color-self"
                                , f = getLocale()
                                , m = f.toolbar
                                , g = f.button
                                , y = f.alternatingColors
                                , v = xe(e.coloritem, {
                                    class: "luckysheet-icon-alternateformat",
                                    name: m.alternatingColors + "..."
                                })
                                , k = xe(e.color, {
                                    id: t,
                                    coloritem: v,
                                    colorself: d,
                                    sub: "",
                                    resetColor: m.resetColor
                                });
                            $("body").append(k),
                                l = $("#" + t),
                                $("#" + t).find(".luckysheet-color-selected").spectrum({
                                    showPalette: !0,
                                    showPaletteOnly: !0,
                                    preferredFormat: "hex",
                                    clickoutFiresChange: !1,
                                    showInitial: !0,
                                    showInput: !0,
                                    flat: !0,
                                    hideAfterPaletteSelect: !0,
                                    showSelectionPalette: !0,
                                    maxPaletteSize: 8,
                                    maxSelectionSize: 8,
                                    color: settings.defaultCellColor,
                                    cancelText: g.cancel,
                                    chooseText: g.confirm,
                                    togglePaletteMoreText: m.customColor,
                                    togglePaletteLessText: m.collapse,
                                    togglePaletteOnly: !0,
                                    clearText: m.clearText,
                                    noColorSelectedText: m.noColorSelectedText,
                                    localStorageKey: "spectrum.bgcolor" + server.gridKey,
                                    palette: [["#000", "#444", "#666", "#999", "#ccc", "#eee", "#f3f3f3", "#fff"], ["#f00", "#f90", "#ff0", "#0f0", "#0ff", "#00f", "#90f", "#f0f"], ["#f4cccc", "#fce5cd", "#fff2cc", "#d9ead3", "#d0e0e3", "#cfe2f3", "#d9d2e9", "#ead1dc"], ["#ea9999", "#f9cb9c", "#ffe599", "#b6d7a8", "#a2c4c9", "#9fc5e8", "#b4a7d6", "#d5a6bd"], ["#e06666", "#f6b26b", "#ffd966", "#93c47d", "#76a5af", "#6fa8dc", "#8e7cc3", "#c27ba0"], ["#c00", "#e69138", "#f1c232", "#6aa84f", "#45818e", "#3d85c6", "#674ea7", "#a64d79"], ["#900", "#b45f06", "#bf9000", "#38761d", "#134f5c", "#0b5394", "#351c75", "#741b47"], ["#600", "#783f04", "#7f6000", "#274e13", "#0c343d", "#073763", "#20124d", "#4c1130"]],
                                    change: function (b) {
                                        let w = $(this);
                                        b != null ? b = b.toHexString() : b = "#fff";
                                        let x = null;
                                        $("#luckysheet-icon-cell-color .text-color-bar").css("background-color", b),
                                            $("#luckysheet-icon-cell-color").attr("color", b);
                                        let C = editor.deepCopyFlowData(store.flowdata);
                                        e.updateFormat(C, "bg", b),
                                            l.hide(),
                                            rt()
                                    }
                                }),
                                l.find(".luckysheet-color-reset").click(function () {
                                    l.hide(),
                                        rt();
                                    let b = $("#" + t).find(".luckysheet-color-selected");
                                    b.val("#ffffff"),
                                        $("#luckysheet-icon-cell-color").attr("color", null),
                                        b.spectrum("set", "#ffffff"),
                                        $("#luckysheet-icon-cell-color .luckysheet-color-menu-button-indicator").css("border-bottom-color", "#ffffff");
                                    let w = editor.deepCopyFlowData(store.flowdata);
                                    e.updateFormat(w, "bg", null)
                                }),
                                l.find(".luckysheet-icon-alternateformat").click(function () {
                                    if (!Fl()) {
                                        tooltip.info("", getLocale().pivotTable.errorNotAllowEdit);
                                        return
                                    }
                                    if (l.hide(),
                                        rt(),
                                        store.luckysheet_select_save.length > 1) {
                                        de() ? alert(y.errorInfo) : tooltip.info(y.errorInfo, "");
                                        return
                                    }
                                    let b = lsDeepCopyObject(store.luckysheet_select_save[0]);
                                    Zt.rangeIsExists(b)[0] || (Zt.modelfocusIndex = 0,
                                        Zt.new(b)),
                                        Zt.init(),
                                        Zt.perfect()
                                }),
                                $("#" + t).find(".luckysheet-color-selected").val("#fff")
                        }
                        let a = $(this).outerWidth()
                            , o = l.outerWidth()
                            , s = $(this).offset().left;
                        o > a && o + s > $("#" + store.container).width() && (s = s - o + a);
                        let u = $(this).offset().top + 26;
                        setTimeout(function () {
                            let d = $("#" + t).find(".luckysheet-color-selected");
                            d.spectrum("set", d.val()),
                                dl(l, s - 28, u, "lefttop")
                        }, 1)
                    });
                let n = null;
                $("#luckysheet-icon-font-size").mousedown(function (t) {
                    if (parseInt($("#luckysheet-input-box").css("top")) > 0) {
                        let l = window.getSelection();
                        if (l.type != "None") {
                            let a = l.getRangeAt(0);
                            a.collapsed || (store.inlineStringEditRange = a.cloneRange())
                        }
                    }
                    _r(t),
                        t.stopPropagation()
                }).click(function () {
                    let t = $(this).attr("id") + "-menuButton"
                        , l = $("#" + t);
                    if (l.length == 0) {
                        let d = [{
                            text: "9",
                            value: "9",
                            example: ""
                        }, {
                            text: "10",
                            value: "10",
                            example: ""
                        }, {
                            text: "11",
                            value: "11",
                            example: ""
                        }, {
                            text: "12",
                            value: "12",
                            example: ""
                        }, {
                            text: "14",
                            value: "14",
                            example: ""
                        }, {
                            text: "16",
                            value: "16",
                            example: ""
                        }, {
                            text: "18",
                            value: "18",
                            example: ""
                        }, {
                            text: "20",
                            value: "20",
                            example: ""
                        }, {
                            text: "22",
                            value: "22",
                            example: ""
                        }, {
                            text: "24",
                            value: "24",
                            example: ""
                        }, {
                            text: "26",
                            value: "26",
                            example: ""
                        }, {
                            text: "28",
                            value: "28",
                            example: ""
                        }, {
                            text: "36",
                            value: "36",
                            example: ""
                        }, {
                            text: "48",
                            value: "48",
                            example: ""
                        }, {
                            text: "72",
                            value: "72",
                            example: ""
                        }]
                            , f = e.createButtonMenu(d)
                            , m = xe(e.menu, {
                                id: "font-size",
                                item: f,
                                subclass: "",
                                sub: ""
                            });
                        $("body").append(m),
                            l = $("#" + t).width(150),
                            e.focus(l, 10),
                            l.find(".luckysheet-cols-menuitem").click(function () {
                                l.hide(),
                                    rt();
                                let g = $(this)
                                    , y = g.attr("itemvalue")
                                    , v = $("#luckysheet-icon-font-size input");
                                $("#luckysheet-icon-font-size").attr("itemvalue", y),
                                    e.focus(l, y),
                                    v.val(y);
                                let k = editor.deepCopyFlowData(store.flowdata);
                                e.updateFormat(k, "fs", y),
                                    clearTimeout(n)
                            })
                    }
                    let a = $(this).outerWidth()
                        , o = l.outerWidth()
                        , s = $("#luckysheet-icon-font-size").attr("itemvalue");
                    s == null && (s = 10),
                        e.focus(l, s);
                    let u = $(this).offset().left;
                    o > a && o + u > $("#" + store.container).width() && (u = u - o + a),
                        dl(l, u, $(this).offset().top + 25, "lefttop")
                }).find("input.luckysheet-toolbar-textinput").keydown(function (t) {
                    _r(t),
                        t.stopPropagation()
                }).keyup(function (t) {
                    if (t.keyCode != 13)
                        return;
                    let l = $(this)
                        , a = parseInt(l.val())
                        , o = $("#luckysheet-icon-font-size-menuButton");
                    e.focus(o, a);
                    let s = editor.deepCopyFlowData(store.flowdata);
                    e.updateFormat(s, "fs", a),
                        n = setTimeout(function () {
                            o.hide(),
                                l.blur()
                        }, 200)
                }),
                    $("#luckysheet-icon-border-all").click(function () {
                        if (!Fl()) {
                            tooltip.info("", getLocale().pivotTable.errorNotAllowEdit);
                            return
                        }
                        if (!$r(store.currentSheetIndex))
                            return;
                        let t = editor.deepCopyFlowData(store.flowdata)
                            , l = $(this).attr("type");
                        l == null && (l = "border-all");
                        let a = "luckysheet-icon-borderColor-menuButton"
                            , o = $("#" + a).find(".luckysheet-color-selected").val()
                            , s = $("#luckysheetborderSizepreview").attr("itemvalue");
                        (o == null || o == "") && (o = "#000"),
                            (s == null || s == "") && (s = "1");
                        let u = lsDeepCopyObject(store.config);
                        u.borderInfo == null && (u.borderInfo = []);
                        let d = {
                            rangeType: "range",
                            borderType: l,
                            color: o,
                            style: s,
                            range: lsDeepCopyArray(store.luckysheet_select_save)
                        };
                        if (u.borderInfo.push(d),
                            store.clearjfundo) {
                            store.jfundo.length = 0;
                            let f = [];
                            f.type = "borderChange",
                                f.config = lsDeepCopyObject(store.config),
                                f.curconfig = lsDeepCopyObject(u),
                                f.sheetIndex = store.currentSheetIndex,
                                store.jfredo.push(f)
                        }
                        server.saveParam("cg", store.currentSheetIndex, u.borderInfo, {
                            k: "borderInfo"
                        }),
                            store.config = u,
                            store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                            setTimeout(function () {
                                redrawGrid()
                            }, 1)
                    }),
                    $("#luckysheet-icon-border-menu").click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t);
                        if (l.length == 0) {
                            let u = 10
                                , d = 120
                                , f = getLocale()
                                , m = f.border
                                , g = f.toolbar
                                , y = f.button
                                , v = [{
                                    text: m.borderTop,
                                    value: "border-top",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block luckysheet-material-icon luckysheet-mousedown-cancel" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-border-top iconfont luckysheet-iconfont-shangbiankuang" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: m.borderBottom,
                                    value: "border-bottom",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block luckysheet-material-icon luckysheet-mousedown-cancel" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-border-bottom iconfont luckysheet-iconfont-xiabiankuang" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: m.borderLeft,
                                    value: "border-left",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block luckysheet-material-icon luckysheet-mousedown-cancel" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-border-left iconfont luckysheet-iconfont-zuobiankuang" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: m.borderRight,
                                    value: "border-right",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block luckysheet-material-icon luckysheet-mousedown-cancel" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-border-right iconfont luckysheet-iconfont-youbiankuang" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: "",
                                    value: "split",
                                    example: ""
                                }, {
                                    text: m.borderNone,
                                    value: "border-none",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block luckysheet-material-icon luckysheet-mousedown-cancel" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-border-none iconfont luckysheet-iconfont-wubiankuang" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: m.borderAll,
                                    value: "border-all",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block luckysheet-material-icon luckysheet-mousedown-cancel" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-border-all iconfont luckysheet-iconfont-quanjiabiankuang" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: m.borderOutside,
                                    value: "border-outside",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block luckysheet-material-icon luckysheet-mousedown-cancel" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-border-outside iconfont luckysheet-iconfont-sizhoujiabiankuang" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: "",
                                    value: "split",
                                    example: ""
                                }, {
                                    text: m.borderInside,
                                    value: "border-inside",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block luckysheet-material-icon luckysheet-mousedown-cancel" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-border-inside iconfont luckysheet-iconfont-neikuangxian" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: m.borderHorizontal,
                                    value: "border-horizontal",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block luckysheet-material-icon luckysheet-mousedown-cancel" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-border-horizontal iconfont luckysheet-iconfont-neikuanghengxian" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: m.borderVertical,
                                    value: "border-vertical",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block luckysheet-material-icon luckysheet-mousedown-cancel" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-border-vertical iconfont luckysheet-iconfont-neikuangshuxian" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: "",
                                    value: "split",
                                    example: ""
                                }, {
                                    text: "<span id='luckysheet-icon-borderColor-linecolor' class='luckysheet-mousedown-cancel' style='border-bottom:3px solid #000;'>" + m.borderColor + "</span>",
                                    value: "borderColor",
                                    example: "more"
                                }, {
                                    text: "" + m.borderSize + "<img id='luckysheetborderSizepreview' width=100 height=10 src='data:image/gif;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQImWNgYGBgAAAABQABh6FO1AAAAABJRU5ErkJggg==' style='position:absolute;bottom:-5px;right:0px;width:100px;height:10px;'>",
                                    value: "borderSize",
                                    example: "more"
                                }]
                                , k = Jr.border
                                , b = e.createButtonMenu(v)
                                , w = xe(e.menu, {
                                    id: "border-menu",
                                    item: b,
                                    subclass: "",
                                    sub: ""
                                })
                                , x = [{
                                    text: m.borderNone,
                                    value: "0",
                                    example: ""
                                }, {
                                    text: "<canvas type='Thin' class='border-Thin' width=" + d + " height=" + u + " style='width:" + d + "px;height:" + u + "px;position:static;'></canvas>",
                                    value: "1",
                                    example: ""
                                }, {
                                    text: "<canvas type='Hair' class='border-Hair' width=" + d + " height=" + u + " style='width:" + d + "px;height:" + u + "px;position:static;'></canvas>",
                                    value: "2",
                                    example: ""
                                }, {
                                    text: "<canvas type='Dotted' class='border-Dotted' width=" + d + " height=" + u + " style='width:" + d + "px;height:" + u + "px;position:static;'></canvas>",
                                    value: "3",
                                    example: ""
                                }, {
                                    text: "<canvas type='Dashed' class='border-Dashed' width=" + d + " height=" + u + " style='width:" + d + "px;height:" + u + "px;position:static;'></canvas>",
                                    value: "4",
                                    example: ""
                                }, {
                                    text: "<canvas type='DashDot' class='border-DashDot' width=" + d + " height=" + u + " style='width:" + d + "px;height:" + u + "px;position:static;'></canvas>",
                                    value: "5",
                                    example: ""
                                }, {
                                    text: "<canvas type='DashDotDot' class='border-DashDotDot' width=" + d + " height=" + u + " style='width:" + d + "px;height:" + u + "px;position:static;'></canvas>",
                                    value: "6",
                                    example: ""
                                }, {
                                    text: "<canvas type='Medium' class='border-Medium' width=" + d + " height=" + u + " style='width:" + d + "px;height:" + u + "px;position:static;'></canvas>",
                                    value: "8",
                                    example: ""
                                }, {
                                    text: "<canvas type='MediumDashed' class='border-MediumDashed' width=" + d + " height=" + u + " style='width:" + d + "px;height:" + u + "px;position:static;'></canvas>",
                                    value: "9",
                                    example: ""
                                }, {
                                    text: "<canvas type='MediumDashDot' class='border-MediumDashDot' width=" + d + " height=" + u + " style='width:" + d + "px;height:" + u + "px;position:static;'></canvas>",
                                    value: "10",
                                    example: ""
                                }, {
                                    text: "<canvas type='MediumDashDotDot' class='border-MediumDashDotDot' width=" + d + " height=" + u + " style='width:" + d + "px;height:" + u + "px;position:static;'></canvas>",
                                    value: "11",
                                    example: ""
                                }, {
                                    text: "<canvas type='Thick' class='border-Thick' width=" + d + " height=" + u + " style='width:" + d + "px;height:" + u + "px;position:static;'></canvas>",
                                    value: "13",
                                    example: ""
                                }]
                                , C = e.createButtonMenu(x)
                                , S = xe(e.menu, {
                                    id: "borderSize",
                                    item: C,
                                    subclass: "luckysheet-menuButton-sub"
                                })
                                , _ = "luckysheet-icon-borderSize-menuButton"
                                , T = "luckysheet-icon-borderColor-menuButton"
                                , A = xe(e.color, {
                                    id: T,
                                    coloritem: "",
                                    colorself: "",
                                    sub: "luckysheet-menuButton-sub",
                                    resetColor: g.resetColor
                                });
                            $("body").append(w + A + S),
                                l = $("#" + t).width(170),
                                e.focus(l, "border-all"),
                                $("#" + _ + " canvas").each(function (R) {
                                    let I = $(this).attr("type")
                                        , F = $(this).closest(".luckysheet-cols-menuitem").attr("itemvalue")
                                        , N = $(this).addClass("luckysheet-mousedown-cancel").get(0).getContext("2d");
                                    N.translate(.5, .5),
                                        e.setLineDash(N, F, "h", 0, 5, 100, 5),
                                        N.strokeStyle = "#000000",
                                        N.stroke(),
                                        N.closePath()
                                }),
                                $("#" + _ + " .luckysheet-cols-menuitem").click(function () {
                                    $("#" + _).hide();
                                    let R = $(this)
                                        , I = R.attr("itemvalue");
                                    if (I == 0)
                                        $("#luckysheetborderSizepreview").attr("src", "data:image/gif;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQImWNgYGBgAAAABQABh6FO1AAAAABJRU5ErkJggg==").attr("itemvalue", null);
                                    else {
                                        let F = R.find("canvas").get(0).toDataURL("image/png");
                                        $("#luckysheetborderSizepreview").attr("src", F).attr("itemvalue", I)
                                    }
                                    e.focus($("#" + _), I)
                                }),
                                l.find(".luckysheet-cols-menuitem").click(function () {
                                    if (!Fl()) {
                                        tooltip.info("", getLocale().pivotTable.errorNotAllowEdit);
                                        return
                                    }
                                    l.hide(),
                                        rt();
                                    let R = $(this)
                                        , I = R.attr("itemvalue");
                                    if (I == "borderColor" || I == "borderSize" || !$r(store.currentSheetIndex))
                                        return;
                                    let F = editor.deepCopyFlowData(store.flowdata)
                                        , N = $("#" + T).find(".luckysheet-color-selected").val()
                                        , D = $("#luckysheetborderSizepreview").attr("itemvalue");
                                    (N == null || N == "") && (N = "#000"),
                                        (D == null || D == "") && (D = "1");
                                    let E = lsDeepCopyObject(store.config);
                                    E.borderInfo == null && (E.borderInfo = []);
                                    let P = {
                                        rangeType: "range",
                                        borderType: I,
                                        color: N,
                                        style: D,
                                        range: lsDeepCopyArray(store.luckysheet_select_save)
                                    };
                                    if (E.borderInfo.push(P),
                                        store.clearjfundo) {
                                        store.jfundo.length = 0;
                                        let O = [];
                                        O.type = "borderChange",
                                            O.config = lsDeepCopyObject(store.config),
                                            O.curconfig = lsDeepCopyObject(E),
                                            O.sheetIndex = store.currentSheetIndex,
                                            store.jfredo.push(O)
                                    }
                                    server.saveParam("cg", store.currentSheetIndex, E.borderInfo, {
                                        k: "borderInfo"
                                    }),
                                        store.config = E,
                                        store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                                        setTimeout(function () {
                                            redrawGrid()
                                        }, 1),
                                        $("#luckysheet-icon-border-all").attr("type", I),
                                        $("#luckysheet-icon-border-all").find(".luckysheet-icon-img-container").removeAttr("class").addClass("luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-" + I + k[I]),
                                        e.focus(l, I)
                                }),
                                $("#" + T).find(".luckysheet-color-selected").spectrum({
                                    showPalette: !0,
                                    showPaletteOnly: !0,
                                    preferredFormat: "hex",
                                    clickoutFiresChange: !1,
                                    showInitial: !0,
                                    showInput: !0,
                                    flat: !0,
                                    hideAfterPaletteSelect: !0,
                                    showSelectionPalette: !0,
                                    maxPaletteSize: 8,
                                    maxSelectionSize: 8,
                                    color: "#000",
                                    cancelText: y.cancel,
                                    chooseText: y.confirm,
                                    togglePaletteMoreText: g.customColor,
                                    togglePaletteLessText: g.collapse,
                                    togglePaletteOnly: !0,
                                    clearText: g.clearText,
                                    noColorSelectedText: g.noColorSelectedText,
                                    localStorageKey: "spectrum.bordercolor" + server.gridKey,
                                    palette: [["#000", "#444", "#666", "#999", "#ccc", "#eee", "#f3f3f3", "#fff"], ["#f00", "#f90", "#ff0", "#0f0", "#0ff", "#00f", "#90f", "#f0f"], ["#f4cccc", "#fce5cd", "#fff2cc", "#d9ead3", "#d0e0e3", "#cfe2f3", "#d9d2e9", "#ead1dc"], ["#ea9999", "#f9cb9c", "#ffe599", "#b6d7a8", "#a2c4c9", "#9fc5e8", "#b4a7d6", "#d5a6bd"], ["#e06666", "#f6b26b", "#ffd966", "#93c47d", "#76a5af", "#6fa8dc", "#8e7cc3", "#c27ba0"], ["#c00", "#e69138", "#f1c232", "#6aa84f", "#45818e", "#3d85c6", "#674ea7", "#a64d79"], ["#900", "#b45f06", "#bf9000", "#38761d", "#134f5c", "#0b5394", "#351c75", "#741b47"], ["#600", "#783f04", "#7f6000", "#274e13", "#0c343d", "#073763", "#20124d", "#4c1130"]],
                                    change: function (R) {
                                        let I = $(this);
                                        R != null ? R = R.toHexString() : R = "#000";
                                        let F = null;
                                        $("#luckysheet-icon-borderColor-linecolor").css("border-bottom-color", R),
                                            $("#" + T).find(".luckysheet-color-selected").val(R)
                                    }
                                }),
                                $("#" + T).find(".luckysheet-color-reset").click(function () {
                                    let R = $("#" + T).find(".luckysheet-color-selected");
                                    R.val("#000"),
                                        $("#luckysheet-icon-cell-color").attr("color", null),
                                        R.spectrum("set", "#000"),
                                        $("#luckysheet-icon-borderColor-linecolor").css("border-bottom-color", "#000")
                                })
                        }
                        let a = $(this).outerWidth()
                            , o = l.outerWidth()
                            , s = $(this).offset().left;
                        o > a && o + s > $("#" + store.container).width() && (s = s - o + a),
                            dl(l, s - 28, $(this).offset().top + 25, "lefttop")
                    }),
                    $("#luckysheet-icon-merge-button").click(function () {
                        let l = getLocale().merge;
                        if (!qr(store.currentSheetIndex))
                            return;
                        if (Yr()) {
                            de() ? alert(l.overlappingError) : tooltip.info(l.overlappingError, "");
                            return
                        }
                        if (store.config.merge != null) {
                            let o = !1;
                            for (let s = 0; s < store.luckysheet_select_save.length; s++) {
                                let u = store.luckysheet_select_save[s].row[0]
                                    , d = store.luckysheet_select_save[s].row[1]
                                    , f = store.luckysheet_select_save[s].column[0]
                                    , m = store.luckysheet_select_save[s].column[1];
                                if (o = Dt(store.config, u, d, f, m),
                                    o)
                                    break
                            }
                            if (o) {
                                de() ? alert(l.partiallyError) : tooltip.info(l.partiallyError, "");
                                return
                            }
                        }
                        let a = editor.deepCopyFlowData(store.flowdata);
                        e.updateFormat_mc(a, "mergeAll")
                    }),
                    $("#luckysheet-icon-merge-menu").click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t);
                        if (l.length == 0) {
                            let d = getLocale().merge
                                , f = [{
                                    text: d.mergeAll,
                                    value: "mergeAll",
                                    example: ""
                                }, {
                                    text: d.mergeV,
                                    value: "mergeV",
                                    example: ""
                                }, {
                                    text: d.mergeH,
                                    value: "mergeH",
                                    example: ""
                                }, {
                                    text: d.mergeCancel,
                                    value: "mergeCancel",
                                    example: ""
                                }]
                                , m = e.createButtonMenu(f)
                                , g = xe(e.menu, {
                                    id: "merge-menu",
                                    item: m,
                                    subclass: "",
                                    sub: ""
                                });
                            $("body").append(g),
                                l = $("#" + t),
                                e.focus(l),
                                l.find(".luckysheet-cols-menuitem").click(function () {
                                    if (l.hide(),
                                        rt(),
                                        Yr()) {
                                        de() ? alert(d.overlappingError) : tooltip.info(d.overlappingError, "");
                                        return
                                    }
                                    if (store.config.merge != null) {
                                        let b = !1;
                                        for (let w = 0; w < store.luckysheet_select_save.length; w++) {
                                            let x = store.luckysheet_select_save[w].row[0]
                                                , C = store.luckysheet_select_save[w].row[1]
                                                , S = store.luckysheet_select_save[w].column[0]
                                                , _ = store.luckysheet_select_save[w].column[1];
                                            if (b = Dt(store.config, x, C, S, _),
                                                b)
                                                break
                                        }
                                        if (b) {
                                            de() ? alert(d.partiallyError) : tooltip.info(d.partiallyError, "");
                                            return
                                        }
                                    }
                                    let y = $(this)
                                        , v = y.attr("itemvalue");
                                    e.focus(l, v);
                                    let k = editor.deepCopyFlowData(store.flowdata);
                                    e.updateFormat_mc(k, v)
                                })
                        }
                        let a = $(this).outerWidth()
                            , o = l.outerWidth()
                            , s = $(this).offset().left;
                        o > a && o + s > $("#" + store.container).width() && (s = s - o + a),
                            dl(l, s - 28, $(this).offset().top + 25, "lefttop")
                    }),
                    $("#luckysheet-icon-align").click(function () {
                        let t = $("#luckysheet-icon-align").attr("type");
                        t == null && (t = "left");
                        let l = editor.deepCopyFlowData(store.flowdata);
                        e.updateFormat(l, "ht", t)
                    }),
                    $("#luckysheet-icon-align-menu").click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t);
                        if (l.length == 0) {
                            let d = getLocale().align
                                , f = [{
                                    text: d.left,
                                    value: "left",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-align-left iconfont luckysheet-iconfont-wenbenzuoduiqi" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: d.center,
                                    value: "center",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-align-center iconfont luckysheet-iconfont-wenbenjuzhongduiqi" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: d.right,
                                    value: "right",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-align-right iconfont luckysheet-iconfont-wenbenyouduiqi" style="user-select: none;"> </div> </div>'
                                }]
                                , m = Jr.align
                                , g = e.createButtonMenu(f)
                                , y = xe(e.menu, {
                                    id: "align-menu",
                                    item: g,
                                    subclass: "",
                                    sub: ""
                                });
                            $("body").append(y),
                                l = $("#" + t).width(120),
                                e.focus(l),
                                l.find(".luckysheet-cols-menuitem").click(function () {
                                    l.hide(),
                                        rt();
                                    let v = $(this)
                                        , k = v.attr("itemvalue");
                                    e.focus(l, k),
                                        $("#luckysheet-icon-align").attr("type", k).find(".luckysheet-icon-img-container").removeAttr("class").addClass("luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-align-" + k + m[k]);
                                    let w = editor.deepCopyFlowData(store.flowdata);
                                    e.updateFormat(w, "ht", k)
                                })
                        }
                        let a = $(this).outerWidth()
                            , o = l.outerWidth()
                            , s = $(this).offset().left;
                        o > a && o + s > $("#" + store.container).width() && (s = s - o + a),
                            dl(l, s - 28, $(this).offset().top + 25, "lefttop")
                    }),
                    $("#luckysheet-icon-valign").click(function () {
                        let t = $("#luckysheet-icon-valign").attr("type");
                        t == null && (t = "bottom");
                        let l = editor.deepCopyFlowData(store.flowdata);
                        e.updateFormat(l, "vt", t)
                    }),
                    $("#luckysheet-icon-valign-menu").click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t)
                            , o = getLocale().align;
                        if (l.length == 0) {
                            let f = [{
                                text: o.top,
                                value: "top",
                                example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-valign-top iconfont luckysheet-iconfont-dingbuduiqi" style="user-select: none;"> </div> </div>'
                            }, {
                                text: o.middle,
                                value: "middle",
                                example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-valign-middle iconfont luckysheet-iconfont-shuipingduiqi" style="user-select: none;"> </div> </div>'
                            }, {
                                text: o.bottom,
                                value: "bottom",
                                example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-valign-bottom iconfont luckysheet-iconfont-dibuduiqi" style="user-select: none;"> </div> </div>'
                            }]
                                , m = Jr.align
                                , g = e.createButtonMenu(f)
                                , y = xe(e.menu, {
                                    id: "valign-menu",
                                    item: g,
                                    subclass: "",
                                    sub: ""
                                });
                            $("body").append(y),
                                l = $("#" + t).width(120),
                                e.focus(l, "bottom"),
                                l.find(".luckysheet-cols-menuitem").click(function () {
                                    l.hide(),
                                        rt();
                                    let v = $(this)
                                        , k = v.attr("itemvalue");
                                    e.focus(l, k),
                                        $("#luckysheet-icon-valign").attr("type", k).find(".luckysheet-icon-img-container").removeAttr("class").addClass("luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-valign-" + k + m[k]);
                                    let w = editor.deepCopyFlowData(store.flowdata);
                                    e.updateFormat(w, "vt", k)
                                })
                        }
                        let s = $(this).outerWidth()
                            , u = l.outerWidth()
                            , d = $(this).offset().left;
                        u > s && u + d > $("#" + store.container).width() && (d = d - u + s),
                            dl(l, d - 28, $(this).offset().top + 25, "lefttop")
                    }),
                    $("#luckysheet-icon-textwrap-menu").click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t);
                        if (l.length == 0) {
                            let d = getLocale().textWrap
                                , f = [{
                                    text: d.overflow,
                                    value: "overflow",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-textwrap-overflow iconfont luckysheet-iconfont-yichu1" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: d.wrap,
                                    value: "wrap",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-textwrap-wrap iconfont luckysheet-iconfont-zidonghuanhang" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: d.clip,
                                    value: "clip",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-textwrap-clip iconfont luckysheet-iconfont-jieduan" style="user-select: none;"> </div> </div>'
                                }]
                                , m = Jr.textWrap
                                , g = e.createButtonMenu(f)
                                , y = xe(e.menu, {
                                    id: "textwrap-menu",
                                    item: g,
                                    subclass: "",
                                    sub: ""
                                });
                            $("body").append(y),
                                l = $("#" + t).width(120),
                                e.focus(l, "clip"),
                                l.find(".luckysheet-cols-menuitem").click(function () {
                                    l.hide(),
                                        rt();
                                    let v = $(this)
                                        , k = v.attr("itemvalue");
                                    e.focus(l, k),
                                        $("#luckysheet-icon-textwrap").attr("type", k).find(".luckysheet-icon-img-container").removeAttr("class").addClass("luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-textwrap-" + k + m[k]);
                                    let w = editor.deepCopyFlowData(store.flowdata);
                                    e.updateFormat(w, "tb", k)
                                })
                        }
                        let a = $(this).outerWidth()
                            , o = l.outerWidth()
                            , s = $(this).offset().left;
                        o > a && o + s > $("#" + store.container).width() && (s = s - o + a),
                            dl(l, s - 28, $(this).offset().top + 25, "lefttop")
                    }),
                    $("#luckysheet-icon-rotation-menu").click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t);
                        if (l.length == 0) {
                            let d = getLocale().rotation
                                , f = [{
                                    text: d.none,
                                    value: "none",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-rotation-none iconfont luckysheet-iconfont-wuxuanzhuang" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: d.angleup,
                                    value: "angleup",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-rotation-angleup iconfont luckysheet-iconfont-xiangshangqingxie" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: d.angledown,
                                    value: "angledown",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-rotation-angledown iconfont luckysheet-iconfont-xiangxiaqingxie" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: d.vertical,
                                    value: "vertical",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-rotation-vertical iconfont luckysheet-iconfont-shupaiwenzi" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: d.rotationUp,
                                    value: "rotation-up",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-rotation-rotation-up iconfont luckysheet-iconfont-wenbenxiangshang" style="user-select: none;"> </div> </div>'
                                }, {
                                    text: d.rotationDown,
                                    value: "rotation-down",
                                    example: '<div class="luckysheet-icon luckysheet-inline-block" style="user-select: none;opacity:1;"> <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-rotation-rotation-down iconfont luckysheet-iconfont-xiangxia90" style="user-select: none;"> </div> </div>'
                                }]
                                , m = Jr.rotation
                                , g = e.createButtonMenu(f)
                                , y = xe(e.menu, {
                                    id: "rotation-menu",
                                    item: g,
                                    subclass: "",
                                    sub: ""
                                });
                            $("body").append(y),
                                l = $("#" + t).width(160),
                                e.focus(l),
                                l.find(".luckysheet-cols-menuitem").click(function () {
                                    l.hide(),
                                        rt();
                                    let v = $(this)
                                        , k = v.attr("itemvalue");
                                    e.focus(l, k),
                                        $("#luckysheet-icon-rotation").attr("type", k).find(".luckysheet-icon-img-container").removeAttr("class").addClass("luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-rotation-" + k + m[k]);
                                    let w = editor.deepCopyFlowData(store.flowdata);
                                    e.updateFormat(w, "tr", k)
                                })
                        }
                        let a = $(this).outerWidth()
                            , o = l.outerWidth()
                            , s = $(this).offset().left;
                        o > a && o + s > $("#" + store.container).width() && (s = s - o + a),
                            dl(l, s - 28, $(this).offset().top + 25, "lefttop")
                    }),
                    $("#luckysheet-icon-freezen-menu").click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t);
                        if (l.length == 0) {
                            let d = getLocale().freezen
                                , f = [{
                                    text: d.freezenRow,
                                    value: "freezenRow",
                                    example: ""
                                }, {
                                    text: d.freezenColumn,
                                    value: "freezenColumn",
                                    example: ""
                                }, {
                                    text: d.freezenRC,
                                    value: "freezenRC",
                                    example: ""
                                }, {
                                    text: "",
                                    value: "split",
                                    example: ""
                                }, {
                                    text: d.freezenRowRange,
                                    value: "freezenRowRange",
                                    example: ""
                                }, {
                                    text: d.freezenColumnRange,
                                    value: "freezenColumnRange",
                                    example: ""
                                }, {
                                    text: d.freezenRCRange,
                                    value: "freezenRCRange",
                                    example: ""
                                }, {
                                    text: "",
                                    value: "split",
                                    example: ""
                                }, {
                                    text: d.freezenCancel,
                                    value: "freezenCancel",
                                    example: ""
                                }]
                                , m = e.createButtonMenu(f)
                                , g = xe(e.menu, {
                                    id: "freezen-menu",
                                    item: m,
                                    subclass: "",
                                    sub: ""
                                });
                            $("body").append(g),
                                l = $("#" + t).width(170),
                                l.find(".luckysheet-cols-menuitem").click(function () {
                                    l.hide(),
                                        rt();
                                    let y = $(this)
                                        , v = y.attr("itemvalue");
                                    // (custom) Excel: freezing at the selection freezes the rows above and the
                                    // columns left of the active cell (it used to include the cell's own row
                                    // and column). In row 1 only columns freeze, in column A only rows, at A1
                                    // nothing. The code below works through the cell it is given, so it gets
                                    // the cell up and to the left; the active cell is restored afterwards.
                                    let _fzSel = null, _fzKeep = null;
                                    if (v == "freezenRowRange" || v == "freezenColumnRange" || v == "freezenRCRange") {
                                        _fzSel = store.luckysheet_select_save[store.luckysheet_select_save.length - 1];
                                        let _r = (_fzSel.row_focus == null ? _fzSel.row[0] : _fzSel.row_focus) - 1
                                            , _c = (_fzSel.column_focus == null ? _fzSel.column[0] : _fzSel.column_focus) - 1
                                            , _wr = v != "freezenColumnRange" && _r >= 0
                                            , _wc = v != "freezenRowRange" && _c >= 0;
                                        v = _wr && _wc ? "freezenRCRange" : _wr ? "freezenRowRange" : _wc ? "freezenColumnRange" : "freezenCancel";
                                        _fzKeep = { row_focus: _fzSel.row_focus, column_focus: _fzSel.column_focus };
                                        _fzSel.row_focus = Math.max(_r, 0), _fzSel.column_focus = Math.max(_c, 0)
                                    }
                                    if (e.focus(l, v),
                                        v === "freezenCancel" && l.find(".fa.fa-check").remove(),
                                        freeze.saveFrozen(v),
                                        v == "freezenRow")
                                        qo();
                                    else if (v == "freezenColumn")
                                        jo();
                                    else if (v == "freezenRC") {
                                        if (freeze.freezenRealFirstRowColumn) {
                                            let k = 0
                                                , b = store.visibledatarow[k] - 2 + store.columnHeaderHeight
                                                , w = [store.visibledatarow[k], k + 1, 0, freeze.cutVolumn(store.visibledatarow, k + 1), b];
                                            freeze.saveFreezen(w, b, null, null),
                                                freeze.createFreezenHorizontal(w, b);
                                            let x = 0
                                                , C = store.visibledatacolumn[x] - 2 + store.rowHeaderWidth
                                                , S = [store.visibledatacolumn[x], x + 1, 0, freeze.cutVolumn(store.visibledatacolumn, x + 1), C];
                                            freeze.saveFreezen(null, null, S, C),
                                                freeze.createFreezenVertical(S, C)
                                        } else {
                                            let k = $("#luckysheet-cell-main").scrollTop()
                                                , b = ot(store.visibledatarow, k);
                                            b == -1 && (b = 0);
                                            let w = store.visibledatarow[b] - 2 - k + store.columnHeaderHeight
                                                , x = [store.visibledatarow[b], b + 1, k, freeze.cutVolumn(store.visibledatarow, b + 1), w];
                                            freeze.saveFreezen(x, w, null, null),
                                                freeze.createFreezenHorizontal(x, w);
                                            let C = $("#luckysheet-cell-main").scrollLeft()
                                                , S = ot(store.visibledatacolumn, C);
                                            S == -1 && (S = 0);
                                            let _ = store.visibledatacolumn[S] - 2 - C + store.rowHeaderWidth
                                                , T = [store.visibledatacolumn[S], S + 1, C, freeze.cutVolumn(store.visibledatacolumn, S + 1), _];
                                            freeze.saveFreezen(null, null, T, _),
                                                freeze.createFreezenVertical(T, _)
                                        }
                                        freeze.createAssistCanvas(),
                                            redrawGrid()
                                    } else if (v == "freezenRowRange") {
                                        if (store.luckysheet_select_save == null || store.luckysheet_select_save.length == 0) {
                                            de() ? alert(d.noSeletionError) : tooltip.info(d.noSeletionError, "");
                                            return
                                        }
                                        let k = store.luckysheet_select_save[store.luckysheet_select_save.length - 1].top;
                                        if (freeze.freezenRealFirstRowColumn && k > $("#luckysheet-cell-main").height())
                                            return tooltip.info(d.rangeRCOverErrorTitle, d.rangeRCOverError);
                                        let b = $("#luckysheet-cell-main").scrollTop()
                                            , w = ot(store.visibledatarow, b)
                                            , x = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                                            , C = x.row_focus == null ? x.row[0] : x.row_focus;
                                        w = Math.max(w - 1, C, 0);
                                        let S, _;
                                        freeze.freezenRealFirstRowColumn ? (S = store.visibledatarow[w] - 2 + store.columnHeaderHeight,
                                            _ = [store.visibledatarow[w], w + 1, 0, freeze.cutVolumn(store.visibledatarow, w + 1), S]) : (S = store.visibledatarow[w] - 2 - b + store.columnHeaderHeight,
                                                _ = [store.visibledatarow[w], w + 1, b, freeze.cutVolumn(store.visibledatarow, w + 1), S]),
                                            freeze.saveFreezen(_, S, null, null),
                                            freeze.freezenverticaldata != null && (freeze.cancelFreezenVertical(),
                                                freeze.createAssistCanvas(),
                                                redrawGrid()),
                                            freeze.createFreezenHorizontal(_, S),
                                            freeze.createAssistCanvas(),
                                            redrawGrid()
                                    } else if (v == "freezenColumnRange") {
                                        if (store.luckysheet_select_save == null || store.luckysheet_select_save.length == 0) {
                                            de() ? alert(d.noSeletionError) : tooltip.info(d.noSeletionError, "");
                                            return
                                        }
                                        let k = store.luckysheet_select_save[store.luckysheet_select_save.length - 1].left;
                                        if (freeze.freezenRealFirstRowColumn && k > $("#luckysheet-cell-main").width())
                                            return tooltip.info(d.rangeRCOverErrorTitle, d.rangeRCOverError);
                                        let b = $("#luckysheet-cell-main").scrollLeft()
                                            , w = ot(store.visibledatacolumn, b)
                                            , x = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                                            , C = x.column_focus == null ? x.column[0] : x.column_focus;
                                        w = Math.max(w - 1, C, 0);
                                        let S, _;
                                        freeze.freezenRealFirstRowColumn ? (S = store.visibledatacolumn[w] - 2 + store.rowHeaderWidth,
                                            _ = [store.visibledatacolumn[w], w + 1, 0, freeze.cutVolumn(store.visibledatacolumn, w + 1), S]) : (S = store.visibledatacolumn[w] - 2 - b + store.rowHeaderWidth,
                                                _ = [store.visibledatacolumn[w], w + 1, b, freeze.cutVolumn(store.visibledatacolumn, w + 1), S]),
                                            freeze.saveFreezen(null, null, _, S),
                                            freeze.freezenhorizontaldata != null && (freeze.cancelFreezenHorizontal(),
                                                freeze.createAssistCanvas(),
                                                redrawGrid()),
                                            freeze.createFreezenVertical(_, S),
                                            freeze.createAssistCanvas(),
                                            redrawGrid()
                                    } else if (v == "freezenRCRange") {
                                        if (store.luckysheet_select_save == null || store.luckysheet_select_save.length == 0) {
                                            de() ? alert(d.noSeletionError) : tooltip.info(d.noSeletionError, "");
                                            return
                                        }
                                        let k = store.luckysheet_select_save[store.luckysheet_select_save.length - 1].top
                                            , b = store.luckysheet_select_save[store.luckysheet_select_save.length - 1].left;
                                        if (freeze.freezenRealFirstRowColumn && (k > $("#luckysheet-cell-main").height() || b > $("#luckysheet-cell-main").width()))
                                            return tooltip.info(d.rangeRCOverErrorTitle, d.rangeRCOverError);
                                        let w = $("#luckysheet-cell-main").scrollTop()
                                            , x = ot(store.visibledatarow, w)
                                            , C = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                                            , S = C.row_focus == null ? C.row[0] : C.row_focus;
                                        x = Math.max(x - 1, S, 0);
                                        let _, T;
                                        freeze.freezenRealFirstRowColumn ? (_ = store.visibledatarow[x] - 2 + store.columnHeaderHeight,
                                            T = [store.visibledatarow[x], x + 1, 0, freeze.cutVolumn(store.visibledatarow, x + 1), _],
                                            freeze.saveFreezen(T, _, null, null)) : (_ = store.visibledatarow[x] - 2 - w + store.columnHeaderHeight,
                                                T = [store.visibledatarow[x], x + 1, w, freeze.cutVolumn(store.visibledatarow, x + 1), _],
                                                freeze.saveFreezen(T, _, null, null)),
                                            freeze.createFreezenHorizontal(T, _);
                                        let A = $("#luckysheet-cell-main").scrollLeft()
                                            , R = ot(store.visibledatacolumn, A)
                                            , I = C.column_focus == null ? C.column[0] : C.column_focus;
                                        R = Math.max(R - 1, I, 0);
                                        let F, N;
                                        freeze.freezenRealFirstRowColumn ? (F = store.visibledatacolumn[R] - 2 + store.rowHeaderWidth,
                                            N = [store.visibledatacolumn[R], R + 1, 0, freeze.cutVolumn(store.visibledatacolumn, R + 1), F]) : (F = store.visibledatacolumn[R] - 2 - A + store.rowHeaderWidth,
                                                N = [store.visibledatacolumn[R], R + 1, A, freeze.cutVolumn(store.visibledatacolumn, R + 1), F]),
                                            freeze.saveFreezen(null, null, N, F),
                                            freeze.createFreezenVertical(N, F),
                                            freeze.createAssistCanvas(),
                                            redrawGrid()
                                    } else
                                        v == "freezenCancel" && (freeze.freezenverticaldata != null && (freeze.cancelFreezenVertical(),
                                            freeze.createAssistCanvas(),
                                            redrawGrid()),
                                            freeze.freezenhorizontaldata != null && (freeze.cancelFreezenHorizontal(),
                                                freeze.createAssistCanvas(),
                                                redrawGrid()),
                                            freeze.scrollAdapt());
                                    _fzSel && (_fzSel.row_focus = _fzKeep.row_focus, _fzSel.column_focus = _fzKeep.column_focus);
                                    setTimeout(function () {
                                        $t()
                                    }, 0)
                                })
                        }
                        let a = $(this).outerWidth()
                            , o = l.outerWidth()
                            , s = $(this).offset().left;
                        o > a && o + s > $("#" + store.container).width() && (s = s - o + a),
                            dl(l, s - 68, $(this).offset().top + 25, "lefttop")
                    }),
                    $("#luckysheet-icon-autofilter").click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t);
                        if (l.length == 0) {
                            let u = getLocale()
                                , d = u.sort
                                , f = u.filter
                                , m = [{
                                    text: d.asc,
                                    value: "asc",
                                    example: '<i class="iconfont luckysheet-iconfont-shengxu" aria-hidden="true"></i>'
                                }, {
                                    text: d.desc,
                                    value: "desc",
                                    example: '<i class="iconfont luckysheet-iconfont-jiangxu" aria-hidden="true"></i>'
                                }, {
                                    text: d.custom + "...",
                                    value: "diysort",
                                    example: '<i class="iconfont luckysheet-iconfont-zidingyipaixu" aria-hidden="true"></i>'
                                }, {
                                    text: "",
                                    value: "split",
                                    example: ""
                                }, {
                                    text: f.filter,
                                    value: "filter",
                                    example: '<i class="iconfont luckysheet-iconfont-shaixuan2" aria-hidden="true"></i>'
                                }, {
                                    text: f.clearFilter,
                                    value: "clearfilter",
                                    example: '<i class="iconfont luckysheet-iconfont-qingchushaixuan" aria-hidden="true"></i>'
                                }]
                                , g = e.createButtonMenu(m)
                                , y = xe(e.menu, {
                                    id: "autofilter",
                                    item: g,
                                    subclass: "",
                                    sub: ""
                                });
                            $("body").append(y),
                                l = $("#" + t).width(150),
                                l.find(".luckysheet-cols-menuitem").click(function () {
                                    l.hide(),
                                        rt();
                                    let v = $(this)
                                        , k = v.attr("itemvalue");
                                    k == "diysort" ? $("#luckysheetorderby").click() : k == "asc" ? oc(!0) : k == "desc" ? oc(!1) : k == "filter" ? $("#luckysheet-filter-options-sheet" + store.currentSheetIndex).length > 0 ? $("#luckysheet-filter-initial").click() : Si() : k == "clearfilter" && $("#luckysheet-filter-initial").click()
                                })
                        }
                        let a = $(this).outerWidth()
                            , o = l.outerWidth()
                            , s = $(this).offset().left;
                        o > a && o + s > $("#" + store.container).width() && (s = s - o + a),
                            dl(l, s, $(this).offset().top + 25, "lefttop")
                    }),
                    $("#luckysheet-icon-seachmore").click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t)
                            , o = getLocale().findAndReplace;
                        if (l.length == 0) {
                            let f = [{
                                text: o.find + " ...",
                                value: "search",
                                example: '<i class="iconfont luckysheet-iconfont-sousuo" aria-hidden="true"></i>'
                            }, {
                                text: o.replace + " ...",
                                value: "replace",
                                example: '<i class="iconfont luckysheet-iconfont-tihuan" aria-hidden="true"></i>'
                            }, {
                                text: "",
                                value: "split",
                                example: ""
                            }, {
                                text: o.location + " ...",
                                value: "location",
                                example: '<i class="iconfont luckysheet-iconfont-dingwei" aria-hidden="true"></i>'
                            }, {
                                text: o.formula,
                                value: "locationFormula",
                                example: o.locationExample
                            }, {
                                text: o.date,
                                value: "locationConstantDate",
                                example: o.locationExample
                            }, {
                                text: o.number,
                                value: "locationConstantNumber",
                                example: o.locationExample
                            }, {
                                text: o.string,
                                value: "locationConstantString",
                                example: o.locationExample
                            }, {
                                text: o.error,
                                value: "locationConstantError",
                                example: o.locationExample
                            }, {
                                text: o.condition,
                                value: "locationCF",
                                example: o.locationExample
                            }, {
                                text: o.rowSpan,
                                value: "locationStepRow",
                                example: o.locationExample
                            }, {
                                text: o.columnSpan,
                                value: "locationStepColumn",
                                example: o.locationExample
                            }]
                                , m = e.createButtonMenu(f)
                                , g = xe(e.menu, {
                                    id: "seachmore",
                                    item: m,
                                    subclass: "",
                                    sub: ""
                                });
                            $("body").append(g),
                                l = $("#" + t).width(180),
                                l.find(".luckysheet-cols-menuitem").click(function () {
                                    l.hide(),
                                        rt();
                                    let y = $(this)
                                        , v = y.attr("itemvalue");
                                    if (v == "search" || v == "replace")
                                        v == "search" ? Ar.createDialog(0) : v == "replace" && Ar.createDialog(1),
                                            Ar.init(),
                                            $("#luckysheet-search-replace #searchInput input").focus();
                                    else if (v == "location")
                                        Xr.createDialog(),
                                            Xr.init();
                                    else if (v == "locationFormula" || v == "locationConstantDate" || v == "locationConstantNumber" || v == "locationConstantString" || v == "locationConstantError" || v == "locationCF") {
                                        let k = store.luckysheet_select_save[0], b;
                                        store.luckysheet_select_save.length == 0 || store.luckysheet_select_save.length == 1 && k.row[0] == k.row[1] && k.column[0] == k.column[1] ? b = [{
                                            row: [0, store.flowdata.length - 1],
                                            column: [0, store.flowdata[0].length - 1]
                                        }] : b = lsDeepCopyArray(store.luckysheet_select_save),
                                            v == "locationFormula" ? Xr.apply(b, "locationFormula", "all") : v == "locationConstantDate" ? Xr.apply(b, "locationConstant", "d") : v == "locationConstantNumber" ? Xr.apply(b, "locationConstant", "n") : v == "locationConstantString" ? Xr.apply(b, "locationConstant", "s,g") : v == "locationConstantError" ? Xr.apply(b, "locationConstant", "e") : v == "locationCF" && Xr.apply(b, "locationCF")
                                    } else if (v == "locationStepRow") {
                                        if (store.luckysheet_select_save.length == 0 || store.luckysheet_select_save.length == 1 && store.luckysheet_select_save[0].row[0] == store.luckysheet_select_save[0].row[1]) {
                                            de() ? alert(o.lessTwoRowTip) : tooltip.info("", o.lessTwoRowTip);
                                            return
                                        }
                                        let k = lsDeepCopyArray(store.luckysheet_select_save);
                                        Xr.apply(k, "locationStepRow")
                                    } else if (v == "locationStepColumn") {
                                        if (store.luckysheet_select_save.length == 0 || store.luckysheet_select_save.length == 1 && store.luckysheet_select_save[0].column[0] == store.luckysheet_select_save[0].column[1]) {
                                            de() ? alert(o.lessTwoColumnTip) : tooltip.info("", o.lessTwoColumnTip);
                                            return
                                        }
                                        let k = lsDeepCopyArray(store.luckysheet_select_save);
                                        Xr.apply(k, "locationStepColumn")
                                    }
                                })
                        }
                        let s = $(this).outerWidth()
                            , u = l.outerWidth()
                            , d = $(this).offset().left;
                        u > s && u + d > $("#" + store.container).width() && (d = d - u + s),
                            dl(l, d, $(this).offset().top + 25, "lefttop")
                    }),
                    $("#luckysheet-icon-function").click(function () {
                        e.autoSelectionFormula("SUM")
                    }),
                    $("#luckysheet-icon-function-menu").click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t)
                            , o = getLocale().formula;
                        if (l.length == 0) {
                            let f = [{
                                text: o.sum,
                                value: "SUM",
                                example: "SUM"
                            }, {
                                text: o.average,
                                value: "AVERAGE",
                                example: "AVERAGE"
                            }, {
                                text: o.count,
                                value: "COUNT",
                                example: "COUNT"
                            }, {
                                text: o.max,
                                value: "MAX",
                                example: "MAX"
                            }, {
                                text: o.min,
                                value: "MIN",
                                example: "MIN"
                            }, {
                                text: "",
                                value: "split",
                                example: ""
                            }, {
                                text: o.ifGenerate,
                                value: "if",
                                example: "IF"
                            }, {
                                text: o.find + " ...",
                                value: "formula",
                                example: ""
                            }]
                                , m = e.createButtonMenu(f)
                                , g = xe(e.menu, {
                                    id: "function-menu",
                                    item: m,
                                    subclass: "",
                                    sub: ""
                                });
                            $("body").append(g),
                                l = $("#" + t).width(180),
                                l.find(".luckysheet-cols-menuitem").click(function () {
                                    l.hide(),
                                        rt();
                                    let y = $(this)
                                        , v = y.attr("itemvalue");
                                    if (v == "if") {
                                        let k = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                                            , b = k.row_focus == null ? k.row[0] : k.row_focus
                                            , w = k.column_focus == null ? k.column[0] : k.column_focus;
                                        if (!!store.flowdata[b] && !!store.flowdata[b][w] && !!store.flowdata[b][w].f) {
                                            let x = store.flowdata[b][w].f.toString();
                                            if (x.indexOf("=if(") != -1)
                                                Ja.ifFormulaDialog(x);
                                            else {
                                                de() ? alert(o.tipNotBelongToIf) : tooltip.info(o.tipNotBelongToIf, "");
                                                return
                                            }
                                        } else
                                            Ja.ifFormulaDialog();
                                        Ja.init()
                                    } else if (v == "formula") {
                                        if (store.luckysheet_select_save.length == 0) {
                                            de() ? alert(o.tipSelectCell) : tooltip.info(o.tipSelectCell, "");
                                            return
                                        }
                                        let k = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                                            , b = k.row_focus
                                            , w = k.column_focus;
                                        Rl(b, w, store.flowdata);
                                        let x = store.flowdata[b][w];
                                        if (x != null && x.f != null) {
                                            let C = formula.getfunctionParam(x.f);
                                            C.fn != null ? un.formulaParmDialog(C.fn, C.param) : un.formulaListDialog()
                                        } else
                                            $("#luckysheet-rich-text-editor").html('<span dir="auto" class="luckysheet-formula-text-color">=</span>'),
                                                $("#luckysheet-functionbox-cell").html($("#luckysheet-rich-text-editor").html()),
                                                un.formulaListDialog();
                                        un.init()
                                    } else
                                        e.autoSelectionFormula(v)
                                })
                        }
                        let s = $(this).outerWidth()
                            , u = l.outerWidth()
                            , d = $(this).offset().left;
                        u > s && u + d > $("#" + store.container).width() && (d = d - u + s),
                            dl(l, d - 48, $(this).offset().top + 25, "lefttop")
                    }),
                    $("#luckysheet-icon-bold").mousedown(function (t) {
                        _r(t),
                            t.stopPropagation()
                    }).click(function (t) {
                        let l = editor.deepCopyFlowData(store.flowdata)
                            , o = Za("bl", 1) ? 0 : 1;
                        e.updateFormat(l, "bl", o)
                    }),
                    $("#luckysheet-icon-breakformula")
                        .mousedown(function (t) {
                            _r(t);
                            t.stopPropagation();
                        })
                        .click(function () {
                            let flowData = editor.deepCopyFlowData(store.flowdata);

                            e.breakFormula(flowData);
                        }),
                    $("#luckysheet-icon-italic").mousedown(function (t) {
                        _r(t),
                            t.stopPropagation()
                    }).click(function () {
                        let t = editor.deepCopyFlowData(store.flowdata)
                            , a = Za("it", 1) ? 0 : 1;
                        e.updateFormat(t, "it", a)
                    }),
                    $("#luckysheet-icon-strikethrough").mousedown(function (t) {
                        _r(t),
                            t.stopPropagation()
                    }).click(function () {
                        let t = editor.deepCopyFlowData(store.flowdata)
                            , a = Za("cl", 1) ? 0 : 1;
                        e.updateFormat(t, "cl", a)
                    }),
                    $("#luckysheet-icon-underline").mousedown(function (t) {
                        _r(t),
                            t.stopPropagation()
                    }).click(function () {
                        let t = editor.deepCopyFlowData(store.flowdata)
                            , a = Za("un", 1) ? 0 : 1;
                        e.updateFormat(t, "un", a)
                    }),
                    $("#luckysheet-icon-conditionformat").click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t)
                            , a = getLocale().conditionformat;
                        if (l.length == 0) {
                            let d = [{
                                text: a.highlightCellRules,
                                value: "highlightCellRule",
                                example: "more"
                            }, {
                                text: a.itemSelectionRules,
                                value: "projectSelectRule",
                                example: "more"
                            }, {
                                text: a.dataBar,
                                value: "dataBar",
                                example: "more"
                            }, {
                                text: a.colorGradation,
                                value: "colorGradation",
                                example: "more"
                            }, {
                                text: a.icons,
                                value: "icons",
                                example: ""
                            }, {
                                text: "",
                                value: "split",
                                example: ""
                            }, {
                                text: a.newRule,
                                value: "newRule",
                                example: ""
                            }, {
                                text: a.deleteRule,
                                value: "deleteRule",
                                example: "more"
                            }, {
                                text: a.manageRules,
                                value: "administerRule",
                                example: ""
                            }]
                                , f = e.createButtonMenu(d)
                                , m = xe(e.menu, {
                                    id: "conditionformat",
                                    item: f,
                                    subclass: "",
                                    sub: ""
                                })
                                , g = [{
                                    text: a.greaterThan,
                                    value: "greaterThan",
                                    example: ">"
                                }, {
                                    text: a.lessThan,
                                    value: "lessThan",
                                    example: "<"
                                }, {
                                    text: a.between,
                                    value: "betweenness",
                                    example: "[]"
                                }, {
                                    text: a.equal,
                                    value: "equal",
                                    example: "="
                                }, {
                                    text: a.textContains,
                                    value: "textContains",
                                    example: "()"
                                }, {
                                    text: a.occurrence,
                                    value: "occurrenceDate",
                                    example: a.yesterday
                                }, {
                                    text: a.duplicateValue,
                                    value: "duplicateValue",
                                    example: "##"
                                }]
                                , y = e.createButtonMenu(g)
                                , v = xe(e.menu, {
                                    id: "highlightCellRule",
                                    item: y,
                                    subclass: "luckysheet-menuButton-sub"
                                })
                                , k = [{
                                    text: a.top10,
                                    value: "top10",
                                    example: a.top10
                                }, {
                                    text: a.top10_percent,
                                    value: "top10%",
                                    example: a.top10_percent
                                }, {
                                    text: a.last10,
                                    value: "last10",
                                    example: a.last10
                                }, {
                                    text: a.last10_percent,
                                    value: "last10%",
                                    example: a.last10_percent
                                }, {
                                    text: a.aboveAverage,
                                    value: "AboveAverage",
                                    example: a.above
                                }, {
                                    text: a.belowAverage,
                                    value: "SubAverage",
                                    example: a.below
                                }]
                                , b = e.createButtonMenu(k)
                                , w = xe(e.menu, {
                                    id: "projectSelectRule",
                                    item: b,
                                    subclass: "luckysheet-menuButton-sub"
                                })
                                , x = `<div id="luckysheet-icon-dataBar-menuButton" class="luckysheet-cols-menu luckysheet-rightgclick-menu luckysheet-menuButton luckysheet-menuButton-sub luckysheet-mousedown-cancel" style="width: 126px;padding: 5px;top: 118.5px;left: 1321.48px;display: none;">
                                    <div itemvalue="0" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: 0 0;" title="${a.gradientDataBar_1}"></div>
                                    </div>
                                    <div itemvalue="1" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -38px 0;" title="${a.gradientDataBar_2}"></div>
                                    </div>
                                    <div itemvalue="2" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -76px 0;" title="${a.gradientDataBar_3}"></div>
                                    </div>
                                    <div itemvalue="3" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: 0 -36px;" title="${a.gradientDataBar_4}"></div>
                                    </div>
                                    <div itemvalue="4" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -38px -36px;" title="${a.gradientDataBar_5}"></div>
                                    </div>
                                    <div itemvalue="5" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -76px -36px;" title="${a.gradientDataBar_6}"></div>
                                    </div>
                                    <div itemvalue="6" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: 0 -72px;" title="${a.solidColorDataBar_1}"></div>
                                    </div>
                                    <div itemvalue="7" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -38px -72px;" title="${a.solidColorDataBar_2}"></div>
                                    </div>
                                    <div itemvalue="8" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -76px -72px;" title="${a.solidColorDataBar_3}"></div>
                                    </div>
                                    <div itemvalue="9" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: 0 -108px;" title="${a.solidColorDataBar_4}"></div>
                                    </div>
                                    <div itemvalue="10" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -38px -108px;" title="${a.solidColorDataBar_5}"></div>
                                    </div>
                                    <div itemvalue="11" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -76px -108px;" title="${a.solidColorDataBar_6}"></div>
                                    </div>
                                </div>`
                                , C = `<div id="luckysheet-icon-colorGradation-menuButton" class="luckysheet-cols-menu luckysheet-rightgclick-menu luckysheet-menuButton luckysheet-menuButton-sub luckysheet-mousedown-cancel" style="width: 126px;padding: 5px;top: 143.5px;left: 1321.48px;display: none;">
                                    <div itemvalue="0" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: 0 0;" title="${a.colorGradation_1}"></div>
                                    </div>
                                    <div itemvalue="1" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -38px 0;" title="${a.colorGradation_2}"></div>
                                    </div>
                                    <div itemvalue="2" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -76px 0;" title="${a.colorGradation_3}"></div>
                                    </div>
                                    <div itemvalue="3" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -114px 0;" title="${a.colorGradation_4}"></div>
                                    </div>
                                    <div itemvalue="4" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: 0 -36px;" title="${a.colorGradation_5}"></div>
                                    </div>
                                    <div itemvalue="5" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -38px -36px;" title="${a.colorGradation_6}"></div>
                                    </div>
                                    <div itemvalue="6" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -76px -36px;" title="${a.colorGradation_7}"></div>
                                    </div>
                                    <div itemvalue="7" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -114px -36px;" title="${a.colorGradation_8}"></div>
                                    </div>
                                    <div itemvalue="8" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: 0 -72px;" title="${a.colorGradation_9}"></div>
                                    </div>
                                    <div itemvalue="9" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -38px -72px;" title="${a.colorGradation_10}"></div>
                                    </div>
                                    <div itemvalue="10" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -76px -72px;" title="${a.colorGradation_11}"></div>
                                    </div>
                                    <div itemvalue="11" class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" style="width: 28px; height: 26px;padding: 5px;float: left;">
                                        <div class="luckysheet-mousedown-cancel bgImgBox" style="background-position: -114px -72px;" title="${a.colorGradation_12}"></div>
                                    </div>
                                </div>`
                                , S = [{
                                    text: a.deleteSheetRule,
                                    value: "delSheet",
                                    example: ""
                                }]
                                , _ = e.createButtonMenu(S)
                                , T = xe(e.menu, {
                                    id: "deleteRule",
                                    item: _,
                                    subclass: "luckysheet-menuButton-sub"
                                });
                            $("body").append(m + v + w + x + C + T),
                                l = $("#" + t).width(190),
                                $("#luckysheet-icon-highlightCellRule-menuButton").width(160),
                                $("#luckysheet-icon-projectSelectRule-menuButton").width(180),
                                l.find(".luckysheet-cols-menuitem").click(function () {
                                    l.hide(),
                                        rt();
                                    let A = $(this)
                                        , R = A.attr("itemvalue");
                                    if (R == "icons") {
                                        if (store.luckysheet_select_save.length == 0) {
                                            de() ? alert(a.pleaseSelectRange) : tooltip.info(a.pleaseSelectRange, "");
                                            return
                                        }
                                        $e.CFiconsDialog(),
                                            $e.init()
                                    } else if (R == "newRule") {
                                        if (store.luckysheet_select_save.length == 0) {
                                            de() ? alert(a.pleaseSelectRange) : tooltip.info(a.pleaseSelectRange, "");
                                            return
                                        }
                                        $e.newConditionRuleDialog(0),
                                            $e.init()
                                    } else if (R == "administerRule") {
                                        let I = server.loadSheetUrl
                                            , F = getAllSheets();
                                        if (I != "" && I != null) {
                                            let N = [];
                                            for (let D = 0; D < F.length; D++)
                                                N.push(F[D].index);
                                            $.post(I, {
                                                gridKey: server.gridKey,
                                                index: N.join(",")
                                            }, function (D) {
                                                let E = new Function("return " + D)();
                                                setTimeout(function () {
                                                    store.loadingObj.close()
                                                }, 500);
                                                for (let P in E) {
                                                    if (P == store.currentSheetIndex)
                                                        continue;
                                                    let z = F[sheetPosition(P)];
                                                    z.celldata = E[P.toString()],
                                                        z.data = sheetManage.buildGridData(z)
                                                }
                                                setAllSheets(F),
                                                    $e.fileClone = lsDeepCopyArray(F),
                                                    $e.administerRuleDialog(),
                                                    $e.init()
                                            })
                                        } else
                                            $e.fileClone = lsDeepCopyArray(F),
                                                $e.administerRuleDialog(),
                                                $e.init()
                                    }
                                }),
                                $(document).off("click.CFhighlightCellRule").on("click.CFhighlightCellRule", "#luckysheet-icon-highlightCellRule-menuButton .luckysheet-cols-menuitem", function () {
                                    l.hide(),
                                        $("#luckysheet-icon-highlightCellRule-menuButton").hide(),
                                        rt();
                                    let A = $(this)
                                        , R = A.attr("itemvalue");
                                    if (store.luckysheet_select_save.length == 0) {
                                        de() ? alert(a.pleaseSelectRange) : tooltip.info(a.pleaseSelectRange, "");
                                        return
                                    } else {
                                        let I = $e.textCellColorHtml(), F, N;
                                        switch (R) {
                                            case "greaterThan":
                                                F = a.conditionformat_greaterThan,
                                                    N = `<div class="box" data-itemvalue="greaterThan">
                                                <div class="boxTitleOne">${a.conditionformat_greaterThan_title}\uFF1A</div>
                                                <div class="inpbox range">
                                                    <input id="conditionVal" class="formulaInputFocus"/>
                                                    <i class="fa fa-table" aria-hidden="true" title="${a.selectCell}"></i>
                                                </div>
                                                <div style="margin: 5px 0;">${a.setAs}\uFF1A</div> 
                                                ${I} 
                                            </div>`;
                                                break;
                                            case "lessThan":
                                                F = a.conditionformat_lessThan,
                                                    N = `<div class="box" data-itemvalue="lessThan">
                                                <div class="boxTitleOne">${a.conditionformat_lessThan_title}\uFF1A</div>
                                                <div class="inpbox range">
                                                    <input id="conditionVal" class="formulaInputFocus"/>
                                                    <i class="fa fa-table" aria-hidden="true" title="${a.selectCell}"></i>
                                                </div>
                                                <div style="margin: 5px 0;">${a.setAs}\uFF1A</div>
                                                ${I}
                                            </div>`;
                                                break;
                                            case "betweenness":
                                                F = a.conditionformat_betweenness,
                                                    N = `<div class="box" data-itemvalue="betweenness">
                                                <div class="boxTitleOne">${a.conditionformat_betweenness_title}\uFF1A</div>
                                                <div style="height: 30px;line-height: 30px;">
                                                    <div class="inpbox2 range">
                                                        <input id="conditionVal" class="formulaInputFocus"/>
                                                        <i class="fa fa-table" aria-hidden="true" title="${a.selectCell}"></i>
                                                    </div>
                                                    <div style="float: left;height: 30px;line-height: 30px;margin: 0 5px;">${a.to}</div>
                                                    <div class="inpbox2 range">
                                                        <input id="conditionVal2" class="formulaInputFocus"/>
                                                        <i class="fa fa-table" aria-hidden="true" title="${a.selectCell}"></i>
                                                    </div>
                                                </div>
                                                <div style="margin: 5px 0;">${a.setAs}\uFF1A</div>
                                                ${I}
                                            </div>`;
                                                break;
                                            case "equal":
                                                F = a.conditionformat_equal,
                                                    N = `<div class="box" data-itemvalue="equal">
                                                <div class="boxTitleOne">${a.conditionformat_equal_title}\uFF1A</div>
                                                <div class="inpbox range">
                                                    <input id="conditionVal" class="formulaInputFocus"/>
                                                    <i class="fa fa-table" aria-hidden="true" title="${a.selectCell}"></i>
                                                </div>
                                                <div style="margin: 5px 0;">${a.setAs}\uFF1A</div>
                                                ${I}
                                            </div>`;
                                                break;
                                            case "textContains":
                                                F = a.conditionformat_textContains,
                                                    N = `<div class="box" data-itemvalue="textContains">
                                                <div class="boxTitleOne">${a.conditionformat_textContains_title}\uFF1A</div>
                                                <div class="inpbox range">
                                                    <input id="conditionVal" class="formulaInputFocus"/>
                                                    <i class="fa fa-table" aria-hidden="true" title="${a.selectCell}"></i>
                                                </div>
                                                <div style="margin: 5px 0;">${a.setAs}\uFF1A</div>
                                                ${I}
                                            </div>`;
                                                break;
                                            case "occurrenceDate":
                                                F = a.conditionformat_occurrenceDate,
                                                    N = `<div class="box" data-itemvalue="occurrenceDate">
                                                <div class="boxTitleOne">${a.conditionformat_occurrenceDate_title}\uFF1A</div>
                                                <div class="inpbox">
                                                    <input id="daterange-btn" class="formulaInputFocus" readonly="readonly" placeholder="${a.pleaseSelectADate}"/>
                                                </div>
                                                <div style="margin: 5px 0;">${a.setAs}\uFF1A</div>
                                                ${I}
                                            </div>`;
                                                break;
                                            case "duplicateValue":
                                                F = a.conditionformat_duplicateValue,
                                                    N = `<div class="box" data-itemvalue="duplicateValue">
                                                <div class="boxTitleOne">${a.conditionformat_duplicateValue_title}\uFF1A</div>
                                                <select id="conditionVal" class="selectbox">
                                                    <option value="0">${a.duplicateValue}</option>
                                                    <option value="1">${a.uniqueValue}</option>
                                                </select>
                                                <div style="margin:5px 0;">${a.setAs}\uFF1A</div>
                                                ${I}
                                            </div>`;
                                                break
                                        }
                                        $e.conditionformatDialog(F, N)
                                    }
                                }),
                                $(document).off("click.CFprojectSelectRule").on("click.CFprojectSelectRule", "#luckysheet-icon-projectSelectRule-menuButton .luckysheet-cols-menuitem", function () {
                                    l.hide(),
                                        $("#luckysheet-icon-projectSelectRule-menuButton").hide(),
                                        rt();
                                    let A = $(this)
                                        , R = A.attr("itemvalue");
                                    if (store.luckysheet_select_save.length == 0) {
                                        de() ? alert(a.pleaseSelectRange) : tooltip.info(a.pleaseSelectRange, "");
                                        return
                                    } else {
                                        let I = $e.textCellColorHtml(), F, N;
                                        switch (R) {
                                            case "top10":
                                                F = a.conditionformat_top10,
                                                    N = `<div class="box" data-itemvalue="top10">
                                                <div class="boxTitleOne">${a.conditionformat_top10_title}\uFF1A</div>
                                                <div style="height: 30px;line-height: 30px;">
                                                    <div style="float: left;height: 30px;line-height: 30px;margin: 0 5px;">${a.top}</div>
                                                    <div class="inpbox2">
                                                        <input id="conditionVal" class="formulaInputFocus" type="number" value="10"/>
                                                    </div>
                                                    <div style="float: left;height: 30px;line-height: 30px;margin: 0 5px;">${a.oneself}</div>
                                                </div>
                                                <div style="margin: 5px 0;">${a.setAs}\uFF1A</div>
                                                ${I}
                                            </div>`;
                                                break;
                                            case "top10%":
                                                F = a.conditionformat_top10_percent,
                                                    N = `<div class="box" data-itemvalue="top10%">
                                                <div class="boxTitleOne">${a.conditionformat_top10_title}\uFF1A</div>
                                                <div style="height: 30px;line-height: 30px;">
                                                    <div style="float: left;height: 30px;line-height: 30px;margin: 0 5px;">${a.top}</div>
                                                    <div class="inpbox2">
                                                        <input id="conditionVal" class="formulaInputFocus" type="number" value="10"/>
                                                    </div>
                                                    <div style="float: left;height: 30px;line-height: 30px;margin: 0 5px;">%</div>
                                                </div>
                                                <div style="margin: 5px 0;">${a.setAs}\uFF1A</div>
                                                ${I}
                                            </div>`;
                                                break;
                                            case "last10":
                                                F = a.conditionformat_last10,
                                                    N = `<div class="box" data-itemvalue="last10">
                                                <div class="boxTitleOne">${a.conditionformat_last10_title}\uFF1A</div>
                                                <div style="height: 30px;line-height: 30px;">
                                                    <div style="float: left;height: 30px;line-height: 30px;margin: 0 5px;">${a.last}</div>
                                                    <div class="inpbox2">
                                                        <input id="conditionVal" class="formulaInputFocus" type="number" value="10"/>
                                                    </div>
                                                    <div style="float: left;height: 30px;line-height: 30px;margin: 0 5px;">${a.oneself}</div>
                                                </div>
                                                <div style="margin: 5px 0;">${a.setAs}\uFF1A</div>
                                                ${I}
                                            </div>`;
                                                break;
                                            case "last10%":
                                                F = a.conditionformat_last10_percent,
                                                    N = `<div class="box" data-itemvalue="last10%">
                                                <div class="boxTitleOne">${a.conditionformat_last10_title}\uFF1A</div>
                                                <div style="height: 30px;line-height: 30px;">
                                                    <div style="float: left;height: 30px;line-height: 30px;margin: 0 5px;">${a.last}</div>
                                                    <div class="inpbox2">
                                                        <input id="conditionVal" class="formulaInputFocus" type="number" value="10"/>
                                                    </div>
                                                    <div style="float: left;height: 30px;line-height: 30px;margin: 0 5px;">%</div>
                                                </div>
                                                <div style="margin:5px 0;">\u8BBE\u7F6E\u4E3A\uFF1A</div>
                                                ${I}
                                            </div>`;
                                                break;
                                            case "AboveAverage":
                                                F = a.conditionformat_AboveAverage,
                                                    N = `<div class="box" data-itemvalue="AboveAverage">
                                                <div class="boxTitleOne">${a.conditionformat_AboveAverage_title}\uFF1A</div>
                                                <div style="margin: 5px 0;">${a.setAsByArea}\uFF1A</div>
                                                ${I}
                                            </div>`;
                                                break;
                                            case "SubAverage":
                                                F = a.conditionformat_SubAverage,
                                                    N = `<div class="box" data-itemvalue="SubAverage">
                                                <div class="boxTitleOne">${a.conditionformat_SubAverage_title}\uFF1A</div>
                                                <div style="margin: 5px 0;">${a.setAsByArea}\uFF1A</div>
                                                ${I}
                                            </div>`;
                                                break
                                        }
                                        $e.conditionformatDialog(F, N)
                                    }
                                }),
                                $(document).off("click.CFdataBar").on("click.CFdataBar", "#luckysheet-icon-dataBar-menuButton .luckysheet-cols-menuitem", function () {
                                    l.hide(),
                                        $("#luckysheet-icon-dataBar-menuButton").hide(),
                                        rt();
                                    let A = $(this)
                                        , R = A.attr("itemvalue");
                                    if (store.luckysheet_select_save.length > 0) {
                                        let I = lsDeepCopyArray(store.luckysheet_select_save)
                                            , F = $e.dataBarList[R].format;
                                        $e.updateItem("dataBar", I, F)
                                    }
                                }),
                                $(document).off("click.CFcolorGradation").on("click.CFcolorGradation", "#luckysheet-icon-colorGradation-menuButton .luckysheet-cols-menuitem", function () {
                                    l.hide(),
                                        $("#luckysheet-icon-colorGradation-menuButton").hide(),
                                        rt();
                                    let A = $(this)
                                        , R = A.attr("itemvalue");
                                    if (store.luckysheet_select_save.length > 0) {
                                        let I = lsDeepCopyArray(store.luckysheet_select_save)
                                            , F = $e.colorGradationList[R].format;
                                        $e.updateItem("colorGradation", I, F)
                                    }
                                }),
                                $(document).off("click.CFdeleteRule").on("click.CFdeleteRule", "#luckysheet-icon-deleteRule-menuButton .luckysheet-cols-menuitem", function () {
                                    l.hide(),
                                        $("#luckysheet-icon-deleteRule-menuButton").hide(),
                                        rt(),
                                        $(this).attr("itemvalue") == "delSheet" && $e.updateItem("delSheet")
                                })
                        }
                        let o = $(this).outerWidth()
                            , s = l.outerWidth()
                            , u = $(this).offset().left;
                        s > o && s + u > $("#" + store.container).width() && (u = u - s + o),
                            dl(l, u, $(this).offset().top + 25, "lefttop")
                    }),
                    $("#luckysheet-icon-postil").click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t)
                            , a = getLocale().comment;
                        l.remove(),
                            Ve.removeActivePs();
                        let o = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                            , s = o.row_focus;
                        s == null && (s = o.row[0]);
                        let u = o.column_focus;
                        u == null && (u = o.column[0]);
                        let d;
                        store.flowdata[s][u] != null && store.flowdata[s][u].ps != null ? d = [{
                            text: a.edit,
                            value: "editPs",
                            example: ""
                        }, {
                            text: a.delete,
                            value: "delPs",
                            example: ""
                        }, {
                            text: "",
                            value: "split",
                            example: ""
                        }, {
                            text: a.showOne,
                            value: "showHidePs",
                            example: ""
                        }, {
                            text: a.showAll,
                            value: "showHideAllPs",
                            example: ""
                        }] : d = [{
                            text: a.insert,
                            value: "newPs",
                            example: ""
                        }, {
                            text: "",
                            value: "split",
                            example: ""
                        }, {
                            text: a.showAll,
                            value: "showHideAllPs",
                            example: ""
                        }];
                        let f = e.createButtonMenu(d)
                            , m = xe(e.menu, {
                                id: "postil",
                                item: f,
                                subclass: "",
                                sub: ""
                            });
                        $("body").append(m),
                            l = $("#" + t).width(150),
                            l.find(".luckysheet-cols-menuitem").click(function () {
                                l.hide(),
                                    rt();
                                let k = $(this)
                                    , b = k.attr("itemvalue");
                                b == "newPs" ? Ve.newPs(s, u) : b == "editPs" ? Ve.editPs(s, u) : b == "delPs" ? Ve.delPs(s, u) : b == "showHidePs" ? Ve.showHidePs(s, u) : b == "showHideAllPs" && Ve.showHideAllPs()
                            });
                        let g = $(this).outerWidth()
                            , y = l.outerWidth()
                            , v = $(this).offset().left;
                        y > g && y + v > $("#" + store.container).width() && (v = v - y + g),
                            dl(l, v, $(this).offset().top + 25, "lefttop")
                    }),
                    $("#luckysheet-icon-protection").click(function () {
                        let t = sheetManage.getSheetByIndex();
                        _o(t)
                    }),
                    $("#luckysheet-icon-print").click(function () {
                        let t = $(this).attr("id") + "-menuButton"
                            , l = $("#" + t)
                            , o = getLocale().print;
                        if (l.length == 0) {
                            let f = [{
                                text: o.menuItemPrint,
                                value: "print",
                                example: '<i class="iconfont luckysheet-iconfont-dayin" aria-hidden="true"></i>'
                            }, {
                                text: "",
                                value: "split",
                                example: ""
                            }, {
                                text: o.menuItemAreas,
                                value: "areas",
                                example: '<i class="iconfont luckysheet-iconfont-tihuan" aria-hidden="true"></i>'
                            }, {
                                text: o.menuItemRows,
                                value: "rows",
                                example: '<i class="iconfont luckysheet-iconfont-zhuandao1" aria-hidden="true"></i>'
                            }, {
                                text: o.menuItemColumns,
                                value: "columns",
                                example: '<i class="iconfont luckysheet-iconfont-dingwei" aria-hidden="true"></i>'
                            }]
                                , m = e.createButtonMenu(f)
                                , g = xe(e.menu, {
                                    id: "print",
                                    item: m,
                                    subclass: "",
                                    sub: ""
                                });
                            $("body").append(g),
                                l = $("#" + t).width(180),
                                l.find(".luckysheet-cols-menuitem").click(function () {
                                    l.hide(),
                                        rt();
                                    let y = $(this)
                                        , v = y.attr("itemvalue");
                                    v == "print" ? store.luckysheetPrint && (luckysheetPrint = store.luckysheetPrint,
                                        luckysheetPrint.createDialog(),
                                        luckysheetPrint.init()) : (v == "areas" || v == "rows" || v == "columns") && alert("areas")
                                })
                        }
                        let s = $(this).outerWidth()
                            , u = l.outerWidth()
                            , d = $(this).offset().left;
                        u > s && u + d > $("#" + store.container).width() && (d = d - u + s),
                            dl(l, d, $(this).offset().top + 25, "lefttop")
                    }),
                    $("body").on("mouseover mouseleave", ".luckysheet-menuButton .luckysheet-cols-submenu", function (t) {
                        let l = $(this)
                            , a = l.attr("itemvalue")
                            , o = $("#luckysheet-icon-" + a + "-menuButton");
                        if (t.type === "mouseover") {
                            let s = l.parent()
                                , u = $(window).width()
                                , d = $(window).height()
                                , f = s.width()
                                , m = o.height() + 25
                                , g = o.width() + 5
                                , y = l.offset()
                                , v = y.top
                                , k = y.left + f;
                            k + g > u && (k = y.left - g),
                                v + m > d && (v = d - m),
                                o.css({
                                    top: v,
                                    left: k
                                }).show(),
                                e.rightclickmenu = l
                        } else
                            clearTimeout(e.submenuhide[o.attr("id")]),
                                e.submenuhide[o.attr("id")] = setTimeout(function () {
                                    o.hide()
                                }, 200)
                    }).on("mouseover mouseleave", ".luckysheet-menuButton-sub", function (t) {
                        t.type === "mouseover" ? (e.rightclickmenu.addClass("luckysheet-cols-menuitem-hover"),
                            clearTimeout(e.submenuhide[$(this).attr("id")])) : (e.rightclickmenu.removeClass("luckysheet-cols-menuitem-hover"),
                                $(this).hide())
                    })
            },
            getQKBorder: function (e, n, t) {
                let l = "";
                e.indexOf("pt") > -1 ? (e = parseFloat(e),
                    e < 1 || (e < 1.5 ? l = "Medium" : l = "Thick")) : (e = parseFloat(e),
                        e < 2 || (e < 3 ? l = "Medium" : l = "Thick"));
                let a = 0;
                return n = n.toLowerCase(),
                    n == "double" ? a = 2 : n == "dotted" ? l == "Medium" || l == "Thick" ? a = 3 : a = 10 : n == "dashed" ? l == "Medium" || l == "Thick" ? a = 4 : a = 9 : n == "solid" && (l == "Medium" ? a = 8 : l == "Thick" ? a = 13 : a = 1),
                    [a, t]
            },
            updateFormatCell: function (e, n, t, l, a, o, s) {
                if (!(e == null || n == null))
                    if (n == "ct") {
                        for (let u = l; u <= a; u++)
                            if (!(store.config.rowhidden != null && store.config.rowhidden[u] != null))
                                for (let d = o; d <= s; d++) {
                                    let f = e[u][d]
                                        , m = null;
                                    typeOf(f) == "object" ? m = e[u][d].v : m = e[u][d],
                                        t != "@" && isRealNumber(m) && (m = parseFloat(m));
                                    let g = mt(t, m)
                                        , y = "n";
                                    Zd(t) || t === 14 || t === 15 || t === 16 || t === 17 || t === 18 || t === 19 || t === 20 || t === 21 || t === 22 || t === 45 || t === 46 || t === 47 ? y = "d" : t == "@" || t === 49 ? y = "s" : (t == "General" || t === 0) && (y = isRealNumber(m) ? "n" : "g"),
                                        typeOf(f) == "object" ? (e[u][d].m = g,
                                            e[u][d].ct == null && (e[u][d].ct = {}),
                                            e[u][d].ct.fa = t,
                                            e[u][d].ct.t = y) : e[u][d] = {
                                                ct: {
                                                    fa: t,
                                                    t: y
                                                },
                                                v: m,
                                                m: g
                                            }
                                }
                    } else {
                        n == "ht" ? t == "left" ? t = "1" : t == "center" ? t = "0" : t == "right" && (t = "2") : n == "vt" ? t == "top" ? t = "1" : t == "middle" ? t = "0" : t == "bottom" && (t = "2") : n == "tb" ? t == "overflow" ? t = "1" : t == "clip" ? t = "0" : t == "wrap" && (t = "2") : n == "tr" && (t == "none" ? t = "0" : t == "angleup" ? t = "1" : t == "angledown" ? t = "2" : t == "vertical" ? t = "3" : t == "rotation-up" ? t = "4" : t == "rotation-down" && (t = "5"));
                        for (let u = l; u <= a; u++)
                            if (!(store.config.rowhidden != null && store.config.rowhidden[u] != null))
                                for (let d = o; d <= s; d++) {
                                    let f = e[u][d];
                                    typeOf(f) == "object" ? (Bd(f, n, t),
                                        e[u][d][n] = t) : (e[u][d] = {
                                            v: f
                                        },
                                            e[u][d][n] = t)
                                }
                    }
            },
            updateFormat: function (e, n, t) {
                let l = this;
                if (!$r(store.currentSheetIndex))
                    return;
                if (!Fl()) {
                    tooltip.info("", getLocale().pivotTable.errorNotAllowEdit);
                    return
                }
                let o = document.createElement("canvas").getContext("2d");
                if (n in Pd && parseInt($("#luckysheet-input-box").css("top")) > 0 && $("#luckysheet-input-box").text().substr(0, 1) != "=") {
                    let f = e[store.luckysheetCellUpdate[0]][store.luckysheetCellUpdate[1]];
                    zd(f, n, t, formula.rangeResizeTo)
                }
                let s = lsDeepCopyObject(store.config);
                s.rowlen == null && (s.rowlen = {});
                for (let d = 0; d < store.luckysheet_select_save.length; d++) {
                    let f = store.luckysheet_select_save[d].row[0]
                        , m = store.luckysheet_select_save[d].row[1]
                        , g = store.luckysheet_select_save[d].column[0]
                        , y = store.luckysheet_select_save[d].column[1];
                    this.updateFormatCell(e, n, t, f, m, g, y),
                        (n == "tb" || n == "tr" || n == "fs") && (s = yl(e, f, m, s))
                }
                let u = {};
                (n == "tb" || n == "tr" || n == "fs") && (u = {
                    cfg: s,
                    RowlChange: !0
                }),
                    refreshGrid(e, store.luckysheet_select_save, u, !1)
            },
            breakFormula: function (flow) {

                let removeSet = new Set();

                for (let d = 0; d < store.luckysheet_select_save.length; d++) {

                    let r1 = store.luckysheet_select_save[d].row[0];
                    let r2 = store.luckysheet_select_save[d].row[1];
                    let c1 = store.luckysheet_select_save[d].column[0];
                    let c2 = store.luckysheet_select_save[d].column[1];

                    for (let r = r1; r <= r2; r++) {
                        for (let c = c1; c <= c2; c++) {

                            let cell = flow[r][c];

                            if (
                                cell &&
                                typeof cell === "object" &&
                                cell.f
                            ) {

                                removeSet.add(r + ":" + c);

                                const { f, spl, ...clean } = cell;

                                flow[r][c] = {
                                    ...clean
                                };
                            }
                        }
                    }
                }

                // remove calcchain
               let currentSheet = store.luckysheetfile.find(x => x.index == store.currentSheetIndex);

                if (
                    currentSheet &&
                    Array.isArray(currentSheet.calcChain)
                ) {
                    currentSheet.calcChain =
                        currentSheet.calcChain.filter(
                            item =>
                                !removeSet.has(
                                    item.r + ":" + item.c
                                )
                        );
                }
                refreshGrid(flow, store.luckysheet_select_save, {}, false);
            },
            updateFormat_mc: function (e, n) {
                var s;
                if (!Fl()) {
                    tooltip.info("", getLocale().pivotTable.errorNotAllowEdit);
                    return
                }
                let t = lsDeepCopyObject(store.config);
                if (t.merge == null && (t.merge = {}),
                    !qr(store.currentSheetIndex))
                    return;
                if (n == "mergeCancel")
                    for (let u = 0; u < store.luckysheet_select_save.length; u++) {
                        let d = store.luckysheet_select_save[u]
                            , f = d.row[0]
                            , m = d.row[1]
                            , g = d.column[0]
                            , y = d.column[1];
                        if (f == m && g == y)
                            continue;
                        let v = {};
                        for (let k = f; k <= m; k++)
                            for (let b = g; b <= y; b++) {
                                let w = e[k][b];
                                if (w != null && w.mc != null) {
                                    let x = w.mc.r
                                        , C = w.mc.c;
                                    if ("rs" in w.mc)
                                        delete w.mc,
                                            delete t.merge[x + "_" + C],
                                            v[x + "_" + C] = lsDeepCopyObject(w);
                                    else {
                                        let S = JSON.parse(JSON.stringify(v[x + "_" + C]));
                                        delete S.v,
                                            delete S.m,
                                            delete S.ct,
                                            delete S.f,
                                            delete S.spl,
                                            e[k][b] = S
                                    }
                                }
                            }
                    }
                else {
                    let u = !1;
                    for (let d = 0; d < store.luckysheet_select_save.length; d++) {
                        let f = store.luckysheet_select_save[d]
                            , m = f.row[0]
                            , g = f.row[1]
                            , y = f.column[0]
                            , v = f.column[1];
                        for (let k = m; k <= g; k++)
                            for (let b = y; b <= v; b++) {
                                let w = e[k][b];
                                if (typeOf(w) == "object" && "mc" in w) {
                                    u = !0;
                                    break
                                }
                            }
                    }
                    if (u)
                        for (let d = 0; d < store.luckysheet_select_save.length; d++) {
                            let f = store.luckysheet_select_save[d]
                                , m = f.row[0]
                                , g = f.row[1]
                                , y = f.column[0]
                                , v = f.column[1];
                            if (m == g && y == v)
                                continue;
                            let k = {};
                            for (let b = m; b <= g; b++)
                                for (let w = y; w <= v; w++) {
                                    let x = e[b][w];
                                    if (x != null && x.mc != null) {
                                        let C = x.mc.r
                                            , S = x.mc.c;
                                        if ("rs" in x.mc)
                                            delete x.mc,
                                                delete t.merge[C + "_" + S],
                                                k[C + "_" + S] = lsDeepCopyObject(x);
                                        else {
                                            let _ = JSON.parse(JSON.stringify(k[C + "_" + S]));
                                            delete _.v,
                                                delete _.m,
                                                delete _.ct,
                                                delete _.f,
                                                delete _.spl,
                                                e[b][w] = _
                                        }
                                    }
                                }
                        }
                    else
                        for (let d = 0; d < store.luckysheet_select_save.length; d++) {
                            let f = store.luckysheet_select_save[d]
                                , m = f.row[0]
                                , g = f.row[1]
                                , y = f.column[0]
                                , v = f.column[1];
                            if (!(m == g && y == v)) {
                                if (n == "mergeAll") {
                                    let k = {}
                                        , b = !1;
                                    for (let w = m; w <= g; w++)
                                        for (let x = y; x <= v; x++) {
                                            let C = e[w][x];
                                            C != null && (Da(C.ct) || !isRealNull(C.v) || C.f != null) && !b && (k = lsDeepCopyObject(C),
                                                b = !0),
                                                e[w][x] = {
                                                    mc: {
                                                        r: m,
                                                        c: y
                                                    }
                                                }
                                        }
                                    e[m][y] = k,
                                        e[m][y].mc = {
                                            r: m,
                                            c: y,
                                            rs: g - m + 1,
                                            cs: v - y + 1
                                        },
                                        t.merge[m + "_" + y] = {
                                            r: m,
                                            c: y,
                                            rs: g - m + 1,
                                            cs: v - y + 1
                                        }
                                } else if (n == "mergeV")
                                    for (let k = y; k <= v; k++) {
                                        let b = {}
                                            , w = !1;
                                        for (let x = m; x <= g; x++) {
                                            let C = e[x][k];
                                            C != null && (!isRealNull(C.v) || C.f != null) && !w && (b = lsDeepCopyObject(C),
                                                w = !0),
                                                e[x][k] = {
                                                    mc: {
                                                        r: m,
                                                        c: k
                                                    }
                                                }
                                        }
                                        e[m][k] = b,
                                            e[m][k].mc = {
                                                r: m,
                                                c: k,
                                                rs: g - m + 1,
                                                cs: 1
                                            },
                                            t.merge[m + "_" + k] = {
                                                r: m,
                                                c: k,
                                                rs: g - m + 1,
                                                cs: 1
                                            }
                                    }
                                else if (n == "mergeH")
                                    for (let k = m; k <= g; k++) {
                                        let b = {}
                                            , w = !1;
                                        for (let x = y; x <= v; x++) {
                                            let C = e[k][x];
                                            C != null && (!isRealNull(C.v) || C.f != null) && !w && (b = lsDeepCopyObject(C),
                                                w = !0),
                                                e[k][x] = {
                                                    mc: {
                                                        r: k,
                                                        c: y
                                                    }
                                                }
                                        }
                                        e[k][y] = b,
                                            e[k][y].mc = {
                                                r: k,
                                                c: y,
                                                rs: 1,
                                                cs: v - y + 1
                                            },
                                            t.merge[k + "_" + y] = {
                                                r: k,
                                                c: y,
                                                rs: 1,
                                                cs: v - y + 1
                                            }
                                    }
                            }
                        }
                }
                let l = store.luckysheetfile[sheetPosition(store.currentSheetIndex)]
                    , a = (s = l.calcChain) == null ? void 0 : s.filter(({ r: u, c: d }) => {
                        var f;
                        return (f = e[u][d]) == null ? void 0 : f.f
                    }
                    )
                    , o = l.hyperlink && Object.fromEntries(Object.entries(l.hyperlink).filter(([u]) => {
                        var m;
                        let [d, f] = u.split("_");
                        return (m = e[d][f]) == null ? void 0 : m.v
                    }
                    ));
                store.clearjfundo && (store.jfundo.length = 0,
                    store.jfredo.push({
                        type: "mergeChange",
                        sheetIndex: store.currentSheetIndex,
                        data: store.flowdata,
                        curData: e,
                        range: lsDeepCopyArray(store.luckysheet_select_save),
                        config: lsDeepCopyObject(store.config),
                        curConfig: t,
                        calc: l.calcChain,
                        curCalc: a,
                        hyperlink: l.hyperlink,
                        curHyperlink: o
                    })),
                    store.clearjfundo = !1,
                    refreshGrid(e, store.luckysheet_select_save, {
                        cfg: t,
                        calc: a,
                        hyperlink: o
                    }),
                    store.clearjfundo = !0
            },
            borderfix: function (e, n, t) {
                let l = e[n][t]
                    , a = null;
                return l == null ? [-1, 0, 0, -1] : e[n][t].bg == null || e[n][t].bg == "" ? [-1, 0, 0, -1] : [-2, -1, 1, 0]
            },
            changeMenuButtonDom: function (e, n, t) {
                let l = this;
                t == null && (t = getLocale());
                let a = t.fontarray
                    , o = t.fontjson;
                if (e == "bl")
                    n != "0" ? $("#luckysheet-icon-bold").addClass("luckysheet-toolbar-button-hover") : $("#luckysheet-icon-bold").removeClass("luckysheet-toolbar-button-hover");
                else if (e == "it")
                    n != "0" ? $("#luckysheet-icon-italic").addClass("luckysheet-toolbar-button-hover") : $("#luckysheet-icon-italic").removeClass("luckysheet-toolbar-button-hover");
                else if (e == "cl")
                    n != "0" ? $("#luckysheet-icon-strikethrough").addClass("luckysheet-toolbar-button-hover") : $("#luckysheet-icon-strikethrough").removeClass("luckysheet-toolbar-button-hover");
                else if (e == "un")
                    n != "0" ? $("#luckysheet-icon-underline").addClass("luckysheet-toolbar-button-hover") : $("#luckysheet-icon-underline").removeClass("luckysheet-toolbar-button-hover");
                else if (e == "ff") {
                    let s = "luckysheet-icon-font-family-menuButton"
                        , u = $("#" + s)
                        , d = a[0]
                        , f = 0;
                    n != null && (Nn(n).num ? (f = parseInt(n),
                        d = a[f],
                        d == null && (f = l.defualtFont[f],
                            d = f,
                            f != null && l.addFontTolist(f))) : (n = n.replace(/"/g, "").replace(/'/g, ""),
                                f = n,
                                d = n,
                                l.addFontTolist(f))),
                        l.focus(u, f),
                        $("#luckysheet-icon-font-family").find(".luckysheet-toolbar-menu-button-caption").html(" " + d + " ")
                } else if (e == "fs") {
                    let s = $("#luckysheet-icon-font-size-menuButton")
                        , u = n
                        , d = $("#luckysheet-icon-font-size input");
                    l.focus(s, u),
                        $("#luckysheet-icon-font-size").attr("itemvalue", u),
                        d.val(u)
                } else if (e == "ht") {
                    let s = $("#luckysheet-icon-align-menu-menuButton")
                        , u = $("luckysheet-icon-align")
                        , d = "left";
                    n == "0" ? d = "center" : n == "2" && (d = "right"),
                        l.focus(s, d);
                    let f = Jr.align;
                    $("#luckysheet-icon-align").attr("type", d).find(".luckysheet-icon-img-container").removeAttr("class").addClass("luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-align-" + d + f[d]),
                        s.hide()
                } else if (e == "vt") {
                    let s = $("#luckysheet-icon-valign-menu-menuButton")
                        , u = $("luckysheet-icon-valign")
                        , d = "bottom";
                    n == "1" ? d = "top" : n == "0" && (d = "middle"),
                        l.focus(s, d);
                    let f = Jr.align;
                    $("#luckysheet-icon-valign").attr("type", d).find(".luckysheet-icon-img-container").removeAttr("class").addClass("luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-valign-" + d + f[d]),
                        s.hide()
                } else if (e == "tb") {
                    let s = $("#luckysheet-icon-textwrap-menu-menuButton")
                        , u = $("luckysheet-icon-textwrap")
                        , d = "clip";
                    n == "1" ? d = "overflow" : n == "2" && (d = "wrap"),
                        l.focus(s, d);
                    let f = Jr.textWrap;
                    $("#luckysheet-icon-textwrap").attr("type", d).find(".luckysheet-icon-img-container").removeAttr("class").addClass("luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-textwrap-" + d + f[d]),
                        s.hide()
                } else if (e == "tr") {
                    let s = $("#luckysheet-icon-rotation-menu-menuButton")
                        , u = $("luckysheet-icon-rotation")
                        , d = "none";
                    n == "1" ? d = "angleup" : n == "2" ? d = "angledown" : n == "3" ? d = "vertical" : n == "4" ? d = "rotation-up" : n == "5" && (d = "rotation-down"),
                        l.focus(s, d);
                    let f = Jr.rotation;
                    $("#luckysheet-icon-rotation").attr("type", d).find(".luckysheet-icon-img-container").removeAttr("class").addClass("luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-rotation-" + d + f[d]),
                        s.hide()
                } else if (e == "ct") {
                    let s = $("#luckysheet-icon-fmt-other")
                        , d = getLocale().defaultFmt;
                    if (!n) {
                        s.find(".luckysheet-toolbar-menu-button-caption").html(" " + d[0].text + " ");
                        return
                    }
                    let { fa: f } = n
                        , m = d.find(g => g.value === f);
                    if (m)
                        s.find(".luckysheet-toolbar-menu-button-caption").html(" " + m.text + " ");
                    else {
                        let g = d.find(y => y.value === "fmtOtherSelf");
                        s.find(".luckysheet-toolbar-menu-button-caption").html(" " + g.text + " ")
                    }
                }
            },
            inputMenuButtonFocus: function (e) {
                var n = window.getSelection()
                    , t = n.getRangeAt(0);
                let l = t.startContainer;
                store.inlineStringEditRange = null;
                let a = getLocale();
                if (l.parentNode.tagName == "SPAN") {
                    let o = l.parentNode.style.cssText
                        , s = Hs(o);
                    for (let u in s)
                        this.changeMenuButtonDom(u, s[u], a)
                }
            },
            menuButtonFocus: function (e, n, t) {
                let l = this
                    , a = ["bl", "it", "cl", "ff", "ht", "vt", "fs", "tb", "tr", "ct", "un"]
                    , o = getLocale();
                for (let s = 0; s < a.length; s++) {
                    let u = a[s]
                        , d = l.checkstatus(e, n, t, u);
                    this.changeMenuButtonDom(u, d, o)
                }
            },
            checkstatus: function (e, n, t, l) {
                if (e == null || e[n] == null)
                    return console.warn("It's incorrect data", n, t),
                        null;
                let a = e[n][t];
                return Cr(a, l)
            },
            setLineDash: function (e, n, t, l, a, o, s) {
                n = {
                    "0": "none",
                    "1": "Thin",
                    "2": "Hair",
                    "3": "Dotted",
                    "4": "Dashed",
                    "5": "DashDot",
                    "6": "DashDotDot",
                    "7": "Double",
                    "8": "Medium",
                    "9": "MediumDashed",
                    "10": "MediumDashDot",
                    "11": "MediumDashDotDot",
                    "12": "SlantedDashDot",
                    "13": "Thick"
                }[n.toString()];
                try {
                    n == "Hair" ? e.setLineDash([1, 2]) : n.indexOf("DashDotDot") > -1 ? e.setLineDash([2, 2, 5, 2, 2]) : n.indexOf("DashDot") > -1 ? e.setLineDash([2, 5, 2]) : n.indexOf("Dotted") > -1 ? e.setLineDash([2]) : n.indexOf("Dashed") > -1 ? e.setLineDash([3]) : e.setLineDash([0])
                } catch (d) {
                    console.log(d)
                }
                e.beginPath(),
                    n.indexOf("Medium") > -1 ? (t == "h" ? (e.moveTo(l, a - .5),
                        e.lineTo(o, s - .5)) : (e.moveTo(l - .5, a),
                            e.lineTo(o - .5, s)),
                        e.lineWidth = 2) : n == "Thick" ? (e.moveTo(l, a),
                            e.lineTo(o, s),
                            e.lineWidth = 3) : (e.moveTo(l, a),
                                e.lineTo(o, s),
                                e.lineWidth = 1)
            },
            moveMergeData: function (e, n, t) {
                if (isRealNull(e))
                    return e;
                let l = []
                    , a = []
                    , o = !1;
                for (let s = 0; s < e.length; s++)
                    for (let u = 0; u < e[0].length; u++) {
                        let d = e[s][u];
                        typeOf(d) == "object" && "mc" in d && (d.mc.rs != null && (l.push({
                            rs: d.mc.rs,
                            cs: d.mc.cs,
                            r: d.mc.r,
                            c: d.mc.c
                        }),
                            a.push({
                                rs: d.mc.rs,
                                cs: d.mc.cs,
                                r: d.mc.r + n,
                                c: d.mc.c + t
                            }),
                            o = !0),
                            e[s][u].mc.r += n,
                            e[s][u].mc.c += t)
                    }
                return {
                    deleMC: l,
                    insertMC: a,
                    hasMC: o
                }
            },
            getRangeInMerge: function (e, n, t, l, a) {
                let o = this
                    , s = []
                    , u = null;
                if (a != null ? u = lsDeepCopyObject(o.getSheetConfig()) : u = lsDeepCopyObject(store.config),
                    u != null && u.merge != null)
                    for (let d in u.merge) {
                        let f = u.merge[d];
                        !(e + n - 1 < f.r || e > f.r + f.rs - 1) && !(t + l - 1 < f.c || t > f.c + f.cs - 1) && s.push(f)
                    }
                return s
            },
            mergeborer: function (e, n, t) {
                if (e == null || e[n] == null)
                    return console.warn("Merge info is null", n, t),
                        null;
                let l = e[n][t];
                if (typeOf(l) == "object" && "mc" in l) {
                    let a = l.mc;
                    if (a == null)
                        return console.warn("Merge info is null", n, t),
                            null;
                    if (t = a.c,
                        n = a.r,
                        e[n][t] == null)
                        return console.warn("Main merge Cell info is null", n, t),
                            null;
                    let o = e[n][t].mc.cs, s = e[n][t].mc.rs, u = e[n][t].mc, d, f, m, g;
                    for (let w = n; w < u.rs + n; w++)
                        w == 0 ? d = -1 : d = store.visibledatarow[w - 1] - 1,
                            f = store.visibledatarow[w],
                            g == null ? (g = d,
                                m = f) : m += f - d - 1;
                    let y, v, k, b;
                    for (let w = t; w < u.cs + t; w++)
                        w == 0 ? y = 0 : y = store.visibledatacolumn[w - 1],
                            v = store.visibledatacolumn[w],
                            b == null ? (b = y,
                                k = v) : k += v - y;
                    return {
                        row: [g, m, n, n + s - 1],
                        column: [b, k, t, t + o - 1]
                    }
                } else
                    return null
            },
            mergeMoveData: {},
            mergeMoveMain: function (e, n, t, l, a, o, s) {
                let u = this
                    , d = sheetManage.getSheetMerge();
                if (d == null)
                    return;
                let f = [];
                for (let g in d)
                    f.push(g);
                n[0] > n[1] && (n[1] = n[0]),
                    e[0] > e[1] && (e[1] = e[0]);
                let m = !0;
                for (u.mergeMoveData = {}; m;) {
                    m = !1;
                    for (let g = 0; g < f.length; g++) {
                        let y = f[g]
                            , v = d[y];
                        if (y in u.mergeMoveData)
                            continue;
                        let k = u.mergeMove(v, e, n, t, l, a, o, s);
                        k != null ? (u.mergeMoveData[y] = v,
                            e = k[0],
                            n = k[1],
                            l = k[2],
                            a = k[3],
                            o = k[4],
                            s = k[5],
                            m = !0) : delete u.mergeMoveData[y]
                    }
                }
                return [e, n, l, a, o, s]
            },
            mergeMove: function (e, n, t, l, a, o, s, u) {
                let d = this
                    , f = e.r
                    , m = e.r + e.rs - 1
                    , g = e.c
                    , y = e.c + e.cs - 1
                    , v = !1;
                if (n[1] < n[0] && (n[0] = n[1]),
                    t[1] < t[0] && (t[0] = t[1]),
                    n[0] <= g && n[1] >= y && t[0] <= f && t[1] >= m || !(n[1] < g || n[0] > y) && !(t[1] < f || t[0] > m)) {
                    let k = d.mergeborer(store.flowdata, e.r, e.c);
                    if (k) {
                        let b = k.row[1]
                            , w = k.row[0]
                            , x = k.row[2]
                            , C = k.column[1]
                            , S = k.column[0]
                            , _ = k.column[2];
                        n[1] < g || n[0] > y || (t[0] <= m && t[0] >= f && (o += a - w,
                            a = w,
                            t[0] = f),
                            t[1] >= f && t[1] <= m && (l.row_focus >= f && l.row_focus <= m,
                                o = b - a,
                                t[1] = m)),
                            t[1] < f || t[0] > m || (n[0] <= y && n[0] >= g && (u += s - S,
                                s = S,
                                n[0] = g),
                                n[1] >= g && n[1] <= y && (l.column_focus >= g && l.column_focus <= y,
                                    u = C - s,
                                    n[1] = y)),
                            v = !0
                    }
                }
                return v ? [n, t, a, o, s, u] : null
            },
            getCellRealSize: function (e, n, t) {
                let l = this
                    , a = store.defaultcollen
                    , o = store.defaultrowlen
                    , s = e[n][t];
                if (!!s && s.mc != null) {
                    let u = s.mc
                        , d = l.mergeborer(e, u.r, u.c);
                    if (d) {
                        let f = d.row[1]
                            , m = d.row[0]
                            , g = d.row[2]
                            , y = d.row[3]
                            , v = d.column[1]
                            , k = d.column[0]
                            , b = d.column[2]
                            , w = d.column[3];
                        a = v - k - 1,
                            o = f - m - 1
                    }
                } else {
                    let u = getAllSheets()[sheetPosition(store.currentSheetIndex)].config;
                    u.columnlen != null && u.columnlen[t] != null && (a = u.columnlen[t]),
                        u.rowlen != null && u.rowlen[n] != null && (o = u.rowlen[n])
                }
                return [a, o]
            },
            getTextHeightCache: {},
            getTextSize: function (e, n) {
                let t = getLocale().fontarray
                    , l = n || "10pt " + t[0]
                    , a = this;
                if (l in a.getTextHeightCache)
                    return a.getTextHeightCache[l];
                $("#luckysheetTextSizeTest").length == 0 && $('<span id="luckysheetTextSizeTest" style="float:left;white-space:nowrap;visibility:hidden;margin:0;padding:0;">' + e + "</span>").appendTo($("body"));
                let o = $("#luckysheetTextSizeTest").text(e).css({
                    font: l
                })
                    , s = o.innerWidth()
                    , u = o.innerHeight();
                return a.getTextHeightCache[l] = [s, u],
                    [s, u]
            },
            activeFormulaInput: function (e, n, t, l, a, o) {
                let s = this;
                if (o == null && (o = !1),
                    Rl(e, n, store.flowdata, !0),
                    o) {
                    let y = '<span dir="auto" class="luckysheet-formula-text-color">=</span><span dir="auto" class="luckysheet-formula-text-color">' + a.toUpperCase() + '</span><span dir="auto" class="luckysheet-formula-text-color">(</span><span dir="auto" class="luckysheet-formula-text-color">)</span>';
                    $("#luckysheet-rich-text-editor").html(y);
                    let v = window.getSelection()
                        , k = $("#luckysheet-rich-text-editor").find("span");
                    formula.setCaretPosition(k.get(k.length - 2), 0, 1);
                    return
                }
                let u = Qt(t[0])[0]
                    , d = Qt(t[1])[1]
                    , f = Rt(l[0])[0]
                    , m = Rt(l[1])[1]
                    , g = '<span dir="auto" class="luckysheet-formula-text-color">=</span><span dir="auto" class="luckysheet-formula-text-color">' + a.toUpperCase() + '</span><span dir="auto" class="luckysheet-formula-text-color">(</span><span class="luckysheet-formula-functionrange-cell" rangeindex="0" dir="auto" style="color:' + Ul[0] + ';">' + rangeToAddress(store.currentSheetIndex, {
                        row: t,
                        column: l
                    }, store.currentSheetIndex) + '</span><span dir="auto" class="luckysheet-formula-text-color">)</span>';
                $("#luckysheet-rich-text-editor").html(g),
                    formula.israngeseleciton(),
                    formula.rangestart = !0,
                    formula.rangedrag_column_start = !1,
                    formula.rangedrag_row_start = !1,
                    formula.rangechangeindex = 0,
                    formula.rangeSetValue({
                        row: t,
                        column: l
                    }),
                    formula.func_selectedrange = {
                        left: f,
                        width: m - f - 1,
                        top: u,
                        height: d - u - 1,
                        left_move: f,
                        width_move: m - f - 1,
                        top_move: u,
                        height_move: d - u - 1,
                        row: [e, e],
                        column: [n, n]
                    },
                    $("#luckysheet-formula-functionrange-select").css({
                        left: f,
                        width: m - f - 1,
                        top: u,
                        height: d - u - 1
                    }).show(),
                    $("#luckysheet-formula-help-c").hide()
            },
            backFormulaInput: function (e, n, t, l, a, o) {
                let s = this
                    , u = "=" + o.toUpperCase() + "(" + rangeToAddress(store.currentSheetIndex, {
                        row: l,
                        column: a
                    }, store.currentSheetIndex) + ")"
                    , d = formula.execfunction(u, n, t)
                    , f = {
                        v: d[1],
                        f: d[2]
                    };
                setCellValue(n, t, e, f),
                    formula.execFunctionExist.push({
                        r: n,
                        c: t,
                        i: store.currentSheetIndex
                    }),
                    server.historyParam(e, store.currentSheetIndex, {
                        row: [n, n],
                        column: [t, t]
                    })
            },
            checkNoNullValue: function (e) {
                let n = e;
                return typeOf(n) == "object" && (n = n.v),
                    !!(!isRealNull(n) && Nn(n).num && (e.ct == null || e.ct.t == null || e.ct.t == "n" || e.ct.t == "g"))
            },
            checkNoNullValueAll: function (e) {
                let n = e;
                return typeOf(n) == "object" && (n = n.v),
                    !isRealNull(n)
            },
            getNoNullValue: function (e, n, t, l) {
                let a = this
                    , o = 0
                    , s = null
                    , u = 0
                    , d = 0;
                for (let f = t - 1; f >= 0; f--) {
                    let m;
                    if (l == "c" ? m = e[n][f] : m = e[f][n],
                        a.checkNoNullValue(m))
                        o++,
                            s = f;
                    else if (m == null || m.v == null || m.v == "") {
                        if (u++,
                            u >= 40)
                            if (d <= 0)
                                d = 1;
                            else
                                break
                    } else
                        break
                }
                return s
            },
            singleFormulaInput: function (e, n, t, l, a, o, s, u, d) {
                let f = this;
                s == null && (s = "r"),
                    u == null && (u = !0),
                    d == null && (d = !0);
                let m = !0
                    , g = !1;
                for (let y = l; y <= a; y++) {
                    let v = null;
                    s == "c" ? v = e[y][t] : v = e[t][y],
                        f.checkNoNullValue(v) ? (m = !1,
                            g = !0) : f.checkNoNullValueAll(v) && (m = !1)
                }
                if (m && d)
                    if (f.getNoNullValue(e, n, t, s) == null)
                        s == "c" ? f.activeFormulaInput(n, t, null, null, o, !0) : f.activeFormulaInput(t, n, null, null, o, !0);
                    else if (n == l)
                        for (let v = l; v <= a; v++) {
                            let k = f.getNoNullValue(e, v, t, s);
                            if (k == null)
                                break;
                            s == "c" ? f.backFormulaInput(e, v, t, [v, v], [k, t - 1], o) : f.backFormulaInput(e, t, v, [k, t - 1], [v, v], o)
                        }
                    else
                        for (let v = a; v >= l; v--) {
                            let k = f.getNoNullValue(e, v, t, s);
                            if (k == null)
                                break;
                            s == "c" ? f.backFormulaInput(e, v, t, [v, v], [k, t - 1], o) : f.backFormulaInput(e, t, v, [k, t - 1], [v, v], o)
                        }
                else if (g && u) {
                    let y = null;
                    if (s == "c" ? y = e[a + 1][t] : y = e[t][a + 1],
                        y != null && y.v != null && y.v.toString().length > 0) {
                        let v = a + 1;
                        for (s == "c" ? y = e[a + 1][t] : y = e[t][a + 1]; y != null && y.v != null && y.v.toString().length > 0;) {
                            v++;
                            let k = null;
                            if (s == "c" ? k = e.length : k = e[0].length,
                                v >= k)
                                return;
                            s == "c" ? y = e[v][t] : y = e[t][v]
                        }
                        s == "c" ? f.backFormulaInput(e, v, t, [l, a], [t, t], o) : f.backFormulaInput(e, t, v, [t, t], [l, a], o)
                    } else
                        s == "c" ? f.backFormulaInput(e, a + 1, t, [l, a], [t, t], o) : f.backFormulaInput(e, t, a + 1, [t, t], [l, a], o)
                } else
                    return !0
            },
            autoSelectionFormula: function (e) {
                let n = this
                    , t = editor.deepCopyFlowData(store.flowdata)
                    , l = 40
                    , a = !0;
                formula.execFunctionExist = [];
                let o = function (u, d, f, m, g, y) {
                    let v = n.getNoNullValue(u, d, g, "c");
                    v == null ? n.activeFormulaInput(d, m, null, null, y, !0) : n.activeFormulaInput(d, m, [d, f], [v, g - 1], y)
                }
                    , s = function (u, d, f, m, g, y) {
                        let v = n.getNoNullValue(u, m, f, "r");
                        v == null ? o(u, d, f, m, g, y) : n.activeFormulaInput(d, m, [v, f - 1], [m, g], y)
                    };
                for (let u = 0; u < store.luckysheet_select_save.length; u++) {
                    let d = store.luckysheet_select_save[u].row[0]
                        , f = store.luckysheet_select_save[u].row[1]
                        , m = store.luckysheet_select_save[u].column[0]
                        , g = store.luckysheet_select_save[u].column[1]
                        , y = store.luckysheet_select_save[u].row_focus
                        , v = store.luckysheet_select_save[u].column_focus;
                    if (d == f && m == g) {
                        if (f - 1 < 0 && g - 1 < 0) {
                            n.activeFormulaInput(d, m, null, null, e, !0);
                            return
                        }
                        f - 1 >= 0 && n.checkNoNullValue(t[f - 1][m]) ? s(t, d, f, m, g, e) : g - 1 >= 0 && n.checkNoNullValue(t[d][g - 1]) ? o(t, d, f, m, g, e) : s(t, d, f, m, g, e)
                    } else if (d == f)
                        a = n.singleFormulaInput(t, v, d, m, g, e, "r");
                    else if (m == g)
                        a = n.singleFormulaInput(t, y, m, d, f, e, "c");
                    else {
                        let k = !0;
                        for (let w = d; w <= f; w++)
                            k = n.singleFormulaInput(t, v, w, m, g, e, "r", !0, !1) && k;
                        let b = !0;
                        for (let w = m; w <= g; w++)
                            b = n.singleFormulaInput(t, y, w, d, f, e, "c", !0, !1) && b;
                        a = !!k && !!b
                    }
                    a = a && a
                }
                a || (formula.execFunctionExist.reverse(),
                    formula.execFunctionGroup(null, null, null, null, t),
                    refreshGrid(t, store.luckysheet_select_save),
                    clearTimeout(store.jfcountfuncTimeout),
                    store.jfcountfuncTimeout = setTimeout(function () {
                        wl()
                    }, 500))
            },
            getStyleByCell: function (e, n, t) {
                let l = this
                    , a = ""
                    , o = Zt.getComputeMap()
                    , s = Zt.checksAF(n, t, o)
                    , u = $e.getComputeMap()
                    , d = $e.checksCF(n, t, u)
                    , f = getLocale().fontarray
                    , m = e[n][t]
                    , g = m.ct
                    , y = !1;
                xl(m) && (y = !0);
                for (let v in m) {
                    let k = l.checkstatus(e, n, t, v);
                    (s != null || d != null && d.cellColor != null) && (d != null && d.cellColor != null ? a += "background: " + d.cellColor + ";" : s != null && (a += "background: " + s[1] + ";")),
                        typeOf(k) != "object" && ((v == "bg" || s != null || d != null && d.cellColor != null) && (d != null && d.cellColor != null ? a += "background: " + d.cellColor + ";" : s != null ? a += "background: " + s[1] + ";" : a += "background: " + k + ";"),
                            v == "ht" && k != "1" && (k == "0" ? a += "text-align: center;" : k == "2" && (a += "text-align: right;")),
                            v == "vt" && (k == "0" ? a += "vertical-align: middle;" : k == "1" ? a += "vertical-align: top;" : k == "2" && (a += "vertical-align: bottom;")),
                            v == "un" && k && (a += "text-decoration:underline;"))
                }
                return y || (a += _i(m, s, d)),
                    a
            },
            fontSelectList: [],
            defualtFont: ["Times New Roman", "Arial", "Tahoma", "Verdana", "\u5FAE\u8F6F\u96C5\u9ED1", "\u5B8B\u4F53", "\u9ED1\u4F53", "\u6977\u4F53", "\u4EFF\u5B8B", "\u65B0\u5B8B\u4F53", "\u534E\u6587\u65B0\u9B4F", "\u534E\u6587\u884C\u6977", "\u534E\u6587\u96B6\u4E66"],
            addFontTolist: function (e) {
                e = e.replace(/"/g, "").replace(/'/g, "");
                let n = !0;
                for (let a = 0; a < this.fontSelectList.length; a++)
                    if (this.fontSelectList[a].value == e) {
                        n = !1;
                        break
                    }
                let l = getLocale().fontjson;
                if (e in l && (n = !1),
                    n) {
                    let a = {};
                    a.value = e,
                        a.index = this.fontSelectList.length,
                        a.type = "userDefined",
                        a.text = "<span class='luckysheet-mousedown-cancel' style='font-size:11px;font-family:" + e + "'>" + e + "</span>",
                        a.example = "",
                        this.fontSelectList.push(a);
                    let o = $("#luckysheet-icon-font-family-menuButton")
                        , s = this.createButtonMenu(this.fontSelectList);
                    o.html(s)
                }
            },
            fontInitial: function (e) {
                let n = []
                    , t = getLocale().fontarray;
                for (let l = 0; l < t.length; l++) {
                    let a = t[l]
                        , o = {};
                    o.value = a,
                        o.index = l,
                        o.type = "inner",
                        o.text = "<span class='luckysheet-mousedown-cancel' style='font-size:11px;font-family:" + a + "'>" + a + "</span>",
                        o.example = "",
                        n.push(o)
                }
                if (e != null) {
                    for (let l = 0; l < e.length; l++) {
                        let a = e[l]
                            , o = {};
                        if (o.value = a.fontName,
                            o.index = l,
                            o.type = "userDefined",
                            o.text = "<span class='luckysheet-mousedown-cancel' style='font-size:11px;font-family:" + a.fontName + "'>" + a.fontName + "</span>",
                            o.example = "",
                            n.push(o),
                            document.fonts && !document.fonts.check("12px " + a.fontName) && a.url) {
                            let s = new FontFace(a.fontName, `url(${a.url})`);
                            document.fonts.add(s),
                                s.load()
                        }
                    }
                    document.fonts && document.fonts.ready.then(function () { })
                }
                this.fontSelectList = n
            }
        },
            be = Ty
    }
    );

export { be, nl };
