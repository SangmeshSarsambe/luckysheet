import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { ft, jt } from "./012-jt.js";
import { Et } from "./013-Et.store-getters.js";
import { Sn } from "./014-Sn.store-setters.js";
import { dataVerificationCtrl, pr } from "./046-pr.data-verification.js";
import { $t, rr } from "./054-rr.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { Hr } from "./069-Hr.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { Lt, Xt } from "./093-Xt.js";
import { ca, df, ht, xe } from "./099-ht.js";

    function cf(e) {
        let n = getLocale()
            , t = n.protection
            , l = n.button
            , a = e.name
            , o = e.sqref
            , s = e.password
            , u = "";
        s != null && s.length > 0 && (u = '<i class="icon iconfont luckysheet-iconfont-bianji2" title="' + t.rangeItemHasPassword + '"></i>');
        let d = `
        <div class="luckysheet-protection-rangeItem" title="${t.rangeItemDblclick}">
            <div class="luckysheet-protection-rangeItem-del" title="${l.delete}">
                <i class="icon iconfont luckysheet-iconfont-shanchu"></i>
            </div>
            <div class="luckysheet-protection-rangeItem-name" title="${a}">
                ${a}${u}
            </div>
            <div class="luckysheet-protection-rangeItem-range" title="${o}">
                ${o}
            </div>
            <div class="luckysheet-protection-rangeItem-update" title="${l.update}">
                <i class="icon iconfont luckysheet-iconfont-bianji"></i>
            </div>
        </div>
    `;
        $("#luckysheet-protection-rangeItem-container").append(d)
    }
    function rc(e) {
        let n = getLocale()
            , t = n.protection
            , l = n.button;
        $("#luckysheet-slider-protection-ok").unbind("click").click(function () {
            let a = $("#protection-password").val()
                , o = $("#protection-swichProtectionState").is(":checked")
                , s = $("#protection-hint").val()
                , u = of
                , d = {};
            u != null && u.config != null && u.config.authority != null && (d = u.config.authority);
            let f = {}
                , m = "None";
            a != "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" ? (f.password = a,
                f.algorithmName = "None",
                f.saltValue = null) : d != null ? (f.algorithmName = d.algorithmName,
                    f.saltValue = d.saltValue,
                    f.password = d.password) : (f.algorithmName = "None",
                        f.saltValue = null,
                        f.password = ""),
                f.hintText = s,
                f.sheet = o == !0 ? 1 : 0;
            for (let y = 0; y < Oa.length; y++) {
                let v = Oa[y]
                    , k = "luckysheet-protection-check-" + v
                    , b = $("#" + k).is(":checked");
                f[v] = b == !0 ? 1 : 0
            }
            let g = JSON.parse(JSON.stringify(Gr));
            f.allowRangeList = g,
                Gr = [],
                tc = !0,
                u.config == null && (u.config = {}),
                u.config.authority = f,
                lc = {},
                hf()
        }),
            $("#luckysheet-slider-protection-cancel, #luckysheet-modal-dialog-protection-close").click(function () {
                hf()
            }),
            $("#luckysheet-slider-protection-addRange").click(function () {
                uf(),
                    ec = !0,
                    $("#luckysheet-protection-rangeItem-confirm").html(l.insert),
                    ca("luckysheet-protection-rangeItem-dialog"),
                    $("#protection-allowRangeAdd-title").val("Default" + Gr.length),
                    $("#protection-allowRangeAdd-range input").val(""),
                    $("#protection-allowRangeAdd-password").val(""),
                    $("#protection-allowRangeAdd-hint").val("")
            }),
            $(document).off("click.luckysheetProtection.rangeItemUpdate").on("click.luckysheetProtection.rangeItemUpdate", "#luckysheet-protection-rangeItem-container .luckysheet-protection-rangeItem-update", function (a) {
                uf(),
                    ec = !1,
                    $("#luckysheet-protection-rangeItem-confirm").html(l.update),
                    ca("luckysheet-protection-rangeItem-dialog");
                let o = $(a.target).closest(".luckysheet-protection-rangeItem")
                    , u = $("#luckysheet-protection-rangeItem-container").find("> div.luckysheet-protection-rangeItem").index(o)
                    , d = Gr[u];
                af = u,
                    $("#protection-allowRangeAdd-title").val(d.name),
                    $("#protection-allowRangeAdd-range input").val(d.sqref),
                    d.algorithmName == "None" ? $("#protection-allowRangeAdd-password").val(d.password) : $("#protection-allowRangeAdd-password").val("\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022"),
                    $("#protection-allowRangeAdd-hint").val(d.hintText)
            }),
            $(document).off("click.luckysheetProtection.rangeItemDelete").on("click.luckysheetProtection.rangeItemDelete", "#luckysheet-protection-rangeItem-container .luckysheet-protection-rangeItem-del", function (a) {
                let o = $(a.target).closest(".luckysheet-protection-rangeItem")
                    , u = $("#luckysheet-protection-rangeItem-container").find("> div.luckysheet-protection-rangeItem").index(o)
                    , d = Gr[u];
                Gr.splice(u, 1),
                    o.remove()
            }),
            $(document).off("click.luckysheetProtection.rangeItemConfirm").on("click.luckysheetProtection.rangeItemConfirm", "#luckysheet-protection-rangeItem-confirm", function () {
                let a = $("#protection-allowRangeAdd-title").val()
                    , o = $("#protection-allowRangeAdd-range input").val()
                    , s = $("#protection-allowRangeAdd-password").val()
                    , u = $("#protection-allowRangeAdd-hint").val();
                if (a.length == 0) {
                    alert(t.rangeItemErrorTitleNull);
                    return
                }
                let d = dataVerificationCtrl.getRangeByTxt(o);
                if (o.length == 0) {
                    alert(t.rangeItemErrorRangeNull);
                    return
                }
                if (d.length == 0) {
                    alert(t.rangeItemErrorRange);
                    return
                }
                if (o = df(o),
                    ec) {
                    let f = {
                        name: a,
                        password: s,
                        hintText: u,
                        algorithmName: "None",
                        saltValue: null,
                        checkRangePasswordUrl: null,
                        sqref: o
                    };
                    cf(f),
                        Gr.push(f)
                } else {
                    let f = af
                        , m = Gr[f];
                    m.name = a,
                        m.sqref = o,
                        m.hintText = u,
                        s != "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" && (m.password = s,
                            m.algorithmName = "None");
                    let y = $("#luckysheet-protection-rangeItem-container").find("> div.luckysheet-protection-rangeItem").eq(f)
                        , v = y.find(".luckysheet-protection-rangeItem-name")
                        , k = "";
                    s != null && s.length > 0 && (k = '<i class="icon iconfont luckysheet-iconfont-bianji2" title="' + t.rangeItemHasPassword + '"></i>'),
                        v.html(a + k).attr("title", a),
                        y.find(".luckysheet-protection-rangeItem-range").html(o).attr("title", o)
                }
                $("#luckysheet-protection-rangeItem-dialog").hide(),
                    $("#luckysheet-modal-dialog-mask").hide()
            }),
            $(document).off("click.luckysheetProtection.validationConfirm").on("click.luckysheetProtection.validationConfirm", "#luckysheet-protection-sheet-validation-confirm", function (a) {
                let o = $("#luckysheet-protection-sheet-validation")
                    , s = xo;
                if (s == null) {
                    nc(xo),
                        o.hide(),
                        $("#luckysheet-modal-dialog-mask").hide(),
                        $("#luckysheet-modal-dialog-slider-protection").show(),
                        $t();
                    return
                }
                let d = o.find("input").val();
                if (d == null || d.length == 0) {
                    alert(t.checkPasswordNullalert);
                    return
                }
                if (s.algorithmName != null && s.algorithmName != "None")
                    if (s.saltValue != null && s.saltValue.length > 0) {
                        var f = CryptoApi.getHasher(s.algorithmName);
                        d = CryptoApi.hmac(s.saltValue, d, f)
                    } else
                        d = CryptoApi.hash(s.algorithmName, d);
                d == s.password ? (nc(xo),
                    o.hide(),
                    $("#luckysheet-modal-dialog-mask").hide(),
                    $("#luckysheet-modal-dialog-slider-protection").show(),
                    $t(),
                    tc = !1) : alert(t.checkPasswordWrongalert)
            }),
            $("#luckysheet-protection-check-selectLockedCells").change(function () {
                let a = $("#luckysheet-protection-check-selectLockedCells")
                    , o = $("#luckysheet-protection-check-selectunLockedCells")
                    , s = a.is(":checked")
                    , u = o.is(":checked");
                s && o.prop("checked", !0)
            }),
            $("#luckysheet-protection-check-selectunLockedCells").change(function () {
                let a = $("#luckysheet-protection-check-selectLockedCells")
                    , o = $("#luckysheet-protection-check-selectunLockedCells")
                    , s = a.is(":checked");
                o.is(":checked") || a.prop("checked", !1)
            }),
            $(document).off("click.luckysheetProtection.dvRange").on("click.luckysheetProtection.dvRange", "#protection-allowRangeAdd-range .fa-table", function (a) {
                $("#luckysheet-protection-rangeItem-dialog").hide();
                let o = "0"
                    , s = $(this).siblings("input").val().trim();
                dataVerificationCtrl.rangeDialog(o, s),
                    dataVerificationCtrl.selectRange = [];
                let u = dataVerificationCtrl.getRangeByTxt(s);
                if (u.length > 0)
                    for (let d = 0; d < u.length; d++) {
                        let f = u[d].row[0]
                            , m = u[d].row[1]
                            , g = u[d].column[0]
                            , y = u[d].column[1]
                            , v = store.visibledatarow[m]
                            , k = f - 1 == -1 ? 0 : store.visibledatarow[f - 1]
                            , b = store.visibledatacolumn[y]
                            , w = g - 1 == -1 ? 0 : store.visibledatacolumn[g - 1];
                        dataVerificationCtrl.selectRange.push({
                            left: w,
                            width: b - w - 1,
                            top: k,
                            height: v - k - 1,
                            left_move: w,
                            width_move: b - w - 1,
                            top_move: k,
                            height_move: v - k - 1,
                            row: [f, m],
                            column: [g, y],
                            row_focus: f,
                            column_focus: g
                        })
                    }
                Lt(dataVerificationCtrl.selectRange)
            }),
            $(document).off("click.luckysheetProtection.dvRange2").on("click.luckysheetProtection.dvRange2", "#luckysheet-protection-rangeItem-dialog .show-box-item-dropdown .range .fa-table", function (a) {
                $("#luckysheet-protection-rangeItem-dialog").hide();
                let o = "1"
                    , s = $(this).siblings("input").val().trim();
                dataVerificationCtrl.rangeDialog(o, s),
                    dataVerificationCtrl.selectRange = [];
                let u = dataVerificationCtrl.getRangeByTxt(s);
                if (u.length > 0)
                    for (let d = 0; d < u.length; d++) {
                        let f = u[d].row[0]
                            , m = u[d].row[1]
                            , g = u[d].column[0]
                            , y = u[d].column[1]
                            , v = store.visibledatarow[m]
                            , k = f - 1 == -1 ? 0 : store.visibledatarow[f - 1]
                            , b = store.visibledatacolumn[y]
                            , w = g - 1 == -1 ? 0 : store.visibledatacolumn[g - 1];
                        dataVerificationCtrl.selectRange.push({
                            left: w,
                            width: b - w - 1,
                            top: k,
                            height: v - k - 1,
                            left_move: w,
                            width_move: b - w - 1,
                            top_move: k,
                            height_move: v - k - 1,
                            row: [f, m],
                            column: [g, y],
                            row_focus: f,
                            column_focus: g
                        })
                    }
                Lt(dataVerificationCtrl.selectRange)
            }),
            $(document).off("click.luckysheetProtection.dvRangeConfirm").on("click.luckysheetProtection.dvRangeConfirm", "#luckysheet-dataVerificationRange-dialog-confirm", function (a) {
                let o = $(this).parents("#luckysheet-dataVerificationRange-dialog").find("input").val()
                    , s = $("#protection-allowRangeAdd-range input")
                    , u = s.val();
                u.substr(u.length - 1, 1) == "," ? s.val(u + o) : s.val(o),
                    $("#luckysheet-dataVerificationRange-dialog").hide(),
                    $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-protection-rangeItem-dialog").show(),
                    Lt([])
            }),
            $(document).off("click.luckysheetProtection.dvRangeClose").on("click.dvRangeClose", "#luckysheet-dataVerificationRange-dialog-close", function (a) {
                $("#luckysheet-dataVerificationRange-dialog").hide(),
                    $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-protection-rangeItem-dialog").show(),
                    Lt([])
            }),
            $(document).on("click.luckysheetProtection.luckysheetProtection", "#luckysheet-dataVerificationRange-dialog .luckysheet-modal-dialog-title-close", function (a) {
                $("#luckysheet-dataVerificationRange-dialog").hide(),
                    $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-protection-rangeItem-dialog").show(),
                    Lt([])
            })
    }
    function uf(e) {
        if (nf)
            return;
        nf = !0;
        let n = getLocale()
            , t = n.protection
            , l = n.button;
        $("body").append(xe(ft, {
            id: "luckysheet-protection-rangeItem-dialog",
            addclass: "luckysheet-protection-rangeItem-dialog",
            title: t.allowRangeTitle,
            content: `
            <div class="luckysheet-protection-rangeItem-content">
                <div class="luckysheet-slider-protection-row">
                    <div class="luckysheet-slider-protection-column luckysheet-protection-column-3x">
                        ${t.allowRangeAddTitle}
                    </div>
                    <div class="luckysheet-slider-protection-column luckysheet-protection-column-7x" style="left:30%">
                        <input class="luckysheet-protection-rangeItemiInput" id="protection-allowRangeAdd-title"  placeHolder="${t.allowRangeAddtitleDefault}">
                    </div>
                </div>
                <div class="luckysheet-slider-protection-row">
                    <div class="luckysheet-slider-protection-column luckysheet-protection-column-3x">
                        ${t.allowRangeAddSqrf}
                    </div>
                    <div class="luckysheet-slider-protection-column luckysheet-protection-column-7x" style="left:30%">
                        <div id="protection-allowRangeAdd-range" class="range">
                            <input class="formulaInputFocus" spellcheck="false" placeHolder="${t.selectCellRangeHolder}">
                            <i class="fa fa-table" aria-hidden="true" title="${t.selectCellRange}"></i>
                        </div>
                    </div>
                </div>
                <div class="luckysheet-slider-protection-row">
                    <div class="luckysheet-slider-protection-column luckysheet-protection-column-3x">
                        ${t.allowRangeAddTitlePassword}
                    </div>
                    <div class="luckysheet-slider-protection-column luckysheet-protection-column-7x" style="left:30%">
                        <input class="luckysheet-protection-rangeItemiInput" id="protection-allowRangeAdd-password"  placeHolder="${t.enterPassword}">
                    </div>
                </div>
                <div class="luckysheet-slider-protection-row">
                    <div class="luckysheet-slider-protection-column luckysheet-protection-column-3x">
                        ${t.allowRangeAddTitleHint}
                    </div>
                    <div class="luckysheet-slider-protection-column luckysheet-protection-column-7x" style="left:30%">
                        <textarea class="luckysheet-protection-rangeItemTextarea" id="protection-allowRangeAdd-hint"  placeHolder="${t.allowRangeAddTitleHintTitle}"></textarea>
                    </div>
                </div>
            </div>
        `,
            botton: `<button id="luckysheet-protection-rangeItem-confirm" class="btn btn-primary">${l.insert}</button>
                    <button class="btn btn-default luckysheet-model-close-btn">${l.cancel}</button>`,
            style: "z-index:100003"
        }))
    }
    function op(e) {
        let n = getLocale()
            , t = n.protection
            , l = n.button
            , a = "";
        for (let s = 0; s < Oa.length; s++) {
            let u = Oa[s];
            a += `
            <div class="luckysheet-slider-protection-row" style="height:18px;">
                <div class="luckysheet-slider-protection-column luckysheet-protection-column-10x">
                <label for="luckysheet-protection-check-${u}"><input id="luckysheet-protection-check-${u}" name="luckysheet-protection-check-${u}" type="checkbox">${t[u]}</label>
                </div>
            </div>
        `
        }
        let o = `
    <div id="luckysheet-modal-dialog-slider-protection" class="luckysheet-modal-dialog-slider luckysheet-modal-dialog-slider-pivot" style="display:none;">
        <div class="luckysheet-modal-dialog-slider-title"> <span>${t.protectiontTitle}</span> <span id="luckysheet-modal-dialog-protection-close" title="${l.close}"><i class="fa fa-times" aria-hidden="true"></i></span> </div>
        <div class="luckysheet-modal-dialog-slider-content">
            <div class="luckysheet-slider-protection-config" style="top:10px;height:115px">
                <div class="luckysheet-slider-protection-row">
                    <div class="luckysheet-slider-protection-column luckysheet-protection-column-10x">
                    <label for="protection-swichProtectionState"><input id="protection-swichProtectionState" name="protection-swichProtectionState" type="checkbox">${t.swichProtectionTip}</label>
                    </div>
                </div>
                <div class="luckysheet-slider-protection-row" style="height:23px;">
                    <div class="luckysheet-slider-protection-column" style="width:98%;">
                        <input class="luckysheet-protection-input" id="protection-password"  placeHolder="${t.enterPassword}">
                    </div>
                </div>
                <div class="luckysheet-slider-protection-row" style="height:47px;margin-top:4px;">
                    <div class="luckysheet-slider-protection-column" style="width:98%;">
                        <textarea class="luckysheet-protection-textarea" id="protection-hint"  placeHolder="${t.enterHint}"></textarea>
                    </div>
                </div>
            </div>
            <div class="luckysheet-slider-protection-config" style="top:130px;height:290px;border-top:1px solid #c5c5c5">
                <div class="luckysheet-slider-protection-row" style="height:20px;">
                    ${t.authorityTitle}
                </div>
                ${a}
            </div>
            <div class="luckysheet-slider-protection-config" style="top:440px;bottom:45px;border-top:1px solid #c5c5c5">
                <div class="luckysheet-slider-protection-row" style="height:25px;">
                    <div class="luckysheet-slider-protection-column luckysheet-protection-column-7x" style="left:0px;line-height: 25px;">
                        ${t.allowRangeTitle}
                    </div>
                    <div class="luckysheet-slider-protection-column luckysheet-protection-column-3x" style="left:70%;">
                        <div class="luckysheet-slider-protection-ok luckysheet-slider-protection-addRange" id="luckysheet-slider-protection-addRange">
                            ${t.allowRangeAdd}
                        </div>
                    </div>
                </div>

                <div id="luckysheet-protection-rangeItem-container" class="luckysheet-slider-protection-row" style="top:25px;bottom:0px;position:absolute">
                   
                </div>
            </div>
            <div class="luckysheet-slider-protection-config" style="bottom:0px;height:45px">
                <div class="luckysheet-slider-protection-column luckysheet-protection-column-5x" style="left:0px;">
                    <div class="luckysheet-slider-protection-ok" id="luckysheet-slider-protection-ok">
                        ${l.confirm}
                    </div>
                </div>
                <div class="luckysheet-slider-protection-column luckysheet-protection-column-5x" style="left:50%;">
                    <div class="luckysheet-slider-protection-cancel" id="luckysheet-slider-protection-cancel">
                        ${l.cancel}
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;
        $("body").append(o),
            $("body").append(xe(ft, {
                id: "luckysheet-protection-sheet-validation",
                addclass: "luckysheet-protection-sheet-validation",
                title: t.validationTitle,
                content: `
            <div class="luckysheet-slider-protection-row">
                <div class="luckysheet-slider-protection-column luckysheet-protection-column-10x">
                    ${t.validationTips}
                </div>
            </div>
            <div class="luckysheet-slider-protection-row" style="margin-top:20px">
                <div class="luckysheet-slider-protection-column luckysheet-protection-column-10x">
                    <input type="password" class="luckysheet-protection-rangeItemiInput" placeHolder="${t.validationInputHint}">
                </div>
            </div>
        `,
                botton: `<button id="luckysheet-protection-sheet-validation-confirm" class="btn btn-primary">${l.confirm}</button>
                    <button class="btn btn-default luckysheet-model-close-btn">${l.cancel}</button>`,
                style: "z-index:100003"
            }))
    }
    function nc(e) {
        e == null && (e = {});
        for (let a = 0; a < Oa.length; a++) {
            let o = Oa[a]
                , s = "luckysheet-protection-check-" + o
                , u = e[o];
            u == null && (u = 0),
                u == null && o in {
                    selectLockedCells: 1,
                    selectunLockedCells: 1
                } && (u = 1),
                $("#" + s).prop("checked", u == 1)
        }
        e.password != null && e.password.length > 0 ? e.algorithmName == "None" || e.algorithmName == null ? $("#protection-password").val(e.password) : $("#protection-password").val("\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022") : $("#protection-password").val("");
        let n = e.sheet;
        e.sheet == null && (n = 0),
            $("#protection-swichProtectionState").prop("checked", n == 1);
        let t = e.hintText;
        t == null && (t = ""),
            $("#protection-hint").val(t),
            Gr = [],
            $("#luckysheet-protection-rangeItem-container").empty();
        let l = e.allowRangeList;
        if (l != null && l.length > 0)
            for (let a = 0; a < l.length; a++) {
                let o = l[a];
                cf(o),
                    Gr.push(o)
            }
    }
    function _o(e) {
        if (rf || (op(e),
            rc(e),
            rf = !0),
            of = e,
            e != null && e.config != null && e.config.authority != null) {
            let n = e.config.authority;
            if (tc && n.sheet == 1 && n.password != null && n.password.length > 0) {
                xo = n,
                    $("#luckysheet-protection-sheet-validation input").val(""),
                    ca("luckysheet-protection-sheet-validation");
                return
            } else
                nc(n)
        } else
            $("#protection-swichProtectionState").prop("checked", !0),
                $("#luckysheet-protection-check-selectLockedCells").prop("checked", !0),
                $("#luckysheet-protection-check-selectunLockedCells").prop("checked", !0),
                $("#luckysheet-protection-check-formatCells").prop("checked", !0),
                $("#luckysheet-protection-check-formatColumns").prop("checked", !0),
                $("#luckysheet-protection-check-formatRows").prop("checked", !0),
                $("#luckysheet-protection-check-insertColumns").prop("checked", !0),
                $("#luckysheet-protection-check-insertRows").prop("checked", !0),
                $("#luckysheet-protection-check-deleteColumns").prop("checked", !0),
                $("#luckysheet-protection-check-insertHyperlinks").prop("checked", !0),
                $("#luckysheet-protection-check-deleteRows").prop("checked", !0),
                $("#luckysheet-protection-check-sort").prop("checked", !0),
                $("#luckysheet-protection-check-filter").prop("checked", !0),
                $("#luckysheet-protection-check-usePivotTablereports").prop("checked", !0),
                $("#luckysheet-protection-check-editObjects").prop("checked", !0),
                $("#luckysheet-protection-check-editScenarios").prop("checked", !0),
                sp();
        $("#luckysheet-modal-dialog-slider-protection").show(),
            $t()
    }
    function sp() {
        Gr = [],
            $("#luckysheet-protection-rangeItem-container").empty()
    }
    function hf() {
        $("#luckysheet-protection-rangeItem-dialog").hide(),
            $("#luckysheet-modal-dialog-slider-protection").hide(),
            $t()
    }
    function ac(e, n, t, l, a = !0, o = !0) {
        let s = !1
            , u = t.allowRangeList;
        if (u != null && u.length > 0) {
            let d = !1;
            for (let f = 0; f < u.length; f++) {
                let m = u[f]
                    , g = m.sqref
                    , y = dataVerificationCtrl.getRangeByTxt(g);
                if (y.length > 0)
                    for (let v = 0; v < y.length; v++) {
                        let k = y[v].row[0]
                            , b = y[v].row[1]
                            , w = y[v].column[0]
                            , x = y[v].column[1];
                        if (e >= k && e <= b && n >= w && n <= x) {
                            d = !0;
                            break
                        }
                    }
                if (d) {
                    let v = m.password;
                    if (v != null && v.length > 0 && !(g in lc))
                        return a && (cp(m),
                            $("#luckysheet-selection-copy .luckysheet-selection-copy").hide()),
                            !1;
                    s = !0;
                    break
                }
            }
        }
        if (!s && !o && (s = !0),
            !s && a) {
            let d;
            t.hintText != null && t.hintText.length > 0 ? d = t.hintText : d = l.defaultSheetHintText,
                tooltip.info("", d),
                $("#luckysheet-selection-copy .luckysheet-selection-copy").hide()
        }
        return s
    }
    function cp(e) {
        let n = getLocale()
            , t = n.protection
            , l = n.button;
        sf || $("body").append(xe(ft, {
            id: "luckysheet-protection-range-validation",
            addclass: "luckysheet-protection-sheet-validation",
            title: t.validationTitle,
            content: `
                <div class="luckysheet-slider-protection-row">
                    <div id="luckysheet-protection-range-validation-hint" class="luckysheet-slider-protection-column luckysheet-protection-column-10x">
                        
                    </div>
                </div>
                <div class="luckysheet-slider-protection-row" style="margin-top:20px">
                    <div class="luckysheet-slider-protection-column luckysheet-protection-column-10x">
                        <input type="password" class="luckysheet-protection-rangeItemiInput" placeHolder="${t.validationInputHint}">
                    </div>
                </div>
            `,
            botton: `<button id="luckysheet-protection-range-validation-confirm" class="btn btn-primary">${l.confirm}</button>
                        <button class="btn btn-default luckysheet-model-close-btn">${l.cancel}</button>`,
            style: "z-index:100003"
        })),
            sf = !0,
            ca("luckysheet-protection-range-validation");
        let a = $("#luckysheet-protection-range-validation-hint");
        e.hintText != null && e.hintText.length > 0 ? a.html(e.hintText) : a.html(t.defaultRangeHintText);
        let o = $("#luckysheet-protection-range-validation")
            , s = o.find("input");
        s.val(""),
            $("#luckysheet-protection-range-validation-confirm").off("click").on("click", function () {
                let u = s.val();
                if (u == null || u.length == 0) {
                    alert(t.checkPasswordNullalert);
                    return
                }
                if (e.algorithmName != null && e.algorithmName != "None")
                    if (e.saltValue != null && e.saltValue.length > 0) {
                        var d = CryptoApi.getHasher(e.algorithmName);
                        u = CryptoApi.hmac(e.saltValue, u, d)
                    } else
                        u = CryptoApi.hash(e.algorithmName, u);
                u == e.password ? (lc[e.sqref] = 1,
                    o.hide(),
                    $("#luckysheet-modal-dialog-mask").hide(),
                    alert(t.checkPasswordSucceedalert)) : alert(t.checkPasswordWrongalert)
            })
    }
    function qr(e) {
        let n = sheetManage.getSheetByIndex(e);
        if (n == null || n.config == null || n.config.authority == null)
            return !0;
        let t = n.config.authority;
        if (t == null || t.sheet == null || t.sheet == 0)
            return !0;
        let a = getLocale().protection, o;
        return t.hintText != null && t.hintText.length > 0 ? o = t.hintText : o = a.defaultSheetHintText,
            tooltip.info("", o),
            !1
    }
    function bn(e, n, t, l = !0, a = !0) {
        let o = sheetManage.getSheetByIndex(t);
        if (o == null || o.config == null || o.config.authority == null)
            return !0;
        let s = o.data
            , u = s[e][n]
            , d = o.config.authority;
        if (d == null || d.sheet == null || d.sheet == 0 || u && u.lo === 0)
            return !0;
        let m = getLocale().protection;
        return ac(e, n, d, m, l, a)
    }
    function Co(e, n, t) {
        let l = sheetManage.getSheetByIndex(t);
        if (!l || l.data && !l.data[e] || l.data && !l.data[e][n] || l.config == null || l.config.authority == null)
            return !0;
        let a = l.data
            , o = a[e][n]
            , s = l.config.authority;
        return s == null || s.sheet == null || s.sheet == 0 || o == null || o.hi == null || o.hi == 0
    }
    function gr(e, n) {
        let t = sheetManage.getSheetByIndex(n);
        if (t == null || t.config == null || t.config.authority == null)
            return !0;
        let l = t.config.authority;
        if (l == null || l.sheet == null || l.sheet == 0 || e == null || e.length == 0)
            return !0;
        let o = getLocale().protection;
        for (let s = 0; s < e.length; s++) {
            let u = e[s].row[0]
                , d = e[s].row[1]
                , f = e[s].column[0]
                , m = e[s].column[1];
            for (let g = u; g <= d; g++)
                for (let y = f; y <= m; y++) {
                    let v = t.data[g][y] || {}
                        , k = v.lo === void 0 || v.lo === 1;
                    if (!ac(g, y, l, o, !0, k))
                        return !1
                }
        }
        return !0
    }
    function ic(e, n, t) {
        let a = getLocale().protection
            , o = sheetManage.getSheetByIndex(t);
        if (o == null || o.config == null || o.config.authority == null)
            return !0;
        let s = o.data
            , u = s[e][n]
            , d = o.config.authority;
        return d == null || d.sheet == null || d.sheet == 0 ? !0 : u && u.lo === 0 || ac(e, n, d, a, !1) ? d.selectunLockedCells == 1 || d.selectunLockedCells == null : d.selectLockedCells == 1 || d.selectLockedCells == null
    }
    function Ii(e) {
        let t = getLocale().protection
            , l = sheetManage.getSheetByIndex(e);
        if (l == null || l.config == null || l.config.authority == null)
            return !0;
        let a = l.config.authority;
        if (a == null || a.sheet == null || a.sheet == 0)
            return !0;
        let o = !1;
        (a.selectunLockedCells == 1 || a.selectunLockedCells == null) && (o = !0);
        let s = !1;
        return (a.selectLockedCells == 1 || a.selectLockedCells == null) && (s = !0),
            !!(o && s)
    }
    function $r(e) {
        let n = sheetManage.getSheetByIndex(e);
        if (n == null || n.config == null || n.config.authority == null)
            return !0;
        let t = n.config.authority;
        if (t == null || t.sheet == null || t.sheet == 0 || t.formatCells == 1 || t.formatCells == null)
            return !0;
        let a = getLocale().protection, o;
        return t.hintText != null && t.hintText.length > 0 ? o = t.hintText : o = a.defaultSheetHintText,
            tooltip.info("", o),
            !1
    }
    function It(e, n = "formatColumns", t = !0) {
        let l = sheetManage.getSheetByIndex(e);
        if (l == null || l.config == null || l.config.authority == null)
            return !0;
        let a = l.config.authority;
        if (a == null || a.sheet == null || a.sheet == 0 || a[n] == 1 || a[n] == null)
            return !0;
        if (t) {
            let s = getLocale().protection, u;
            a.hintText != null && a.hintText.length > 0 ? u = a.hintText : u = s.defaultSheetHintText,
                tooltip.info("", u)
        }
        return !1
    }
    var rf, nf, Gr, ec, af, xo, of, tc, lc, sf, Oa, _l = lazyInit(() => {
        Ze();
        vt();
        jt();
        Et();
        Sn();
        gl();
        rr();
        pr();
        ht();
        Xt();
        el();
        Hr();
        rf = !1,
            nf = !1,
            Gr = [],
            ec = !0,
            af = null,
            xo = null,
            of = null,
            tc = !0,
            lc = {},
            sf = !1,
            Oa = ["selectLockedCells", "selectunLockedCells", "formatCells", "formatColumns", "formatRows", "insertColumns", "insertRows", "insertHyperlinks", "deleteColumns", "deleteRows", "sort", "filter", "usePivotTablereports", "editObjects", "editScenarios"]
    }
    );

export { $r, Co, Ii, It, _l, _o, bn, gr, ic, qr, rc };
