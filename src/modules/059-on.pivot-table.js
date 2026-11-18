import { lazyInit, Ml } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Mt, de, isRealNull } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { $u, Fr, Iu, Nu, Wi, Yi, ft, jt } from "./012-jt.js";
import { Et, sheetPosition, rangeToAddress } from "./013-Et.store-getters.js";
import { Kt, lsDeepCopyArray, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { Oe, Yt, il, getRangeData } from "./030-Yt.js";
import { Pr, ot } from "./031-Pr.js";
import { Nn, Pt, er, sl, zr } from "./036-zr.js";
import { na } from "./037-na.js";
import { Al, generateCellValue, mt } from "./038-Al.js";
import { $t, rr } from "./054-rr.js";
import { It, _l } from "./055-_l.js";
import { bo, ia } from "./056-ia.js";
import { ff, mf } from "./057-mf.js";
import { Ri, pf } from "./058-pf.js";
import { Gt, refreshGrid, refreshGridAll, recalcChangedRanges } from "./063-Gt.refresh-undo.js";
import { pivotCompute, pivotColumnTypes, pivotCellText, pivotCellNumber } from "../engine/pivot-engine.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { Hr, tl } from "./069-Hr.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { Xt, showSelectionHighlight } from "./093-Xt.js";
import { Il, typeOf, cc, columnLettersToIndex, dl, ht, sn, xe } from "./099-ht.js";

    // (custom) names and item labels come from sheet data; escape them before building the panel's HTML
    // (a quote in a header broke the panel, and markup in a header was injected into the page)
    const lsPivotEsc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    var Ai, gf, Be, on = lazyInit(() => {
        Et();
        ht();
        Yt();
        zr();
        Al();
        Mt();
        ia();
        Gt();
        el();
        Kt();
        Hr();
        mf();
        pf();
        Xt();
        Pr();
        jt();
        gl();
        rr();
        Jt();
        _l();
        Ze();
        vt();
        Ai = Ml(na());
        jt();
        gf = {
            pivotDatas: null,
            pivotSheetIndex: 0,
            pivotDataSheetIndex: 0,
            celldata: null,
            origindata: null,
            getCellData: function (e, n, t) {
                // (custom) loads the pivot sheet's settings and its source records. Copes with
                // settings that are missing or saved as text, a deleted source sheet and a
                // source of a single row (the old code read row 1 and crashed).
                let l = this, a;
                e != null ? a = e : a = store.currentSheetIndex;
                let o = sheetPosition(a), file = store.luckysheetfile[o], pt = l.parseConfig(file.pivotTable);
                file.pivotTable = pt;
                pt != null ? (l.column = pt.column,
                    l.row = pt.row,
                    l.values = pt.values,
                    l.filter = pt.filter,
                    l.showType = pt.showType,
                    l.filterparm = pt.filterparm,
                    pt.drawPivotTable != null ? l.drawPivotTable = pt.drawPivotTable : l.drawPivotTable = !0,
                    pt.pivotTableBoundary != null ? l.pivotTableBoundary = pt.pivotTableBoundary : l.pivotTableBoundary = [12, 6],
                    t != null ? l.pivot_select_save = t : l.pivot_select_save = pt.pivot_select_save,
                    n != null ? l.pivotDataSheetIndex = n : l.pivotDataSheetIndex = pt.pivotDataSheetIndex,
                    l.pivotDatas = pt.pivotDatas || null) : (l.column = null,
                        l.row = null,
                        l.values = null,
                        l.filter = null,
                        l.showType = null,
                        l.filterparm = null,
                        l.drawPivotTable = !0,
                        l.pivotTableBoundary = [12, 6],
                        t != null ? l.pivot_select_save = t : l.pivot_select_save = store.luckysheet_select_save,
                        n != null ? l.pivotDataSheetIndex = n : l.pivotDataSheetIndex = a,
                        l.pivotDatas = null);
                l.pivotSheetIndex = a;
                l._layout = null;
                let s = l.pivotDataSheetIndex == null ? null : sheetPosition(l.pivotDataSheetIndex)
                    , u = s == null ? null : store.luckysheetfile[s];
                l.origindata = l.readSource(u, l.pivot_select_save, l.pivotDataSheetIndex);
                l.applyFilters();
                l.pivot_data_type = pivotColumnTypes(l.origindata)
            },
            // (custom) settings saved as text (older files) become an object; unreadable ones are dropped
            parseConfig: function (pt) {
                if (pt == null || typeOf(pt) == "object")
                    return pt == null ? null : pt;
                if (typeof pt != "string" || pt.trim() == "")
                    return null;
                try {
                    return JSON.parse(pt)
                } catch (err) {}
                try {
                    let r = new Function("return " + pt)();
                    return typeOf(r) == "object" ? r : null
                } catch (err) {
                    return null
                }
            },
            // (custom) the source range's cells (row 0 = header), or [[]] when there is no source
            readSource: function (file, range, sheetIndex) {
                if (file == null || range == null || range.row == null || range.column == null)
                    return [[]];
                file.data == null && (file.data = sheetManage.buildGridData(file));
                let d = getRangeData(file.data, range, sheetIndex);
                return d == null || d.length == 0 ? [[]] : d
            },
            // (custom) source rows hidden by any field's filter
            hiddenRows: function (filterparm) {
                let h = {};
                if (filterparm != null)
                    for (let m in filterparm) {
                        let rh = filterparm[m] && filterparm[m].rowhidden;
                        if (rh == null || rh === "")
                            continue;
                        if (typeof rh == "string")
                            try {
                                rh = JSON.parse(rh)
                            } catch (err) {
                                continue
                            }
                        for (let k in rh)
                            h[k] = 0
                    }
                return h
            },
            // (custom) one place that turns the field filters into rowhidden + celldata (the visible rows)
            applyFilters: function () {
                let l = this, h = l.hiddenRows(l.filterparm), src = l.origindata || [[]], f = [];
                l.rowhidden = h;
                for (let m = 0; m < src.length; m++)
                    (m == 0 || h[m] == null) && f.push(src[m]);
                l.celldata = f
            },
            pivot_data_type: {},
            pivot_select_save: null,
            column: null,
            row: null,
            values: null,
            filter: null,
            showType: null,
            rowhidden: null,
            selected: null,
            caljs: null,
            initial: !0,
            filterparm: null,
            luckysheet_pivotTable_select_state: !1,
            jgridCurrentPivotInput: null,
            movestate: !1,
            moveitemposition: [],
            movesave: {},
            showvaluecolrow: function () {
                let e = this;
                $("#luckysheet-modal-dialog-config-value .luckysheet-modal-dialog-slider-config-item").length >= 2 ? ($("#luckysheetpivottablevaluecolrowshow").show(),
                    e.showType == "column" ? ($("#luckysheetpivottablevaluecolrow").prop("checked", !0),
                        $("#luckysheetpivottablevaluecolrowshow label[for='luckysheetpivottablevaluecolrow']").addClass("ui-state-active"),
                        $("#luckysheetpivottablevaluecolrow1").prop("checked", !1),
                        $("#luckysheetpivottablevaluecolrowshow label[for='luckysheetpivottablevaluecolrow1']").removeClass("ui-state-active")) : ($("#luckysheetpivottablevaluecolrow1").prop("checked", !0),
                            $("#luckysheetpivottablevaluecolrowshow label[for='luckysheetpivottablevaluecolrow1']").addClass("ui-state-active"),
                            $("#luckysheetpivottablevaluecolrow").prop("checked", !1),
                            $("#luckysheetpivottablevaluecolrowshow label[for='luckysheetpivottablevaluecolrow']").removeClass("ui-state-active"))) : $("#luckysheetpivottablevaluecolrowshow").hide()
            },
            resetOrderby: function (e) {
                let n = $("#luckysheet-modal-dialog-config-value .luckysheet-modal-dialog-slider-config-item").index(e);
                $("#luckysheet-modal-dialog-config-row, #luckysheet-modal-dialog-config-column").find(".luckysheet-modal-dialog-slider-config-item").each(function () {
                    $(this).data("orderby") == n && $(this).data("orderby", "self")
                })
            },
            luckysheetsliderlistclearfilter: function (e) {
                // (custom) clears this field's filter only; the other fields' filters stay applied
                // (the old code showed every source row again)
                let n = this
                    , t = e.parent()
                    , l = t.data("index");
                t.data("rowhidden", "").find(".luckysheet-slider-list-item-filtered").hide(),
                    t.removeData("byconditionvalue byconditiontype byconditiontext byconditionvalue1 byconditionvalue2").removeAttr("data-byconditionvalue data-byconditiontype data-byconditiontext data-byconditionvalue1 data-byconditionvalue2"),
                    n.setDatatojsfile("selected", {}, l),
                    n.setDatatojsfile("rowhidden", null, l),
                    n.setDatatojsfile("caljs", null, l),
                    n.applyFilters(),
                    n.refreshPivotTable(),
                    $("#luckysheet-pivotTableFilter-menu, #luckysheet-pivotTableFilter-submenu").hide()
            },
            luckysheetsliderlistitemfilter: function (e) {
                let n = this
                    , l = getLocale().filter
                    , a = e.parent()
                    , o = a.offset()
                    , s = $("#luckysheet-pivotTableFilter-menu")
                    , u = $(window).height()
                    , d = $(window).width()
                    , f = a.data("index")
                    , m = a.data("rowhidden");
                m == null || m == "" ? m = {} : typeOf(m) == "string" && (m = JSON.parse(m)),
                    $("body .luckysheet-cols-menu").hide(),
                    $("#luckysheet-pivotTableFilter-menu, #luckysheet-pivotTableFilter-submenu").hide(),
                    $("#luckysheet-pivotTableFilter-byvalue-input").val(""),
                    $("#luckysheet-pivotTableFilter-bycondition").next().hide(),
                    $("#luckysheet-pivotTableFilter-byvalue").next().show(),
                    s.data("index", f),
                    $("#luckysheet-pivotTableFilter-menu .luckysheet-pivotTableFilter-selected-input").hide().find("input").val(),
                    $("#luckysheet-pivotTableFilter-selected span").data("type", "0").data("type", null).text(l.filiterInputNone);
                let g = a.data("byconditiontype");
                if ($("#luckysheet-pivotTableFilter-selected span").data("value", a.data("byconditionvalue")).data("type", g).text(a.data("byconditiontext")),
                    g == "2") {
                    let b = $("#luckysheet-pivotTableFilter-menu .luckysheet-pivotTableFilter-selected-input2").show().find("input");
                    b.eq(0).val(a.data("byconditionvalue1")),
                        b.eq(1).val(a.data("byconditionvalue2"))
                } else
                    g == "1" && $("#luckysheet-pivotTableFilter-menu .luckysheet-pivotTableFilter-selected-input").eq(0).show().find("input").val(a.data("byconditionvalue1"));
                let y = Fr("#luckysheet-pivotTableFilter-byvalue-select", {
                    text: l.filiterMoreDataTip
                });
                $("#luckysheet-pivotTableFilter-byvalue-select").empty().append(y.el);
                let v = {};
                $("#luckysheet-modal-dialog-pivotTable-list .luckysheet-modal-dialog-slider-list-item").not(a.get(0)).each(function () {
                    let b = $(this)
                        , w = b.data("rowhidden");
                    if (w == null || w == "")
                        return !0;
                    typeOf(w) == "string" && (w = JSON.parse(w));
                    for (let x in w)
                        v[x] = 0
                });
                let k = n.origindata;
                setTimeout(function () {
                    let b = {}
                        , w = {}
                        , x = {}
                        , C = {};
                    for (let T = 1; T < k.length; T++) {
                        if (T in v || k[T] == null)
                            continue;
                        let A = k[T][f];
                        if (A != null && A.ct != null && A.ct.t == "d") {
                            let R = mt("YYYY-MM-DD", A.v)
                                , I = R.split("-")[0]
                                , F = R.split("-")[1]
                                , N = R.split("-")[2];
                            I in b || (b[I] = {}),
                                F in b[I] || (b[I][F] = {}),
                                N in b[I][F] || (b[I][F][N] = 0),
                                b[I][F][N]++,
                                T in m && (w[I] = 0,
                                    w[F] = 0,
                                    w[N] = 0)
                        } else {
                            let R, I;
                            A == null || isRealNull(A.v) ? (R = null,
                                I = null) : (R = A.v,
                                    I = pivotCellText(A)),
                                R in x || (x[R] = {}),
                                I in x[R] || (x[R][I] = 0),
                                x[R][I]++,
                                T in m && (C[R + "#$$$#" + I] = 0)
                        }
                    }
                    let S = [];
                    if (JSON.stringify(b).length > 2)
                        for (let T in b) {
                            let A = 0
                                , R = "";
                            for (let F in b[T]) {
                                let N = 0
                                    , D = "";
                                for (let P in b[T][F]) {
                                    let z = b[T][F][P];
                                    N += z;
                                    let O;
                                    Number(F) < 10 ? O = "0" + Number(F) : O = F;
                                    let V;
                                    Number(P) < 10 ? V = "0" + Number(P) : V = P,
                                        T in w && F in w && P in w ? D += '<div class="day luckysheet-mousedown-cancel cf" data-check="false" title="' + T + "-" + O + "-" + V + '"><input class="luckysheet-mousedown-cancel" type="checkbox"/><label class="luckysheet-mousedown-cancel">' + P + '</label><span class="count luckysheet-mousedown-cancel">( ' + z + " )</span></div>" : D += '<div class="day luckysheet-mousedown-cancel cf" data-check="true" title="' + T + "-" + O + "-" + V + '"><input class="luckysheet-mousedown-cancel" type="checkbox" checked="checked"/><label class="luckysheet-mousedown-cancel">' + P + '</label><span class="count luckysheet-mousedown-cancel">( ' + z + " )</span></div>"
                                }
                                A += N;
                                let E;
                                Number(F) < 10 ? E = "0" + Number(F) : E = F,
                                    T in w && F in w ? R += '<div class="monthBox luckysheet-mousedown-cancel"><div class="month luckysheet-mousedown-cancel cf" data-check="false" title="' + T + "-" + E + '"><i class="fa fa-caret-right luckysheet-mousedown-cancel" aria-hidden="true"></i><input class="luckysheet-mousedown-cancel" type="checkbox"/><label class="luckysheet-mousedown-cancel">' + F + "" + l.filiterMonthText + '</label><span class="count luckysheet-mousedown-cancel">( ' + N + ' )</span></div><div class="dayList luckysheet-mousedown-cancel">' + D + "</div></div>" : R += '<div class="monthBox luckysheet-mousedown-cancel"><div class="month luckysheet-mousedown-cancel cf" data-check="true" title="' + T + "-" + E + '"><i class="fa fa-caret-right luckysheet-mousedown-cancel" aria-hidden="true"></i><input class="luckysheet-mousedown-cancel" type="checkbox" checked="checked"/><label class="luckysheet-mousedown-cancel">' + F + "" + l.filiterMonthText + '</label><span class="count luckysheet-mousedown-cancel">( ' + N + ' )</span></div><div class="dayList luckysheet-mousedown-cancel">' + D + "</div></div>"
                            }
                            let I;
                            T in w ? I = '<div class="yearBox luckysheet-mousedown-cancel"><div class="year luckysheet-mousedown-cancel cf" data-check="false" title="' + T + '"><i class="fa fa-caret-right luckysheet-mousedown-cancel" aria-hidden="true"></i><input class="luckysheet-mousedown-cancel" type="checkbox"/><label class="luckysheet-mousedown-cancel">' + T + "" + l.filiterYearText + '</label><span class="count luckysheet-mousedown-cancel">( ' + A + ' )</span></div><div class="monthList luckysheet-mousedown-cancel">' + R + "</div></div>" : I = '<div class="yearBox luckysheet-mousedown-cancel"><div class="year luckysheet-mousedown-cancel cf" data-check="true" title="' + T + '"><i class="fa fa-caret-right luckysheet-mousedown-cancel" aria-hidden="true"></i><input class="luckysheet-mousedown-cancel" type="checkbox" checked="checked"/><label class="luckysheet-mousedown-cancel">' + T + "" + l.filiterYearText + '</label><span class="count luckysheet-mousedown-cancel">( ' + A + ' )</span></div><div class="monthList luckysheet-mousedown-cancel">' + R + "</div></div>",
                                S.unshift(I)
                        }
                    if (JSON.stringify(x).length > 2) {
                        let T = Object.keys(x);
                        T = bo(T, !0);
                        for (let A = 0; A < T.length; A++) {
                            let R = T[A];
                            for (let I in x[R]) {
                                let F;
                                R + "#$$$#" + I == "null#$$$#null" ? F = l.valueBlank : F = I;
                                let N;
                                R + "#$$$#" + I in C ? N = '<div class="textBox luckysheet-mousedown-cancel cf" data-check="false" data-filter="' + lsPivotEsc(R + "#$$$#" + I) + '" title="' + lsPivotEsc(I) + '"><input class="luckysheet-mousedown-cancel" type="checkbox"/><label class="luckysheet-mousedown-cancel">' + lsPivotEsc(F) + '</label><span class="luckysheet-mousedown-cancel count">( ' + x[R][I] + " )</span></div>" : N = '<div class="textBox luckysheet-mousedown-cancel cf" data-check="true" data-filter="' + lsPivotEsc(R + "#$$$#" + I) + '" title="' + lsPivotEsc(I) + '"><input class="luckysheet-mousedown-cancel" type="checkbox" checked="checked"/><label class="luckysheet-mousedown-cancel">' + lsPivotEsc(F) + '</label><span class="luckysheet-mousedown-cancel count">( ' + x[R][I] + " )</span></div>",
                                    S.push(N)
                            }
                        }
                    }
                    let _ = u - o.top - 350;
                    _ < 0 && (_ = 100),
                        $("#luckysheet-pivotTableFilter-byvalue-select").append("<div class='ListBox luckysheet-mousedown-cancel' style='max-height:" + _ + "px;overflow-y:auto;overflow-x:hidden;'>" + S.join("") + "</div>"),
                        y.close()
                }, 1),
                    sn(s, o.left - 250, o.top)
            },
            getSumTypeName: function (e) {
                let n = ""
                    , l = getLocale().pivotTable;
                return e == "SUM" ? n = l.valueStatisticsSUM : e == "COUNT" ? n = l.valueStatisticsCOUNT : e == "COUNTA" ? n = l.valueStatisticsCOUNTA : e == "COUNTUNIQUE" ? n = l.valueStatisticsCOUNTUNIQUE : e == "AVERAGE" ? n = l.valueStatisticsAVERAGE : e == "MAX" ? n = l.valueStatisticsMAX : e == "MIN" ? n = l.valueStatisticsMIN : e == "MEDIAN" ? n = l.valueStatisticsMEDIAN : e == "PRODUCT" ? n = l.valueStatisticsPRODUCT : e == "STDEV" ? n = l.valueStatisticsSTDEV : e == "STDEVP" ? n = l.valueStatisticsSTDEVP : e == "VAR" || e == "let" ? n = l.valueStatisticslet : e == "VARP" && (n = l.valueStatisticsVARP),
                    n
            },
            setDatatojsfile: function (e, n, t) {
                let l = this
                    , a = sheetPosition(l.pivotSheetIndex);
                store.luckysheetfile[a].pivotTable == null && (store.luckysheetfile[a].pivotTable = {}),
                    t == null ? (store.luckysheetfile[a].pivotTable[e] = n,
                        l[e] = n) : (store.luckysheetfile[a].pivotTable.filterparm == null && (store.luckysheetfile[a].pivotTable.filterparm = {}),
                            store.luckysheetfile[a].pivotTable.filterparm[t.toString()] == null && (store.luckysheetfile[a].pivotTable.filterparm[t.toString()] = {}),
                            store.luckysheetfile[a].pivotTable.filterparm[t.toString()][e] = n,
                            l.filterparm == null && (l.filterparm = {}),
                            l.filterparm[t.toString()] == null && (l.filterparm[t.toString()] = {}),
                            l.filterparm[t.toString()][e] = n)
            },
            createPivotTable: function (e) {
                if (de() || store.allowEdit === !1)
                    return;
                let n = this
                    , t = store.currentSheetIndex
                    , a = getLocale().pivotTable;
                if (de()) {
                    alert(a.errorNotAllowEdit);
                    return
                }
                if (store.luckysheet_select_save.length > 1) {
                    tooltip.info("", a.errorNotAllowMulti);
                    return
                }
                if (store.luckysheet_select_save.length == 0 || store.luckysheet_select_save[0].row[0] == store.luckysheet_select_save[0].row[1] || store.luckysheet_select_save[0].column[0] == store.luckysheet_select_save[0].column[1]) {
                    tooltip.info("", a.errorSelectRange);
                    return
                }
                let o = lsDeepCopyObject(store.luckysheet_select_save[0]);
                sheetManage.addNewSheet(e, !0),
                    n.getCellData(store.currentSheetIndex, t, o),
                    n.setDatatojsfile("pivot_select_save", o),
                    n.setDatatojsfile("pivotDataSheetIndex", t),
                    n.initialPivotManage()
            },
            changePivotTable: function (e) {
                let n = this
                    , l = getLocale().pivotTable
                    , pt = n.parseConfig(store.luckysheetfile[sheetPosition(e)].pivotTable)
                    , a = pt == null ? null : pt.pivotDataSheetIndex;
                if (a == null || sheetPosition(a) == null) {
                    tooltip.info(l.errorIsDamage, "");
                    return
                }
                n.getCellData(e),
                    n.initialPivotManage(!0),
                    n.refreshPivotTable()
            },
            refreshPivotTable: function (e = !0) {
                // (custom) rewritten: one-pass engine (src/engine/pivot-engine.js), typed and
                // formatted result cells, an undo step only when the settings changed (it used to
                // record one on every visit to the sheet, holding this live object instead of a
                // copy of the old settings), no copy of the whole sheet, and it never writes into
                // a sheet other than the pivot's own.
                let n = this
                    , sheet = n.pivotSheetIndex
                    , pos = sheetPosition(sheet);
                if (pos == null)
                    return;
                let before = n._snap != null && n._snap.sheet == sheet ? n._snap.json : n.configJson(sheet);
                n.storePivotTableParam();
                let after = n.configJson(sheet);
                n._snap = {
                    sheet: sheet,
                    json: after
                };
                let o = n.buildPivotGrid();
                store.clearjfundo && before !== after && (store.jfundo.length = 0,
                    store.jfredo.push({
                        type: "pivotTable_change",
                        sheetIndex: sheet,
                        pivotTable: JSON.parse(before),
                        pivotTablecur: JSON.parse(after)
                    }));
                if (store.currentSheetIndex != sheet) {
                    store.luckysheetfile[pos].data = o;
                    return
                }
                tl();
                let prev = store.clearjfundo;
                store.clearjfundo = !1;
                try {
                    refreshGridAll(o[0].length, o.length, o, null, store.luckysheet_select_save, "datachangeAll", void 0, void 0, e),
                        n.sheetIsReferenced(sheet) && recalcChangedRanges([{
                            row: [0, o.length - 1],
                            column: [0, o[0].length - 1]
                        }], sheet, o)
                } finally {
                    store.clearjfundo = prev
                }
                showSelectionHighlight()
            },
            // (custom) the saved settings without the computed result, as text (undo and change detection)
            configJson: function (sheet) {
                let pos = sheetPosition(sheet), pt = pos == null ? null : this.parseConfig(store.luckysheetfile[pos].pivotTable);
                if (pt == null)
                    return "null";
                let o = {};
                for (let k in pt)
                    k !== "pivotDatas" && k !== "drawPivotTable" && k !== "pivotTableBoundary" && (o[k] = pt[k]);
                return JSON.stringify(o)
            },
            // (custom) whether a formula on another sheet names this sheet (its new values must recalculate them)
            sheetIsReferenced: function (sheet) {
                let pos = sheetPosition(sheet);
                if (pos == null)
                    return !1;
                let name = String(store.luckysheetfile[pos].name);
                for (let i = 0; i < store.luckysheetfile.length; i++) {
                    let f = store.luckysheetfile[i];
                    if (i == pos || !f.calcChain || !f.data)
                        continue;
                    for (let j = 0; j < f.calcChain.length; j++) {
                        let c = f.calcChain[j], row = c && f.data[c.r], cell = row && row[c.c];
                        if (cell && typeof cell.f == "string" && cell.f.indexOf(name) > -1)
                            return !0
                    }
                }
                return !1
            },
            // (custom) runs the engine for settings pt (row/column/values/showType)
            compute: function (origin, pt, hidden) {
                let loc = getLocale();
                return pivotCompute(origin, {
                    row: pt.row || [],
                    column: pt.column || [],
                    values: pt.values || [],
                    showType: pt.showType,
                    hidden: hidden
                }, {
                    sum: loc.pivotTable.valueSum,
                    blank: loc.filter.valueBlank
                })
            },
            // (custom) the pivot sheet's new grid for the current settings; keeps the layout for drill-down
            buildPivotGrid: function () {
                let n = this, layout;
                try {
                    layout = n.compute(n.origindata, n, n.rowhidden)
                } catch (err) {
                    console.error("pivot table: calculation failed", err),
                        layout = n.compute([[]], {}, null)
                }
                n._layout = layout;
                let g = n.layoutToGrid(layout, n.origindata, n.values || []);
                return n.pivotDatas = g.datas,
                    n.setDatatojsfile("pivotDatas", g.datas),
                    layout.rows == 0 ? (n.setDatatojsfile("drawPivotTable", !0),
                        n.setDatatojsfile("pivotTableBoundary", [12, 6])) : (n.setDatatojsfile("drawPivotTable", !1),
                            n.setDatatojsfile("pivotTableBoundary", [layout.rows, layout.cols])),
                    g.grid
            },
            // (custom) engine layout -> sheet grid of cell objects (+ the plain values, pivotDatas)
            layoutToGrid: function (layout, origin, values) {
                let rows = layout.rows, cols = layout.cols
                    , gr = Math.max(store.defaultrowNum || 84, rows + 20)
                    , gc = Math.max(store.defaultcolumnNum || 60, cols + 10)
                    , grid = new Array(gr)
                    , datas = new Array(rows)
                    , fmt = this.valueFormats(origin, values);
                for (let r = 0; r < gr; r++)
                    grid[r] = new Array(gc).fill(null);
                for (let r = 0; r < rows; r++) {
                    let src = layout.cells[r], d = new Array(cols);
                    for (let c = 0; c < cols; c++) {
                        let x = src[c];
                        grid[r][c] = this.toCell(x, fmt),
                            d[c] = x == null ? "" : x.raw != null ? x.raw : x.v
                    }
                    datas[r] = d
                }
                return {
                    grid: grid,
                    datas: datas
                }
            },
            toCell: function (x, fmt) {
                if (x == null)
                    return null;
                let c;
                if (x.value != null)
                    if (typeof x.v == "number") {
                        let fa = fmt[x.value] || "General";
                        c = {
                            v: x.v,
                            m: this.formatNumber(x.v, fa),
                            ct: {
                                fa: fa,
                                t: "n"
                            }
                        }
                    } else
                        c = {
                            v: x.v,
                            m: String(x.v),
                            ct: {
                                fa: "General",
                                t: "e"
                            }
                        };
                else
                    x.raw != null ? c = {
                        v: x.raw,
                        m: String(x.v),
                        ct: x.ct && x.ct.fa ? {
                            fa: x.ct.fa,
                            t: x.ct.t || "n"
                        } : {
                            fa: "General",
                            t: "n"
                        }
                    } : c = {
                        v: String(x.v),
                        m: String(x.v),
                        ct: {
                            fa: "General",
                            t: "g"
                        }
                    };
                return x.bold && (c.bl = 1),
                    c
            },
            formatNumber: function (v, fa) {
                try {
                    if (fa != null && fa != "General")
                        return String(mt(fa, v));
                    let g = generateCellValue(v);
                    return g && g[0] != null ? g[0].toString() : String(v)
                } catch (err) {
                    return String(v)
                }
            },
            // (custom) number format of each value field: the source column's, for summaries in the same unit
            valueFormats: function (origin, values) {
                let out = [], same = {
                    SUM: 1,
                    AVERAGE: 1,
                    MIN: 1,
                    MAX: 1,
                    MEDIAN: 1,
                    STDEV: 1,
                    STDEVP: 1
                };
                for (let k = 0; k < values.length; k++) {
                    let fa = "General", st = values[k].sumtype || "SUM", ci = +values[k].index;
                    if (same[st] && origin)
                        for (let r = 1, seen = 0; r < origin.length && seen < 200; r++) {
                            let cell = origin[r] && origin[r][ci];
                            if (cell == null || typeof cell != "object" || pivotCellNumber(cell) == null)
                                continue;
                            if (seen++,
                                cell.ct && cell.ct.t == "n" && cell.ct.fa && cell.ct.fa != "General") {
                                fa = cell.ct.fa;
                                break
                            }
                        }
                    out.push(fa)
                }
                return out
            },
            // (custom) recomputes a pivot sheet that is not on screen; never throws (a broken
            // pivot used to break every switch to another sheet)
            refreshFile: function (file) {
                try {
                    let pt = this.parseConfig(file.pivotTable);
                    if (pt == null || pt.pivotDataSheetIndex == null)
                        return;
                    file.pivotTable = pt;
                    let s = sheetPosition(pt.pivotDataSheetIndex);
                    if (s == null)
                        return;
                    let origin = this.readSource(store.luckysheetfile[s], pt.pivot_select_save, pt.pivotDataSheetIndex)
                        , layout = this.compute(origin, pt, this.hiddenRows(pt.filterparm))
                        , g = this.layoutToGrid(layout, origin, pt.values || []);
                    pt.pivotDatas = g.datas,
                        pt.drawPivotTable = layout.rows == 0,
                        pt.pivotTableBoundary = layout.rows == 0 ? [12, 6] : [layout.rows, layout.cols],
                        file.data = g.grid
                } catch (err) {
                    console.error("pivot table: refresh of sheet " + file.name + " failed", err)
                }
            },
            drawPivotTable: !0,
            pivotTableBoundary: [12, 6],
            pivotclick: function (e, n, t) {
                t == null && (t = store.currentSheetIndex);
                let l = store.luckysheetfile[sheetPosition(t)];
                if (!l.isPivotTable)
                    return;
                let a = l.pivotTable.pivotDataSheetIndex;
                if (sheetPosition(a) == null)
                    return;
                let s = $("#luckysheet-modal-dialog-slider-pivot")
                    , u = this.isPivotRange(e, n);
                if (u && s.is(":hidden")) {
                    if (!It(t, "usePivotTablereports", !1))
                        return;
                    s.show(),
                        $t(),
                        $("#luckysheet-sta-content").css("padding-right", 260)
                } else
                    !u && s.is(":visible") && (s.hide(),
                        $t(),
                        $("#luckysheet-sta-content").css("padding-right", 10))
            },
            isPivotRange: function (e, n) {
                let t = this, b = t.pivotTableBoundary;
                return !!store.luckysheetcurrentisPivotTable && t.pivotSheetIndex == store.currentSheetIndex && b != null && e < b[0] && n < b[1]
            },
            storePivotTableParam: function () {
                let e = this
                    , n = []
                    , t = []
                    , l = []
                    , a = [];
                $("#luckysheet-modal-dialog-config-filter .luckysheet-modal-dialog-slider-config-item").each(function () {
                    let u = {};
                    u.index = $(this).data("index"),
                        u.name = $(this).data("name"),
                        u.fullname = $(this).find(".luckysheet-modal-dialog-slider-config-item-txt").text(),
                        l.push(u)
                }),
                    $("#luckysheet-modal-dialog-config-row .luckysheet-modal-dialog-slider-config-item").each(function () {
                        let u = {};
                        u.index = $(this).data("index"),
                            u.name = $(this).data("name"),
                            u.fullname = $(this).find(".luckysheet-modal-dialog-slider-config-item-txt").text(),
                            u.order = $(this).data("order"),
                            u.orderby = $(this).data("orderby"),
                            u.stastic = $(this).data("stastic"),
                            t.push(u)
                    }),
                    $("#luckysheet-modal-dialog-config-column .luckysheet-modal-dialog-slider-config-item").each(function () {
                        let u = {};
                        u.index = $(this).data("index"),
                            u.name = $(this).data("name"),
                            u.fullname = $(this).find(".luckysheet-modal-dialog-slider-config-item-txt").text(),
                            u.order = $(this).data("order"),
                            u.orderby = $(this).data("orderby"),
                            u.stastic = $(this).data("stastic"),
                            n.push(u)
                    }),
                    $("#luckysheet-modal-dialog-config-value .luckysheet-modal-dialog-slider-config-item").each(function () {
                        let u = {};
                        u.index = $(this).data("index"),
                            u.name = $(this).data("name"),
                            u.fullname = $(this).find(".luckysheet-modal-dialog-slider-config-item-txt").text(),
                            u.sumtype = $(this).data("sumtype"),
                            u.nameindex = $(this).data("nameindex"),
                            a.push(u)
                    }),
                    e.setDatatojsfile("column", n),
                    e.setDatatojsfile("row", t),
                    e.setDatatojsfile("filter", l),
                    e.setDatatojsfile("values", a);
                let o = $("#luckysheetpivottablevaluecolrow:checked, #luckysheetpivottablevaluecolrow1:checked").val();
                e.setDatatojsfile("showType", o == "0" ? "row" : "column");
                let s = e.getPivotTableData();
                delete s.pivotDatas,
                    server.saveParam("all", e.pivotSheetIndex, s, {
                        k: "pivotTable"
                    })
            },
            getPivotTableData: function (e) {
                e == null && (e = this.pivotSheetIndex);
                let n = sheetPosition(e)
                    , t = store.luckysheetfile[n].pivotTable;
                return typeOf(t) == "object" ? t = lsDeepCopyObject(store.luckysheetfile[n].pivotTable) : t = new Function("return " + t)(),
                    t
            },
            addValuesToTitle: function (e, n) {
                let t = e.length * n.length
                    , l = e[0].length + 1
                    , a = [];
                if (e.length == 0 && n.length > 0) {
                    for (let o = 0; o < n.length; o++)
                        a.push(n[o].fullname);
                    return a
                }
                if (n.length == 0 && e.length > 0)
                    return e;
                for (let o = 0; o < t; o++) {
                    a[o] = new Array(l);
                    for (let s = 0; s < l - 1; s++)
                        a[o][s] = e[Math.floor(o / n.length)][s];
                    a[o][l - 1] = n[o % n.length].fullname
                }
                return a
            },
            initialPivotManage: function (e) {
                let n = this
                    , t = getLocale()
                    , l = t.pivotTable
                    , a = t.button
                    , o = t.filter;
                if (n.initial) {
                    n.initial = !1,
                        $("body").append(Nu()),
                        $("#luckysheet-modal-dialog-slider-close").click(function () {
                            $("#luckysheet-modal-dialog-slider-pivot").hide(),
                                $t()
                        }),
                        $("body").append(xe(ft, {
                            id: "luckysheet-data-pivotTable-selection",
                            addclass: "luckysheet-data-pivotTable-selection",
                            title: l.titleSelectionDataRange,
                            content: '<input id="luckysheet-pivotTable-range-selection-input" class="luckysheet-datavisual-range-container" style="font-size: 14px;padding:5px;max-width:none;" spellcheck="false" aria-label="' + l.titleDataRange + '" placeholder="' + l.titleDataRange + '">',
                            botton: '<button id="luckysheet-pivotTable-selection-confirm" class="btn btn-primary">' + a.confirm + '</button><button class="btn btn-default luckysheet-model-close-btn">' + a.cancel + "</button>"
                        })),
                        $("body").append(xe(Wi(), {
                            menuid: "pivotTableFilter"
                        })),
                        $("body").append(xe(Yi(), {
                            menuid: "pivotTableFilter"
                        })),
                        $("body").append($u()),
                        $("body").append(Iu()),
                        $("#luckysheet-pivotTableFilter-orderby-asc").remove(),
                        $("#luckysheet-pivotTableFilter-orderby-desc").next().remove(),
                        $("#luckysheet-pivotTableFilter-orderby-desc").remove(),
                        $("#luckysheet-pivotTableFilter-orderby-color").next().remove(),
                        $("#luckysheet-pivotTableFilter-orderby-color").remove(),
                        $("#luckysheetpivottablevaluecolrow, #luckysheetpivottablevaluecolrow1").checkboxradio({
                            icon: !1
                        }).change(function () {
                            n.refreshPivotTable()
                        });
                    let m = null;
                    $("#luckysheet-pivotTableFilter-menu").mouseover(function () {
                        clearTimeout(m),
                            m = setTimeout(function () {
                                $("#luckysheet-pivotTableFilter-submenu").hide()
                            }, 500)
                    }),
                        $(document).off("click.ptFilterCheckbox1").on("click.ptFilterCheckbox1", "#luckysheet-pivotTableFilter-byvalue-select .textBox", function () {
                            $(this).attr("data-check") == "true" ? ($(this).attr("data-check", "false"),
                                $(this).find("input[type='checkbox']").removeAttr("checked")) : ($(this).attr("data-check", "true"),
                                    $(this).find("input[type='checkbox']").prop("checked", !0))
                        }),
                        $(document).off("click.ptFilterCheckbox2").on("click.ptFilterCheckbox2", "#luckysheet-pivotTableFilter-byvalue-select .year", function () {
                            $(this).attr("data-check") == "true" ? ($(this).attr("data-check", "false"),
                                $(this).parents(".yearBox").find(".month").attr("data-check", "false"),
                                $(this).parents(".yearBox").find(".day").attr("data-check", "false"),
                                $(this).parents(".yearBox").find("input[type='checkbox']").removeAttr("checked")) : ($(this).attr("data-check", "true"),
                                    $(this).parents(".yearBox").find(".month").attr("data-check", "true"),
                                    $(this).parents(".yearBox").find(".day").attr("data-check", "true"),
                                    $(this).parents(".yearBox").find("input[type='checkbox']").prop("checked", !0))
                        }),
                        $(document).off("click.ptFilterCheckbox3").on("click.ptFilterCheckbox3", "#luckysheet-pivotTableFilter-byvalue-select .month", function () {
                            $(this).attr("data-check") == "true" ? ($(this).attr("data-check", "false"),
                                $(this).parents(".monthBox").find(".day").attr("data-check", "false"),
                                $(this).parents(".monthBox").find("input[type='checkbox']").removeAttr("checked")) : ($(this).attr("data-check", "true"),
                                    $(this).parents(".monthBox").find(".day").attr("data-check", "true"),
                                    $(this).parents(".monthBox").find("input[type='checkbox']").prop("checked", !0));
                            let g = !0;
                            $(this).parents(".yearBox").find(".day").each(function (v, k) {
                                $(k).attr("data-check") == "true" || (g = !1)
                            }),
                                g ? ($(this).parents(".yearBox").find(".year").attr("data-check", "true"),
                                    $(this).parents(".yearBox").find(".year input[type='checkbox']").prop("checked", !0)) : ($(this).parents(".yearBox").find(".year").attr("data-check", "false"),
                                        $(this).parents(".yearBox").find(".year input[type='checkbox']").removeAttr("checked"))
                        }),
                        $(document).off("click.ptFilterCheckbox4").on("click.ptFilterCheckbox4", "#luckysheet-pivotTableFilter-byvalue-select .day", function () {
                            $(this).attr("data-check") == "true" ? ($(this).attr("data-check", "false"),
                                $(this).find("input[type='checkbox']").removeAttr("checked")) : ($(this).attr("data-check", "true"),
                                    $(this).find("input[type='checkbox']").prop("checked", !0));
                            let g = !0;
                            $(this).parents(".monthBox").find(".day").each(function (b, w) {
                                $(w).attr("data-check") == "true" || (g = !1)
                            }),
                                g ? ($(this).parents(".monthBox").find(".month").attr("data-check", "true"),
                                    $(this).parents(".monthBox").find(".month input[type='checkbox']").prop("checked", !0)) : ($(this).parents(".monthBox").find(".month").attr("data-check", "false"),
                                        $(this).parents(".monthBox").find(".month input[type='checkbox']").removeAttr("checked"));
                            let v = !0;
                            $(this).parents(".yearBox").find(".day").each(function (b, w) {
                                $(w).attr("data-check") == "true" || (v = !1)
                            }),
                                v ? ($(this).parents(".yearBox").find(".year").attr("data-check", "true"),
                                    $(this).parents(".yearBox").find(".year input[type='checkbox']").prop("checked", !0)) : ($(this).parents(".yearBox").find(".year").attr("data-check", "false"),
                                        $(this).parents(".yearBox").find(".year input[type='checkbox']").removeAttr("checked"))
                        }),
                        $(document).off("click.ptFilterYearDropdown").on("click.ptFilterYearDropdown", "#luckysheet-pivotTableFilter-byvalue-select .yearBox .fa-caret-right", function () {
                            let g = $(this).parents(".luckysheet-mousedown-cancel");
                            g.hasClass("year") && $(this).parents(".yearBox").find(".monthList").slideToggle(),
                                g.hasClass("month") && $(this).parents(".monthBox").find(".dayList").slideToggle()
                        }),
                        $("#luckysheet-pivotTableFilter-byvalue-btn-all").click(function () {
                            $("#luckysheet-pivotTableFilter-byvalue-select .ListBox input[type='checkbox']").prop("checked", !0),
                                $("#luckysheet-pivotTableFilter-byvalue-select .ListBox input[type='checkbox']").parents(".luckysheet-mousedown-cancel").attr("data-check", "true")
                        }),
                        $("#luckysheet-pivotTableFilter-byvalue-btn-contra").click(function () {
                            $("#luckysheet-pivotTableFilter-byvalue-select .ListBox input[type='checkbox']").each(function (k, b) {
                                $(b).is(":checked") ? ($(b).removeAttr("checked"),
                                    $(b).parents(".luckysheet-mousedown-cancel").attr("data-check", "false")) : ($(b).prop("checked", !0),
                                        $(b).parents(".luckysheet-mousedown-cancel").attr("data-check", "true"))
                            }),
                                $("#luckysheet-pivotTableFilter-byvalue-select .ListBox .monthBox").each(function (k, b) {
                                    let w = !0;
                                    $(b).find(".day input[type='checkbox']").each(function (C, S) {
                                        $(S).is(":checked") || (w = !1)
                                    }),
                                        w ? ($(b).find(".month input[type='checkbox']").prop("checked", !0),
                                            $(b).attr("data-check", "true")) : ($(b).find(".month input[type='checkbox']").removeAttr("checked"),
                                                $(b).attr("data-check", "false"))
                                }),
                                $("#luckysheet-pivotTableFilter-byvalue-select .ListBox .yearBox").each(function (k, b) {
                                    let w = !0;
                                    $(b).find(".day input[type='checkbox']").each(function (C, S) {
                                        $(S).is(":checked") || (w = !1)
                                    }),
                                        w ? ($(b).find(".year input[type='checkbox']").prop("checked", !0),
                                            $(b).attr("data-check", "true")) : ($(b).find(".year input[type='checkbox']").removeAttr("checked"),
                                                $(b).attr("data-check", "false"))
                                })
                        }),
                        $("#luckysheet-pivotTableFilter-byvalue-btn-clear").click(function () {
                            $("#luckysheet-pivotTableFilter-byvalue-select .ListBox input[type='checkbox']").removeAttr("checked"),
                                $("#luckysheet-pivotTableFilter-byvalue-select .ListBox input[type='checkbox']").parents(".luckysheet-mousedown-cancel").attr("data-check", "false")
                        }),
                        $("#luckysheet-pivotTableFilter-byvalue-input").on("input propertychange", function () {
                            let g = $(this).val().toString();
                            $("#luckysheet-pivotTableFilter-byvalue-select .ListBox .luckysheet-mousedown-cancel").show(),
                                g != "" && $("#luckysheet-pivotTableFilter-byvalue-select .ListBox input[type='checkbox']").each(function (v, k) {
                                    let b = $(k).parents(".luckysheet-mousedown-cancel");
                                    if (b.hasClass("day")) {
                                        let w = $(k).siblings("label").text().toString()
                                            , x = $(k).parents(".monthBox").find(".month label").text().toString();
                                        ($(k).parents(".yearBox").find(".year label").text().toString() + "-" + x + "-" + w).indexOf(g) == -1 && ($(k).parents(".day").hide(),
                                            $(k).parents(".dayList").find(".day:visible").length == 0 && $(k).parents(".monthBox").find(".month").hide(),
                                            $(k).parents(".monthList").find(".day:visible").length == 0 && $(k).parents(".yearBox").find(".year").hide())
                                    }
                                    b.hasClass("textBox") && $(k).siblings("label").text().toString().indexOf(g) == -1 && $(k).parents(".textBox").hide()
                                })
                        }),
                        $("#luckysheet-pivotTableFilter-bycondition, #luckysheet-pivotTableFilter-byvalue").click(function () {
                            let g = $(this);
                            g.next().slideToggle(200),
                                setTimeout(function () {
                                    g.attr("id") == "luckysheet-pivotTableFilter-bycondition" && $("#luckysheet-pivotTableFilter-bycondition").next().is(":visible") && $("#luckysheet-pivotTableFilter-selected span").text() != o.filiterInputNone && $("#luckysheet-pivotTableFilter-byvalue").next().slideUp(200),
                                        g.is($("#luckysheet-pivotTableFilter-bycondition")) && $("#luckysheet-pivotTableFilter-bycondition").next().is(":hidden") && $("#luckysheet-pivotTableFilter-byvalue").next().is(":hidden") && $("#luckysheet-pivotTableFilter-byvalue").next().slideDown(200)
                                }, 300)
                        }),
                        $("#luckysheet-pivotTableFilter-cancel").click(function () {
                            $("#luckysheet-pivotTableFilter-menu, #luckysheet-pivotTableFilter-submenu").hide()
                        }),
                        $("#luckysheet-pivotTableFilter-selected").click(function () {
                            let g = $(this)
                                , y = g.offset()
                                , v = $("#luckysheet-pivotTableFilter-submenu");
                            v.hide();
                            let k = $(window).height()
                                , b = $(window).width()
                                , w = v.width()
                                , x = v.height()
                                , C = y.top
                                , S = y.left
                                , _ = k - y.top - 20;
                            y.left + w > b && (S = y.left - w),
                                y.top > k / 2 && (C = k - y.top,
                                    C < 0 && (C = 0),
                                    _ = y.top - 20),
                                v.css({
                                    top: C,
                                    left: S,
                                    height: _
                                }).show(),
                                clearTimeout(m)
                        }),
                        $("#luckysheet-pivotTableFilter-submenu").mouseover(function () {
                            clearTimeout(m)
                        }).find(".luckysheet-cols-menuitem").click(function (g) {
                            $("#luckysheet-pivotTableFilter-selected span").html($(this).find(".luckysheet-cols-menuitem-content").text()).data("value", $(this).data("value")),
                                $("#luckysheet-pivotTableFilter-menu .luckysheet-pivotTableFilter-selected-input").hide(),
                                $(this).data("type") == "2" ? ($("#luckysheet-pivotTableFilter-selected span").data("type", "2"),
                                    $("#luckysheet-pivotTableFilter-menu .luckysheet-pivotTableFilter-selected-input2").show()) : $(this).data("type") == "0" ? $("#luckysheet-pivotTableFilter-selected span").data("type", "0") : ($("#luckysheet-pivotTableFilter-selected span").data("type", "1"),
                                        $("#luckysheet-pivotTableFilter-menu .luckysheet-pivotTableFilter-selected-input").eq(0).show(),
                                        $(this).attr("data-value") == "dateequal" || $(this).attr("data-value") == "datelessthan" || $(this).attr("data-value") == "datemorethan" ? $("#luckysheet-pivotTableFilter-menu .luckysheet-pivotTableFilter-selected-input input").prop("type", "date") : $("#luckysheet-pivotTableFilter-menu .luckysheet-pivotTableFilter-selected-input input").prop("type", "text")),
                                $("#luckysheet-pivotTableFilter-byvalue").next().slideUp(),
                                $("#luckysheet-pivotTableFilter-submenu").hide()
                        }),
                        $("#luckysheet-modal-dialog-pivotTable-list").on("click", " .luckysheet-slider-list-item-filter", function (g) {
                            return n.luckysheetsliderlistitemfilter($(this)),
                                g.stopPropagation(),
                                !1
                        }),
                        $("#luckysheet-modal-dialog-pivotTable-list").on("click", " .luckysheet-slider-list-item-filtered", function (g) {
                            return n.luckysheetsliderlistclearfilter($(this).next()),
                                g.stopPropagation(),
                                !1
                        }),
                        $("#luckysheet-dialog-pivotTable-range-seleted").click(function () {
                            $("#luckysheet-modal-dialog-slider-pivot").hide(),
                                $t();
                            let g = $("#luckysheet-data-pivotTable-selection")
                                , y = g.outerHeight()
                                , v = g.outerWidth()
                                , k = $(window).width()
                                , b = $(window).height()
                                , w = $(document).scrollLeft()
                                , x = $(document).scrollTop();
                            $("#luckysheet-data-pivotTable-selection").css({
                                left: (k + w - v) / 2,
                                top: (b + x - y) / 4
                            }).show(),
                                n.jgridCurrentPivotInput = $("#luckysheet-dialog-pivotTable-range").html(),
                                $("#luckysheet-pivotTable-range-selection-input").val(n.jgridCurrentPivotInput),
                                n.luckysheet_pivotTable_select_state = !0
                        }),
                        $("#luckysheet-pivotTableFilter-initial").click(function () {
                            $("#luckysheet-modal-dialog-pivotTable-list .luckysheet-slider-list-item-filtered").hide(),
                                $("#luckysheet-modal-dialog-pivotTable-list .luckysheet-modal-dialog-slider-list-item").data("rowhidden", ""),
                                $("#luckysheet-pivotTableFilter-menu, #luckysheet-pivotTableFilter-submenu").hide(),
                                $("#luckysheet-pivotTableFilter-menu .luckysheet-pivotTableFilter-selected-input").hide().find("input").val(),
                                $("#luckysheet-pivotTableFilter-selected span").data("type", "0").data("type", null).text(o.filiterInputNone),
                                n.setDatatojsfile("filterparm", null),
                                n.applyFilters(),
                                n.refreshPivotTable()
                        }),
                        $("#luckysheet-modal-dialog-config-row, #luckysheet-modal-dialog-config-column").on("click", ".luckysheet-modal-dialog-slider-config-item-icon", function (g) {
                            let y = $(g.target)
                                , v = y.closest(".luckysheet-modal-dialog-slider-config-item")
                                , k = v.data("index")
                                , b = v.offset()
                                , w = v.data("order")
                                , x = v.data("orderby")
                                , C = v.data("stastic");
                            w == null && (w = "default");
                            let S = '<option value="self">' + v.find(".luckysheet-modal-dialog-slider-config-item-txt").data("name") + "</option>";
                            return $("#luckysheet-modal-dialog-config-value .luckysheet-modal-dialog-slider-config-item").each(function (_) {
                                S += '<option value="' + _ + '">' + $(this).find(".luckysheet-modal-dialog-slider-config-item-txt").text() + "</option>"
                            }),
                                $("#luckysheet-pivotTable-config-option-orderby").empty().html(S),
                                x == null && (x = "self"),
                                C == null && (C = "1"),
                                $("#luckysheet-pivotTable-config-option-order").val(w).data("index", k),
                                $("#luckysheet-pivotTable-config-option-orderby").val(x).data("index", k),
                                $("#luckysheet-pivotTable-config-option-stastic").val(C).data("index", k),
                                dl($("#luckysheet-pivotTable-config-option"), b.left + v.outerWidth(), b.top - 13, "rightbottom"),
                                g.stopPropagation(),
                                !1
                        }),
                        $("#luckysheet-pivotTable-config-option-order,#luckysheet-pivotTable-config-option-orderby,#luckysheet-pivotTable-config-option-stastic").change(function () {
                            let g = $(this)
                                , y = g.data("index");
                            $("#luckysheet-modal-dialog-config-row, #luckysheet-modal-dialog-config-column").find(".luckysheet-modal-dialog-slider-config-item").each(function () {
                                $(this).data("index") == y && $(this).data(g.attr("id").replace("luckysheet-pivotTable-config-option-", ""), g.val())
                            }),
                                n.refreshPivotTable()
                        }),
                        $("#luckysheet-modal-dialog-config-value").on("click", ".luckysheet-modal-dialog-slider-config-item-icon", function (g) {
                            let y = $(g.target)
                                , v = y.closest(".luckysheet-modal-dialog-slider-config-item")
                                , k = v.data("index")
                                , b = v.offset()
                                , w = v.data("sumtype")
                                , x = n.pivot_data_type[k.toString()];
                            w == null && (x == "num" ? w = "SUM" : w = "COUNTA");
                            let C = $("#luckysheet-pivotTable-config-option-sumtype");
                            return C.find(".luckysheet-submenu-arrow").hide(),
                                C.find(".luckysheet-cols-menuitem[sumtype='" + w + "'] .luckysheet-submenu-arrow").css("display", "inline"),
                                C.data("item", v),
                                dl(C, b.left + v.outerWidth(), b.top - 13, "rightbottom"),
                                g.stopPropagation(),
                                !1
                        }),
                        $("#luckysheet-pivotTable-config-option-sumtype .luckysheet-cols-menuitem").click(function () {
                            let g = $("#luckysheet-pivotTable-config-option-sumtype").data("item")
                                , y = $(this).attr("sumtype");
                            g.data("sumtype", $(this).attr("sumtype"));
                            let v = n.getSumTypeName(y) + ":" + g.data("name");
                            g.attr("title", v).find(".luckysheet-modal-dialog-slider-config-item-txt").html(v),
                                $("#luckysheet-pivotTable-config-option-sumtype").hide(),
                                n.refreshPivotTable()
                        }),
                        $("#luckysheet-modal-dialog-config-filter").on("click", ".luckysheet-modal-dialog-slider-config-item-icon", function (g) {
                            let y = $(g.target)
                                , v = y.closest(".luckysheet-modal-dialog-slider-config-item").data("index");
                            return n.luckysheetsliderlistitemfilter($("#luckysheet-modal-dialog-pivotTable-list .luckysheet-modal-dialog-slider-list-item").eq(v).find(".luckysheet-slider-list-item-filter")),
                                g.stopPropagation(),
                                !1
                        }),
                        $("#luckysheet-pivotTableFilter-confirm").click(function () {
                            let y = $("#luckysheet-pivotTableFilter-menu").data("index")
                                , v = {};
                            $("#luckysheet-modal-dialog-pivotTable-list .luckysheet-modal-dialog-slider-list-item").each(function () {
                                let _ = $(this)
                                    , T = _.data("rowhidden");
                                if (_.data("index") != y) {
                                    if (T == null || T == "")
                                        return !0;
                                    typeOf(T) == "string" && (T = JSON.parse(T));
                                    for (let A in T)
                                        v[A] = 0
                                }
                            });
                            let k = n.origindata
                                , b = {}
                                , w = {}
                                , x = {};
                            if ($("#luckysheet-pivotTableFilter-bycondition").next().is(":visible") && $("#luckysheet-pivotTableFilter-byvalue").next().is(":hidden") && $("#luckysheet-pivotTableFilter-selected span").data("value") != "null") {
                                let _ = $("#luckysheet-pivotTableFilter-selected span")
                                    , T = _.data("type")
                                    , A = _.data("value");
                                if (x.value = A,
                                    x.text = _.text(),
                                    T == "0")
                                    x.type = "0";
                                else if (T == "2") {
                                    let R = $("#luckysheet-pivotTableFilter-menu .luckysheet-pivotTableFilter-selected-input2 input");
                                    x.type = "2",
                                        x.value1 = R.eq(0).val(),
                                        x.value2 = R.eq(1).val()
                                } else
                                    x.type = "1",
                                        x.value1 = $("#luckysheet-pivotTableFilter-menu .luckysheet-pivotTableFilter-selected-input").eq(0).find("input").val();
                                for (let R = 1; R < k.length; R++) {
                                    if (R in v || k[R] == null)
                                        continue;
                                    let I = k[R][y], txt_ = pivotCellText(I), num_ = pivotCellNumber(I);
                                    if (A == "cellnull")
                                        I != null && !isRealNull(I.v) && (w[R] = 0);
                                    else if (A == "cellnonull")
                                        (I == null || isRealNull(I.v)) && (w[R] = 0);
                                    else if (A == "textinclude") {
                                        let F = x.value1;
                                        (I == null || isRealNull(I.v) || txt_.indexOf(F) == -1) && (w[R] = 0)
                                    } else if (A == "textnotinclude") {
                                        let F = x.value1;
                                        I == null || isRealNull(I.v) || txt_.indexOf(F) > -1 && (w[R] = 0)
                                    } else if (A == "textstart") {
                                        let F = x.value1
                                            , N = F.length;
                                        (I == null || isRealNull(I.v) || txt_.substr(0, N) != F) && (w[R] = 0)
                                    } else if (A == "textend") {
                                        let F = x.value1
                                            , N = F.length;
                                        (I == null || isRealNull(I.v) || N > txt_.length || txt_.substr(txt_.length - N, N) != F) && (w[R] = 0)
                                    } else if (A == "textequal") {
                                        let F = x.value1;
                                        (I == null || isRealNull(I.v) || txt_ != F) && (w[R] = 0)
                                    } else if (A == "dateequal") {
                                        let F = generateCellValue(x.value1)[2];
                                        I == null || isRealNull(I.v) ? w[R] = 0 : I.ct != null && I.ct.t == "d" ? parseInt(I.v) != F && (w[R] = 0) : w[R] = 0
                                    } else if (A == "datelessthan") {
                                        let F = generateCellValue(x.value1)[2];
                                        I == null || isRealNull(I.v) ? w[R] = 0 : I.ct != null && I.ct.t == "d" ? parseInt(I.v) >= F && (w[R] = 0) : w[R] = 0
                                    } else if (A == "datemorethan") {
                                        let F = generateCellValue(x.value1)[2];
                                        I == null || isRealNull(I.v) ? w[R] = 0 : I.ct != null && I.ct.t == "d" ? parseInt(I.v) <= F && (w[R] = 0) : w[R] = 0
                                    } else if (A == "morethan") {
                                        let F = parseFloat(x.value1);
                                        I == null || isRealNull(I.v) ? w[R] = 0 : num_ != null ? num_ <= F && (w[R] = 0) : w[R] = 0
                                    } else if (A == "moreequalthan") {
                                        let F = parseFloat(x.value1);
                                        I == null || isRealNull(I.v) ? w[R] = 0 : num_ != null ? num_ < F && (w[R] = 0) : w[R] = 0
                                    } else if (A == "lessthan") {
                                        let F = parseFloat(x.value1);
                                        I == null || isRealNull(I.v) ? w[R] = 0 : num_ != null ? num_ >= F && (w[R] = 0) : w[R] = 0
                                    } else if (A == "lessequalthan") {
                                        let F = parseFloat(x.value1);
                                        I == null || isRealNull(I.v) ? w[R] = 0 : num_ != null ? num_ > F && (w[R] = 0) : w[R] = 0
                                    } else if (A == "equal") {
                                        let F = parseFloat(x.value1);
                                        I == null || isRealNull(I.v) ? w[R] = 0 : num_ != null ? num_ != F && (w[R] = 0) : w[R] = 0
                                    } else if (A == "noequal") {
                                        let F = parseFloat(x.value1);
                                        I == null || isRealNull(I.v) ? w[R] = 0 : num_ != null ? num_ == F && (w[R] = 0) : w[R] = 0
                                    } else if (A == "include") {
                                        let F = parseFloat(x.value1), N = parseFloat(x.value2), D, E;
                                        F < N ? (D = F,
                                            E = N) : (E = F,
                                                D = N),
                                            I == null || isRealNull(I.v) ? w[R] = 0 : num_ != null ? (num_ < D || num_ > E) && (w[R] = 0) : w[R] = 0
                                    } else if (A == "noinclude") {
                                        let F = parseFloat(x.value1), N = parseFloat(x.value2), D, E;
                                        F < N ? (D = F,
                                            E = N) : (E = F,
                                                D = N),
                                            I == null || isRealNull(I.v) ? w[R] = 0 : num_ != null ? num_ >= D && num_ <= E && (w[R] = 0) : w[R] = 0
                                    }
                                }
                            } else {
                                $("#luckysheet-pivotTableFilter-byvalue-select .ListBox input[type='checkbox']").each(function (_, T) {
                                    if ($(T).is(":visible") && $(T).is(":checked"))
                                        return !0;
                                    if ($(T).closest(".day").length > 0) {
                                        let A = $(T).siblings("label").text();
                                        Number(A) < 10 && (A = "0" + A);
                                        let R = $(T).closest(".monthBox").find(".month label").text().replace(o.filiterMonthText, "");
                                        Number(R) < 10 && (R = "0" + R);
                                        let I = $(T).closest(".yearBox").find(".year label").text().replace(o.filiterYearText, "")
                                            , F = o.filterDateFormatTip + "#$$$#" + I + "-" + R + "-" + A;
                                        b[F] = "1"
                                    }
                                    if ($(T).closest(".textBox").length > 0) {
                                        let A = $(T).closest(".textBox").data("filter");
                                        b[A] = "1"
                                    }
                                });
                                for (let _ = 1; _ < k.length; _++) {
                                    if (_ in v || k[_] == null)
                                        continue;
                                    let T = k[_][y], A;
                                    if (T == null || isRealNull(T.v))
                                        A = "null#$$$#null";
                                    else if (T.ct != null && T.ct.t == "d") {
                                        let R = mt("YYYY-MM-DD", T.v);
                                        A = o.filterDateFormatTip + "#$$$#" + R
                                    } else
                                        A = T.v + "#$$$#" + pivotCellText(T);
                                    A in b && (w[_] = 0)
                                }
                            }
                            let C = $("#luckysheet-modal-dialog-pivotTable-list .luckysheet-modal-dialog-slider-list-item").eq(y);
                            $("#luckysheet-pivotTableFilter-byvalue-select .ListBox input[type='checkbox']:visible:checked").length < $("#luckysheet-pivotTableFilter-byvalue-select .ListBox input[type='checkbox']:visible").length || $("#luckysheet-pivotTableFilter-byvalue-input").val().length > 0 || $("#luckysheet-pivotTableFilter-bycondition").next().is(":visible") && $("#luckysheet-pivotTableFilter-byvalue").next().is(":hidden") && $("#luckysheet-pivotTableFilter-selected span").data("value") != "null" ? (C.data("rowhidden", JSON.stringify(w)).find(".luckysheet-slider-list-item-filtered").show(),
                                n.setDatatojsfile("rowhidden", w, y),
                                x != null && (C.data("byconditionvalue", x.value).data("byconditiontype", x.type).data("byconditiontext", x.text),
                                    x.value1 != null && C.data("byconditionvalue1", x.value1),
                                    x.value2 != null && C.data("byconditionvalue2", x.value2),
                                    n.setDatatojsfile("caljs", x, y))) : (C.data("rowhidden", "").find(".luckysheet-slider-list-item-filtered").hide(),
                                        n.setDatatojsfile("rowhidden", null, y));
                            n.applyFilters(),
                                n.refreshPivotTable(),
                                $("#luckysheet-pivotTableFilter-menu, #luckysheet-pivotTableFilter-submenu").hide(),
                                tl()
                        }),
                        $("#luckysheet-data-pivotTable-selection .luckysheet-model-close-btn, #luckysheet-data-pivotTable-selection .luckysheet-modal-dialog-title-close").click(function () {
                            $("#luckysheet-modal-dialog-slider-pivot").show(),
                                $t(),
                                $("#luckysheet-cell-main .luckysheet-pivotTable-selection-set div").show(),
                                $("#luckysheet-data-pivotTable-selection").hide(),
                                sheetManage.changeSheetExec(n.pivotSheetIndex),
                                n.luckysheet_pivotTable_select_state = !1,
                                tl()
                        }),
                        $("#luckysheet-pivotTable-selection-confirm").click(function () {
                            let g = $("#luckysheet-pivotTable-range-selection-input")
                                , y = g.val();
                            if ($.trim(y).length == 0 || $.trim(y).toUpperCase() == n.jgridCurrentPivotInput.toUpperCase()) {
                                g.val(n.jgridCurrentPivotInput),
                                    $("#luckysheet-data-pivotTable-selection .luckysheet-model-close-btn").click();
                                return
                            } else {
                                let v = y.split("!")
                                    , k = ""
                                    , b = ""
                                    , w = -1;
                                if (v.length > 1) {
                                    k = v[0],
                                        b = v[1];
                                    for (let S in store.luckysheetfile)
                                        if (k == store.luckysheetfile[S].name) {
                                            w = store.luckysheetfile[S].index;
                                            break
                                        }
                                    w == -1 && (w = 0)
                                } else {
                                    let S = sheetPosition(store.currentSheetIndex);
                                    k = store.luckysheetfile[S].name,
                                        w = store.luckysheetfile[S].index,
                                        b = v[0]
                                }
                                if (store.luckysheetfile[sheetPosition(w)].isPivotTable) {
                                    de() ? alert(l.errorNotAllowPivotData) : tooltip.info("", l.errorNotAllowPivotData),
                                        g.val(n.jgridCurrentPivotInput);
                                    return
                                }
                                if (b.indexOf(":") == -1) {
                                    de() ? alert(l.errorSelectionRange) : tooltip.info("", l.errorSelectionRange),
                                        g.val(n.jgridCurrentPivotInput);
                                    return
                                }
                                b = b.split(":");
                                let x = []
                                    , C = [];
                                if (x[0] = parseInt(b[0].replace(/[^0-9]/g, "")) - 1,
                                    x[1] = parseInt(b[1].replace(/[^0-9]/g, "")) - 1,
                                    x[0] > x[1]) {
                                    de() ? alert(l.errorSelectionRange) : tooltip.info("", l.errorSelectionRange),
                                        g.val(n.jgridCurrentPivotInput);
                                    return
                                }
                                if (C[0] = columnLettersToIndex(b[0].replace(/[^A-Za-z]/g, "")),
                                    C[1] = columnLettersToIndex(b[1].replace(/[^A-Za-z]/g, "")),
                                    C[0] > C[1]) {
                                    de() ? alert(l.errorSelectionRange) : tooltip.info(l.errorSelectionRange),
                                        g.val(n.jgridCurrentPivotInput);
                                    return
                                }
                                sheetManage.changeSheetExec(n.pivotSheetIndex),
                                    n.setDatatojsfile("pivot_select_save", {
                                        row: x,
                                        column: C
                                    }),
                                    n.setDatatojsfile("pivotDataSheetIndex", w),
                                    n.getCellData(n.pivotSheetIndex, w, {
                                        row: x,
                                        column: C
                                    }),
                                    n.initialPivotManage(),
                                    $("#luckysheet-dialog-pivotTable-range").html(y),
                                    $("#luckysheet-modal-dialog-slider-pivot").show(),
                                    $("#luckysheet-data-pivotTable-selection").hide(),
                                    n.luckysheet_pivotTable_select_state = !1,
                                    n.refreshPivotTable(),
                                    $t(),
                                    tl()
                            }
                        }),
                        $("#luckysheet-modal-dialog-slider-pivot").on("mousedown", ".luckysheet-slider-list-item-name, .luckysheet-modal-dialog-slider-config-item-txt", function (g) {
                            let y = $(g.target);
                            n.movestate = !0,
                                n.movesave.obj = y.parent(),
                                n.movesave.name = y.data("name"),
                                n.movesave.containerid = y.parent().parent().attr("id"),
                                n.movesave.index = y.data("index"),
                                $("#luckysheet-modal-dialog-slider-pivot-move").length == 0 && $("body").append('<div id="luckysheet-modal-dialog-slider-pivot-move">' + n.movesave.name + "</div>"),
                                n.movesave.width = $("#luckysheet-modal-dialog-slider-pivot-move").outerWidth(),
                                n.movesave.height = $("#luckysheet-modal-dialog-slider-pivot-move").outerHeight(),
                                $("#luckysheet-modal-dialog-pivotTable-list, #luckysheet-modal-dialog-config-filter, #luckysheet-modal-dialog-config-row, #luckysheet-modal-dialog-config-column, #luckysheet-modal-dialog-config-value").css("cursor", "default")
                        }),
                        $("#luckysheet-modal-dialog-config-filter, #luckysheet-modal-dialog-config-row, #luckysheet-modal-dialog-config-column, #luckysheet-modal-dialog-config-value").mousemove(function (g) {
                            if (n.movestate) {
                                n.moveitemposition.length == 0 && (n.moveitemposition = [0],
                                    $(this).find(".luckysheet-modal-dialog-slider-config-item").each(function (C) {
                                        let S = $(this)
                                            , _ = S.outerHeight();
                                        n.moveitemposition.push(n.moveitemposition[C] + _ + 2)
                                    }),
                                    $(this).append('<div id="luckysheet-modal-dialog-config-order-help" style="position:absolute;height:3px;width:100%;background:#007ACC;z-index:1;pointer-events: none;user-select:none;"></div>')),
                                    $("#luckysheet-modal-dialog-slider-pivot-move").css({
                                        background: "#FD8585",
                                        color: "#fff",
                                        border: "1px solid #FD7070"
                                    });
                                let y = event.pageX
                                    , v = event.pageY
                                    , k = $(this)
                                    , b = v - k.offset().top + k.scrollTop()
                                    , w = n.moveitemposition
                                    , x = ot(w, b);
                                x == -1 ? $("#luckysheet-modal-dialog-config-order-help").css({
                                    top: w[w.length - 1]
                                }) : b - w[x - 1] > (w[x] - w[x - 1]) / 2 ? $("#luckysheet-modal-dialog-config-order-help").css({
                                    top: w[x]
                                }) : $("#luckysheet-modal-dialog-config-order-help").css({
                                    top: w[x - 1]
                                })
                            }
                        }).mouseleave(function () {
                            n.movestate && ($("#luckysheet-modal-dialog-slider-pivot-move").css({
                                background: "#fff",
                                color: "#000",
                                border: "1px dotted #000"
                            }),
                                n.moveitemposition = [],
                                $("#luckysheet-modal-dialog-config-order-help").remove())
                        }).mouseup(function (g) {
                            if (n.movestate) {
                                let y = $(this), v;
                                if (n.movesave.containerid == y.attr("id"))
                                    v = n.movesave.obj.clone();
                                else {
                                    let _ = n.movesave.name
                                        , T = ""
                                        , A = "";
                                    y.attr("id") == "luckysheet-modal-dialog-config-value" && (n.pivot_data_type[n.movesave.index.toString()] == "num" ? (_ = l.valueStatisticsSUM + ":" + _,
                                        T = "data-sumtype='SUM'",
                                        A = "data-nameindex='0'") : (_ = l.valueStatisticsCOUNTA + ":" + _,
                                            T = "data-sumtype='COUNTA'",
                                            A = "data-nameindex='0'"),
                                        $("#luckysheet-modal-dialog-config-value").find(".luckysheet-modal-dialog-slider-config-item").each(function () {
                                            if ($(this).find(".luckysheet-modal-dialog-slider-config-item-txt").text() == _) {
                                                let I = parseFloat($(this).data("nameindex")) + 1;
                                                return _ = _ + I.toString(),
                                                    $(this).data("nameindex", I),
                                                    !1
                                            }
                                        })),
                                        v = '<div title="' + lsPivotEsc(_) + '" class="luckysheet-modal-dialog-slider-config-item" ' + A + " " + T + ' data-index="' + n.movesave.index + '" data-name="' + lsPivotEsc(n.movesave.name) + '"><div class="luckysheet-modal-dialog-slider-config-item-txt" ' + A + " " + T + ' data-index="' + n.movesave.index + '" data-name="' + lsPivotEsc(n.movesave.name) + '">' + lsPivotEsc(_) + '</div><div class="luckysheet-modal-dialog-slider-config-item-icon"><i class="fa fa-sort-desc" aria-hidden="true"></i></div></div>'
                                }
                                let k = event.pageX
                                    , b = event.pageY
                                    , w = $(this)
                                    , x = b - w.offset().top + w.scrollTop()
                                    , C = n.moveitemposition
                                    , S = ot(C, x);
                                (n.movesave.containerid == "luckysheet-modal-dialog-pivotTable-list" || n.movesave.containerid == "luckysheet-modal-dialog-config-value" && n.movesave.containerid != y.attr("id")) && $("#luckysheet-modal-dialog-config-filter, #luckysheet-modal-dialog-config-row, #luckysheet-modal-dialog-config-column").find(".luckysheet-modal-dialog-slider-config-item").each(function () {
                                    $(this).data("index") == n.movesave.index && $(this).remove()
                                }),
                                    S == -1 ? y.find(".luckysheet-modal-dialog-slider-config-item").length == 0 ? y.append(v) : y.find(".luckysheet-modal-dialog-slider-config-item").last().after(v) : x - C[S - 1] > (C[S] - C[S - 1]) / 2 ? y.find(".luckysheet-modal-dialog-slider-config-item").eq(S - 1).after(v) : y.find(".luckysheet-modal-dialog-slider-config-item").eq(S - 1).before(v),
                                    n.movesave.containerid == "luckysheet-modal-dialog-pivotTable-list" || n.movesave.containerid == "luckysheet-modal-dialog-config-value" && n.movesave.containerid != y.attr("id") || n.movesave.obj.remove(),
                                    $("#luckysheet-modal-dialog-pivotTable-list").find(".luckysheet-modal-dialog-slider-list-item").each(function () {
                                        let _ = $(this).find(".luckysheet-slider-list-item-selected");
                                        $(this).data("index") == n.movesave.index && _.find("i").length == 0 && _.append('<i class="fa fa-check luckysheet-mousedown-cancel"></i>')
                                    }),
                                    n.refreshPivotTable(),
                                    $("#luckysheet-modal-dialog-slider-pivot-move").remove(),
                                    n.movestate = !1,
                                    $("#luckysheet-modal-dialog-pivotTable-list, #luckysheet-modal-dialog-config-filter, #luckysheet-modal-dialog-config-row, #luckysheet-modal-dialog-config-column, #luckysheet-modal-dialog-config-value").css("cursor", "default"),
                                    n.moveitemposition = [],
                                    $("#luckysheet-modal-dialog-config-order-help").remove(),
                                    n.showvaluecolrow(),
                                    g.stopPropagation()
                            }
                        }),
                        $("#luckysheet-modal-dialog-pivotTable-list").on("click", ".luckysheet-slider-list-item-selected", function () {
                            let g = $(this)
                                , y = g.parent()
                                , v = y.data("index")
                                , k = y.data("name");
                            if (g.find("i").length == 0) {
                                g.append('<i class="fa fa-check luckysheet-mousedown-cancel"></i>');
                                let b = n.pivot_data_type[v.toString()], w;
                                if (b == "num")
                                    w = '<div title="' + lsPivotEsc(k) + '" class="luckysheet-modal-dialog-slider-config-item" data-nameindex="0" data-sumtype="SUM" data-index="' + v + '" data-name="' + lsPivotEsc(k) + '"><div class="luckysheet-modal-dialog-slider-config-item-txt" data-nameindex="0" data-sumtype="SUM" data-index="' + v + '" data-name="' + lsPivotEsc(k) + '">' + lsPivotEsc(l.valueStatisticsSUM + ":" + k) + '</div><div class="luckysheet-modal-dialog-slider-config-item-icon"><i class="fa fa-sort-desc" aria-hidden="true"></i></div></div>',
                                        $("#luckysheet-modal-dialog-config-value").append(w);
                                else {
                                    w = '<div title="' + lsPivotEsc(k) + '" class="luckysheet-modal-dialog-slider-config-item" data-index="' + v + '" data-name="' + lsPivotEsc(k) + '"><div class="luckysheet-modal-dialog-slider-config-item-txt" data-index="' + v + '" data-name="' + lsPivotEsc(k) + '">' + lsPivotEsc(k) + '</div><div class="luckysheet-modal-dialog-slider-config-item-icon"><i class="fa fa-sort-desc" aria-hidden="true"></i></div></div>';
                                    let x = $("#luckysheet-modal-dialog-config-column")
                                        , C = $("#luckysheet-modal-dialog-config-row")
                                        , S = x.find(".luckysheet-modal-dialog-slider-config-item")
                                        , _ = C.find(".luckysheet-modal-dialog-slider-config-item");
                                    _.length < 2 ? C.append(w) : S.length < 2 ? x.append(w) : C.append(w)
                                }
                            } else
                                g.find("i").remove(),
                                    $("#luckysheet-modal-dialog-config-filter, #luckysheet-modal-dialog-config-row, #luckysheet-modal-dialog-config-column, #luckysheet-modal-dialog-config-value").find(".luckysheet-modal-dialog-slider-config-item").each(function () {
                                        $(this).data("index") == v && ($(this).parent().attr("id") == "luckysheet-modal-dialog-config-value" && n.resetOrderby($(this)),
                                            $(this).remove())
                                    });
                            n.refreshPivotTable(),
                                n.showvaluecolrow()
                        }),
                        $("#luckysheet-dialog-pivotTable-clearitem").click(function () {
                            $("#luckysheet-modal-dialog-config-filter, #luckysheet-modal-dialog-config-row, #luckysheet-modal-dialog-config-column, #luckysheet-modal-dialog-config-value").find(".luckysheet-modal-dialog-slider-config-item").each(function () {
                                $(this).remove()
                            }),
                                $("#luckysheet-modal-dialog-pivotTable-list").find(".luckysheet-modal-dialog-slider-list-item").each(function () {
                                    $(this).find(".luckysheet-slider-list-item-selected").find("i").remove()
                                }),
                                n.refreshPivotTable(),
                                n.showvaluecolrow()
                        })
                }
                e == null && (e = !1),
                    n.celldata.length <= 1 && n.celldata[0].length <= 1 && (de() ? alert(l.errorIncreaseRange) : tooltip.info("", l.errorIncreaseRange));
                let s = ""
                    , u = 1
                    , d = {}
                    , f = 1;
                for (let m = 0; m < n.celldata[0].length; m++) {
                    let g;
                    !!n.celldata[0][m] && !!n.celldata[0][m].m ? g = n.celldata[0][m].m : g = Oe(0, m, n.celldata),
                        g != null && (g = g.toString()),
                        (g == null || $.trim(g.toString()).length == 0) && (g = l.titleColumn + " " + f),
                        f++,
                        g in d && (g = g + u++,
                            g in d && (g = g + u++,
                                g in d && (g = g + u++))),
                        d[g] = 1;
                    let y = ""
                        , v = "";
                    if (e && n.filterparm != null && n.filterparm[m.toString()] != null) {
                        let k = n.filterparm[m.toString()];
                        if (k.rowhidden != null && (y += "data-rowhidden='" + JSON.stringify(k.rowhidden) + "'"),
                            k.selected != null && (y += "data-selected='" + JSON.stringify(k.selected) + "'"),
                            k.caljs != null) {
                            let b = k.caljs;
                            b.value != null && (y += "data-byconditionvalue='" + lsPivotEsc(b.value) + "'"),
                                b.type != null && (y += "data-byconditiontype='" + lsPivotEsc(b.type) + "'"),
                                b.text != null && (y += "data-byconditiontext='" + lsPivotEsc(b.text) + "'"),
                                b.value1 != null && (y += "data-byconditionvalue1='" + lsPivotEsc(b.value1) + "'"),
                                b.value2 != null && (y += "data-byconditionvalue2='" + lsPivotEsc(b.value2) + "'")
                        }
                    }
                    y.length > 0 && (v = "display:block;"),
                        s += '<div class="luckysheet-modal-dialog-slider-list-item" ' + y + ' data-index="' + m + '" data-name="' + lsPivotEsc(g) + '"><div title="' + l.titleAddColumn + '" class="luckysheet-slider-list-item-selected"><div></div></div><div title="' + l.titleMoveColumn + '" class="luckysheet-slider-list-item-name" ' + y + ' data-index="' + m + '" data-name="' + lsPivotEsc(g) + '">' + lsPivotEsc(g) + '</div><div title="' + l.titleClearColumnFilter + '" class="luckysheet-slider-list-item-filtered" style="' + v + '"><i class="fa fa-filter luckysheet-mousedown-cancel" aria-hidden="true"></i><i class="fa fa-times" aria-hidden="true"></i></div><div title="' + l.titleFilterColumn + '" class="luckysheet-slider-list-item-filter"><i class="fa fa-sort-desc" aria-hidden="true"></i></div></div>'
                }
                if ($("#luckysheet-modal-dialog-pivotTable-list").html(s),
                    $("#luckysheetpivottablevaluecolrowshow").hide(),
                    $("#luckysheetpivottablevaluecolrow").prop("checked", !0),
                    $("#luckysheetpivottablevaluecolrow1").prop("checked", !1),
                    $("#luckysheet-modal-dialog-config-filter, #luckysheet-modal-dialog-config-row, #luckysheet-modal-dialog-config-column, #luckysheet-modal-dialog-config-value").empty(),
                    e) {
                    if (n.filter != null && n.filter.length > 0)
                        for (let m = 0; m < n.filter.length; m++) {
                            let g = n.filter[m]
                                , y = '<div title="' + lsPivotEsc(g.name) + '" class="luckysheet-modal-dialog-slider-config-item" data-index="' + g.index + '" data-name="' + lsPivotEsc(g.name) + '"><div class="luckysheet-modal-dialog-slider-config-item-txt" data-index="' + g.index + '" data-name="' + lsPivotEsc(g.name) + '">' + lsPivotEsc(g.name) + '</div><div class="luckysheet-modal-dialog-slider-config-item-icon"><i class="fa fa-sort-desc" aria-hidden="true"></i></div></div>';
                            $("#luckysheet-modal-dialog-config-filter").append(y);
                            let v = $("#luckysheet-modal-dialog-pivotTable-list .luckysheet-modal-dialog-slider-list-item").eq(g.index).find(".luckysheet-slider-list-item-selected");
                            v.find("i").length == 0 && v.append('<i class="fa fa-check luckysheet-mousedown-cancel"></i>')
                        }
                    if (n.row != null && n.row.length > 0)
                        for (let m = 0; m < n.row.length; m++) {
                            let g = n.row[m]
                                , y = "";
                            g.order != null && (y += "data-order = '" + g.order + "'"),
                                g.orderby != null && (y += "data-orderby = '" + g.orderby + "'"),
                                g.stastic != null && (y += "data-stastic = '" + g.stastic + "'");
                            let v = '<div title="' + lsPivotEsc(g.name) + '" class="luckysheet-modal-dialog-slider-config-item" ' + y + ' data-index="' + g.index + '" data-name="' + lsPivotEsc(g.name) + '"><div class="luckysheet-modal-dialog-slider-config-item-txt" ' + y + ' data-index="' + g.index + '" data-name="' + lsPivotEsc(g.name) + '">' + lsPivotEsc(g.name) + '</div><div class="luckysheet-modal-dialog-slider-config-item-icon"><i class="fa fa-sort-desc" aria-hidden="true"></i></div></div>';
                            $("#luckysheet-modal-dialog-config-row").append(v);
                            let k = $("#luckysheet-modal-dialog-pivotTable-list .luckysheet-modal-dialog-slider-list-item").eq(g.index).find(".luckysheet-slider-list-item-selected");
                            k.find("i").length == 0 && k.append('<i class="fa fa-check luckysheet-mousedown-cancel"></i>')
                        }
                    if (n.column != null && n.column.length > 0)
                        for (let m = 0; m < n.column.length; m++) {
                            let g = n.column[m]
                                , y = "";
                            g.order != null && (y += "data-order = '" + g.order + "'"),
                                g.orderby != null && (y += "data-orderby = '" + g.orderby + "'"),
                                g.stastic != null && (y += "data-stastic = '" + g.stastic + "'");
                            let v = '<div title="' + lsPivotEsc(g.name) + '" class="luckysheet-modal-dialog-slider-config-item" ' + y + ' data-index="' + g.index + '" data-name="' + lsPivotEsc(g.name) + '"><div class="luckysheet-modal-dialog-slider-config-item-txt" ' + y + ' data-index="' + g.index + '" data-name="' + lsPivotEsc(g.name) + '">' + lsPivotEsc(g.name) + '</div><div class="luckysheet-modal-dialog-slider-config-item-icon"><i class="fa fa-sort-desc" aria-hidden="true"></i></div></div>';
                            $("#luckysheet-modal-dialog-config-column").append(v);
                            let k = $("#luckysheet-modal-dialog-pivotTable-list .luckysheet-modal-dialog-slider-list-item").eq(g.index).find(".luckysheet-slider-list-item-selected");
                            k.find("i").length == 0 && k.append('<i class="fa fa-check luckysheet-mousedown-cancel"></i>')
                        }
                    if (n.values != null && n.values.length > 0) {
                        for (let m = 0; m < n.values.length; m++) {
                            let g = n.values[m]
                                , y = "";
                            g.sumtype != null && (y += "data-sumtype = '" + g.sumtype + "'"),
                                g.nameindex != null && (y += "data-nameindex = '" + g.nameindex + "'");
                            let v = '<div title="' + lsPivotEsc(g.name) + '" class="luckysheet-modal-dialog-slider-config-item" ' + y + ' data-index="' + g.index + '" data-name="' + lsPivotEsc(g.name) + '"><div class="luckysheet-modal-dialog-slider-config-item-txt" ' + y + ' data-index="' + g.index + '" data-name="' + lsPivotEsc(g.name) + '">' + n.getSumTypeName(g.sumtype) + ":" + lsPivotEsc(g.name) + '</div><div class="luckysheet-modal-dialog-slider-config-item-icon"><i class="fa fa-sort-desc" aria-hidden="true"></i></div></div>';
                            $("#luckysheet-modal-dialog-config-value").append(v);
                            let k = $("#luckysheet-modal-dialog-pivotTable-list .luckysheet-modal-dialog-slider-list-item").eq(g.index).find(".luckysheet-slider-list-item-selected");
                            k.find("i").length == 0 && k.append('<i class="fa fa-check luckysheet-mousedown-cancel"></i>')
                        }
                        n.values.length >= 2 && ($("#luckysheetpivottablevaluecolrowshow").show(),
                            n.showType == "column" ? ($("#luckysheetpivottablevaluecolrow").prop("checked", !0),
                                $("#luckysheetpivottablevaluecolrowshow label[for='luckysheetpivottablevaluecolrow']").addClass("ui-state-active"),
                                $("#luckysheetpivottablevaluecolrow1").prop("checked", !1),
                                $("#luckysheetpivottablevaluecolrowshow label[for='luckysheetpivottablevaluecolrow1']").removeClass("ui-state-active")) : ($("#luckysheetpivottablevaluecolrow1").prop("checked", !0),
                                    $("#luckysheetpivottablevaluecolrowshow label[for='luckysheetpivottablevaluecolrow1']").addClass("ui-state-active"),
                                    $("#luckysheetpivottablevaluecolrow").prop("checked", !1),
                                    $("#luckysheetpivottablevaluecolrowshow label[for='luckysheetpivottablevaluecolrow']").removeClass("ui-state-active")))
                    }
                }
                $("#luckysheet-dialog-pivotTable-range").html(rangeToAddress(n.pivotDataSheetIndex, n.pivot_select_save)),
                    $("#luckysheet-modal-dialog-slider-pivot").show(),
                    $t(!1)
            },
            // (custom) kept for callers of the old API: the plain values of the pivot for these settings
            dataHandler: function (e, n, t, l, a) {
                let o = this, layout = o.compute(a || [[]], {
                    row: n || [],
                    column: e || [],
                    values: t || [],
                    showType: l
                }, null), d = [];
                for (let r = 0; r < layout.rows; r++)
                    d.push(layout.cells[r].map(x => x == null ? "" : x.raw != null ? x.raw : x.v));
                return o.pivotDatas = d,
                    d
            },
            // (custom) whether (r, c) is a value cell of the pivot on screen (double-click lists its records)
            canDrillDown: function (r, c) {
                let L = this._layout;
                if (!L || !L.rows || this.pivotSheetIndex != store.currentSheetIndex || r >= L.rows || c >= L.cols)
                    return !1;
                let x = L.cells[r] && L.cells[r][c];
                return x != null && x.value != null
            },
            // (custom) rewritten: writes the source records behind pivot cell (r, c) onto the current
            // (new) sheet, keeping their values and formats. The old version wrote display text only,
            // matched records by label text and crashed past the default sheet size.
            drillDown: function (r, c) {
                let t = this, L = t._layout, match = L && L.matches(r, c);
                if (!match)
                    return;
                let src = t.origindata || [[]], hidden = t.rowhidden || {}, width = src[0] ? src[0].length : 0, out = [];
                const copy = cell => {
                    if (cell == null || typeof cell != "object")
                        return cell == null ? null : cell;
                    let o = Object.assign({}, cell);
                    return delete o.f,
                        delete o.spl,
                        delete o.mc,
                        o.ct && (o.ct = Object.assign({}, o.ct)),
                        o
                };
                out.push((src[0] || []).map(copy));
                for (let i = 1; i < src.length; i++) {
                    let row = src[i];
                    if (row == null || hidden[i] != null || !match(row))
                        continue;
                    let empty = !0;
                    for (let k = 0; k < row.length && empty; k++)
                        pivotCellText(row[k]) !== "" && (empty = !1);
                    empty || out.push(row.map(copy))
                }
                let gr = Math.max(store.defaultrowNum || 84, out.length + 20)
                    , gc = Math.max(store.defaultcolumnNum || 60, width + 10)
                    , grid = new Array(gr);
                for (let i = 0; i < gr; i++) {
                    grid[i] = new Array(gc).fill(null);
                    if (i < out.length)
                        for (let k = 0; k < width; k++)
                            grid[i][k] = out[i][k] === undefined ? null : out[i][k]
                }
                let range = [{
                    row: [0, Math.max(0, out.length - 1)],
                    column: [0, Math.max(0, width - 1)]
                }], prev = store.clearjfundo;
                store.clearjfundo = !1;
                try {
                    refreshGridAll(gc, gr, grid, null, range, "datachangeAll")
                } finally {
                    store.clearjfundo = prev
                }
                showSelectionHighlight()
            }
        },
            Be = gf
    }
    );

export { Be, on };
