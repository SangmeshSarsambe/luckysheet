import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Et, sheetPosition, rangeToAddress } from "./013-Et.store-getters.js";
import { ur, va } from "./015-va.browser.js";
import { lsDeepCopyArray, lsDeepCopyObject } from "./026-Kt.flowdata-control.js";
import { Dd, mo } from "./027-mo.js";
import { Qt, Rt, Xl } from "./032-Xl.js";
import { dataVerificationCtrl, pr } from "./046-pr.data-verification.js";
import { methods, Pl } from "./049-Pl.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Gc, pa } from "./092-pa.js";
import { be, nl } from "./098-nl.menu-button.js";

    function Hf(e, n, t, l, a) {
        let o = store.visibledatarow[t]
            , s = n - 1 == -1 ? 0 : store.visibledatarow[n - 1]
            , u = store.visibledatacolumn[a]
            , d = l - 1 == -1 ? 0 : store.visibledatacolumn[l - 1];
        $("#" + e).css({
            left: d,
            width: u - d - 1,
            top: s,
            height: o - s - 1
        })
    }
    function showSelectionHighlight(e = !1) {
        if ($("#luckysheet-cell-selected-boxs").show(),
            $("#luckysheet-cell-selected-boxs #luckysheet-cell-selected").siblings(".luckysheet-cell-selected").remove(),
            store.luckysheet_select_save.length > 0) {
            for (let t = 0; t < store.luckysheet_select_save.length; t++) {
                let l = store.luckysheet_select_save[t].row[0], a = store.luckysheet_select_save[t].row[1], o = store.luckysheet_select_save[t].column[0], s = store.luckysheet_select_save[t].column[1], u, d;
                store.luckysheet_select_save[t].row_focus == null ? u = l : u = store.luckysheet_select_save[t].row_focus,
                    store.luckysheet_select_save[t].column_focus == null ? d = o : d = store.luckysheet_select_save[t].column_focus;
                let f = store.visibledatarow[a]
                    , m = l - 1 == -1 ? 0 : store.visibledatarow[l - 1]
                    , g = store.visibledatacolumn[s]
                    , y = o - 1 == -1 ? 0 : store.visibledatacolumn[o - 1]
                    , v = store.visibledatarow[u]
                    , k = u - 1 == -1 ? 0 : store.visibledatarow[u - 1]
                    , b = store.visibledatacolumn[d]
                    , w = d - 1 == -1 ? 0 : store.visibledatacolumn[d - 1]
                    , x = be.mergeborer(store.flowdata, u, d);
                x && (v = x.row[1],
                    k = x.row[0],
                    b = x.column[1],
                    w = x.column[0]),
                    store.luckysheet_select_save[t].row = [l, a],
                    store.luckysheet_select_save[t].column = [o, s],
                    store.luckysheet_select_save[t].row_focus = u,
                    store.luckysheet_select_save[t].column_focus = d,
                    store.luckysheet_select_save[t].left = w,
                    store.luckysheet_select_save[t].width = b - w - 1,
                    store.luckysheet_select_save[t].top = k,
                    store.luckysheet_select_save[t].height = v - k - 1,
                    store.luckysheet_select_save[t].left_move = y,
                    store.luckysheet_select_save[t].width_move = g - y - 1,
                    store.luckysheet_select_save[t].top_move = m,
                    store.luckysheet_select_save[t].height_move = f - m - 1,
                    t == 0 ? store.luckysheet_select_save.length == 1 ? ur.mobilecheck() ? $("#luckysheet-cell-selected-boxs #luckysheet-cell-selected").css({
                        left: store.luckysheet_select_save[t].left_move,
                        width: store.luckysheet_select_save[t].width_move,
                        top: store.luckysheet_select_save[t].top_move,
                        height: store.luckysheet_select_save[t].height_move,
                        display: "block",
                        border: "1px solid #0188fb"
                    }).find(".luckysheet-cs-draghandle").css("display", "block").end().find(".luckysheet-cs-fillhandle").css("display", "none").end().find(".luckysheet-cs-touchhandle").css("display", "block") : $("#luckysheet-cell-selected-boxs #luckysheet-cell-selected").css({
                        left: store.luckysheet_select_save[t].left_move,
                        width: store.luckysheet_select_save[t].width_move,
                        top: store.luckysheet_select_save[t].top_move,
                        height: store.luckysheet_select_save[t].height_move,
                        display: "block",
                        border: "1px solid #0188fb"
                    }).find(".luckysheet-cs-draghandle").css("display", "block").end().find(".luckysheet-cs-fillhandle").css("display", "block").end().find(".luckysheet-cs-touchhandle").css("display", "none") : $("#luckysheet-cell-selected-boxs #luckysheet-cell-selected").css({
                        left: store.luckysheet_select_save[t].left_move,
                        width: store.luckysheet_select_save[t].width_move,
                        top: store.luckysheet_select_save[t].top_move,
                        height: store.luckysheet_select_save[t].height_move,
                        display: "block",
                        border: "1px solid rgba(1, 136, 251, 0.15)"
                    }).find(".luckysheet-cs-draghandle").css("display", "none").end().find(".luckysheet-cs-fillhandle").css("display", "none") : $("#luckysheet-cell-selected-boxs").append('<div class="luckysheet-cell-selected" style="left: ' + store.luckysheet_select_save[t].left_move + "px; width: " + store.luckysheet_select_save[t].width_move + "px; top: " + store.luckysheet_select_save[t].top_move + "px; height: " + store.luckysheet_select_save[t].height_move + 'px; border: 1px solid rgba(1, 136, 251, 0.15); display: block;"></div>'),
                    t == store.luckysheet_select_save.length - 1 && ($("#luckysheet-cell-selected-focus").css({
                        left: store.luckysheet_select_save[t].left,
                        width: store.luckysheet_select_save[t].width,
                        top: store.luckysheet_select_save[t].top,
                        height: store.luckysheet_select_save[t].height,
                        display: "block"
                    }),
                        ir(store.luckysheet_select_save[t].left_move, store.luckysheet_select_save[t].top_move, store.luckysheet_select_save[t].width_move, store.luckysheet_select_save[t].height_move, [l, a], [o, s]),
                        formula.fucntionboxshow(u, d),
                        dataVerificationCtrl.cellFocus(u, d))
            }
            by(store.luckysheet_select_save, e),
                Wo(),
                store.luckysheet_select_save.length == 1 && store.luckysheet_select_save[0].row[0] == store.luckysheet_select_save[0].row[1] && store.luckysheet_select_save[0].column[0] == store.luckysheet_select_save[0].column[1] && Dd(store.luckysheet_select_save[0].row[0], store.luckysheet_select_save[0].column[0]),
                Gc()
        }
        store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_select_save = store.luckysheet_select_save;
        let n = JSON.stringify(store.luckysheet_select_save);
        store.luckysheet_select_save_previous == null | store.luckysheet_select_save_previous !== n && methods.createHookFunction("rangeSelect", store.luckysheetfile[sheetPosition(store.currentSheetIndex)], store.luckysheet_select_save),
            store.luckysheet_select_save_previous = n
    }
    function by(e, n = !1) {
        let t = lsDeepCopyArray(e)
            , l = {}
            , a = {};
        for (let u = 0; u < t.length; u++) {
            let d = t[u].row[0]
                , f = t[u].row[1]
                , m = t[u].column[0]
                , g = t[u].column[1];
            l = om(l, d, f),
                a = om(a, m, g)
        }
        $("#luckysheet-rows-h-selected").empty();
        let o = sm(l);
        for (let u = 0; u < o.length; u++) {
            let d = o[u][0]
                , f = o[u][o[u].length - 1]
                , m = Qt(f)[1]
                , g = Qt(d)[0];
            $("#luckysheet-rows-h-selected").append('<div class="luckysheet-rows-h-selected" style="top: ' + g + "px; height: " + (m - g - 1) + 'px; display: block; background-color: rgba(76, 76, 76, 0.1);"></div>')
        }
        $("#luckysheet-cols-h-selected").empty();
        let s = sm(a);
        for (let u = 0; u < s.length; u++) {
            let d = s[u][0]
                , f = s[u][s[u].length - 1]
                , m = Rt(f)[1]
                , g = Rt(d)[0];
            $("#luckysheet-cols-h-selected").append('<div class="luckysheet-cols-h-selected" style="left: ' + g + "px; width: " + (m - g - 1) + 'px; display: block; background-color: rgba(76, 76, 76, 0.1);"></div>')
        }
    }
    function om(e, n, t) {
        let l = lsDeepCopyObject(e);
        for (let a = n; a <= t; a++)
            a in l || (l[a] = 0);
        return l
    }
    function sm(e) {
        let n = [];
        for (let a in e)
            n.push(a);
        n.sort(function (a, o) {
            return a - o
        });
        let t = []
            , l = [];
        if (n.length > 1)
            for (let a = 1; a < n.length; a++)
                n[a] - n[a - 1] == 1 ? (l.push(n[a - 1]),
                    a == n.length - 1 && (l.push(n[a]),
                        t.push(l))) : a == 1 ? a == n.length - 1 ? (l.push(n[a - 1]),
                            t.push(l),
                            t.push([n[a]])) : t.push(n[0]) : a == n.length - 1 ? (l.push(n[a - 1]),
                                t.push(l),
                                t.push([n[a]])) : (l.push(n[a - 1]),
                                    t.push(l),
                                    l = []);
        else
            t.push([n[0]]);
        return t
    }
    function Yr(e) {
        e == null && (e = store.luckysheet_select_save),
            e = JSON.parse(JSON.stringify(e));
        let n = !1
            , t = {};
        for (let l = 0; l < e.length; l++) {
            let a = e[l].row[0]
                , o = e[l].row[1]
                , s = e[l].column[0]
                , u = e[l].column[1];
            for (let d = a; d <= o; d++)
                for (let f = s; f <= u; f++)
                    if (d + "_" + f in t) {
                        n = !0;
                        break
                    } else
                        t[d + "_" + f] = 0
        }
        return n
    }
    function Vn() {
        let e = store.visibledatacolumn
            , n = store.visibledatarow;
        store.cooperativeEdit.changeCollaborationSize.forEach(t => {
            if (t.i == store.currentSheetIndex) {
                let l = t.v.column
                    , a = e[l[0]] - 1;
                t.v.column[0] !== 0 && (a = e[l[1]] - e[l[0] - 1] - (l[1] - l[0] + 1));
                let o = t.v.row
                    , s = n[o[0]] - 1;
                t.v.row[0] !== 0 && (s = n[o[1]] - n[o[0] - 1] - (o[1] - o[0] + 1));
                let u = store.cooperativeEdit.merge_range
                    , d = e[t.v.column[0] - 1] - 1
                    , f = n[t.v.row[0] - 1] - 1;
                if (store.config.columnlen !== null) {
                    for (let v in store.config.columnlen)
                        if (t.v.column[0] <= v && v <= t.v.column[1]) {
                            store.luckysheet_cols_change_size_start[1] = v - 0;
                            break
                        }
                }
                if (store.config.rowlen !== null) {
                    for (let v in store.config.rowlen)
                        if (t.v.row[0] <= v && v <= t.v.row[1]) {
                            store.luckysheet_rows_change_size_start[1] = v - 0;
                            break
                        }
                }
                if (t.v.column[0] <= store.luckysheet_cols_change_size_start[1] && store.luckysheet_cols_change_size_start[1] <= t.v.column[1])
                    if (store.luckysheet_cols_change_size_start[1] == 0)
                        a = e[0] - 1;
                    else {
                        let v = t.v.column;
                        a = e[v[1]] - e[v[0] - 1] - (v[1] - v[0] + 1)
                    }
                if (t.v.row[0] <= store.luckysheet_rows_change_size_start[1] && store.luckysheet_rows_change_size_start[1] <= t.v.row[1])
                    if (store.luckysheet_rows_change_size_start[1] == 0)
                        s = n[0] - 1;
                    else {
                        let v = t.v.row;
                        s = n[v[1]] - n[v[0] - 1] - (v[1] - v[0] + 1)
                    }
                if (Object.keys(u).length > 0) {
                    let v = !1;
                    if (u.v.length > 1 && (v = u.v[1][0] == null || Object.keys(u.v[1][0]).length > 0),
                        u.v[0].length > 1 && (v = u.v[0][1] == null || Object.keys(u.v[0][1]).length > 0),
                        v) {
                        let k = u.column[0] <= t.v.column[0] && u.column[1] >= t.v.column[1];
                        if (d = e[u.column[0] - 1] - 1,
                            f = n[u.row[0] - 1] - 1,
                            a = e[u.column[1]] - 1,
                            s = n[u.row[1]] - 1,
                            k) {
                            if (u.column[0] !== 0) {
                                let w = u.column;
                                a = e[w[1]] - e[w[0] - 1] - (w[1] - w[0] + 1)
                            } else
                                d = 0;
                            t.v.column = u.column
                        }
                        if (u.row[0] <= t.v.row[0] && u.row[1] >= t.v.row[1]) {
                            if (u.row[0] !== 0) {
                                let w = u.row;
                                s = n[w[1]] - n[w[0] - 1] - (w[1] - w[0] + 1)
                            } else
                                f = 0;
                            t.v.row = u.row
                        }
                    } else
                        a = e[l[0]] - e[l[0] - 1] - 1,
                            l[0] === 0 && (a = e[l[0]] - 1),
                            s = n[o[0]] - n[o[0] - 1] - 1,
                            o[0] === 0 && (s = n[o[0]] - 1)
                }
                $("#luckysheet-multipleRange-show-" + t.id).css({
                    height: s,
                    width: a,
                    top: f + "px",
                    left: d + "px"
                });
                let y = $("#luckysheet-multipleRange-show-" + t.id)[0].offsetHeight - 1;
                $("#luckysheet-multipleRange-show-" + t.id + ">.username").css({
                    bottom: y + "px"
                })
            }
        }
        )
    }
    function Lt(e) {
        if ($("#luckysheet-selection-copy").empty(),
            e == null && (e = store.luckysheet_selection_range),
            e = JSON.parse(JSON.stringify(e)),
            e.length > 0)
            for (let n = 0; n < e.length; n++) {
                let t = e[n].row[0]
                    , l = e[n].row[1]
                    , a = e[n].column[0]
                    , o = e[n].column[1]
                    , s = store.visibledatarow[l]
                    , u = t - 1 == -1 ? 0 : store.visibledatarow[t - 1]
                    , d = store.visibledatacolumn[o]
                    , f = a - 1 == -1 ? 0 : store.visibledatacolumn[a - 1]
                    , m = '<div class="luckysheet-selection-copy" style="display: block; left: ' + f + "px; width: " + (d - f - 1) + "px; top: " + u + "px; height: " + (s - u - 1) + 'px;"><div class="luckysheet-selection-copy-top luckysheet-copy"></div><div class="luckysheet-selection-copy-right luckysheet-copy"></div><div class="luckysheet-selection-copy-bottom luckysheet-copy"></div><div class="luckysheet-selection-copy-left luckysheet-copy"></div><div class="luckysheet-selection-copy-hc"></div></div>';
                $("#luckysheet-selection-copy").append(m)
            }
    }
    function ir(e, n, t, l, a, o) {
        let s = a[1] - a[0] + 1
            , u = o[1] - o[0] + 1
            , d = store.luckysheetTableContentHW[0]
            , f = store.luckysheetTableContentHW[1]
            , m = $("#luckysheet-cell-main").scrollLeft()
            , g = $("#luckysheet-cell-main").scrollTop()
            , v = getLocale().info;
        if (s >= 4) {
            let k = e - 25;
            k < 0 && (k = e + 5),
                k < m && (k = m + 10);
            let b = n + l / 2;
            l > f && (b = g + f / 2),
                $("#luckysheet-row-count-show").css({
                    left: k,
                    top: b,
                    display: "block",
                    width: "11px"
                }).html("<div>" + s.toString().split("").join("</div><div>") + "</div><div>" + v.row + "</div>")
        } else
            $("#luckysheet-row-count-show").hide();
        if (u >= 4) {
            let k = n - 25;
            k < 0 && (k = n + 5),
                k < g && (k = g + 10);
            let b = e + t / 2;
            t > d && (b = m + d / 2),
                $("#luckysheet-column-count-show").css({
                    left: b,
                    top: k,
                    display: "block"
                }).text(u + v.column)
        } else
            $("#luckysheet-column-count-show").hide()
    }
    function Wo() {
        let e = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
            , n = e.row_focus
            , t = e.column_focus;
        store.config.merge != null && n + "_" + t in store.config.merge ? $("#luckysheet-helpbox-cell").text(rangeToAddress(store.currentSheetIndex, {
            column: [t, t],
            row: [n, n]
        })) : $("#luckysheet-helpbox-cell").text(rangeToAddress(store.currentSheetIndex, e))
    }
    var Xt = lazyInit(() => {
        nl();
        Ht();
        mo();
        Xl();
        va();
        pr();
        Et();
        Ze();
        Pl();
        vt();
        pa()
    }
    );

export { Hf, Lt, Vn, Wo, Xt, Yr, ir, showSelectionHighlight };
