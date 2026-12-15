import { lazyInit } from "./000-runtime-header.js";
import { outlineHooks } from "../engine/outline-hooks.js";
import { Ze, store } from "./002-Ze.store.js";
import { Mt, de, isRealNull } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Fr, jt } from "./012-jt.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { Kt, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { dr, yl } from "./033-dr.js";
import { Al, generateCellValue, mt } from "./038-Al.js";
import { Ea, Fa } from "./041-Ea.js";
import { Na, Zt } from "./042-Na.alternate-format.js";
import { Ln, Pa } from "./043-Pa.js";
import { It, _l } from "./055-_l.js";
import { bo, ia } from "./056-ia.js";
import { sortRows } from "../engine/sort-rows.js";
import { Ct, Gt, refreshGrid } from "./063-Gt.refresh-undo.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { $e, mr } from "./067-mr.condition-format.js";
import { Hr, tl } from "./069-Hr.js";
import { Xt, showSelectionHighlight } from "./093-Xt.js";
import { be, nl } from "./098-nl.menu-button.js";
import { En, ht, sn } from "./099-ht.js";

    function zn(e, n, t, l, a, o, s, u, d, f) {
        if (n ? (e.addClass("luckysheet-filter-options-active").data("rowhidden", JSON.stringify(t)).data("caljs", JSON.stringify(l)).html('<i class="fa fa-filter luckysheet-mousedown-cancel" aria-hidden="true"></i>'),
            l != null && (e.data("byconditionvalue", l.value).data("byconditiontype", l.type).data("byconditiontext", l.text),
                l.value1 != null && e.data("byconditionvalue1", l.value1),
                l.value2 != null && e.data("byconditionvalue2", l.value2))) : (e.removeClass("luckysheet-filter-options-active").data("rowhidden", "").data("caljs", "").html('<i class="fa fa-caret-down luckysheet-mousedown-cancel" aria-hidden="true"></i>'),
                    e.data("byconditionvalue", "null").data("byconditiontype", "0").data("byconditiontext", "\u65E0").data("byconditionvalue1", "").data("byconditionvalue2", "")),
            a) {
            let m = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
            if (m.filter == null && (m.filter = {}),
                n) {
                let g = {
                    caljs: l,
                    rowhidden: t,
                    optionstate: n,
                    str: o,
                    edr: s,
                    cindex: u,
                    stc: d,
                    edc: f
                };
                m.filter[u - d] = g
            } else
                delete m.filter[u - d];
            server.saveParam("all", store.currentSheetIndex, m.filter, {
                k: "filter"
            })
        }
    }
    function Jd(e, n, t, l, a, o) {
        let s = editor.deepCopyFlowData(store.flowdata);
        e = e + 1;
        let u = !1
            , d = [];
        for (let m = e; m <= t; m++) {
            let g = [];
            for (let y = n; y <= l; y++) {
                if (s[m][y] != null && s[m][y].mc != null) {
                    u = !0;
                    break
                }
                g.push(s[m][y])
            }
            d.push(g)
        }
        if (u) {
            let m = getLocale().filter;
            de() ? alert(m.mergeError) : tooltip.info(m.mergeError, "");
            return
        }
        d = sortRows(d, [{ i: a - n, asc: o }]);
        for (let m = e; m <= t; m++)
            for (let g = n; g <= l; g++)
                s[m][g] = d[m - e][g - n];
        let f = {};
        if (store.config.rowlen != null) {
            let m = lsDeepCopyObject(store.config);
            m = yl(s, e, t, m),
                f = {
                    cfg: m,
                    RowlChange: !0
                }
        }
        refreshGrid(s, [{
            row: [e, t],
            column: [n, l]
        }], f)
    }
    function Si() {
        if (!It(store.currentSheetIndex, "filter"))
            return;
        if (store.luckysheet_select_save.length > 1) {
            $("#luckysheet-rightclick-menu").hide(),
                $("#luckysheet-filter-menu, #luckysheet-filter-submenu").hide(),
                $("#" + store.container).attr("tabindex", 0).focus();
            let n = getLocale().splitText;
            de() ? alert(n.tipNoMulti) : tooltip.info(n.tipNoMulti, "");
            return
        }
        if (store.luckysheetfile[sheetPosition(store.currentSheetIndex)].isPivotTable)
            return;
        $("#luckysheet-filter-selected-sheet" + store.currentSheetIndex + ", #luckysheet-filter-options-sheet" + store.currentSheetIndex).remove();
        let e = store.luckysheet_select_save[0];
        if (e.row[0] == e.row[1] && e.column[0] == e.column[1]) {
            let n, t, l = e.row[1];
            for (let a = 0; a < store.flowdata[l].length; a++) {
                let o = store.flowdata[l][a];
                if (o != null && !isRealNull(o.v))
                    n == null && (n = a);
                else if (n != null) {
                    t = a - 1;
                    break
                }
            }
            t == null && (t = store.flowdata[l].length - 1),
                store.luckysheet_select_save = [{
                    row: [l, l],
                    column: [n, t]
                }],
                showSelectionHighlight(),
                store.luckysheet_shiftpositon = lsDeepCopyObject(e),
                Fa("down", "range")
        } else
            e.row[1] - e.row[0] < 2 && (store.luckysheet_shiftpositon = lsDeepCopyObject(e),
                Fa("down", "range"));
        store.luckysheet_filter_save = lsDeepCopyObject(store.luckysheet_select_save[0]),
            Dl(store.luckysheet_filter_save),
            server.saveParam("all", store.currentSheetIndex, store.luckysheet_filter_save, {
                k: "filter_select"
            }),
            store.filterchage && store.jfredo.push({
                type: "filtershow",
                data: [],
                curdata: [],
                sheetIndex: store.currentSheetIndex,
                filter_save: store.luckysheet_filter_save
            })
    }
    // the active sheet's hidden rows without the ones its filter hid
    function lsUnfilteredRows(hidden) {
        let out = Object.assign({}, hidden || {}), f = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].filter || {};
        for (let k in f)
            f[k] && f[k].rowhidden && Object.keys(f[k].rowhidden).forEach(r => delete out[r]);
        return out
    }
    // (custom) "Clear filter" (the filter menu item), also used by the AI tool filter_range
    // (engine/ai-tools-data.js) with check = false: it checks protection itself, silently.
    // Removes the filter of the active sheet, shows its filtered rows, records undo.
    // keepHidden: show only the rows the filter hid (Excel); the menu item shows every row.
    function clearFilterExec(check = !0, keepHidden = !1) {
        if (check && !It(store.currentSheetIndex, "filter"))
            return;
        $("#luckysheet-filter-menu .luckysheet-filter-selected-input").hide().find("input").val(),
            $("#luckysheet-filter-selected span").data("type", "0").data("type", null).text(getLocale().filter.conditionNone);
        let s = {};
        s.type = "datachangeAll_filter_clear",
            s.sheetIndex = store.currentSheetIndex,
            s.config = lsDeepCopyObject(store.config),
            store.config.rowhidden = keepHidden ? lsUnfilteredRows(store.config.rowhidden) : {},
            // (custom) clearing the filter must not show rows of collapsed groups
            outlineHooks.reapply(store.config),
            s.curconfig = lsDeepCopyObject(store.config),
            s.filter_save = lsDeepCopyObject(store.luckysheet_filter_save);
        let u = [];
        $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").each(function () {
            let d = $(this)
                , f = d.hasClass("luckysheet-filter-options-active")
                , m = Ln.parseJsonParm(d.data("rowhidden"))
                , g = Ln.parseJsonParm(d.data("caljs"));
            u.push({
                optionstate: f,
                rowhidden: m,
                caljs: g,
                str: d.data("str"),
                edr: d.data("edr"),
                cindex: d.data("cindex"),
                stc: d.data("stc"),
                edc: d.data("edc")
            })
        }),
            s.optiongroups = u,
            store.jfundo.length = 0,
            store.jfredo.push(s),
            $("#luckysheet-filter-selected-sheet" + store.currentSheetIndex + ", #luckysheet-filter-options-sheet" + store.currentSheetIndex).remove(),
            $("#luckysheet-filter-menu, #luckysheet-filter-submenu").hide(),
            store.luckysheetfile[sheetPosition(store.currentSheetIndex)].filter = null,
            store.luckysheetfile[sheetPosition(store.currentSheetIndex)].filter_select = null,
            server.saveParam("fsc", store.currentSheetIndex, null),
            store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
            server.saveParam("cg", store.currentSheetIndex, store.config.rowhidden || {}, {
                k: "rowhidden"
            }),
            Ct(store.flowdata.length, store.flowdata[0].length)
    }
    function Dl(e, n) {
        if ($("#luckysheet-filter-selected-sheet" + store.currentSheetIndex).remove(),
            $("#luckysheet-filter-options-sheet" + store.currentSheetIndex).remove(),
            e == null || JSON.stringify(e) == "{}")
            return;
        let t = e.row[0]
            , l = e.row[1]
            , a = e.column[0]
            , o = e.column[1]
            , s = store.visibledatarow[l]
            , u = t - 1 == -1 ? 0 : store.visibledatarow[t - 1]
            , d = store.visibledatacolumn[o]
            , f = a - 1 == -1 ? 0 : store.visibledatacolumn[a - 1]
            , m = '<div id="luckysheet-filter-selected-sheet' + store.currentSheetIndex + '" class="luckysheet-cell-selected luckysheet-filter-selected"  style="left:' + f + "px;width:" + (d - f - 1) + "px;top:" + u + "px;height:" + (s - u - 1) + 'px;display:block;border-color:#897BFF;z-index:20;background:none;"></div>';
        $("#luckysheet-cell-main").append(m);
        let g = "";
        for (let v = a; v <= o; v++)
            if (n == null || n[v - a] == null)
                g += '<div data-rowhidden="" data-str="' + t + '" data-edr="' + l + '" data-cindex="' + v + '" data-stc="' + a + '" data-edc="' + o + '" class="luckysheet-filter-options" style="left:' + (store.visibledatacolumn[v] - 20) + "px;top:" + u + 'px;display:block;"><i class="fa fa-caret-down" aria-hidden="true"></i></div>';
            else {
                let k;
                if (n[v - a].caljs != null) {
                    let b;
                    n[v - a].caljs.value1 != null ? b = 'data-byconditionvalue1="' + n[v - a].caljs.value1 + '" ' : b = "";
                    let w;
                    n[v - a].caljs.value2 != null ? w = 'data-byconditionvalue2="' + n[v - a].caljs.value2 + '" ' : w = "",
                        k = 'data-caljs="' + JSON.stringify(n[v - a].caljs) + '" data-byconditionvalue="' + n[v - a].caljs.value + '" data-byconditiontype="' + n[v - a].caljs.type + '" data-byconditiontext="' + n[v - a].caljs.text + '" ' + b + w
                } else
                    k = "";
                g += '<div data-rowhidden="' + JSON.stringify(n[v - a].rowhidden).replace(/\"/g, "'") + '" ' + k + ' data-str="' + t + '" data-edr="' + l + '" data-cindex="' + v + '" data-stc="' + a + '" data-edc="' + o + '" class="luckysheet-filter-options luckysheet-filter-options-active" style="left:' + (store.visibledatacolumn[v] - 20) + "px;top:" + u + 'px;display:block;"><i class="fa fa-filter luckysheet-mousedown-cancel" aria-hidden="true"></i></div>'
            }
        $("#luckysheet-cell-main").append('<div id="luckysheet-filter-options-sheet' + store.currentSheetIndex + '" class="luckysheet-filter-options-c">' + g + "</div>"),
            $("#luckysheet-rightclick-menu").hide(),
            $("#luckysheet-filter-menu, #luckysheet-filter-submenu").hide(),
            $("#luckysheet-cell-main").scrollTop() > e.top_move && $("#luckysheet-scrollbar-y").scrollTop(e.top_move);
        let y = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
        y.filter_select = e
    }
    function Qd() {
        let e = null
            , n = getLocale()
            , t = n.filter
            , l = n.button;
        $("#luckysheetfilter").click(Si);
        let a = null
            , o = null;
        $(".luckysheet-cols-menu .luckysheet-cols-submenu").hover(function () {
            let s = $(this)
                , u = s.attr("id")
                , d = $("#" + u + "_sub")
                , f = s.parent()
                , m = $(window).width()
                , g = $(window).height()
                , y = f.width()
                , v = d.height() + 25
                , k = d.width() + 5
                , b = s.offset()
                , w = b.top
                , x = b.left + y;
            x + k > m && (x = b.left - k),
                w + v > g && (w = g - v),
                d.css({
                    top: w,
                    left: x
                }).show(),
                o = s
        }, function () {
            let s = $(this)
                , u = s.attr("id")
                , d = $("#" + u + "_sub");
            a = setTimeout(function () {
                d.hide()
            }, 200)
        }),
            $(".luckysheet-rightgclick-menu-sub").hover(function () {
                o.addClass("luckysheet-cols-menuitem-hover"),
                    clearTimeout(a)
            }, function () {
                o.removeClass("luckysheet-cols-menuitem-hover"),
                    $(this).hide()
            }),
            $("#luckysheet-filter-menu").mouseover(function () {
                clearTimeout(e),
                    e = setTimeout(function () {
                        $("#luckysheet-filter-submenu").hide()
                    }, 500)
            }),
            $("#luckysheet-filter-submenu").mouseover(function () {
                clearTimeout(e)
            }).find(".luckysheet-cols-menuitem").click(function (s) {
                $("#luckysheet-filter-selected span").html($(this).find(".luckysheet-cols-menuitem-content").text()).data("value", $(this).data("value")),
                    $("#luckysheet-filter-menu .luckysheet-filter-selected-input").hide();
                let u = $(this).data("type")
                    , d = $(this).attr("data-value");
                u == "2" ? ($("#luckysheet-filter-selected span").data("type", "2"),
                    $("#luckysheet-filter-menu .luckysheet-filter-selected-input2").show(),
                    $("#luckysheet-filter-menu .luckysheet-filter-selected-input input").prop("type", "number")) : u == "0" ? $("#luckysheet-filter-selected span").data("type", "0") : ($("#luckysheet-filter-selected span").data("type", "1"),
                        $("#luckysheet-filter-menu .luckysheet-filter-selected-input").eq(0).show(),
                        d == "dateequal" || d == "datelessthan" || d == "datemorethan" ? $("#luckysheet-filter-menu .luckysheet-filter-selected-input input").prop("type", "date") : d == "morethan" || d == "moreequalthan" || d == "lessthan" || d == "lessequalthan" || d == "equal" || d == "noequal" ? $("#luckysheet-filter-menu .luckysheet-filter-selected-input input").prop("type", "number") : $("#luckysheet-filter-menu .luckysheet-filter-selected-input input").prop("type", "text")),
                    $("#luckysheet-filter-byvalue").next().slideUp(),
                    $("#luckysheet-filter-submenu").hide()
            }),
            $("#luckysheet-filter-bycondition, #luckysheet-filter-byvalue").click(function () {
                let s = $(this);
                s.next().slideToggle(200),
                    setTimeout(function () {
                        s.attr("id") == "luckysheet-filter-bycondition" && $("#luckysheet-filter-bycondition").next().is(":visible") && $("#luckysheet-filter-selected span").text() != t.filiterInputNone && $("#luckysheet-filter-byvalue").next().slideUp(200),
                            s.is($("#luckysheet-filter-bycondition")) && $("#luckysheet-filter-bycondition").next().is(":hidden") && $("#luckysheet-filter-byvalue").next().is(":hidden") && $("#luckysheet-filter-byvalue").next().slideDown(200)
                    }, 300)
            }),
            $("#luckysheet-filter-selected").click(function () {
                let s = $(this)
                    , u = s.offset()
                    , d = $("#luckysheet-filter-submenu");
                d.hide();
                let f = $(window).height()
                    , m = $(window).width()
                    , g = d.width()
                    , y = d.height()
                    , v = u.top
                    , k = u.left
                    , b = f - u.top - 20;
                u.left + g > m && (k = u.left - g),
                    u.top > f / 2 && (v = f - u.top,
                        v < 0 && (v = 0),
                        b = u.top - 20),
                    d.css({
                        top: v,
                        left: k,
                        height: b
                    }).show(),
                    clearTimeout(e)
            }),
            $("#luckysheet-cell-main").on("click", ".luckysheet-filter-options", function (s) {
                if (!It(store.currentSheetIndex, "filter"))
                    return;
                let u = $(s.currentTarget)
                    , d = u.offset()
                    , f = $("#luckysheet-filter-menu")
                    , m = $(window).height()
                    , g = $(window).width()
                    , y = u.data("str")
                    , v = u.data("edr")
                    , k = u.data("cindex")
                    , b = u.data("stc")
                    , w = u.data("edc")
                    , x = u.data("rowhidden") == "" ? {} : JSON.parse(u.data("rowhidden").replace(/\'/g, '"'));
                $("body .luckysheet-cols-menu").hide(),
                    $("#luckysheet-filter-menu, #luckysheet-filter-submenu").hide(),
                    $("#luckysheet-filter-byvalue-input").val(""),
                    $("#luckysheet-filter-bycondition").next().hide(),
                    $("#luckysheet-filter-byvalue").next().show(),
                    f.data("str", y),
                    f.data("edr", v),
                    f.data("cindex", k),
                    f.data("stc", b),
                    f.data("edc", w),
                    $("#luckysheet-filter-menu .luckysheet-filter-selected-input").hide().find("input").val(),
                    $("#luckysheet-filter-selected span").data("type", "0").data("type", null).text(t.filiterInputNone);
                let C = u.data("byconditiontype");
                if ($("#luckysheet-filter-selected span").data("value", u.data("byconditionvalue")).data("type", C).text(u.data("byconditiontext")),
                    C == "2") {
                    let A = $("#luckysheet-filter-menu .luckysheet-filter-selected-input2").show().find("input");
                    A.eq(0).val(u.data("byconditionvalue1")),
                        A.eq(1).val(u.data("byconditionvalue2"))
                } else
                    C == "1" && $("#luckysheet-filter-menu .luckysheet-filter-selected-input").eq(0).show().find("input").val(u.data("byconditionvalue1"));
                $("#luckysheet-filter-orderby-asc").off("click").on("click", function () {
                    Jd(y, b, v, w, k, !0)
                }),
                    $("#luckysheet-filter-orderby-desc").off("click").on("click", function () {
                        Jd(y, b, v, w, k, !1)
                    });
                let S = Fr("#luckysheet-filter-byvalue-select", {
                    text: t.filiterMoreDataTip
                });
                $("#luckysheet-filter-byvalue-select").empty().append(S.el);
                let _ = {};
                $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").not(this).each(function () {
                    let A = $(this)
                        , R = A.data("rowhidden");
                    if (R == "")
                        return !0;
                    R = JSON.parse(R.replace(/\'/g, '"'));
                    for (let I in R)
                        _[I] = 0
                });
                let T = store.flowdata;
                return setTimeout(function () {
                    let A = {}
                        , R = {}
                        , I = {}
                        , F = {};
                    for (let E = y + 1; E <= v; E++) {
                        if (E in _ || store.flowdata[E] == null)
                            continue;
                        let P = store.flowdata[E][k];
                        if (P != null && !isRealNull(P.v) && P.ct != null && P.ct.t == "d") {
                            let z = mt("YYYY-MM-DD", P.v)
                                , O = z.split("-")[0]
                                , V = z.split("-")[1]
                                , q = z.split("-")[2];
                            O in A || (A[O] = {}),
                                V in A[O] || (A[O][V] = {}),
                                q in A[O][V] || (A[O][V][q] = 0),
                                A[O][V][q]++,
                                E in x && (R[O] = 0,
                                    R[V] = 0,
                                    R[q] = 0)
                        } else {
                            let z, O;
                            if ((P == null || isRealNull(P.v)) && (P == null ? void 0 : P.mc)) {
                                let { r: V, c: q } = P.mc
                                    , Y = store.flowdata[V][q];
                                z = Y.v,
                                    O = Y.m
                            } else
                                P == null || isRealNull(P.v) ? (z = null,
                                    O = null) : (z = P.v,
                                        O = P.m);
                            z in I || (I[z] = {}),
                                O in I[z] || (I[z][O] = 0),
                                I[z][O]++,
                                E in x && (F[z + "#$$$#" + O] = 0)
                        }
                    }
                    let N = [];
                    if (JSON.stringify(A).length > 2)
                        for (let E in A) {
                            let P = 0
                                , z = "";
                            for (let V in A[E]) {
                                let q = 0
                                    , Y = "";
                                for (let ee in A[E][V]) {
                                    let te = A[E][V][ee];
                                    q += te;
                                    let ce;
                                    Number(V) < 10 ? ce = "0" + Number(V) : ce = V;
                                    let se;
                                    Number(ee) < 10 ? se = "0" + Number(ee) : se = ee,
                                        E in R && V in R && ee in R ? Y += '<div class="day luckysheet-mousedown-cancel cf" data-check="false" title="' + E + "-" + ce + "-" + se + '"><input class="luckysheet-mousedown-cancel" type="checkbox"/><label class="luckysheet-mousedown-cancel">' + ee + '</label><span class="count luckysheet-mousedown-cancel">( ' + te + " )</span></div>" : Y += '<div class="day luckysheet-mousedown-cancel cf" data-check="true" title="' + E + "-" + ce + "-" + se + '"><input class="luckysheet-mousedown-cancel" type="checkbox" checked="checked"/><label class="luckysheet-mousedown-cancel">' + ee + '</label><span class="count luckysheet-mousedown-cancel">( ' + te + " )</span></div>"
                                }
                                P += q;
                                let X;
                                Number(V) < 10 ? X = "0" + Number(V) : X = V,
                                    E in R && V in R ? z += '<div class="monthBox luckysheet-mousedown-cancel"><div class="month luckysheet-mousedown-cancel cf" data-check="false" title="' + E + "-" + X + '"><i class="fa fa-caret-right luckysheet-mousedown-cancel" aria-hidden="true"></i><input class="luckysheet-mousedown-cancel" type="checkbox"/><label class="luckysheet-mousedown-cancel">' + V + "" + t.filiterMonthText + '</label><span class="count luckysheet-mousedown-cancel">( ' + q + ' )</span></div><div class="dayList luckysheet-mousedown-cancel">' + Y + "</div></div>" : z += '<div class="monthBox luckysheet-mousedown-cancel"><div class="month luckysheet-mousedown-cancel cf" data-check="true" title="' + E + "-" + X + '"><i class="fa fa-caret-right luckysheet-mousedown-cancel" aria-hidden="true"></i><input class="luckysheet-mousedown-cancel" type="checkbox" checked="checked"/><label class="luckysheet-mousedown-cancel">' + V + "" + t.filiterMonthText + '</label><span class="count luckysheet-mousedown-cancel">( ' + q + ' )</span></div><div class="dayList luckysheet-mousedown-cancel">' + Y + "</div></div>"
                            }
                            let O;
                            E in R ? O = '<div class="yearBox luckysheet-mousedown-cancel"><div class="year luckysheet-mousedown-cancel cf" data-check="false" title="' + E + '"><i class="fa fa-caret-right luckysheet-mousedown-cancel" aria-hidden="true"></i><input class="luckysheet-mousedown-cancel" type="checkbox"/><label class="luckysheet-mousedown-cancel">' + E + "" + t.filiterYearText + '</label><span class="count luckysheet-mousedown-cancel">( ' + P + ' )</span></div><div class="monthList luckysheet-mousedown-cancel">' + z + "</div></div>" : O = '<div class="yearBox luckysheet-mousedown-cancel"><div class="year luckysheet-mousedown-cancel cf" data-check="true" title="' + E + '"><i class="fa fa-caret-right luckysheet-mousedown-cancel" aria-hidden="true"></i><input class="luckysheet-mousedown-cancel" type="checkbox" checked="checked"/><label class="luckysheet-mousedown-cancel">' + E + "" + t.filiterYearText + '</label><span class="count luckysheet-mousedown-cancel">( ' + P + ' )</span></div><div class="monthList luckysheet-mousedown-cancel">' + z + "</div></div>",
                                N.unshift(O)
                        }
                    if (JSON.stringify(I).length > 2) {
                        let E = Object.keys(I);
                        E = bo(E, !0);
                        for (let P = 0; P < E.length; P++) {
                            let z = E[P];
                            for (let O in I[z]) {
                                let V;
                                z + "#$$$#" + O == "null#$$$#null" ? V = t.valueBlank : V = O;
                                let q;
                                z + "#$$$#" + O in F ? q = '<div class="textBox luckysheet-mousedown-cancel cf" data-check="false" data-filter="' + (z + "#$$$#" + O) + '" title="' + V + '"><input class="luckysheet-mousedown-cancel" type="checkbox"/><label class="luckysheet-mousedown-cancel">' + V + '</label><span class="luckysheet-mousedown-cancel count">( ' + I[z][O] + " )</span></div>" : q = '<div class="textBox luckysheet-mousedown-cancel cf" data-check="true" data-filter="' + (z + "#$$$#" + O) + '" title="' + V + '"><input class="luckysheet-mousedown-cancel" type="checkbox" checked="checked"/><label class="luckysheet-mousedown-cancel">' + V + '</label><span class="luckysheet-mousedown-cancel count">( ' + I[z][O] + " )</span></div>",
                                    N.push(q)
                            }
                        }
                    }
                    let D = m - d.top - 350;
                    D < 0 && (D = 100),
                        $("#luckysheet-filter-byvalue-select").append("<div class='ListBox luckysheet-mousedown-cancel' style='min-height: 100px; max-height: " + D + "px; overflow-y: auto; overflow-x: hidden;'><table cellspacing='0' style='width:100%;' class='luckysheet-mousedown-cancel'>" + N.join("") + "</table></div>"),
                        S.close()
                }, 1),
                    sn(f, d.left, d.top + 20),
                    s.stopPropagation(),
                    !1
            }),
            $("#luckysheet-filter-orderby-color").hover(function () {
                let s = $("#luckysheet-filter-menu")
                    , u = s.data("str")
                    , d = s.data("edr")
                    , f = s.data("cindex")
                    , m = s.data("stc")
                    , g = s.data("edc")
                    , y = {}
                    , v = {}
                    , k = Zt.getComputeMap()
                    , b = $e.getComputeMap();
                for (let P = u + 1; P <= d; P++) {
                    let z = store.flowdata[P][f]
                        , O = be.checkstatus(store.flowdata, P, f, "bg");
                    O == null && (O = "#ffffff");
                    let V = Zt.checksAF(P, f, k);
                    V != null && (O = V[1]);
                    let q = $e.checksCF(P, f, b);
                    q != null && q.cellColor != null && (O = q.cellColor),
                        O.indexOf("rgb") > -1 && (O = En(O)),
                        O.length == 4 && (O = O.substr(0, 1) + O.substr(1, 1).repeat(2) + O.substr(2, 1).repeat(2) + O.substr(3, 1).repeat(2));
                    let Y = be.checkstatus(store.flowdata, P, f, "fc");
                    V != null && (Y = V[0]),
                        q != null && q.textColor != null && (Y = q.textColor),
                        Y.indexOf("rgb") > -1 && (Y = En(Y)),
                        Y.length == 4 && (Y = Y.substr(0, 1) + Y.substr(1, 1).repeat(2) + Y.substr(2, 1).repeat(2) + Y.substr(3, 1).repeat(2)),
                        store.config != null && store.config.rowhidden != null && P in store.config.rowhidden ? (y[O] = 1,
                            z != null && !isRealNull(z.v) && (v[Y] = 1)) : (y[O] = 0,
                                z != null && !isRealNull(z.v) && (v[Y] = 0))
                }
                let w = "";
                if (JSON.stringify(y).length > 2 && Object.keys(y).length > 1) {
                    let P = "";
                    for (let z in y)
                        y[z] == 0 ? P += '<div class="item luckysheet-mousedown-cancel"><label class="luckysheet-mousedown-cancel" style="background-color: ' + z + '" title="' + z + '"></label><input class="luckysheet-mousedown-cancel" type="checkbox" checked="checked"/></div>' : P += '<div class="item luckysheet-mousedown-cancel"><label class="luckysheet-mousedown-cancel" style="background-color: ' + z + '" title="' + z + '"></label><input class="luckysheet-mousedown-cancel" type="checkbox"/></div>';
                    w = '<div id="filterBgColor" class="box luckysheet-mousedown-cancel"><div class="title luckysheet-mousedown-cancel">' + t.filiterByColorTip + '</div><div style="max-height:128px;overflow:auto;" class="luckysheet-mousedown-cancel">' + P + "</div></div>"
                }
                let x = "";
                if (JSON.stringify(v).length > 2 && Object.keys(v).length > 1) {
                    let P = "";
                    for (let z in v)
                        v[z] == 0 ? P += '<div class="item luckysheet-mousedown-cancel"><label class="luckysheet-mousedown-cancel" style="background-color: ' + z + '" title="' + z + '"></label><input class="luckysheet-mousedown-cancel" type="checkbox" checked="checked"/></div>' : P += '<div class="item luckysheet-mousedown-cancel"><label class="luckysheet-mousedown-cancel" style="background-color: ' + z + '" title="' + z + '"></label><input class="luckysheet-mousedown-cancel" type="checkbox"/></div>';
                    x = '<div id="filterFcColor" class="box luckysheet-mousedown-cancel"><div class="title luckysheet-mousedown-cancel">' + t.filiterByTextColorTip + '</div><div style="max-height:128px;overflow:auto;" class="luckysheet-mousedown-cancel">' + P + "</div></div>"
                }
                let C;
                w == "" && x == "" ? C = '<div class="luckysheet-mousedown-cancel" style="padding: 10px 30px;text-align: center;">' + t.filterContainerOneColorTip + "</div>" : C = w + x + '<div class="luckysheet-mousedown-cancel"><button id="luckysheet-filter-orderby-color-confirm" class="btn btn-primary luckysheet-mousedown-cancel" style="margin: 5px 20px;width: 70px;">' + l.confirm + "</button></div>",
                    $("#luckysheet-filter-orderby-color-submenu").remove(),
                    $("body").append('<div id="luckysheet-filter-orderby-color-submenu" class="luckysheet-cols-menu luckysheet-mousedown-cancel">' + C + "</div>");
                let S = $("#luckysheet-filter-orderby-color-submenu").end()
                    , _ = $(this).parent()
                    , T = $(window).width()
                    , A = $(window).height()
                    , R = _.width()
                    , I = S.height() + 25
                    , F = S.width() + 5
                    , N = $(this).offset()
                    , D = N.top
                    , E = N.left + R;
                E + F > T && (E = N.left - F),
                    D + I > A && (D = A - I),
                    $("#luckysheet-filter-orderby-color-submenu").css({
                        top: D,
                        left: E
                    }).show()
            }, function () {
                a = setTimeout(function () {
                    $("#luckysheet-filter-orderby-color-submenu").hide()
                }, 200)
            }),
            $(document).on("mouseover mouseleave", "#luckysheet-filter-orderby-color-submenu", function (s) {
                s.type === "mouseover" ? clearTimeout(a) : $(this).hide()
            }),
            $(document).on("click", "#luckysheet-filter-orderby-color-submenu .item label", function () {
                $(this).siblings("input[type='checkbox']").click()
            }),
            $(document).off("click.orderbyColorConfirm").on("click.orderbyColorConfirm", "#luckysheet-filter-orderby-color-submenu #luckysheet-filter-orderby-color-confirm", function () {
                let s = {}
                    , u = {};
                $("#luckysheet-filter-orderby-color-submenu .item").each(function (D, E) {
                    if ($(E).find("input[type='checkbox']").is(":checked")) {
                        let P = $(this).find("label").attr("title")
                            , z = $(this).closest(".box").attr("id");
                        z == "filterBgColor" ? s[P] = 0 : z == "filterFcColor" && (u[P] = 0)
                    }
                });
                let d;
                $("#luckysheet-filter-orderby-color-submenu #filterBgColor").length > 0 ? d = !0 : d = !1;
                let f;
                $("#luckysheet-filter-orderby-color-submenu #filterFcColor").length > 0 ? f = !0 : f = !1;
                let m = $("#luckysheet-filter-menu")
                    , g = m.data("str")
                    , y = m.data("edr")
                    , v = m.data("cindex")
                    , k = m.data("stc")
                    , b = m.data("edc")
                    , w = {};
                $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").not($("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").eq(v - k).get(0)).each(function () {
                    let D = $(this)
                        , E = D.data("rowhidden");
                    if (E == "")
                        return !0;
                    E = JSON.parse(E);
                    for (let P in E)
                        w[P] = 0
                });
                let x = {}
                    , C = {}
                    , S = {}
                    , _ = Zt.getComputeMap()
                    , T = $e.getComputeMap();
                for (let D = g + 1; D <= y; D++) {
                    if (D in w || store.flowdata[D] == null)
                        continue;
                    let E = store.flowdata[D][v]
                        , P = be.checkstatus(store.flowdata, D, v, "bg")
                        , z = Zt.checksAF(D, v, _);
                    z != null && (P = z[1]);
                    let O = $e.checksCF(D, v, T);
                    O != null && O.cellColor != null && (P = O.cellColor),
                        P = P == null ? "#ffffff" : P,
                        P.indexOf("rgb") > -1 && (P = En(P)),
                        P.length == 4 && (P = P.substr(0, 1) + P.substr(1, 1).repeat(2) + P.substr(2, 1).repeat(2) + P.substr(3, 1).repeat(2));
                    let V = be.checkstatus(store.flowdata, D, v, "fc");
                    z != null && (V = z[0]),
                        O != null && O.textColor != null && (V = O.textColor),
                        V.indexOf("rgb") > -1 && (V = En(V)),
                        V.length == 4 && (V = V.substr(0, 1) + V.substr(1, 1).repeat(2) + V.substr(2, 1).repeat(2) + V.substr(3, 1).repeat(2)),
                        d && f ? !(P in s) && (!(V in u) || E == null || isRealNull(E.v)) && (C[D] = 0) : d ? P in s || (C[D] = 0) : f && (!(V in u) || E == null || isRealNull(E.v)) && (C[D] = 0)
                }
                let A = $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").eq(v - k)
                    , R = Object.keys(C).length > 0
                    , I = $.extend(!0, w, C)
                    , F = Ln.parseJsonParm(A.data("rowhidden"));
                zn(A, R, C, S, !0, g, y, v, k, b);
                let N = lsDeepCopyObject(store.config);
                // (custom) the filter replaces rowhidden: rows of collapsed groups stay hidden
                if (N.rowhidden = I,
                    outlineHooks.reapply(N),
                    store.clearjfundo) {
                    let D = {};
                    D.type = "datachangeAll_filter",
                        D.sheetIndex = store.currentSheetIndex,
                        D.config = lsDeepCopyObject(store.config),
                        D.curconfig = N,
                        D.optionstate = R,
                        D.optionsindex = v - k,
                        D.rowhidden = lsDeepCopyObject(C),
                        D.rowhidenPre = lsDeepCopyObject(F),
                        S != null && (D.caljs = S),
                        store.jfundo.length = 0,
                        store.jfredo.push(D)
                }
                store.config = N,
                    store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                    server.saveParam("cg", store.currentSheetIndex, N.rowhidden, {
                        k: "rowhidden"
                    }),
                    Ct(store.flowdata.length, store.flowdata[0].length),
                    $("#luckysheet-filter-menu, #luckysheet-filter-submenu, #luckysheet-filter-orderby-color-submenu").hide(),
                    tl()
            }),
            $(document).off("click.filterCheckbox1").on("click.filterCheckbox1", "#luckysheet-filter-byvalue-select .textBox", function () {
                $(this).attr("data-check") == "true" ? ($(this).attr("data-check", "false"),
                    $(this).find("input[type='checkbox']").removeAttr("checked")) : ($(this).attr("data-check", "true"),
                        $(this).find("input[type='checkbox']").prop("checked", !0))
            }),
            $(document).off("click.filterCheckbox2").on("click.filterCheckbox2", "#luckysheet-filter-byvalue-select .year", function () {
                $(this).attr("data-check") == "true" ? ($(this).attr("data-check", "false"),
                    $(this).parents(".yearBox").find(".month").attr("data-check", "false"),
                    $(this).parents(".yearBox").find(".day").attr("data-check", "false"),
                    $(this).parents(".yearBox").find("input[type='checkbox']").removeAttr("checked")) : ($(this).attr("data-check", "true"),
                        $(this).parents(".yearBox").find(".month").attr("data-check", "true"),
                        $(this).parents(".yearBox").find(".day").attr("data-check", "true"),
                        $(this).parents(".yearBox").find("input[type='checkbox']").prop("checked", !0))
            }),
            $(document).off("click.filterCheckbox3").on("click.filterCheckbox3", "#luckysheet-filter-byvalue-select .month", function () {
                $(this).attr("data-check") == "true" ? ($(this).attr("data-check", "false"),
                    $(this).parents(".monthBox").find(".day").attr("data-check", "false"),
                    $(this).parents(".monthBox").find("input[type='checkbox']").removeAttr("checked")) : ($(this).attr("data-check", "true"),
                        $(this).parents(".monthBox").find(".day").attr("data-check", "true"),
                        $(this).parents(".monthBox").find("input[type='checkbox']").prop("checked", !0));
                let s = !0;
                $(this).parents(".yearBox").find(".day").each(function (d, f) {
                    $(f).attr("data-check") == "true" || (s = !1)
                }),
                    s ? ($(this).parents(".yearBox").find(".year").attr("data-check", "true"),
                        $(this).parents(".yearBox").find(".year input[type='checkbox']").prop("checked", !0)) : ($(this).parents(".yearBox").find(".year").attr("data-check", "false"),
                            $(this).parents(".yearBox").find(".year input[type='checkbox']").removeAttr("checked"))
            }),
            $(document).off("click.filterCheckbox4").on("click.filterCheckbox4", "#luckysheet-filter-byvalue-select .day", function () {
                $(this).attr("data-check") == "true" ? ($(this).attr("data-check", "false"),
                    $(this).find("input[type='checkbox']").removeAttr("checked")) : ($(this).attr("data-check", "true"),
                        $(this).find("input[type='checkbox']").prop("checked", !0));
                let s = !0;
                $(this).parents(".monthBox").find(".day").each(function (m, g) {
                    $(g).attr("data-check") == "true" || (s = !1)
                }),
                    s ? ($(this).parents(".monthBox").find(".month").attr("data-check", "true"),
                        $(this).parents(".monthBox").find(".month input[type='checkbox']").prop("checked", !0)) : ($(this).parents(".monthBox").find(".month").attr("data-check", "false"),
                            $(this).parents(".monthBox").find(".month input[type='checkbox']").removeAttr("checked"));
                let d = !0;
                $(this).parents(".yearBox").find(".day").each(function (m, g) {
                    $(g).attr("data-check") == "true" || (d = !1)
                }),
                    d ? ($(this).parents(".yearBox").find(".year").attr("data-check", "true"),
                        $(this).parents(".yearBox").find(".year input[type='checkbox']").prop("checked", !0)) : ($(this).parents(".yearBox").find(".year").attr("data-check", "false"),
                            $(this).parents(".yearBox").find(".year input[type='checkbox']").removeAttr("checked"))
            }),
            $(document).off("click.filterYearDropdown").on("click.filterYearDropdown", "#luckysheet-filter-byvalue-select .yearBox .fa-caret-right", function (s) {
                let u = $(this).parents(".luckysheet-mousedown-cancel");
                u.hasClass("year") && $(this).parents(".yearBox").find(".monthList").slideToggle(),
                    u.hasClass("month") && $(this).parents(".monthBox").find(".dayList").slideToggle(),
                    s.stopPropagation()
            }),
            $("#luckysheet-filter-byvalue-btn-all").click(function () {
                $("#luckysheet-filter-byvalue-select .ListBox input[type='checkbox']").prop("checked", !0),
                    $("#luckysheet-filter-byvalue-select .ListBox input[type='checkbox']").parents(".luckysheet-mousedown-cancel").attr("data-check", "true")
            }),
            $("#luckysheet-filter-byvalue-btn-clear").click(function () {
                $("#luckysheet-filter-byvalue-select .ListBox input[type='checkbox']").removeAttr("checked"),
                    $("#luckysheet-filter-byvalue-select .ListBox input[type='checkbox']").parents(".luckysheet-mousedown-cancel").attr("data-check", "false")
            }),
            $("#luckysheet-filter-byvalue-btn-contra").click(function () {
                $("#luckysheet-filter-byvalue-select .ListBox input[type='checkbox']").each(function (f, m) {
                    $(m).is(":checked") ? ($(m).removeAttr("checked"),
                        $(m).parents(".luckysheet-mousedown-cancel").attr("data-check", "false")) : ($(m).prop("checked", !0),
                            $(m).parents(".luckysheet-mousedown-cancel").attr("data-check", "true"))
                }),
                    $("#luckysheet-filter-byvalue-select .ListBox .monthBox").each(function (f, m) {
                        let g = !0;
                        $(m).find(".day input[type='checkbox']").each(function (v, k) {
                            $(k).is(":checked") || (g = !1)
                        }),
                            g ? ($(m).find(".month input[type='checkbox']").prop("checked", !0),
                                $(m).attr("data-check", "true")) : ($(m).find(".month input[type='checkbox']").removeAttr("checked"),
                                    $(m).attr("data-check", "false"))
                    }),
                    $("#luckysheet-filter-byvalue-select .ListBox .yearBox").each(function (f, m) {
                        let g = !0;
                        $(m).find(".day input[type='checkbox']").each(function (v, k) {
                            $(k).is(":checked") || (g = !1)
                        }),
                            g ? ($(m).find(".year input[type='checkbox']").prop("checked", !0),
                                $(m).attr("data-check", "true")) : ($(m).find(".year input[type='checkbox']").removeAttr("checked"),
                                    $(m).attr("data-check", "false"))
                    })
            }),
            $("#luckysheet-filter-initial").click(function () {
                clearFilterExec()
            }),
            $("#luckysheet-filter-byvalue-input").on("input propertychange", function () {
                let s = $(this).val().toString();
                $("#luckysheet-filter-byvalue-select .ListBox .luckysheet-mousedown-cancel").show(),
                    s != "" && $("#luckysheet-filter-byvalue-select .ListBox input[type='checkbox']").each(function (u, d) {
                        if ($(d).closest(".day").length > 0) {
                            let f = $(d).siblings("label").text().toString()
                                , m = $(d).closest(".monthBox").find(".month label").text().toString();
                            ($(d).closest(".yearBox").find(".year label").text().toString() + "-" + m + "-" + f).indexOf(s) == -1 && ($(d).closest(".day").hide(),
                                $(d).closest(".dayList").find(".day:visible").length == 0 && $(d).closest(".monthBox").find(".month").hide(),
                                $(d).closest(".monthList").find(".day:visible").length == 0 && $(d).closest(".yearBox").find(".year").hide())
                        }
                        $(d).closest(".textBox").length > 0 && $(d).siblings("label").text().toString().indexOf(s) == -1 && $(d).parents(".textBox").hide()
                    })
            }),
            $("#luckysheet-filter-cancel").click(function () {
                $("#luckysheet-filter-menu, #luckysheet-filter-submenu").hide()
            }),
            $("#luckysheet-filter-confirm").click(function () {
                let s = $("#luckysheet-filter-menu")
                    , u = s.data("str")
                    , d = s.data("edr")
                    , f = s.data("cindex")
                    , m = s.data("stc")
                    , g = s.data("edc")
                    , y = {};
                $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").not($("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").eq(f - m).get(0)).each(function () {
                    let T = $(this)
                        , A = T.data("rowhidden");
                    if (A == "")
                        return !0;
                    A = JSON.parse(A.replace(/\'/g, '"'));
                    for (let R in A)
                        y[R] = 0
                });
                let v = {}
                    , k = {}
                    , b = {};
                if ($("#luckysheet-filter-bycondition").next().is(":visible") && $("#luckysheet-filter-byvalue").next().is(":hidden") && $("#luckysheet-filter-selected span").data("value") != "null") {
                    let T = $("#luckysheet-filter-selected span")
                        , A = T.data("type")
                        , R = T.data("value");
                    if (b.value = R,
                        b.text = T.text(),
                        A == "0")
                        b.type = "0";
                    else if (A == "2") {
                        let I = $("#luckysheet-filter-menu .luckysheet-filter-selected-input2 input");
                        b.type = "2",
                            b.value1 = I.eq(0).val(),
                            b.value2 = I.eq(1).val()
                    } else
                        b.type = "1",
                            b.value1 = $("#luckysheet-filter-menu .luckysheet-filter-selected-input").eq(0).find("input").val();
                    for (let I = u + 1; I <= d; I++) {
                        if (I in y || store.flowdata[I] == null)
                            continue;
                        let F = store.flowdata[I][f];
                        if (R == "cellnull")
                            F != null && !isRealNull(F.v) && (k[I] = 0);
                        else if (R == "cellnonull")
                            (F == null || isRealNull(F.v)) && (k[I] = 0);
                        else if (R == "textinclude") {
                            let N = b.value1;
                            (F == null || isRealNull(F.v) || F.m.indexOf(N) == -1) && (k[I] = 0)
                        } else if (R == "textnotinclude") {
                            let N = b.value1;
                            F == null || isRealNull(F.v) || F.m.indexOf(N) > -1 && (k[I] = 0)
                        } else if (R == "textstart") {
                            let N = b.value1
                                , D = N.length;
                            (F == null || isRealNull(F.v) || F.m.substr(0, D) != N) && (k[I] = 0)
                        } else if (R == "textend") {
                            let N = b.value1
                                , D = N.length;
                            (F == null || isRealNull(F.v) || D > F.m.length || F.m.substr(F.m.length - D, D) != N) && (k[I] = 0)
                        } else if (R == "textequal") {
                            let N = b.value1;
                            (F == null || isRealNull(F.v) || F.m != N) && (k[I] = 0)
                        } else if (R == "dateequal") {
                            let N = generateCellValue(b.value1)[2];
                            F == null || isRealNull(F.v) ? k[I] = 0 : F.ct != null && F.ct.t == "d" ? parseInt(F.v) != N && (k[I] = 0) : k[I] = 0
                        } else if (R == "datelessthan") {
                            let N = generateCellValue(b.value1)[2];
                            F == null || isRealNull(F.v) ? k[I] = 0 : F.ct != null && F.ct.t == "d" ? parseInt(F.v) >= N && (k[I] = 0) : k[I] = 0
                        } else if (R == "datemorethan") {
                            let N = generateCellValue(b.value1)[2];
                            F == null || isRealNull(F.v) ? k[I] = 0 : F.ct != null && F.ct.t == "d" ? parseInt(F.v) <= N && (k[I] = 0) : k[I] = 0
                        } else if (R == "morethan") {
                            let N = parseFloat(b.value1);
                            F == null || isRealNull(F.v) ? k[I] = 0 : F.ct != null && F.ct.t == "n" ? F.v <= N && (k[I] = 0) : k[I] = 0
                        } else if (R == "moreequalthan") {
                            let N = parseFloat(b.value1);
                            F == null || isRealNull(F.v) ? k[I] = 0 : F.ct != null && F.ct.t == "n" ? F.v < N && (k[I] = 0) : k[I] = 0
                        } else if (R == "lessthan") {
                            let N = parseFloat(b.value1);
                            F == null || isRealNull(F.v) ? k[I] = 0 : F.ct != null && F.ct.t == "n" ? F.v >= N && (k[I] = 0) : k[I] = 0
                        } else if (R == "lessequalthan") {
                            let N = parseFloat(b.value1);
                            F == null || isRealNull(F.v) ? k[I] = 0 : F.ct != null && F.ct.t == "n" ? F.v > N && (k[I] = 0) : k[I] = 0
                        } else if (R == "equal") {
                            let N = parseFloat(b.value1);
                            F == null || isRealNull(F.v) ? k[I] = 0 : F.ct != null && F.ct.t == "n" ? F.v != N && (k[I] = 0) : k[I] = 0
                        } else if (R == "noequal") {
                            let N = parseFloat(b.value1);
                            F == null || isRealNull(F.v) ? k[I] = 0 : F.ct != null && F.ct.t == "n" ? F.v == N && (k[I] = 0) : k[I] = 0
                        } else if (R == "include") {
                            let N = parseFloat(b.value1), D = parseFloat(b.value2), E, P;
                            N < D ? (E = N,
                                P = D) : (P = N,
                                    E = D),
                                F == null || isRealNull(F.v) ? k[I] = 0 : F.ct != null && F.ct.t == "n" ? (F.v < E || F.v > P) && (k[I] = 0) : k[I] = 0
                        } else if (R == "noinclude") {
                            let N = parseFloat(b.value1), D = parseFloat(b.value2), E, P;
                            N < D ? (E = N,
                                P = D) : (P = N,
                                    E = D),
                                F == null || isRealNull(F.v) ? k[I] = 0 : F.ct != null && F.ct.t == "n" ? F.v >= E && F.v <= P && (k[I] = 0) : k[I] = 0
                        }
                    }
                } else {
                    $("#luckysheet-filter-byvalue-select .ListBox input[type='checkbox']").each(function (T, A) {
                        if ($(A).is(":visible") && $(A).is(":checked"))
                            return !0;
                        if ($(A).closest(".day").length > 0) {
                            let R = $(A).siblings("label").text();
                            Number(R) < 10 && (R = "0" + Number(R));
                            let I = $(A).closest(".monthBox").find(".month label").text().replace(t.filiterMonthText, "");
                            Number(I) < 10 && (I = "0" + Number(I));
                            let F = $(A).closest(".yearBox").find(".year label").text().replace(t.filiterYearText, "")
                                , N = t.filterDateFormatTip + "#$$$#" + F + "-" + I + "-" + R;
                            v[N] = "1"
                        }
                        if ($(A).closest(".textBox").length > 0) {
                            let R = $(A).closest(".textBox").data("filter");
                            v[R] = "1"
                        }
                    });
                    for (let T = u + 1; T <= d; T++) {
                        if (T in y || store.flowdata[T] == null)
                            continue;
                        let A = store.flowdata[T][f], R;
                        if ((A == null || isRealNull(A.v)) && (A == null ? void 0 : A.mc)) {
                            let { r: I, c: F } = A.mc
                                , N = store.flowdata[I][F];
                            R = N.v + "#$$$#" + N.m
                        } else if (A == null || isRealNull(A.v))
                            R = "null#$$$#null";
                        else if (A.ct != null && A.ct.t == "d") {
                            let I = mt("YYYY-MM-DD", A.v);
                            R = t.filterDateFormatTip + "#$$$#" + I
                        } else
                            R = A.v + "#$$$#" + A.m;
                        R in v && (k[T] = 0)
                    }
                }
                let w = $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").eq(f - m)
                    , x = $("#luckysheet-filter-byvalue-select .ListBox input[type='checkbox']:visible:checked").length < $("#luckysheet-filter-byvalue-select .ListBox input[type='checkbox']:visible").length || $("#luckysheet-filter-byvalue-input").val().length > 0 || $("#luckysheet-filter-bycondition").next().is(":visible") && $("#luckysheet-filter-byvalue").next().is(":hidden") && $("#luckysheet-filter-selected span").data("value") != "null"
                    , C = $.extend(!0, y, k)
                    , S = Ln.parseJsonParm(w.data("rowhidden"));
                zn(w, x, k, b, !0, u, d, f, m, g);
                let _ = lsDeepCopyObject(store.config);
                // (custom) the filter replaces rowhidden: rows of collapsed groups stay hidden
                if (_.rowhidden = C,
                    outlineHooks.reapply(_),
                    store.clearjfundo) {
                    let T = {};
                    T.type = "datachangeAll_filter",
                        T.sheetIndex = store.currentSheetIndex,
                        T.config = lsDeepCopyObject(store.config),
                        T.curconfig = _,
                        T.optionstate = x,
                        T.optionsindex = f - m,
                        T.rowhidden = lsDeepCopyObject(k),
                        T.rowhidenPre = lsDeepCopyObject(S),
                        b != null && (T.caljs = b),
                        store.jfundo.length = 0,
                        store.jfredo.push(T)
                }
                store.config = _,
                    store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                    server.saveParam("cg", store.currentSheetIndex, _.rowhidden, {
                        k: "rowhidden"
                    }),
                    Ct(store.flowdata.length, store.flowdata[0].length),
                    $("#luckysheet-filter-menu, #luckysheet-filter-submenu").hide(),
                    tl()
            })
    }
    var kn = lazyInit(() => {
        Et();
        Kt();
        Mt();
        el();
        dr();
        Xt();
        Ea();
        jt();
        Jt();
        vt();
        Ze();
        nl();
        mr();
        Na();
        _l();
        ht();
        Hr();
        Gt();
        ia();
        Pa();
        Al()
    }
    );

export { Dl, Qd, Si, kn, zn, clearFilterExec };
