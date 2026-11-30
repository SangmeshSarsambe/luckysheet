import { lazyInit, Ml } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Mt, de, isRealNull } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { ft, jt, ya } from "./012-jt.js";
import { Et, sheetPosition, rangeToAddress } from "./013-Et.store-getters.js";
import { lsDeepCopyArray } from "./026-Kt.flowdata-control.js";
import { Oe, Yt } from "./030-Yt.js";
import { yn } from "./035-yn.js";
import { Al, generateCellValue } from "./038-Al.js";
import { $r, _l } from "./055-_l.js";
import { Gt, redrawGrid } from "./063-Gt.refresh-undo.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Lt, Xt } from "./093-Xt.js";
import { typeOf, ht, columnIndexToLetters, xe } from "./099-ht.js";

    var So, bp, $e, mr = lazyInit(() => {
        Et();
        ht();
        Ht();
        Mt();
        el();
        Gt();
        Yt();
        Al();
        jt();
        Jt();
        Xt();
        gl();
        vt();
        _l();
        Ze();
        So = Ml(yn()),
            bp = {
                fileClone: [],
                editorRule: null,
                ruleTypeHtml: function () {
                    let e = getLocale().conditionformat;
                    return `<div class="ruleTypeBox">
                    <div class="ruleTypeItem">
                        <span class="icon iconfont luckysheet-iconfont-youjiantou"></span>
                        <span>${e.ruleTypeItem1}</span>
                    </div>
                    <div class="ruleTypeItem">
                        <span class="icon iconfont luckysheet-iconfont-youjiantou"></span>
                        <span>${e.ruleTypeItem2}</span>
                    </div>
                    <div class="ruleTypeItem">
                        <span class="icon iconfont luckysheet-iconfont-youjiantou"></span>
                        <span>${e.ruleTypeItem3}</span>
                    </div>
                    <div class="ruleTypeItem">
                        <span class="icon iconfont luckysheet-iconfont-youjiantou"></span>
                        <span>${e.ruleTypeItem4}</span>
                    </div>
                    <div class="ruleTypeItem">
                        <span class="icon iconfont luckysheet-iconfont-youjiantou"></span>
                        <span>${e.ruleTypeItem5}</span>
                    </div>
                    <div class="ruleTypeItem">
                        <span class="icon iconfont luckysheet-iconfont-youjiantou"></span>
                        <span>${e.ruleTypeItem6}</span>
                    </div>
                </div>`
                },
                textCellColorHtml: function () {
                    let e = getLocale().conditionformat;
                    return `<div id="textCellColor">
                    <div class="colorbox">
                        <input id="checkTextColor" type="checkbox" checked="checked">
                        <label for="checkTextColor">${e.textColor}\uFF1A</label>
                        <input id="textcolorshow" data-tips="${e.textColor}" data-func="background" class="luckysheet-conditionformat-config-color" type="text" value="#9c0006" style="display: none;">
                    </div>
                    <div class="colorbox">
                        <input id="checkCellColor" type="checkbox" checked="checked">
                        <label for="checkCellColor">${e.cellColor}\uFF1A</label>
                        <input id="cellcolorshow" data-tips="${e.cellColor}" data-func="background" class="luckysheet-conditionformat-config-color" type="text" value="#ffc7ce" style="display: none;">
                    </div>
                </div>`
                },
                selectRange: [],
                selectStatus: !1,
                dataBarList: [{
                    format: ["#638ec6", "#ffffff"]
                }, {
                    format: ["#63c384", "#ffffff"]
                }, {
                    format: ["#ff555a", "#ffffff"]
                }, {
                    format: ["#ffb628", "#ffffff"]
                }, {
                    format: ["#008aef", "#ffffff"]
                }, {
                    format: ["#d6007b", "#ffffff"]
                }, {
                    format: ["#638ec6"]
                }, {
                    format: ["#63c384"]
                }, {
                    format: ["#ff555a"]
                }, {
                    format: ["#ffb628"]
                }, {
                    format: ["#008aef"]
                }, {
                    format: ["#d6007b"]
                }],
                colorGradationList: [{
                    format: ["rgb(99, 190, 123)", "rgb(255, 235, 132)", "rgb(248, 105, 107)"]
                }, {
                    format: ["rgb(248, 105, 107)", "rgb(255, 235, 132)", "rgb(99, 190, 123)"]
                }, {
                    format: ["rgb(99, 190, 123)", "rgb(252, 252, 255)", "rgb(248, 105, 107)"]
                }, {
                    format: ["rgb(248, 105, 107)", "rgb(252, 252, 255)", "rgb(99, 190, 123)"]
                }, {
                    format: ["rgb(90, 138, 198)", "rgb(252, 252, 255)", "rgb(248, 105, 107)"]
                }, {
                    format: ["rgb(248, 105, 107)", "rgb(252, 252, 255)", "rgb(90, 138, 198)"]
                }, {
                    format: ["rgb(252, 252, 255)", "rgb(248, 105, 107)"]
                }, {
                    format: ["rgb(248, 105, 107)", "rgb(252, 252, 255)"]
                }, {
                    format: ["rgb(99, 190, 123)", "rgb(252, 252, 255)"]
                }, {
                    format: ["rgb(252, 252, 255)", "rgb(99, 190, 123)"]
                }, {
                    format: ["rgb(99, 190, 123)", "rgb(255, 235, 132)"]
                }, {
                    format: ["rgb(255, 235, 132)", "rgb(99, 190, 123)"]
                }],
                init: function () {
                    let e = this
                        , n = getLocale().conditionformat;
                    $(document).off("change.CFchooseSheet").on("change.CFchooseSheet", "#luckysheet-administerRule-dialog .chooseSheet", function () {
                        let t = $("#luckysheet-administerRule-dialog .chooseSheet option:selected").val();
                        e.getConditionRuleList(t)
                    }),
                        $(document).off("click.CFadministerRuleItem").on("click.CFadministerRuleItem", "#luckysheet-administerRule-dialog .ruleList .listBox .item", function () {
                            $(this).addClass("on").siblings().removeClass("on")
                        }),
                        $(document).off("click.CFadministerRuleConfirm").on("click.CFadministerRuleConfirm", "#luckysheet-administerRule-dialog-confirm", function () {
                            if (!$r(store.currentSheetIndex))
                                return;
                            let t = lsDeepCopyArray(store.luckysheetfile)
                                , l = e.getHistoryRules(t)
                                , a = lsDeepCopyArray(e.fileClone);
                            for (let u = 0; u < a.length; u++) {
                                let d = a[u].index;
                                store.luckysheetfile[sheetPosition(d)].luckysheet_conditionformat_save = a[sheetPosition(d)].luckysheet_conditionformat_save
                            }
                            let o = lsDeepCopyArray(store.luckysheetfile)
                                , s = e.getCurrentRules(o);
                            if (e.ref(l, s),
                                $("#luckysheet-modal-dialog-mask").hide(),
                                $("#luckysheet-administerRule-dialog").hide(),
                                server.allowUpdate) {
                                let u = lsDeepCopyArray(store.luckysheetfile);
                                for (let d = 0; d < u.length; d++)
                                    server.saveParam("all", u[d].index, u[d].luckysheet_conditionformat_save, {
                                        k: "luckysheet_conditionformat_save"
                                    })
                            }
                        }),
                        $(document).off("click.CFadministerRuleClose").on("click.CFadministerRuleClose", "#luckysheet-administerRule-dialog-close", function () {
                            $("#luckysheet-modal-dialog-mask").hide(),
                                $("#luckysheet-administerRule-dialog").hide(),
                                e.fileClone = []
                        }),
                        $(document).off("click.CFadministerRuleFa").on("click.CFadministerRuleFa", "#luckysheet-administerRule-dialog .item .fa-table", function () {
                            $(this).parents("#luckysheet-administerRule-dialog").hide();
                            let t = $("#luckysheet-administerRule-dialog .chooseSheet select option:selected").val();
                            t != store.currentSheetIndex && sheetManage.changeSheetExec(t);
                            let l = $(this).siblings("input").val().trim()
                                , a = $(this).parents(".item").attr("data-item");
                            e.multiRangeDialog(a, l),
                                e.selectRange = [];
                            let o = e.getRangeByTxt(l);
                            if (o.length > 0)
                                for (let s = 0; s < o.length; s++) {
                                    let u = o[s].row[0]
                                        , d = o[s].row[1]
                                        , f = o[s].column[0]
                                        , m = o[s].column[1]
                                        , g = store.visibledatarow[d]
                                        , y = u - 1 == -1 ? 0 : store.visibledatarow[u - 1]
                                        , v = store.visibledatacolumn[m]
                                        , k = f - 1 == -1 ? 0 : store.visibledatacolumn[f - 1];
                                    e.selectRange.push({
                                        left: k,
                                        width: v - k - 1,
                                        top: y,
                                        height: g - y - 1,
                                        left_move: k,
                                        width_move: v - k - 1,
                                        top_move: y,
                                        height_move: g - y - 1,
                                        row: [u, d],
                                        column: [f, m],
                                        row_focus: u,
                                        column_focus: f
                                    })
                                }
                            Lt(e.selectRange)
                        }),
                        $(document).off("click.CFmultiRangeConfirm").on("click.CFmultiRangeConfirm", "#luckysheet-multiRange-dialog-confirm", function () {
                            $(this).parents("#luckysheet-multiRange-dialog").hide();
                            let t = $(this).attr("data-item")
                                , l = $(this).parents("#luckysheet-multiRange-dialog").find("input").val();
                            $("#luckysheet-administerRule-dialog .item[data-item=" + t + "] input").val(l);
                            let a = $("#luckysheet-administerRule-dialog .chooseSheet option:selected").val();
                            e.fileClone[sheetPosition(a)].luckysheet_conditionformat_save[t].cellrange = e.getRangeByTxt(l),
                                $("#luckysheet-modal-dialog-mask").show(),
                                $("#luckysheet-administerRule-dialog").show(),
                                Lt([])
                        }),
                        $(document).off("click.CFmultiRangeClose").on("click.CFmultiRangeClose", "#luckysheet-multiRange-dialog-close", function () {
                            $(this).parents("#luckysheet-multiRange-dialog").hide(),
                                $("#luckysheet-modal-dialog-mask").show(),
                                $("#luckysheet-administerRule-dialog").show(),
                                $("#luckysheet-formula-functionrange-select").hide(),
                                $("#luckysheet-row-count-show").hide(),
                                $("#luckysheet-column-count-show").hide(),
                                Lt([])
                        }),
                        $(document).off("click.CFnewConditionRule").on("click.CFnewConditionRule", "#newConditionRule", function () {
                            let t = $("#luckysheet-administerRule-dialog .chooseSheet option:selected").val();
                            if (!!$r(t)) {
                                if (store.luckysheet_select_save.length == 0) {
                                    de() ? alert(n.pleaseSelectRange) : tooltip.info(n.pleaseSelectRange, "");
                                    return
                                }
                                e.newConditionRuleDialog(1)
                            }
                        }),
                        $(document).off("click.CFnewConditionRuleConfirm").on("click.CFnewConditionRuleConfirm", "#luckysheet-newConditionRule-dialog-confirm", function () {
                            if (!$r(store.currentSheetIndex))
                                return;
                            let t = $("#luckysheet-newConditionRule-dialog .ruleTypeItem.on").index(), l = $("#luckysheet-newConditionRule-dialog #type1 option:selected").val(), a = $("#luckysheet-newConditionRule-dialog ." + l + "Box #type2 option:selected").val(), o, s;
                            if (t == 0) {
                                if (l == "dataBar") {
                                    let d = $(this).parents("#luckysheet-newConditionRule-dialog").find(".dataBarBox .luckysheet-conditionformat-config-color").spectrum("get").toHexString();
                                    a == "gradient" ? o = [d, "#ffffff"] : a == "solid" && (o = [d]),
                                        s = {
                                            type: "dataBar",
                                            cellrange: lsDeepCopyArray(store.luckysheet_select_save),
                                            format: o
                                        }
                                } else if (l == "colorGradation") {
                                    let d = $(this).parents("#luckysheet-newConditionRule-dialog").find(".colorGradationBox .maxVal .luckysheet-conditionformat-config-color").spectrum("get").toRgbString()
                                        , f = $(this).parents("#luckysheet-newConditionRule-dialog").find(".colorGradationBox .midVal .luckysheet-conditionformat-config-color").spectrum("get").toRgbString()
                                        , m = $(this).parents("#luckysheet-newConditionRule-dialog").find(".colorGradationBox .minVal .luckysheet-conditionformat-config-color").spectrum("get").toRgbString();
                                    a == "threeColor" ? o = [d, f, m] : a == "twoColor" && (o = [d, m]),
                                        s = {
                                            type: "colorGradation",
                                            cellrange: lsDeepCopyArray(store.luckysheet_select_save),
                                            format: o
                                        }
                                } else if (l == "icons") {
                                    let d = $(this).parents("#luckysheet-newConditionRule-dialog").find(".iconsBox .model").attr("data-len")
                                        , f = $(this).parents("#luckysheet-newConditionRule-dialog").find(".iconsBox .model").attr("data-leftmin")
                                        , m = $(this).parents("#luckysheet-newConditionRule-dialog").find(".iconsBox .model").attr("data-top");
                                    o = {
                                        len: d,
                                        leftMin: f,
                                        top: m
                                    },
                                        s = {
                                            type: "icons",
                                            cellrange: lsDeepCopyArray(store.luckysheet_select_save),
                                            format: o
                                        }
                                }
                            } else {
                                let d = ""
                                    , f = []
                                    , m = [];
                                if (t == 1) {
                                    if (l == "number")
                                        if (d = a,
                                            a == "betweenness") {
                                            let v = $("#luckysheet-newConditionRule-dialog #conditionVal input").val().trim()
                                                , k = $("#luckysheet-newConditionRule-dialog #conditionVal2 input").val().trim()
                                                , b = e.getRangeByTxt(v);
                                            if (b.length > 1) {
                                                e.infoDialog(n.onlySingleCell, "");
                                                return
                                            } else if (b.length == 1) {
                                                let x = b[0].row[0]
                                                    , C = b[0].row[1]
                                                    , S = b[0].column[0]
                                                    , _ = b[0].column[1];
                                                if (x == C && S == _)
                                                    v = Oe(x, S, store.flowdata),
                                                        f.push({
                                                            row: b[0].row,
                                                            column: b[0].column
                                                        }),
                                                        m.push(v);
                                                else {
                                                    e.infoDialog(n.onlySingleCell, "");
                                                    return
                                                }
                                            } else if (b.length == 0)
                                                if (isNaN(v) || v == "") {
                                                    e.infoDialog(n.conditionValueCanOnly, "");
                                                    return
                                                } else
                                                    f.push(null),
                                                    m.push(v);
                                            let w = e.getRangeByTxt(k);
                                            if (w.length > 1) {
                                                e.infoDialog(n.onlySingleCell, "");
                                                return
                                            } else if (w.length == 1) {
                                                let x = w[0].row[0]
                                                    , C = w[0].row[1]
                                                    , S = w[0].column[0]
                                                    , _ = w[0].column[1];
                                                if (x == C && S == _)
                                                    k = Oe(x, S, store.flowdata),
                                                        f.push({
                                                            row: w[0].row,
                                                            column: w[0].column
                                                        }),
                                                        m.push(k);
                                                else {
                                                    e.infoDialog(n.onlySingleCell, "");
                                                    return
                                                }
                                            } else if (w.length == 0)
                                                if (isNaN(k) || k == "") {
                                                    e.infoDialog(n.conditionValueCanOnly, "");
                                                    return
                                                } else
                                                    m.push(k)
                                        } else {
                                            let v = $("#luckysheet-newConditionRule-dialog #conditionVal input").val().trim()
                                                , k = e.getRangeByTxt(v);
                                            if (k.length > 1) {
                                                e.infoDialog(n.onlySingleCell, "");
                                                return
                                            } else if (k.length == 1) {
                                                let b = k[0].row[0]
                                                    , w = k[0].row[1]
                                                    , x = k[0].column[0]
                                                    , C = k[0].column[1];
                                                if (b == w && x == C)
                                                    v = Oe(b, x, store.flowdata),
                                                        f.push({
                                                            row: k[0].row,
                                                            column: k[0].column
                                                        }),
                                                        m.push(v);
                                                else {
                                                    e.infoDialog(n.onlySingleCell, "");
                                                    return
                                                }
                                            } else if (k.length == 0)
                                                if (isNaN(v) || v == "") {
                                                    e.infoDialog(n.conditionValueCanOnly, "");
                                                    return
                                                } else
                                                    m.push(v)
                                        }
                                    else if (l == "text") {
                                        d = "textContains";
                                        let v = $("#luckysheet-newConditionRule-dialog #conditionVal input").val().trim()
                                            , k = e.getRangeByTxt(v);
                                        if (k.length > 1) {
                                            e.infoDialog(n.onlySingleCell, "");
                                            return
                                        } else if (k.length == 1) {
                                            let b = k[0].row[0]
                                                , w = k[0].row[1]
                                                , x = k[0].column[0]
                                                , C = k[0].column[1];
                                            if (b == w && x == C)
                                                v = Oe(b, x, store.flowdata),
                                                    f.push({
                                                        row: k[0].row,
                                                        column: k[0].column
                                                    }),
                                                    m.push(v);
                                            else {
                                                e.infoDialog(n.onlySingleCell, "");
                                                return
                                            }
                                        } else if (k.length == 0)
                                            if (v == "") {
                                                e.infoDialog(n.conditionValueCanOnly, "");
                                                return
                                            } else
                                                m.push(v)
                                    } else if (l == "date") {
                                        d = "occurrenceDate";
                                        let v = $("#luckysheet-newConditionRule-dialog #daterange-btn").val();
                                        if (v == "" || v == null) {
                                            e.infoDialog(n.pleaseSelectADate, "");
                                            return
                                        }
                                        m.push(v)
                                    }
                                } else if (t == 2) {
                                    l == "top" ? $("#luckysheet-newConditionRule-dialog #isPercent").is(":selected") ? d = "top10%" : d = "top10" : l == "last" && ($("#luckysheet-newConditionRule-dialog #isPercent").is(":selected") ? d = "last10%" : d = "last10");
                                    let v = $("#luckysheet-newConditionRule-dialog #conditionVal input").val().trim();
                                    if (parseInt(v) != v || parseInt(v) < 1 || parseInt(v) > 1e3) {
                                        e.infoDialog(n.pleaseEnterInteger, "");
                                        return
                                    }
                                    m.push(parseInt(v))
                                } else if (t == 3)
                                    l == "AboveAverage" ? (d = "AboveAverage",
                                        m.push("AboveAverage")) : l == "SubAverage" && (d = "SubAverage",
                                            m.push("SubAverage"));
                                else if (t == 4)
                                    d = "duplicateValue",
                                        m.push(l);
                                else if (t == 5) {
                                    d = "formula";
                                    let v = $("#luckysheet-newConditionRule-dialog #formulaConditionVal input").val().trim();
                                    if (v == "") {
                                        e.infoDialog("Condition value cannot be empty!", "");
                                        return
                                    }
                                    m.push(v)
                                }
                                let g;
                                $("#luckysheet-newConditionRule-dialog #checkTextColor").is(":checked") ? g = $("#luckysheet-newConditionRule-dialog #textcolorshow").spectrum("get").toHexString() : g = null;
                                let y;
                                $("#luckysheet-newConditionRule-dialog #checkCellColor").is(":checked") ? y = $("#luckysheet-newConditionRule-dialog #cellcolorshow").spectrum("get").toHexString() : y = null,
                                    o = {
                                        textColor: g,
                                        cellColor: y
                                    },
                                    s = {
                                        type: "default",
                                        cellrange: lsDeepCopyArray(store.luckysheet_select_save),
                                        format: o,
                                        conditionName: d,
                                        conditionRange: f,
                                        conditionValue: m
                                    }
                            }
                            $("#luckysheet-newConditionRule-dialog").hide();
                            let u = $(this).attr("data-source");
                            if (u == 0) {
                                $("#luckysheet-modal-dialog-mask").hide();
                                let d = lsDeepCopyArray(store.luckysheetfile)
                                    , f = e.getHistoryRules(d)
                                    , m = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save == null ? [] : store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save;
                                m.push(s),
                                    store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save = m;
                                let g = lsDeepCopyArray(store.luckysheetfile)
                                    , y = e.getCurrentRules(g);
                                e.ref(f, y),
                                    server.allowUpdate && server.saveParam("all", store.currentSheetIndex, m, {
                                        k: "luckysheet_conditionformat_save"
                                    }),
                                    window.markConditionalFormatDirty()
                            } else if (u == 1) {
                                let d = e.fileClone[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save ? e.fileClone[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save : [];
                                d.push(s),
                                    e.fileClone[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save = d,
                                    e.administerRuleDialog()
                            }
                        }),
                        $(document).off("click.CFnewConditionRuleClose").on("click.CFnewConditionRuleClose", "#luckysheet-newConditionRule-dialog-close", function () {
                            let t = $(this).attr("data-source");
                            t == 0 && $("#luckysheet-modal-dialog-mask").hide(),
                                t == 1 && $("#luckysheet-administerRule-dialog").show(),
                                $("#luckysheet-newConditionRule-dialog").hide(),
                                $("#luckysheet-formula-functionrange-select").hide(),
                                $("#luckysheet-row-count-show").hide(),
                                $("#luckysheet-column-count-show").hide()
                        }),
                        $(document).off("click.CFeditorConditionRule").on("click.CFeditorConditionRule", "#editorConditionRule", function () {
                            let t = $("#luckysheet-administerRule-dialog .chooseSheet option:selected").val();
                            if (!$r(t))
                                return;
                            let l = $("#luckysheet-administerRule-dialog .ruleList .listBox .item.on").attr("data-item")
                                , a = {
                                    sheetIndex: t,
                                    itemIndex: l,
                                    data: e.fileClone[sheetPosition(t)].luckysheet_conditionformat_save[l]
                                };
                            e.editorRule = a,
                                e.editorConditionRuleDialog()
                        }),
                        $(document).off("click.CFeditorConditionRuleConfirm").on("click.CFeditorConditionRuleConfirm", "#luckysheet-editorConditionRule-dialog-confirm", function () {
                            let t = $("#luckysheet-editorConditionRule-dialog .ruleTypeItem.on").index(), l = $("#luckysheet-editorConditionRule-dialog #type1 option:selected").val(), a = $("#luckysheet-editorConditionRule-dialog ." + l + "Box #type2 option:selected").val(), o = e.editorRule.data.cellrange, s, u;
                            if (t == 0) {
                                if (l == "dataBar") {
                                    let m = $(this).parents("#luckysheet-editorConditionRule-dialog").find(".dataBarBox .luckysheet-conditionformat-config-color").spectrum("get").toHexString();
                                    a == "gradient" ? s = [m, "#ffffff"] : a == "solid" && (s = [m]),
                                        u = {
                                            type: "dataBar",
                                            cellrange: o,
                                            format: s
                                        }
                                } else if (l == "colorGradation") {
                                    let m = $(this).parents("#luckysheet-editorConditionRule-dialog").find(".colorGradationBox .maxVal .luckysheet-conditionformat-config-color").spectrum("get").toRgbString()
                                        , g = $(this).parents("#luckysheet-editorConditionRule-dialog").find(".colorGradationBox .midVal .luckysheet-conditionformat-config-color").spectrum("get").toRgbString()
                                        , y = $(this).parents("#luckysheet-editorConditionRule-dialog").find(".colorGradationBox .minVal .luckysheet-conditionformat-config-color").spectrum("get").toRgbString();
                                    a == "threeColor" ? s = [m, g, y] : a == "twoColor" && (s = [m, y]),
                                        u = {
                                            type: "colorGradation",
                                            cellrange: o,
                                            format: s
                                        }
                                } else if (l == "icons") {
                                    let m = $(this).parents("#luckysheet-editorConditionRule-dialog").find(".iconsBox .model").attr("data-len")
                                        , g = $(this).parents("#luckysheet-editorConditionRule-dialog").find(".iconsBox .model").attr("data-leftmin")
                                        , y = $(this).parents("#luckysheet-editorConditionRule-dialog").find(".iconsBox .model").attr("data-top");
                                    s = {
                                        len: m,
                                        leftMin: g,
                                        top: y
                                    },
                                        u = {
                                            type: "icons",
                                            cellrange: o,
                                            format: s
                                        }
                                }
                            } else {
                                let m = ""
                                    , g = []
                                    , y = [];
                                if (t == 1) {
                                    if (l == "number")
                                        if (m = a,
                                            a == "betweenness") {
                                            let b = $("#luckysheet-editorConditionRule-dialog #conditionVal input").val().trim()
                                                , w = $("#luckysheet-editorConditionRule-dialog #conditionVal2 input").val().trim()
                                                , x = e.getRangeByTxt(b);
                                            if (x.length > 1) {
                                                e.infoDialog(n.onlySingleCell, "");
                                                return
                                            } else if (x.length == 1) {
                                                let S = x[0].row[0]
                                                    , _ = x[0].row[1]
                                                    , T = x[0].column[0]
                                                    , A = x[0].column[1];
                                                if (S == _ && T == A)
                                                    b = Oe(S, T, store.flowdata),
                                                        g.push({
                                                            row: x[0].row,
                                                            column: x[0].column
                                                        }),
                                                        y.push(b);
                                                else {
                                                    e.infoDialog(n.onlySingleCell, "");
                                                    return
                                                }
                                            } else if (x.length == 0)
                                                if (isNaN(b) || b == "") {
                                                    e.infoDialog(n.conditionValueCanOnly, "");
                                                    return
                                                } else
                                                    g.push(null),
                                                    y.push(b);
                                            let C = e.getRangeByTxt(w);
                                            if (C.length > 1) {
                                                e.infoDialog(n.onlySingleCell, "");
                                                return
                                            } else if (C.length == 1) {
                                                let S = C[0].row[0]
                                                    , _ = C[0].row[1]
                                                    , T = C[0].column[0]
                                                    , A = C[0].column[1];
                                                if (S == _ && T == A)
                                                    w = Oe(S, T, store.flowdata),
                                                        g.push({
                                                            row: C[0].row,
                                                            column: C[0].column
                                                        }),
                                                        y.push(w);
                                                else {
                                                    e.infoDialog(n.onlySingleCell, "");
                                                    return
                                                }
                                            } else if (C.length == 0)
                                                if (isNaN(w) || w == "") {
                                                    e.infoDialog(n.conditionValueCanOnly, "");
                                                    return
                                                } else
                                                    y.push(w)
                                        } else {
                                            let b = $("#luckysheet-editorConditionRule-dialog #conditionVal input").val().trim()
                                                , w = e.getRangeByTxt(b);
                                            if (w.length > 1) {
                                                e.infoDialog(n.onlySingleCell, "");
                                                return
                                            } else if (w.length == 1) {
                                                let x = w[0].row[0]
                                                    , C = w[0].row[1]
                                                    , S = w[0].column[0]
                                                    , _ = w[0].column[1];
                                                if (x == C && S == _)
                                                    b = Oe(x, S, store.flowdata),
                                                        g.push({
                                                            row: w[0].row,
                                                            column: w[0].column
                                                        }),
                                                        y.push(b);
                                                else {
                                                    e.infoDialog(n.onlySingleCell, "");
                                                    return
                                                }
                                            } else if (w.length == 0)
                                                if (isNaN(b) || b == "") {
                                                    e.infoDialog(n.conditionValueCanOnly, "");
                                                    return
                                                } else
                                                    y.push(b)
                                        }
                                    else if (l == "text") {
                                        m = "textContains";
                                        let b = $("#luckysheet-editorConditionRule-dialog #conditionVal input").val().trim()
                                            , w = e.getRangeByTxt(b);
                                        if (w.length > 1) {
                                            e.infoDialog(n.onlySingleCell, "");
                                            return
                                        } else if (w.length == 1) {
                                            let x = w[0].row[0]
                                                , C = w[0].row[1]
                                                , S = w[0].column[0]
                                                , _ = w[0].column[1];
                                            if (x == C && S == _)
                                                b = Oe(x, S, store.flowdata),
                                                    g.push({
                                                        row: w[0].row,
                                                        column: w[0].column
                                                    }),
                                                    y.push(b);
                                            else {
                                                e.infoDialog(n.onlySingleCell, "");
                                                return
                                            }
                                        } else if (w.length == 0)
                                            if (isNaN(b) || b == "") {
                                                e.infoDialog(n.conditionValueCanOnly, "");
                                                return
                                            } else
                                                y.push(b)
                                    } else if (l == "date") {
                                        m = "occurrenceDate";
                                        let b = $("#luckysheet-editorConditionRule-dialog #daterange-btn").val();
                                        if (b == "" || b == null) {
                                            e.infoDialog(n.pleaseSelectADate, "");
                                            return
                                        }
                                        y.push(b)
                                    }
                                } else if (t == 2) {
                                    l == "top" ? $("#luckysheet-editorConditionRule-dialog #isPercent").is(":selected") ? m = "top10%" : m = "top10" : l == "last" && ($("#luckysheet-editorConditionRule-dialog #isPercent").is(":selected") ? m = "last10%" : m = "last10");
                                    let b = $("#luckysheet-editorConditionRule-dialog #conditionVal input").val().trim();
                                    if (parseInt(b) != b || parseInt(b) < 1 || parseInt(b) > 1e3) {
                                        e.infoDialog(n.pleaseEnterInteger, "");
                                        return
                                    }
                                    y.push(b)
                                } else if (t == 3)
                                    l == "AboveAverage" ? (m = "AboveAverage",
                                        y.push("AboveAverage")) : l == "SubAverage" && (m = "SubAverage",
                                            y.push("SubAverage"));
                                else if (t == 4)
                                    m = "duplicateValue",
                                        y.push(l);
                                else if (t == 5) {
                                    m = "formula";
                                    let b = $("#luckysheet-editorConditionRule-dialog #formulaConditionVal input").val().trim();
                                    if (console.log(b),
                                        b == "") {
                                        e.infoDialog("Condition value cannot be empty!", "");
                                        return
                                    }
                                    y.push(b)
                                }
                                let v;
                                $("#luckysheet-editorConditionRule-dialog #checkTextColor").is(":checked") ? v = $("#luckysheet-editorConditionRule-dialog #textcolorshow").spectrum("get").toHexString() : v = null;
                                let k;
                                $("#luckysheet-editorConditionRule-dialog #checkCellColor").is(":checked") ? k = $("#luckysheet-editorConditionRule-dialog #cellcolorshow").spectrum("get").toHexString() : k = null,
                                    s = {
                                        textColor: v,
                                        cellColor: k
                                    },
                                    u = {
                                        type: "default",
                                        cellrange: o,
                                        format: s,
                                        conditionName: m,
                                        conditionRange: g,
                                        conditionValue: y
                                    }
                            }
                            let d = e.editorRule.sheetIndex
                                , f = e.editorRule.itemIndex;
                            e.fileClone[sheetPosition(d)].luckysheet_conditionformat_save[f] = u,
                                $("#luckysheet-editorConditionRule-dialog").hide(),
                                e.administerRuleDialog(),
                                window.markConditionalFormatDirty(sheetPosition(d))
                        }),
                        $(document).off("click.CFeditorConditionRuleClose").on("click.CFeditorConditionRuleClose", "#luckysheet-editorConditionRule-dialog-close", function () {
                            $("#luckysheet-editorConditionRule-dialog").hide(),
                                $("#luckysheet-administerRule-dialog").show(),
                                $("#luckysheet-formula-functionrange-select").hide(),
                                $("#luckysheet-row-count-show").hide(),
                                $("#luckysheet-column-count-show").hide()
                        }),
                        $(document).off("click.CFnewEditorRuleItem").on("click.CFnewEditorRuleItem", ".luckysheet-newEditorRule-dialog .ruleTypeItem", function () {
                            $(this).addClass("on").siblings().removeClass("on");
                            let t = $(this).index();
                            $(this).parents(".luckysheet-newEditorRule-dialog").find(".ruleExplainBox").html(e.getRuleExplain(t)),
                                e.colorSelectInit()
                        }),
                        $(document).off("change.CFnewEditorRuleType1").on("change.CFnewEditorRuleType1", ".luckysheet-newEditorRule-dialog #type1", function () {
                            let t = $(this).find("option:selected").val();
                            (t == "dataBar" || t == "colorGradation" || t == "icons" || t == "number" || t == "text" || t == "date") && $(this).parents(".luckysheet-newEditorRule-dialog").find("." + t + "Box").show().siblings().hide(),
                                t == "date" && e.daterangeInit($(this).parents(".luckysheet-newEditorRule-dialog").attr("id"))
                        }),
                        $(document).off("change.CFnewEditorRuleType2").on("change.CFnewEditorRuleType2", ".luckysheet-newEditorRule-dialog #type2", function () {
                            let t = $(this).parents(".luckysheet-newEditorRule-dialog").find("#type1 option:selected").val();
                            t == "colorGradation" ? $(this).find("option:selected").val() == "threeColor" ? $(this).parents(".luckysheet-newEditorRule-dialog").find(".midVal").show() : $(this).parents(".luckysheet-newEditorRule-dialog").find(".midVal").hide() : t == "number" && ($(this).find("option:selected").val() == "betweenness" ? ($(this).parents(".luckysheet-newEditorRule-dialog").find(".txt").show(),
                                $(this).parents(".luckysheet-newEditorRule-dialog").find("#conditionVal2").show()) : ($(this).parents(".luckysheet-newEditorRule-dialog").find(".txt").hide(),
                                    $(this).parents(".luckysheet-newEditorRule-dialog").find("#conditionVal2").hide()))
                        }),
                        $(document).off("click.CFiconsShowbox").on("click.CFiconsShowbox", ".luckysheet-newEditorRule-dialog .iconsBox .showbox", function () {
                            $(this).parents(".iconsBox").find("ul").toggle()
                        }),
                        $(document).off("click.CFiconsLi").on("click.CFiconsLi", ".luckysheet-newEditorRule-dialog .iconsBox li", function () {
                            let t = $(this).find("div").attr("data-len")
                                , l = $(this).find("div").attr("data-leftmin")
                                , a = $(this).find("div").attr("data-top")
                                , o = $(this).find("div").attr("title")
                                , s = $(this).find("div").css("background-position");
                            $(this).parents(".iconsBox").find(".showbox .model").css("background-position", s),
                                $(this).parents(".iconsBox").find(".showbox .model").attr("data-len", t),
                                $(this).parents(".iconsBox").find(".showbox .model").attr("data-leftmin", l),
                                $(this).parents(".iconsBox").find(".showbox .model").attr("data-top", a),
                                $(this).parents(".iconsBox").find(".showbox .model").attr("title", o),
                                $(this).parents("ul").hide()
                        }),
                        $(document).off("click.CFdeleteConditionRule").on("click.CFdeleteConditionRule", "#deleteConditionRule", function () {
                            let t = $("#luckysheet-administerRule-dialog .chooseSheet option:selected").val();
                            if (!$r(t))
                                return;
                            let l = $("#luckysheet-administerRule-dialog .ruleList .listBox .item.on").attr("data-item");
                            e.fileClone[sheetPosition(t)].luckysheet_conditionformat_save.splice(l, 1),
                                e.administerRuleDialog(),
                                window.markConditionalFormatDirty(sheetPosition(t))
                        }),
                        $(document).off("click.CFdefault").on("click.CFdefault", "#luckysheet-conditionformat-dialog-confirm", function () {
                            if (!$r(store.currentSheetIndex))
                                return;
                            let t = $("#luckysheet-conditionformat-dialog .box").attr("data-itemvalue")
                                , l = []
                                , a = [];
                            if (t == "greaterThan" || t == "lessThan" || t == "equal" || t == "textContains") {
                                let v = $("#luckysheet-conditionformat-dialog #conditionVal").val().trim()
                                    , k = e.getRangeByTxt(v);
                                if (k.length > 1) {
                                    e.infoDialog(n.onlySingleCell, "");
                                    return
                                } else if (k.length == 1) {
                                    let b = k[0].row[0]
                                        , w = k[0].row[1]
                                        , x = k[0].column[0]
                                        , C = k[0].column[1];
                                    if (b == w && x == C)
                                        v = Oe(b, x, store.flowdata),
                                            l.push({
                                                row: k[0].row,
                                                column: k[0].column
                                            }),
                                            a.push(v);
                                    else {
                                        e.infoDialog(n.onlySingleCell, "");
                                        return
                                    }
                                } else if (k.length == 0)
                                    if (v == "") {
                                        e.infoDialog(n.conditionValueCanOnly, "");
                                        return
                                    } else
                                        a.push(v)
                            } else if (t == "betweenness") {
                                let v = $("#luckysheet-conditionformat-dialog #conditionVal").val().trim()
                                    , k = $("#luckysheet-conditionformat-dialog #conditionVal2").val().trim()
                                    , b = e.getRangeByTxt(v);
                                if (b.length > 1) {
                                    e.infoDialog(n.onlySingleCell, "");
                                    return
                                } else if (b.length == 1) {
                                    let x = b[0].row[0]
                                        , C = b[0].row[1]
                                        , S = b[0].column[0]
                                        , _ = b[0].column[1];
                                    if (x == C && S == _)
                                        v = Oe(x, S, store.flowdata),
                                            l.push({
                                                row: b[0].row,
                                                column: b[0].column
                                            }),
                                            a.push(v);
                                    else {
                                        e.infoDialog(n.onlySingleCell, "");
                                        return
                                    }
                                } else if (b.length == 0)
                                    if (isNaN(v) || v == "") {
                                        e.infoDialog(n.conditionValueCanOnly, "");
                                        return
                                    } else
                                        l.push(null),
                                        a.push(v);
                                let w = e.getRangeByTxt(k);
                                if (w.length > 1) {
                                    e.infoDialog(n.onlySingleCell, "");
                                    return
                                } else if (w.length == 1) {
                                    let x = w[0].row[0]
                                        , C = w[0].row[1]
                                        , S = w[0].column[0]
                                        , _ = w[0].column[1];
                                    if (x == C && S == _)
                                        k = Oe(x, S, store.flowdata),
                                            l.push({
                                                row: w[0].row,
                                                column: w[0].column
                                            }),
                                            a.push(k);
                                    else {
                                        e.infoDialog(n.onlySingleCell, "");
                                        return
                                    }
                                } else if (w.length == 0)
                                    if (isNaN(k) || k == "") {
                                        e.infoDialog(n.conditionValueCanOnly, "");
                                        return
                                    } else
                                        a.push(k)
                            } else if (t == "occurrenceDate") {
                                let v = $("#luckysheet-conditionformat-dialog #daterange-btn").val();
                                if (v == "" || v == null) {
                                    e.infoDialog(n.pleaseSelectADate, "");
                                    return
                                }
                                a.push(v)
                            } else if (t == "duplicateValue")
                                a.push($("#luckysheet-conditionformat-dialog #conditionVal option:selected").val());
                            else if (t == "top10" || t == "top10%" || t == "last10" || t == "last10%") {
                                let v = $("#luckysheet-conditionformat-dialog #conditionVal").val().trim();
                                if (parseInt(v) != v || parseInt(v) < 1 || parseInt(v) > 1e3) {
                                    e.infoDialog(n.pleaseEnterInteger, "");
                                    return
                                }
                                a.push(v)
                            } else
                                t == "AboveAverage" ? a.push("AboveAverage") : t == "SubAverage" && a.push("SubAverage");
                            let o;
                            $("#checkTextColor").is(":checked") ? o = $("#textcolorshow").spectrum("get").toHexString() : o = null;
                            let s;
                            $("#checkCellColor").is(":checked") ? s = $("#cellcolorshow").spectrum("get").toHexString() : s = null;
                            let u = lsDeepCopyArray(store.luckysheetfile)
                                , d = e.getHistoryRules(u)
                                , f = {
                                    type: "default",
                                    cellrange: lsDeepCopyArray(store.luckysheet_select_save),
                                    format: {
                                        textColor: o,
                                        cellColor: s
                                    },
                                    conditionName: t,
                                    conditionRange: l,
                                    conditionValue: a
                                }
                                , m = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save == null ? [] : store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save;
                            m.push(f),
                                store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save = m;
                            let g = lsDeepCopyArray(store.luckysheetfile)
                                , y = e.getCurrentRules(g);
                            e.ref(d, y),
                                $("#luckysheet-modal-dialog-mask").hide(),
                                $("#luckysheet-conditionformat-dialog").hide(),
                                server.allowUpdate && server.saveParam("all", store.currentSheetIndex, m, {
                                    k: "luckysheet_conditionformat_save"
                                }),
                                window.markConditionalFormatDirty()
                        }),
                        $(document).off("click.CFicons").on("click.CFicons", "#luckysheet-CFicons-dialog .item", function () {
                            if ($("#luckysheet-modal-dialog-mask").hide(),
                                $("#luckysheet-CFicons-dialog").hide(),
                                store.luckysheet_select_save.length > 0) {
                                let t = lsDeepCopyArray(store.luckysheet_select_save)
                                    , l = {
                                        len: $(this).attr("data-len"),
                                        leftMin: $(this).attr("data-leftMin"),
                                        top: $(this).attr("data-top")
                                    };
                                e.updateItem("icons", t, l)
                            }
                        }),
                        $(document).on("click", ".range .fa-table", function () {
                            let t = $(this).parents(".luckysheet-modal-dialog").attr("id");
                            $("#" + t).hide();
                            let l;
                            if (t == "luckysheet-conditionformat-dialog")
                                $(this).siblings("input").attr("id") == "conditionVal" ? l = "0_1" : l = "0_2";
                            else if (t == "luckysheet-newConditionRule-dialog") {
                                let o = $(this).parents(".range").attr("id");
                                o == "formulaConditionVal" ? l = "1_0" : o == "conditionVal" ? l = "1_1" : l = "1_2"
                            } else if (t == "luckysheet-editorConditionRule-dialog") {
                                let o = $(this).parents(".range").attr("id");
                                o == "formulaConditionVal" ? l = "2_0" : o == "conditionVal" ? l = "2_1" : l = "2_2"
                            }
                            let a = $(this).siblings("input").val();
                            e.singleRangeDialog(l, a),
                                Lt(e.getRangeByTxt(a))
                        }),
                        $(document).on("click", "#luckysheet-singleRange-dialog-confirm", function () {
                            $("#luckysheet-modal-dialog-mask").show(),
                                $(this).parents("#luckysheet-singleRange-dialog").hide();
                            let t = $(this).attr("data-source")
                                , l = $(this).parents("#luckysheet-singleRange-dialog").find("input").val();
                            t == "0_1" ? ($("#luckysheet-conditionformat-dialog").show(),
                                $("#luckysheet-conditionformat-dialog #conditionVal").val(l)) : t == "0_2" ? ($("#luckysheet-conditionformat-dialog").show(),
                                    $("#luckysheet-conditionformat-dialog #conditionVal2").val(l)) : t == "1_0" ? ($("#luckysheet-newConditionRule-dialog").show(),
                                        $("#luckysheet-newConditionRule-dialog #formulaConditionVal input").val(l)) : t == "1_1" ? ($("#luckysheet-newConditionRule-dialog").show(),
                                            $("#luckysheet-newConditionRule-dialog #conditionVal input").val(l)) : t == "1_2" ? ($("#luckysheet-newConditionRule-dialog").show(),
                                                $("#luckysheet-newConditionRule-dialog #conditionVal2 input").val(l)) : t == "2_0" ? ($("#luckysheet-editorConditionRule-dialog").show(),
                                                    $("#luckysheet-editorConditionRule-dialog #formulaConditionVal input").val(l)) : t == "2_1" ? ($("#luckysheet-editorConditionRule-dialog").show(),
                                                        $("#luckysheet-editorConditionRule-dialog #conditionVal input").val(l)) : t == "2_2" && ($("#luckysheet-editorConditionRule-dialog").show(),
                                                            $("#luckysheet-editorConditionRule-dialog #conditionVal2 input").val(l)),
                                Lt([])
                        }),
                        $(document).on("click", "#luckysheet-singleRange-dialog-close", function () {
                            $("#luckysheet-modal-dialog-mask").show(),
                                $(this).parents("#luckysheet-singleRange-dialog").hide();
                            let t = $(this).attr("data-source");
                            t == "0_1" || t == "0_2" ? $("#luckysheet-conditionformat-dialog").show() : t == "1_0" || t == "1_1" || t == "1_2" ? $("#luckysheet-newConditionRule-dialog").show() : (t == "2_0" || t == "2_1" || t == "2_2") && $("#luckysheet-editorConditionRule-dialog").show(),
                                Lt([])
                        }),
                        $(document).on("click", ".luckysheet-modal-dialog-title-close", function () {
                            let t = $(this).parents(".luckysheet-modal-dialog").attr("id");
                            if (t == "luckysheet-newConditionRule-dialog" && $("#" + t).find("#luckysheet-newConditionRule-dialog-close").attr("data-source") == 1 && $("#luckysheet-administerRule-dialog").show(),
                                t == "luckysheet-editorConditionRule-dialog" && $("#luckysheet-administerRule-dialog").show(),
                                t == "luckysheet-singleRange-dialog") {
                                $("#luckysheet-modal-dialog-mask").show();
                                let l = $(this).parents("#luckysheet-singleRange-dialog").find("#luckysheet-singleRange-dialog-confirm").attr("data-source");
                                l == "0_1" || l == "0_2" ? $("#luckysheet-conditionformat-dialog").show() : l == "1_1" || l == "1_2" ? $("#luckysheet-newConditionRule-dialog").show() : (l == "2_1" || l == "2_2") && $("#luckysheet-editorConditionRule-dialog").show(),
                                    Lt([])
                            }
                            t == "luckysheet-multiRange-dialog" && ($("#luckysheet-modal-dialog-mask").show(),
                                $("#luckysheet-administerRule-dialog").show(),
                                Lt([])),
                                t == "luckysheet-conditionformat-info-dialog" && $("#luckysheet-modal-dialog-mask").show()
                        }),
                        $(document).on("click", "#luckysheet-conditionformat-info-dialog-close", function () {
                            $(this).parents("#luckysheet-conditionformat-info-dialog").hide()
                        })
                },
                singleRangeDialog: function (e, n) {
                    $("#luckysheet-modal-dialog-mask").hide(),
                        $("#luckysheet-singleRange-dialog").remove();
                    let t = getLocale().conditionformat;
                    $("body").append(xe(ft, {
                        id: "luckysheet-singleRange-dialog",
                        addclass: "luckysheet-singleRange-dialog",
                        title: t.selectCell,
                        content: `<input readonly="readonly" placeholder="${t.pleaseSelectCell}" value="${n}"/>`,
                        botton: `<button id="luckysheet-singleRange-dialog-confirm" class="btn btn-primary" data-source="${e}">${t.confirm}</button>
                        <button id="luckysheet-singleRange-dialog-close" class="btn btn-default" data-source="${e}">${t.cancel}</button>`,
                        style: "z-index:100003"
                    }));
                    let l = $("#luckysheet-singleRange-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                        , a = l.outerHeight()
                        , o = l.outerWidth()
                        , s = $(window).width()
                        , u = $(window).height()
                        , d = $(document).scrollLeft()
                        , f = $(document).scrollTop();
                    $("#luckysheet-singleRange-dialog").css({
                        left: (s + d - o) / 2,
                        top: (u + f - a) / 3
                    }).show()
                },
                multiRangeDialog: function (e, n) {
                    let t = this;
                    $("#luckysheet-modal-dialog-mask").hide(),
                        $("#luckysheet-multiRange-dialog").remove();
                    let l = getLocale().conditionformat;
                    $("body").append(xe(ft, {
                        id: "luckysheet-multiRange-dialog",
                        addclass: "luckysheet-multiRange-dialog",
                        title: l.selectRange,
                        content: `<input readonly="readonly" placeholder="${l.pleaseSelectRange}" value="${n}"/>`,
                        botton: `<button id="luckysheet-multiRange-dialog-confirm" class="btn btn-primary" data-item="${e}">${l.confirm}</button>
                        <button id="luckysheet-multiRange-dialog-close" class="btn btn-default">${l.cancel}</button>`,
                        style: "z-index:100003"
                    }));
                    let a = $("#luckysheet-multiRange-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                        , o = a.outerHeight()
                        , s = a.outerWidth()
                        , u = $(window).width()
                        , d = $(window).height()
                        , f = $(document).scrollLeft()
                        , m = $(document).scrollTop();
                    $("#luckysheet-multiRange-dialog").css({
                        left: (u + f - s) / 2,
                        top: (d + m - o) / 3
                    }).show(),
                        Lt(t.getRangeByTxt(n))
                },
                getTxtByRange: function (e) {
                    if (e.length > 0) {
                        let n = [];
                        for (let t = 0; t < e.length; t++) {
                            let l = e[t].row[0]
                                , a = e[t].row[1]
                                , o = e[t].column[0]
                                , s = e[t].column[1];
                            n.push(rangeToAddress(store.currentSheetIndex, {
                                row: [l, a],
                                column: [o, s]
                            }, store.currentSheetIndex))
                        }
                        return n.join(",")
                    }
                },
                getRangeByTxt: function (e) {
                    let n = [];
                    if (e = e.toString(),
                        e.indexOf(",") != -1) {
                        let t = e.split(",");
                        for (let l = 0; l < t.length; l++)
                            if (formula.iscelldata(t[l]))
                                n.push(formula.getcellrange(t[l]));
                            else {
                                n = [];
                                break
                            }
                    } else
                        formula.iscelldata(e) && n.push(formula.getcellrange(e));
                    return n
                },
                colorSelectInit: function () {
                    let e = getLocale().conditionformat;
                    $(".luckysheet-conditionformat-config-color").spectrum({
                        showPalette: !0,
                        showPaletteOnly: !0,
                        preferredFormat: "hex",
                        clickoutFiresChange: !1,
                        showInitial: !0,
                        showInput: !0,
                        hideAfterPaletteSelect: !0,
                        showSelectionPalette: !0,
                        maxPaletteSize: 8,
                        maxSelectionSize: 8,
                        cancelText: e.cancel,
                        chooseText: e.confirmColor,
                        togglePaletteMoreText: "Custom",
                        togglePaletteLessText: "Collapse",
                        togglePaletteOnly: !0,
                        clearText: e.clearColorSelect,
                        noColorSelectedText: "\u6CA1\u6709\u989C\u8272\u88AB\u9009\u62E9",
                        localStorageKey: "spectrum.textcolor" + server.gridKey,
                        palette: [["#000", "#444", "#666", "#999", "#ccc", "#eee", "#f3f3f3", "#fff"], ["#f00", "#f90", "#ff0", "#0f0", "#0ff", "#00f", "#90f", "#f0f"], ["#f4cccc", "#fce5cd", "#fff2cc", "#d9ead3", "#d0e0e3", "#cfe2f3", "#d9d2e9", "#ead1dc"], ["#ea9999", "#f9cb9c", "#ffe599", "#b6d7a8", "#a2c4c9", "#9fc5e8", "#b4a7d6", "#d5a6bd"], ["#e06666", "#f6b26b", "#ffd966", "#93c47d", "#76a5af", "#6fa8dc", "#8e7cc3", "#c27ba0"], ["#c00", "#e69138", "#f1c232", "#6aa84f", "#45818e", "#3d85c6", "#674ea7", "#a64d79"], ["#900", "#b45f06", "#bf9000", "#38761d", "#134f5c", "#0b5394", "#351c75", "#741b47"], ["#600", "#783f04", "#7f6000", "#274e13", "#0c343d", "#073763", "#20124d", "#4c1130"]],
                        change: function (n) {
                            n != null && (n = n.toHexString())
                        }
                    })
                },
                conditionformatDialog: function (e, n) {
                    let t = this;
                    $("#luckysheet-modal-dialog-mask").show(),
                        $("#luckysheet-conditionformat-dialog").remove();
                    let l = getLocale().conditionformat;
                    $("body").append(xe(ft, {
                        id: "luckysheet-conditionformat-dialog",
                        addclass: "luckysheet-conditionformat-dialog",
                        title: e,
                        content: n,
                        botton: `<button id="luckysheet-conditionformat-dialog-confirm" class="btn btn-primary">${l.confirm}</button>
                        <button class="btn btn-default luckysheet-model-close-btn">${l.cancel}</button>`,
                        style: "z-index:9999"
                    }));
                    let a = $("#luckysheet-conditionformat-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                        , o = a.outerHeight()
                        , s = a.outerWidth()
                        , u = $(window).width()
                        , d = $(window).height()
                        , f = $(document).scrollLeft()
                        , m = $(document).scrollTop();
                    $("#luckysheet-conditionformat-dialog").css({
                        left: (u + f - s) / 2,
                        top: (d + m - o) / 3
                    }).show(),
                        t.init(),
                        t.colorSelectInit(),
                        e == getLocale().conditionformat.conditionformat_occurrenceDate && t.daterangeInit("luckysheet-conditionformat-dialog")
                },
                CFiconsDialog: function () {
                    $("#luckysheet-modal-dialog-mask").show(),
                        $("#luckysheet-CFicons-dialog").remove();
                    let e = getLocale().conditionformat
                        , n = `<div class="box">
                            <div style="margin-bottom: 10px;">${e.pleaseSelectIcon}</div>
                            <div class="title">${e.direction}</div>
                            <div class="list">
                                <div class="left">
                                    <div class="item" data-len="3" data-leftMin="0" data-top="0" title="${e.threeWayArrow}(${e.multicolor})"><div style="background-position:0 0;"></div></div>
                                    <div class="item" data-len="3" data-leftMin="0" data-top="1" title="${e.threeTriangles}"><div style="background-position:0 -20px;"></div></div>
                                    <div class="item" data-len="4" data-leftMin="0" data-top="2" title="${e.fourWayArrow}(${e.multicolor})"><div style="background-position:0 -40px;"></div></div>
                                    <div class="item" data-len="5" data-leftMin="0" data-top="3" title="${e.fiveWayArrow}(${e.multicolor})"><div style="background-position:0 -60px;"></div></div>
                                </div>
                                <div class="right">
                                    <div class="item" data-len="3" data-leftMin="5" data-top="0" title="${e.threeWayArrow}(${e.grayColor})"><div style="background-position:-131px 0;"></div></div>
                                    <div class="item" data-len="4" data-leftMin="5" data-top="1" title="${e.fourWayArrow}(${e.grayColor})"><div style="background-position:-131px -20px;"></div></div>
                                    <div class="item" data-len="5" data-leftMin="5" data-top="2" title="${e.fiveWayArrow}(${e.grayColor})"><div style="background-position:-131px -40px;"></div></div>
                                </div>
                                <div style="clear:both;"></div>
                            </div>
                            <div class="title">${e.shape}</div>
                            <div class="list">
                                <div class="left">
                                    <div class="item" data-len="3" data-leftMin="0" data-top="4" title="${e.threeColorTrafficLight}(${e.rimless})"><div style="background-position:0 -80px;"></div></div>
                                    <div class="item" data-len="3" data-leftMin="0" data-top="5" title="${e.threeSigns}"><div style="background-position:0 -100px;"></div></div>
                                    <div class="item" data-len="4" data-leftMin="0" data-top="6" title="${e.greenRedBlackGradient}"><div style="background-position:0 -120px;"></div></div>
                                </div>
                                <div class="right">
                                    <div class="item" data-len="3" data-leftMin="5" data-top="4" title="${e.threeColorTrafficLight}(${e.bordered})"><div style="background-position:-131px -80px;"></div></div>
                                    <div class="item" data-len="4" data-leftMin="5" data-top="5" title="${e.fourColorTrafficLight}"><div style="background-position:-131px -100px;"></div></div>
                                </div>
                                <div style="clear:both;"></div>
                            </div>
                            <div class="title">${e.mark}</div>
                            <div class="list">
                                <div class="left">
                                    <div class="item" data-len="3" data-leftMin="0" data-top="7" title="${e.threeSymbols}(${e.circled})"><div style="background-position:0 -140px;"></div></div>
                                    <div class="item" data-len="3" data-leftMin="0" data-top="8" title="${e.tricolorFlag}"><div style="background-position:0 -160px;"></div></div>
                                </div>
                                <div class="right">
                                    <div class="item" data-len="3" data-leftMin="5" data-top="7" title="${e.threeSymbols}(${e.noCircle})"><div style="background-position:-131px -140px;"></div></div>
                                </div>
                                <div style="clear:both;"></div>
                            </div>
                            <div class="title">${e.grade}</div>
                            <div class="list">
                                <div class="left">
                                    <div class="item" data-len="3" data-leftMin="0" data-top="9" title="${e.threeStars}"><div style="background-position:0 -180px;"></div></div>
                                    <div class="item" data-len="5" data-leftMin="0" data-top="10" title="${e.fiveQuadrantDiagram}"><div style="background-position:0 -200px;"></div></div>
                                    <div class="item" data-len="5" data-leftMin="0" data-top="11" title="${e.fiveBoxes}"><div style="background-position:0 -220px;"></div></div>
                                </div>
                                <div class="right">
                                    <div class="item" data-len="4" data-leftMin="5" data-top="9" title="${e.grade4}"><div style="background-position:-131px -180px;"></div></div>
                                    <div class="item" data-len="5" data-leftMin="5" data-top="10" title="${e.grade5}"><div style="background-position:-131px -200px;"></div></div>
                                </div>
                                <div style="clear:both;"></div>
                            </div>
                        </div>`;
                    $("body").append(xe(ft, {
                        id: "luckysheet-CFicons-dialog",
                        addclass: "luckysheet-CFicons-dialog",
                        title: e.icons,
                        content: n,
                        botton: `<button class="btn btn-default luckysheet-model-close-btn">${e.close}</button>`,
                        style: "z-index:100003"
                    }));
                    let t = $("#luckysheet-CFicons-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 400).end()
                        , l = t.outerHeight()
                        , a = t.outerWidth()
                        , o = $(window).width()
                        , s = $(window).height()
                        , u = $(document).scrollLeft()
                        , d = $(document).scrollTop();
                    $("#luckysheet-CFicons-dialog").css({
                        left: (o + u - a) / 2,
                        top: (s + d - l) / 3
                    }).show()
                },
                administerRuleDialog: function () {
                    $("#luckysheet-modal-dialog-mask").show(),
                        $("#luckysheet-administerRule-dialog").remove();
                    let e = getLocale().conditionformat
                        , n = "";
                    for (let g = 0; g < store.luckysheetfile.length; g++)
                        store.luckysheetfile[g].status == "1" ? n += `<option value="${store.luckysheetfile[g].index}" selected="selected">
                                ${e.currentSheet}\uFF1A${store.luckysheetfile[g].name}
                            </option>` : n += `<option value="${store.luckysheetfile[g].index}">
                                ${e.sheet}\uFF1A${store.luckysheetfile[g].name}
                            </option>`;
                    let t = `<div class="chooseSheet">
                            <label>${e.showRules}\uFF1A</label>
                            <select>${n}</select>
                        </div>
                        <div class="ruleBox">
                            <div class="ruleBtn">
                                <button id="newConditionRule" class="btn btn-default">${e.newRule}</button>
                                <button id="editorConditionRule" class="btn btn-default">${e.editRule}</button>
                                <button id="deleteConditionRule" class="btn btn-default">${e.deleteRule}</button>
                            </div>
                            <div class="ruleList">
                                <div class="listTitle">
                                    <span>${e.rule}</span>
                                    <span>${e.format}</span>
                                    <span>${e.applyRange}</span>
                                </div>
                                <div class="listBox"></div>
                            </div>
                        </div>`;
                    $("body").append(xe(ft, {
                        id: "luckysheet-administerRule-dialog",
                        addclass: "luckysheet-administerRule-dialog",
                        title: e.conditionformatManageRules,
                        content: t,
                        botton: `<button id="luckysheet-administerRule-dialog-confirm" class="btn btn-primary">${e.confirm}</button>
                        <button id="luckysheet-administerRule-dialog-close" class="btn btn-default">${e.close}</button>`,
                        style: "z-index:100003"
                    }));
                    let l = $("#luckysheet-administerRule-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 400).end()
                        , a = l.outerHeight()
                        , o = l.outerWidth()
                        , s = $(window).width()
                        , u = $(window).height()
                        , d = $(document).scrollLeft()
                        , f = $(document).scrollTop();
                    $("#luckysheet-administerRule-dialog").css({
                        left: (s + d - o) / 2,
                        top: (u + f - a) / 3
                    }).show();
                    let m = $("#luckysheet-administerRule-dialog .chooseSheet option:selected").val();
                    this.getConditionRuleList(m)
                },
                getConditionRuleList: function (e) {
                    let n = this;
                    $("#luckysheet-administerRule-dialog .ruleList .listBox").empty();
                    let t = n.fileClone[sheetPosition(e)].luckysheet_conditionformat_save;
                    if (t != null && t.length > 0) {
                        let l = getLocale().conditionformat;
                        for (let a = 0; a < t.length; a++) {
                            let o = t[a].type, s = t[a].format, u = t[a].cellrange, d, f = "";
                            o == "dataBar" ? (d = l.dataBar,
                                f = '<canvas width="46" height="18" style="width: 46px;height: 18px;margin: 3px 0 0 5px;"></canvas>') : o == "colorGradation" ? (d = l.colorGradation,
                                    f = '<canvas width="46" height="18" style="width: 46px;height: 18px;margin: 3px 0 0 5px;"></canvas>') : o == "icons" ? (d = l.icons,
                                        f = '<canvas width="46" height="18" style="width: 46px;height: 18px;margin: 3px 0 0 5px;"></canvas>') : (d = n.getConditionRuleName(t[a].conditionName, t[a].conditionRange, t[a].conditionValue),
                                            s.textColor != null && (f += '<span class="colorbox" title="' + l.textColor + '" style="background-color:' + s.textColor + '"></span>'),
                                            s.cellColor != null && (f += '<span class="colorbox" title="' + l.cellColor + '" style="background-color:' + s.cellColor + '"></span>'));
                            let m = [];
                            for (let y = 0; y < u.length; y++) {
                                let v = u[y].row[0]
                                    , k = u[y].row[1]
                                    , b = u[y].column[0]
                                    , w = u[y].column[1];
                                m.push(columnIndexToLetters(b) + (v + 1) + ":" + columnIndexToLetters(w) + (k + 1))
                            }
                            let g = '<div class="item" data-item="' + a + '"><div class="ruleName" title="' + d + '">' + d + '</div><div class="format">' + f + '</div><div class="ruleRange"><input class="formulaInputFocus" readonly="true" value="' + m.join(",") + '"/><i class="fa fa-table" aria-hidden="true" title="' + l.selectRange + '"></i></div></div>';
                            $("#luckysheet-administerRule-dialog .ruleList .listBox").prepend(g)
                        }
                        $("#luckysheet-administerRule-dialog .ruleList .listBox .item canvas").each(function (a) {
                            let o = $(this).closest(".item").attr("data-item")
                                , s = t[o].type
                                , u = t[o].format
                                , d = $(this).get(0).getContext("2d");
                            if (s == "dataBar")
                                if (u.length == 2) {
                                    let f = d.createLinearGradient(0, 0, 46, 0);
                                    f.addColorStop(0, u[0]),
                                        f.addColorStop(1, u[1]),
                                        d.fillStyle = f,
                                        d.fillRect(0, 0, 46, 18),
                                        d.beginPath(),
                                        d.moveTo(0, 0),
                                        d.lineTo(0, 18),
                                        d.lineTo(46, 18),
                                        d.lineTo(46, 0),
                                        d.lineTo(0, 0),
                                        d.lineWidth = store.devicePixelRatio,
                                        d.strokeStyle = u[0],
                                        d.stroke(),
                                        d.closePath()
                                } else
                                    u.length == 1 && (d.fillStyle = u[0],
                                        d.fillRect(0, 0, 46, 18),
                                        d.beginPath(),
                                        d.moveTo(0, 0),
                                        d.lineTo(0, 18),
                                        d.lineTo(46, 18),
                                        d.lineTo(46, 0),
                                        d.lineTo(0, 0),
                                        d.lineWidth = store.devicePixelRatio,
                                        d.strokeStyle = u[0],
                                        d.stroke(),
                                        d.closePath());
                            else if (s == "colorGradation") {
                                let f = d.createLinearGradient(0, 0, 46, 0);
                                u.length == 3 ? (f.addColorStop(0, u[0]),
                                    f.addColorStop(.5, u[1]),
                                    f.addColorStop(1, u[2])) : u.length == 2 && (f.addColorStop(0, u[0]),
                                        f.addColorStop(1, u[1])),
                                    d.fillStyle = f,
                                    d.fillRect(0, 0, 46, 18)
                            } else if (s == "icons") {
                                let f = u.len
                                    , m = u.leftMin
                                    , g = u.top
                                    , y = 32 * f + 10 * (f - 1)
                                    , v = 32
                                    , k = 46
                                    , b = 46 * 32 / y;
                                m == "0" ? d.drawImage(ya, 0, g * 32, y, v, 0, (18 - b) / 2, k, b) : m == "5" && d.drawImage(ya, 210, g * 32, y, v, 0, (18 - b) / 2, k, b)
                            }
                        }),
                            $("#luckysheet-administerRule-dialog .ruleList .listBox .item").eq(0).addClass("on")
                    }
                },
                getConditionRuleName: function (e, n, t) {
                    let l;
                    n[0] != null ? l = columnIndexToLetters(n[0].column[0]) + (n[0].row[0] + 1) : l = t[0];
                    let a = getLocale().conditionformat;
                    if (e == "greaterThan")
                        return a.cellValue + " > " + l;
                    if (e == "lessThan")
                        return a.cellValue + " < " + l;
                    if (e == "betweenness") {
                        let o;
                        return n[1] != null ? o = columnIndexToLetters(n[1].column[0]) + (n[1].row[0] + 1) : o = t[1],
                            a.cellValue + " " + a.between + " " + l + " " + a.in + " " + o + " " + a.between2
                    } else {
                        if (e == "equal")
                            return a.cellValue + " = " + l;
                        if (e == "textContains")
                            return a.cellValue + a.contain + " =" + l;
                        if (e == "occurrenceDate")
                            return t;
                        if (e == "duplicateValue") {
                            if (t == "0")
                                return a.duplicateValue;
                            if (t == "1")
                                return a.uniqueValue
                        } else {
                            if (e == "top10")
                                return a.top + " " + l + " " + a.oneself;
                            if (e == "top10%")
                                return a.top + " " + l + "% " + a.oneself;
                            if (e == "last10")
                                return a.last + " " + l + " " + a.oneself;
                            if (e == "last10%")
                                return a.last + " " + l + "% " + a.oneself;
                            if (e == "AboveAverage")
                                return a.aboveAverage;
                            if (e == "SubAverage")
                                return a.belowAverage;
                            if (e == "formula")
                                return l.slice(0, 1) != "=" && (l = "=" + l),
                                    a.formula + ": " + l
                        }
                    }
                },
                newConditionRuleDialog: function (e) {
                    let n = this
                        , t = getLocale().conditionformat
                        , l = n.getRuleExplain(0);
                    $("#luckysheet-modal-dialog-mask").show(),
                        $("#luckysheet-administerRule-dialog").hide(),
                        $("#luckysheet-newConditionRule-dialog").remove();
                    let a = '<div><div class="boxTitle">' + t.chooseRuleType + "\uFF1A</div>" + n.ruleTypeHtml() + '<div class="boxTitle">' + t.editRuleDescription + '\uFF1A</div><div class="ruleExplainBox">' + l + "</div></div>";
                    $("body").append(xe(ft, {
                        id: "luckysheet-newConditionRule-dialog",
                        addclass: "luckysheet-newEditorRule-dialog",
                        title: t.newFormatRule,
                        content: a,
                        botton: `<button id="luckysheet-newConditionRule-dialog-confirm" class="btn btn-primary" data-source="${e}">${t.confirm}</button>
                        <button id="luckysheet-newConditionRule-dialog-close" class="btn btn-default" data-source="${e}">${t.cancel}</button>`,
                        style: "z-index:100003"
                    }));
                    let o = $("#luckysheet-newConditionRule-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 400).end()
                        , s = o.outerHeight()
                        , u = o.outerWidth()
                        , d = $(window).width()
                        , f = $(window).height()
                        , m = $(document).scrollLeft()
                        , g = $(document).scrollTop();
                    $("#luckysheet-newConditionRule-dialog").css({
                        left: (d + m - u) / 2,
                        top: (f + g - s) / 3
                    }).show(),
                        $("#luckysheet-newConditionRule-dialog .ruleTypeBox .ruleTypeItem:eq(0)").addClass("on").siblings().removeClass("on"),
                        n.colorSelectInit()
                },
                editorConditionRuleDialog: function () {
                    let e = this
                        , n = getLocale().conditionformat
                        , t = e.editorRule.data;
                    if (t == null)
                        return;
                    let l = t.type, a = t.format, o = t.conditionName, s, u;
                    l == "dataBar" || l == "colorGradation" || l == "icons" ? (s = 0,
                        u = l) : o == "greaterThan" || o == "lessThan" || o == "betweenness" || o == "equal" || o == "textContains" || o == "occurrenceDate" ? (s = 1,
                            o == "greaterThan" || o == "lessThan" || o == "betweenness" || o == "equal" ? u = "number" : o == "textContains" ? u = "text" : o == "occurrenceDate" && (u = "date")) : o == "top10" || o == "top10%" || o == "last10" || o == "last10%" ? (s = 2,
                                o == "top10" || o == "top10%" ? u = "top" : (o == "last10" || o == "last10%") && (u = "last")) : o == "AboveAverage" || o == "SubAverage" ? (s = 3,
                                    u = o) : o == "duplicateValue" ? (s = 4,
                                        u = t.conditionValue) : o == "formula" && (s = 5);
                    let d = e.getRuleExplain(s);
                    $("#luckysheet-modal-dialog-mask").show(),
                        $("#luckysheet-administerRule-dialog").hide(),
                        $("#luckysheet-editorConditionRule-dialog").remove();
                    let f = '<div><div class="boxTitle">' + n.chooseRuleType + "\uFF1A</div>" + e.ruleTypeHtml() + '<div class="boxTitle">' + n.editRuleDescription + '\uFF1A</div><div class="ruleExplainBox">' + d + "</div></div>";
                    $("body").append(xe(ft, {
                        id: "luckysheet-editorConditionRule-dialog",
                        addclass: "luckysheet-newEditorRule-dialog",
                        title: n.editFormatRule,
                        content: f,
                        botton: `<button id="luckysheet-editorConditionRule-dialog-confirm" class="btn btn-primary">${n.confirm}</button>
                        <button id="luckysheet-editorConditionRule-dialog-close" class="btn btn-default">${n.cancel}</button>`,
                        style: "z-index:100003"
                    }));
                    let m = $("#luckysheet-editorConditionRule-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 400).end()
                        , g = m.outerHeight()
                        , y = m.outerWidth()
                        , v = $(window).width()
                        , k = $(window).height()
                        , b = $(document).scrollLeft()
                        , w = $(document).scrollTop();
                    if ($("#luckysheet-editorConditionRule-dialog").css({
                        left: (v + b - y) / 2,
                        top: (k + w - g) / 3
                    }).show(),
                        e.colorSelectInit(),
                        $("#luckysheet-editorConditionRule-dialog .ruleTypeBox .ruleTypeItem:eq(" + s + ")").addClass("on").siblings().removeClass("on"),
                        $("#luckysheet-editorConditionRule-dialog #type1").val(u),
                        (u == "dataBar" || u == "colorGradation" || u == "icons" || u == "number" || u == "text" || u == "date") && ($("#luckysheet-editorConditionRule-dialog ." + u + "Box").show(),
                            $("#luckysheet-editorConditionRule-dialog ." + u + "Box").siblings().hide()),
                        u == "date" && e.daterangeInit("luckysheet-editorConditionRule-dialog"),
                        l == "dataBar" || l == "colorGradation" || l == "icons") {
                        if (u == "dataBar")
                            a.length == 2 ? $("#luckysheet-editorConditionRule-dialog .dataBarBox #type2").val("gradient") : a.length == 1 && $("#luckysheet-editorConditionRule-dialog .dataBarBox #type2").val("solid"),
                                $("#luckysheet-editorConditionRule-dialog .dataBarBox .luckysheet-conditionformat-config-color").spectrum("set", a[0]);
                        else if (u == "colorGradation")
                            a.length == 3 ? ($("#luckysheet-editorConditionRule-dialog .colorGradationBox #type2").val("threeColor"),
                                $("#luckysheet-editorConditionRule-dialog .colorGradationBox .midVal").show(),
                                $("#luckysheet-editorConditionRule-dialog .colorGradationBox .maxVal .luckysheet-conditionformat-config-color").spectrum("set", a[0]),
                                $("#luckysheet-editorConditionRule-dialog .colorGradationBox .midVal .luckysheet-conditionformat-config-color").spectrum("set", a[1]),
                                $("#luckysheet-editorConditionRule-dialog .colorGradationBox .minVal .luckysheet-conditionformat-config-color").spectrum("set", a[2])) : a.length == 2 && ($("#luckysheet-editorConditionRule-dialog .colorGradationBox #type2").val("twoColor"),
                                    $("#luckysheet-editorConditionRule-dialog .colorGradationBox .midVal").hide(),
                                    $("#luckysheet-editorConditionRule-dialog .colorGradationBox .maxVal .luckysheet-conditionformat-config-color").spectrum("set", a[0]),
                                    $("#luckysheet-editorConditionRule-dialog .colorGradationBox .minVal .luckysheet-conditionformat-config-color").spectrum("set", a[1]));
                        else if (u == "icons") {
                            let x = a.len
                                , C = a.leftMin
                                , S = a.top;
                            $("#luckysheet-editorConditionRule-dialog .iconsBox li").each(function (_, T) {
                                if ($(T).find("div").attr("data-len") == x && $(T).find("div").attr("data-leftmin") == C && $(T).find("div").attr("data-top") == S)
                                    return $("#luckysheet-editorConditionRule-dialog .iconsBox .showbox .model").css("background-position", $(T).find("div").css("background-position")),
                                        $("#luckysheet-editorConditionRule-dialog .iconsBox .showbox .model").attr("data-len", $(T).find("div").attr("data-len")),
                                        $("#luckysheet-editorConditionRule-dialog .iconsBox .showbox .model").attr("data-leftmin", $(T).find("div").attr("data-leftmin")),
                                        $("#luckysheet-editorConditionRule-dialog .iconsBox .showbox .model").attr("data-top", $(T).find("div").attr("data-leftmin")),
                                        $("#luckysheet-editorConditionRule-dialog .iconsBox .showbox .model").attr("title", $(T).find("div").attr("title")),
                                        !0
                            })
                        }
                    } else {
                        if (u == "number") {
                            $("#luckysheet-editorConditionRule-dialog .numberBox #type2").val(o);
                            let x;
                            if (t.conditionRange[0] != null ? x = rangeToAddress(store.currentSheetIndex, {
                                row: t.conditionRange[0].row,
                                column: t.conditionRange[0].column
                            }, store.currentSheetIndex) : x = t.conditionValue[0],
                                $("#luckysheet-editorConditionRule-dialog .numberBox #conditionVal input").val(x),
                                o == "betweenness") {
                                $("#luckysheet-editorConditionRule-dialog .numberBox .txt").show(),
                                    $("#luckysheet-editorConditionRule-dialog .numberBox #conditionVal2").show();
                                let C;
                                t.conditionRange[1] != null ? C = rangeToAddress(store.currentSheetIndex, {
                                    row: t.conditionRange[1].row,
                                    column: t.conditionRange[1].column
                                }, store.currentSheetIndex) : C = t.conditionValue[1],
                                    $("#luckysheet-editorConditionRule-dialog .numberBox #conditionVal2 input").val(C)
                            } else
                                $("#luckysheet-editorConditionRule-dialog .numberBox .txt").hide(),
                                    $("#luckysheet-editorConditionRule-dialog .numberBox #conditionVal2").hide()
                        } else if (u == "text") {
                            let x;
                            t.conditionRange[0] != null ? x = rangeToAddress(store.currentSheetIndex, {
                                row: t.conditionRange[0].row,
                                column: t.conditionRange[0].column
                            }, store.currentSheetIndex) : x = t.conditionValue[0],
                                $("#luckysheet-editorConditionRule-dialog .textBox #conditionVal input").val(x)
                        } else if (u == "date") {
                            e.daterangeInit("luckysheet-editorConditionRule-dialog");
                            let x = t.conditionValue[0];
                            $("#luckysheet-editorConditionRule-dialog .dateBox #daterange-btn").val(x)
                        } else if (u == "top" || u == "last") {
                            let x = t.conditionValue[0];
                            (o == "top10%" || o == "last10%") && $("#luckysheet-editorConditionRule-dialog #isPercent").attr("checked", "checked")
                        } else if (o == "formula") {
                            let x = t.conditionValue[0];
                            $("#luckysheet-editorConditionRule-dialog #formulaConditionVal input").val(x)
                        }
                        $("#luckysheet-editorConditionRule-dialog #textcolorshow").spectrum("set", a.textColor),
                            $("#luckysheet-editorConditionRule-dialog #cellcolorshow").spectrum("set", a.cellColor)
                    }
                },
                infoDialog: function (e, n) {
                    $("#luckysheet-modal-dialog-mask").show(),
                        $("#luckysheet-conditionformat-info-dialog").remove(),
                        $("body").append(xe(ft, {
                            id: "luckysheet-conditionformat-info-dialog",
                            addclass: "",
                            title: e,
                            content: n,
                            botton: `<button id="luckysheet-conditionformat-info-dialog-close" class="btn btn-default">${getLocale().conditionformat.close}</button>`,
                            style: "z-index:100003"
                        }));
                    let t = $("#luckysheet-conditionformat-info-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                        , l = t.outerHeight()
                        , a = t.outerWidth()
                        , o = $(window).width()
                        , s = $(window).height()
                        , u = $(document).scrollLeft()
                        , d = $(document).scrollTop();
                    $("#luckysheet-conditionformat-info-dialog").css({
                        left: (o + u - a) / 2,
                        top: (s + d - l) / 3
                    }).show()
                },
                getRuleExplain: function (e) {
                    let n = getLocale().conditionformat, t = this.textCellColorHtml(), l;
                    switch (e) {
                        case 0:
                            l = `<div class="title">${n.ruleTypeItem1}\uFF1A</div>
                                    <div style="height: 30px;margin-bottom: 5px;">
                                        <label style="display: block;width: 80px;height: 30px;line-height: 30px;float: left;">${n.formatStyle}\uFF1A</label>
                                        <select id="type1">
                                            <option value="dataBar">${n.dataBar}</option>
                                            <option value="colorGradation">${n.colorGradation}</option>
                                            <option value="icons">${n.icons}</option>
                                        </select>
                                    </div>
                                    <div>
                                        <div class="type1Box dataBarBox">
                                            <div style="height: 30px;margin-bottom: 5px;">
                                                <label style="display: block;width: 80px;height: 30px;line-height: 30px;float: left;">${n.fillType}\uFF1A</label>
                                                <select id="type2">
                                                    <option value="gradient">${n.gradient}</option>
                                                    <option value="solid">${n.solid}</option>
                                                </select>
                                            </div>
                                            <div style="height: 30px;margin-bottom: 5px;">
                                                <label style="display: block;width: 80px;height: 30px;line-height: 30px;float: left;">${n.color}\uFF1A</label>
                                                <input data-tips="${n.dataBarColor}" data-func="background" class="luckysheet-conditionformat-config-color" type="text" value="#638ec6" style="display: none;"> 
                                            </div>
                                        </div>
                                        <div class="type1Box colorGradationBox" style="display: none;">
                                            <div style="height: 30px;margin-bottom: 5px;">
                                                <label style="display: block;width: 80px;height: 30px;line-height: 30px;float: left;">${n.fillType}\uFF1A</label>
                                                <select id="type2">
                                                    <option value="threeColor">${n.tricolor}</option>
                                                    <option value="twoColor">${n.twocolor}</option>
                                                </select>
                                            </div>
                                            <div class="maxVal" style="height: 30px;margin-bottom: 5px;">
                                                <label style="display: block;width: 80px;height: 30px;line-height: 30px;float: left;">${n.maxValue}\uFF1A</label>
                                                <input data-tips="${n.maxValue} ${n.color}" data-func="background" class="luckysheet-conditionformat-config-color" type="text" value="rgb(99, 190, 123)" style="display: none;">
                                            </div>
                                            <div class="midVal" style="height: 30px;margin-bottom: 5px;">
                                                <label style="display: block;width: 80px;height: 30px;line-height: 30px;float: left;">${n.medianValue}\uFF1A</label>
                                                <input data-tips="${n.medianValue} ${n.color}" data-func="background" class="luckysheet-conditionformat-config-color" type="text" value="rgb(255, 235, 132)" style="display: none;">
                                            </div>
                                            <div class="minVal" style="height: 30px;margin-bottom: 5px;">
                                                <label style="display: block;width: 80px;height: 30px;line-height: 30px;float: left;">${n.minValue}\uFF1A</label>
                                                <input data-tips="${n.minValue} ${n.color}" data-func="background" class="luckysheet-conditionformat-config-color" type="text" value="rgb(248, 105, 107)" style="display: none;">
                                            </div>
                                        </div>
                                        <div class="type1Box iconsBox" style="display: none;">
                                            <label>${n.fillType}\uFF1A</label>
                                            <div class="showbox">
                                                <div class="model" data-len="3" data-leftmin="0" data-top="0" title="${n.threeWayArrow}(${n.multicolor})" style="background-position: 0 0;"></div>
                                                <span class="ui-selectmenu-icon ui-icon ui-icon-triangle-1-s" style="margin-top: 2px;"></span>
                                            </div>
                                            <ul>
                                                <li><div data-len="3" data-leftmin="0" data-top="0" title="${n.threeWayArrow}(${n.multicolor})" style="background-position: 0 0;"></div></li>
                                                <li><div data-len="3" data-leftmin="5" data-top="0" title="${n.threeWayArrow}(${n.grayColor})" style="background-position: -131px 0;"></div></li>
                                                <li><div data-len="3" data-leftmin="0" data-top="1" title="${n.threeTriangles}" style="background-position: 0 -20px;"></div></li>
                                                <li><div data-len="4" data-leftmin="0" data-top="2" title="${n.fourWayArrow}(${n.multicolor})" style="background-position: 0 -40px;"></div></li>
                                                <li><div data-len="4" data-leftmin="5" data-top="1" title="${n.fourWayArrow}(${n.grayColor})" style="background-position: -131px -20px;"></div></li>
                                                <li><div data-len="5" data-leftmin="0" data-top="3" title="${n.fiveWayArrow}(${n.multicolor})" style="background-position: 0 -60px;"></div></li>
                                                <li><div data-len="5" data-leftmin="5" data-top="2" title="${n.fiveWayArrow}(${n.grayColor})" style="background-position: -131px -40px;"></div></li>
                                                <li><div data-len="3" data-leftmin="0" data-top="4" title="${n.threeColorTrafficLight}(${n.rimless})" style="background-position: 0 -80px;"></div></li>
                                                <li><div data-len="3" data-leftmin="5" data-top="4" title="${n.threeColorTrafficLight}(${n.bordered})" style="background-position: -131px -80px;"></div></li>
                                                <li><div data-len="3" data-leftmin="0" data-top="5" title="${n.threeSigns}" style="background-position: 0 -100px;"></div></li>
                                                <li><div data-len="4" data-leftmin="5" data-top="5" title="${n.fourColorTrafficLight}" style="background-position: -131px -100px;"></div></li>
                                                <li><div data-len="4" data-leftmin="0" data-top="6" title="${n.greenRedBlackGradient}" style="background-position: 0 -120px;"></div></li>
                                                <li><div data-len="3" data-leftmin="0" data-top="7" title="${n.threeSymbols}(${n.circled})" style="background-position: 0 -140px;"></div></li>
                                                <li><div data-len="3" data-leftmin="5" data-top="7" title="${n.threeSymbols}(${n.noCircle})" style="background-position: -131px -140px;"></div></li>
                                                <li><div data-len="3" data-leftmin="0" data-top="8" title="${n.tricolorFlag}" style="background-position: 0 -160px;"></div></li>
                                                <li><div data-len="3" data-leftmin="0" data-top="9" title="${n.threeStars}" style="background-position: 0 -180px;"></div></li>
                                                <li><div data-len="5" data-leftmin="0" data-top="10" title="${n.fiveQuadrantDiagram}" style="background-position: 0 -200px;"></div></li>
                                                <li><div data-len="5" data-leftmin="0" data-top="11" title="${n.fiveBoxes}" style="background-position: 0 -220px;"></div></li>
                                                <li><div data-len="4" data-leftmin="5" data-top="9" title="${n.grade4}" style="background-position: -131px -180px;"></div></li>
                                                <li><div data-len="5" data-leftmin="5" data-top="10" title="${n.grade5}" style="background-position: -131px -200px;"></div></li>
                                            </ul>
                                        </div>
                                    </div>`;
                            break;
                        case 1:
                            l = `<div class="title">${n.ruleTypeItem2_title}\uFF1A</div>
                                    <div style="height: 30px;margin-bottom: 10px;">
                                        <select id="type1">
                                            <option value="number">${n.cellValue}</option>
                                            <option value="text">${n.specificText}</option>
                                            <option value="date">${n.occurrence}</option>
                                        </select>
                                        <div>
                                            <div class="type1Box numberBox">
                                                <select id="type2">
                                                    <option value="greaterThan">${n.greaterThan}</option>
                                                    <option value="lessThan">${n.lessThan}</option>
                                                    <option value="betweenness">${n.between}</option>
                                                    <option value="equal">${n.equal}</option>
                                                </select>
                                                <div class="inpbox range" id="conditionVal">
                                                    <input class="formulaInputFocus"/>
                                                    <i class="fa fa-table" aria-hidden="true" title="${n.selectCell}"></i>
                                                </div>
                                                <span class="txt" style="display: none;">${n.in}</span>
                                                <div class="inpbox range" id="conditionVal2" style="display: none;">
                                                    <input class="formulaInputFocus"/>
                                                    <i class="fa fa-table" aria-hidden="true" title="${n.selectDataRange}"></i>
                                                </div>
                                            </div>
                                            <div class="type1Box textBox" style="display: none;">
                                                <select id="type2">
                                                    <option value="">${n.contain}</option>
                                                </select>
                                                <div class="inpbox range" id="conditionVal">
                                                    <input class="formulaInputFocus"/>
                                                    <i class="fa fa-table" aria-hidden="true" title="${n.selectCell}"></i>
                                                </div>
                                            </div>
                                            <div class="type1Box dateBox" style="display: none;">
                                                <div style="width: 162px;" class="inpbox">
                                                    <input style="width: 150px;" id="daterange-btn" readonly="readonly" placeholder="${n.pleaseSelectADate}"/>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="title">${n.setFormat}: </div>${t}`;
                            break;
                        case 2:
                            l = `<div class="title">${n.ruleTypeItem3_title}\uFF1A</div>
                                    <div style="height: 30px;margin-bottom: 10px;">
                                        <select id="type1">
                                            <option value="top">${n.top}</option>
                                            <option value="last">${n.last}</option>
                                        </select>
                                        <div class="inpbox" id="conditionVal">
                                            <input class="formulaInputFocus" type="number" value="10"/>
                                        </div>
                                        <input id="isPercent" type="checkbox"/>
                                        <label for="isPercent" class="txt">${n.selectRange_percent}</label>
                                    </div>
                                    <div class="title">${n.setFormat}\uFF1A</div>${t}`;
                            break;
                        case 3:
                            l = `<div class="title">${n.ruleTypeItem4_title}\uFF1A</div>
                                    <div style="height: 30px;margin-bottom: 10px;">
                                        <select id="type1">
                                            <option value="AboveAverage">${n.above}</option>
                                            <option value="SubAverage">${n.below}</option>
                                        </select>
                                        <span class="txt">${n.selectRange_average}</span>
                                    </div>
                                    <div class="title">${n.setFormat}\uFF1A</div>${t}`;
                            break;
                        case 4:
                            l = `<div class="title">${n.all}\uFF1A</div>
                                    <div style="height: 30px;margin-bottom: 10px;">
                                        <select id="type1">
                                            <option value="0">${n.duplicateValue}</option>
                                            <option value="1">${n.uniqueValue}</option>
                                        </select>
                                        <span class="txt">${n.selectRange_value}</span>
                                    </div>
                                    <div class="title">${n.setFormat}\uFF1A</div>${t}`;
                            break;
                        case 5:
                            l = `<div class="title">${n.ruleTypeItem2_title}\uFF1A</div>
                                    <div style="height: 30px;margin-bottom: 10px;">
                                        <div class="inpbox range" id="formulaConditionVal" style="width: 250px;">
                                            <input class="formulaInputFocus" style="width: 200px;"/>
                                            <i class="fa fa-table" aria-hidden="true" title="${n.selectCell}"></i>
                                        </div>
                                    </div>
                                    <div class="title">${n.setFormat}: </div>${t}`;
                            break
                    }
                    return l
                },
                daterangeInit: function (e) {
                    let n = getLocale().conditionformat;
                    $(".ranges_1 ul").remove(),
                        $("#" + e).find("#daterange-btn").flatpickr({
                            mode: "range",
                            onChange: function (t, l) {
                                let [a, o] = t
                                    , s = [n.yesterday, n.today]
                                    , u = [n.lastWeek, n.thisWeek, n.lastMonth, n.thisMonth, n.lastYear, n.thisYear, n.last7days, n.last30days];
                                l == n.all ? $("#daterange-btn").val("") : s.indexOf(l) > -1 ? $("#daterange-btn").val((0,
                                    So.default)(a).format("YYYY/MM/DD")) : u.indexOf(l) > -1 && $("#daterange-btn").val((0,
                                        So.default)(a).format("YYYY/MM/DD") + "-" + (0,
                                            So.default)(o).format("YYYY/MM/DD"))
                            }
                        })
                },
                CFSplitRange: function (e, n, t, l) {
                    let a = []
                        , o = t.row[0] - n.row[0]
                        , s = t.column[0] - n.column[0]
                        , u = e.row[0]
                        , d = e.row[1]
                        , f = e.column[0]
                        , m = e.column[1];
                    return u >= n.row[0] && d <= n.row[1] && f >= n.column[0] && m <= n.column[1] ? l == "allPart" ? a = [{
                        row: [u + o, d + o],
                        column: [f + s, m + s]
                    }] : l == "restPart" ? a = [] : l == "operatePart" && (a = [{
                        row: [u + o, d + o],
                        column: [f + s, m + s]
                    }]) : u >= n.row[0] && u <= n.row[1] && f >= n.column[0] && m <= n.column[1] ? l == "allPart" ? a = [{
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }, {
                        row: [u + o, n.row[1] + o],
                        column: [f + s, m + s]
                    }] : l == "restPart" ? a = [{
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }] : l == "operatePart" && (a = [{
                        row: [u + o, n.row[1] + o],
                        column: [f + s, m + s]
                    }]) : d >= n.row[0] && d <= n.row[1] && f >= n.column[0] && m <= n.column[1] ? l == "allPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[0] + o, d + o],
                        column: [f + s, m + s]
                    }] : l == "restPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }] : l == "operatePart" && (a = [{
                        row: [n.row[0] + o, d + o],
                        column: [f + s, m + s]
                    }]) : u < n.row[0] && d > n.row[1] && f >= n.column[0] && m <= n.column[1] ? l == "allPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }, {
                        row: [n.row[0] + o, n.row[1] + o],
                        column: [f + s, m + s]
                    }] : l == "restPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }] : l == "operatePart" && (a = [{
                        row: [n.row[0] + o, n.row[1] + o],
                        column: [f + s, m + s]
                    }]) : f >= n.column[0] && f <= n.column[1] && u >= n.row[0] && d <= n.row[1] ? l == "allPart" ? a = [{
                        row: [u, d],
                        column: [n.column[1] + 1, m]
                    }, {
                        row: [u + o, d + o],
                        column: [f + s, n.column[1] + s]
                    }] : l == "restPart" ? a = [{
                        row: [u, d],
                        column: [n.column[1] + 1, m]
                    }] : l == "operatePart" && (a = [{
                        row: [u + o, d + o],
                        column: [f + s, n.column[1] + s]
                    }]) : m >= n.column[0] && m <= n.column[1] && u >= n.row[0] && d <= n.row[1] ? l == "allPart" ? a = [{
                        row: [u, d],
                        column: [f, n.column[0] - 1]
                    }, {
                        row: [u + o, d + o],
                        column: [n.column[0] + s, m + s]
                    }] : l == "restPart" ? a = [{
                        row: [u, d],
                        column: [f, n.column[0] - 1]
                    }] : l == "operatePart" && (a = [{
                        row: [u + o, d + o],
                        column: [n.column[0] + s, m + s]
                    }]) : f < n.column[0] && m > n.column[1] && u >= n.row[0] && d <= n.row[1] ? l == "allPart" ? a = [{
                        row: [u, d],
                        column: [f, n.column[0] - 1]
                    }, {
                        row: [u, d],
                        column: [n.column[1] + 1, m]
                    }, {
                        row: [u + o, d + o],
                        column: [n.column[0] + s, n.column[1] + s]
                    }] : l == "restPart" ? a = [{
                        row: [u, d],
                        column: [f, n.column[0] - 1]
                    }, {
                        row: [u, d],
                        column: [n.column[1] + 1, m]
                    }] : l == "operatePart" && (a = [{
                        row: [u + o, d + o],
                        column: [n.column[0] + s, n.column[1] + s]
                    }]) : u >= n.row[0] && u <= n.row[1] && f >= n.column[0] && f <= n.column[1] ? l == "allPart" ? a = [{
                        row: [u, n.row[1]],
                        column: [n.column[1] + 1, m]
                    }, {
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }, {
                        row: [u + o, n.row[1] + o],
                        column: [f + s, n.column[1] + s]
                    }] : l == "restPart" ? a = [{
                        row: [u, n.row[1]],
                        column: [n.column[1] + 1, m]
                    }, {
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }] : l == "operatePart" && (a = [{
                        row: [u + o, n.row[1] + o],
                        column: [f + s, n.column[1] + s]
                    }]) : u >= n.row[0] && u <= n.row[1] && m >= n.column[0] && m <= n.column[1] ? l == "allPart" ? a = [{
                        row: [u, n.row[1]],
                        column: [f, n.column[0] - 1]
                    }, {
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }, {
                        row: [u + o, n.row[1] + o],
                        column: [n.column[0] + s, m + s]
                    }] : l == "restPart" ? a = [{
                        row: [u, n.row[1]],
                        column: [f, n.column[0] - 1]
                    }, {
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }] : l == "operatePart" && (a = [{
                        row: [u + o, n.row[1] + o],
                        column: [n.column[0] + s, m + s]
                    }]) : d >= n.row[0] && d <= n.row[1] && f >= n.column[0] && f <= n.column[1] ? l == "allPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[0], d],
                        column: [n.column[1] + 1, m]
                    }, {
                        row: [n.row[0] + o, d + o],
                        column: [f + s, n.column[1] + s]
                    }] : l == "restPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[0], d],
                        column: [n.column[1] + 1, m]
                    }] : l == "operatePart" && (a = [{
                        row: [n.row[0] + o, d + o],
                        column: [f + s, n.column[1] + s]
                    }]) : d >= n.row[0] && d <= n.row[1] && m >= n.column[0] && m <= n.column[1] ? l == "allPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[0], d],
                        column: [f, n.column[0] - 1]
                    }, {
                        row: [n.row[0] + o, d + o],
                        column: [n.column[0] + s, m + s]
                    }] : l == "restPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[0], d],
                        column: [f, n.column[0] - 1]
                    }] : l == "operatePart" && (a = [{
                        row: [n.row[0] + o, d + o],
                        column: [n.column[0] + s, m + s]
                    }]) : u < n.row[0] && d > n.row[1] && f >= n.column[0] && f <= n.column[1] ? l == "allPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[0], n.row[1]],
                        column: [n.column[1] + 1, m]
                    }, {
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }, {
                        row: [n.row[0] + o, n.row[1] + o],
                        column: [f + s, n.column[1] + s]
                    }] : l == "restPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[0], n.row[1]],
                        column: [n.column[1] + 1, m]
                    }, {
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }] : l == "operatePart" && (a = [{
                        row: [n.row[0] + o, n.row[1] + o],
                        column: [f + s, n.column[1] + s]
                    }]) : u < n.row[0] && d > n.row[1] && m >= n.column[0] && m <= n.column[1] ? l == "allPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[0], n.row[1]],
                        column: [f, n.column[0] - 1]
                    }, {
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }, {
                        row: [n.row[0] + o, n.row[1] + o],
                        column: [n.column[0] + s, m + s]
                    }] : l == "restPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[0], n.row[1]],
                        column: [f, n.column[0] - 1]
                    }, {
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }] : l == "operatePart" && (a = [{
                        row: [n.row[0] + o, n.row[1] + o],
                        column: [n.column[0] + s, m + s]
                    }]) : f < n.column[0] && m > n.column[1] && u >= n.row[0] && u <= n.row[1] ? l == "allPart" ? a = [{
                        row: [u, n.row[1]],
                        column: [f, n.column[0] - 1]
                    }, {
                        row: [u, n.row[1]],
                        column: [n.column[1] + 1, m]
                    }, {
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }, {
                        row: [u + o, n.row[1] + o],
                        column: [n.column[0] + s, n.column[1] + s]
                    }] : l == "restPart" ? a = [{
                        row: [u, n.row[1]],
                        column: [f, n.column[0] - 1]
                    }, {
                        row: [u, n.row[1]],
                        column: [n.column[1] + 1, m]
                    }, {
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }] : l == "operatePart" && (a = [{
                        row: [u + o, n.row[1] + o],
                        column: [n.column[0] + s, n.column[1] + s]
                    }]) : f < n.column[0] && m > n.column[1] && d >= n.row[0] && d <= n.row[1] ? l == "allPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[0], d],
                        column: [f, n.column[0] - 1]
                    }, {
                        row: [n.row[0], d],
                        column: [n.column[1] + 1, m]
                    }, {
                        row: [n.row[0] + o, d + o],
                        column: [n.column[0] + s, n.column[1] + s]
                    }] : l == "restPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[0], d],
                        column: [f, n.column[0] - 1]
                    }, {
                        row: [n.row[0], d],
                        column: [n.column[1] + 1, m]
                    }] : l == "operatePart" && (a = [{
                        row: [n.row[0] + o, d + o],
                        column: [n.column[0] + s, n.column[1] + s]
                    }]) : u < n.row[0] && d > n.row[1] && f < n.column[0] && m > n.column[1] ? l == "allPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[0], n.row[1]],
                        column: [f, n.column[0] - 1]
                    }, {
                        row: [n.row[0], n.row[1]],
                        column: [n.column[1] + 1, m]
                    }, {
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }, {
                        row: [n.row[0] + o, n.row[1] + o],
                        column: [n.column[0] + s, n.column[1] + s]
                    }] : l == "restPart" ? a = [{
                        row: [u, n.row[0] - 1],
                        column: [f, m]
                    }, {
                        row: [n.row[0], n.row[1]],
                        column: [f, n.column[0] - 1]
                    }, {
                        row: [n.row[0], n.row[1]],
                        column: [n.column[1] + 1, m]
                    }, {
                        row: [n.row[1] + 1, d],
                        column: [f, m]
                    }] : l == "operatePart" && (a = [{
                        row: [n.row[0] + o, n.row[1] + o],
                        column: [n.column[0] + s, n.column[1] + s]
                    }]) : l == "allPart" ? a = [{
                        row: [u, d],
                        column: [f, m]
                    }] : l == "restPart" ? a = [{
                        row: [u, d],
                        column: [f, m]
                    }] : l == "operatePart" && (a = []),
                        a
                },
                getcolorGradation: function (e, n, t, l, a) {
                    let o = e.split(",")
                        , s = parseInt(o[0].split("(")[1])
                        , u = parseInt(o[1])
                        , d = parseInt(o[2].split(")")[0])
                        , f = n.split(",")
                        , m = parseInt(f[0].split("(")[1])
                        , g = parseInt(f[1])
                        , y = parseInt(f[2].split(")")[0])
                        , v = Math.round(s - (s - m) / (t - l) * (t - a))
                        , k = Math.round(u - (u - g) / (t - l) * (t - a))
                        , b = Math.round(d - (d - y) / (t - l) * (t - a));
                    return "rgb(" + v + ", " + k + ", " + b + ")"
                },
                getCFPartRange: function (e, n, t) {
                    let l = []
                        , a = store.luckysheetfile[sheetPosition(e)].luckysheet_conditionformat_save;
                    if (a != null && a.length > 0) {
                        e: for (let o = 0; o < a.length; o++) {
                            let s = a[o].cellrange;
                            for (let u = 0; u < s.length; u++) {
                                let d = s[u].row[0]
                                    , f = s[u].row[1]
                                    , m = s[u].column[0]
                                    , g = s[u].column[1];
                                for (let y = 0; y < range.length; y++)
                                    if (range[y].row[0] >= d && range[y].row[0] <= f || range[y].row[1] >= d && range[y].row[1] <= f || range[y].column[0] >= m && range[y].column[0] <= g || range[y].column[1] >= m && range[y].column[1] <= g) {
                                        l.push(a[o]);
                                        continue e
                                    }
                            }
                        }
                    }
                    return l
                },
                checksCF: function (e, n, t) {
                    return t != null && e + "_" + n in t ? t[e + "_" + n] : null
                },
                getComputeMap: function (e) {
                    let n = sheetPosition(store.currentSheetIndex);
                    e != null && (n = sheetPosition(e));
                    let t = store.luckysheetfile[n].luckysheet_conditionformat_save
                        , l = store.luckysheetfile[n].data
                        , sig = t == null || t.length == 0 ? "" : JSON.stringify(t)
                        , key = _cfComputeKey[n];
                    // The rules can change without anyone marking the cache dirty (undo/redo,
                    // Manage Rules, paste, range refresh), so the cache is also keyed on the
                    // rules themselves and on the sheet's data array.
                    if (!_cfComputeDirty[n] && _cfComputeCache[n] != null && key && key.sig === sig && key.data === l) {
                        return _cfComputeCache[n];
                    }
                    _cfComputeKey[n] = { sig: sig, data: l };
                    if (l == null) {
                        _cfComputeCache[n] = null;
                        _cfComputeDirty[n] = false;
                        return null;
                    }
                    let result = this.compute(t, l);
                    _cfComputeCache[n] = result;
                    _cfComputeDirty[n] = false;
                    return result;
                },
                compute: function (e, n) {
                    let t = this;
                    e == null && (e = []);
                    let l = {};
                    if (e.length > 0)
                        for (let a = 0; a < e.length; a++) {
                            let o = e[a].type
                                , s = e[a].cellrange
                                , u = e[a].format;
                            if (o == "dataBar") {
                                let d = null
                                    , f = null;
                                for (let m = 0; m < s.length; m++)
                                    for (let g = s[m].row[0]; g <= s[m].row[1]; g++)
                                        for (let y = s[m].column[0]; y <= s[m].column[1]; y++) {
                                            if (n[g] == null || n[g][y] == null)
                                                continue;
                                            let v = n[g][y];
                                            typeOf(v) == "object" && v.ct != null && v.ct.t == "n" && v.v != null && ((d == null || parseInt(v.v) > d) && (d = parseInt(v.v)),
                                                (f == null || parseInt(v.v) < f) && (f = parseInt(v.v)))
                                        }
                                if (d != null && f != null)
                                    if (f < 0) {
                                        let m = Math.round(d / (d - f) * 10) / 10
                                            , g = Math.round(Math.abs(f) / (d - f) * 10) / 10;
                                        for (let y = 0; y < s.length; y++)
                                            for (let v = s[y].row[0]; v <= s[y].row[1]; v++)
                                                for (let k = s[y].column[0]; k <= s[y].column[1]; k++) {
                                                    if (n[v] == null || n[v][k] == null)
                                                        continue;
                                                    let b = n[v][k];
                                                    if (typeOf(b) == "object" && b.ct != null && b.ct.t == "n" && b.v != null) {
                                                        if (parseInt(b.v) < 0) {
                                                            let w = Math.round(Math.abs(parseInt(b.v)) / Math.abs(f) * 100) / 100;
                                                            v + "_" + k in l ? l[v + "_" + k].dataBar = {
                                                                valueType: "minus",
                                                                minusLen: g,
                                                                valueLen: w,
                                                                format: u
                                                            } : l[v + "_" + k] = {
                                                                dataBar: {
                                                                    valueType: "minus",
                                                                    minusLen: g,
                                                                    valueLen: w,
                                                                    format: u
                                                                }
                                                            }
                                                        }
                                                        if (parseInt(b.v) > 0) {
                                                            let w = Math.round(parseInt(b.v) / d * 100) / 100;
                                                            v + "_" + k in l ? l[v + "_" + k].dataBar = {
                                                                valueType: "plus",
                                                                plusLen: m,
                                                                minusLen: g,
                                                                valueLen: w,
                                                                format: u
                                                            } : l[v + "_" + k] = {
                                                                dataBar: {
                                                                    valueType: "plus",
                                                                    plusLen: m,
                                                                    minusLen: g,
                                                                    valueLen: w,
                                                                    format: u
                                                                }
                                                            }
                                                        }
                                                    }
                                                }
                                    } else {
                                        let m = 1;
                                        for (let g = 0; g < s.length; g++)
                                            for (let y = s[g].row[0]; y <= s[g].row[1]; y++)
                                                for (let v = s[g].column[0]; v <= s[g].column[1]; v++) {
                                                    if (n[y] == null || n[y][v] == null)
                                                        continue;
                                                    let k = n[y][v];
                                                    if (typeOf(k) == "object" && k.ct != null && k.ct.t == "n" && k.v != null) {
                                                        let b;
                                                        d == 0 ? b = 1 : b = Math.round(parseInt(k.v) / d * 100) / 100,
                                                            y + "_" + v in l ? l[y + "_" + v].dataBar = {
                                                                valueType: "plus",
                                                                plusLen: m,
                                                                valueLen: b,
                                                                format: u
                                                            } : l[y + "_" + v] = {
                                                                dataBar: {
                                                                    valueType: "plus",
                                                                    plusLen: m,
                                                                    valueLen: b,
                                                                    format: u
                                                                }
                                                            }
                                                    }
                                                }
                                    }
                            } else if (o == "colorGradation") {
                                let d = null
                                    , f = null
                                    , m = 0
                                    , g = 0;
                                for (let y = 0; y < s.length; y++)
                                    for (let v = s[y].row[0]; v <= s[y].row[1]; v++)
                                        for (let k = s[y].column[0]; k <= s[y].column[1]; k++) {
                                            if (n[v] == null || n[v][k] == null)
                                                continue;
                                            let b = n[v][k];
                                            typeOf(b) == "object" && b.ct != null && b.ct.t == "n" && b.v != null && (g++,
                                                m += parseInt(b.v),
                                                (d == null || parseInt(b.v) > d) && (d = parseInt(b.v)),
                                                (f == null || parseInt(b.v) < f) && (f = parseInt(b.v)))
                                        }
                                if (d != null && f != null) {
                                    if (u.length == 3) {
                                        let y = Math.floor(m / g);
                                        for (let v = 0; v < s.length; v++)
                                            for (let k = s[v].row[0]; k <= s[v].row[1]; k++)
                                                for (let b = s[v].column[0]; b <= s[v].column[1]; b++) {
                                                    if (n[k] == null || n[k][b] == null)
                                                        continue;
                                                    let w = n[k][b];
                                                    typeOf(w) == "object" && w.ct != null && w.ct.t == "n" && w.v != null && (parseInt(w.v) == f ? k + "_" + b in l ? l[k + "_" + b].cellColor = u[2] : l[k + "_" + b] = {
                                                        cellColor: u[2]
                                                    } : parseInt(w.v) > f && parseInt(w.v) < y ? k + "_" + b in l ? l[k + "_" + b].cellColor = t.getcolorGradation(u[2], u[1], f, y, parseInt(w.v)) : l[k + "_" + b] = {
                                                        cellColor: t.getcolorGradation(u[2], u[1], f, y, parseInt(w.v))
                                                    } : parseInt(w.v) == y ? k + "_" + b in l ? l[k + "_" + b].cellColor = u[1] : l[k + "_" + b] = {
                                                        cellColor: u[1]
                                                    } : parseInt(w.v) > y && parseInt(w.v) < d ? k + "_" + b in l ? l[k + "_" + b].cellColor = t.getcolorGradation(u[1], u[0], y, d, parseInt(w.v)) : l[k + "_" + b] = {
                                                        cellColor: t.getcolorGradation(u[1], u[0], y, d, parseInt(w.v))
                                                    } : parseInt(w.v) == d && (k + "_" + b in l ? l[k + "_" + b].cellColor = u[0] : l[k + "_" + b] = {
                                                        cellColor: u[0]
                                                    }))
                                                }
                                    } else if (u.length == 2)
                                        for (let y = 0; y < s.length; y++)
                                            for (let v = s[y].row[0]; v <= s[y].row[1]; v++)
                                                for (let k = s[y].column[0]; k <= s[y].column[1]; k++) {
                                                    if (n[v] == null || n[v][k] == null)
                                                        continue;
                                                    let b = n[v][k];
                                                    typeOf(b) == "object" && b.ct != null && b.ct.t == "n" && b.v != null && (parseInt(b.v) == f ? v + "_" + k in l ? l[v + "_" + k].cellColor = u[1] : l[v + "_" + k] = {
                                                        cellColor: u[1]
                                                    } : parseInt(b.v) > f && parseInt(b.v) < d ? v + "_" + k in l ? l[v + "_" + k].cellColor = t.getcolorGradation(u[1], u[0], f, d, parseInt(b.v)) : l[v + "_" + k] = {
                                                        cellColor: t.getcolorGradation(u[1], u[0], f, d, parseInt(b.v))
                                                    } : parseInt(b.v) == d && (v + "_" + k in l ? l[v + "_" + k].cellColor = u[0] : l[v + "_" + k] = {
                                                        cellColor: u[0]
                                                    }))
                                                }
                                }
                            } else if (o == "icons") {
                                let d = parseInt(u.len)
                                    , f = parseInt(u.leftMin)
                                    , m = parseInt(u.top)
                                    , g = null
                                    , y = null;
                                for (let v = 0; v < s.length; v++)
                                    for (let k = s[v].row[0]; k <= s[v].row[1]; k++)
                                        for (let b = s[v].column[0]; b <= s[v].column[1]; b++) {
                                            if (n[k] == null || n[k][b] == null)
                                                continue;
                                            let w = n[k][b];
                                            typeOf(w) == "object" && w.ct != null && w.ct.t == "n" && w.v != null && ((g == null || parseInt(w.v) > g) && (g = parseInt(w.v)),
                                                (y == null || parseInt(w.v) < y) && (y = parseInt(w.v)))
                                        }
                                if (g != null && y != null) {
                                    let v = Math.floor((g - y + 1) / d)
                                        , k = (g - y + 1) % d;
                                    if (d == 3) {
                                        let b, w, x;
                                        k == 2 ? (b = [y, y + v],
                                            w = [y + v + 1, y + v * 2],
                                            x = [y + v * 2 + 1, g]) : (b = [y, y + v - 1],
                                                w = [y + v, y + v * 2 - 1],
                                                x = [y + v * 2, g]);
                                        for (let C = 0; C < s.length; C++)
                                            for (let S = s[C].row[0]; S <= s[C].row[1]; S++)
                                                for (let _ = s[C].column[0]; _ <= s[C].column[1]; _++) {
                                                    if (n[S] == null || n[S][_] == null)
                                                        continue;
                                                    let T = n[S][_];
                                                    typeOf(T) == "object" && T.ct != null && T.ct.t == "n" && T.v != null && (parseInt(T.v) >= b[0] && parseInt(T.v) <= b[1] ? S + "_" + _ in l ? l[S + "_" + _].icons = {
                                                        left: f + 2,
                                                        top: m
                                                    } : l[S + "_" + _] = {
                                                        icons: {
                                                            left: f + 2,
                                                            top: m
                                                        }
                                                    } : parseInt(T.v) >= w[0] && parseInt(T.v) <= w[1] ? S + "_" + _ in l ? l[S + "_" + _].icons = {
                                                        left: f + 1,
                                                        top: m
                                                    } : l[S + "_" + _] = {
                                                        icons: {
                                                            left: f + 1,
                                                            top: m
                                                        }
                                                    } : parseInt(T.v) >= x[0] && parseInt(T.v) <= x[1] && (S + "_" + _ in l ? l[S + "_" + _].icons = {
                                                        left: f,
                                                        top: m
                                                    } : l[S + "_" + _] = {
                                                        icons: {
                                                            left: f,
                                                            top: m
                                                        }
                                                    }))
                                                }
                                    } else if (d == 4) {
                                        let b, w, x, C;
                                        k == 2 ? (b = [y, y + v],
                                            w = [y + v + 1, y + v * 2],
                                            x = [y + v * 2 + 1, y + v * 3],
                                            C = [y + v * 3 + 1, g]) : k == 3 ? (b = [y, y + v],
                                                w = [y + v + 1, y + v * 2],
                                                x = [y + v * 2 + 1, y + v * 3 + 1],
                                                C = [y + v * 3 + 2, g]) : (b = [y, y + v - 1],
                                                    w = [y + v, y + v * 2 - 1],
                                                    x = [y + v * 2, y + v * 3 - 1],
                                                    C = [y + v * 3, g]);
                                        for (let S = 0; S < s.length; S++)
                                            for (let _ = s[S].row[0]; _ <= s[S].row[1]; _++)
                                                for (let T = s[S].column[0]; T <= s[S].column[1]; T++) {
                                                    if (n[_] == null || n[_][T] == null)
                                                        continue;
                                                    let A = n[_][T];
                                                    typeOf(A) == "object" && A.ct != null && A.ct.t == "n" && A.v != null && (parseInt(A.v) >= b[0] && parseInt(A.v) <= b[1] ? _ + "_" + T in l ? l[_ + "_" + T].icons = {
                                                        left: f + 3,
                                                        top: m
                                                    } : l[_ + "_" + T] = {
                                                        icons: {
                                                            left: f + 3,
                                                            top: m
                                                        }
                                                    } : parseInt(A.v) >= w[0] && parseInt(A.v) <= w[1] ? _ + "_" + T in l ? l[_ + "_" + T].icons = {
                                                        left: f + 2,
                                                        top: m
                                                    } : l[_ + "_" + T] = {
                                                        icons: {
                                                            left: f + 2,
                                                            top: m
                                                        }
                                                    } : parseInt(A.v) >= x[0] && parseInt(A.v) <= x[1] ? _ + "_" + T in l ? l[_ + "_" + T].icons = {
                                                        left: f + 1,
                                                        top: m
                                                    } : l[_ + "_" + T] = {
                                                        icons: {
                                                            left: f + 1,
                                                            top: m
                                                        }
                                                    } : parseInt(A.v) >= C[0] && parseInt(A.v) <= C[1] && (_ + "_" + T in l ? l[_ + "_" + T].icons = {
                                                        left: f,
                                                        top: m
                                                    } : l[_ + "_" + T] = {
                                                        icons: {
                                                            left: f,
                                                            top: m
                                                        }
                                                    }))
                                                }
                                    } else if (d == 5) {
                                        let b, w, x, C, S;
                                        k == 2 ? (b = [y, y + v],
                                            w = [y + v + 1, y + v * 2],
                                            x = [y + v * 2 + 1, y + v * 3],
                                            C = [y + v * 3 + 1, y + v * 4],
                                            S = [y + v * 4 + 1, g]) : k == 3 ? (b = [y, y + v],
                                                w = [y + v + 1, y + v * 2],
                                                x = [y + v * 2 + 1, y + v * 3 + 1],
                                                C = [y + v * 3 + 2, y + v * 4 + 1],
                                                S = [y + v * 4 + 2, g]) : k == 4 ? (b = [y, y + v],
                                                    w = [y + v + 1, y + v * 2 + 1],
                                                    x = [y + v * 2 + 2, y + v * 3 + 1],
                                                    C = [y + v * 3 + 2, y + v * 4 + 2],
                                                    S = [y + v * 4 + 3, g]) : (b = [y, y + v - 1],
                                                        w = [y + v, y + v * 2 - 1],
                                                        x = [y + v * 2, y + v * 3 - 1],
                                                        C = [y + v * 3, y + v * 4 - 1],
                                                        S = [y + v * 4, g]);
                                        for (let _ = 0; _ < s.length; _++)
                                            for (let T = s[_].row[0]; T <= s[_].row[1]; T++)
                                                for (let A = s[_].column[0]; A <= s[_].column[1]; A++) {
                                                    if (n[T] == null || n[T][A] == null)
                                                        continue;
                                                    let R = n[T][A];
                                                    typeOf(R) == "object" && R.ct != null && R.ct.t == "n" && R.v != null && (parseInt(R.v) >= b[0] && parseInt(R.v) <= b[1] ? T + "_" + A in l ? l[T + "_" + A].icons = {
                                                        left: f + 4,
                                                        top: m
                                                    } : l[T + "_" + A] = {
                                                        icons: {
                                                            left: f + 4,
                                                            top: m
                                                        }
                                                    } : parseInt(R.v) >= w[0] && parseInt(R.v) <= w[1] ? T + "_" + A in l ? l[T + "_" + A].icons = {
                                                        left: f + 3,
                                                        top: m
                                                    } : l[T + "_" + A] = {
                                                        icons: {
                                                            left: f + 3,
                                                            top: m
                                                        }
                                                    } : parseInt(R.v) >= x[0] && parseInt(R.v) <= x[1] ? T + "_" + A in l ? l[T + "_" + A].icons = {
                                                        left: f + 2,
                                                        top: m
                                                    } : l[T + "_" + A] = {
                                                        icons: {
                                                            left: f + 2,
                                                            top: m
                                                        }
                                                    } : parseInt(R.v) >= C[0] && parseInt(R.v) <= C[1] ? T + "_" + A in l ? l[T + "_" + A].icons = {
                                                        left: f + 1,
                                                        top: m
                                                    } : l[T + "_" + A] = {
                                                        icons: {
                                                            left: f + 1,
                                                            top: m
                                                        }
                                                    } : parseInt(R.v) >= S[0] && parseInt(R.v) <= S[1] && (T + "_" + A in l ? l[T + "_" + A].icons = {
                                                        left: f,
                                                        top: m
                                                    } : l[T + "_" + A] = {
                                                        icons: {
                                                            left: f,
                                                            top: m
                                                        }
                                                    }))
                                                }
                                    }
                                }
                            } else {
                                let d = e[a].conditionName
                                    , f = e[a].conditionValue[0]
                                    , m = e[a].conditionValue[1]
                                    , g = u.textColor
                                    , y = u.cellColor;
                                // A condition value typed as a cell reference (e.g. "> G1") follows
                                // that cell: read it now rather than using the value saved when the
                                // rule was made. conditionRange[i] is the source of conditionValue[i].
                                let cr = e[a].conditionRange;
                                if (cr && cr.length && (d == "greaterThan" || d == "lessThan" || d == "equal" || d == "textContains" || d == "betweenness")) {
                                    let readRef = function (ref, old) {
                                        if (ref == null || ref.row == null || ref.column == null || n[ref.row[0]] == null) return old;
                                        return Oe(ref.row[0], ref.column[0], n);
                                    };
                                    f = readRef(cr[0], f);
                                    d == "betweenness" && (m = readRef(cr[1], m));
                                }
                                for (let v = 0; v < s.length; v++)
                                    if (d == "greaterThan" || d == "lessThan" || d == "equal" || d == "textContains")
                                        for (let k = s[v].row[0]; k <= s[v].row[1]; k++)
                                            for (let b = s[v].column[0]; b <= s[v].column[1]; b++) {
                                                if (n[k] == null || n[k][b] == null)
                                                    continue;
                                                let w = n[k][b];
                                                typeOf(w) != "object" || isRealNull(w.v) || (d == "greaterThan" && w.v > f ? k + "_" + b in l ? (l[k + "_" + b].textColor = g,
                                                    l[k + "_" + b].cellColor = y) : l[k + "_" + b] = {
                                                        textColor: g,
                                                        cellColor: y
                                                    } : d == "lessThan" && w.v < f ? k + "_" + b in l ? (l[k + "_" + b].textColor = g,
                                                        l[k + "_" + b].cellColor = y) : l[k + "_" + b] = {
                                                            textColor: g,
                                                            cellColor: y
                                                        } : d == "equal" && w.v == f ? k + "_" + b in l ? (l[k + "_" + b].textColor = g,
                                                            l[k + "_" + b].cellColor = y) : l[k + "_" + b] = {
                                                                textColor: g,
                                                                cellColor: y
                                                            } : d == "textContains" && w.v.toString().indexOf(f) != -1 && (k + "_" + b in l ? (l[k + "_" + b].textColor = g,
                                                                l[k + "_" + b].cellColor = y) : l[k + "_" + b] = {
                                                                    textColor: g,
                                                                    cellColor: y
                                                                }))
                                            }
                                    else if (d == "betweenness") {
                                        let k, b;
                                        f > m ? (k = f,
                                            b = m) : (k = m,
                                                b = f);
                                        for (let w = s[v].row[0]; w <= s[v].row[1]; w++)
                                            for (let x = s[v].column[0]; x <= s[v].column[1]; x++) {
                                                if (n[w] == null || n[w][x] == null)
                                                    continue;
                                                let C = n[w][x];
                                                typeOf(C) != "object" || isRealNull(C.v) || C.v >= b && C.v <= k && (w + "_" + x in l ? (l[w + "_" + x].textColor = g,
                                                    l[w + "_" + x].cellColor = y) : l[w + "_" + x] = {
                                                        textColor: g,
                                                        cellColor: y
                                                    })
                                            }
                                    } else if (d == "occurrenceDate") {
                                        let k, b;
                                        if (f.toString().indexOf("-") == -1)
                                            k = generateCellValue(f)[2],
                                                b = generateCellValue(f)[2];
                                        else {
                                            let w = f.toString().split("-");
                                            k = generateCellValue(w[1].trim())[2],
                                                b = generateCellValue(w[0].trim())[2]
                                        }
                                        for (let w = s[v].row[0]; w <= s[v].row[1]; w++)
                                            for (let x = s[v].column[0]; x <= s[v].column[1]; x++)
                                                if (!(n[w] == null || n[w][x] == null) && n[w][x].ct != null && n[w][x].ct.t == "d") {
                                                    let C = Oe(w, x, n);
                                                    C >= b && C <= k && (w + "_" + x in l ? (l[w + "_" + x].textColor = g,
                                                        l[w + "_" + x].cellColor = y) : l[w + "_" + x] = {
                                                            textColor: g,
                                                            cellColor: y
                                                        })
                                                }
                                    } else if (d == "duplicateValue") {
                                        let k = {};
                                        for (let b = s[v].row[0]; b <= s[v].row[1]; b++)
                                            for (let w = s[v].column[0]; w <= s[v].column[1]; w++) {
                                                let x = Oe(b, w, n);
                                                x in k || (k[x] = []),
                                                    k[x].push({
                                                        r: b,
                                                        c: w
                                                    })
                                            }
                                        if (f == "0") {
                                            for (let b in k)
                                                if (b != "null" && b != "undefined" && k[b].length > 1)
                                                    for (let w = 0; w < k[b].length; w++)
                                                        k[b][w].r + "_" + k[b][w].c in l ? (l[k[b][w].r + "_" + k[b][w].c].textColor = g,
                                                            l[k[b][w].r + "_" + k[b][w].c].cellColor = y) : l[k[b][w].r + "_" + k[b][w].c] = {
                                                                textColor: g,
                                                                cellColor: y
                                                            }
                                        }
                                        if (f == "1")
                                            for (let b in k)
                                                b != "null" && b != "undefined" && k[b].length == 1 && (k[b][0].r + "_" + k[b][0].c in l ? (l[k[b][0].r + "_" + k[b][0].c].textColor = g,
                                                    l[k[b][0].r + "_" + k[b][0].c].cellColor = y) : l[k[b][0].r + "_" + k[b][0].c] = {
                                                        textColor: g,
                                                        cellColor: y
                                                    })
                                    } else if (d == "top10" || d == "top10%" || d == "last10" || d == "last10%" || d == "AboveAverage" || d == "SubAverage") {
                                        let k = [];
                                        for (let b = s[v].row[0]; b <= s[v].row[1]; b++)
                                            for (let w = s[v].column[0]; w <= s[v].column[1]; w++)
                                                n[b] == null || n[b][w] == null || n[b][w].ct != null && n[b][w].ct.t == "n" && k.push(Oe(b, w, n));
                                        if (d == "top10" || d == "top10%" || d == "last10" || d == "last10%") {
                                            for (let w = 0; w < k.length; w++)
                                                for (let x = 0; x < k.length - 1 - w; x++)
                                                    if (k[x] < k[x + 1]) {
                                                        let C = k[x];
                                                        k[x] = k[x + 1],
                                                            k[x + 1] = C
                                                    }
                                            let b;
                                            d == "top10" ? b = k.slice(0, f) : d == "top10%" ? b = k.slice(0, Math.floor(f * k.length / 100)) : d == "last10" ? b = k.slice(k.length - f, k.length) : d == "last10%" && (b = k.slice(k.length - Math.floor(f * k.length / 100), k.length));
                                            for (let w = s[v].row[0]; w <= s[v].row[1]; w++)
                                                for (let x = s[v].column[0]; x <= s[v].column[1]; x++) {
                                                    if (n[w] == null || n[w][x] == null)
                                                        continue;
                                                    let C = Oe(w, x, n);
                                                    b.indexOf(C) != -1 && (w + "_" + x in l ? (l[w + "_" + x].textColor = g,
                                                        l[w + "_" + x].cellColor = y) : l[w + "_" + x] = {
                                                            textColor: g,
                                                            cellColor: y
                                                        })
                                                }
                                        } else if (d == "AboveAverage" || d == "SubAverage") {
                                            let b = 0;
                                            for (let x = 0; x < k.length; x++)
                                                b += k[x];
                                            let w = b / k.length;
                                            if (d == "AboveAverage")
                                                for (let x = s[v].row[0]; x <= s[v].row[1]; x++)
                                                    for (let C = s[v].column[0]; C <= s[v].column[1]; C++) {
                                                        if (n[x] == null || n[x][C] == null)
                                                            continue;
                                                        Oe(x, C, n) > w && (x + "_" + C in l ? (l[x + "_" + C].textColor = g,
                                                            l[x + "_" + C].cellColor = y) : l[x + "_" + C] = {
                                                                textColor: g,
                                                                cellColor: y
                                                            })
                                                    }
                                            else if (d == "SubAverage")
                                                for (let x = s[v].row[0]; x <= s[v].row[1]; x++)
                                                    for (let C = s[v].column[0]; C <= s[v].column[1]; C++) {
                                                        if (n[x] == null || n[x][C] == null)
                                                            continue;
                                                        Oe(x, C, n) < w && (x + "_" + C in l ? (l[x + "_" + C].textColor = g,
                                                            l[x + "_" + C].cellColor = y) : l[x + "_" + C] = {
                                                                textColor: g,
                                                                cellColor: y
                                                            })
                                                    }
                                        }
                                    } else if (d == "regExp") {
                                        let k = new RegExp(f);
                                        m == null && (m = 1);
                                        for (let b = s[v].row[0]; b <= s[v].row[1]; b++)
                                            for (let w = s[v].column[0]; w <= s[v].column[1]; w++) {
                                                if (n[b] == null || n[b][w] == null)
                                                    continue;
                                                let x = n[b][w];
                                                if (typeOf(x) != "object" || isRealNull(x.v))
                                                    continue;
                                                let C = k.test(x.v);
                                                (m == 1 && C || m == 0 && !C) && (b + "_" + w in l ? (l[b + "_" + w].textColor = g,
                                                    l[b + "_" + w].cellColor = y) : l[b + "_" + w] = {
                                                        textColor: g,
                                                        cellColor: y
                                                    })
                                            }
                                    } else if (d == "sort")
                                        for (let k = s[v].row[0]; k <= s[v].row[1]; k++)
                                            for (let b = s[v].column[0]; b <= s[v].column[1]; b++) {
                                                if (n[k] == null || n[k][b] == null)
                                                    continue;
                                                let w = n[k][b];
                                                if (k < 1)
                                                    continue;
                                                let x = n[k - 1][b];
                                                x != null && (typeOf(w) != "object" || isRealNull(w.v) || ($.inArray(f, [0, "asc", "0"]) > -1 && w.v > x.v || $.inArray(f, [1, "1", "desc"]) > -1 && w.v < x.v) && (k + "_" + b in l ? (l[k + "_" + b].textColor = g,
                                                    l[k + "_" + b].cellColor = y) : l[k + "_" + b] = {
                                                        textColor: g,
                                                        cellColor: y
                                                    }))
                                            }
                                    else if (d == "formula") {
                                        let k = s[v].row[0]
                                            , b = s[v].row[1]
                                            , w = s[v].column[0]
                                            , x = s[v].column[1]
                                            , C = f;
                                        f.toString().slice(0, 1) != "=" && (C = "=" + f);
                                        for (let S = k; S <= b; S++)
                                            for (let _ = w; _ <= x; _++) {
                                                let T = C
                                                    , A = S - k
                                                    , R = _ - w;
                                                A > 0 && (T = "=" + formula.functionCopy(T, "down", A)),
                                                    R > 0 && (T = "=" + formula.functionCopy(T, "right", R));
                                                let F = formula.execfunction(T)[1];
                                                typeof F != "boolean" && (F = !!Number(F)),
                                                    !!F && (S + "_" + _ in l ? (l[S + "_" + _].textColor = g,
                                                        l[S + "_" + _].cellColor = y) : l[S + "_" + _] = {
                                                            textColor: g,
                                                            cellColor: y
                                                        })
                                            }
                                    }
                            }
                        }
                    return store.conditionFormatCells = l,
                        l
                },
                updateItem: function (e, n, t) {
                    if (!$r(store.currentSheetIndex))
                        return;
                    let l = this, a = sheetPosition(store.currentSheetIndex), o = lsDeepCopyArray(store.luckysheetfile), s = l.getHistoryRules(o), u;
                    if (e == "delSheet")
                        u = [];
                    else {
                        let m = {
                            type: e,
                            cellrange: n,
                            format: t
                        };
                        u = store.luckysheetfile[a].luckysheet_conditionformat_save == null ? [] : store.luckysheetfile[a].luckysheet_conditionformat_save,
                            u.push(m)
                    }
                    store.luckysheetfile[a].luckysheet_conditionformat_save = u;
                    let d = lsDeepCopyArray(store.luckysheetfile)
                        , f = l.getCurrentRules(d);
                    l.ref(s, f),
                        server.allowUpdate && server.saveParam("all", store.currentSheetIndex, u, {
                            k: "luckysheet_conditionformat_save"
                        }),
                        window.markConditionalFormatDirty()
                },
                getHistoryRules: function (e) {
                    let n = [];
                    for (let t = 0; t < e.length; t++)
                        n.push({
                            sheetIndex: e[t].index,
                            luckysheet_conditionformat_save: e[t].luckysheet_conditionformat_save
                        });
                    return n
                },
                getCurrentRules: function (e) {
                    let n = [];
                    for (let t = 0; t < e.length; t++)
                        n.push({
                            sheetIndex: e[t].index,
                            luckysheet_conditionformat_save: e[t].luckysheet_conditionformat_save
                        });
                    return n
                },
                ref: function (e, n) {
                    if (store.clearjfundo) {
                        store.jfundo.length = 0;
                        let t = {};
                        t.type = "updateCF",
                            t.data = {
                                historyRules: e,
                                currentRules: n
                            },
                            store.jfredo.push(t)
                    }
                    setTimeout(function () {
                        redrawGrid()
                    }, 1)
                }
            },
            $e = bp;
            var _cfComputeCache = window.__cfComputeCache || (window.__cfComputeCache = {});
            var _cfComputeDirty = window.__cfComputeDirty || (window.__cfComputeDirty = {});
            var _cfComputeKey = {};
	    window._cfReinitCacheVars = function () {
                _cfComputeCache = window.__cfComputeCache || (window.__cfComputeCache = {});
                _cfComputeDirty = window.__cfComputeDirty || (window.__cfComputeDirty = {});
            }
            window.markConditionalFormatDirty = function (sheetIndex) {
                // With no sheet named (a cell edit or other data change), formulas on any
                // sheet may have recalculated, so every sheet's map is stale. Only the sheet
                // on screen is recomputed now; the others are recomputed when shown.
                if (sheetIndex == null) {
                    for (var i = 0; i < store.luckysheetfile.length; i++) {
                        _cfComputeDirty[i] = true;
                        _cfComputeCache[i] = null;
                    }
                    return;
                }
 		// Callers pass either a sheet's index or its position; a numeric sheet index
                // can look like a position, so mark both readings dirty.
                var num = sheetPosition(sheetIndex);
                if (num != null) {
                    _cfComputeDirty[num] = true;
                    _cfComputeCache[num] = null;
                }
                if (typeof sheetIndex === "number") {
                    _cfComputeDirty[sheetIndex] = true;
                    _cfComputeCache[sheetIndex] = null;
                }
            }
    }
    );

export { $e, mr };
