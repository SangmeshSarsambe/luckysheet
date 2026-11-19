import { lazyInit } from "./000-runtime-header.js";
import { lsState } from "../engine/state.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";
import { isRealNumber, Dt, Fl, Mt, de, isRealNull } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Et, sheetPosition, rangeToAddress } from "./013-Et.store-getters.js";
import { Kt, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { pn, xl } from "./029-pn.js";
import { Yt } from "./030-Yt.js";
import { Pr, ot } from "./031-Pr.js";
import { Qt, Rt, Xl, kt, nt, wt } from "./032-Xl.js";
import { Tr, dr } from "./033-dr.js";
import { Ma, wl } from "./040-Ma.js";
import { Re, Vr } from "./045-Vr.image-ctrl.js";
import { On, Sr, oa, sa } from "./047-sa.js";
import { methods, Pl } from "./049-Pl.js";
import { Ve, jr } from "./050-jr.postil.js";
import { Ii, It, _l, gr } from "./055-_l.js";
import { Be, on } from "./059-on.pivot-table.js";
import { Ct, Gt, refreshGrid, refreshGridAll } from "./063-Gt.refresh-undo.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Wo, Xt, ir, showSelectionHighlight } from "./093-Xt.js";
import { be, nl } from "./098-nl.menu-button.js";
import { typeOf, We, _shiftCrossSheetReference, checkDeleteDependencies, ht, rt, sn } from "./099-ht.js";
import { outlineHooks } from "../engine/outline-hooks.js";

    function Dm() {
        $("#luckysheet-rows-h").mousedown(function (e) {
            // (custom) a click on the outline strip (row grouping) is not a row selection
            if (outlineHooks.rowHeaderMouseDown(e))
                return;
            if (!Ii(store.currentSheetIndex))
                return;
            Ve.removeActivePs(),
                ($("#luckysheet-modal-dialog-activeImage").is(":visible") || $("#luckysheet-modal-dialog-cropping").is(":visible")) && Re.cancelActiveImgItem();
            let t = nt(e.pageX, e.pageY)[1] + $("#luckysheet-rows-h").scrollTop()
                , l = wt(t)
                , a = l[1]
                , o = l[0]
                , s = l[2]
                , u = store.visibledatacolumn.length - 1
                , d = store.visibledatacolumn[u]
                , f = 0;
            if ($("#luckysheet-rightclick-menu").hide(),
                $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide(),
                e.which == "3") {
                let k = !1;
                for (let b = 0; b < store.luckysheet_select_save.length; b++) {
                    let w = store.luckysheet_select_save[b];
                    if (w.row != null && s >= w.row[0] && s <= w.row[1] && w.column[0] == 0 && w.column[1] == store.flowdata[0].length - 1) {
                        k = !0;
                        break
                    }
                }
                if (k)
                    return
            }
            let m = o
                , g = a - o - 1
                , y = [s, s];
            store.luckysheet_scroll_status = !0;
            let v = $("#luckysheet-input-box");
            if (parseInt(v.css("top")) > 0)
                if (formula.rangestart || formula.rangedrag_column_start || formula.rangedrag_row_start || formula.israngeseleciton() || $("#luckysheet-ifFormulaGenerator-multiRange-dialog").is(":visible")) {
                    let k = be.mergeMoveMain([0, u], y, {
                        row_focus: s,
                        column_focus: 0
                    }, m, g, f, d);
                    if (k != null && (y = k[1],
                        m = k[2],
                        g = k[3]),
                        e.shiftKey) {
                        let b = formula.func_selectedrange
                            , w = 0
                            , x = 0
                            , C = [];
                        b.top > o ? (w = o,
                            x = b.top + b.height - o,
                            b.row[1] > b.row_focus && (b.row[1] = b.row_focus),
                            C = [s, b.row[1]]) : b.top == o ? (w = o,
                                x = b.top + b.height - o,
                                C = [s, b.row[0]]) : (w = b.top,
                                    x = a - b.top - 1,
                                    b.row[0] < b.row_focus && (b.row[0] = b.row_focus),
                                    C = [b.row[0], s]);
                        let S = be.mergeMoveMain([0, u], C, {
                            row_focus: s,
                            column_focus: 0
                        }, w, x, f, d);
                        S != null && (C = S[1],
                            w = S[2],
                            x = S[3]),
                            b.row = C,
                            b.top_move = w,
                            b.height_move = x,
                            formula.func_selectedrange = b
                    } else if (e.ctrlKey && $("#luckysheet-rich-text-editor").find("span").last().text() != ",") {
                        let b = $("#luckysheet-rich-text-editor").text() + ",";
                        if (b.length > 0 && b.substr(0, 1) == "=") {
                            if (b = formula.functionHTMLGenerate(b),
                                window.getSelection) {
                                let w = window.getSelection();
                                formula.functionRangeIndex = [$(w.anchorNode).parent().index(), w.anchorOffset]
                            } else {
                                let w = document.selection.createRange();
                                formula.functionRangeIndex = w
                            }
                            $("#luckysheet-rich-text-editor").html(b),
                                formula.canceFunctionrangeSelected(),
                                formula.createRangeHightlight()
                        }
                        formula.rangestart = !1,
                            formula.rangedrag_column_start = !1,
                            formula.rangedrag_row_start = !1,
                            $("#luckysheet-functionbox-cell").html(b),
                            formula.rangeHightlightselected($("#luckysheet-rich-text-editor")),
                            formula.israngeseleciton(),
                            formula.func_selectedrange = {
                                left: Rt(0)[0],
                                width: Rt(0)[1] - Rt(0)[0] - 1,
                                top: m,
                                height: g,
                                left_move: f,
                                width_move: d - f - 1,
                                top_move: m,
                                height_move: g,
                                row: y,
                                column: [0, u],
                                row_focus: s,
                                column_focus: 0
                            }
                    } else
                        formula.func_selectedrange = {
                            left: Rt(0)[0],
                            width: Rt(0)[1] - Rt(0)[0] - 1,
                            top: m,
                            height: g,
                            left_move: f,
                            width_move: d - f - 1,
                            top_move: m,
                            height_move: g,
                            row: y,
                            column: [0, u],
                            row_focus: s,
                            column_focus: 0
                        };
                    if (formula.rangestart || formula.rangedrag_column_start || formula.rangedrag_row_start || formula.israngeseleciton())
                        formula.rangeSetValue({
                            row: y,
                            column: [null, null]
                        });
                    else if ($("#luckysheet-ifFormulaGenerator-multiRange-dialog").is(":visible")) {
                        let b = rangeToAddress(store.currentSheetIndex, {
                            row: y,
                            column: [0, u]
                        }, store.currentSheetIndex);
                        $("#luckysheet-ifFormulaGenerator-multiRange-dialog input").val(b)
                    }
                    formula.rangedrag_row_start = !0,
                        formula.rangestart = !1,
                        formula.rangedrag_column_start = !1,
                        $("#luckysheet-formula-functionrange-select").css({
                            left: f,
                            width: d - f - 1,
                            top: m,
                            height: g
                        }).show(),
                        $("#luckysheet-formula-help-c").hide(),
                        ir(f, m, d - f - 1, g, y, [0, u]),
                        setTimeout(function () {
                            let w = window.getSelection().anchorNode, x;
                            $("#luckysheet-search-formula-parm").is(":visible") || $("#luckysheet-search-formula-parm-select").is(":visible") ? (x = $("#luckysheet-rich-text-editor"),
                                formula.rangechangeindex = formula.data_parm_index) : x = $(w).closest("div");
                            let C = x.find("span[rangeindex='" + formula.rangechangeindex + "']");
                            formula.setCaretPosition(C.get(0), 0, C.html().length)
                        }, 1);
                    return
                } else
                    formula.updatecell(store.luckysheetCellUpdate[0], store.luckysheetCellUpdate[1]),
                        store.luckysheet_rows_selected_status = !0;
            else
                store.luckysheet_rows_selected_status = !0;
            if (store.luckysheet_rows_selected_status) {
                if (e.shiftKey) {
                    let k = lsDeepCopyObject(store.luckysheet_select_save[store.luckysheet_select_save.length - 1])
                        , b = 0
                        , w = 0
                        , x = [];
                    k.top > o ? (b = o,
                        w = k.top + k.height - o,
                        k.row[1] > k.row_focus && (k.row[1] = k.row_focus),
                        x = [s, k.row[1]]) : k.top == o ? (b = o,
                            w = k.top + k.height - o,
                            x = [s, k.row[0]]) : (b = k.top,
                                w = a - k.top - 1,
                                k.row[0] < k.row_focus && (k.row[0] = k.row_focus),
                                x = [k.row[0], s]),
                        k.row = x,
                        k.top_move = b,
                        k.height_move = w,
                        store.luckysheet_select_save[store.luckysheet_select_save.length - 1] = k
                } else
                    e.ctrlKey ? store.luckysheet_select_save.push({
                        left: Rt(0)[0],
                        width: Rt(0)[1] - Rt(0)[0] - 1,
                        top: m,
                        height: g,
                        left_move: f,
                        width_move: d - f - 1,
                        top_move: m,
                        height_move: g,
                        row: y,
                        column: [0, u],
                        row_focus: s,
                        column_focus: 0,
                        row_select: !0
                    }) : (store.luckysheet_select_save.length = 0,
                        store.luckysheet_select_save.push({
                            left: Rt(0)[0],
                            width: Rt(0)[1] - Rt(0)[0] - 1,
                            top: m,
                            height: g,
                            left_move: f,
                            width_move: d - f - 1,
                            top_move: m,
                            height_move: g,
                            row: y,
                            column: [0, u],
                            row_focus: s,
                            column_focus: 0,
                            row_select: !0
                        }));
                showSelectionHighlight(),
                    server.saveParam("mv", store.currentSheetIndex, store.luckysheet_select_save)
            }
            Wo(),
                setTimeout(function () {
                    clearTimeout(store.countfuncTimeout),
                        wl()
                }, 101)
        }).mousemove(function (e) {
            if (store.luckysheet_rows_selected_status || store.luckysheet_rows_change_size || store.luckysheet_select_status) {
                $("#luckysheet-rows-h-hover").hide();
                return
            }
            let t = nt(e.pageX, e.pageY)[1] + $("#luckysheet-rows-h").scrollTop()
                , l = wt(t)
                , a = l[1]
                , o = l[0]
                , s = l[2];
            $("#luckysheet-rows-h-hover").css({
                top: o,
                height: a - o - 1,
                display: "block"
            }),
                t < a - 1 && t >= a - 5 ? $("#luckysheet-rows-change-size").css({
                    top: a - 3,
                    opacity: 0
                }) : $("#luckysheet-rows-change-size").css("opacity", 0)
        }).mouseleave(function (e) {
            $("#luckysheet-rows-h-hover").hide(),
                $("#luckysheet-rows-change-size").css("opacity", 0)
        }).mouseup(function (e) {
            if (e.which == 3) {
                if (!Fl() || de())
                    return;
                $("#luckysheet-cols-rows-shift").hide(),
                    store.luckysheetRightHeadClickIs = "row",
                    $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-word").text(getLocale().rightclick.row),
                    $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-size").text(getLocale().rightclick.height),
                    $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-left").text(getLocale().rightclick.top),
                    $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-right").text(getLocale().rightclick.bottom),
                    $("#luckysheet-cols-rows-add").show(),
                    $("#luckysheet-cols-rows-data").show(),
                    $("#luckysheet-cols-rows-shift").hide(),
                    $("#luckysheet-cols-rows-handleincell").hide(),
                    We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "block",
                    We("#luckysheet-cols-rows-data .luckysheet-menuseparator").style.display = "block";
                let n = settings.cellRightClickConfig;
                if (!n.copy && !n.copyAs && !n.paste && !n.insertRow && !n.deleteRow && !n.hideRow && !n.rowHeight && !n.clear && !n.matrix && !n.sort && !n.filter && !n.chart && !n.image && !n.link && !n.data && !n.cellFormat)
                    return;
                We("#luckysheet-top-left-add-selected").style.display = n.insertRow ? "block" : "none",
                    We("#luckysheet-bottom-right-add-selected").style.display = n.insertRow ? "block" : "none",
                    We("#luckysheet-del-selected").style.display = n.deleteRow ? "block" : "none",
                    We("#luckysheet-hide-selected").style.display = n.hideRow ? "block" : "none",
                    We("#luckysheet-show-selected").style.display = n.hideRow ? "block" : "none",
                    We("#luckysheet-column-row-width-selected").style.display = n.rowHeight ? "block" : "none",
                    !n.copy && !n.copyAs && !n.paste && (We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "none",
                        !n.insertRow && !n.deleteRow && !n.hideRow && !n.rowHeight && (We("#luckysheet-cols-rows-data .luckysheet-menuseparator").style.display = "none")),
                    !n.insertRow && !n.deleteRow && !n.hideRow && !n.rowHeight && (We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "none"),
                    !n.clear && !n.matrix && !n.sort && !n.filter && !n.chart && !n.image && !n.link && !n.data && !n.cellFormat && (We("#luckysheet-cols-rows-data .luckysheet-menuseparator").style.display = "none"),
                    sn($("#luckysheet-rightclick-menu"), $(this).offset().left + 46, e.pageY),
                    store.luckysheet_cols_menu_status = !0;
                let t = lsDeepCopyObject(store.config);
                t.rowlen == null && (t.rowlen = {});
                let l = t.rowlen[store.luckysheet_select_save[0].row[0]] == null ? store.defaultrowlen : t.rowlen[store.luckysheet_select_save[0].row[0]]
                    , a = !0;
                for (let o = 0; o < store.luckysheet_select_save.length; o++) {
                    let s = store.luckysheet_select_save[o]
                        , u = s.row[0]
                        , d = s.row[1];
                    for (let f = u; f <= d; f++)
                        if ((t.rowlen[f] == null ? store.defaultrowlen : t.rowlen[f]) != l) {
                            a = !1;
                            break
                        }
                }
                a ? $("#luckysheet-cols-rows-add").find("input[type='number'].rcsize").val(l) : $("#luckysheet-cols-rows-add").find("input[type='number'].rcsize").val("")
            }
        }),
            $("#luckysheet-cols-h-c").mousedown(function (e) {
                // (custom) a click on the outline strip (column grouping) is not a column selection
                if (outlineHooks.colHeaderMouseDown(e))
                    return;
                if (!Ii(store.currentSheetIndex))
                    return;
                Ve.removeActivePs(),
                    ($("#luckysheet-modal-dialog-activeImage").is(":visible") || $("#luckysheet-modal-dialog-cropping").is(":visible")) && Re.cancelActiveImgItem();
                let t = nt(e.pageX, e.pageY)[0] + $(this).scrollLeft()
                    , l = store.visibledatarow.length - 1
                    , a = store.visibledatarow[l]
                    , o = 0
                    , s = kt(t)
                    , u = s[1]
                    , d = s[0]
                    , f = s[2];
                if (store.orderbyindex = f,
                    $("#luckysheet-rightclick-menu").hide(),
                    $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide(),
                    $("#luckysheet-filter-menu, #luckysheet-filter-submenu").hide(),
                    e.which == "3") {
                    let k = !1;
                    for (let b = 0; b < store.luckysheet_select_save.length; b++) {
                        let w = store.luckysheet_select_save[b];
                        if (w.column != null && f >= w.column[0] && f <= w.column[1] && w.row[0] == 0 && w.row[1] == store.flowdata.length - 1) {
                            k = !0;
                            break
                        }
                    }
                    if (k)
                        return
                }
                let m = d
                    , g = u - d - 1
                    , y = [f, f];
                store.luckysheet_scroll_status = !0;
                let v = $("#luckysheet-input-box");
                if (parseInt(v.css("top")) > 0)
                    if (formula.rangestart || formula.rangedrag_column_start || formula.rangedrag_row_start || formula.israngeseleciton() || $("#luckysheet-ifFormulaGenerator-multiRange-dialog").is(":visible")) {
                        let k = be.mergeMoveMain(y, [0, l], {
                            row_focus: 0,
                            column_focus: f
                        }, o, a, m, g);
                        if (k != null && (y = k[0],
                            m = k[4],
                            g = k[5]),
                            e.shiftKey) {
                            let b = formula.func_selectedrange
                                , w = 0
                                , x = 0
                                , C = [];
                            b.left > d ? (w = d,
                                x = b.left + b.width - d,
                                b.column[1] > b.column_focus && (b.column[1] = b.column_focus),
                                C = [f, b.column[1]]) : b.left == d ? (w = d,
                                    x = b.left + b.width - d,
                                    C = [f, b.column[0]]) : (w = b.left,
                                        x = u - b.left - 1,
                                        b.column[0] < b.column_focus && (b.column[0] = b.column_focus),
                                        C = [b.column[0], f]);
                            let S = be.mergeMoveMain(C, [0, l], {
                                row_focus: 0,
                                column_focus: f
                            }, o, a, w, x);
                            S != null && (C = S[0],
                                w = S[4],
                                x = S[5]),
                                b.column = C,
                                b.left_move = w,
                                b.width_move = x,
                                formula.func_selectedrange = b
                        } else if (e.ctrlKey && $("#luckysheet-rich-text-editor").find("span").last().text() != ",") {
                            let b = $("#luckysheet-rich-text-editor").text() + ",";
                            if (b.length > 0 && b.substr(0, 1) == "=") {
                                if (b = formula.functionHTMLGenerate(b),
                                    window.getSelection) {
                                    let w = window.getSelection();
                                    formula.functionRangeIndex = [$(w.anchorNode).parent().index(), w.anchorOffset]
                                } else {
                                    let w = document.selection.createRange();
                                    formula.functionRangeIndex = w
                                }
                                $("#luckysheet-rich-text-editor").html(b),
                                    formula.canceFunctionrangeSelected(),
                                    formula.createRangeHightlight()
                            }
                            formula.rangestart = !1,
                                formula.rangedrag_column_start = !1,
                                formula.rangedrag_row_start = !1,
                                $("#luckysheet-functionbox-cell").html(b),
                                formula.rangeHightlightselected($("#luckysheet-rich-text-editor")),
                                formula.israngeseleciton(),
                                formula.func_selectedrange = {
                                    left: m,
                                    width: g,
                                    top: Qt(0)[0],
                                    height: Qt(0)[1] - Qt(0)[0] - 1,
                                    left_move: m,
                                    width_move: g,
                                    top_move: o,
                                    height_move: a - o - 1,
                                    row: [0, l],
                                    column: y,
                                    row_focus: 0,
                                    column_focus: f
                                }
                        } else
                            formula.func_selectedrange = {
                                left: m,
                                width: g,
                                top: Qt(0)[0],
                                height: Qt(0)[1] - Qt(0)[0] - 1,
                                left_move: m,
                                width_move: g,
                                top_move: o,
                                height_move: a - o - 1,
                                row: [0, l],
                                column: y,
                                row_focus: 0,
                                column_focus: f
                            };
                        if (formula.rangestart || formula.rangedrag_column_start || formula.rangedrag_row_start || formula.israngeseleciton())
                            formula.rangeSetValue({
                                row: [null, null],
                                column: y
                            });
                        else if ($("#luckysheet-ifFormulaGenerator-multiRange-dialog").is(":visible")) {
                            let b = rangeToAddress(store.currentSheetIndex, {
                                row: [0, l],
                                column: y
                            }, store.currentSheetIndex);
                            $("#luckysheet-ifFormulaGenerator-multiRange-dialog input").val(b)
                        }
                        formula.rangedrag_column_start = !0,
                            formula.rangestart = !1,
                            formula.rangedrag_row_start = !1,
                            $("#luckysheet-formula-functionrange-select").css({
                                left: m,
                                width: g,
                                top: o,
                                height: a - o - 1
                            }).show(),
                            $("#luckysheet-formula-help-c").hide(),
                            ir(m, o, g, a - o - 1, [0, l], y);
                        return
                    } else
                        formula.updatecell(store.luckysheetCellUpdate[0], store.luckysheetCellUpdate[1]),
                            store.luckysheet_cols_selected_status = !0;
                else
                    store.luckysheet_cols_selected_status = !0;
                if (store.luckysheet_cols_selected_status) {
                    if (e.shiftKey) {
                        let k = lsDeepCopyObject(store.luckysheet_select_save[store.luckysheet_select_save.length - 1])
                            , b = 0
                            , w = 0
                            , x = [];
                        k.left > d ? (b = d,
                            w = k.left + k.width - d,
                            k.column[1] > k.column_focus && (k.column[1] = k.column_focus),
                            x = [f, k.column[1]]) : k.left == d ? (b = d,
                                w = k.left + k.width - d,
                                x = [f, k.column[0]]) : (b = k.left,
                                    w = u - k.left - 1,
                                    k.column[0] < k.column_focus && (k.column[0] = k.column_focus),
                                    x = [k.column[0], f]),
                            k.column = x,
                            k.left_move = b,
                            k.width_move = w,
                            store.luckysheet_select_save[store.luckysheet_select_save.length - 1] = k
                    } else
                        e.ctrlKey ? store.luckysheet_select_save.push({
                            left: m,
                            width: g,
                            top: Qt(0)[0],
                            height: Qt(0)[1] - Qt(0)[0] - 1,
                            left_move: m,
                            width_move: g,
                            top_move: o,
                            height_move: a - o - 1,
                            row: [0, l],
                            column: y,
                            row_focus: 0,
                            column_focus: f,
                            column_select: !0
                        }) : (store.luckysheet_select_save.length = 0,
                            store.luckysheet_select_save.push({
                                left: m,
                                width: g,
                                top: Qt(0)[0],
                                height: Qt(0)[1] - Qt(0)[0] - 1,
                                left_move: m,
                                width_move: g,
                                top_move: o,
                                height_move: a - o - 1,
                                row: [0, l],
                                column: y,
                                row_focus: 0,
                                column_focus: f,
                                column_select: !0
                            }));
                    showSelectionHighlight(),
                        server.saveParam("mv", store.currentSheetIndex, store.luckysheet_select_save)
                }
                Wo(),
                    setTimeout(function () {
                        clearTimeout(store.countfuncTimeout),
                            wl()
                    }, 101),
                    store.luckysheet_cols_menu_status && ($("#luckysheet-rightclick-menu").hide(),
                        $("#luckysheet-cols-h-hover").hide(),
                        $("#luckysheet-cols-menu-btn").hide(),
                        store.luckysheet_cols_menu_status = !1),
                    e.stopPropagation()
            }).mousemove(function (e) {
                if (store.luckysheet_cols_selected_status || store.luckysheet_select_status) {
                    $("#luckysheet-cols-h-hover").hide(),
                        $("#luckysheet-cols-menu-btn").hide();
                    return
                }
                if (store.luckysheet_cols_menu_status || store.luckysheet_cols_change_size)
                    return;
                let t = nt(e.pageX, e.pageY)[0] + $("#luckysheet-cols-h-c").scrollLeft()
                    , l = kt(t)
                    , a = l[1]
                    , o = l[0]
                    , s = l[2];
                $("#luckysheet-cols-h-hover").css({
                    left: o,
                    width: a - o - 1,
                    display: "block"
                }),
                    $("#luckysheet-cols-menu-btn").css({
                        left: a - 19,
                        display: "block"
                    }),
                    $("#luckysheet-cols-change-size").css({
                        left: a - 5
                    }),
                    t < a && t >= a - 5 ? ($("#luckysheet-cols-change-size").css({
                        opacity: 0
                    }),
                        $("#luckysheet-cols-menu-btn").hide()) : ($("#luckysheet-change-size-line").hide(),
                            $("#luckysheet-cols-change-size").css("opacity", 0))
            }).mouseleave(function (e) {
                store.luckysheet_cols_menu_status || store.luckysheet_cols_change_size || ($("#luckysheet-cols-h-hover").hide(),
                    $("#luckysheet-cols-menu-btn").hide(),
                    $("#luckysheet-cols-change-size").css("opacity", 0))
            }).mouseup(function (e) {
                if (e.which == 3) {
                    if (!Fl() || de())
                        return;
                    store.luckysheetRightHeadClickIs = "column",
                        $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-word").text(getLocale().rightclick.column),
                        $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-size").text(getLocale().rightclick.width),
                        $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-left").text(getLocale().rightclick.left),
                        $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-right").text(getLocale().rightclick.right),
                        $("#luckysheet-cols-rows-add").show(),
                        $("#luckysheet-cols-rows-data").show(),
                        $("#luckysheet-cols-rows-shift").hide(),
                        $("#luckysheet-cols-rows-handleincell").hide(),
                        We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "block",
                        We("#luckysheet-cols-rows-data .luckysheet-menuseparator").style.display = "block";
                    let n = settings.cellRightClickConfig;
                    if (!n.copy && !n.copyAs && !n.paste && !n.insertColumn && !n.deleteColumn && !n.hideColumn && !n.columnWidth && !n.clear && !n.matrix && !n.sort && !n.filter && !n.chart && !n.image && !n.link && !n.data && !n.cellFormat)
                        return;
                    We("#luckysheet-top-left-add-selected").style.display = n.insertColumn ? "block" : "none",
                        We("#luckysheet-bottom-right-add-selected").style.display = n.insertColumn ? "block" : "none",
                        We("#luckysheet-del-selected").style.display = n.deleteColumn ? "block" : "none",
                        We("#luckysheet-hide-selected").style.display = n.hideColumn ? "block" : "none",
                        We("#luckysheet-show-selected").style.display = n.hideColumn ? "block" : "none",
                        We("#luckysheet-column-row-width-selected").style.display = n.columnWidth ? "block" : "none",
                        !n.copy && !n.copyAs && !n.paste && (We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "none",
                            !n.insertColumn && !n.deleteColumn && !n.hideColumn && !n.columnWidth && (We("#luckysheet-cols-rows-data .luckysheet-menuseparator").style.display = "none")),
                        !n.insertColumn && !n.deleteColumn && !n.hideColumn && !n.columnWidth && (We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "none"),
                        !n.clear && !n.matrix && !n.sort && !n.filter && !n.chart && !n.image && !n.link && !n.data && !n.cellFormat && (We("#luckysheet-cols-rows-data .luckysheet-menuseparator").style.display = "none"),
                        sn($("#luckysheet-rightclick-menu"), e.pageX, $(this).offset().top + 18),
                        store.luckysheet_cols_menu_status = !0;
                    let t = lsDeepCopyObject(store.config);
                    t.columnlen == null && (t.columnlen = {});
                    let l = t.columnlen[store.luckysheet_select_save[0].column[0]] == null ? store.defaultcollen : t.columnlen[store.luckysheet_select_save[0].column[0]]
                        , a = !0;
                    for (let o = 0; o < store.luckysheet_select_save.length; o++) {
                        let s = store.luckysheet_select_save[o]
                            , u = s.column[0]
                            , d = s.column[1];
                        for (let f = u; f <= d; f++)
                            if ((t.columnlen[f] == null ? store.defaultcollen : t.columnlen[f]) != l) {
                                a = !1;
                                break
                            }
                    }
                    a ? $("#luckysheet-cols-rows-add").find("input[type='number'].rcsize").val(l) : $("#luckysheet-cols-rows-add").find("input[type='number'].rcsize").val("")
                }
            }),
            $("#luckysheet-rows-change-size").mousedown(function (e) {
                if (!Fl())
                    return;
                Ve.removeActivePs(),
                    ($("#luckysheet-modal-dialog-activeImage").is(":visible") || $("#luckysheet-modal-dialog-cropping").is(":visible")) && Re.cancelActiveImgItem(),
                    $("#luckysheet-input-box").hide(),
                    $("#luckysheet-rows-change-size").css({
                        opacity: 1
                    });
                let t = nt(e.pageX, e.pageY)[1] + $("#luckysheet-rows-h").scrollTop()
                    , l = $("#luckysheet-cell-main").scrollLeft()
                    , a = $("#luckysheet-cell-main").width()
                    , o = wt(t)
                    , s = o[1]
                    , u = o[0]
                    , d = o[2];
                store.luckysheet_rows_change_size = !0,
                    store.luckysheet_scroll_status = !0,
                    $("#luckysheet-change-size-line").css({
                        height: "1px",
                        "border-width": "0 0px 1px 0",
                        top: s - 3,
                        left: 0,
                        width: l + a,
                        display: "block",
                        cursor: "ns-resize"
                    }),
                    $("#luckysheet-sheettable, #luckysheet-rows-h, #luckysheet-rows-h canvas").css("cursor", "ns-resize"),
                    store.luckysheet_rows_change_size_start = [u, d],
                    $("#luckysheet-rightclick-menu").hide(),
                    $("#luckysheet-rows-h-hover").hide(),
                    $("#luckysheet-cols-menu-btn").hide(),
                    e.stopPropagation()
            }),
            $("#luckysheet-cols-change-size").mousedown(function (e) {
                if (!Fl())
                    return;
                Ve.removeActivePs(),
                    ($("#luckysheet-modal-dialog-activeImage").is(":visible") || $("#luckysheet-modal-dialog-cropping").is(":visible")) && Re.cancelActiveImgItem(),
                    $("#luckysheet-input-box").hide(),
                    $("#luckysheet-cols-change-size").css({
                        opacity: 1
                    });
                let n = nt(e.pageX, e.pageY)
                    , t = $("#luckysheet-cols-h-c").scrollLeft()
                    , l = $("#luckysheet-cell-main").scrollTop()
                    , a = $("#luckysheet-cell-main").height()
                    , o = n[0] + t
                    , s = store.visibledatarow.length - 1
                    , u = store.visibledatarow[s]
                    , d = 0
                    , f = kt(o)
                    , m = f[1]
                    , g = f[0]
                    , y = f[2];
                store.luckysheet_cols_change_size = !0,
                    store.luckysheet_scroll_status = !0,
                    $("#luckysheet-change-size-line").css({
                        height: a + l,
                        "border-width": "0 1px 0 0",
                        top: 0,
                        left: m - 3,
                        width: "1px",
                        display: "block",
                        cursor: "ew-resize"
                    }),
                    $("#luckysheet-sheettable, #luckysheet-cols-h-c, .luckysheet-cols-h-cells, .luckysheet-cols-h-cells canvas").css("cursor", "ew-resize"),
                    store.luckysheet_cols_change_size_start = [g, y],
                    $("#luckysheet-rightclick-menu").hide(),
                    $("#luckysheet-cols-h-hover").hide(),
                    $("#luckysheet-cols-menu-btn").hide(),
                    store.luckysheet_cols_dbclick_times = 0,
                    e.stopPropagation()
            }).dblclick(function () {
                Ny()
            }),
            $("#luckysheet-cols-menu-btn").click(function (e) {
                if (!Fl()) {
                    tooltip.info("", getLocale().pivotTable.errorNotAllowEdit);
                    return
                }
                let n = $("#luckysheet-rightclick-menu")
                    , t = $(this).offset();
                $("#luckysheet-cols-rows-shift").show(),
                    store.luckysheetRightHeadClickIs = "column",
                    $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-word").text(getLocale().rightclick.column),
                    $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-left").text(getLocale().rightclick.left),
                    $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-right").text(getLocale().rightclick.right),
                    $("#luckysheet-cols-rows-add").show(),
                    $("#luckysheet-cols-rows-data").hide(),
                    $("#luckysheet-cols-rows-shift").show(),
                    $("#luckysheet-cols-rows-handleincell").hide(),
                    We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "block",
                    We("#luckysheet-cols-rows-shift .luckysheet-menuseparator").style.display = "block";
                let l = settings.cellRightClickConfig;
                !l.copy && !l.copyAs && !l.paste && !l.insertColumn && !l.deleteColumn && !l.hideColumn && !l.columnWidth && !l.sort || (We("#luckysheet-top-left-add-selected").style.display = l.insertColumn ? "block" : "none",
                    We("#luckysheet-bottom-right-add-selected").style.display = l.insertColumn ? "block" : "none",
                    We("#luckysheet-del-selected").style.display = l.deleteColumn ? "block" : "none",
                    We("#luckysheet-hide-selected").style.display = l.hideColumn ? "block" : "none",
                    We("#luckysheet-show-selected").style.display = l.hideColumn ? "block" : "none",
                    We("#luckysheet-column-row-width-selected").style.display = l.columnWidth ? "block" : "none",
                    !l.copy && !l.copyAs && !l.paste && (We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "none",
                        !l.insertColumn && !l.deleteColumn && !l.hideColumn && !l.columnWidth && (We("#luckysheet-cols-rows-shift .luckysheet-menuseparator").style.display = "none")),
                    !l.insertColumn && !l.deleteColumn && !l.hideColumn && !l.columnWidth && (We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "none"),
                    l.sort || (We("#luckysheet-cols-rows-shift .luckysheet-menuseparator").style.display = "none"),
                    sn(n, t.left, t.top + 18),
                    store.luckysheet_cols_menu_status = !0)
            }),

            $("#luckysheet-top-left-add-selected").click(function (e) {

                if (e.target.nodeName === "INPUT")
                    return;
                $("#luckysheet-rightclick-menu").hide(),
                    rt();
                let n = getLocale()
                    , t = n.drag
                    , l = n.info;
                if (store.luckysheet_select_save.length > 1) {
                    de() ? alert(t.noMulti) : tooltip.info(t.noMulti, "");
                    return
                }
                let a = $(this)
                    , o = a.find("input").val();
                if (!isRealNumber(o)) {
                    de() ? alert(l.tipInputNumber) : tooltip.info(l.tipInputNumber, "");
                    return
                }
                if (o = parseInt(o),
                    o < 1 || o > 100) {
                    de() ? alert(l.tipInputNumberLimit) : tooltip.info(l.tipInputNumberLimit, "");
                    return
                }

                let s = store.luckysheet_select_save[0][store.luckysheetRightHeadClickIs][0];

                !methods.createHookFunction("rowInsertBefore", s, o, "lefttop", store.luckysheetRightHeadClickIs) || Sr(store.luckysheetRightHeadClickIs, s, o, "lefttop")
                if (typeof _shiftCrossSheetReference === "function") {

                    if (store.luckysheetRightHeadClickIs == "column") {
                        _shiftCrossSheetReference({
                            type: "insertCol",
                            sheetIndex: store.currentSheetIndex,
                            colIndex: s,
                            colCount: o
                        });
                    }
                    else {
                        _shiftCrossSheetReference({
                            type: "insertRow",
                            sheetIndex: store.currentSheetIndex,
                            rowIndex: s,
                            rowCount: o
                        });
                    }
                }
            }),
            $("#luckysheetColsRowsHandleAdd_row").click(function (e) {
                if ($("#luckysheet-rightclick-menu").hide(),
                    rt(),
                    store.allowEdit === !1)
                    return;
                let n = store.luckysheet_select_save[0].row[0];
                !methods.createHookFunction("rowInsertBefore", n, 1, "lefttop", store.luckysheetRightHeadClickIs) || Sr("row", n, 1, "lefttop")
                // 🔹 Adjust cross-sheet references after insertion
                if (typeof _shiftCrossSheetReference === "function") {
                    _shiftCrossSheetReference({
                        type: "insertRow",
                        sheetIndex: store.currentSheetIndex,
                        rowIndex: n,   // inserting above this row
                        rowCount: 1
                    });
                }
            }),
            $("#luckysheetColsRowsHandleAdd_column").click(function (e) {
                if ($("#luckysheet-rightclick-menu").hide(),
                    rt(),
                    store.allowEdit === !1)
                    return;
                let n = store.luckysheet_select_save[0].column[0];
                Sr("column", n, 1, "lefttop")
                if (typeof _shiftCrossSheetReference === "function") {
                    _shiftCrossSheetReference({
                        type: "insertCol",
                        sheetIndex: store.currentSheetIndex,
                        colIndex: n,   // inserting before this column
                        colCount: 1
                    });
                }
            }),
            $(".luckysheetColsRowsHandleAdd_custom").click(function (e) {
                $("#luckysheet-rightclick-menu").hide();
                let n = settings.cellRightClickConfig
                    , t = store.luckysheet_select_save[0].row[0]
                    , l = store.luckysheet_select_save[0].column[0];
                if (n.customs[Number(e.currentTarget.dataset.index)])
                    try {
                        n.customs[Number(e.currentTarget.dataset.index)].onClick(e, event, {
                            rowIndex: t,
                            columnIndex: l
                        })

                        if (typeof _shiftCrossSheetReference === "function") {
                            let customAction = n.customs[Number(e.currentTarget.dataset.index)];
                            if (customAction.type === "insertRow") {
                                _shiftCrossSheetReference({
                                    type: "insertRow",
                                    sheetIndex: store.currentSheetIndex,
                                    rowIndex: t,
                                    rowCount: customAction.count || 1
                                });
                            } else if (customAction.type === "insertCol") {
                                _shiftCrossSheetReference({
                                    type: "insertCol",
                                    sheetIndex: store.currentSheetIndex,
                                    colIndex: l,
                                    colCount: customAction.count || 1
                                });
                            }
                        }



                    } catch (a) {
                        console.error("custom click error", a)
                    }
            }),
            $("#luckysheet-bottom-right-add-selected").click(function (e) {
                if (e.target.nodeName === "INPUT")
                    return;
                $("#luckysheet-rightclick-menu").hide(),
                    rt();
                let n = getLocale()
                    , t = n.drag
                    , l = n.info;
                if (store.luckysheet_select_save.length > 1) {
                    de() ? alert(t.noMulti) : tooltip.info(t.noMulti, "");
                    return
                }
                let a = $(this)
                    , o = a.find("input").val();
                if (!isRealNumber(o)) {
                    de() ? alert(l.tipInputNumber) : tooltip.info(l.tipInputNumber, "");
                    return
                }
                if (o = parseInt(o),
                    o < 1 || o > 100) {
                    de() ? alert(l.tipInputNumberLimit) : tooltip.info(l.tipInputNumberLimit, "");
                    return
                }
                let s = store.luckysheet_select_save[0][store.luckysheetRightHeadClickIs][1];
                !methods.createHookFunction("rowInsertBefore", s, o, "rightbottom", store.luckysheetRightHeadClickIs) || Sr(store.luckysheetRightHeadClickIs, s, o, "rightbottom")
                if (typeof _shiftCrossSheetReference === "function") {
                    _shiftCrossSheetReference({
                        type: store.luckysheetRightHeadClickIs === "row" ? "insertRow" : "insertCol",
                        sheetIndex: store.currentSheetIndex,
                        rowIndex: store.luckysheetRightHeadClickIs === "row" ? s + 1 : undefined,
                        colIndex: store.luckysheetRightHeadClickIs === "column" ? s + 1 : undefined,
                        rowCount: store.luckysheetRightHeadClickIs === "row" ? o : undefined,
                        colCount: store.luckysheetRightHeadClickIs === "column" ? o : undefined
                    });
                }
            }),
            $("#luckysheet-del-selected, #luckysheet-del-selected_t").click(function (e) {
                lsState.cellDataCache = null;
                $("#luckysheet-rightclick-menu").hide(),
                    rt();
                let n = getLocale().drag;
                if (store.luckysheet_select_save.length > 1) {
                    store.luckysheetRightHeadClickIs == "row" ? de() ? alert(n.noMulti) : tooltip.info(n.noMulti, "") : store.luckysheetRightHeadClickIs == "column" && (de() ? alert(n.noMulti) : tooltip.info(n.noMulti, ""));
                    return
                }
                let t = store.luckysheet_select_save[0][store.luckysheetRightHeadClickIs][0]
                    , l = store.luckysheet_select_save[0][store.luckysheetRightHeadClickIs][1];

                const isRowDelete = store.luckysheetRightHeadClickIs === "row";
                const conflicts = checkDeleteDependencies({
                    type: isRowDelete ? "row" : "column",
                    sheetIndex: store.currentSheetIndex,
                    startIndex: t,
                    endIndex: l
                });

                if (conflicts.length > 0) {
                    let msg = "❌ Cannot delete. This row/s or column/s is referenced in one or more formulas across sheets. Please clear all dependent references first, and then try deleting again. \n The following formulas depend on these rows/columns:\n\n";
                    conflicts.forEach(c => {
                        msg += `• Sheet: ${c.sheet}, Cell: R${c.cellRow + 1}C${c.cellCol + 1}, Formula: ${c.formula}\n`;
                    });
                    alert(msg);
                    return; // ⛔ Stop delete
                }

                !methods.createHookFunction("rowDeleteBefore", t, l, store.luckysheetRightHeadClickIs) || On(store.luckysheetRightHeadClickIs, t, l);
                // ✅ Shift cross-sheet references before deleting
                if (typeof _shiftCrossSheetReference === "function" && store.luckysheetRightHeadClickIs === "row") {
                    _shiftCrossSheetReference({
                        type: "deleteRow",
                        sheetIndex: store.currentSheetIndex,
                        rowIndex: t,
                        rowCount: l - t + 1
                    });
                } else if (typeof _shiftCrossSheetReference === "function" && store.luckysheetRightHeadClickIs === "column") {
                    _shiftCrossSheetReference({
                        type: "deleteCol",
                        sheetIndex: store.currentSheetIndex,
                        colIndex: t,
                        colCount: l - t + 1
                    });
                }

            }),
            $("#luckysheet-delRows").click(function (e) {
                lsState.cellDataCache = null;
                $("#luckysheet-rightclick-menu").hide(),
                    rt();
                let n = getLocale().drag;
                if (store.luckysheet_select_save.length > 1) {
                    store.luckysheetRightHeadClickIs == "row" ? de() ? alert(n.noMulti) : tooltip.info(n.noMulti, "") : store.luckysheetRightHeadClickIs == "column" && (de() ? alert(n.noMulti) : tooltip.info(n.noMulti, ""));
                    return
                }
                let t = store.luckysheet_select_save[0].row[0]
                    , l = store.luckysheet_select_save[0].row[1];

                const conflicts = checkDeleteDependencies({
                    type: "row",
                    sheetIndex: store.currentSheetIndex,
                    startIndex: t,
                    endIndex: l
                });

                if (conflicts.length > 0) {
                    let msg = "❌ Cannot delete. This rows is referenced in one or more formulas across sheets. Please clear all dependent references first, and then try deleting again. \n The following formulas depend on these rows/columns:\n\n";
                    conflicts.forEach(c => {
                        msg += `• Sheet: ${c.sheet}, Cell: R${c.cellRow + 1}C${c.cellCol + 1}, Formula: ${c.formula}\n`;
                    });
                    alert(msg);
                    return; // ⛔ Stop delete
                }
                !methods.createHookFunction("rowDeleteBefore", t, l, "row") || On("row", t, l);
                if (typeof _shiftCrossSheetReference === "function") {
                    _shiftCrossSheetReference({
                        type: "deleteRow",
                        sheetIndex: store.currentSheetIndex,
                        rowIndex: t,
                        rowCount: l - t + 1
                    });
                }

            }),
            $("#luckysheet-delCols").click(function (e) {
                lsState.cellDataCache = null;
                $("#luckysheet-rightclick-menu").hide(),
                    rt();
                let n = getLocale().drag;
                if (store.luckysheet_select_save.length > 1) {
                    store.luckysheetRightHeadClickIs == "row" ? de() ? alert(n.noMulti) : tooltip.info(n.noMulti, "") : store.luckysheetRightHeadClickIs == "column" && (de() ? alert(n.noMulti) : tooltip.info(n.noMulti, ""));
                    return
                }
                let t = store.luckysheet_select_save[0].column[0]
                    , l = store.luckysheet_select_save[0].column[1];

                const conflicts = checkDeleteDependencies({
                    type: "column",
                    sheetIndex: store.currentSheetIndex,
                    startIndex: t,
                    endIndex: l
                });

                if (conflicts.length > 0) {
                    let msg = "❌ Cannot delete. This columns is referenced in one or more formulas across sheets. Please clear all dependent references first, and then try deleting again. \n The following formulas depend on these rows/columns:\n\n";
                    conflicts.forEach(c => {
                        msg += `• Sheet: ${c.sheet}, Cell: R${c.cellRow + 1}C${c.cellCol + 1}, Formula: ${c.formula}\n`;
                    });
                    alert(msg);
                    return; // ⛔ Stop delete
                }

                On("column", t, l);
                if (typeof _shiftCrossSheetReference === "function") {
                    _shiftCrossSheetReference({
                        type: "deleteCol",
                        sheetIndex: store.currentSheetIndex,
                        colIndex: t,
                        colCount: l - t + 1
                    });
                }

            }),
            $("#luckysheet-hide-selected").click(function (e) {
                $("#luckysheet-rightclick-menu").hide(),
                    rt();
                let n = getLocale().drag;
                if (store.luckysheet_select_save.length > 1) {
                    store.luckysheetRightHeadClickIs == "row" ? de() ? alert(n.noMulti) : tooltip.info(n.noMulti, "") : store.luckysheetRightHeadClickIs == "column" && (de() ? alert(n.noMulti) : tooltip.info(n.noMulti, ""));
                    return
                }
                if (store.luckysheetRightHeadClickIs == "row") {
                    if (!It(store.currentSheetIndex, "formatRows"))
                        return;
                    let t = lsDeepCopyObject(store.config);
                    t.rowhidden == null && (t.rowhidden = {});
                    for (let l = 0; l < store.luckysheet_select_save.length; l++) {
                        let a = store.luckysheet_select_save[l].row[0]
                            , o = store.luckysheet_select_save[l].row[1];
                        for (let s = a; s <= o; s++)
                            t.rowhidden[s] = 0
                    }
                    if (store.clearjfundo) {
                        let l = {};
                        l.type = "showHidRows",
                            l.sheetIndex = store.currentSheetIndex,
                            l.config = lsDeepCopyObject(store.config),
                            l.curconfig = t,
                            store.jfundo.length = 0,
                            store.jfredo.push(l)
                    }
                    store.config = t,
                        store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                        server.saveParam("cg", store.currentSheetIndex, t.rowhidden, {
                            k: "rowhidden"
                        }),
                        Ct(store.flowdata.length, store.flowdata[0].length)
                } else if (store.luckysheetRightHeadClickIs == "column") {
                    if (!It(store.currentSheetIndex, "formatColumns"))
                        return;
                    let t = lsDeepCopyObject(store.config);
                    t.colhidden == null && (t.colhidden = {});
                    for (let l = 0; l < store.luckysheet_select_save.length; l++) {
                        let a = store.luckysheet_select_save[l].column[0]
                            , o = store.luckysheet_select_save[l].column[1];
                        for (let s = a; s <= o; s++)
                            t.colhidden[s] = 0
                    }
                    if (store.clearjfundo) {
                        let l = {};
                        l.type = "showHidCols",
                            l.sheetIndex = store.currentSheetIndex,
                            l.config = lsDeepCopyObject(store.config),
                            l.curconfig = t,
                            store.jfundo.length = 0,
                            store.jfredo.push(l)
                    }
                    store.config = t,
                        store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                        server.saveParam("cg", store.currentSheetIndex, t.colhidden, {
                            k: "colhidden"
                        }),
                        Ct(store.flowdata.length, store.flowdata[0].length)
                }
            }),
            $("#luckysheet-show-selected").click(function (e) {
                $("#luckysheet-rightclick-menu").hide(),
                    rt();
                let n = getLocale().drag;
                if (store.luckysheet_select_save.length > 1) {
                    store.luckysheetRightHeadClickIs == "row" ? de() ? alert(n.noMulti) : tooltip.info(n.noMulti, "") : store.luckysheetRightHeadClickIs == "column" && (de() ? alert(n.noMulti) : tooltip.info(n.noMulti, ""));
                    return
                }
                if (store.luckysheetRightHeadClickIs == "row") {
                    if (!It(store.currentSheetIndex, "formatRows"))
                        return;
                    let t = lsDeepCopyObject(store.config);
                    if (t.rowhidden == null)
                        return;
                    for (let l = 0; l < store.luckysheet_select_save.length; l++) {
                        let a = store.luckysheet_select_save[l].row[0]
                            , o = store.luckysheet_select_save[l].row[1];
                        for (let s = a; s <= o; s++)
                            delete t.rowhidden[s]
                    }
                    if (store.clearjfundo) {
                        let l = {};
                        l.type = "showHidRows",
                            l.sheetIndex = store.currentSheetIndex,
                            l.config = lsDeepCopyObject(store.config),
                            l.curconfig = t,
                            store.jfundo.length = 0,
                            store.jfredo.push(l)
                    }
                    store.config = t,
                        store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                        server.saveParam("cg", store.currentSheetIndex, t.rowhidden, {
                            k: "rowhidden"
                        }),
                        Ct(store.flowdata.length, store.flowdata[0].length)
                } else if (store.luckysheetRightHeadClickIs == "column") {
                    if (!It(store.currentSheetIndex, "formatColumns"))
                        return;
                    let t = lsDeepCopyObject(store.config);
                    if (t.colhidden == null)
                        return;
                    for (let l = 0; l < store.luckysheet_select_save.length; l++) {
                        let a = store.luckysheet_select_save[l].column[0]
                            , o = store.luckysheet_select_save[l].column[1];
                        for (let s = a; s <= o; s++)
                            delete t.colhidden[s]
                    }
                    if (store.clearjfundo) {
                        let l = {};
                        l.type = "showHidCols",
                            l.sheetIndex = store.currentSheetIndex,
                            l.config = lsDeepCopyObject(store.config),
                            l.curconfig = t,
                            store.jfundo.length = 0,
                            store.jfredo.push(l)
                    }
                    store.config = t,
                        store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                        server.saveParam("cg", store.currentSheetIndex, t.colhidden, {
                            k: "colhidden"
                        }),
                        Ct(store.flowdata.length, store.flowdata[0].length)
                }
            }),
            $("#luckysheet-delCellsMoveLeft").click(function (e) {
                $("body .luckysheet-cols-menu").hide(),
                    rt();
                let n = getLocale().drag;
                if (store.luckysheet_select_save.length > 1) {
                    de() ? alert(n.noMulti) : tooltip.info(n.noMulti, "");
                    return
                }
                let t = store.luckysheet_select_save[0].row[0]
                    , l = store.luckysheet_select_save[0].row[1]
                    , a = store.luckysheet_select_save[0].column[0]
                    , o = store.luckysheet_select_save[0].column[1];
                oa("moveLeft", t, l, a, o);
                if (typeof _shiftCrossSheetReference === "function") {
                    _shiftCrossSheetReference({
                        type: "moveLeft",
                        sheetIndex: store.currentSheetIndex,
                        rowStart: t,
                        rowEnd: l,
                        colStart: a,
                        colEnd: o
                    });
                }

            }),
            $("#luckysheet-delCellsMoveUp").click(function (e) {
                $("body .luckysheet-cols-menu").hide(),
                    rt();
                let n = getLocale().drag;
                if (store.luckysheet_select_save.length > 1) {
                    de() ? alert(n.noMulti) : tooltip.info(n.noMulti, "");
                    return
                }
                let t = store.luckysheet_select_save[0].row[0]
                    , l = store.luckysheet_select_save[0].row[1]
                    , a = store.luckysheet_select_save[0].column[0]
                    , o = store.luckysheet_select_save[0].column[1];
                oa("moveUp", t, l, a, o);
                if (typeof _shiftCrossSheetReference === "function") {
                    _shiftCrossSheetReference({
                        type: "moveUp",
                        sheetIndex: store.currentSheetIndex,
                        rowStart: t,
                        rowEnd: l,
                        colStart: a,
                        colEnd: o
                    });
                }

            }),
            $("#luckysheet-delete-text").click(function () {
                if (!!gr(store.luckysheet_select_save, store.currentSheetIndex) && ($("#luckysheet-rightclick-menu").hide(),
                    rt(),
                    store.allowEdit !== !1 && store.luckysheet_select_save.length > 0)) {
                    let e = editor.deepCopyFlowData(store.flowdata)
                        , n = !1;
                    for (let o = 0; o < store.luckysheet_select_save.length; o++) {
                        let s = store.luckysheet_select_save[o].row[0]
                            , u = store.luckysheet_select_save[o].row[1]
                            , d = store.luckysheet_select_save[o].column[0]
                            , f = store.luckysheet_select_save[o].column[1];
                        if (Dt(store.config, s, u, d, f)) {
                            n = !0;
                            break
                        }
                    }
                    if (n) {
                        let o = getLocale().drag;
                        de() ? alert(o.noPartMerge) : tooltip.info(o.noPartMerge, "");
                        return
                    }
                    let t = store.luckysheetfile[sheetPosition(store.currentSheetIndex)], l = t.hyperlink && lsDeepCopyObject(t.hyperlink), a;
                    for (let o = 0; o < store.luckysheet_select_save.length; o++) {
                        let s = store.luckysheet_select_save[o].row[0]
                            , u = store.luckysheet_select_save[o].row[1]
                            , d = store.luckysheet_select_save[o].column[0]
                            , f = store.luckysheet_select_save[o].column[1];
                        for (let m = s; m <= u; m++)
                            for (let g = d; g <= f; g++)
                                Be.isPivotRange(m, g) || (typeOf(e[m][g]) == "object" ? (delete e[m][g].m,
                                    delete e[m][g].v,
                                    e[m][g].f != null && (delete e[m][g].f,
                                        formula.delFunctionGroup(m, g, store.currentSheetIndex),
                                        delete e[m][g].spl),
                                    e[m][g].ct != null && e[m][g].ct.t == "inlineStr" && delete e[m][g].ct) : e[m][g] = null,
                                    (l == null ? void 0 : l[`${m}_${g}`]) && (delete l[`${m}_${g}`],
                                        a = !0))
                    }
                    refreshGrid(e, store.luckysheet_select_save, a && {
                        hyperlink: l
                    }, !1);
                    let _sel0 = store.luckysheet_select_save[0];
                    if (store.luckysheet_select_save.length == 1 && _sel0.row[0] == _sel0.row[1] && _sel0.column[0] == _sel0.column[1]) {
                        formula.execFunctionGroup(_sel0.row[0], _sel0.column[0], null, store.currentSheetIndex);
                    } else {
                        formula.execFunctionExist = [];
                        for (let _di = 0; _di < store.luckysheet_select_save.length; _di++) {
                            let _dr = store.luckysheet_select_save[_di];
                            for (let _r = _dr.row[0]; _r <= _dr.row[1]; _r++)
                                for (let _c = _dr.column[0]; _c <= _dr.column[1]; _c++)
                                    formula.execFunctionExist.push({ r: _r, c: _c, i: store.currentSheetIndex });
                        }
                        formula.execFunctionExist.reverse();
                        formula.execFunctionGroup(null, null, null, null);
                    }
                    formula.execFunctionGlobalData = null;
                    lsState.compiledFormulas && lsState.compiledFormulas.clear();
                    $("#luckysheet-rich-text-editor").html("")
                }
            }),
            $("#luckysheet-column-row-width-selected").click(function (e) {
                if (e.target.nodeName === "INPUT")
                    return;
                $("#luckysheet-rightclick-menu").hide(),
                    rt();
                let n = parseInt($(this).closest(".luckysheet-cols-menuitem").find("input[type='number']").val().trim())
                    , t = getLocale().info;
                if (isNaN(n)) {
                    tooltip.info(t.tipInputNumber, "");
                    return
                }
                let l = lsDeepCopyObject(store.config), a, o = null;
                if (store.luckysheetRightHeadClickIs == "row") {
                    if (!It(store.currentSheetIndex, "formatRows"))
                        return;
                    if (n < 0 || n > 545) {
                        de() ? alert(t.tipRowHeightLimit) : tooltip.info(t.tipRowHeightLimit, "");
                        return
                    }
                    a = "resizeR",
                        l.rowlen == null && (l.rowlen = {});
                    for (let s = 0; s < store.luckysheet_select_save.length; s++) {
                        let u = store.luckysheet_select_save[s].row[0]
                            , d = store.luckysheet_select_save[s].row[1];
                        for (let f = u; f <= d; f++)
                            l.rowlen[f] = n,
                                o = Re.moveChangeSize("row", f, n)
                    }
                } else if (store.luckysheetRightHeadClickIs == "column") {
                    if (!It(store.currentSheetIndex, "formatColumns"))
                        return;
                    if (n < 0 || n > 2038) {
                        de() ? alert(t.tipColumnWidthLimit) : tooltip.info(t.tipColumnWidthLimit, "");
                        return
                    }
                    a = "resizeC",
                        l.columnlen == null && (l.columnlen = {});
                    for (let s = 0; s < store.luckysheet_select_save.length; s++) {
                        let u = store.luckysheet_select_save[s].column[0]
                            , d = store.luckysheet_select_save[s].column[1];
                        for (let f = u; f <= d; f++)
                            l.columnlen[f] = n,
                                o = Re.moveChangeSize("column", f, n)
                    }
                }
                store.clearjfundo && (store.jfundo.length = 0,
                    store.jfredo.push({
                        type: "resize",
                        ctrlType: a,
                        sheetIndex: store.currentSheetIndex,
                        config: lsDeepCopyObject(store.config),
                        curconfig: lsDeepCopyObject(l),
                        images: lsDeepCopyObject(Re.images),
                        curImages: lsDeepCopyObject(o)
                    })),
                    store.config = l,
                    store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                    store.luckysheetfile[sheetPosition(store.currentSheetIndex)].images = o,
                    server.saveParam("all", store.currentSheetIndex, o, {
                        k: "images"
                    }),
                    Re.images = o,
                    Re.allImagesShow(),
                    store.luckysheetRightHeadClickIs == "row" ? (server.saveParam("cg", store.currentSheetIndex, l.rowlen, {
                        k: "rowlen"
                    }),
                        Ct(store.flowdata.length, null)) : store.luckysheetRightHeadClickIs == "column" && (server.saveParam("cg", store.currentSheetIndex, l.columnlen, {
                            k: "columnlen"
                        }),
                            Ct(null, store.flowdata[0].length))
            })
    }
    function Ny() {
        store.luckysheet_cols_change_size = !1,
            $("#luckysheet-change-size-line").hide(),
            $("#luckysheet-cols-change-size").css("opacity", 0),
            $("#luckysheet-sheettable, #luckysheet-cols-h-c, .luckysheet-cols-h-cells, .luckysheet-cols-h-cells canvas").css("cursor", "default");
        let e = nt(event.pageX, event.pageY)
            , n = $("#luckysheet-cols-h-c").scrollLeft()
            , t = e[0] + n
            , l = kt(t)[2]
            , a = editor.deepCopyFlowData(store.flowdata)
            , o = $("#luckysheetTableContent").get(0).getContext("2d")
            , s = lsDeepCopyObject(store.config);
        s.columnlen == null && (s.columnlen = {});
        let u = {}
            , d = $("#luckysheet-cell-main").scrollTop()
            , f = store.luckysheetTableContentHW[1]
            , m = ot(store.visibledatarow, d)
            , g = ot(store.visibledatarow, d + f);
        g += g - m,
            g >= a.length && (g = a.length - 1);
        for (let y = 0; y < store.luckysheet_select_save.length; y++) {
            let v = store.luckysheet_select_save[y].column[0]
                , k = store.luckysheet_select_save[y].column[1];
            if (l < v || l > k) {
                if (l in u)
                    continue;
                let b = store.defaultcollen;
                for (let w = m; w <= g; w++) {
                    let x = a[w][l];
                    if (x == null || isRealNull(x.v) && !xl(x))
                        continue;
                    let C = Rt(l)[1] - Rt(l)[0] - 2
                        , S = Tr(x, o, {
                            r: w,
                            c: l,
                            cellWidth: C
                        })
                        , _ = 0;
                    S != null && (_ = S.textWidthAll),
                        _ + 6 > b && (b = _ + 6)
                }
                b != store.defaultcollen && (s.columnlen[l] = b,
                    s.customWidth && delete s.customWidth[l]),
                    u[l] = 1
            } else
                for (let b = v; b <= k; b++) {
                    if (b in u)
                        continue;
                    let w = store.defaultcollen;
                    for (let x = m; x <= g; x++) {
                        let C = a[x][b];
                        if (C == null || isRealNull(C.v) && !xl(C))
                            continue;
                        let S = Rt(b)[1] - Rt(b)[0] - 2
                            , _ = Tr(C, o, {
                                r: x,
                                c: b,
                                cellWidth: S
                            })
                            , T = 0;
                        _ != null && (T = _.textWidthAll),
                            T + 6 > w && (w = T + 6)
                    }
                    w != store.defaultcollen && (s.columnlen[b] = w,
                        s.customWidth && delete s.customWidth[b]),
                        u[b] = 1
                }
        }
        refreshGridAll(store.flowdata[0].length, store.flowdata.length, store.flowdata, s, store.luckysheet_select_save, "resizeC", "columnlen")
    }
    var Mm = lazyInit(() => {
        on();
        jr();
        Vr();
        nl();
        Jt();
        Pl();
        Xt();
        ht();
        Et();
        Xl();
        Mt();
        Ma();
        Ht();
        sa();
        Gt();
        Yt();
        el();
        Kt();
        vt();
        dr();
        Pr();
        pn();
        _l();
        Ze();
        Sl()
    }
    );

export { Dm, Mm };
