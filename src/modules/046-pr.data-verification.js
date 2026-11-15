import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { isRealNumber, Mt, isRealNull } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { ft, jt } from "./012-jt.js";
import { Et, sheetPosition, rangeToAddress } from "./013-Et.store-getters.js";
import { Kt, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { Oe, Yt } from "./030-Yt.js";
import { Pt, sl, zr } from "./036-zr.js";
import { setCellValue, fr } from "./039-fr.js";
import { Gt, redrawGrid } from "./063-Gt.refresh-undo.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Lt, Xt } from "./093-Xt.js";
import { be, nl } from "./098-nl.menu-button.js";
import { ht, xe } from "./099-ht.js";

    function tp(e) {
        var n = /^(^[1-9]\d{7}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])\d{3}$)|(^[1-9]\d{5}[1-9]\d{3}((0\d)|(1[0-2]))(([0|1|2]\d)|3[0-1])((\d{4})|\d{3}[Xx])$)$/;
        if (n.test(e)) {
            if (e.length == 18) {
                for (var t = new Array(7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2), l = new Array(1, 0, 10, 9, 8, 7, 6, 5, 4, 3, 2), a = 0, o = 0; o < 17; o++)
                    a += e.substring(o, o + 1) * t[o];
                var s = a % 11
                    , u = e.substring(17);
                return s == 2 ? u == "X" || u == "x" : u == l[s]
            }
        } else
            return !1
    }
    var ep, dataVerificationCtrl, pr = lazyInit(() => {
        ht();
        Ht();
        Mt();
        zr();
        Gt();
        el();
        fr();
        Yt();
        Kt();
        jt();
        Xt();
        Jt();
        nl();
        gl();
        Et();
        vt();
        Ze();
        ep = {
            defaultItem: {
                type: "dropdown",
                type2: null,
                value1: "",
                value2: "",
                checked: !1,
                remote: !1,
                prohibitInput: !1,
                hintShow: !1,
                hintText: ""
            },
            curItem: null,
            dataVerification: null,
            selectRange: [],
            selectStatus: !1,
            optionLabel: {
                number: "\u6570\u503C",
                number_integer: "\u6574\u6570",
                number_decimal: "\u5C0F\u6570",
                bw: "\u4ECB\u4E8E",
                nb: "\u4E0D\u4ECB\u4E8E",
                eq: "\u7B49\u4E8E",
                ne: "\u4E0D\u7B49\u4E8E",
                gt: "\u5927\u4E8E",
                lt: "\u5C0F\u4E8E",
                gte: "\u5927\u4E8E\u7B49\u4E8E",
                lte: "\u5C0F\u4E8E\u7B49\u4E8E",
                include: "\u5305\u62EC",
                exclude: "\u4E0D\u5305\u62EC",
                equal: "\u7B49\u4E8E",
                bf: "\u65E9\u4E8E",
                nbf: "\u4E0D\u65E9\u4E8E",
                af: "\u665A\u4E8E",
                naf: "\u4E0D\u665A\u4E8E",
                card: "\u8EAB\u4EFD\u8BC1\u53F7\u7801",
                phone: "\u624B\u673A\u53F7"
            },
            optionLabel_en: {
                number: "numeric",
                number_integer: "integer",
                number_decimal: "decimal",
                bw: "between",
                nb: "not between",
                eq: "equal to",
                ne: "not equal to",
                gt: "greater",
                lt: "less than",
                gte: "greater or equal to",
                lte: "less than or equal to",
                include: "include",
                exclude: "not include",
                equal: "equal to",
                bf: "earlier than",
                nbf: "not earlier than",
                af: "later than",
                naf: "not later than",
                card: "identification number",
                phone: "phone number"
            },
            createDialog: function () {
                let e = this
                    , n = getLocale()
                    , t = n.dataVerification
                    , l = n.toolbar
                    , a = n.button;
                $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-dataVerification-dialog").remove();
                let o = `<div class="box">
                            <div class="box-item" style="border-top:1px solid #E1E4E8;">
                                <div class="box-item-title">${t.cellRange}</div>
                                <div id="data-verification-range" class="range">
                                    <input class="formulaInputFocus" spellcheck="false">
                                    <i class="fa fa-table" aria-hidden="true" title="${t.selectCellRange}"></i>
                                </div>
                            </div>
                            <div class="box-item">
                                <div class="box-item-title">${t.verificationCondition}</div>
                                <select id="data-verification-type-select">
                                    <option value="dropdown">${t.dropdown}</option>
                                    <option value="checkbox">${t.checkbox}</option>
                                    <option value="number">${t.number}</option>
                                    <option value="number_integer">${t.number_integer}</option>
                                    <option value="number_decimal">${t.number_decimal}</option>
                                    <option value="text_content">${t.text_content}</option>
                                    <option value="text_length">${t.text_length}</option>
                                    <option value="date">${t.date}</option>
                                    <option value="validity">${t.validity}</option>
                                </select>
                                <div class="show-box">
                                    <div class="show-box-item show-box-item-dropdown">
                                        <div class="range">
                                            <input class="formulaInputFocus data-verification-value1" placeholder="${t.placeholder1}" spellcheck="false">
                                            <i class="fa fa-table" aria-hidden="true" title="${t.selectCellRange}"></i>
                                        </div>
                                        <div class="multi">
                                            <input type="checkbox" id="data-verification-multi" class="data-verification-multi">
                                            <label for="data-verification-multi">${t.allowMultiSelect}</label>
                                        </div>
                                    </div>
                                    <div class="show-box-item show-box-item-checkbox">
                                        <div class="check-box">
                                            <span>${t.selected} \u2014\u2014</span>
                                            <input type="text" class="data-verification-value1" placeholder="${t.placeholder2}">
                                        </div>
                                        <div class="check-box">
                                            <span>${t.notSelected} \u2014\u2014</span>
                                            <input type="text" class="data-verification-value2" placeholder="${t.placeholder2}">
                                        </div>
                                    </div>
                                    <div class="show-box-item show-box-item-number">
                                        <select id="data-verification-number-select">
                                            <option value="bw">${t.between}</option>
                                            <option value="nb">${t.notBetween}</option>
                                            <option value="eq">${t.equal}</option>
                                            <option value="ne">${t.notEqualTo}</option>
                                            <option value="gt">${t.moreThanThe}</option>
                                            <option value="lt">${t.lessThan}</option>
                                            <option value="gte">${t.greaterOrEqualTo}</option>
                                            <option value="lte">${t.lessThanOrEqualTo}</option>
                                        </select>
                                        <div class="input input1">
                                            <input type="number" class="data-verification-value1" placeholder="1">
                                            <span>-</span>
                                            <input type="number" class="data-verification-value2" placeholder="100">
                                        </div>
                                        <div class="input input2">
                                            <input type="number" class="data-verification-value1" placeholder="${t.placeholder3}">
                                        </div>
                                    </div>
                                    <div class="show-box-item show-box-item-text">
                                        <select id="data-verification-text-select">
                                            <option value="include">${t.include}</option>
                                            <option value="exclude">${t.exclude}</option>
                                            <option value="equal">${t.equal}</option>
                                        </select>
                                        <div class="input input2">
                                            <input type="text" class="data-verification-value1" placeholder="${t.placeholder4}"/>
                                        </div>
                                    </div>
                                    <div class="show-box-item show-box-item-textLength">
                                        <select id="data-verification-textLength-select">
                                            <option value="bw">${t.between}</option>
                                            <option value="nb">${t.notBetween}</option>
                                            <option value="eq">${t.equal}</option>
                                            <option value="ne">${t.notEqualTo}</option>
                                            <option value="gt">${t.moreThanThe}</option>
                                            <option value="lt">${t.lessThan}</option>
                                            <option value="gte">${t.greaterOrEqualTo}</option>
                                            <option value="lte">${t.lessThanOrEqualTo}</option>
                                        </select>
                                        <div class="input input1">
                                            <input type="number" class="data-verification-value1" placeholder="1">
                                            <span>-</span>
                                            <input type="number" class="data-verification-value2" placeholder="100">
                                        </div>
                                        <div class="input input2">
                                            <input type="number" class="data-verification-value1" placeholder="${t.placeholder3}">
                                        </div>
                                    </div>
                                    <div class="show-box-item show-box-item-date">
                                        <select id="data-verification-date-select">
                                            <option value="bw">${t.between}</option>
                                            <option value="nb">${t.notBetween}</option>
                                            <option value="eq">${t.equal}</option>
                                            <option value="ne">${t.notEqualTo}</option>
                                            <option value="bf">${t.earlierThan}</option>
                                            <option value="nbf">${t.noEarlierThan}</option>
                                            <option value="af">${t.laterThan}</option>
                                            <option value="naf">${t.noLaterThan}</option>
                                        </select>
                                        <div class="input input1">
                                            <input type="date" class="data-verification-value1" placeholder="2020/9/10">
                                            <span>-</span>
                                            <input type="date" class="data-verification-value2" placeholder="2020/9/10">
                                        </div>
                                        <div class="input input2">
                                            <input type="date" class="data-verification-value1" placeholder="2020/9/10">
                                        </div>
                                    </div>
                                    <div class="show-box-item show-box-item-validity">
                                        <select id="data-verification-validity-select">
                                            <option value="card">${t.identificationNumber}</option>
                                            <option value="phone">${t.phoneNumber}</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <div class="box-item">
                                <div class="check">
                                    <input type="checkbox" id="data-verification-remote" class="data-verification-remote">
                                    <label for="data-verification-remote">${t.remote}</label>
                                </div>
                                <div class="check">
                                    <input type="checkbox" id="data-verification-prohibitInput">
                                    <label for="data-verification-prohibitInput">${t.prohibitInput}</label>
                                </div>
                                <div class="check">
                                    <input type="checkbox" id="data-verification-hint-show">
                                    <label for="data-verification-hint-show">${t.hintShow}</label>
                                </div>
                                <div class="data-verification-hint-text">
                                    <input type="text" placeholder="${t.placeholder5}">
                                </div>
                            </div>
                        </div>`;
                $("body").append(xe(ft, {
                    id: "luckysheet-dataVerification-dialog",
                    addclass: "luckysheet-dataVerification-dialog",
                    title: l.dataVerification,
                    content: o,
                    botton: `<button id="luckysheet-dataVerification-dialog-confirm" class="btn btn-primary">${a.confirm}</button>
                        <button id="luckysheet-dataVerification-dialog-delete" class="btn btn-default">${t.deleteVerification}</button>
                        <button class="btn btn-default luckysheet-model-close-btn">${a.cancel}</button>`,
                    style: "z-index:100003"
                }));
                let s = $("#luckysheet-dataVerification-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 350).end()
                    , u = s.outerHeight()
                    , d = s.outerWidth()
                    , f = $(window).width()
                    , m = $(window).height()
                    , g = $(document).scrollLeft()
                    , y = $(document).scrollTop();
                $("#luckysheet-dataVerification-dialog").css({
                    left: (f + g - d) / 2,
                    top: (m + y - u) / 3
                }).show(),
                    e.dataAllocation()
            },
            init: function () {
                let e = this
                    , n = getLocale().dataVerification;
                $(document).off("click.dropdownBtn").on("click.dropdownBtn", "#luckysheet-dataVerification-dropdown-btn", function (t) {
                    e.dropdownListShow(),
                        t.stopPropagation()
                }),
                    $(document).off("click.dropdownListItem").on("click.dropdownListItem", "#luckysheet-dataVerification-dropdown-List .dropdown-List-item", function (t) {
                        var l = $(this);
                        let a = t.target.innerText;
                        l.hasClass("multi") ? (l.toggleClass("checked"),
                            a = $.map($("#luckysheet-dataVerification-dropdown-List").children().filter(".checked"), function (d) {
                                return d.innerText
                            }).join(",")) : $("#luckysheet-dataVerification-dropdown-List").hide();
                        let o = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                            , s = o.row_focus
                            , u = o.column_focus;
                        $("#luckysheet-rich-text-editor").text(a),
                            formula.updatecell(s, u),
                            t.stopPropagation()
                    }),
                    $(document).off("click.dvRange").on("click.dvRange", "#data-verification-range .fa-table", function (t) {
                        $("#luckysheet-dataVerification-dialog").hide();
                        let l = "0"
                            , a = $(this).siblings("input").val().trim();
                        e.rangeDialog(l, a),
                            e.selectRange = [];
                        let o = e.getRangeByTxt(a);
                        if (formula.rangetosheet = store.currentSheetIndex,
                            o[0].sheetIndex != store.currentSheetIndex && sheetManage.changeSheetExec(o[0].sheetIndex),
                            o.length > 0)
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
                    $(document).off("click.dvRange2").on("click.dvRange2", "#luckysheet-dataVerification-dialog .show-box-item-dropdown .range .fa-table", function (t) {
                        $("#luckysheet-dataVerification-dialog").hide();
                        let l = "1"
                            , a = $(this).siblings("input").val().trim();
                        e.rangeDialog(l, a),
                            e.selectRange = [];
                        let o = e.getRangeByTxt(a);
                        if (formula.rangetosheet = store.currentSheetIndex,
                            o[0].sheetIndex != store.currentSheetIndex && sheetManage.changeSheetExec(o[0].sheetIndex),
                            o.length > 0)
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
                    $(document).off("click.dvRangeConfirm").on("click.dvRangeConfirm", "#luckysheet-dataVerificationRange-dialog-confirm", function (t) {
                        let l = $(this).attr("data-source")
                            , a = $(this).parents("#luckysheet-dataVerificationRange-dialog").find("input").val();
                        if (e.getRangeByTxt(a).length > 1) {
                            tooltip.info('<i class="fa fa-exclamation-triangle"></i>', "\u4E0D\u80FD\u5BF9\u591A\u91CD\u9009\u62E9\u533A\u57DF\u6267\u884C\u6B64\u64CD\u4F5C\uFF0C\u8BF7\u9009\u62E9\u5355\u4E2A\u533A\u57DF\uFF0C\u7136\u540E\u518D\u8BD5");
                            return
                        }
                        l == "0" ? $("#luckysheet-dataVerification-dialog #data-verification-range input").val(a) : l == "1" && $("#luckysheet-dataVerification-dialog .show-box-item-dropdown .range input").val(a),
                            $("#luckysheet-dataVerificationRange-dialog").hide(),
                            $("#luckysheet-modal-dialog-mask").show(),
                            $("#luckysheet-dataVerification-dialog").show(),
                            formula.rangetosheet != null && formula.rangetosheet != store.currentSheetIndex && (sheetManage.changeSheetExec(formula.rangetosheet),
                                formula.rangetosheet = null),
                            Lt([])
                    }),
                    $(document).off("click.dvRangeClose").on("click.dvRangeClose", "#luckysheet-dataVerificationRange-dialog-close", function (t) {
                        $("#luckysheet-dataVerificationRange-dialog").hide(),
                            $("#luckysheet-modal-dialog-mask").show(),
                            $("#luckysheet-dataVerification-dialog").show(),
                            formula.rangetosheet != null && formula.rangetosheet != store.currentSheetIndex && (sheetManage.changeSheetExec(formula.rangetosheet),
                                formula.rangetosheet = null),
                            Lt([])
                    }),
                    $(document).on("click", "#luckysheet-dataVerificationRange-dialog .luckysheet-modal-dialog-title-close", function (t) {
                        $("#luckysheet-dataVerificationRange-dialog").hide(),
                            $("#luckysheet-modal-dialog-mask").show(),
                            $("#luckysheet-dataVerification-dialog").show(),
                            formula.rangetosheet != null && formula.rangetosheet != store.currentSheetIndex && (sheetManage.changeSheetExec(formula.rangetosheet),
                                formula.rangetosheet = null),
                            Lt([])
                    }),
                    $(document).off("change.typeSelect").on("change.typeSelect", "#data-verification-type-select", function (t) {
                        $("#luckysheet-dataVerification-dialog .show-box .show-box-item").hide();
                        let l = this.value
                            , a = e.curItem;
                        if (l == "dropdown") {
                            $("#luckysheet-dataVerification-dialog .show-box .show-box-item-dropdown").show();
                            let o = "";
                            l == a.type && (o = a.value1),
                                $("#luckysheet-dataVerification-dialog .show-box-item-dropdown .data-verification-value1").val(o),
                                $("#luckysheet-dataVerification-dialog #data-verification-multi").prop("checked", !!a.type2)
                        } else if (l == "checkbox") {
                            $("#luckysheet-dataVerification-dialog .show-box .show-box-item-checkbox").show();
                            let o = ""
                                , s = "";
                            l == a.type && (o = a.value1,
                                s = a.value2),
                                $("#luckysheet-dataVerification-dialog .show-box-item-checkbox .data-verification-value1").val(o),
                                $("#luckysheet-dataVerification-dialog .show-box-item-checkbox .data-verification-value2").val(s)
                        } else if (l == "number" || l == "number_integer" || l == "number_decimal") {
                            $("#luckysheet-dataVerification-dialog .show-box-item-number").show(),
                                $("#luckysheet-dataVerification-dialog .show-box-item-number .input").hide();
                            let o = "bw"
                                , s = ""
                                , u = "";
                            (a.type == "number" || a.type == "number_integer" || a.type == "number_decimal") && (o = a.type2,
                                s = a.value1,
                                u = a.value2),
                                $("#luckysheet-dataVerification-dialog #data-verification-number-select").val(o),
                                o == "bw" || o == "nb" ? $("#luckysheet-dataVerification-dialog .show-box-item-number .input1").show() : $("#luckysheet-dataVerification-dialog .show-box-item-number .input2").show(),
                                $("#luckysheet-dataVerification-dialog .show-box-item-number .data-verification-value1").val(s),
                                $("#luckysheet-dataVerification-dialog .show-box-item-number .data-verification-value2").val(u)
                        } else if (l == "text_content") {
                            $("#luckysheet-dataVerification-dialog .show-box-item-text").show();
                            let o = "include"
                                , s = "";
                            l == a.type && (o = a.type2,
                                s = a.value1),
                                $("#luckysheet-dataVerification-dialog #data-verification-text-select").val(o),
                                $("#luckysheet-dataVerification-dialog .show-box-item-text .data-verification-value1").val(s)
                        } else if (l == "text_length") {
                            $("#luckysheet-dataVerification-dialog .show-box-item-textLength").show(),
                                $("#luckysheet-dataVerification-dialog .show-box-item-textLength .input").hide();
                            let o = "bw"
                                , s = ""
                                , u = "";
                            l == a.type && (o = a.type2,
                                s = a.value1,
                                u = a.value2),
                                $("#luckysheet-dataVerification-dialog #data-verification-textLength-select").val(o),
                                o == "bw" || o == "nb" ? $("#luckysheet-dataVerification-dialog .show-box-item-textLength .input1").show() : $("#luckysheet-dataVerification-dialog .show-box-item-textLength .input2").show(),
                                $("#luckysheet-dataVerification-dialog .show-box-item-textLength .data-verification-value1").val(s),
                                $("#luckysheet-dataVerification-dialog .show-box-item-textLength .data-verification-value2").val(u)
                        } else if (l == "date") {
                            $("#luckysheet-dataVerification-dialog .show-box-item-date").show(),
                                $("#luckysheet-dataVerification-dialog .show-box-item-date .input").hide();
                            let o = "bw"
                                , s = ""
                                , u = "";
                            l == a.type && (o = a.type2,
                                s = a.value1,
                                u = a.value2),
                                $("#luckysheet-dataVerification-dialog #data-verification-date-select").val(o),
                                o == "bw" || o == "nb" ? $("#luckysheet-dataVerification-dialog .show-box-item-date .input1").show() : $("#luckysheet-dataVerification-dialog .show-box-item-date .input2").show(),
                                $("#luckysheet-dataVerification-dialog .show-box-item-date .data-verification-value1").val(s),
                                $("#luckysheet-dataVerification-dialog .show-box-item-date .data-verification-value2").val(u)
                        } else if (l == "validity") {
                            $("#luckysheet-dataVerification-dialog .show-box .show-box-item-validity").show();
                            let o = "card";
                            l == a.type && (o = a.type2),
                                $("#luckysheet-dataVerification-dialog #data-verification-validity-select").val(o)
                        }
                    }),
                    $(document).off("change.numberSelect").on("change.numberSelect", "#data-verification-number-select", function (t) {
                        $("#luckysheet-dataVerification-dialog .show-box-item-number .input").hide();
                        let l = this.value;
                        l == "bw" || l == "nb" ? $("#luckysheet-dataVerification-dialog .show-box-item-number .input1").show() : $("#luckysheet-dataVerification-dialog .show-box-item-number .input2").show()
                    }),
                    $(document).off("change.textLengthSelect").on("change.textLengthSelect", "#data-verification-textLength-select", function (t) {
                        $("#luckysheet-dataVerification-dialog .show-box-item-textLength .input").hide();
                        let l = this.value;
                        l == "bw" || l == "nb" ? $("#luckysheet-dataVerification-dialog .show-box-item-textLength .input1").show() : $("#luckysheet-dataVerification-dialog .show-box-item-textLength .input2").show()
                    }),
                    $(document).off("change.dateSelect").on("change.dateSelect", "#data-verification-date-select", function (t) {
                        $("#luckysheet-dataVerification-dialog .show-box-item-date .input").hide();
                        let l = this.value;
                        l == "bw" || l == "nb" ? $("#luckysheet-dataVerification-dialog .show-box-item-date .input1").show() : $("#luckysheet-dataVerification-dialog .show-box-item-date .input2").show()
                    }),
                    $(document).off("change.hintShow").on("change.hintShow", "#data-verification-hint-show", function (t) {
                        this.checked ? $("#luckysheet-dataVerification-dialog .data-verification-hint-text").show() : $("#luckysheet-dataVerification-dialog .data-verification-hint-text").hide()
                    }),
                    $(document).off("click.dvSaveConfirm").on("click.dvSaveConfirm", "#luckysheet-dataVerification-dialog-confirm", function (t) {
                        let l = $("#luckysheet-dataVerification-dialog #data-verification-range input").val().trim()
                            , a = e.getRangeByTxt(l);
                        if (a.length == 0) {
                            tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.selectCellRange2);
                            return
                        }
                        let o = a[a.length - 1].row[0]
                            , s = a[a.length - 1].row[1]
                            , u = a[a.length - 1].column[0]
                            , d = a[a.length - 1].column[1]
                            , f = editor.deepCopyFlowData(store.flowdata);
                        o < 0 && (o = 0),
                            s > f.length - 1 && (s = f.length - 1),
                            u < 0 && (u = 0),
                            d > f[0].length - 1 && (d = f[0].length - 1);
                        let m = $("#luckysheet-dataVerification-dialog #data-verification-type-select").val()
                            , g = null
                            , y = ""
                            , v = "";
                        if (m == "dropdown") {
                            if (y = $("#luckysheet-dataVerification-dialog .show-box-item-dropdown .data-verification-value1").val().trim(),
                                y.length == 0) {
                                tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.tooltipInfo1);
                                return
                            }
                            g = $("#luckysheet-dataVerification-dialog #data-verification-multi").is(":checked")
                        } else if (m == "checkbox") {
                            if (y = $("#luckysheet-dataVerification-dialog .show-box-item-checkbox .data-verification-value1").val().trim(),
                                v = $("#luckysheet-dataVerification-dialog .show-box-item-checkbox .data-verification-value2").val().trim(),
                                y.length == 0 || v.length == 0) {
                                tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.tooltipInfo2);
                                return
                            }
                        } else if (m == "number" || m == "number_integer" || m == "number_decimal") {
                            if (g = $("#luckysheet-dataVerification-dialog #data-verification-number-select").val(),
                                y = $("#luckysheet-dataVerification-dialog .show-box-item-number .input:visible .data-verification-value1").val().trim(),
                                !isRealNumber(y)) {
                                tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.tooltipInfo3);
                                return
                            }
                            if (g == "bw" || g == "nb") {
                                if (v = $("#luckysheet-dataVerification-dialog .show-box-item-number .input:visible .data-verification-value2").val().trim(),
                                    !isRealNumber(v)) {
                                    tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.tooltipInfo3);
                                    return
                                }
                                if (Number(v) < Number(y)) {
                                    tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.tooltipInfo4);
                                    return
                                }
                            }
                        } else if (m == "text_content") {
                            if (g = $("#luckysheet-dataVerification-dialog #data-verification-text-select").val(),
                                y = $("#luckysheet-dataVerification-dialog .show-box-item-text .data-verification-value1").val().trim(),
                                y.length == 0) {
                                tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.tooltipInfo5);
                                return
                            }
                        } else if (m == "text_length") {
                            if (g = $("#luckysheet-dataVerification-dialog #data-verification-textLength-select").val(),
                                y = $("#luckysheet-dataVerification-dialog .show-box-item-textLength .input:visible .data-verification-value1").val().trim(),
                                !isRealNumber(y)) {
                                tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.tooltipInfo3);
                                return
                            }
                            if (!Number.isInteger(Number(y)) || Number(y) < 0) {
                                tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.textlengthInteger);
                                return
                            }
                            if (g == "bw" || g == "nb") {
                                if (v = $("#luckysheet-dataVerification-dialog .show-box-item-textLength .input:visible .data-verification-value2").val().trim(),
                                    !isRealNumber(v)) {
                                    tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.tooltipInfo3);
                                    return
                                }
                                if (!Number.isInteger(Number(v)) || Number(v) < 0) {
                                    tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.textlengthInteger);
                                    return
                                }
                                if (Number(v) < Number(y)) {
                                    tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.tooltipInfo4);
                                    return
                                }
                            }
                        } else if (m == "date") {
                            if (g = $("#luckysheet-dataVerification-dialog #data-verification-date-select").val(),
                                y = $("#luckysheet-dataVerification-dialog .show-box-item-date .input:visible .data-verification-value1").val().trim(),
                                !Pt(y)) {
                                tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.tooltipInfo6);
                                return
                            }
                            if (g == "bw" || g == "nb") {
                                if (v = $("#luckysheet-dataVerification-dialog .show-box-item-date .input:visible .data-verification-value2").val().trim(),
                                    !Pt(v)) {
                                    tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.tooltipInfo6);
                                    return
                                }
                                if (sl(y, v) > 0) {
                                    tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.tooltipInfo7);
                                    return
                                }
                            }
                        } else
                            m == "validity" && (g = $("#luckysheet-dataVerification-dialog #data-verification-validity-select").val());
                        let k = $("#luckysheet-dataVerification-dialog #data-verification-remote").is(":checked")
                            , b = $("#luckysheet-dataVerification-dialog #data-verification-prohibitInput").is(":checked")
                            , w = $("#luckysheet-dataVerification-dialog #data-verification-hint-show").is(":checked")
                            , x = "";
                        w && (x = $("#luckysheet-dataVerification-dialog .data-verification-hint-text input").val().trim());
                        let C = {
                            type: m,
                            type2: g,
                            value1: y,
                            value2: v,
                            checked: !1,
                            remote: k,
                            prohibitInput: b,
                            hintShow: w,
                            hintText: x
                        }
                            , S = lsDeepCopyObject(e.dataVerification)
                            , _ = lsDeepCopyObject(e.dataVerification);
                        for (let T = o; T <= s; T++)
                            for (let A = u; A <= d; A++)
                                _[T + "_" + A] = C,
                                    m == "checkbox" && setCellValue(T, A, f, C.value2);
                        m == "checkbox" ? e.refOfCheckbox(S, _, store.currentSheetIndex, f, a[a.length - 1]) : e.ref(S, _, store.currentSheetIndex),
                            $("#luckysheet-modal-dialog-mask").hide(),
                            $("#luckysheet-dataVerification-dialog").hide()
                    }),
                    $(document).off("click.delete").on("click.delete", "#luckysheet-dataVerification-dialog-delete", function (t) {
                        let l = $("#luckysheet-dataVerification-dialog #data-verification-range input").val().trim()
                            , a = e.getRangeByTxt(l);
                        if (a.length == 0) {
                            tooltip.info('<i class="fa fa-exclamation-triangle"></i>', n.selectCellRange2);
                            return
                        }
                        let o = lsDeepCopyObject(e.dataVerification)
                            , s = lsDeepCopyObject(e.dataVerification)
                            , u = a[a.length - 1].row[0]
                            , d = a[a.length - 1].row[1]
                            , f = a[a.length - 1].column[0]
                            , m = a[a.length - 1].column[1];
                        for (let g = u; g <= d; g++)
                            for (let y = f; y <= m; y++)
                                delete s[g + "_" + y];
                        e.ref(o, s, store.currentSheetIndex),
                            $("#luckysheet-modal-dialog-mask").hide(),
                            $("#luckysheet-dataVerification-dialog").hide()
                    }),
                    $(document).on("click", "#luckysheet-info .luckysheet-modal-dialog-title-close, #luckysheet-info .luckysheet-model-close-btn", function (t) {
                        $(this).parents("#luckysheet-info").hide(),
                            $("#luckysheet-dataVerification-dialog").is(":visible") && $("#luckysheet-modal-dialog-mask").show(),
                            t.stopPropagation()
                    })
            },
            dataAllocation: function () {
                let e = this
                    , n = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                    , t = rangeToAddress(store.currentSheetIndex, n, store.currentSheetIndex);
                $("#luckysheet-dataVerification-dialog #data-verification-range input").val(t);
                let l = n.row_focus || n.row[0]
                    , a = n.column_focus || n.column[0]
                    , s = lsDeepCopyObject(e.dataVerification)[l + "_" + a];
                s == null && (s = lsDeepCopyObject(e.defaultItem)),
                    e.curItem = s,
                    $("#luckysheet-dataVerification-dialog #data-verification-type-select").val(s.type),
                    $("#luckysheet-dataVerification-dialog .show-box .show-box-item").hide(),
                    s.type == "dropdown" ? ($("#luckysheet-dataVerification-dialog .show-box .show-box-item-dropdown").show(),
                        $("#luckysheet-dataVerification-dialog .show-box-item-dropdown .data-verification-value1").val(s.value1),
                        $("#luckysheet-dataVerification-dialog #data-verification-multi").prop("checked", !!s.type2)) : s.type == "checkbox" ? ($("#luckysheet-dataVerification-dialog .show-box .show-box-item-checkbox").show(),
                            $("#luckysheet-dataVerification-dialog .show-box-item-checkbox .data-verification-value1").val(s.value1),
                            $("#luckysheet-dataVerification-dialog .show-box-item-checkbox .data-verification-value2").val(s.value2)) : s.type == "number" || s.type == "number_integer" || s.type == "number_decimal" ? ($("#luckysheet-dataVerification-dialog .show-box-item-number").show(),
                                $("#luckysheet-dataVerification-dialog #data-verification-number-select").val(s.type2),
                                $("#luckysheet-dataVerification-dialog .show-box-item-number .input").hide(),
                                s.type2 == "bw" || s.type2 == "nb" ? $("#luckysheet-dataVerification-dialog .show-box-item-number .input1").show() : $("#luckysheet-dataVerification-dialog .show-box-item-number .input2").show(),
                                $("#luckysheet-dataVerification-dialog .show-box-item-number .data-verification-value1").val(s.value1),
                                $("#luckysheet-dataVerification-dialog .show-box-item-number .data-verification-value2").val(s.value2)) : s.type == "text_content" ? ($("#luckysheet-dataVerification-dialog .show-box-item-text").show(),
                                    $("#luckysheet-dataVerification-dialog #data-verification-text-select").val(s.type2),
                                    $("#luckysheet-dataVerification-dialog .show-box-item-text .data-verification-value1").val(s.value1)) : s.type == "text_length" ? ($("#luckysheet-dataVerification-dialog .show-box-item-textLength").show(),
                                        $("#luckysheet-dataVerification-dialog #data-verification-textLength-select").val(s.type2),
                                        $("#luckysheet-dataVerification-dialog .show-box-item-textLength .input").hide(),
                                        s.type2 == "bw" || s.type2 == "nb" ? $("#luckysheet-dataVerification-dialog .show-box-item-textLength .input1").show() : $("#luckysheet-dataVerification-dialog .show-box-item-textLength .input2").show(),
                                        $("#luckysheet-dataVerification-dialog .show-box-item-textLength .data-verification-value1").val(s.value1),
                                        $("#luckysheet-dataVerification-dialog .show-box-item-textLength .data-verification-value2").val(s.value2)) : s.type == "date" ? ($("#luckysheet-dataVerification-dialog .show-box-item-date").show(),
                                            $("#luckysheet-dataVerification-dialog #data-verification-date-select").val(s.type2),
                                            $("#luckysheet-dataVerification-dialog .show-box-item-date .input").hide(),
                                            s.type2 == "bw" || s.type2 == "nb" ? $("#luckysheet-dataVerification-dialog .show-box-item-date .input1").show() : $("#luckysheet-dataVerification-dialog .show-box-item-date .input2").show(),
                                            $("#luckysheet-dataVerification-dialog .show-box-item-date .data-verification-value1").val(s.value1),
                                            $("#luckysheet-dataVerification-dialog .show-box-item-date .data-verification-value2").val(s.value2)) : s.type == "validity" && ($("#luckysheet-dataVerification-dialog .show-box .show-box-item-validity").show(),
                                                $("#luckysheet-dataVerification-dialog #data-verification-validity-select").val(s.type2)),
                    $("#luckysheet-dataVerification-dialog #data-verification-remote").prop("checked", s.remote),
                    $("#luckysheet-dataVerification-dialog #data-verification-prohibitInput").prop("checked", s.prohibitInput),
                    $("#luckysheet-dataVerification-dialog #data-verification-hint-show").prop("checked", s.hintShow),
                    s.hintShow ? $("#luckysheet-dataVerification-dialog .data-verification-hint-text").show() : $("#luckysheet-dataVerification-dialog .data-verification-hint-text").hide(),
                    $("#luckysheet-dataVerification-dialog .data-verification-hint-text input").val(s.hintText)
            },
            rangeDialog: function (e, n) {
                let t = this
                    , l = getLocale()
                    , a = l.dataVerification
                    , o = l.button;
                $("#luckysheet-modal-dialog-mask").hide(),
                    $("#luckysheet-dataVerificationRange-dialog").remove(),
                    $("body").append(xe(ft, {
                        id: "luckysheet-dataVerificationRange-dialog",
                        addclass: "luckysheet-dataVerificationRange-dialog",
                        title: a.selectCellRange,
                        content: `<input readonly="readonly" placeholder="${a.selectCellRange2}" value="${n}"/>`,
                        botton: `<button id="luckysheet-dataVerificationRange-dialog-confirm" class="btn btn-primary" data-source="${e}">${o.confirm}</button>
                        <button id="luckysheet-dataVerificationRange-dialog-close" class="btn btn-default">${o.close}</button>`,
                        style: "z-index:100003"
                    }));
                let s = $("#luckysheet-dataVerificationRange-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                    , u = s.outerHeight()
                    , d = s.outerWidth()
                    , f = $(window).width()
                    , m = $(window).height()
                    , g = $(document).scrollLeft()
                    , y = $(document).scrollTop();
                $("#luckysheet-dataVerificationRange-dialog").css({
                    left: (f + g - d) / 2,
                    top: (m + y - u) / 3
                }).show()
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
                if (e.indexOf(",") != -1) {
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
            cellFocus: function (e, n, t) {
                $("#luckysheet-dataVerification-dropdown-btn").hide(),
                    $("#luckysheet-dataVerification-showHintBox").hide();
                let l = this;
                if (l.dataVerification == null || l.dataVerification[e + "_" + n] == null) {
                    $("#luckysheet-dataVerification-dropdown-List").hide();
                    return
                }
                let a = store.visibledatarow[e]
                    , o = e == 0 ? 0 : store.visibledatarow[e - 1]
                    , s = store.visibledatacolumn[n]
                    , u = n == 0 ? 0 : store.visibledatacolumn[n - 1]
                    , d = be.mergeborer(store.flowdata, e, n);
                d && (a = d.row[1],
                    o = d.row[0],
                    s = d.column[1],
                    u = d.column[0]);
                let f = l.dataVerification[e + "_" + n];
                if (t && f.type == "checkbox") {
                    l.checkboxChange(e, n);
                    return
                }
                if (f.type == "dropdown" ? ($("#luckysheet-dataVerification-dropdown-btn").show().css({
                    "max-width": s - u,
                    "max-height": a - o,
                    left: s - 20,
                    top: o + (a - o - 20) / 2
                }),
                    $("#luckysheet-dataVerification-dropdown-List").is(":visible") && $("#luckysheet-dataVerification-dropdown-List").prop("data-index") != e + "_" + n && $("#luckysheet-dataVerification-dropdown-List").hide()) : $("#luckysheet-dataVerification-dropdown-List").hide(),
                    f.hintShow) {
                    let y;
                    store.lang == "en" ? y = '<span style="color:#f5a623;">Hint: </span>' : y = '<span style="color:#f5a623;">\u63D0\u793A\uFF1A</span>',
                        y += l.getHintText(f),
                        $("#luckysheet-dataVerification-showHintBox").html(y).show().css({
                            left: u,
                            top: a
                        });
                    return
                }
                let m = Oe(e, n, null);
                if (isRealNull(m))
                    return;
                if (!l.validateCellData(m, f)) {
                    let y;
                    store.lang == "en" ? y = '<span style="color:#f72626;">Failure: </span>' : y = '<span style="color:#f72626;">\u5931\u6548\uFF1A</span>',
                        y += l.getFailureText(f),
                        $("#luckysheet-dataVerification-showHintBox").html(y).show().css({
                            left: u,
                            top: a
                        })
                }
            },
            getHintText: function (e) {
                let n = this
                    , t = e.hintText || "";
                return t.length == 0 && (store.lang == "en" ? e.type == "dropdown" ? t += "please select an option in the drop-down list" : e.type == "checkbox" || (e.type == "number" || e.type == "number_integer" || e.type == "number_decimal" ? (t += "please enter a " + n.optionLabel_en[e.type] + " " + n.optionLabel_en[e.type2] + " " + e.value1,
                    (e.type2 == "bw" || e.type2 == "nb") && (t += " and " + e.value2)) : e.type == "text_content" ? t += "please enter text " + n.optionLabel_en[e.type2] + " " + e.value1 : e.type == "text_length" ? (t += "please enter text with length " + n.optionLabel_en[e.type2] + " " + e.value1,
                        (e.type2 == "bw" || e.type2 == "nb") && (t += " and " + e.value2)) : e.type == "date" ? (t += "please enter a date " + n.optionLabel_en[e.type2] + " " + e.value1,
                            (e.type2 == "bw" || e.type2 == "nb") && (t += " and " + e.value2)) : e.type == "validity" && (t += "please enter the correct " + n.optionLabel_en[e.type2])) : e.type == "dropdown" ? t += "\u8BF7\u9009\u62E9\u4E0B\u62C9\u5217\u8868\u4E2D\u7684\u9009\u9879" : e.type == "checkbox" || (e.type == "number" || e.type == "number_integer" || e.type == "number_decimal" ? (t += "\u8BF7\u8F93\u5165" + n.optionLabel[e.type2] + e.value1,
                                (e.type2 == "bw" || e.type2 == "nb") && (t += "\u548C" + e.value2 + "\u4E4B\u95F4"),
                                t += "\u7684" + n.optionLabel[e.type]) : e.type == "text_content" ? t += "\u8BF7\u8F93\u5165\u5185\u5BB9" + n.optionLabel[e.type2] + e.value1 + "\u7684\u6587\u672C" : e.type == "text_length" ? (t += "\u8BF7\u8F93\u5165\u957F\u5EA6" + n.optionLabel[e.type2] + e.value1,
                                    (e.type2 == "bw" || e.type2 == "nb") && (t += "\u548C" + e.value2 + "\u4E4B\u95F4"),
                                    t += "\u7684\u6587\u672C") : e.type == "date" ? (t += "\u8BF7\u8F93\u5165" + n.optionLabel[e.type2] + e.value1,
                                        (e.type2 == "bw" || e.type2 == "nb") && (t += "\u548C" + e.value2 + "\u4E4B\u95F4"),
                                        t += "\u7684\u65E5\u671F") : e.type == "validity" && (t += "\u8BF7\u8F93\u5165\u6B63\u786E\u7684" + n.optionLabel[e.type2]))),
                    t
            },
            getFailureText: function (e) {
                let n = this
                    , t = "";
                return store.lang == "en" ? e.type == "dropdown" ? t += "what you selected is not an option in the drop-down list" : e.type == "checkbox" || (e.type == "number" || e.type == "number_integer" || e.type == "number_decimal" ? (t += "what you entered is not a " + n.optionLabel_en[e.type] + " " + n.optionLabel_en[e.type2] + " " + e.value1,
                    (e.type2 == "bw" || e.type2 == "nb") && (t += " and " + e.value2)) : e.type == "text_content" ? t += "what you entered is not text that " + n.optionLabel_en[e.type2] + " " + e.value1 : e.type == "text_length" ? (t += "the text you entered is not length " + n.optionLabel_en[e.type2] + " " + e.value1,
                        (e.type2 == "bw" || e.type2 == "nb") && (t += " and " + e.value2)) : e.type == "date" ? (t += "the date you entered is not " + n.optionLabel_en[e.type2] + " " + e.value1,
                            (e.type2 == "bw" || e.type2 == "nb") && (t += " and " + e.value2)) : e.type == "validity" && (t += "what you entered is not a correct " + n.optionLabel_en[e.type2])) : e.type == "dropdown" ? t += "\u4F60\u9009\u62E9\u7684\u4E0D\u662F\u4E0B\u62C9\u5217\u8868\u4E2D\u7684\u9009\u9879" : e.type == "checkbox" || (e.type == "number" || e.type == "number_integer" || e.type == "number_decimal" ? (t += "\u4F60\u8F93\u5165\u7684\u4E0D\u662F" + n.optionLabel[e.type2] + e.value1,
                                (e.type2 == "bw" || e.type2 == "nb") && (t += "\u548C" + e.value2 + "\u4E4B\u95F4"),
                                t += "\u7684" + n.optionLabel[e.type]) : e.type == "text_content" ? t += "\u4F60\u8F93\u5165\u7684\u4E0D\u662F\u5185\u5BB9" + n.optionLabel[e.type2] + e.value1 + "\u7684\u6587\u672C" : e.type == "text_length" ? (t += "\u4F60\u8F93\u5165\u7684\u4E0D\u662F\u957F\u5EA6" + n.optionLabel[e.type2] + e.value1,
                                    (e.type2 == "bw" || e.type2 == "nb") && (t += "\u548C" + e.value2 + "\u4E4B\u95F4"),
                                    t += "\u7684\u6587\u672C") : e.type == "date" ? (t += "\u4F60\u8F93\u5165\u7684\u4E0D\u662F" + n.optionLabel[e.type2] + e.value1,
                                        (e.type2 == "bw" || e.type2 == "nb") && (t += "\u548C" + e.value2 + "\u4E4B\u95F4"),
                                        t += "\u7684\u65E5\u671F") : e.type == "validity" && (t += "\u4F60\u8F93\u5165\u7684\u4E0D\u662F\u4E00\u4E2A\u6B63\u786E\u7684" + n.optionLabel[e.type2])),
                    t
            },
            validateCellData: function (e, n) {
                let t = this
                    , l = n.type
                    , a = n.type2
                    , o = n.value1
                    , s = n.value2;
                if (l == "dropdown") {
                    let u = t.getDropdownList(o);
                    if (a && e)
                        return e.split(",").every(function (f) {
                            return u.indexOf(f) !== -1
                        });
                    let d = !1;
                    for (let f = 0; f < u.length; f++)
                        if (u[f] == e) {
                            d = !0;
                            break
                        }
                    return d
                } else if (l != "checkbox") {
                    if (l == "number" || l == "number_integer" || l == "number_decimal") {
                        if (!isRealNumber(e) || (e = Number(e),
                            l == "number_integer" && e % 1 != 0) || l == "number_decimal" && e % 1 == 0 || (o = Number(o),
                                s = Number(s),
                                a == "bw" && (e < o || e > s)) || a == "nb" && e >= o && e <= s || a == "eq" && e != o || a == "ne" && e == o || a == "gt" && e <= o || a == "lt" && e >= o || a == "gte" && e < o || a == "lte" && e > o)
                            return !1
                    } else if (l == "text_content") {
                        if (e = e.toString(),
                            o = o.toString(),
                            a == "include" && e.indexOf(o) == -1 || a == "exclude" && e.indexOf(o) > -1 || a == "equal" && e != o)
                            return !1
                    } else if (l == "text_length") {
                        if (e = e.toString().length,
                            o = Number(o),
                            s = Number(s),
                            a == "bw" && (e < o || e > s) || a == "nb" && e >= o && e <= s || a == "eq" && e != o || a == "ne" && e == o || a == "gt" && e <= o || a == "lt" && e >= o || a == "gte" && e < o || a == "lte" && e > o)
                            return !1
                    } else if (l == "date") {
                        if (!Pt(e) || a == "bw" && (sl(e, o) < 0 || sl(e, s) > 0) || a == "nb" && sl(e, o) >= 0 && sl(e, s) <= 0 || a == "eq" && sl(e, o) != 0 || a == "ne" && sl(e, o) == 0 || a == "bf" && sl(e, o) >= 0 || a == "nbf" && sl(e, o) < 0 || a == "af" && sl(e, o) <= 0 || a == "naf" && sl(e, o) > 0)
                            return !1
                    } else if (l == "validity" && (a == "card" && !tp(e) || a == "phone" && !/^1[3456789]\d{9}$/.test(e)))
                        return !1
                }
                return !0
            },
            dropdownListShow: function () {
                $("#luckysheet-dataVerification-showHintBox").hide();
                let e = this
                    , n = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                    , t = n.row_focus
                    , l = n.column_focus
                    , a = store.visibledatarow[t]
                    , o = t == 0 ? 0 : store.visibledatarow[t - 1]
                    , s = store.visibledatacolumn[l]
                    , u = l == 0 ? 0 : store.visibledatacolumn[l - 1]
                    , d = be.mergeborer(store.flowdata, t, l);
                d && (a = d.row[1],
                    o = d.row[0],
                    s = d.column[1],
                    u = d.column[0]);
                let f = e.dataVerification[t + "_" + l]
                    , m = e.getDropdownList(f.value1)
                    , g = "";
                if (f.type === "dropdown" && f.type2) {
                    let k = Oe(t, l, null)
                        , b = isRealNull(k) ? [] : k.split(",");
                    m.forEach(w => {
                        g += `<div class="dropdown-List-item  luckysheet-mousedown-cancel multi${b.indexOf(w) !== -1 ? " checked" : ""}">${w}</div>`
                    }
                    )
                } else
                    m.forEach(k => {
                        g += `<div class="dropdown-List-item luckysheet-mousedown-cancel">${k}</div>`
                    }
                    );
                $("#luckysheet-dataVerification-dropdown-List").html(g).prop("data-index", t + "_" + l).show().css({
                    width: s - u - 1,
                    left: u,
                    top: a
                });
                let y = $("#luckysheet-dataVerification-dropdown-List").outerHeight()
                    , v = $("#luckysheet-cell-main")[0].scrollHeight;
                a + y > v - 42 - 6 && $("#luckysheet-dataVerification-dropdown-List").css({
                    top: o - y
                })
            },
            getDropdownList: function (e) {
                let n = [];
                if (formula.iscelldata(e)) {
                    let t = formula.getcellrange(e)
                        , l = store.luckysheetfile[sheetPosition(t.sheetIndex)].data;
                    for (let a = t.row[0]; a <= t.row[1]; a++)
                        for (let o = t.column[0]; o <= t.column[1]; o++) {
                            if (l[a] == null)
                                continue;
                            let s = l[a][o];
                            if (s == null || s.v == null)
                                continue;
                            let u = s.m || s.v;
                            n.includes(u) || n.push(u)
                        }
                } else {
                    let t = e.split(",");
                    for (let l = 0; l < t.length; l++) {
                        let a = t[l];
                        a.length != 0 && (n.includes(a) || n.push(a))
                    }
                }
                return n
            },
            checkboxChange: function (e, n) {
                let t = this
                    , l = lsDeepCopyObject(t.dataVerification)
                    , a = lsDeepCopyObject(t.dataVerification)
                    , o = a[e + "_" + n];
                o.checked = !o.checked;
                let s = o.value2;
                o.checked && (s = o.value1);
                let u = editor.deepCopyFlowData(store.flowdata);
                setCellValue(e, n, u, s),
                    t.refOfCheckbox(l, a, store.currentSheetIndex, u, {
                        row: [e, e],
                        column: [n, n]
                    })
            },
            ref: function (e, n, t) {
                let l = this;
                if (store.clearjfundo) {
                    store.jfundo.length = 0;
                    let a = {};
                    a.type = "updateDataVerification",
                        a.sheetIndex = t,
                        a.historyDataVerification = e,
                        a.currentDataVerification = n,
                        store.jfredo.push(a)
                }
                l.dataVerification = n,
                    store.luckysheetfile[sheetPosition(t)].dataVerification = n,
                    server.allowUpdate && server.saveParam("all", t, n, {
                        k: "dataVerification"
                    }),
                    setTimeout(function () {
                        redrawGrid()
                    }, 1)
            },
            refOfCheckbox: function (e, n, t, l, a) {
                let o = this;
                if (store.clearjfundo) {
                    store.jfundo.length = 0;
                    let s = {};
                    s.type = "updateDataVerificationOfCheckbox",
                        s.sheetIndex = t,
                        s.historyDataVerification = e,
                        s.currentDataVerification = n,
                        s.data = store.flowdata,
                        s.curData = l,
                        s.range = a,
                        store.jfredo.push(s)
                }
                o.dataVerification = n,
                    store.luckysheetfile[sheetPosition(t)].dataVerification = n,
                    store.flowdata = l,
                    editor.webWorkerFlowDataCache(store.flowdata),
                    store.luckysheetfile[sheetPosition(t)].data = store.flowdata,
                    server.allowUpdate && (server.saveParam("all", t, n, {
                        k: "dataVerification"
                    }),
                        server.historyParam(store.flowdata, t, a)),
                    setTimeout(function () {
                        redrawGrid()
                    }, 1)
            }
        };
        dataVerificationCtrl = ep
    }
    );

export { dataVerificationCtrl, pr };
