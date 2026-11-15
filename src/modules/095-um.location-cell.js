import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Mt, de, isRealNull } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { ft, jt } from "./012-jt.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { lsDeepCopyArray } from "./026-Kt.flowdata-control.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { $e, mr } from "./067-mr.condition-format.js";
import { Xt, showSelectionHighlight } from "./093-Xt.js";
import { ht, xe } from "./099-ht.js";

    var xy, Xr, um = lazyInit(() => {
        ht();
        Et();
        Mt();
        Mt();
        el();
        jt();
        Xt();
        mr();
        Ze();
        vt();
        xy = {
            createDialog: function () {
                $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-locationCell-dialog").remove();
                let e = getLocale()
                    , n = e.findAndReplace
                    , t = e.button
                    , l = '<div class="listbox"><div class="listItem"><input type="radio" name="locationType" checked="checked" id="locationConstant"><label for="locationConstant">' + n.locationConstant + '</label><div class="subbox"><div class="subItem"><input type="checkbox" checked="checked" class="date" id="locationConstantDate"><label for="locationConstantDate">' + n.locationDate + '</label></div><div class="subItem"><input type="checkbox" checked="checked" class="number" id="locationConstantNumber"><label for="locationConstantNumber">' + n.locationDigital + '</label></div><div class="subItem"><input type="checkbox" checked="checked" class="string" id="locationConstantString"><label for="locationConstantString">' + n.locationString + '</label></div><div class="subItem"><input type="checkbox" checked="checked" class="boolean" id="locationConstantBoolean"><label for="locationConstantBoolean">' + n.locationBool + '</label></div><div class="subItem"><input type="checkbox" checked="checked" class="error" id="locationConstantError"><label for="locationConstantError">' + n.locationBool + '</label></div></div></div><div class="listItem"><input type="radio" name="locationType" id="locationFormula"><label for="locationFormula">' + n.locationFormula + '</label><div class="subbox"><div class="subItem"><input type="checkbox" checked="checked" class="date" id="locationFormulaDate" disabled="true"><label for="locationFormulaDate" style="color: #666">' + n.locationDate + '</label></div><div class="subItem"><input type="checkbox" checked="checked" class="number" id="locationFormulaNumber" disabled="true"><label for="locationFormulaNumber" style="color: #666">' + n.locationDigital + '</label></div><div class="subItem"><input type="checkbox" checked="checked" class="string" id="locationFormulaString" disabled="true"><label for="locationFormulaString" style="color: #666">' + n.locationString + '</label></div><div class="subItem"><input type="checkbox" checked="checked" class="boolean" id="locationFormulaBoolean" disabled="true"><label for="locationFormulaBoolean" style="color: #666">' + n.locationBool + '</label></div><div class="subItem"><input type="checkbox" checked="checked" class="error" id="locationFormulaError" disabled="true"><label for="locationFormulaError" style="color: #666">' + n.locationError + '</label></div></div></div><div class="listItem"><input type="radio" name="locationType" id="locationNull"><label for="locationNull">' + n.locationNull + '</label></div><div class="listItem"><input type="radio" name="locationType" id="locationCF"><label for="locationCF">' + n.locationCondition + '</label></div><div class="listItem"><input type="radio" name="locationType" id="locationStepRow"><label for="locationStepRow">' + n.locationRowSpan + '</label></div><div class="listItem"><input type="radio" name="locationType" id="locationStepColumn"><label for="locationStepColumn">' + n.locationColumnSpan + "</label></div></div>";
                $("body").append(xe(ft, {
                    id: "luckysheet-locationCell-dialog",
                    addclass: "luckysheet-locationCell-dialog",
                    title: n.location,
                    content: l,
                    botton: '<button id="luckysheet-locationCell-dialog-confirm" class="btn btn-primary">' + t.confirm + '</button><button class="btn btn-default luckysheet-model-close-btn">' + t.cancel + "</button>",
                    style: "z-index:100003"
                }));
                let a = $("#luckysheet-locationCell-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 400).end()
                    , o = a.outerHeight()
                    , s = a.outerWidth()
                    , u = $(window).width()
                    , d = $(window).height()
                    , f = $(document).scrollLeft()
                    , m = $(document).scrollTop();
                $("#luckysheet-locationCell-dialog").css({
                    left: (u + f - s) / 2,
                    top: (d + m - o) / 3
                }).show()
            },
            init: function () {
                let e = this
                    , n = getLocale().findAndReplace;
                $(document).on("click", "#luckysheet-locationCell-dialog .listItem input:radio", function (t) {
                    $("#luckysheet-locationCell-dialog .listItem input:checkbox").prop("disabled", !0),
                        $("#luckysheet-locationCell-dialog .listItem .subbox label").css("color", "#666"),
                        $(this).siblings(".subbox").find("input:checkbox").removeAttr("disabled"),
                        $(this).siblings(".subbox").find("label").css("color", "#000")
                }),
                    $(document).off("click.locationCellConfirm").on("click.locationCellConfirm", "#luckysheet-locationCell-dialog #luckysheet-locationCell-dialog-confirm", function () {
                        $("#luckysheet-modal-dialog-mask").hide(),
                            $("#luckysheet-locationCell-dialog").hide();
                        let t = $("#luckysheet-locationCell-dialog .listItem input:radio:checked")
                            , l = t.attr("id");
                        if (l == "locationConstant" || l == "locationFormula") {
                            let a = t.siblings(".subbox").find("input:checkbox:checked"), o;
                            if (a.length == 0)
                                return;
                            if (a.length == 5)
                                o = "all";
                            else {
                                let u = [];
                                for (let d = 0; d < a.length; d++)
                                    $(a[d]).hasClass("date") ? u.push("d") : $(a[d]).hasClass("number") ? u.push("n") : $(a[d]).hasClass("string") ? u.push("s,g") : $(a[d]).hasClass("boolean") ? u.push("b") : $(a[d]).hasClass("error") && u.push("e");
                                o = u.join(",")
                            }
                            let s;
                            store.luckysheet_select_save.length == 0 || store.luckysheet_select_save.length == 1 && store.luckysheet_select_save[0].row[0] == store.luckysheet_select_save[0].row[1] && store.luckysheet_select_save[0].column[0] == store.luckysheet_select_save[0].column[1] ? s = [{
                                row: [0, store.flowdata.length - 1],
                                column: [0, store.flowdata[0].length - 1]
                            }] : s = lsDeepCopyArray(store.luckysheet_select_save),
                                e.apply(s, l, o)
                        } else if (l == "locationStepRow") {
                            if (store.luckysheet_select_save.length == 0 || store.luckysheet_select_save.length == 1 && store.luckysheet_select_save[0].row[0] == store.luckysheet_select_save[0].row[1]) {
                                de() ? alert(n.locationTiplessTwoRow) : tooltip.info("", n.locationTiplessTwoRow);
                                return
                            }
                            let a = lsDeepCopyArray(store.luckysheet_select_save);
                            e.apply(a, "locationStepRow")
                        } else if (l == "locationStepColumn") {
                            if (store.luckysheet_select_save.length == 0 || store.luckysheet_select_save.length == 1 && store.luckysheet_select_save[0].column[0] == store.luckysheet_select_save[0].column[1]) {
                                de() ? alert(n.locationTiplessTwoColumn) : tooltip.info("", n.locationTiplessTwoColumn);
                                return
                            }
                            let a = lsDeepCopyArray(store.luckysheet_select_save);
                            e.apply(a, "locationStepColumn")
                        } else {
                            let a;
                            store.luckysheet_select_save.length == 0 || store.luckysheet_select_save.length == 1 && store.luckysheet_select_save[0].row[0] == store.luckysheet_select_save[0].row[1] && store.luckysheet_select_save[0].column[0] == store.luckysheet_select_save[0].column[1] ? a = [{
                                row: [0, store.flowdata.length - 1],
                                column: [0, store.flowdata[0].length - 1]
                            }] : a = lsDeepCopyArray(store.luckysheet_select_save),
                                e.apply(a, l)
                        }
                    })
            },
            apply: function (e, n, t) {
                let l = getLocale().findAndReplace
                    , a = [];
                if (n == "locationFormula" || n == "locationConstant" || n == "locationNull") {
                    let o = null
                        , s = null
                        , u = null
                        , d = null
                        , f = {};
                    for (let m = 0; m < e.length; m++) {
                        let g = e[m].row[0]
                            , y = e[m].row[1]
                            , v = e[m].column[0]
                            , k = e[m].column[1];
                        (o == null || o < g) && (o = g),
                            (s == null || s > y) && (s = y),
                            (u == null || u < v) && (u = v),
                            (d == null || d > k) && (d = k);
                        for (let b = g; b <= y; b++)
                            for (let w = v; w <= k; w++) {
                                let x = store.flowdata[b][w];
                                x != null && x.mc != null && (x = store.flowdata[x.mc.r][x.mc.c]),
                                    (n == "locationFormula" && x != null && !isRealNull(x.v) && x.f != null && (t == "all" || x.ct != null && t.indexOf(x.ct.t) > -1) || n == "locationConstant" && x != null && !isRealNull(x.v) && (t == "all" || x.ct != null && t.indexOf(x.ct.t) > -1) || n == "locationNull" && (x == null || isRealNull(x.v))) && (f[b + "_" + w] = 0)
                            }
                    }
                    a = this.getRangeArr(o, s, u, d, f, a)
                } else if (n == "locationCF") {
                    let o = sheetPosition(store.currentSheetIndex)
                        , s = store.luckysheetfile[o].luckysheet_conditionformat_save
                        , u = store.luckysheetfile[o].data;
                    if (s == null || s.length == 0) {
                        de() ? alert(l.locationTipNotFindCell) : tooltip.info("", l.locationTipNotFindCell);
                        return
                    }
                    if (computeMap = $e.compute(s, u),
                        Object.keys(computeMap).length == 0) {
                        de() ? alert(l.locationTipNotFindCell) : tooltip.info("", l.locationTipNotFindCell);
                        return
                    }
                    let d = null
                        , f = null
                        , m = null
                        , g = null
                        , y = {};
                    for (let v = 0; v < e.length; v++) {
                        let k = e[v].row[0]
                            , b = e[v].row[1]
                            , w = e[v].column[0]
                            , x = e[v].column[1];
                        (d == null || d < k) && (d = k),
                            (f == null || f > b) && (f = b),
                            (m == null || m < w) && (m = w),
                            (g == null || g > x) && (g = x);
                        for (let C = k; C <= b; C++)
                            for (let S = w; S <= x; S++)
                                C + "_" + S in computeMap && (y[C + "_" + S] = 0)
                    }
                    a = this.getRangeArr(d, f, m, g, y, a)
                } else if (n == "locationStepRow")
                    for (let o = 0; o < e.length; o++) {
                        if (e[o].row[0] == e[o].row[1])
                            continue;
                        let s = e[o].row[0]
                            , u = e[o].row[1]
                            , d = e[o].column[0]
                            , f = e[o].column[1];
                        for (let m = s; m <= u; m++)
                            (m - s) % 2 == 0 && a.push({
                                row: [m, m],
                                column: [d, f]
                            })
                    }
                else if (n == "locationStepColumn")
                    for (let o = 0; o < e.length; o++) {
                        if (e[o].column[0] == e[o].column[1])
                            continue;
                        let s = e[o].row[0]
                            , u = e[o].row[1]
                            , d = e[o].column[0]
                            , f = e[o].column[1];
                        for (let m = d; m <= f; m++)
                            (m - d) % 2 == 0 && a.push({
                                row: [s, u],
                                column: [m, m]
                            })
                    }
                if (a.length == 0)
                    de() ? alert(l.locationTipNotFindCell) : tooltip.info("", l.locationTipNotFindCell);
                else {
                    store.luckysheet_select_save = a,
                        showSelectionHighlight();
                    let o = $("#luckysheet-cell-main").scrollLeft()
                        , s = $("#luckysheet-cell-main").scrollTop()
                        , u = $("#luckysheet-cell-main").height()
                        , d = $("#luckysheet-cell-main").width()
                        , f = store.luckysheet_select_save[0].row[0]
                        , m = store.luckysheet_select_save[0].row[1]
                        , g = store.luckysheet_select_save[0].column[0]
                        , y = store.luckysheet_select_save[0].column[1]
                        , v = store.visibledatarow[m]
                        , k = f - 1 == -1 ? 0 : store.visibledatarow[f - 1]
                        , b = store.visibledatacolumn[y]
                        , w = g - 1 == -1 ? 0 : store.visibledatacolumn[g - 1];
                    b - o - d + 20 > 0 ? $("#luckysheet-scrollbar-x").scrollLeft(b - d + 20) : w - o - 20 < 0 && $("#luckysheet-scrollbar-x").scrollLeft(w - 20),
                        v - s - u + 20 > 0 ? $("#luckysheet-scrollbar-y").scrollTop(v - u + 20) : k - s - 20 < 0 && $("#luckysheet-scrollbar-y").scrollTop(k - 20)
                }
            },
            getRangeArr(e, n, t, l, a, o) {
                if (Object.keys(a).length == 0)
                    return o;
                let s = this
                    , u = null
                    , d = null
                    , f = null
                    , m = null;
                for (let g = e; g <= n; g++)
                    for (let y = t; y <= l; y++) {
                        let v = store.flowdata[g][y];
                        if (g + "_" + y in a)
                            if (v != null && v.mc != null)
                                if (f == null) {
                                    let k = {
                                        row: [v.mc.r, v.mc.r + v.mc.rs - 1],
                                        column: [v.mc.c, v.mc.c + v.mc.cs - 1]
                                    };
                                    return o.push(k),
                                        a = s.deleteCellInSave(a, k),
                                        s.getRangeArr(e, n, t, l, a, o)
                                } else if (y < m) {
                                    let k = {
                                        row: [u, d],
                                        column: [f, m]
                                    };
                                    return o.push(k),
                                        a = s.deleteCellInSave(a, k),
                                        s.getRangeArr(e, n, t, l, a, o)
                                } else
                                    break;
                            else
                                f == null ? (f = y,
                                    m = y,
                                    u = g,
                                    d = g) : y > m && (m = y);
                        else if (f != null) {
                            if (v != null && v.mc != null)
                                break;
                            if (!(y < f))
                                if (y <= m) {
                                    let k = {
                                        row: [u, d],
                                        column: [f, m]
                                    };
                                    return o.push(k),
                                        a = s.deleteCellInSave(a, k),
                                        s.getRangeArr(e, n, t, l, a, o)
                                } else
                                    d = g
                        }
                    }
                if (f != null) {
                    let g = {
                        row: [u, d],
                        column: [f, m]
                    };
                    return o.push(g),
                        a = s.deleteCellInSave(a, g),
                        s.getRangeArr(e, n, t, l, a, o)
                }
            },
            deleteCellInSave(e, n) {
                for (let t = n.row[0]; t <= n.row[1]; t++)
                    for (let l = n.column[0]; l <= n.column[1]; l++)
                        delete e[t + "_" + l];
                return e
            }
        },
            Xr = xy
    }
    );

export { Xr, um };
