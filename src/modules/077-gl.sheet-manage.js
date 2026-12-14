import { lazyInit } from "./000-runtime-header.js";
import { lsState } from "../engine/state.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";
import { isRealNumber, Mt, de } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Fr, Jl, jt } from "./012-jt.js";
import { Kt, lsDeepCopyArray, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { Oe, Yt, il, getRangeData, getCellFormula } from "./030-Yt.js";
import { Ti, gn } from "./034-Ti.js";
import { setCellValue, fr } from "./039-fr.js";
import { Dl, kn, zn } from "./044-kn.js";
import { Re, Vr } from "./045-Vr.image-ctrl.js";
import { dataVerificationCtrl, pr } from "./046-pr.data-verification.js";
import { On, Sr, sa } from "./047-sa.js";
import { methods, Pl } from "./049-Pl.js";
import { Ve, jr } from "./050-jr.postil.js";
import { Hl, freeze } from "./053-Hl.freeze.js";
import { $t, lf, rr } from "./054-rr.js";
import { _l, rc } from "./055-_l.js";
import { Be, on } from "./059-on.pivot-table.js";
import { Cl, Ha } from "./062-Ha.hyperlink.js";
import { Ct, Gt, redrawGrid } from "./063-Gt.refresh-undo.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { Hr, tl } from "./069-Hr.js";
import { Sf, vc } from "./070-Sf.js";
import { Ic, Io } from "./075-Io.js";
import { chartHooks } from "../engine/chart-hooks.js";
import { outlineHooks } from "../engine/outline-hooks.js";
import { ar, zi } from "./076-zi.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Lt, Xt, showSelectionHighlight } from "./093-Xt.js";
import { be, nl } from "./098-nl.menu-button.js";
import { Do, typeOf, ht, columnIndexToLetters, xe } from "./099-ht.js";

    var Dp, sheetManage, gl = lazyInit(() => {
        Mt();
        Hr();
        Yt();
        fr();
        Sf();
        el();
        Ht();
        Gt();
        Ti();
        Kt();
        sa();
        Mt();
        ht();
        jt();
        Jt();
        Sl();
        on();
        rr();
        jr();
        Vr();
        pr();
        Ha();
        Hl();
        kn();
        Xt();
        Ze();
        vt();
        Io();
        rr();
        zi();
        nl();
        Pl();
        _l();
        Ht();
        Dp = {
            generateRandomSheetIndex: function (e) {
                e == null && (e = "Sheet");
                let n = window.navigator.userAgent.replace(/[^a-zA-Z0-9]/g, "").split("")
                    , t = "";
                for (let a = 0; a < 12; a++)
                    t += n[Math.round(Math.random() * (n.length - 1))];
                let l = new Date().getTime();
                return e + "_" + t + "_" + l
            },
            generateRandomSheetName: function (e, n) {
                let t = e.length
                    , a = getLocale().pivotTable.title;
                for (let o = 0; o < e.length; o++)
                    if (e[o].name.indexOf("Sheet") > -1 || e[o].name.indexOf(a) > -1) {
                        let s = parseFloat(e[o].name.replace("Sheet", "").replace(a, ""));
                        s != "NaN" && Math.ceil(s) > t && (t = Math.ceil(s))
                    }
                return n ? a + (t + 1) : "Sheet" + (t + 1)
            },
            generateCopySheetName: function (e, n) {
                let l = getLocale().info
                    , a = "(" + l.copy
                    , o = n.toString().indexOf(a);
                ~o && (n = n.toString().substring(0, o));
                let s = ""
                    , u = n + a
                    , d = [];
                for (let m = 0; m < e.length; m++) {
                    let g = e[m].name.toString();
                    d.push(g);
                    let y = g.indexOf(u);
                    if (y === 0) {
                        s = s || 2;
                        let v = g.indexOf(")", y + u.length)
                            , k = g.substring(y + u.length, v);
                        isRealNumber(k) && parseInt(k) >= s && (s = parseInt(k) + 1)
                    }
                }
                let f;
                do {
                    let m = a + s + ")"
                        , g = 31 - m.length;
                    f = n,
                        f.length > g && (f = f.slice(0, g - 1) + "\u2026"),
                        f = f + m
                } while (~d.indexOf(f) && (s = (s || 1) + 1));
                return f
            },
            getSheetByIndex: function (e) {
                let n = this;
                e == null && (e = store.currentSheetIndex);
                let t = n.getSheetIndex(e);
                return store.luckysheetfile[t]
            },
            getSheetByName: function (e) {
                let n = this;
                if (e == null)
                    return null;
                for (let t = 0; t < store.luckysheetfile.length; t++) {
                    let l = store.luckysheetfile[t];
                    if (l.name == e)
                        return l
                }
                return null
            },
            getCurSheetnoset: function () {
                let e = 0;
                for (let n = 0; n < store.luckysheetfile.length; n++)
                    if (store.luckysheetfile[n].status == 1) {
                        e = store.luckysheetfile[n].index;
                        break
                    }
                return e
            },
            getCurSheet: function () {
                if (store.luckysheetfile.length) {
                    let e = !1
                        , n = [];
                    store.luckysheetfile.forEach(t => {
                        typeof t.index == "undefined" && (t.index = this.generateRandomSheetIndex()),
                            n.includes(t.index) ? t.index = this.generateRandomSheetIndex() : n.push(t.index),
                            typeof t.status == "undefined" && (t.status = 0),
                            t.status == 1 && (e ? t.status = 0 : e = !0)
                    }
                    ),
                        e || (store.luckysheetfile[0].status = 1)
                }
                store.currentSheetIndex = store.luckysheetfile[0].index;
                for (let e = 0; e < store.luckysheetfile.length; e++)
                    if (store.luckysheetfile[e].status == 1) {
                        store.currentSheetIndex = store.luckysheetfile[e].index;
                        break
                    }
                return store.currentSheetIndex
            },
            getCustomSheet() {
                return this.Luckysheet_custom_sheet ? JSON.parse(JSON.stringify(this.Luckysheet_custom_sheet)) : {}
            },
            setCustomSheet(e) {
                this.Luckysheet_custom_sheet = e
            },
            addNewSheet: function (e, n) {
                if (de() || store.allowEdit === !1 || !methods.createHookFunction("sheetCreateBefore"))
                    return;
                let t = this
                    , l = store.luckysheetfile.length
                    , a = t.generateRandomSheetIndex()
                    , o = t.generateRandomSheetName(store.luckysheetfile, n);
                $("#luckysheet-sheet-container-c").append(xe(Jl, {
                    index: a,
                    active: "",
                    name: o,
                    style: "",
                    colorset: ""
                }));
                let s = {}
                    , u = this.getCustomSheet();
                if (JSON.stringify(u) != "{}" && u != null && s != null ? (s = u,
                    s.index = a,
                    s.order = l,
                    s.name = o,
                    // (custom) a pivot sheet made from the custom sheet template is still a pivot sheet
                    s.isPivotTable = !!n) : s = {
                        name: o,
                        color: "",
                        status: "0",
                        order: l,
                        index: a,
                        celldata: [],
                        row: store.defaultrowNum,
                        column: store.defaultcolumnNum,
                        config: {},
                        pivotTable: null,
                        isPivotTable: !!n
                    },
                    store.luckysheetfile.push(s),
                    $("#luckysheet-sheet-area div.luckysheet-sheets-item").removeClass("luckysheet-sheets-item-active"),
                    $("#luckysheet-sheets-item" + a).addClass("luckysheet-sheets-item-active"),
                    $("#luckysheet-cell-main").append('<div id="luckysheet-datavisual-selection-set-' + a + '" class="luckysheet-datavisual-selection-set"></div>'),
                    tl(e),
                    server.saveParam("sha", null, lsDeepCopyObject(s)),
                    store.clearjfundo) {
                    store.jfundo.length = 0;
                    let d = {};
                    d.type = "addSheet",
                        d.sheetconfig = lsDeepCopyObject(s),
                        d.index = a,
                        d.currentSheetIndex = store.currentSheetIndex,
                        store.jfredo.push(d)
                }
                t.changeSheetExec(a, n, !0)
            },
            setSheetHide: function (e, n) {
                let t = this
                    , l = t.getSheetIndex(e);
                if (!n && !methods.createHookFunction("sheetHideBefore", {
                    sheet: store.luckysheetfile[l]
                }))
                    return;
                store.luckysheetfile[l].hide = 1;
                let a = $("#luckysheet-sheets-item" + e);
                a.hide(),
                    $("#luckysheet-sheet-area div.luckysheet-sheets-item").removeClass("luckysheet-sheets-item-active");
                let o;
                if (settings.showsheetbarConfig.sheet)
                    o = a.nextAll(":visible"),
                        a.nextAll(":visible").length > 0 ? o = o.eq(0).data("index") : o = a.prevAll(":visible").eq(0).data("index");
                else {
                    let s, u = [];
                    store.luckysheetfile.forEach((f, m) => {
                        f.hide !== 1 && u.push(m)
                    }
                    );
                    let d = u.length;
                    d === 1 ? s = u[0] : s = u[d - 1] > l ? u.find(f => f > l) : u[d - 1],
                        o = store.luckysheetfile[s].index
                }
                $("#luckysheet-sheets-item" + o).addClass("luckysheet-sheets-item-active"),
                    t.changeSheetExec(o),
                    t.locationSheet(),
                    server.saveParam("sh", a.data("index"), 1, {
                        op: "hide",
                        cur: o
                    }),
                    n || methods.createHookFunction("sheetHideAfter", {
                        sheet: store.luckysheetfile[l]
                    })
            },
            setSheetShow: function (e) {
                let n = this
                    , t = store.luckysheetfile[n.getSheetIndex(e)];
                !methods.createHookFunction("sheetShowBefore", {
                    sheet: t
                }) || (t.hide = 0,
                    n.changeSheetExec(e),
                    server.saveParam("sh", e, 0, {
                        op: "show",
                        cur: null
                    }),
                    methods.createHookFunction("sheetShowAfter", {
                        sheet: t
                    }))
            },
            sheetMaxIndex: 0,
            ordersheet: function (e) {
                return function (n, t) {
                    let l = n[e]
                        , a = t[e];
                    return l - a
                }
            },
            getCurrentOrder: function () {
                let e = {};
                return $("#luckysheet-sheet-area div.luckysheet-sheets-item").each(function (n) {
                    let t = $(this).data("index");
                    for (let l = 0; l < store.luckysheetfile.length; l++)
                        if (store.luckysheetfile[l].index == t) {
                            e[t.toString()] = n;
                            break
                        }
                }),
                    e
            },
            reOrderAllSheet: function () {
		//window.__cfComputeCache = {};
                //window.__cfComputeDirty = {};
                let e = {};
                $("#luckysheet-sheet-area div.luckysheet-sheets-item").each(function (n) {
                    let t = $(this).data("index");
                    for (let l = 0; l < store.luckysheetfile.length; l++)
                        if (store.luckysheetfile[l].index == t) {
                            store.luckysheetfile[l].order = n,
                                e[t.toString()] = n;
                            break
                        }
                }),
                    server.saveParam("shr", null, e),
                    store.luckysheetfile.sort((n, t) => {
                        let l = n.order
                            , a = t.order;
                        return l != null && a != null ? l - a : l != null ? -1 : (a != null,
                            1)
                    }
                    )
            },
            // (custom) put the sheets in the order of the given sheet indexes (the AI assistant's
            // move_sheet and its undo/redo); sheets missing from the list go to the end
            applySheetOrder: function (list) {
                let pos = {};
                list.forEach((ix, i) => pos[String(ix)] = i);
                let at = f => pos[String(f.index)] != null ? pos[String(f.index)] : 1e9;
                store.luckysheetfile.sort((a, b) => at(a) - at(b));
                let e = {};
                store.luckysheetfile.forEach((f, i, all) => {
                    f.order = i,
                        e[f.index.toString()] = i;
                    let tab = $("#luckysheet-sheets-item" + f.index);
                    i == 0 ? tab.parent().prepend(tab) : tab.insertAfter($("#luckysheet-sheets-item" + all[i - 1].index))
                }),
                    server.saveParam("shr", null, e),
                    this.locationSheet()
            },
            createSheet: function () {
                let e = this
                    , n = [];
                store.luckysheetfile.sort(e.ordersheet("order"));
                for (let t = 0; t < store.luckysheetfile.length; t++) {
                    let l = ""
                        , a = store.luckysheetfile[t].index
                        , o = "";
                    store.luckysheetfile[t].color != null && (o = '<div class="luckysheet-sheets-item-color" style=" position: absolute; width: 100%; height: 3px; bottom: 0px; left: 0px; background-color: ' + store.luckysheetfile[t].color + ';"></div>'),
                        store.currentSheetIndex == a ? n.push(xe(Jl, {
                            index: a,
                            active: "luckysheet-sheets-item-active",
                            name: store.luckysheetfile[t].name,
                            style: "",
                            colorset: o
                        })) : (store.luckysheetfile[t].hide == 1 ? n.push(xe(Jl, {
                            index: a,
                            active: "",
                            name: store.luckysheetfile[t].name,
                            style: "display:none;",
                            colorset: o
                        })) : n.push(xe(Jl, {
                            index: a,
                            active: "",
                            name: store.luckysheetfile[t].name,
                            style: "",
                            colorset: o
                        })),
                            l = "style='display:none;'"),
                        $("#luckysheet-cell-main").append("<div " + l + ' id="luckysheet-datavisual-selection-set-' + a + '" class="luckysheet-datavisual-selection-set"></div>')
                }
                $("#luckysheet-sheet-container-c").append(n.join("")),
                    e.locationSheet()
            },
            locationSheet: function () {
                let e = $("#luckysheet-sheet-container-c")
                    , n = $("#" + store.container).width()
                    , t = $("#luckysheet-sheet-container-c > div.luckysheet-sheets-item-active").eq(0)
                    , l = 0
                    , a = 0;
                $("#luckysheet-sheet-container-c > div.luckysheet-sheets-item:visible").each(function () {
                    $(this).hasClass("luckysheet-sheets-item-active") && (l = a),
                        a += $(this).outerWidth()
                }),
                    setTimeout(function () {
                        e.scrollLeft(l - 10),
                            settings.showsheetbarConfig.sheet && (a >= n * .7 ? ($("#luckysheet-sheet-area .luckysheet-sheets-scroll").css("display", "inline-block"),
                                $("#luckysheet-sheet-container .docs-sheet-fade-left").show()) : ($("#luckysheet-sheet-area .luckysheet-sheets-scroll").css("display", "none"),
                                    $("#luckysheet-sheet-container .docs-sheet-fade-left").hide()))
                    }, 1)
            },
            copySheet: function (e, n) {
                if (de() || store.allowEdit === false) return;
                formula && formula._dependencyInvalidate && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled() && formula._dependencyInvalidate("copy-sheet");
                lsState.dependentSheets = null;

                let t = this,
                    l = store.luckysheetfile.length,
                    a = t.generateRandomSheetIndex(),
                    o = t.getSheetIndex(e),
                    s = lsDeepCopyObject(store.luckysheetfile[o]); // Deep clone

                let oldIndex = s.index; // Save old sheet index
                s.order = l;
                s.index = a;
                s.name = t.generateCopySheetName(store.luckysheetfile, s.name);

                // 🔹 Inline recursive index replacement
                // (custom fix) only fields that hold a sheet index are replaced; matching any value
                // turned every 0 in the copy (cell values, row/column numbers of selections, merges,
                // chart ranges) into the new sheet id when the copied sheet's index was 0
                const sheetIndexKeys = { index: 1, sheetIndex: 1, dataSheetIndex: 1, pivotDataSheetIndex: 1, i: 1 };
                (function replaceIndex(obj) {
                    if (obj == null) return;
                    if (typeof obj === "object") {
                        for (let key in obj) {
                            if (!obj.hasOwnProperty(key)) continue;
                            let val = obj[key];
                            if (val === oldIndex && sheetIndexKeys[key]) {
                                obj[key] = a; // Replace old with new
                            } else if (typeof val === "object") {
                                replaceIndex(val); // Recurse
                            }
                        }
                    }
                })(s);
                // (custom) charts: rebuilt from the original (the replacement above also hits any
                // number equal to the old index, e.g. row 0 of a chart range when the index is 0),
                // with new ids; ranges on the copied sheet point at the copy
                s.chart = chartHooks.copyCharts(store.luckysheetfile[o], a);

                // Hook before copying
                if (!methods.createHookFunction("sheetCopyBefore", {
                    targetSheet: store.luckysheetfile[o],
                    copySheet: s
                })) return;

                // Tab color
                let u = "";
                if (s.color != null) {
                    u = '<div class="luckysheet-sheets-item-color" style="position:absolute;width:100%;height:3px;bottom:0;left:0;background-color:' + s.color + ';"></div>';
                }

                // Create and insert new sheet tab in UI
                let d = $("#luckysheet-sheets-item" + e);
                $("#luckysheet-sheet-container-c").append(xe(Jl, {
                    index: s.index,
                    active: "",
                    name: s.name,
                    order: s.order,
                    style: "",
                    colorset: u
                }));
                $("#luckysheet-sheets-item" + s.index).insertAfter(d);

                // Insert into sheet list
                store.luckysheetfile.splice(o + 1, 0, s);

                // Update UI
                $("#luckysheet-sheet-area div.luckysheet-sheets-item").removeClass("luckysheet-sheets-item-active");
                $("#luckysheet-sheets-item" + a).addClass("luckysheet-sheets-item-active");
                $("#luckysheet-cell-main").append('<div id="luckysheet-datavisual-selection-set-' + a + '" class="luckysheet-datavisual-selection-set"></div>');

                // Trigger refresh & save
                tl(n);
                server.saveParam("shc", a, { copyindex: e, name: s.name });
                t.changeSheetExec(a, void 0, void 0, true);
                t.reOrderAllSheet();

                // Undo/redo stack
                if (store.clearjfundo) {
                    store.jfredo.push({
                        type: "copySheet",
                        copyindex: e,
                        index: s.index,
                        sheetIndex: s.index
                    });
                } else if (store.jfredo.length > 0) {
                    let f = store.jfredo[store.jfredo.length - 1];
                    if (f.type === "copySheet") {
                        f.index = s.index;
                        f.sheetIndex = s.index;
                    }
                }
            },
            hasSheet: function (e) {
                return !(e == null || (e = this.getSheetIndex(e),
                    e == null))
            },
            createSheetbydata: function (e, n, t = !0) {
                formula && formula._dependencyInvalidate && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled() && formula._dependencyInvalidate("create-sheet");
                lsState.dependentSheets = null;
                let l = this
                    , a = "";
                if (e.color != null && (a = '<div class="luckysheet-sheets-item-color" style=" position: absolute; width: 100%; height: 3px; bottom: 0px; left: 0px; background-color: ' + e.color + ';"></div>'),
                    $("#luckysheet-sheet-container-c").append(xe(Jl, {
                        index: e.index,
                        active: "",
                        name: e.name,
                        order: e.order,
                        style: "",
                        colorset: a
                    })),
                    t) {
                    let o = e.order;
                    o >= store.luckysheetfile.length ? (o = store.luckysheetfile.length - 1,
                        $("#luckysheet-sheets-item" + e.index).insertAfter($("#luckysheet-sheets-item" + store.luckysheetfile[o].index))) : $("#luckysheet-sheets-item" + e.index).insertBefore($("#luckysheet-sheets-item" + store.luckysheetfile[o].index))
                }
                store.luckysheetfile.push(e),
                    $("#luckysheet-sheet-area div.luckysheet-sheets-item").removeClass("luckysheet-sheets-item-active"),
                    $("#luckysheet-sheets-item" + e.index).addClass("luckysheet-sheets-item-active"),
                    $("#luckysheet-cell-main").append('<div id="luckysheet-datavisual-selection-set-' + e.index + '" class="luckysheet-datavisual-selection-set"></div>'),
                    tl(),
                    n != null ? (server.saveParam("shre", null, {
                        reIndex: e.index
                    }),
                        e.hide = 0,
                        server.saveParam("sh", e.index, 0, {
                            op: "show",
                            cur: null
                        })) : server.saveParam("sha", null, e),
                    l.changeSheetExec(e.index, e.isPivotTable, !0),
                    l.reOrderAllSheet()
            },
            deleteSheet: function (e) {
                let n = this;
                formula && formula._dependencyInvalidate && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled() && formula._dependencyInvalidate("delete-sheet");
                lsState.dependentSheets = null;
                if (store.allowEdit === !1)
                    return;
                let t = n.getSheetIndex(e)
                    , l = store.luckysheetfile[t];
                if (!methods.createHookFunction("sheetDeleteBefore", {
                    sheet: l
                }))
                    return;
                n.setSheetHide(e, !0),
                    $("#luckysheet-sheets-item" + e).remove(),
                    $("#luckysheet-datavisual-selection-set-" + e).remove();
                let a = store.luckysheetfile.splice(t, 1);
                window.__cfComputeCache = {};
                window.__cfComputeDirty = {};
		window._cfReinitCacheVars && window._cfReinitCacheVars();
                n.reOrderAllSheet(),
                    server.saveParam("shd", null, {
                        deleIndex: e
                    }),
                    store.clearjfundo && (a[0].type = "deleteSheet",
                        store.jfredo.push(a[0])),
                    methods.createHookFunction("sheetDeleteAfter", {
                        sheet: l
                    })
            },
            nulldata: null,
            getGridData: function (e) {
                let n = [];
                for (let t = 0; t < e.length; t++)
                    for (let l = 0; l < e[0].length; l++)
                        e[t][l] != null && n.push({
                            r: t,
                            c: l,
                            v: e[t][l]
                        });
                return n
            },
            buildGridData: function (e) {
                let n = e.row == null ? store.defaultrowNum : e.row
                    , t = e.column == null ? store.defaultcolumnNum : e.column
                    , l = e.data && e.data.length > 0 ? e.data : il([], n, t)
                    , a = e.celldata;
                if (e.data && e.data.length > 0)
                    for (let o = 0; o < l.length; o++)
                        for (let s = 0; s < l[0].length; s++)
                            setCellValue(o, s, l, l[o][s]);
                else if (a && a.length > 0)
                    for (let o = 0; o < a.length; o++) {
                        let s = a[o]
                            , u = s.r
                            , d = s.c
                            , f = s.v;
                        u >= l.length && (l = il(l, u - l.length + 1, 0)),
                            d >= l[0].length && (l = il(l, 0, d - l[0].length + 1)),
                            setCellValue(u, d, l, f)
                    }
                return settings.autoFormatw = !1,
                    settings.accuracy = void 0,
                    l
            },
            cutGridData: function (e) {
                let n = 0;
                for (let t = e.length - 1; t >= 0; t--) {
                    let l = !0;
                    for (let a = 0; a < e[0].length; a++) {
                        let o = Oe(t, a);
                        if (o != null && $.trim(o).length > 0) {
                            l = !1;
                            break
                        }
                    }
                    if (l)
                        n = t;
                    else
                        break
                }
                return e.slice(0, n)
            },
            addGridData: function (e, n, t) {
                let l = il([], n, t);
                if (e != null)
                    for (let a = 0; a < e.length; a++) {
                        let o = e[a]
                            , s = o.r
                            , u = o.c
                            , d = o.v;
                        s >= l.length && (l = il(l, s - l.length + 1, 0)),
                            u >= l[0].length && (l = il(l, 0, u - l[0].length + 1)),
                            setCellValue(s, u, l, d)
                    }
                return l
            },
            sheetParamRestore: function (e, n) {
                if (store.luckysheet_select_save = e.luckysheet_select_save,
                    (store.luckysheet_select_save == null || store.luckysheet_select_save.length == 0) && (n[0] != null && n[0][0] != null && n[0][0].mc != null ? store.luckysheet_select_save = [{
                        row: [0, n[0][0].mc.rs - 1],
                        column: [0, n[0][0].mc.cs - 1]
                    }] : store.luckysheet_select_save = [{
                        row: [0, 0],
                        column: [0, 0]
                    }]),
                    store.luckysheet_selection_range = e.luckysheet_selection_range == null ? [] : e.luckysheet_selection_range,
                    store.config = e.config == null ? {} : e.config,
                    store.zoomRatio = e.zoomRatio == null ? 1 : e.zoomRatio,
                    e.defaultRowHeight != null ? store.defaultrowlen = parseFloat(e.defaultRowHeight) : store.defaultrowlen = settings.defaultRowHeight,
                    e.defaultColWidth != null ? store.defaultcollen = parseFloat(e.defaultColWidth) : store.defaultcollen = settings.defaultColWidth,
                    e.showGridLines != null) {
                    let t = e.showGridLines;
                    t == 0 || t == !1 ? store.showGridLines = !1 : store.showGridLines = !0
                } else
                    store.showGridLines = !0
            },
            initialjfFile: function (e, n) {
                let t = this;
                t.getCurSheet();
                let l = store.luckysheetfile[t.getSheetIndex(store.currentSheetIndex)];
                t.nulldata = il([], store.defaultrowNum, store.defaultcolumnNum);
                let a = t.buildGridData(l)
                    , o = [];
                l.jfgird_select_save = l.jfgird_select_save || [],
                    l.jfgird_select_save.forEach(m => o.push({
                        row: m.row,
                        column: m.column
                    })),
                    l.luckysheet_select_save = o,
                    this.sheetParamRestore(l, a);
                let s = store.luckysheet_select_save[0].row[1]
                    , u = store.luckysheet_select_save[0].column[1];
                if (store.luckysheet_select_save.length > 1)
                    for (let m = 0; m < store.luckysheet_select_save.length; m++)
                        store.luckysheet_select_save[m].row[1] > s && (s = store.luckysheet_select_save[m].row[1]),
                            store.luckysheet_select_save[m].column[1] > u && (u = store.luckysheet_select_save[m].column[1]);
                be.fontInitial(store.fontList),
                    l.data = a;
                let d = a.length;
                s > d - 1 && (d = s + 1);
                let f = a[0].length;
                u > f - 1 && (f = u + 1),
                    typeof settings.beforeCreateDom == "function" && settings.beforeCreateDom(luckysheet),
                    typeof settings.workbookCreateBefore == "function" && settings.workbookCreateBefore(luckysheet),
                    vc(f, d, a, e, n),
                    setTimeout(function () {
                        tooltip.createHoverTip("#luckysheet_info_detail", ".luckysheet_info_detail_back, .luckysheet_info_detail_input, .luckysheet_info_detail_update"),
                            tooltip.createHoverTip("#luckysheet-wa-editor", ".luckysheet-toolbar-menu-button, .luckysheet-toolbar-button, .luckysheet-toolbar-combo-button"),
                            store.luckysheetTableContentHW = [$("#luckysheet-cell-main").width() + store.rowHeaderWidth - store.cellMainSrollBarSize, $("#luckysheet-cell-main").height() + store.columnHeaderHeight - store.cellMainSrollBarSize],
                            $("#luckysheetTableContent, #luckysheetTableContentF").attr({
                                width: Math.ceil(store.luckysheetTableContentHW[0] * store.devicePixelRatio),
                                height: Math.ceil(store.luckysheetTableContentHW[1] * store.devicePixelRatio)
                            }).css({
                                width: store.luckysheetTableContentHW[0],
                                height: store.luckysheetTableContentHW[1]
                            }).get(0).getContext("2d");
                        let m = getLocale().info
                            , y = server.gridKey + "__qkcache"
                            , v = function () {
                                l.load = "1",
                                    t.createSheet();
                                let k = function () {
                                    t.mergeCalculation(l.index),
                                        t.setSheetParam(!1),
                                        t.storeSheetParam(),
                                        t.restoreselect(),
                                        t.CacheNotLoadControll = [],
                                        t.restoreCache(),
                                        formula.execFunctionGroupForceChanged(settings.forceCalculation),
                                        (settings.enableDependencyIndexOptimization !== false) && formula._dependencyWarmUp && formula._dependencyWarmUp(),
                                        t.restoreSheetAll(store.currentSheetIndex),
                                        $("#luckysheet_info_detail_save").html(m.detailSave),
                                        l.isPivotTable ? store.luckysheetcurrentisPivotTable = !0 : (store.luckysheetcurrentisPivotTable = !1,
                                            $("#luckysheet-modal-dialog-slider-pivot").hide()),
                                        lf(),
                                        $t(),
                                        l.scrollLeft != null && l.scrollLeft > 0 ? $("#luckysheet-scrollbar-x").scrollLeft(l.scrollLeft) : $("#luckysheet-scrollbar-x").scrollLeft(0),
                                        l.scrollTop != null && l.scrollTop > 0 ? $("#luckysheet-scrollbar-y").scrollTop(l.scrollTop) : $("#luckysheet-scrollbar-y").scrollTop(0),
                                        Do(store.asyncLoad, "core"),
                                        settings.pointEdit ? setTimeout(function () {
                                            store.loadingObj.close()
                                        }, 0) : setTimeout(function () {
                                            store.loadingObj.close()
                                        }, 500)
                                }
                                    , b = server.loadSheetUrl;
                                if (b == "")
                                    t.loadOtherFile(l),
                                        k();
                                else {
                                    let w = t.checkLoadSheetIndex(l)
                                        , x = [];
                                    for (let C = 0; C < w.length; C++) {
                                        let S = w[C];
                                        S != l.index && x.push(S)
                                    }
                                    if (x.length === 0) {
                                        k();
                                        return
                                    }
                                    $.post(b, {
                                        gridKey: server.gridKey,
                                        index: x.join(",")
                                    }, function (C) {
                                        let S = new Function("return " + C)();
                                        for (let _ in S) {
                                            if (_ == l.index)
                                                continue;
                                            let T = store.luckysheetfile[t.getSheetIndex(_)];
                                            (T.load == null || T.load == "0") && (T.celldata = S[_.toString()],
                                                T.data = t.buildGridData(T),
                                                T.load = "1")
                                        }
                                        k()
                                    })
                                }
                            };
                        try {
                            localforage.getItem(y).then(function (k) {
                                k != null && (t.CacheNotLoadControll = k),
                                    server.clearcachelocaldata(function () {
                                        v()
                                    })
                            })
                        } catch (k) {
                            v(),
                                console.log("\u7F13\u5B58\u64CD\u4F5C\u5931\u8D25")
                        }
                    }, 1)
            },
            storeSheetParam: function () {
                let e = this.getSheetIndex(store.currentSheetIndex)
                    , n = store.luckysheetfile[e];
                n.config = store.config,
                    n.visibledatarow = store.visibledatarow,
                    n.visibledatacolumn = store.visibledatacolumn,
                    n.ch_width = store.ch_width,
                    n.rh_height = store.rh_height,
                    n.luckysheet_select_save = lsDeepCopyArray(store.luckysheet_select_save),
                    n.luckysheet_selection_range = lsDeepCopyArray(store.luckysheet_selection_range),
                    $("#luckysheet-scrollbar-x")[0].scrollWidth > $("#luckysheet-scrollbar-x")[0].offsetWidth && (n.scrollLeft = $("#luckysheet-scrollbar-x").scrollLeft()),
                    $("#luckysheet-scrollbar-y")[0].scrollHeight > $("#luckysheet-scrollbar-y")[0].offsetHeight && (n.scrollTop = $("#luckysheet-scrollbar-y").scrollTop()),
                    n.zoomRatio = store.zoomRatio
            },
            setSheetParam: function (e = !0) {
                let n = this.getSheetIndex(store.currentSheetIndex)
                    , t = store.luckysheetfile[n];
                store.flowdata = t.data,
                    editor.webWorkerFlowDataCache(store.flowdata),
                    formula.execFunctionGlobalData = null,
                    lsState.compiledFormulas && lsState.compiledFormulas.clear(),
                    lsState.cellDataCache = null,
                    lsState.vlookupCache = {},
                    lsState.xlookupCache = {},
                    this.sheetParamRestore(t, store.flowdata),
                    t.freezen == null ? (freeze.freezenhorizontaldata = null,
                        freeze.freezenverticaldata = null) : (freeze.freezenhorizontaldata = t.freezen.horizontal == null ? null : t.freezen.horizontal.freezenhorizontaldata,
                            freeze.freezenverticaldata = t.freezen.vertical == null ? null : t.freezen.vertical.freezenverticaldata),
                    e && gn(store.flowdata.length, store.flowdata[0].length),
                    Ve.buildAllPs(store.flowdata),
                    Re.currentImgId = null,
                    Re.images = t.images,
                    Re.allImagesShow(),
                    Re.init(),
                    chartHooks.showSheet(store.currentSheetIndex),
                    outlineHooks.showSheet(store.currentSheetIndex),
                    dataVerificationCtrl.dataVerification = t.dataVerification,
                    dataVerificationCtrl.init(),
                    Cl.hyperlink = t.hyperlink,
                    Cl.init(),
                    Dl(t.filter_select, t.filter)
            },
            restoreselect: function () {
                let e = this.getSheetIndex(store.currentSheetIndex)
                    , n = store.luckysheetfile[e];
                showSelectionHighlight(!0),
                    Lt(),
                    n.scrollLeft != null && n.scrollLeft > 0 ? $("#luckysheet-scrollbar-x").scrollLeft(n.scrollLeft) : $("#luckysheet-scrollbar-x").scrollLeft(0),
                    n.scrollTop != null && n.scrollTop > 0 ? $("#luckysheet-scrollbar-y").scrollTop(n.scrollTop) : $("#luckysheet-scrollbar-y").scrollTop(0)
            },
            storeSheetParamALL: function () {
                let e = this;
                e.storeSheetParam();
                let n = e.getSheetIndex(store.currentSheetIndex);
                store.luckysheetfile[n].data = store.flowdata,
                    store.luckysheetfile[n].config = lsDeepCopyObject(store.config)
            },
            mergeCalculationSheet: {},
            mergeCalculation: function (e) {
                let n = store.luckysheetfile[this.getSheetIndex(e)]
                    , t = n.config
                    , l = n.data;
                if (t == null)
                    return;
                let a = t.merge;
                if (!(a == null || e in this.mergeCalculationSheet || n.autoCalculationMerge === !1)) {
                    this.mergeCalculationSheet[e] = 1;
                    for (let o in a) {
                        let s = parseInt(o.substr(0, o.indexOf("_")))
                            , u = parseInt(o.substr(o.indexOf("_") + 1))
                            , d = a[o];
                        l[s][u] == null && (l[s][u] = {}),
                            l[s][u].mc = {
                                r: s,
                                c: u,
                                rs: d.rs,
                                cs: d.cs
                            };
                        for (let f = s; f < s + d.rs; f++)
                            for (let m = u; m < u + d.cs; m++)
                                f == s && m == u || (l[f][m] == null && (l[f][m] = {}),
                                    l[f][m].mc = {
                                        r: s,
                                        c: u
                                    })
                    }
                }
            },
            loadOtherFile: function (e) {
                let n = this;
                for (let t = 0; t < store.luckysheetfile.length; t++) {
                    let l = store.luckysheetfile[t];
                    l.index != e.index && (l.load == null || l.load == "0") && (l.data = n.buildGridData(l),
                        l.load = "1")
                }
            },
            changeSheet: function (e, n, t, l) {
                if (de())
                    return;
                let a = this;
                if (e == store.currentSheetIndex)
                    return;
                let _prevSheet = store.currentSheetIndex;
                server.allowUpdate && ($("#luckysheet-cell-main #luckysheet-multipleRange-show").empty(),
                    server.multipleIndex = 0);
                let o = store.luckysheetfile[a.getSheetIndex(e)];
                if (t && methods.createHookFunction("sheetCreateAfter", {
                    sheet: o
                }),
                    l && methods.createHookFunction("sheetCopyAfter", {
                        sheet: o
                    }),
                    methods.createHookFunction("sheetActivate", e, n, t),
                    $("#luckysheet-filter-selected-sheet" + store.currentSheetIndex + ", #luckysheet-filter-options-sheet" + store.currentSheetIndex).hide(),
                    $("#luckysheet-filter-selected-sheet" + e + ", #luckysheet-filter-options-sheet" + e).show(),
                    window.luckysheetCurrentIndex = e,
                    a.storeSheetParamALL(),
                    a.setCurSheet(e),
                    o.isPivotTable ? (store.luckysheetcurrentisPivotTable = !0,
                        n || Be.changePivotTable(e)) : (store.luckysheetcurrentisPivotTable = !1,
                            $("#luckysheet-modal-dialog-slider-pivot").hide(),
                            $t(!1),
                            this.refreshAllPivotTable(_prevSheet)),
                    o.load != null) {
                    let u = a.buildGridData(o);
                    o.data = u,
                        a.mergeCalculation(e),
                        a.setSheetParam(!0),
                        a.showSheet(),
                        setTimeout(function () {
                            formula.execFunctionGroupForce(!0),
                                redrawGrid(),
                                server.saveParam("shs", null, store.currentSheetIndex)
                        }, 1)
                } else {
                    let u = server.loadSheetUrl;
                    if (u == "" || store.luckysheetcurrentisPivotTable || !!t) {
                        let d = a.buildGridData(o);
                        o.data = d,
                            o.load = "1",
                            a.mergeCalculation(e),
                            a.setSheetParam(),
                            a.showSheet(),
                            setTimeout(function () {
                                a.restoreCache(),
                                    formula.execFunctionGroupForce(settings.forceCalculation),
                                    a.restoreSheetAll(store.currentSheetIndex),
                                    redrawGrid()
                            }, 1),
                            server.saveParam("shs", null, store.currentSheetIndex)
                    } else {
                        $("#luckysheet-grid-window-1").append(Fr());
                        let d = a.checkLoadSheetIndex(o);
                        $.post(u, {
                            gridKey: server.gridKey,
                            index: d.join(",")
                        }, function (f) {
                            let m = new Function("return " + f)();
                            o.celldata = m[e.toString()];
                            let g = a.buildGridData(o);
                            setTimeout(function () {
                                store.loadingObj.close()
                            }, 500);
                            for (let y in m) {
                                if (y == e)
                                    continue;
                                let v = store.luckysheetfile[a.getSheetIndex(y)];
                                (v.load == null || v.load == "0") && (v.celldata = m[y.toString()],
                                    v.data = a.buildGridData(v),
                                    v.load = "1")
                            }
                            o.data = g,
                                o.load = "1",
                                a.mergeCalculation(e),
                                a.setSheetParam(),
                                a.showSheet(),
                                setTimeout(function () {
                                    a.restoreCache(),
                                        formula.execFunctionGroupForce(settings.forceCalculation),
                                        a.restoreSheetAll(store.currentSheetIndex),
                                        redrawGrid()
                                }, 1),
                                server.saveParam("shs", null, store.currentSheetIndex)
                        })
                    }
                }
                $("#luckysheet-cell-main .luckysheet-datavisual-selection-set").hide(),
                    $("#luckysheet-datavisual-selection-set-" + e).show(),
                    formula.hideButton(),
                    Ic(e),
                    freeze.initialFreezen(e),
                    a.restoreselect(),
                    rc(o)
            },
            // (custom) after leaving sheet e, recomputes the pivot tables that read it (all when e is
            // not given). It used to recompute every pivot on every switch, and crashed on a pivot
            // with a filter (_this) or with no fields (v[0].length), which broke switching sheets.
            refreshAllPivotTable: function (e) {
                store.luckysheetfile.forEach(n => {
                    if (!n.isPivotTable || n.index == store.currentSheetIndex)
                        return;
                    let pt = Be.parseConfig(n.pivotTable);
                    (e == null || pt == null || pt.pivotDataSheetIndex == null || pt.pivotDataSheetIndex == e) && this.refreshPivotTableByFile(n)
                }
                )
            },
            refreshPivotTableByFile: function (e) {
                Be.refreshFile(e)
            },
            checkLoadSheetIndexToDataIndex: {},
            checkLoadSheetIndex: function (e) {
                let n = formula.getAllFunctionGroup()
                    , t = e.chart
                    , l = e.pivotTable
                    , a = []
                    , o = {};
                if (e.index in this.checkLoadSheetIndexToDataIndex)
                    return [];
                if (a.push(e.index),
                    o[e.index.toString()] = 1,
                    this.checkLoadSheetIndexToDataIndex[e.index] = 1,
                    n != null) {
                    let s = {};
                    for (let u = 0; u < n.length; u++) {
                        let d = n[u]
                            , f = d.index
                            , m = getCellFormula(d.r, d.c, f);
                        if (m == null) {
                            let g = store.luckysheetfile[this.getSheetIndex(f)];
                            if (g.data = this.buildGridData(g),
                                m = getCellFormula(d.r, d.c, f),
                                m == null)
                                continue
                        }
                        if (m.indexOf("!") == -1)
                            formula.addToSheetIndexList(m, f);
                        else if (formula.formulaContainSheetList != null && formula.formulaContainSheetList[m] != null)
                            for (let g in formula.formulaContainSheetList[m])
                                s[g] = 1;
                        else
                            formula.functionParser(m, g => {
                                if (formula.addToCellList(m, g),
                                    g.indexOf("!") > -1) {
                                    let y = g.substr(0, g.indexOf("!"))
                                        , v = this.getSheetByName(y);
                                    if (v != null) {
                                        let k = v.index;
                                        s[k] = 1,
                                            formula.addToSheetIndexList(m, k)
                                    }
                                }
                            }
                            ),
                                formula.formulaContainSheetList[m] == null && formula.addToSheetIndexList(m, f);
                        f != null
                    }
                    for (let u in s) {
                        let d = u;
                        o[d.toString()] == null && (a.push(d),
                            o[d.toString()] = 1,
                            this.checkLoadSheetIndexToDataIndex[d] = 1)
                    }
                }
                if (t != null)
                    for (let s = 0; s < t.length; s++) {
                        let d = t[s].dataSheetIndex;
                        d != null && o[d.toString()] == null && (a.push(d),
                            o[d.toString()] = 1)
                    }
                if (l != null) {
                    let s = l.pivotDataSheetIndex;
                    s != null && o[s.toString()] == null && (a.push(s),
                        o[s.toString()] = 1)
                }
                return a
            },
            showSheet: function () {
                $("#luckysheet-cell-flow_0").css({
                    width: store.ch_width,
                    top: "-1px"
                }),
                    $("#luckysheet-sheettable_0").css({
                        width: store.ch_width - 1,
                        height: store.rh_height
                    }),
                    $("#luckysheetrowHeader_0").css("height", store.rh_height),
                    $("#luckysheet-cols-h-cells_0").css("width", store.ch_width),
                    $("#luckysheet-scrollbar-x div").width(store.ch_width),
                    $("#luckysheet-scrollbar-y div").height(store.rh_height + store.columnHeaderHeight - store.cellMainSrollBarSize - 3);
                let e = this.getSheetIndex(store.currentSheetIndex)
                    , n = store.luckysheetfile[e];
                store.scrollRefreshSwitch = !1,
                    n.scrollLeft != null && n.scrollLeft > 0 ? $("#luckysheet-scrollbar-x").scrollLeft(n.scrollLeft) : $("#luckysheet-scrollbar-x").scrollLeft(0),
                    n.scrollTop != null && n.scrollTop > 0 ? $("#luckysheet-scrollbar-y").scrollTop(n.scrollTop) : $("#luckysheet-scrollbar-y").scrollTop(0),
                    setTimeout(() => {
                        store.scrollRefreshSwitch = !0
                    }
                        , 0),
                    ar(store.zoomRatio)
            },
            setCurSheet: function (e) {
                for (let n = 0; n < store.luckysheetfile.length; n++)
                    store.luckysheetfile[n].index == e ? store.luckysheetfile[n].status = 1 : store.luckysheetfile[n].status = 0;
                store.currentSheetIndex = e
            },
            getSheetIndex: function (e) {
                for (let n = 0; n < store.luckysheetfile.length; n++)
                    if (store.luckysheetfile[n].index == e)
                        return n;
                return null
            },
            changeSheetExec: function (e, n, t, l) {
                let a = $("#luckysheet-sheets-item" + e);
                lsState.cellDataCache = null,
                    $("#luckysheet-sheet-area div.luckysheet-sheets-item").removeClass("luckysheet-sheets-item-active"),
                    a.addClass("luckysheet-sheets-item-active").show(),
                    tl(),
                    this.changeSheet(e, n, t, l),
                    $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide(),
                    formula.rangestart && formula.createRangeHightlight(),
                    this.sheetBarShowAndHide(e)
            },
            sheetArrowShowAndHide() {
                let e = $("#luckysheet-sheet-container-c");
                if (!!e.length) {
                    var n = e[0].scrollWidth
                        , t = Math.ceil(e.width());
                    n > t ? settings.showsheetbarConfig.sheet && ($("#luckysheet-sheet-area .luckysheet-sheets-scroll").css("display", "inline-block"),
                        $("#luckysheet-sheet-container .docs-sheet-fade-left").show()) : ($("#luckysheet-sheet-area .luckysheet-sheets-scroll").css("display", "none"),
                            $("#luckysheet-sheet-container .docs-sheet-fade-left").hide())
                }
            },
            sheetBarShowAndHide(e) {
                let n = $("#luckysheet-sheet-container-c");
                if (e != null) {
                    let o = $("#luckysheet-sheets-item" + e);
                    if (o.length) {
                        let paddingLeft = parseInt(n.css('paddingLeft')) || 0;
                        n.scrollLeft(o[0].offsetLeft - paddingLeft);
                    }
                }
                let t = n.width()
                    , l = n[0].scrollWidth
                    , a = n.scrollLeft();
                a <= 0 ? $("#luckysheet-sheet-container .docs-sheet-fade-left").hide() : $("#luckysheet-sheet-container .docs-sheet-fade-left").show(),
                    t + a >= l ? $("#luckysheet-sheet-container .docs-sheet-fade-right").hide() : $("#luckysheet-sheet-container .docs-sheet-fade-right").show()
            },
            delChart: function (e, n) {
                let t = this.getSheetIndex(n)
                    , l = store.luckysheetfile[t];
                if (l.chart == null)
                    l.chart = [];
                else
                    for (let a = 0; a < l.chart.length; a++)
                        if (l.chart[a].chart_id == e) {
                            store.luckysheetfile[t].chart.splice(a, 1);
                            break
                        }
            },
            saveChart: function (e) {
                let n = this.getSheetIndex(e.sheetIndex)
                    , t = store.luckysheetfile[n];
                if (t.chart == null)
                    t.chart = [],
                        t.chart.push(e);
                else {
                    for (let l = 0; l < t.chart.length; l++)
                        if (t.chart[l].chart_id == e.chart_id) {
                            let a = lsDeepCopyObject(t.chart[l]);
                            t.chart[l] = lsDeepCopyObject(a, e);
                            return
                        }
                    t.chart.push(e)
                }
            },
            getChart: function (e, n) {
                let t = this.getSheetIndex(e)
                    , l = store.luckysheetfile[t];
                if (l.chart == null)
                    return null;
                for (let a = 0; a < l.chart.length; a++)
                    if (l.chart[a].chart_id == n)
                        return l.chart[a];
                return null
            },
            getRangetxt: function (e, n, t) {
                let l = "";
                t == null && (t = store.currentSheetIndex),
                    e != t && (l = store.luckysheetfile[this.getSheetIndex(e)].name + "!");
                let a = n.row[0]
                    , o = n.row[1]
                    , s = n.column[0]
                    , u = n.column[1];
                return a == null && o == null ? l + columnIndexToLetters(s) + ":" + columnIndexToLetters(u) : s == null && u == null ? l + (a + 1) + ":" + (o + 1) : s == u && a == o ? l + columnIndexToLetters(s) + (a + 1) : l + columnIndexToLetters(s) + (a + 1) + ":" + columnIndexToLetters(u) + (o + 1)
            },
            getSheetName: function (e) {
                return e == null && (e = store.currentSheetIndex),
                    store.luckysheetfile[this.getSheetIndex(e)].name
            },
            getSheetMerge: function () {
                return store.config.merge == null ? null : store.config.merge
            },
            getSheetData: function (e) {
                return e == null && (e = store.currentSheetIndex),
                    store.luckysheetfile[this.getSheetIndex(e)].data
            },
            getSheetConfig: function (e) {
                let n = this;
                return e == null && (e = store.currentSheetIndex),
                    store.luckysheetfile[n.getSheetIndex(e)].config == null && (store.luckysheetfile[n.getSheetIndex(e)].config = {}),
                    store.luckysheetfile[n.getSheetIndex(e)].config
            },
            restoreFilter: function (e) {
                let n = this.getSheetIndex(e)
                    , t = store.luckysheetfile[n];
                if (typeOf(t.filter_select) == "string" && (t.filter_select = JSON.parse(t.filter_select)),
                    t.filter_select == null || t.filter_select.row == null || t.filter_select.column == null)
                    return;
                Dl(t.filter_select),
                    typeOf(t.filter) != "object" && t.filter != null && typeOf(t.filter) == "string" && (t.filter = JSON.parse(t.filter));
                let l = {};
                t.config != null && t.config.rowhidden != null && (l = t.config.rowhidden),
                    $("#luckysheet-filter-options-sheet" + e + " .luckysheet-filter-options").each(function (a) {
                        if (t.filter == null)
                            return !1;
                        let o = $(this)
                            , s = t.filter[a];
                        if (s == null)
                            return !0;
                        typeOf(s) != "object" && (s = JSON.parse(s)),
                            zn(o, s.optionstate, s.rowhidden, s.caljs, !1, s.st_r, s.ed_r, s.cindex, s.st_c, s.ed_c),
                            l = $.extend(!0, l, s.rowhidden)
                    }),
                    t.config == null && (t.config = {}),
                    t.config.rowhidden = l,
                    store.config = t.config,
                    Ct(store.flowdata.length, store.flowdata[0].length, !1)
            },
            restorePivot: function (e) {
                let n = this.getSheetIndex(e);
                !store.luckysheetfile[n].isPivotTable || (Be.getCellData(e),
                    Be.initialPivotManage(!0),
                    Be.refreshPivotTable(!1))
            },
            restoreSheetAll: function (e) {
                let n = this;
                n.restorePivot(e),
                    n.restoreFilter(e),
                    n.restoreFreezen(e)
            },
            restoreFreezen: function (e) {
                freeze.initialFreezen(e)
            },
            restoreCache: function () {
                let e = this
                    , n = e.CacheNotLoadControll;
                if (e.CacheNotLoadControll = [],
                    n.length != 0)
                    for (let t = 0; t < n.length; t++) {
                        let l = n[t];
                        e.execCache(l)
                    }
            },
            CacheNotLoadControll: [],
            execCache: function (e) {
                let n = this
                    , t = e.t
                    , l = e.i
                    , a = e.v
                    , o = store.luckysheetfile[n.getSheetIndex(l)];
                if (t == "sha")
                    store.luckysheetfile.push(a);
                else if (t == "shc") {
                    let s = lsDeepCopyObject(store.luckysheetfile[n.getSheetIndex(a.copyindex)]);
                    s.index = l,
                        store.luckysheetfile.push(s)
                } else if (t == "shd")
                    store.luckysheetfile.splice(a.deleIndex, 1);
                else if (t == "shr")
                    for (let s in a)
                        store.luckysheetfile[n.getSheetIndex(s)].order = a[s];
                if ((o == null || o.load != "1") && !(t in {
                    sha: 0,
                    shc: 0,
                    shd: 0,
                    shr: 0
                })) {
                    n.CacheNotLoadControll.push(e);
                    return
                }
                if (t == "v") {
                    let s = e.r
                        , u = e.c
                        , d = e.v
                        , f = n.getSheetData(l);
                    o.data[s][u] = d
                } else if (t == "fc") {
                    let s = e.op
                        , u = e.pos;
                    typeOf(a) != "object" && (a = new Function("return " + a)());
                    let d = a.r
                        , f = a.c;
                    s == "del" ? formula.delFunctionGroup(d, f, l) : formula.insertUpdateFunctionGroup(d, f, l)
                } else if (t == "cg") {
                    let s = a
                        , u = e.k
                        , d = n.getSheetConfig(l);
                    u in d || (d[u] = {});
                    for (let f in s)
                        d[u][f] = s[f];
                    store.config = d
                } else if (t == "f") {
                    let s = a
                        , u = e.op
                        , d = e.pos
                        , f = o.filter;
                    f == null && (f = {}),
                        u == "upOrAdd" ? f[d] = s : u == "del" && delete f[d]
                } else if (t == "fsc")
                    o.filter = null,
                        o.filter_select = null;
                else if (t == "fsr") {
                    let s = a;
                    o.filter = s.filter,
                        o.filter_select = s.filter_select
                } else if (t == "sh") {
                    let s = e.op
                        , u = e.cur
                        , d = a;
                    if (s == "hide")
                        o.status = 0,
                            store.luckysheetfile[n.getSheetIndex(u)].status = 1;
                    else if (s == "show") {
                        for (let f = 0; f < store.luckysheetfile.length; f++)
                            store.luckysheetfile[f].status = 0;
                        o.status = 1
                    }
                } else if (t == "all") {
                    let s = e.k;
                    e.s && typeOf(a) != "object" ? o[s] = JSON.stringify(a) : o[s] = a
                } else if (t == "c") {
                    let s = e.op
                        , u = e.cid;
                    if (s == "add")
                        o.chart.push(a);
                    else if (s == "xy" || s == "wh" || s == "update") {
                        for (let d = 0; d < o.chart.length; d++)
                            if (o.chart[d].chart_id == u) {
                                for (let f in o.chart[d])
                                    for (let m in a)
                                        f == m && (o.chart[d][f] = a[m]);
                                return
                            }
                    } else if (s == "del") {
                        for (let d = 0; d < o.chart.length; d++)
                            if (o.chart[d].chart_id == u) {
                                o.chart.splice(d, 1);
                                return
                            }
                    }
                } else if (t == "drc") {
                    let s = e.rc
                        , u = a.index
                        , d = a.len
                        , f = o.celldata;
                    if (s == "r") {
                        for (let k = 0; f.length == 0; k++) {
                            let b = f[k];
                            b.r >= u && b.r < u + d ? delete f[k] : b.r >= u + d && (b.r -= d)
                        }
                        o.row -= d
                    } else {
                        for (let k = 0; f.length == 0; k++) {
                            let b = f[k];
                            b.c >= u && b.c < u + d ? delete f[k] : b.c >= u + d && (b.c -= d)
                        }
                        o.column -= d
                    }
                    let m = [];
                    for (let k = 0; k < f.length; k++)
                        f[k] != null && m.push(f[k]);
                    o.celldata = m;
                    let g, y, v;
                    s == "r" ? g = "row" : g = "column",
                        y = u,
                        v = u + d - 1,
                        On(g, y, v, !0)
                } else if (t == "arc") {
                    let s = e.rc
                        , u = a.index
                        , d = a.len
                        , f = o.celldata;
                    if (s == "r") {
                        for (let g = 0; g < f.length; g++) {
                            let y = f[g];
                            y.r > u && (y.r += d)
                        }
                        o.row += d
                    } else {
                        for (let g = 0; g < f.length; g++) {
                            let y = f[g];
                            y.c > u && (y.c += d)
                        }
                        o.column += d
                    }
                    let m;
                    s == "r" ? m = "row" : m = "column",
                        Sr(m, u, d, !0)
                } else
                    t == "na" ? server.saveParam("na", null, a) : t == "thumb" && setTimeout(function () {
                        n.imageRequest()
                    }, 2e3)
            }
        },
            sheetManage = Dp
    }
    );

export { gl, sheetManage };
