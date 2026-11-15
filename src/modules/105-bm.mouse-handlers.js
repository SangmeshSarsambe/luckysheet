import { lazyInit } from "./000-runtime-header.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";
import { Dt, Fl, Mt, de, isRealNull } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { jt, pl } from "./012-jt.js";
import { Et, sheetPosition, rangeToAddress } from "./013-Et.store-getters.js";
import { ur, va } from "./015-va.browser.js";
import { Kt, lsDeepCopyArray, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { _r, mn } from "./028-mn.js";
import { getDataBySelection, Yt } from "./030-Yt.js";
import { Pr, ot } from "./031-Pr.js";
import { Xl, kt, nt, wt } from "./032-Xl.js";
import { dr, yl } from "./033-dr.js";
import { Al, generateCellValue } from "./038-Al.js";
import { Ma, wl } from "./040-Ma.js";
import { Ea, qt } from "./041-Ea.js";
import { Na, Zt } from "./042-Na.alternate-format.js";
import { Re, Vr } from "./045-Vr.image-ctrl.js";
import { dataVerificationCtrl, pr } from "./046-pr.data-verification.js";
import { Sr, sa } from "./047-sa.js";
import { methods, Pl } from "./049-Pl.js";
import { Ve, jr } from "./050-jr.postil.js";
import { Ur, za } from "./051-za.js";
import { Zs, dropCell } from "./052-Zs.drop-cell-autofill.js";
import { Hl, freeze } from "./053-Hl.freeze.js";
import { $t, rr } from "./054-rr.js";
import { Ii, It, _l, gr, ic, qr } from "./055-_l.js";
import { Be, on } from "./059-on.pivot-table.js";
import { Fi, Vl } from "./061-Fi.js";
import { Cl, Ha } from "./062-Ha.hyperlink.js";
import { Ct, Gt, redrawGrid, refreshGrid } from "./063-Gt.refresh-undo.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { $e, mr } from "./067-mr.condition-format.js";
import { qa, selection } from "./068-qa.selection-copy-paste.js";
import { $c, Io, Sc } from "./075-Io.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Fo, _n } from "./079-Fo.js";
import { Rl, ga } from "./089-ga.js";
import { Lt, Xt, Yr, ir, showSelectionHighlight } from "./093-Xt.js";
import { Ja, Xc } from "./096-Xc.if-formula-generator.js";
import { be, nl } from "./098-nl.menu-button.js";
import { Dr, Jc, typeOf, We, ht, columnIndexToLetters, rt, sn, xe } from "./099-ht.js";
import { Qc, hm } from "./100-hm.js";
import { dm, eu } from "./101-dm.split-column.js";
import { gm, pm } from "./102-gm.js";
import { Zo, ym } from "./103-ym.js";
import { km, tu } from "./104-tu.js";

    function lu() {
        let e = ur.detectOS();
        ur.mobilecheck() && Qc(),
            Date.now || (Date.now = function () {
                return new Date().getTime()
            }
            ),
            function () {
                "use strict";
                for (var g = ["webkit", "moz"], y = 0; y < g.length && !window.requestAnimationFrame; ++y) {
                    var v = g[y];
                    window.requestAnimationFrame = window[v + "RequestAnimationFrame"],
                        window.cancelAnimationFrame = window[v + "CancelAnimationFrame"] || window[v + "CancelRequestAnimationFrame"]
                }
                if (/iP(ad|hone|od).*OS 6/.test(window.navigator.userAgent) || !window.requestAnimationFrame || !window.cancelAnimationFrame) {
                    var k = 0;
                    window.requestAnimationFrame = function (b) {
                        var w = Date.now()
                            , x = Math.max(k + 16, w);
                        return setTimeout(function () {
                            b(k = x)
                        }, x - w)
                    }
                        ,
                        window.cancelAnimationFrame = clearTimeout
                }
            }(),
            $("#luckysheet-sheet-container-c").mousewheel(function (g, y) {
                let v = g.deltaFactor < 40 ? 1 : g.deltaFactor < 80 ? 2 : 3
                    , k = $(this).scrollLeft();
                g.deltaY != 0 ? g.deltaY < 0 ? k = k + 10 * v : k = k - 10 * v : g.deltaX != 0 && (g.deltaX > 0 ? k = k + 10 * v : k = k - 10 * v),
                    $(this).scrollLeft(k),
                    g.preventDefault()
            }),
            $("#luckysheet-cell-main").scroll(function () { }).mousewheel(function (g, y) {
                g.preventDefault()
            });
        let t = getLocale(), l = t.drag, a = t.info, o, s;
        $("#luckysheet-grid-window-1").mousewheel(function (g, y) {
            let v = $("#luckysheet-scrollbar-x").scrollLeft()
                , k = $("#luckysheet-scrollbar-y").scrollTop()
                , b = store.visibledatacolumn
                , w = store.visibledatarow;
            freeze.freezenhorizontaldata != null && (w = freeze.freezenhorizontaldata[3]),
                freeze.freezenverticaldata != null && (b = freeze.freezenverticaldata[3]),
                clearTimeout(s),
                store.visibledatacolumn_unique != null ? b = store.visibledatacolumn_unique : (b = Jc(b),
                    store.visibledatacolumn_unique = b),
                store.visibledatarow_unique != null ? w = store.visibledatarow_unique : (w = Jc(w),
                    store.visibledatarow_unique = w);
            let x = ot(b, v)
                , C = ot(w, k);
            freeze.freezenhorizontaldata != null && (C = ot(w, k + freeze.freezenhorizontaldata[0]));
            let S = 0
                , _ = 0
                , T = g.deltaFactor < 40 ? 1 : g.deltaFactor < 80 ? 2 : 3;
            if (g.deltaY != 0) {
                let A, R = Math.round(T / store.zoomRatio);
                R = R < 1 ? 1 : R,
                    g.deltaY < 0 ? (A = C + R,
                        A >= w.length && (A = w.length - 1)) : (A = C - R,
                            A < 0 && (A = 0)),
                    _ = A == 0 ? 0 : w[A - 1],
                    freeze.freezenhorizontaldata != null && (_ -= freeze.freezenhorizontaldata[0]),
                    $("#luckysheet-scrollbar-y").scrollTop(_)
            } else if (g.deltaX != 0) {
                let A;
                g.deltaX > 0 ? v = v + 20 * store.zoomRatio : v = v - 20 * store.zoomRatio,
                    $("#luckysheet-scrollbar-x").scrollLeft(v)
            }
            s = setTimeout(() => {
                store.visibledatacolumn_unique = null,
                    store.visibledatarow_unique = null
            }
                , 500)
        }),
            $("#luckysheet-scrollbar-x").scroll(function () {
                Zo()
            }).mousewheel(function (g, y) {
                g.preventDefault()
            }),
            $("#luckysheet-scrollbar-y").scroll(function () {
                Zo()
            }).mousewheel(function (g, y) {
                g.preventDefault()
            }),
            $(window).resize(function () {
                document.getElementById(store.container) && $t()
            }),
            $("#luckysheet-rich-text-editor").mouseup(function (g) {
                be.inputMenuButtonFocus(g.target)
            }),
	    document.querySelector('.luckysheet-scrollbar-x').addEventListener('scroll', function () {
                const cols = store.visibledatacolumn;
                if (!cols || cols.length === 0) return 0;
                const lastColRight = cols[cols.length - 1];
                const viewportWidth = $("#luckysheet-cell-main").width();
                const maxScroll = Math.max(0, lastColRight - viewportWidth)+20;
                if (this.scrollLeft > maxScroll) {
                    this.scrollLeft = maxScroll;
                }
                if (this.scrollLeft < 0) {
                    this.scrollLeft = 0;
                }

            }),
            $("#luckysheet-cell-main, #luckysheetTableContent").mousedown(function (g) {
                if ($(g.target).hasClass("luckysheet-mousedown-cancel"))
                    return;
                Fy(),
                    $("#luckysheet-cell-selected").find(".luckysheet-cs-fillhandle").css("cursor", "default").end().find(".luckysheet-cs-draghandle").css("cursor", "default"),
                    $("#luckysheet-cell-main, #luckysheetTableContent, #luckysheet-sheettable_0").css("cursor", "default"),
                    Ve.removeActivePs(),
                    ($("#luckysheet-modal-dialog-activeImage").is(":visible") || $("#luckysheet-modal-dialog-cropping").is(":visible")) && Re.cancelActiveImgItem();
                let y = nt(g.pageX, g.pageY);
                if (y[0] >= store.cellmainWidth - store.cellMainSrollBarSize || y[1] >= store.cellmainHeight - store.cellMainSrollBarSize)
                    return;
                let v = y[0] + $("#luckysheet-cell-main").scrollLeft()
                    , k = y[1] + $("#luckysheet-cell-main").scrollTop();
                freeze.freezenverticaldata != null && y[0] < freeze.freezenverticaldata[0] - freeze.freezenverticaldata[2] && (v = y[0] + freeze.freezenverticaldata[2]),
                    freeze.freezenhorizontaldata != null && y[1] < freeze.freezenhorizontaldata[0] - freeze.freezenhorizontaldata[2] && (k = y[1] + freeze.freezenhorizontaldata[2]);
                let b = sheetManage.getSheetByIndex()
                    , w = $("#luckysheetTableContent").get(0).getContext("2d")
                    , x = wt(k)
                    , C = x[1]
                    , S = x[0]
                    , _ = x[2]
                    , T = kt(v)
                    , A = T[1]
                    , R = T[0]
                    , I = T[2]
                    , F = _
                    , N = I
                    , D = be.mergeborer(store.flowdata, _, I);
                if (D && (C = D.row[1],
                    S = D.row[0],
                    _ = D.row[2],
                    F = D.row[3],
                    A = D.column[1],
                    R = D.column[0],
                    I = D.column[2],
                    N = D.column[3]),
                    !methods.createHookFunction("cellMousedownBefore", store.flowdata[_][I], {
                        r: _,
                        c: I,
                        start_r: S,
                        start_c: R,
                        end_r: C,
                        end_c: A
                    }, b, w))
                    return;
                if (dataVerificationCtrl.cellFocus(_, I, !0),
                    formula.cellFocus(_, I),
                    R < $("#luckysheet-cell-main").scrollLeft() && $("#luckysheet-scrollbar-x").scrollLeft(R),
                    S < $("#luckysheet-cell-main").scrollTop() && $("#luckysheet-scrollbar-y").scrollTop(S),
                    g.which == "3") {
                    $("#luckysheet-dataVerification-showHintBox").hide();
                    let P = !1;
                    for (let z = 0; z < store.luckysheet_select_save.length; z++)
                        if (store.luckysheet_select_save[z].row != null && _ >= store.luckysheet_select_save[z].row[0] && _ <= store.luckysheet_select_save[z].row[1] && I >= store.luckysheet_select_save[z].column[0] && I <= store.luckysheet_select_save[z].column[1]) {
                            P = !0;
                            break
                        }
                    if (P)
                        return
                }
                if (store.flowdata[_] != null && store.flowdata[_][I] != null && store.flowdata[_][I].dd != null && settings.fireMousedown != null && typeOf(settings.fireMousedown) == "function") {
                    settings.fireMousedown(store.flowdata[_][I].dd);
                    return
                }
                if (Cl.hyperlink && Cl.hyperlink[_ + "_" + I] && g.which != "3") {
                    Cl.cellFocus(_, I);
                    return
                }
                store.luckysheet_scroll_status = !0;
                let E = $("#luckysheet-input-box");
                if (parseInt(E.css("top")) > 0)
                    if (formula.rangestart || formula.rangedrag_column_start || formula.rangedrag_row_start || formula.israngeseleciton()) {
                        let P = [_, F]
                            , z = [I, N]
                            , O = R
                            , V = A - R - 1
                            , q = S
                            , Y = C - S - 1;
                        if (g.shiftKey) {
                            let X = formula.func_selectedrange
                                , ee = 0
                                , te = 0
                                , ce = [];
                            X.top > S ? (ee = S,
                                te = X.top + X.height - S,
                                X.row[1] > X.row_focus && (X.row[1] = X.row_focus),
                                ce = [_, X.row[1]]) : X.top == S ? (ee = S,
                                    te = X.top + X.height - S,
                                    ce = [_, X.row[0]]) : (ee = X.top,
                                        te = C - X.top - 1,
                                        X.row[0] < X.row_focus && (X.row[0] = X.row_focus),
                                        ce = [X.row[0], _]);
                            let se = 0
                                , ie = 0
                                , ue = [];
                            X.left > R ? (se = R,
                                ie = X.left + X.width - R,
                                X.column[1] > X.column_focus && (X.column[1] = X.column_focus),
                                ue = [I, X.column[1]]) : X.left == R ? (se = R,
                                    ie = X.left + X.width - R,
                                    ue = [I, X.column[0]]) : (se = X.left,
                                        ie = A - X.left - 1,
                                        X.column[0] < X.column_focus && (X.column[0] = X.column_focus),
                                        ue = [X.column[0], I]);
                            let he = be.mergeMoveMain(ue, ce, X, ee, te, se, ie);
                            he != null && (ue = he[0],
                                ce = he[1],
                                ee = he[2],
                                te = he[3],
                                se = he[4],
                                ie = he[5]),
                                ir(se, ee, ie, te, ce, ue),
                                X.row = ce,
                                X.column = ue,
                                X.left_move = se,
                                X.width_move = ie,
                                X.top_move = ee,
                                X.height_move = te,
                                formula.func_selectedrange = X
                        } else if (g.ctrlKey && $("#luckysheet-rich-text-editor").find("span").last().text() != ",") {
                            let X = $("#luckysheet-rich-text-editor").text();
                            if (X[X.length - 1] === ")" && (X = X.substr(0, X.length - 1)),
                                X.length > 0) {
                                let ee = X.substr(X.length - 1, 1);
                                ee != "," && ee != "=" && ee != "(" && (X += ",")
                            }
                            if (X.length > 0 && X.substr(0, 1) == "=") {
                                if (X = formula.functionHTMLGenerate(X),
                                    window.getSelection) {
                                    let ee = window.getSelection();
                                    formula.functionRangeIndex = [$(ee.anchorNode).parent().index(), ee.anchorOffset]
                                } else {
                                    let ee = document.selection.createRange();
                                    formula.functionRangeIndex = ee
                                }
                                $("#luckysheet-rich-text-editor").html(X + ")"),
                                    formula.canceFunctionrangeSelected(),
                                    formula.createRangeHightlight()
                            }
                            formula.rangestart = !1,
                                formula.rangedrag_column_start = !1,
                                formula.rangedrag_row_start = !1,
                                $("#luckysheet-functionbox-cell").html(X + ")"),
                                formula.rangeHightlightselected($("#luckysheet-rich-text-editor")),
                                formula.israngeseleciton(),
                                formula.func_selectedrange = {
                                    left: O,
                                    width: V,
                                    top: q,
                                    height: Y,
                                    left_move: O,
                                    width_move: V,
                                    top_move: q,
                                    height_move: Y,
                                    row: P,
                                    column: z,
                                    row_focus: _,
                                    column_focus: I
                                }
                        } else
                            formula.func_selectedrange = {
                                left: O,
                                width: V,
                                top: q,
                                height: Y,
                                left_move: O,
                                width_move: V,
                                top_move: q,
                                height_move: Y,
                                row: P,
                                column: z,
                                row_focus: _,
                                column_focus: I
                            };
                        formula.rangeSetValue({
                            row: P,
                            column: z
                        }),
                            formula.rangestart = !0,
                            formula.rangedrag_column_start = !1,
                            formula.rangedrag_row_start = !1,
                            $("#luckysheet-formula-functionrange-select").css({
                                left: O,
                                width: V,
                                top: q,
                                height: Y
                            }).show(),
                            $("#luckysheet-formula-help-c").hide(),
                            ir(O, q, V, Y, P, z),
                            setTimeout(function () {
                                let ee = window.getSelection().anchorNode, te;
                                $("#luckysheet-search-formula-parm").is(":visible") || $("#luckysheet-search-formula-parm-select").is(":visible") ? (te = $("#luckysheet-rich-text-editor"),
                                    formula.rangechangeindex = formula.data_parm_index) : te = $(ee).closest("div");
                                let ce = te.find("span[rangeindex='" + formula.rangechangeindex + "']");
                                ce && ce != null && ce != null && ce && ce.html().length && formula.setCaretPosition(ce.get(0), 0, ce.html().length)
                            }, 1);
                        return
                    } else
                        formula.updatecell(store.luckysheetCellUpdate[0], store.luckysheetCellUpdate[1]),
                            store.luckysheet_select_status = !0,
                            $("#luckysheet-info").is(":visible") && (store.luckysheet_select_status = !1);
                else
                    ic(_, I, store.currentSheetIndex) && (store.luckysheet_select_status = !0);
                if ($("#luckysheet-multiRange-dialog").is(":visible")) {
                    if ($e.selectStatus = !0,
                        store.luckysheet_select_status = !1,
                        g.shiftKey) {
                        let z = $e.selectRange[$e.selectRange.length - 1]
                            , O = 0
                            , V = 0
                            , q = [];
                        z.top > S ? (O = S,
                            V = z.top + z.height - S,
                            z.row[1] > z.row_focus && (z.row[1] = z.row_focus),
                            q = [_, z.row[1]]) : z.top == S ? (O = S,
                                V = z.top + z.height - S,
                                q = [_, z.row[0]]) : (O = z.top,
                                    V = C - z.top - 1,
                                    z.row[0] < z.row_focus && (z.row[0] = z.row_focus),
                                    q = [z.row[0], _]);
                        let Y = 0
                            , X = 0
                            , ee = [];
                        z.left > R ? (Y = R,
                            X = z.left + z.width - R,
                            z.column[1] > z.column_focus && (z.column[1] = z.column_focus),
                            ee = [I, z.column[1]]) : z.left == R ? (Y = R,
                                X = z.left + z.width - R,
                                ee = [I, z.column[0]]) : (Y = z.left,
                                    X = A - z.left - 1,
                                    z.column[0] < z.column_focus && (z.column[0] = z.column_focus),
                                    ee = [z.column[0], I]);
                        let te = be.mergeMoveMain(ee, q, z, O, V, Y, X);
                        te != null && (ee = te[0],
                            q = te[1],
                            O = te[2],
                            V = te[3],
                            Y = te[4],
                            X = te[5]),
                            z.row = q,
                            z.column = ee,
                            z.left_move = Y,
                            z.width_move = X,
                            z.top_move = O,
                            z.height_move = V,
                            $e.selectRange[$e.selectRange.length - 1] = z
                    } else
                        g.ctrlKey ? $e.selectRange.push({
                            left: R,
                            width: A - R - 1,
                            top: S,
                            height: C - S - 1,
                            left_move: R,
                            width_move: A - R - 1,
                            top_move: S,
                            height_move: C - S - 1,
                            row: [_, F],
                            column: [I, N],
                            row_focus: _,
                            column_focus: I
                        }) : ($e.selectRange = [],
                            $e.selectRange.push({
                                left: R,
                                width: A - R - 1,
                                top: S,
                                height: C - S - 1,
                                left_move: R,
                                width_move: A - R - 1,
                                top_move: S,
                                height_move: C - S - 1,
                                row: [_, F],
                                column: [I, N],
                                row_focus: _,
                                column_focus: I
                            }));
                    Lt($e.selectRange);
                    let P = $e.getTxtByRange($e.selectRange);
                    $("#luckysheet-multiRange-dialog input").val(P);
                    return
                } else
                    $e.selectStatus = !1,
                        $e.selectRange = [];
                if ($("#luckysheet-singleRange-dialog").is(":visible")) {
                    store.luckysheet_select_status = !1,
                        Lt([{
                            row: [_, _],
                            column: [I, I]
                        }]);
                    let P = rangeToAddress(store.currentSheetIndex, {
                        row: [_, _],
                        column: [I, I]
                    }, store.currentSheetIndex);
                    $("#luckysheet-singleRange-dialog input").val(P);
                    return
                }
                if ($("#luckysheet-dataVerificationRange-dialog").is(":visible")) {
                    if (dataVerificationCtrl.selectStatus = !0,
                        store.luckysheet_select_status = !1,
                        g.shiftKey) {
                        let z = dataVerificationCtrl.selectRange[dataVerificationCtrl.selectRange.length - 1]
                            , O = 0
                            , V = 0
                            , q = [];
                        z.top > S ? (O = S,
                            V = z.top + z.height - S,
                            z.row[1] > z.row_focus && (z.row[1] = z.row_focus),
                            q = [_, z.row[1]]) : z.top == S ? (O = S,
                                V = z.top + z.height - S,
                                q = [_, z.row[0]]) : (O = z.top,
                                    V = C - z.top - 1,
                                    z.row[0] < z.row_focus && (z.row[0] = z.row_focus),
                                    q = [z.row[0], _]);
                        let Y = 0
                            , X = 0
                            , ee = [];
                        z.left > R ? (Y = R,
                            X = z.left + z.width - R,
                            z.column[1] > z.column_focus && (z.column[1] = z.column_focus),
                            ee = [I, z.column[1]]) : z.left == R ? (Y = R,
                                X = z.left + z.width - R,
                                ee = [I, z.column[0]]) : (Y = z.left,
                                    X = A - z.left - 1,
                                    z.column[0] < z.column_focus && (z.column[0] = z.column_focus),
                                    ee = [z.column[0], I]);
                        let te = be.mergeMoveMain(ee, q, z, O, V, Y, X);
                        te != null && (ee = te[0],
                            q = te[1],
                            O = te[2],
                            V = te[3],
                            Y = te[4],
                            X = te[5]),
                            z.row = q,
                            z.column = ee,
                            z.left_move = Y,
                            z.width_move = X,
                            z.top_move = O,
                            z.height_move = V,
                            dataVerificationCtrl.selectRange[dataVerificationCtrl.selectRange.length - 1] = z
                    } else
                        dataVerificationCtrl.selectRange = [],
                            dataVerificationCtrl.selectRange.push({
                                left: R,
                                width: A - R - 1,
                                top: S,
                                height: C - S - 1,
                                left_move: R,
                                width_move: A - R - 1,
                                top_move: S,
                                height_move: C - S - 1,
                                row: [_, F],
                                column: [I, N],
                                row_focus: _,
                                column_focus: I
                            });
                    Lt(dataVerificationCtrl.selectRange);
                    let P = dataVerificationCtrl.getTxtByRange(dataVerificationCtrl.selectRange);
                    formula.rangetosheet && formula.rangetosheet != store.currentSheetIndex && (P = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].name + "!" + P),
                        $("#luckysheet-dataVerificationRange-dialog input").val(P);
                    return
                } else
                    dataVerificationCtrl.selectStatus = !1,
                        dataVerificationCtrl.selectRange = [];
                if (Ja.singleRangeFocus && $("#luckysheet-ifFormulaGenerator-dialog .singRange").click(),
                    $("#luckysheet-ifFormulaGenerator-singleRange-dialog").is(":visible")) {
                    store.luckysheet_select_status = !1,
                        formula.rangestart = !1,
                        $("#luckysheet-formula-functionrange-select").css({
                            left: R,
                            width: A - R - 1,
                            top: S,
                            height: C - S - 1
                        }).show(),
                        $("#luckysheet-formula-help-c").hide();
                    let P = rangeToAddress(store.currentSheetIndex, {
                        row: [_, _],
                        column: [I, I]
                    }, store.currentSheetIndex);
                    $("#luckysheet-ifFormulaGenerator-singleRange-dialog input").val(P);
                    return
                }
                if ($("#luckysheet-ifFormulaGenerator-multiRange-dialog").is(":visible")) {
                    store.luckysheet_select_status = !1,
                        formula.func_selectedrange = {
                            left: R,
                            width: A - R - 1,
                            top: S,
                            height: C - S - 1,
                            left_move: R,
                            width_move: A - R - 1,
                            top_move: S,
                            height_move: C - S - 1,
                            row: [_, _],
                            column: [I, I],
                            row_focus: _,
                            column_focus: I
                        },
                        formula.rangestart = !0,
                        $("#luckysheet-formula-functionrange-select").css({
                            left: R,
                            width: A - R - 1,
                            top: S,
                            height: C - S - 1
                        }).show(),
                        $("#luckysheet-formula-help-c").hide();
                    let P = rangeToAddress(store.currentSheetIndex, {
                        row: [_, _],
                        column: [I, I]
                    }, store.currentSheetIndex);
                    $("#luckysheet-ifFormulaGenerator-multiRange-dialog input").val(P),
                        $("#luckysheet-row-count-show").hide(),
                        $("#luckysheet-column-count-show").hide();
                    return
                }
                if (store.luckysheet_select_status) {
                    if (g.shiftKey) {
                        let P = lsDeepCopyObject(store.luckysheet_select_save[store.luckysheet_select_save.length - 1])
                            , z = 0
                            , O = 0
                            , V = [];
                        P.top > S ? (z = S,
                            O = P.top + P.height - S,
                            P.row[1] > P.row_focus && (P.row[1] = P.row_focus),
                            V = [_, P.row[1]]) : P.top == S ? (z = S,
                                O = P.top + P.height - S,
                                V = [_, P.row[0]]) : (z = P.top,
                                    O = C - P.top - 1,
                                    P.row[0] < P.row_focus && (P.row[0] = P.row_focus),
                                    V = [P.row[0], _]);
                        let q = 0
                            , Y = 0
                            , X = [];
                        P.left > R ? (q = R,
                            Y = P.left + P.width - R,
                            P.column[1] > P.column_focus && (P.column[1] = P.column_focus),
                            X = [I, P.column[1]]) : P.left == R ? (q = R,
                                Y = P.left + P.width - R,
                                X = [I, P.column[0]]) : (q = P.left,
                                    Y = A - P.left - 1,
                                    P.column[0] < P.column_focus && (P.column[0] = P.column_focus),
                                    X = [P.column[0], I]);
                        let ee = be.mergeMoveMain(X, V, P, z, O, q, Y);
                        ee != null && (X = ee[0],
                            V = ee[1],
                            z = ee[2],
                            O = ee[3],
                            q = ee[4],
                            Y = ee[5]),
                            P.row = V,
                            P.column = X,
                            P.left_move = q,
                            P.width_move = Y,
                            P.top_move = z,
                            P.height_move = O,
                            store.luckysheet_select_save[store.luckysheet_select_save.length - 1] = P,
                            $("#luckysheet-alternateformat-rangeDialog").is(":visible") && $("#luckysheet-alternateformat-rangeDialog input").val(rangeToAddress(store.currentSheetIndex, store.luckysheet_select_save)),
                            Be.luckysheet_pivotTable_select_state && $("#luckysheet-pivotTable-range-selection-input").val(store.luckysheetfile[sheetPosition(store.currentSheetIndex)].name + "!" + columnIndexToLetters(store.luckysheet_select_save[0].column[0]) + (store.luckysheet_select_save[0].row[0] + 1) + ":" + columnIndexToLetters(store.luckysheet_select_save[0].column[1]) + (store.luckysheet_select_save[0].row[1] + 1))
                    } else
                        g.ctrlKey ? store.luckysheet_select_save.push({
                            left: R,
                            width: A - R - 1,
                            top: S,
                            height: C - S - 1,
                            left_move: R,
                            width_move: A - R - 1,
                            top_move: S,
                            height_move: C - S - 1,
                            row: [_, F],
                            column: [I, N],
                            row_focus: _,
                            column_focus: I
                        }) : (store.luckysheet_select_save.length = 0,
                            store.luckysheet_select_save.push({
                                left: R,
                                width: A - R - 1,
                                top: S,
                                height: C - S - 1,
                                left_move: R,
                                width_move: A - R - 1,
                                top_move: S,
                                height_move: C - S - 1,
                                row: [_, F],
                                column: [I, N],
                                row_focus: _,
                                column_focus: I
                            }),
                            be.menuButtonFocus(store.flowdata, _, I),
                            formula.fucntionboxshow(_, I));
                    showSelectionHighlight(),
                        (freeze.freezenhorizontaldata != null || freeze.freezenverticaldata != null) && freeze.scrollAdaptOfselect(),
                        ur.mobilecheck() || Dr(),
                        server.saveParam("mv", store.currentSheetIndex, store.luckysheet_select_save)
                }
                Zt.rangefocus && (Zt.rangefocus = !1,
                    $("#luckysheet-alternateformat-range .fa-table").click()),
                    $("#luckysheet-row-count-show, #luckysheet-column-count-show").hide(),
                    de() || $c(),
                    Be.pivotclick(_, I, store.currentSheetIndex),
                    rt(),
                    methods.createHookFunction("cellMousedown", store.flowdata[_][I], {
                        r: _,
                        c: I,
                        start_r: S,
                        start_c: R,
                        end_r: C,
                        end_c: A
                    }, b, w)
            }).mouseup(function (g) {
                if (g.which == "3") {
                    if (!store.allowEdit || de())
                        return;
                    let y = g.pageX
                        , v = g.pageY
                        , k = store.flowdata
                        , b = store.luckysheet_select_save[0]
                        , w = settings.cellRightClickConfig;
                    if ($("#luckysheet-cols-rows-data").show(),
                        $("#luckysheet-cols-rows-handleincell").show(),
                        $("#luckysheet-cols-rows-add, #luckysheet-cols-rows-shift").hide(),
                        We("#luckysheet-cols-rows-data .luckysheet-menuseparator").style.display = "block",
                        We("#luckysheet-cols-rows-handleincell .luckysheet-menuseparator").style.display = "block",
                        b.row != null && b.row[0] == 0 && b.row[1] == store.flowdata.length - 1) {
                        if (!w.copy && !w.copyAs && !w.paste && !w.insertColumn && !w.deleteColumn && !w.hideColumn && !w.columnWidth && !w.clear && !w.matrix && !w.sort && !w.filter && !w.chart && !w.image && !w.link && !w.data && !w.cellFormat)
                            return;
                        store.luckysheetRightHeadClickIs = "column",
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-word").text(getLocale().rightclick.column),
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-size").text(getLocale().rightclick.width),
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-left").text(getLocale().rightclick.left),
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-right").text(getLocale().rightclick.right),
                            $("#luckysheet-cols-rows-add").show(),
                            $("#luckysheet-cols-rows-shift").hide(),
                            $("#luckysheet-cols-rows-handleincell").hide(),
                            store.luckysheet_cols_menu_status = !0,
                            We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "block",
                            We("#luckysheet-top-left-add-selected").style.display = w.insertColumn ? "block" : "none",
                            We("#luckysheet-bottom-right-add-selected").style.display = w.insertColumn ? "block" : "none",
                            We("#luckysheet-del-selected").style.display = w.deleteColumn ? "block" : "none",
                            We("#luckysheet-hide-selected").style.display = w.hideColumn ? "block" : "none",
                            We("#luckysheet-show-selected").style.display = w.hideColumn ? "block" : "none",
                            We("#luckysheet-column-row-width-selected").style.display = w.columnWidth ? "block" : "none",
                            !w.copy && !w.copyAs && !w.paste && (We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "none",
                                !w.insertColumn && !w.deleteColumn && !w.hideColumn && !w.columnWidth && (We("#luckysheet-cols-rows-data .luckysheet-menuseparator").style.display = "none")),
                            !w.insertColumn && !w.deleteColumn && !w.hideColumn && !w.columnWidth && (We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "none");
                        let x = lsDeepCopyObject(store.config);
                        x.columnlen == null && (x.columnlen = {});
                        let C = x.columnlen[store.luckysheet_select_save[0].column[0]] == null ? store.defaultcollen : x.columnlen[store.luckysheet_select_save[0].column[0]]
                            , S = !0;
                        for (let _ = 0; _ < store.luckysheet_select_save.length; _++) {
                            let T = store.luckysheet_select_save[_]
                                , A = T.column[0]
                                , R = T.column[1];
                            for (let I = A; I <= R; I++)
                                if ((x.columnlen[I] == null ? store.defaultcollen : x.columnlen[I]) != C) {
                                    S = !1;
                                    break
                                }
                        }
                        S ? $("#luckysheet-cols-rows-add").find("input[type='number'].rcsize").val(C) : $("#luckysheet-cols-rows-add").find("input[type='number'].rcsize").val("")
                    } else if (b.column != null && b.column[0] == 0 && b.column[1] == store.flowdata[0].length - 1) {
                        if (!w.copy && !w.copyAs && !w.paste && !w.insertRow && !w.deleteRow && !w.hideRow && !w.rowHeight && !w.clear && !w.matrix && !w.sort && !w.filter && !w.chart && !w.image && !w.link && !w.data && !w.cellFormat)
                            return;
                        store.luckysheetRightHeadClickIs = "row",
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-word").text(getLocale().rightclick.row),
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-size").text(getLocale().rightclick.height),
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-left").text(getLocale().rightclick.top),
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-right").text(getLocale().rightclick.bottom),
                            $("#luckysheet-cols-rows-add").show(),
                            $("#luckysheet-cols-rows-shift").hide(),
                            $("#luckysheet-cols-rows-handleincell").hide(),
                            store.luckysheet_cols_menu_status = !0,
                            We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "block",
                            We("#luckysheet-top-left-add-selected").style.display = w.insertRow ? "block" : "none",
                            We("#luckysheet-bottom-right-add-selected").style.display = w.insertRow ? "block" : "none",
                            We("#luckysheet-del-selected").style.display = w.deleteRow ? "block" : "none",
                            We("#luckysheet-hide-selected").style.display = w.hideRow ? "block" : "none",
                            We("#luckysheet-show-selected").style.display = w.hideRow ? "block" : "none",
                            We("#luckysheet-column-row-width-selected").style.display = w.rowHeight ? "block" : "none",
                            !w.copy && !w.copyAs && !w.paste && (We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "none",
                                !w.insertRow && !w.deleteRow && !w.hideRow && !w.rowHeight && (We("#luckysheet-cols-rows-data .luckysheet-menuseparator").style.display = "none")),
                            !w.insertRow && !w.deleteRow && !w.hideRow && !w.rowHeight && (We("#luckysheet-cols-rows-add .luckysheet-menuseparator").style.display = "none");
                        let x = lsDeepCopyObject(store.config);
                        x.rowlen == null && (x.rowlen = {});
                        let C = x.rowlen[store.luckysheet_select_save[0].row[0]] == null ? store.defaultrowlen : x.rowlen[store.luckysheet_select_save[0].row[0]]
                            , S = !0;
                        for (let _ = 0; _ < store.luckysheet_select_save.length; _++) {
                            let T = store.luckysheet_select_save[_]
                                , A = T.row[0]
                                , R = T.row[1];
                            for (let I = A; I <= R; I++)
                                if ((x.rowlen[I] == null ? store.defaultrowlen : x.rowlen[I]) != C) {
                                    S = !1;
                                    break
                                }
                        }
                        S ? $("#luckysheet-cols-rows-add").find("input[type='number'].rcsize").val(C) : $("#luckysheet-cols-rows-add").find("input[type='number'].rcsize").val("")
                    } else {
                        if (!w.copy && !w.copyAs && !w.paste && !w.insertRow && !w.insertColumn && !w.deleteRow && !w.deleteColumn && !w.deleteCell && !w.clear && !w.matrix && !w.sort && !w.filter && !w.chart && !w.image && !w.link && !w.data && !w.cellFormat)
                            return;
                        !w.copy && !w.copyAs && !w.paste && (We("#luckysheet-cols-rows-handleincell .luckysheet-menuseparator").style.display = "none",
                            !w.insertRow && !w.insertColumn && !w.deleteRow && !w.deleteColumn && !w.deleteCell && (We("#luckysheet-cols-rows-data .luckysheet-menuseparator").style.display = "none")),
                            !w.insertRow && !w.insertColumn && !w.deleteRow && !w.deleteColumn && !w.deleteCell && (We("#luckysheet-cols-rows-handleincell .luckysheet-menuseparator").style.display = "none")
                    }
                    !w.clear && !w.matrix && !w.sort && !w.filter && !w.chart && !w.image && !w.link && !w.data && !w.cellFormat && (We("#luckysheet-cols-rows-data .luckysheet-menuseparator").style.display = "none"),
                        sn($("#luckysheet-rightclick-menu"), y, v)
                }
                server.saveParam("mv", store.currentSheetIndex, store.luckysheet_select_save)
            }).dblclick(function (g) {
                if ($(g.target).hasClass("luckysheet-mousedown-cancel") || !store.allowEdit || parseInt($("#luckysheet-input-box").css("top")) > 0)
                    return;
                let y = nt(g.pageX, g.pageY);
                if (y[0] >= store.cellmainWidth - store.cellMainSrollBarSize || y[1] >= store.cellmainHeight - store.cellMainSrollBarSize)
                    return;
                let v = $("#luckysheet-cell-main").scrollLeft()
                    , k = $("#luckysheet-cell-main").scrollTop()
                    , b = y[0] + v
                    , w = y[1] + k;
                freeze.freezenverticaldata != null && y[0] < freeze.freezenverticaldata[0] - freeze.freezenverticaldata[2] && (b = y[0] + freeze.freezenverticaldata[2]),
                    freeze.freezenhorizontaldata != null && y[1] < freeze.freezenhorizontaldata[0] - freeze.freezenhorizontaldata[2] && (w = y[1] + freeze.freezenhorizontaldata[2]);
                let x = wt(w)
                    , C = x[2]
                    , S = kt(b)
                    , _ = S[2]
                    , T = be.mergeborer(store.flowdata, C, _);
                if (T && (C = T.row[2],
                    _ = T.column[2]),
                    Be.isPivotRange(C, _)) {
                    if ((Be.filter == null || Be.filter.length == 0) && (Be.row == null || Be.row.length == 0) && (Be.column == null || Be.column.length == 0) && (Be.values == null || Be.values.length == 0) || Be.values == null || Be.values.length == 0 || C == 0 || _ == 0)
                        return;
                    if (Be.column != null && Be.column.length > 0) {
                        if (Be.values.length >= 2 && Be.showType == "column") {
                            if (C <= Be.column.length || _ >= Be.pivotDatas[0].length - Be.values.length)
                                return
                        } else if (C <= Be.column.length - 1 || _ >= Be.pivotDatas[0].length - 1)
                            return
                    }
                    if (Be.row != null && Be.row.length > 0) {
                        if (Be.values.length >= 2 && Be.showType == "row") {
                            if (_ <= Be.row.length || C >= Be.pivotDatas.length - Be.values.length)
                                return
                        } else if (_ <= Be.row.length - 1 || C >= Be.pivotDatas.length - 1)
                            return
                    }
                    sheetManage.addNewSheet(g),
                        Be.drillDown(C, _);
                    return
                }
                if ($("#luckysheet-search-formula-parm").is(":visible") || $("#luckysheet-search-formula-parm-select").is(":visible"))
                    $("#luckysheet-cell-selected").hide();
                else {
                    if ($("#luckysheet-conditionformat-dialog").is(":visible") || $("#luckysheet-administerRule-dialog").is(":visible") || $("#luckysheet-newConditionRule-dialog").is(":visible") || $("#luckysheet-editorConditionRule-dialog").is(":visible") || $("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                        return;
                    if ($("#luckysheet-modal-dialog-slider-alternateformat").is(":visible") || $("#luckysheet-alternateformat-rangeDialog").is(":visible"))
                        return;
                    {
                        be.luckysheetPaintModelOn && be.cancelPaintModel();
                        let A = store.luckysheet_select_save[0].column_focus
                            , R = store.luckysheet_select_save[0].row_focus;
                        (A !== _ || R !== C) && (C = R,
                            _ = A),
                            Rl(C, _, store.flowdata),
                            showSelectionHighlight()
                    }
                }
            }),
            document.getElementById("luckysheet-cell-main").addEventListener("drop", function (g) {
                g.preventDefault(),
                    g.stopPropagation();
                let y = g.dataTransfer.files;
                if (y.length == 1 && y[0].type.indexOf("image") > -1) {
                    if (!It(store.currentSheetIndex, "editObjects"))
                        return;
                    Re.insertImg(y[0])
                }
                u(g)
            }, !1),
            document.getElementById("luckysheet-cell-main").addEventListener("dragover", function (g) {
                g.preventDefault(),
                    g.stopPropagation()
            }, !1);
        function u(g) {
            if (settings && settings.hook && settings.hook.cellDragStop) {
                let y = nt(g.pageX, g.pageY)
                    , v = y[0] + $("#luckysheet-cell-main").scrollLeft()
                    , k = y[1] + $("#luckysheet-cell-main").scrollTop()
                    , b = wt(k)
                    , w = b[1]
                    , x = b[0]
                    , C = b[2]
                    , S = kt(v)
                    , _ = S[1]
                    , T = S[0]
                    , A = S[2]
                    , R = be.mergeborer(store.flowdata, C, A);
                R && (w = R.row[1],
                    x = R.row[0],
                    C = R.row[2],
                    _ = R.column[1],
                    T = R.column[0],
                    A = R.column[2]);
                let I = sheetManage.getSheetByIndex()
                    , F = $("#luckysheetTableContent").get(0).getContext("2d");
                methods.createHookFunction("cellDragStop", store.flowdata[C][A], {
                    r: C,
                    c: A,
                    start_r: x,
                    start_c: T,
                    end_r: w,
                    end_c: _
                }, I, F, g)
            }
        }
        $(document).on("mousemove.luckysheetEvent", function (g) {
            if (Ve.overshow(g),
                Cl.overshow(g),
                window.cancelAnimationFrame(store.jfautoscrollTimeout),
                settings && settings.hook && settings.hook.sheetMousemove) {
                let y = nt(g.pageX, g.pageY)
                    , v = y[0] + $("#luckysheet-cell-main").scrollLeft()
                    , k = y[1] + $("#luckysheet-cell-main").scrollTop()
                    , b = wt(k)
                    , w = b[1]
                    , x = b[0]
                    , C = b[2]
                    , S = kt(v)
                    , _ = S[1]
                    , T = S[0]
                    , A = S[2]
                    , R = be.mergeborer(store.flowdata, C, A);
                R && (w = R.row[1],
                    x = R.row[0],
                    C = R.row[2],
                    _ = R.column[1],
                    T = R.column[0],
                    A = R.column[2]);
                let I = sheetManage.getSheetByIndex()
                    , F = {
                        functionResizeStatus: formula.functionResizeStatus,
                        horizontalmoveState: !!freeze.horizontalmovestate,
                        verticalmoveState: !!freeze.verticalmovestate,
                        pivotTableMoveState: !!Be && Be.movestate,
                        sheetMoveStatus: store.luckysheet_sheet_move_status,
                        scrollStatus: !!store.luckysheet_scroll_status,
                        selectStatus: !!store.luckysheet_select_status,
                        rowsSelectedStatus: !!store.luckysheet_rows_selected_status,
                        colsSelectedStatus: !!store.luckysheet_cols_selected_status,
                        cellSelectedMove: !!store.luckysheet_cell_selected_move,
                        cellSelectedExtend: !!store.luckysheet_cell_selected_extend,
                        colsChangeSize: !!store.luckysheet_cols_change_size,
                        rowsChangeSize: !!store.luckysheet_rows_change_size,
                        chartMove: !!store.chartparam.luckysheetCurrentChartMove,
                        chartResize: !!store.chartparam.luckysheetCurrentChartResize,
                        rangeResize: !!formula.rangeResize,
                        rangeMove: !!formula.rangeMove
                    }
                    , N = $("#luckysheetTableContent").get(0).getContext("2d");
                store.flowdata && store.flowdata[C] && methods.createHookFunction("sheetMousemove", store.flowdata[C][A], {
                    r: C,
                    c: A,
                    start_r: x,
                    start_c: T,
                    end_r: w,
                    end_c: _
                }, I, F, N)
            }
            if (formula.functionResizeStatus) {
                let v = g.pageY - formula.functionResizeData.y
                    , k = formula.functionResizeData.calculatebarHeight + v
                    , b = Math.round($(window).height() / 2);
                if (k <= 28) {
                    if (k <= 20)
                        return;
                    k = 28
                } else if (k >= b) {
                    if (k >= b + 8)
                        return;
                    k = b
                }
                store.calculatebarHeight = k,
                    $("#luckysheet-wa-calculate").css("height", store.calculatebarHeight - 2),
                    $("#luckysheet-wa-calculate-size").css({
                        background: "#5e5e5e",
                        cursor: "ns-resize"
                    }),
                    clearTimeout(formula.functionResizeTimeout),
                    formula.functionResizeTimeout = setTimeout(function () {
                        $t()
                    }, 15)
            } else if (freeze.horizontalmovestate) {
                let y = nt(g.pageX, g.pageY)
                    , v = $("#luckysheet-cell-main").scrollLeft()
                    , k = $("#luckysheet-cell-main").scrollTop()
                    , b = y[0] + v
                    , w = y[1] + k
                    , x = wt(w)
                    , C = x[1]
                    , S = x[0]
                    , _ = x[2]
                    , T = y[1] + store.columnHeaderHeight;
                T < store.columnHeaderHeight && (T = store.columnHeaderHeight),
                    T > freeze.windowHeight - 4 && (T = freeze.windowHeight - 4),
                    $("#luckysheet-freezebar-horizontal").find(".luckysheet-freezebar-horizontal-handle").css({
                        top: T
                    }),
                    T + k - store.columnHeaderHeight >= S + (C - S) / 2 ? (T = C - 2 - k + store.columnHeaderHeight,
                        freeze.freezenhorizontaldata = [C, _ + 1, k, freeze.cutVolumn(store.visibledatarow, _ + 1), T]) : (T = S - 2 - k + store.columnHeaderHeight,
                            freeze.freezenhorizontaldata = [S, _, k, freeze.cutVolumn(store.visibledatarow, _), T]),
                    $("#luckysheet-freezebar-horizontal").find(".luckysheet-freezebar-horizontal-drop").css({
                        top: T
                    }),
                    freeze.saveFreezen(freeze.freezenhorizontaldata, T, null, null)
            } else if (freeze.verticalmovestate) {
                let y = nt(g.pageX, g.pageY)
                    , v = $("#luckysheet-cell-main").scrollLeft()
                    , k = $("#luckysheet-cell-main").scrollTop()
                    , b = y[0] + v
                    , w = y[1] + k
                    , x = kt(b)
                    , C = x[1]
                    , S = x[0]
                    , _ = x[2]
                    , T = y[0] + store.rowHeaderWidth;
                T < store.rowHeaderWidth && (T = store.rowHeaderWidth),
                    T > freeze.windowWidth - 4 && (T = freeze.windowWidth - 4),
                    $("#luckysheet-freezebar-vertical").find(".luckysheet-freezebar-vertical-handle").css({
                        left: T
                    }),
                    T + v - store.rowHeaderWidth >= S + (C - S) / 2 ? (T = C - 2 - v + store.rowHeaderWidth,
                        freeze.freezenverticaldata = [C, _ + 1, v, freeze.cutVolumn(store.visibledatacolumn, _ + 1), T]) : (T = S - 2 - v + store.rowHeaderWidth,
                            freeze.freezenverticaldata = [S, _, v, freeze.cutVolumn(store.visibledatacolumn, _), T]),
                    $("#luckysheet-freezebar-vertical").find(".luckysheet-freezebar-vertical-drop").css({
                        left: T
                    }),
                    freeze.saveFreezen(null, null, freeze.freezenverticaldata, T),
                    $t()
            } else if (!!Be && Be.movestate) {
                let y = g.pageX
                    , v = g.pageY;
                $("#luckysheet-modal-dialog-slider-pivot-move").css({
                    left: y - Be.movesave.width / 2,
                    top: v - Be.movesave.height
                })
            } else if (store.luckysheet_sheet_move_status) {
                let y = $("#luckysheet-sheet-container-c").scrollLeft()
                    , v = g.pageX + y;
                if (Math.abs(g.pageX - store.luckysheet_sheet_move_data.pageX) < 3)
                    return;
                let k = $("#luckysheet-sheet-container").width()
                    , b = v - store.luckysheet_sheet_move_data.curleft - $("#luckysheet-sheet-container").offset().left;
                store.luckysheet_sheet_move_data.activeobject.css({
                    left: b
                });
                let w = ot(store.luckysheet_sheet_move_data.widthlist, b + store.luckysheet_sheet_move_data.curleft);
                store.luckysheet_sheet_move_data.cursorobject.css({
                    cursor: "move"
                }),
                    b - y <= 6 && $("#luckysheet-sheets-leftscroll").click(),
                    b - y >= k - 40 && $("#luckysheet-sheets-rightscroll").click(),
                    w != store.luckysheet_sheet_move_data.curindex && (w == -1 && b > 0 ? (w = store.luckysheet_sheet_move_data.widthlist.length - 1,
                        $("#luckysheet-sheets-item-clone").insertAfter($("#luckysheet-sheet-area div.luckysheet-sheets-item:visible").eq(w))) : w == -1 && b <= 0 ? $("#luckysheet-sheets-item-clone").insertBefore($("#luckysheet-sheet-area div.luckysheet-sheets-item:visible").eq(0)) : $("#luckysheet-sheets-item-clone").insertAfter($("#luckysheet-sheet-area div.luckysheet-sheets-item:visible").eq(w)),
                        store.luckysheet_sheet_move_data.widthlist = [],
                        $("#luckysheet-sheet-area div.luckysheet-sheets-item:visible").each(function (x) {
                            x == 0 ? store.luckysheet_sheet_move_data.widthlist.push(parseInt($(this).outerWidth())) : store.luckysheet_sheet_move_data.widthlist.push(parseInt($(this).outerWidth()) + store.luckysheet_sheet_move_data.widthlist[x - 1])
                        }),
                        store.luckysheet_sheet_move_data.curindex = $("#luckysheet-sheet-area div.luckysheet-sheets-item:visible").index($("#luckysheet-sheets-item-clone")))
            } else if (store.luckysheet_model_move_state) {
                let y = $(document).scrollTop()
                    , v = $(document).scrollLeft()
                    , k = g.pageY + y
                    , b = g.pageX + v
                    , w = $(window).height()
                    , x = $(window).width()
                    , C = store.luckysheet_model_move_obj.height()
                    , S = store.luckysheet_model_move_obj.width()
                    , _ = k - store.luckysheet_model_xy[1]
                    , T = b - store.luckysheet_model_xy[0];
                _ < 0 && (_ = 0),
                    _ + C + 62 > w && (_ = w - C - 62),
                    T < 0 && (T = 0),
                    T + S + 86 > x && (T = x - S - 86),
                    store.luckysheet_model_move_obj.css({
                        top: _,
                        left: T
                    }),
                    g.preventDefault()
            } else if (!!store.luckysheet_scroll_status || !!store.luckysheet_select_status || !!store.luckysheet_rows_selected_status || !!store.luckysheet_cols_selected_status || !!store.luckysheet_cell_selected_move || !!store.luckysheet_cell_selected_extend || !!store.luckysheet_cols_change_size || !!store.luckysheet_rows_change_size || !!store.chartparam.luckysheetCurrentChartMove || !!store.chartparam.luckysheetCurrentChartResize || !!formula.rangeResize || !!formula.rangeMove) {
                let y = function () {
                    if (store.luckysheet_scroll_status && !store.luckysheet_cols_change_size && !store.luckysheet_rows_change_size) {
                        let v = nt(g.pageX, g.pageY)
                            , k = $("#luckysheet-scrollbar-x").scrollLeft()
                            , b = $("#luckysheet-scrollbar-y").scrollTop()
                            , w = v[0]
                            , x = v[1]
                            , C = $("#luckysheet-cell-main").height() - 20 * store.zoomRatio
                            , S = $("#luckysheet-cell-main").width() - 60 * store.zoomRatio;
                        if (x < 0 || x > C) {
                            let _;
                            x < 0 ? _ = b + x / 2 : _ = b + (x - C) / 2,
                                $("#luckysheet-scrollbar-y").scrollTop(_)
                        }
                        if (w < 0 || w > S) {
                            let _;
                            w < 0 ? _ = k + w / 2 : _ = k + (w - S) / 2,
                                $("#luckysheet-scrollbar-x").scrollLeft(_)
                        }
                    }
                    if (store.luckysheet_select_status) {
                        let v = nt(g.pageX, g.pageY)
                            , k = v[0] + $("#luckysheet-cell-main").scrollLeft()
                            , b = v[1] + $("#luckysheet-cell-main").scrollTop()
                            , w = wt(b)
                            , x = w[1]
                            , C = w[0]
                            , S = w[2]
                            , _ = kt(k)
                            , T = _[1]
                            , A = _[0]
                            , R = _[2];
                        if (!ic(S, R, store.currentSheetIndex))
                            return;
                        let _srcSel = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                            , I = {
                                row: _srcSel.row.slice(),
                                column: _srcSel.column.slice(),
                                row_focus: _srcSel.row_focus,
                                column_focus: _srcSel.column_focus,
                                left: _srcSel.left,
                                top: _srcSel.top,
                                width: _srcSel.width,
                                height: _srcSel.height,
                                left_move: _srcSel.left_move,
                                top_move: _srcSel.top_move,
                                width_move: _srcSel.width_move,
                                height_move: _srcSel.height_move
                            }
                            , F = 0
                            , N = 0
                            , D = [];
                        I.top > C ? (F = C,
                            N = I.top + I.height - C,
                            I.row[1] > I.row_focus && (I.row[1] = I.row_focus),
                            D = [S, I.row[1]]) : I.top == C ? (F = C,
                                N = I.top + I.height - C,
                                D = [S, I.row[0]]) : (F = I.top,
                                    N = x - I.top - 1,
                                    I.row[0] < I.row_focus && (I.row[0] = I.row_focus),
                                    D = [I.row[0], S]);
                        let E = 0
                            , P = 0
                            , z = [];
                        I.left > A ? (E = A,
                            P = I.left + I.width - A,
                            I.column[1] > I.column_focus && (I.column[1] = I.column_focus),
                            z = [R, I.column[1]]) : I.left == A ? (E = A,
                                P = I.left + I.width - A,
                                z = [R, I.column[0]]) : (E = I.left,
                                    P = T - I.left - 1,
                                    I.column[0] < I.column_focus && (I.column[0] = I.column_focus),
                                    z = [I.column[0], R]);
                        let O = be.mergeMoveMain(z, D, I, F, N, E, P);
                        O != null && (z = O[0],
                            D = O[1],
                            F = O[2],
                            N = O[3],
                            E = O[4],
                            P = O[5]),
                            I.row = D,
                            I.column = z,
                            I.left_move = E,
                            I.width_move = P,
                            I.top_move = F,
                            I.height_move = N,
                            store.luckysheet_select_save[store.luckysheet_select_save.length - 1] = I,
                            showSelectionHighlight(),
                            freeze.scrollFreezen(),
                            $("#luckysheet-alternateformat-rangeDialog").is(":visible") && $("#luckysheet-alternateformat-rangeDialog input").val(rangeToAddress(store.currentSheetIndex, store.luckysheet_select_save[store.luckysheet_select_save.length - 1])),
                            Be.luckysheet_pivotTable_select_state && $("#luckysheet-pivotTable-range-selection-input").val(store.luckysheetfile[sheetPosition(store.currentSheetIndex)].name + "!" + columnIndexToLetters(store.luckysheet_select_save[0].column[0]) + (store.luckysheet_select_save[0].row[0] + 1) + ":" + columnIndexToLetters(store.luckysheet_select_save[0].column[1]) + (store.luckysheet_select_save[0].row[1] + 1))
                    } else if ($e.selectStatus) {
                        let v = nt(g.pageX, g.pageY)
                            , k = v[0] + $("#luckysheet-cell-main").scrollLeft()
                            , b = v[1] + $("#luckysheet-cell-main").scrollTop()
                            , w = wt(b)
                            , x = w[1]
                            , C = w[0]
                            , S = w[2]
                            , _ = kt(k)
                            , T = _[1]
                            , A = _[0]
                            , R = _[2]
                            , I = $e.selectRange[$e.selectRange.length - 1]
                            , F = 0
                            , N = 0
                            , D = [];
                        I.top > C ? (F = C,
                            N = I.top + I.height - C,
                            I.row[1] > I.row_focus && (I.row[1] = I.row_focus),
                            D = [S, I.row[1]]) : I.top == C ? (F = C,
                                N = I.top + I.height - C,
                                D = [S, I.row[0]]) : (F = I.top,
                                    N = x - I.top - 1,
                                    I.row[0] < I.row_focus && (I.row[0] = I.row_focus),
                                    D = [I.row[0], S]);
                        let E = 0
                            , P = 0
                            , z = [];
                        I.left > A ? (E = A,
                            P = I.left + I.width - A,
                            I.column[1] > I.column_focus && (I.column[1] = I.column_focus),
                            z = [R, I.column[1]]) : I.left == A ? (E = A,
                                P = I.left + I.width - A,
                                z = [R, I.column[0]]) : (E = I.left,
                                    P = T - I.left - 1,
                                    I.column[0] < I.column_focus && (I.column[0] = I.column_focus),
                                    z = [I.column[0], R]);
                        let O = be.mergeMoveMain(z, D, I, F, N, E, P);
                        O != null && (z = O[0],
                            D = O[1],
                            F = O[2],
                            N = O[3],
                            E = O[4],
                            P = O[5]),
                            I.row = D,
                            I.column = z,
                            I.left_move = E,
                            I.width_move = P,
                            I.top_move = F,
                            I.height_move = N,
                            $e.selectRange[$e.selectRange.length - 1] = I,
                            Lt($e.selectRange);
                        let V = $e.getTxtByRange($e.selectRange);
                        $("#luckysheet-multiRange-dialog input").val(V)
                    } else if (dataVerificationCtrl.selectStatus) {
                        let v = nt(g.pageX, g.pageY)
                            , k = v[0] + $("#luckysheet-cell-main").scrollLeft()
                            , b = v[1] + $("#luckysheet-cell-main").scrollTop()
                            , w = wt(b)
                            , x = w[1]
                            , C = w[0]
                            , S = w[2]
                            , _ = kt(k)
                            , T = _[1]
                            , A = _[0]
                            , R = _[2]
                            , I = dataVerificationCtrl.selectRange[dataVerificationCtrl.selectRange.length - 1]
                            , F = 0
                            , N = 0
                            , D = [];
                        I.top > C ? (F = C,
                            N = I.top + I.height - C,
                            I.row[1] > I.row_focus && (I.row[1] = I.row_focus),
                            D = [S, I.row[1]]) : I.top == C ? (F = C,
                                N = I.top + I.height - C,
                                D = [S, I.row[0]]) : (F = I.top,
                                    N = x - I.top - 1,
                                    I.row[0] < I.row_focus && (I.row[0] = I.row_focus),
                                    D = [I.row[0], S]);
                        let E = 0
                            , P = 0
                            , z = [];
                        I.left > A ? (E = A,
                            P = I.left + I.width - A,
                            I.column[1] > I.column_focus && (I.column[1] = I.column_focus),
                            z = [R, I.column[1]]) : I.left == A ? (E = A,
                                P = I.left + I.width - A,
                                z = [R, I.column[0]]) : (E = I.left,
                                    P = T - I.left - 1,
                                    I.column[0] < I.column_focus && (I.column[0] = I.column_focus),
                                    z = [I.column[0], R]);
                        let O = be.mergeMoveMain(z, D, I, F, N, E, P);
                        O != null && (z = O[0],
                            D = O[1],
                            F = O[2],
                            N = O[3],
                            E = O[4],
                            P = O[5]),
                            I.row = D,
                            I.column = z,
                            I.left_move = E,
                            I.width_move = P,
                            I.top_move = F,
                            I.height_move = N,
                            dataVerificationCtrl.selectRange[dataVerificationCtrl.selectRange.length - 1] = I,
                            Lt(dataVerificationCtrl.selectRange);
                        let V = dataVerificationCtrl.getTxtByRange(dataVerificationCtrl.selectRange);
                        formula.rangetosheet && formula.rangetosheet != store.currentSheetIndex && (V = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].name + "!" + V),
                            $("#luckysheet-dataVerificationRange-dialog input").val(V)
                    } else if (formula.rangestart)
                        formula.rangedrag(g);
                    else if (formula.rangedrag_row_start)
                        formula.rangedrag_row(g);
                    else if (formula.rangedrag_column_start)
                        formula.rangedrag_column(g);
                    else if (store.luckysheet_rows_selected_status) {
                        let k = nt(g.pageX, g.pageY)[1] + $("#luckysheet-rows-h").scrollTop();
                        if (k < 0)
                            return !1;
                        let b = wt(k)
                            , w = b[1]
                            , x = b[0]
                            , C = b[2]
                            , S = store.visibledatacolumn.length - 1
                            , _ = store.visibledatacolumn[S]
                            , T = 0
                            , A = lsDeepCopyObject(store.luckysheet_select_save[store.luckysheet_select_save.length - 1])
                            , R = 0
                            , I = 0
                            , F = [];
                        A.top > x ? (R = x,
                            I = A.top + A.height - x,
                            A.row[1] > A.row_focus && (A.row[1] = A.row_focus),
                            F = [C, A.row[1]]) : A.top == x ? (R = x,
                                I = A.top + A.height - x,
                                F = [C, A.row[0]]) : (R = A.top,
                                    I = w - A.top - 1,
                                    A.row[0] < A.row_focus && (A.row[0] = A.row_focus),
                                    F = [A.row[0], C]),
                            A.row = F,
                            A.top_move = R,
                            A.height_move = I,
                            store.luckysheet_select_save[store.luckysheet_select_save.length - 1] = A,
                            showSelectionHighlight(),
                            clearTimeout(store.countfuncTimeout),
                            store.countfuncTimeout = setTimeout(function () {
                                wl()
                            }, 500)
                    } else if (store.luckysheet_cols_selected_status) {
                        let k = nt(g.pageX, g.pageY)[0] + $("#luckysheet-cols-h-c").scrollLeft();
                        if (k < 0)
                            return !1;
                        let b = store.visibledatarow.length - 1
                            , w = store.visibledatarow[b]
                            , x = 0
                            , C = kt(k)
                            , S = C[1]
                            , _ = C[0]
                            , T = C[2]
                            , A = lsDeepCopyObject(store.luckysheet_select_save[store.luckysheet_select_save.length - 1])
                            , R = 0
                            , I = 0
                            , F = [];
                        A.left > _ ? (R = _,
                            I = A.left + A.width - _,
                            A.column[1] > A.column_focus && (A.column[1] = A.column_focus),
                            F = [T, A.column[1]]) : A.left == _ ? (R = _,
                                I = A.left + A.width - _,
                                F = [T, A.column[0]]) : (R = A.left,
                                    I = S - A.left - 1,
                                    A.column[0] < A.column_focus && (A.column[0] = A.column_focus),
                                    F = [A.column[0], T]),
                            A.column = F,
                            A.left_move = R,
                            A.width_move = I,
                            store.luckysheet_select_save[store.luckysheet_select_save.length - 1] = A,
                            showSelectionHighlight(),
                            clearTimeout(store.countfuncTimeout),
                            store.countfuncTimeout = setTimeout(function () {
                                wl()
                            }, 500)
                    } else if (store.luckysheet_cell_selected_move) {
                        let v = nt(g.pageX, g.pageY)
                            , k = $("#luckysheet-cell-main").scrollLeft()
                            , b = $("#luckysheet-cell-main").scrollTop()
                            , w = v[0] + k
                            , x = v[1] + b
                            , C = $(window).height() + b - store.sheetBarHeight - store.statisticBarHeight
                            , S = $(window).width() + k
                            , _ = wt(x)
                            , T = _[1]
                            , A = _[0]
                            , R = _[2]
                            , I = kt(w)
                            , F = I[1]
                            , N = I[0]
                            , D = I[2]
                            , E = store.luckysheet_cell_selected_move_index[0]
                            , P = store.luckysheet_cell_selected_move_index[1]
                            , z = store.luckysheet_select_save[0].row[0] - E + R
                            , O = store.luckysheet_select_save[0].row[1] - E + R
                            , V = store.luckysheet_select_save[0].column[0] - P + D
                            , q = store.luckysheet_select_save[0].column[1] - P + D;
                        (z < 0 || x < 0) && (z = 0,
                            O = store.luckysheet_select_save[0].row[1] - store.luckysheet_select_save[0].row[0]),
                            (V < 0 || w < 0) && (V = 0,
                                q = store.luckysheet_select_save[0].column[1] - store.luckysheet_select_save[0].column[0]),
                            (O >= store.visibledatarow[store.visibledatarow.length - 1] || x > C) && (z = store.visibledatarow.length - 1 - store.luckysheet_select_save[0].row[1] + store.luckysheet_select_save[0].row[0],
                                O = store.visibledatarow.length - 1),
                            (q >= store.visibledatacolumn[store.visibledatacolumn.length - 1] || w > S) && (V = store.visibledatacolumn.length - 1 - store.luckysheet_select_save[0].column[1] + store.luckysheet_select_save[0].column[0],
                                q = store.visibledatacolumn.length - 1),
                            N = V - 1 == -1 ? 0 : store.visibledatacolumn[V - 1],
                            F = store.visibledatacolumn[q],
                            A = z - 1 == -1 ? 0 : store.visibledatarow[z - 1],
                            T = store.visibledatarow[O],
                            $("#luckysheet-cell-selected-move").css({
                                left: N,
                                width: F - N - 2,
                                top: A,
                                height: T - A - 2,
                                display: "block"
                            })
                    } else if (store.luckysheet_cell_selected_extend) {
                        let v = nt(g.pageX, g.pageY)
                            , k = $("#luckysheet-cell-main").scrollLeft() - 5
                            , b = $("#luckysheet-cell-main").scrollTop() - 5
                            , w = v[0] + k
                            , x = v[1] + b
                            , C = $(window).height() + b - store.sheetBarHeight - store.statisticBarHeight
                            , S = $(window).width() + k
                            , _ = wt(x)
                            , T = _[1]
                            , A = _[0]
                            , R = _[2]
                            , I = kt(w)
                            , F = I[1]
                            , N = I[0]
                            , D = I[2]
                            , E = store.luckysheet_cell_selected_extend_index[0]
                            , P = store.luckysheet_cell_selected_extend_index[1]
                            , z = store.luckysheet_select_save[0].row[0]
                            , O = store.luckysheet_select_save[0].row[1]
                            , V = store.luckysheet_select_save[0].column[0]
                            , q = store.luckysheet_select_save[0].column[1];
                        (z < 0 || x < 0) && (z = 0,
                            O = store.luckysheet_select_save[0].row[1] - store.luckysheet_select_save[0].row[0]),
                            (V < 0 || w < 0) && (V = 0,
                                q = store.luckysheet_select_save[0].column[1] - store.luckysheet_select_save[0].column[0]),
                            (O >= store.visibledatarow[store.visibledatarow.length - 1] || x > C) && (z = store.visibledatarow.length - 1 - store.luckysheet_select_save[0].row[1] + store.luckysheet_select_save[0].row[0],
                                O = store.visibledatarow.length - 1),
                            (q >= store.visibledatacolumn[store.visibledatacolumn.length - 1] || w > S) && (V = store.visibledatacolumn.length - 1 - store.luckysheet_select_save[0].column[1] + store.luckysheet_select_save[0].column[0],
                                q = store.visibledatacolumn.length - 1);
                        let Y = store.luckysheet_select_save[0].top_move
                            , X = store.luckysheet_select_save[0].height_move
                            , ee = store.luckysheet_select_save[0].left_move
                            , te = store.luckysheet_select_save[0].width_move;
                        Math.abs(E - R) > Math.abs(P - D) ? R >= z && R <= O || (store.luckysheet_select_save[0].top_move >= A ? (Y = A,
                            X = store.luckysheet_select_save[0].top_move + store.luckysheet_select_save[0].height_move - A) : (Y = store.luckysheet_select_save[0].top_move,
                                X = T - store.luckysheet_select_save[0].top_move - 1)) : D >= V && D <= q || (store.luckysheet_select_save[0].left_move >= N ? (ee = N,
                                    te = store.luckysheet_select_save[0].left_move + store.luckysheet_select_save[0].width_move - N) : (ee = store.luckysheet_select_save[0].left_move,
                                        te = F - store.luckysheet_select_save[0].left_move - 1)),
                            $("#luckysheet-cell-selected-extend").css({
                                left: ee,
                                width: te,
                                top: Y,
                                height: X,
                                display: "block"
                            })
                    } else if (store.luckysheet_cols_change_size) {
                        let v = nt(g.pageX, g.pageY)
                            , k = $("#luckysheet-cols-h-c").scrollLeft()
                            , b = v[0] + k
                            , w = $(window).width()
                            , x = store.visibledatarow.length - 1
                            , C = store.visibledatarow[x]
                            , S = 0
                            , _ = kt(b)
                            , T = _[1]
                            , A = _[0]
                            , R = _[2];
                        b + 3 - store.luckysheet_cols_change_size_start[0] > 30 && b < w + k - 100 && ($("#luckysheet-change-size-line").css({
                            left: b
                        }),
                            $("#luckysheet-cols-change-size").css({
                                left: b - 2
                            }))
                    } else if (store.luckysheet_rows_change_size) {
                        let v = nt(g.pageX, g.pageY)
                            , k = $("#luckysheet-rows-h").scrollTop()
                            , b = v[1] + k
                            , w = $(window).height()
                            , x = wt(b)
                            , C = x[1]
                            , S = x[0]
                            , _ = x[2];
                        b + 3 - store.luckysheet_rows_change_size_start[0] > 19 && b < w + k - 200 && ($("#luckysheet-change-size-line").css({
                            top: b
                        }),
                            $("#luckysheet-rows-change-size").css({
                                top: b
                            }))
                    } else if (store.chartparam.luckysheetCurrentChartMove) {
                        let v = nt(g.pageX, g.pageY)
                            , k = v[0] + $("#luckysheet-cell-main").scrollLeft()
                            , b = v[1] + $("#luckysheet-cell-main").scrollTop()
                            , w = store.chartparam.luckysheetCurrentChartMoveObj.height()
                            , x = store.chartparam.luckysheetCurrentChartMoveObj.width()
                            , C = b - store.chartparam.luckysheetCurrentChartMoveXy[1]
                            , S = k - store.chartparam.luckysheetCurrentChartMoveXy[0];
                        if (C < 0 && (C = 0),
                            C + w + 42 + 6 > store.chartparam.luckysheetCurrentChartMoveWinH && (C = store.chartparam.luckysheetCurrentChartMoveWinH - w - 42 - 6),
                            S < 0 && (S = 0),
                            S + x + 22 + 36 > store.chartparam.luckysheetCurrentChartMoveWinW && (S = store.chartparam.luckysheetCurrentChartMoveWinW - x - 22 - 36),
                            store.chartparam.luckysheetCurrentChartMoveObj.css({
                                top: C,
                                left: S
                            }),
                            freeze.freezenhorizontaldata != null || freeze.freezenverticaldata != null) {
                            freeze.scrollAdapt();
                            let _ = store.chartparam.luckysheetCurrentChartMoveObj.offset()
                                , T = store.chartparam.luckysheetCurrentChartMoveObj.position();
                            store.chartparam.luckysheetCurrentChartMoveXy = [g.pageX - _.left, g.pageY - _.top, T.left, T.top, $("#luckysheet-scrollbar-x").scrollLeft(), $("#luckysheet-scrollbar-y").scrollTop()]
                        }
                    } else if (store.chartparam.luckysheetCurrentChartResize) {
                        let v = $("#luckysheet-cell-main").scrollTop()
                            , k = $("#luckysheet-cell-main").scrollLeft()
                            , b = nt(g.pageX, g.pageY)
                            , w = b[0] + k
                            , x = b[1] + v;
                        if (w < 0 || x < 0)
                            return !1;
                        let C = store.chartparam.luckysheetCurrentChartResizeObj.height()
                            , S = store.chartparam.luckysheetCurrentChartResizeObj.width()
                            , _ = x - store.chartparam.luckysheetCurrentChartResizeXy[1]
                            , T = w - store.chartparam.luckysheetCurrentChartResizeXy[0]
                            , A = store.chartparam.luckysheetCurrentChartResizeXy[5]
                            , R = store.chartparam.luckysheetCurrentChartResizeXy[3]
                            , I = store.chartparam.luckysheetCurrentChartResizeXy[4]
                            , F = store.chartparam.luckysheetCurrentChartResizeXy[2];
                        (store.chartparam.luckysheetCurrentChartResize == "lm" || store.chartparam.luckysheetCurrentChartResize == "lt" || store.chartparam.luckysheetCurrentChartResize == "lb") && (I = w,
                            F = store.chartparam.luckysheetCurrentChartResizeXy[2] - T,
                            I > store.chartparam.luckysheetCurrentChartResizeXy[2] + store.chartparam.luckysheetCurrentChartResizeXy[4] - 60 ? (I = store.chartparam.luckysheetCurrentChartResizeXy[2] + store.chartparam.luckysheetCurrentChartResizeXy[4] - 60,
                                F = store.chartparam.luckysheetCurrentChartResizeXy[2] - (store.chartparam.luckysheetCurrentChartResizeXy[2] + store.chartparam.luckysheetCurrentChartResizeXy[4] - 60 - store.chartparam.luckysheetCurrentChartResizeXy[0])) : I <= 0 && (I = 0,
                                    F = store.chartparam.luckysheetCurrentChartResizeXy[2] + store.chartparam.luckysheetCurrentChartResizeXy[0])),
                            (store.chartparam.luckysheetCurrentChartResize == "rm" || store.chartparam.luckysheetCurrentChartResize == "rt" || store.chartparam.luckysheetCurrentChartResize == "rb") && (F = store.chartparam.luckysheetCurrentChartResizeXy[2] + T,
                                F < 60 ? F = 60 : F >= store.chartparam.luckysheetCurrentChartResizeWinW - store.chartparam.luckysheetCurrentChartResizeXy[4] - 22 - 36 && (F = store.chartparam.luckysheetCurrentChartResizeWinW - store.chartparam.luckysheetCurrentChartResizeXy[4] - 22 - 36)),
                            (store.chartparam.luckysheetCurrentChartResize == "mt" || store.chartparam.luckysheetCurrentChartResize == "lt" || store.chartparam.luckysheetCurrentChartResize == "rt") && (A = x,
                                R = store.chartparam.luckysheetCurrentChartResizeXy[3] - _,
                                A > store.chartparam.luckysheetCurrentChartResizeXy[3] + store.chartparam.luckysheetCurrentChartResizeXy[5] - 60 ? (A = store.chartparam.luckysheetCurrentChartResizeXy[3] + store.chartparam.luckysheetCurrentChartResizeXy[5] - 60,
                                    R = store.chartparam.luckysheetCurrentChartResizeXy[3] - (store.chartparam.luckysheetCurrentChartResizeXy[3] + store.chartparam.luckysheetCurrentChartResizeXy[5] - 60 - store.chartparam.luckysheetCurrentChartResizeXy[1])) : A <= 0 && (A = 0,
                                        R = store.chartparam.luckysheetCurrentChartResizeXy[3] + store.chartparam.luckysheetCurrentChartResizeXy[1])),
                            (store.chartparam.luckysheetCurrentChartResize == "mb" || store.chartparam.luckysheetCurrentChartResize == "lb" || store.chartparam.luckysheetCurrentChartResize == "rb") && (R = store.chartparam.luckysheetCurrentChartResizeXy[3] + _,
                                R < 60 ? R = 60 : R >= store.chartparam.luckysheetCurrentChartResizeWinH - store.chartparam.luckysheetCurrentChartResizeXy[5] - 42 - 6 && (R = store.chartparam.luckysheetCurrentChartResizeWinH - store.chartparam.luckysheetCurrentChartResizeXy[5] - 42 - 6));
                        let N = {
                            top: A,
                            left: I,
                            height: R,
                            width: F
                        };
                        store.chartparam.luckysheetCurrentChartResizeObj.css(N),
                            store.resizeChart(store.chartparam.luckysheetCurrentChart)
                    } else if (Re.move) {
                        let v = nt(g.pageX, g.pageY)
                            , k = v[0] + $("#luckysheet-cell-main").scrollLeft()
                            , b = v[1] + $("#luckysheet-cell-main").scrollTop()
                            , w = Re.images[Re.currentImgId];
                        w.isFixedPos && (k = g.pageX,
                            b = g.pageY);
                        let x = $("#luckysheet-modal-dialog-activeImage").height()
                            , C = $("#luckysheet-modal-dialog-activeImage").width()
                            , S = b - Re.moveXY[1]
                            , _ = k - Re.moveXY[0]
                            , T = 0
                            , A = Re.currentWinH - x - 42 - 6
                            , R = 0
                            , I = Re.currentWinW - C - 22 - 36;
                        w.isFixedPos && (T = store.infobarHeight + store.toolbarHeight + store.calculatebarHeight + store.columnHeaderHeight,
                            A = T + store.cellmainHeight - store.cellMainSrollBarSize - x,
                            R = store.rowHeaderWidth,
                            I = R + store.cellmainWidth - store.cellMainSrollBarSize - C),
                            S < T && (S = T),
                            S > A && (S = A),
                            _ < R && (_ = R),
                            _ > I && (_ = I),
                            $("#luckysheet-modal-dialog-activeImage").css({
                                left: _,
                                top: S
                            })
                    } else if (Re.resize) {
                        let v = nt(g.pageX, g.pageY)
                            , k = $("#luckysheet-cell-main").scrollLeft()
                            , b = $("#luckysheet-cell-main").scrollTop()
                            , w = v[0] + k
                            , x = v[1] + b;
                        if (w < 0 || x < 0)
                            return !1;
                        let C = Re.resizeXY
                            , S = x - C[1]
                            , _ = w - C[0]
                            , T = C[5]
                            , A = C[3]
                            , R = C[4]
                            , I = C[2]
                            , F = Re.resize
                            , N = Re.images[Re.currentImgId];
                        if (N.isFixedPos) {
                            let q = store.infobarHeight + store.toolbarHeight + store.calculatebarHeight + store.columnHeaderHeight
                                , Y = store.rowHeaderWidth;
                            F == "lt" ? (R = C[4] - C[6] + _,
                                R < Y && (R = Y),
                                R > C[4] - C[6] + C[2] - 1 && (R = C[4] - C[6] + C[2] - 1),
                                I = C[4] - C[6] + C[2] - R,
                                A = Math.round(I * (C[3] / C[2])),
                                T = C[5] - C[7] + C[3] - A,
                                T < q && (T = q,
                                    A = C[5] - C[7] + C[3] - T,
                                    I = Math.round(A * (C[2] / C[3])),
                                    R = C[4] - C[6] + C[2] - I),
                                T > C[5] - C[7] + C[3] - 1 && (T = C[5] - C[7] + C[3] - 1,
                                    A = C[5] - C[7] + C[3] - T,
                                    I = Math.round(A * (C[2] / C[3])),
                                    R = C[4] - C[6] + C[2] - I)) : F == "lm" ? (R = C[4] - C[6] + _,
                                        R < Y && (R = Y),
                                        R > C[4] - C[6] + C[2] - 1 && (R = C[4] - C[6] + C[2] - 1),
                                        I = C[4] - C[6] + C[2] - R,
                                        T = C[5] - C[7],
                                        A = C[3]) : F == "lb" ? (R = C[4] - C[6] + _,
                                            R < Y && (R = Y),
                                            R > C[4] - C[6] + C[2] - 1 && (R = C[4] - C[6] + C[2] - 1),
                                            I = C[4] - C[6] + C[2] - R,
                                            A = Math.round(I * (C[3] / C[2])),
                                            T = C[5] - C[7],
                                            A < 1 && (A = 1,
                                                I = Math.round(A * (C[2] / C[3])),
                                                R = C[4] - C[6] + C[2] - I),
                                            A > q + store.cellmainHeight - store.cellMainSrollBarSize - T && (A = q + store.cellmainHeight - store.cellMainSrollBarSize - T,
                                                I = Math.round(A * (C[2] / C[3])),
                                                R = C[4] - C[6] + C[2] - I)) : F == "rt" ? (R = C[4] - C[6],
                                                    I = C[2] + _,
                                                    I < 1 && (I = 1),
                                                    I > Y + store.cellmainWidth - store.cellMainSrollBarSize - R && (I = Y + store.cellmainWidth - store.cellMainSrollBarSize - R),
                                                    A = Math.round(I * (C[3] / C[2])),
                                                    T = C[5] - C[7] + C[3] - A,
                                                    T < q && (T = q,
                                                        A = C[5] - C[7] + C[3] - T,
                                                        I = Math.round(A * (C[2] / C[3]))),
                                                    T > C[5] - C[7] + C[3] - 1 && (T = C[5] - C[7] + C[3] - 1,
                                                        A = C[5] - C[7] + C[3] - T,
                                                        I = Math.round(A * (C[2] / C[3])))) : F == "rm" ? (R = C[4] - C[6],
                                                            I = C[2] + _,
                                                            I < 1 && (I = 1),
                                                            I > Y + store.cellmainWidth - store.cellMainSrollBarSize - R && (I = Y + store.cellmainWidth - store.cellMainSrollBarSize - R),
                                                            T = C[5] - C[7],
                                                            A = C[3]) : F == "rb" ? (R = C[4] - C[6],
                                                                I = C[2] + _,
                                                                I < 1 && (I = 1),
                                                                I > Y + store.cellmainWidth - store.cellMainSrollBarSize - R && (I = Y + store.cellmainWidth - store.cellMainSrollBarSize - R),
                                                                A = Math.round(I * (C[3] / C[2])),
                                                                T = C[5] - C[7],
                                                                A < 1 && (A = 1,
                                                                    I = Math.round(A * (C[2] / C[3]))),
                                                                A > q + store.cellmainHeight - store.cellMainSrollBarSize - T && (A = q + store.cellmainHeight - store.cellMainSrollBarSize - T,
                                                                    I = Math.round(A * (C[2] / C[3])))) : F == "mt" ? (R = C[4] - C[6],
                                                                        I = C[2],
                                                                        T = C[5] - C[7] + S,
                                                                        T < q && (T = q),
                                                                        T > C[5] - C[7] + C[3] - 1 && (T = C[5] - C[7] + C[3] - 1),
                                                                        A = C[5] - C[7] + C[3] - T) : F == "mb" && (R = C[4] - C[6],
                                                                            I = C[2],
                                                                            T = C[5] - C[7],
                                                                            A = C[3] + S,
                                                                            A < 1 && (A = 1),
                                                                            A > q + store.cellmainHeight - store.cellMainSrollBarSize - T && (A = q + store.cellmainHeight - store.cellMainSrollBarSize - T))
                        } else
                            F == "lt" ? (R = w,
                                I = C[2] - _,
                                R > C[2] + C[4] - 1 ? (R = C[2] + C[4] - 1,
                                    I = C[2] + C[0] - (C[2] + C[4] - 1)) : R <= 0 && (R = 0,
                                        I = C[2] + C[0]),
                                A = Math.round(I * (C[3] / C[2])),
                                T = C[3] + C[1] - A,
                                T > C[3] + C[5] - 1 ? (T = C[3] + C[5] - 1,
                                    A = C[3] + C[1] - (C[3] + C[5] - 1),
                                    I = Math.round(A * (C[2] / C[3])),
                                    R = C[2] + C[0] - I) : T <= 0 && (T = 0,
                                        A = C[3] + C[1],
                                        I = Math.round(A * (C[2] / C[3])),
                                        R = C[2] + C[0] - I)) : F == "lm" ? (R = w,
                                            I = C[2] - _,
                                            R > C[2] + C[4] - 1 ? (R = C[2] + C[4] - 1,
                                                I = C[2] + C[0] - (C[2] + C[4] - 1)) : R <= 0 && (R = 0,
                                                    I = C[2] + C[0])) : F == "lb" ? (R = w,
                                                        I = C[2] - _,
                                                        R > C[2] + C[4] - 1 ? (R = C[2] + C[4] - 1,
                                                            I = C[2] + C[0] - (C[2] + C[4] - 1)) : R <= 0 && (R = 0,
                                                                I = C[2] + C[0]),
                                                        A = Math.round(I * (C[3] / C[2])),
                                                        A < 1 ? (A = 1,
                                                            I = Math.round(A * (C[2] / C[3])),
                                                            R = C[2] + C[0] - I) : A >= Re.currentWinH - C[5] - 42 - 6 && (A = Re.currentWinH - C[5] - 42 - 6,
                                                                I = Math.round(A * (C[2] / C[3])),
                                                                R = C[2] + C[0] - I)) : F == "rt" ? (I = C[2] + _,
                                                                    I < 1 ? I = 1 : I >= Re.currentWinW - C[4] - 22 - 36 && (I = Re.currentWinW - C[4] - 22 - 36),
                                                                    A = Math.round(I * (C[3] / C[2])),
                                                                    T = C[3] + C[1] - A,
                                                                    T > C[3] + C[5] - 1 ? (T = C[3] + C[5] - 1,
                                                                        A = C[3] + C[1] - (C[3] + C[5] - 1),
                                                                        I = Math.round(A * (C[2] / C[3]))) : T <= 0 && (T = 0,
                                                                            A = C[3] + C[1],
                                                                            I = Math.round(A * (C[2] / C[3])))) : F == "rm" ? (I = C[2] + _,
                                                                                I < 1 ? I = 1 : I >= Re.currentWinW - C[4] - 22 - 36 && (I = Re.currentWinW - C[4] - 22 - 36)) : F == "rb" ? (I = C[2] + _,
                                                                                    I < 1 ? I = 1 : I >= Re.currentWinW - C[4] - 22 - 36 && (I = Re.currentWinW - C[4] - 22 - 36),
                                                                                    A = Math.round(I * (C[3] / C[2])),
                                                                                    A < 1 ? (A = 1,
                                                                                        I = Math.round(A * (C[2] / C[3]))) : A >= Re.currentWinH - C[5] - 42 - 6 && (A = Re.currentWinH - C[5] - 42 - 6,
                                                                                            I = Math.round(A * (C[2] / C[3])))) : F == "mt" ? (T = x,
                                                                                                A = C[3] - S,
                                                                                                T > C[3] + C[5] - 1 ? (T = C[3] + C[5] - 1,
                                                                                                    A = C[3] + C[1] - (C[3] + C[5] - 1)) : T <= 0 && (T = 0,
                                                                                                        A = C[3] + C[1])) : F == "mb" && (A = C[3] + S,
                                                                                                            A < 1 ? A = 1 : A >= Re.currentWinH - C[5] - 42 - 6 && (A = Re.currentWinH - C[5] - 42 - 6));
                        $("#luckysheet-modal-dialog-activeImage").css({
                            width: I,
                            height: A,
                            left: R,
                            top: T
                        });
                        let D = I / N.crop.width
                            , E = A / N.crop.height
                            , P = Math.round(N.default.width * D)
                            , z = Math.round(N.default.height * E)
                            , O = Math.round(N.crop.offsetLeft * D)
                            , V = Math.round(N.crop.offsetTop * E);
                        $("#luckysheet-modal-dialog-activeImage .luckysheet-modal-dialog-content").css({
                            "background-size": P + "px " + z + "px",
                            "background-position": -O + "px " + -V + "px"
                        })
                    } else if (Re.cropChange) {
                        let v = nt(g.pageX, g.pageY)
                            , k = v[0] + $("#luckysheet-cell-main").scrollLeft()
                            , b = v[1] + $("#luckysheet-cell-main").scrollTop();
                        if (k < 0 || b < 0)
                            return !1;
                        let w = Re.cropChangeXY, x = b - w[1], C = k - w[0], S = Re.images[Re.currentImgId], _ = Re.cropChange, T, A, R, I;
                        _ == "lt" ? (R = S.crop.offsetLeft + C,
                            R < 0 && (R = 0),
                            R > S.crop.width + S.crop.offsetLeft - 1 && (R = S.crop.width + S.crop.offsetLeft - 1),
                            T = S.crop.width + S.crop.offsetLeft - R,
                            I = S.crop.offsetTop + x,
                            I < 0 && (I = 0),
                            I > S.crop.height + S.crop.offsetTop - 1 && (I = S.crop.height + S.crop.offsetTop - 1),
                            A = S.crop.height + S.crop.offsetTop - I) : _ == "lm" ? (R = S.crop.offsetLeft + C,
                                R < 0 && (R = 0),
                                R > S.crop.width + S.crop.offsetLeft - 1 && (R = S.crop.width + S.crop.offsetLeft - 1),
                                T = S.crop.width + S.crop.offsetLeft - R,
                                I = S.crop.offsetTop,
                                A = S.crop.height) : _ == "lb" ? (R = S.crop.offsetLeft + C,
                                    R < 0 && (R = 0),
                                    R > S.crop.width + S.crop.offsetLeft - 1 && (R = S.crop.width + S.crop.offsetLeft - 1),
                                    T = S.crop.width + S.crop.offsetLeft - R,
                                    I = S.crop.offsetTop,
                                    A = S.crop.height + x,
                                    A < 1 && (A = 1),
                                    A > S.default.height - I && (A = S.default.height - I)) : _ == "rt" ? (R = S.crop.offsetLeft,
                                        T = S.crop.width + C,
                                        T < 1 && (T = 1),
                                        T > S.default.width - R && (T = S.default.width - R),
                                        I = S.crop.offsetTop + x,
                                        I < 0 && (I = 0),
                                        I > S.crop.height + S.crop.offsetTop - 1 && (I = S.crop.height + S.crop.offsetTop - 1),
                                        A = S.crop.height + S.crop.offsetTop - I) : _ == "rm" ? (R = S.crop.offsetLeft,
                                            T = S.crop.width + C,
                                            T < 1 && (T = 1),
                                            T > S.default.width - R && (T = S.default.width - R),
                                            I = S.crop.offsetTop,
                                            A = S.crop.height) : _ == "rb" ? (R = S.crop.offsetLeft,
                                                T = S.crop.width + C,
                                                T < 1 && (T = 1),
                                                T > S.default.width - R && (T = S.default.width - R),
                                                I = S.crop.offsetTop,
                                                A = S.crop.height + x,
                                                A < 1 && (A = 1),
                                                A > S.default.height - I && (A = S.default.height - I)) : _ == "mt" ? (R = S.crop.offsetLeft,
                                                    T = S.crop.width,
                                                    I = S.crop.offsetTop + x,
                                                    I < 0 && (I = 0),
                                                    I > S.crop.height + S.crop.offsetTop - 1 && (I = S.crop.height + S.crop.offsetTop - 1),
                                                    A = S.crop.height + S.crop.offsetTop - I) : _ == "mb" && (R = S.crop.offsetLeft,
                                                        T = S.crop.width,
                                                        I = S.crop.offsetTop,
                                                        A = S.crop.height + x,
                                                        A < 1 && (A = 1),
                                                        A > S.default.height - I && (A = S.default.height - I));
                        let F = S.default.left + R
                            , N = S.default.top + I;
                        S.isFixedPos && (F = S.fixedLeft + R,
                            N = S.fixedTop + I),
                            $("#luckysheet-modal-dialog-cropping").show().css({
                                width: T,
                                height: A,
                                left: F,
                                top: N
                            });
                        let D = store.toJsonOptions && store.toJsonOptions.imageUrlHandle
                            , E = typeof D == "function" ? D(S.src) : S.src;
                        $("#luckysheet-modal-dialog-cropping .cropping-mask").css({
                            width: S.default.width,
                            height: S.default.height,
                            "background-image": "url(" + E + ")",
                            left: -R,
                            top: -I
                        }),
                            $("#luckysheet-modal-dialog-cropping .cropping-content").css({
                                "background-image": "url(" + E + ")",
                                "background-size": S.default.width + "px " + S.default.height + "px",
                                "background-position": -R + "px " + -I + "px"
                            }),
                            Re.cropChangeObj = {
                                width: T,
                                height: A,
                                offsetLeft: R,
                                offsetTop: I
                            }
                    } else if (Ve.move) {
                        let v = nt(g.pageX, g.pageY)
                            , k = v[0] + $("#luckysheet-cell-main").scrollLeft()
                            , b = v[1] + $("#luckysheet-cell-main").scrollTop()
                            , w = Ve.currentObj.outerHeight()
                            , x = Ve.currentObj.outerWidth()
                            , C = b - Ve.moveXY[1]
                            , S = k - Ve.moveXY[0];
                        C < 0 && (C = 0),
                            C + w + 42 + 6 > Ve.currentWinH && (C = Ve.currentWinH - w - 42 - 6),
                            S < 0 && (S = 0),
                            S + x + 22 + 36 > Ve.currentWinW && (S = Ve.currentWinW - x - 22 - 36),
                            Ve.currentObj.css({
                                left: S,
                                top: C
                            })
                    } else if (Ve.resize) {
                        let v = nt(g.pageX, g.pageY)
                            , k = v[0] + $("#luckysheet-cell-main").scrollLeft()
                            , b = v[1] + $("#luckysheet-cell-main").scrollTop();
                        if (k < 0 || b < 0)
                            return !1;
                        let w = Ve.resizeXY
                            , x = b - w[1]
                            , C = k - w[0]
                            , S = w[5]
                            , _ = w[3]
                            , T = w[4]
                            , A = w[2]
                            , R = Ve.resize;
                        (R == "lm" || R == "lt" || R == "lb") && (T = k,
                            A = w[2] - C,
                            T > w[2] + w[4] - 60 ? (T = w[2] + w[4] - 60,
                                A = w[2] - (w[2] + w[4] - 60 - w[0])) : T <= 0 && (T = 0,
                                    A = w[2] + w[0])),
                            (R == "rm" || R == "rt" || R == "rb") && (A = w[2] + C,
                                A < 60 ? A = 60 : A >= Ve.currentWinW - w[4] - 22 - 36 && (A = Ve.currentWinW - w[4] - 22 - 36)),
                            (R == "mt" || R == "lt" || R == "rt") && (S = b,
                                _ = w[3] - x,
                                S > w[3] + w[5] - 60 ? (S = w[3] + w[5] - 60,
                                    _ = w[3] - (w[3] + w[5] - 60 - w[1])) : S <= 0 && (S = 0,
                                        _ = w[3] + w[1])),
                            (R == "mb" || R == "lb" || R == "rb") && (_ = w[3] + x,
                                _ < 60 ? _ = 60 : _ >= Ve.currentWinH - w[5] - 42 - 6 && (_ = Ve.currentWinH - w[5] - 42 - 6)),
                            Ve.currentObj.css({
                                width: A,
                                height: _,
                                left: T,
                                top: S
                            })
                    } else
                        formula.rangeResize ? formula.rangeResizeDraging(g, formula.rangeResizeObj, formula.rangeResizexy, formula.rangeResize, formula.rangeResizeWinW, formula.rangeResizeWinH, store.ch_width, store.rh_height) : formula.rangeMove ? formula.rangeMoveDraging(g, formula.rangeMovexy, formula.rangeMoveObj.data("range"), formula.rangeMoveObj, store.sheetBarHeight, store.statisticBarHeight) : store.chart_selection.rangeResize ? store.chart_selection.rangeResizeDraging(g, store.sheetBarHeight, store.statisticBarHeight) : store.chart_selection.rangeMove && store.chart_selection.rangeMoveDraging(g, store.sheetBarHeight, store.statisticBarHeight);
                    store.jfautoscrollTimeout = window.requestAnimationFrame(y)
                };
                store.luckysheet_select_status && (clearTimeout(store.countfuncTimeout),
                    store.countfuncTimeout = setTimeout(function () {
                        wl()
                    }, 500)),
                    store.jfautoscrollTimeout = window.requestAnimationFrame(y)
            }
        }),
            $(document).on("mouseup.luckysheetEvent", function (g) {
                if (settings && settings.hook && settings.hook.sheetMouseup) {
                    let F = nt(g.pageX, g.pageY)
                        , N = F[0] + $("#luckysheet-cell-main").scrollLeft()
                        , D = F[1] + $("#luckysheet-cell-main").scrollTop()
                        , E = wt(D)
                        , P = E[1]
                        , z = E[0]
                        , O = E[2]
                        , V = kt(N)
                        , q = V[1]
                        , Y = V[0]
                        , X = V[2]
                        , ee = be.mergeborer(store.flowdata, O, X);
                    ee && (P = ee.row[1],
                        z = ee.row[0],
                        O = ee.row[2],
                        q = ee.column[1],
                        Y = ee.column[0],
                        X = ee.column[2]);
                    let te = sheetManage.getSheetByIndex()
                        , ce = {
                            functionResizeStatus: formula.functionResizeStatus,
                            horizontalmoveState: !!freeze.horizontalmovestate,
                            verticalmoveState: !!freeze.verticalmovestate,
                            pivotTableMoveState: !!Be && Be.movestate,
                            sheetMoveStatus: store.luckysheet_sheet_move_status,
                            scrollStatus: !!store.luckysheet_scroll_status,
                            selectStatus: !!store.luckysheet_select_status,
                            rowsSelectedStatus: !!store.luckysheet_rows_selected_status,
                            colsSelectedStatus: !!store.luckysheet_cols_selected_status,
                            cellSelectedMove: !!store.luckysheet_cell_selected_move,
                            cellSelectedExtend: !!store.luckysheet_cell_selected_extend,
                            colsChangeSize: !!store.luckysheet_cols_change_size,
                            rowsChangeSize: !!store.luckysheet_rows_change_size,
                            chartMove: !!store.chartparam.luckysheetCurrentChartMove,
                            chartResize: !!store.chartparam.luckysheetCurrentChartResize,
                            rangeResize: !!formula.rangeResize,
                            rangeMove: !!formula.rangeMove
                        }
                        , se = $("#luckysheetTableContent").get(0).getContext("2d");
                    methods.createHookFunction("sheetMouseup", store.flowdata[O][X], {
                        r: O,
                        c: X,
                        start_r: z,
                        start_c: Y,
                        end_r: P,
                        end_c: q
                    }, te, ce, se)
                }
                if (store.luckysheet_select_status && (clearTimeout(store.countfuncTimeout),
                    store.countfuncTimeout = setTimeout(function () {
                        wl()
                    }, 0),
                    be.luckysheetPaintModelOn && (selection.pasteHandlerOfPaintModel(store.luckysheet_copy_save),
                        be.luckysheetPaintSingle && be.cancelPaintModel())),
                    store.luckysheet_select_status = !1,
                    window.cancelAnimationFrame(store.jfautoscrollTimeout),
                    store.luckysheet_scroll_status = !1,
                    $("#luckysheet-cell-selected").find(".luckysheet-cs-fillhandle").css("cursor", "crosshair").end().find(".luckysheet-cs-draghandle").css("cursor", "move"),
                    $("#luckysheet-cell-main, #luckysheetTableContent, #luckysheet-sheettable_0").css("cursor", "default"),
                    store.luckysheet_rows_selected_status = !1,
                    store.luckysheet_cols_selected_status = !1,
                    store.luckysheet_model_move_state = !1,
                    formula.functionResizeStatus && (formula.functionResizeStatus = !1,
                        $("#luckysheet-wa-calculate-size").removeAttr("style")),
                    freeze.horizontalmovestate && (freeze.horizontalmovestate = !1,
                        $("#luckysheet-freezebar-horizontal").removeClass("luckysheet-freezebar-active"),
                        $("#luckysheet-freezebar-horizontal").find(".luckysheet-freezebar-horizontal-handle").css("cursor", "-webkit-grab"),
                        freeze.freezenhorizontaldata[4] <= store.columnHeaderHeight && freeze.cancelFreezenHorizontal(),
                        freeze.createAssistCanvas(),
                        redrawGrid()),
                    freeze.verticalmovestate && (freeze.verticalmovestate = !1,
                        $("#luckysheet-freezebar-vertical").removeClass("luckysheet-freezebar-active"),
                        $("#luckysheet-freezebar-vertical").find(".luckysheet-freezebar-vertical-handle").css("cursor", "-webkit-grab"),
                        freeze.freezenverticaldata[4] <= store.rowHeaderWidth && freeze.cancelFreezenVertical(),
                        freeze.createAssistCanvas(),
                        redrawGrid()),
                    !!Be && Be.movestate && ($("#luckysheet-modal-dialog-slider-pivot-move").remove(),
                        Be.movestate = !1,
                        $("#luckysheet-modal-dialog-pivotTable-list, #luckysheet-modal-dialog-config-filter, #luckysheet-modal-dialog-config-row, #luckysheet-modal-dialog-config-column, #luckysheet-modal-dialog-config-value").css("cursor", "default"),
                        Be.movesave.containerid != "luckysheet-modal-dialog-pivotTable-list" && $(g.target).closest(".luckysheet-modal-dialog-slider-config-list").length == 0 && (Be.movesave.containerid == "luckysheet-modal-dialog-config-value" && Be.resetOrderby(Be.movesave.obj),
                            Be.movesave.obj.remove(),
                            Be.showvaluecolrow(),
                            $("#luckysheet-modal-dialog-pivotTable-list").find(".luckysheet-modal-dialog-slider-list-item").each(function () {
                                $(this).find(".luckysheet-slider-list-item-selected").find("i").remove()
                            }),
                            $("#luckysheet-modal-dialog-config-filter, #luckysheet-modal-dialog-config-row, #luckysheet-modal-dialog-config-column, #luckysheet-modal-dialog-config-value").find(".luckysheet-modal-dialog-slider-config-item").each(function () {
                                let N = $(this).data("index");
                                $("#luckysheet-modal-dialog-pivotTable-list").find(".luckysheet-modal-dialog-slider-list-item").each(function () {
                                    let D = $(this).find(".luckysheet-slider-list-item-selected");
                                    $(this).data("index") == N && D.find("i").length == 0 && D.append('<i class="fa fa-check luckysheet-mousedown-cancel"></i>')
                                })
                            }),
                            Be.refreshPivotTable())),
                    store.luckysheet_sheet_move_status && (store.luckysheet_sheet_move_status = !1,
                        store.luckysheet_sheet_move_data.activeobject.insertBefore($("#luckysheet-sheets-item-clone")),
                        store.luckysheet_sheet_move_data.activeobject.removeAttr("style"),
                        $("#luckysheet-sheets-item-clone").remove(),
                        store.luckysheet_sheet_move_data.cursorobject.css({
                            cursor: "pointer"
                        }),
                        store.luckysheet_sheet_move_data = {},
                        sheetManage.reOrderAllSheet()),
                    clearTimeout(store.chartparam.luckysheetCurrentChartMoveTimeout),
                    store.chartparam.luckysheetCurrentChartMove && (store.chartparam.luckysheetCurrentChartMove = !1,
                        store.chartparam.luckysheetInsertChartTosheetChange)) {
                    var y = store.chartparam.luckysheetCurrentChartMoveObj.css("top")
                        , v = store.chartparam.luckysheetCurrentChartMoveObj.css("left")
                        , k = $("#luckysheet-cell-main").scrollLeft()
                        , b = $("#luckysheet-cell-main").scrollTop()
                        , w = store.chartparam.luckysheetCurrentChartMoveXy[2]
                        , x = store.chartparam.luckysheetCurrentChartMoveXy[3]
                        , C = store.chartparam.luckysheetCurrentChartMoveXy[4]
                        , S = store.chartparam.luckysheetCurrentChartMoveXy[5]
                        , _ = store.chartparam.luckysheetCurrentChartMoveObj.find(".luckysheet-modal-dialog-content").attr("id");
                    store.jfredo.push({
                        type: "moveChart",
                        chart_id: _,
                        sheetIndex: store.currentSheetIndex,
                        myTop: y,
                        myLeft: v,
                        scrollTop: b,
                        scrollLeft: k,
                        x: w,
                        y: x,
                        scrollTop1: S,
                        scrollLeft1: C
                    })
                }
                if (store.chartparam.luckysheetCurrentChartResize && (store.chartparam.luckysheetCurrentChartResize = null,
                    store.chartparam.luckysheetInsertChartTosheetChange)) {
                    var T = store.chartparam.luckysheetCurrentChartResizeObj.height()
                        , A = store.chartparam.luckysheetCurrentChartResizeObj.width()
                        , k = $("#luckysheet-cell-main").scrollLeft()
                        , b = $("#luckysheet-cell-main").scrollTop()
                        , y = store.chartparam.luckysheetCurrentChartMoveObj.css("top")
                        , v = store.chartparam.luckysheetCurrentChartMoveObj.css("left")
                        , _ = store.chartparam.luckysheetCurrentChartResizeObj.find(".luckysheet-modal-dialog-content").attr("id")
                        , R = store.chartparam.luckysheetCurrentChartResizeXy[2]
                        , I = store.chartparam.luckysheetCurrentChartResizeXy[3]
                        , w = store.chartparam.luckysheetCurrentChartResizeXy[4]
                        , x = store.chartparam.luckysheetCurrentChartResizeXy[5]
                        , C = store.chartparam.luckysheetCurrentChartResizeXy[6]
                        , S = store.chartparam.luckysheetCurrentChartResizeXy[7];
                    store.jfredo.push({
                        type: "resizeChart",
                        chart_id: _,
                        sheetIndex: store.currentSheetIndex,
                        myTop: y,
                        myLeft: v,
                        myHeight: T,
                        myWidth: A,
                        scrollTop: b,
                        scrollLeft: k,
                        x: w,
                        y: x,
                        myWidth1: R,
                        myHeight1: I,
                        scrollTop1: S,
                        scrollLeft1: C
                    })
                }
                if (formula.rangeResize && formula.rangeResizeDragged(g, formula.rangeResizeObj, formula.rangeResize, formula.rangeResizexy, formula.rangeResizeWinW, formula.rangeResizeWinH),
                    Re.move && Re.moveImgItem(),
                    Re.resize && Re.resizeImgItem(),
                    Re.cropChange && Re.cropChangeImgItem(),
                    Ve.move) {
                    Ve.move = !1;
                    let F = Ve.currentObj.closest(".luckysheet-postil-show").attr("id")
                        , N = F.split("luckysheet-postil-show_")[1].split("_")[0]
                        , D = F.split("luckysheet-postil-show_")[1].split("_")[1]
                        , E = editor.deepCopyFlowData(store.flowdata)
                        , P = [];
                    E[N][D].ps.left = Ve.currentObj.position().left,
                        E[N][D].ps.top = Ve.currentObj.position().top,
                        E[N][D].ps.value = Ve.currentObj.find(".formulaInputFocus").html().replaceAll("<div>", `
`).replaceAll(/<(.*)>.*?|<(.*) \/>/g, "").trim(),
                        P.push(N + "_" + D),
                        Ve.ref(E, P),
                        $("#" + F).remove(),
                        E[N][D].ps.isshow ? (Ve.buildPs(N, D, E[N][D].ps),
                            $("#" + F).addClass("luckysheet-postil-show-active"),
                            $("#" + F).find(".luckysheet-postil-dialog-resize").show()) : Ve.editPs(N, D)
                }
                if (Ve.resize) {
                    Ve.resize = null;
                    let F = Ve.currentObj.closest(".luckysheet-postil-show").attr("id")
                        , N = F.split("luckysheet-postil-show_")[1].split("_")[0]
                        , D = F.split("luckysheet-postil-show_")[1].split("_")[1]
                        , E = editor.deepCopyFlowData(store.flowdata)
                        , P = [];
                    E[N][D].ps.left = Ve.currentObj.position().left,
                        E[N][D].ps.top = Ve.currentObj.position().top,
                        E[N][D].ps.width = Ve.currentObj.outerWidth(),
                        E[N][D].ps.height = Ve.currentObj.outerHeight(),
                        E[N][D].ps.value = Ve.currentObj.find(".formulaInputFocus").html().replaceAll("<div>", `
`).replaceAll(/<(.*)>.*?|<(.*) \/>/g, "").trim(),
                        P.push(N + "_" + D),
                        Ve.ref(E, P),
                        $("#" + F).remove(),
                        E[N][D].ps.isshow ? (Ve.buildPs(N, D, E[N][D].ps),
                            $("#" + F).addClass("luckysheet-postil-show-active"),
                            $("#" + F).find(".luckysheet-postil-dialog-resize").show()) : Ve.editPs(N, D)
                }
                if (store.luckysheet_rows_change_size) {
                    store.luckysheet_rows_change_size = !1,
                        $("#luckysheet-change-size-line").hide(),
                        $("#luckysheet-rows-change-size").css("opacity", 0),
                        $("#luckysheet-sheettable, #luckysheet-rows-h, #luckysheet-rows-h canvas").css("cursor", "default");
                    let F = nt(g.pageX, g.pageY)
                        , N = $("#luckysheet-rows-h").scrollTop()
                        , D = F[1] + N
                        , E = $(window).height()
                        , P = wt(D)
                        , z = P[1]
                        , O = P[0]
                        , V = P[2]
                        , q = D + 3 - store.luckysheet_rows_change_size_start[0];
                    D + 3 - store.luckysheet_rows_change_size_start[0] < 19 && (q = 19),
                        D >= E - 200 + N && (q = E - 200 - store.luckysheet_rows_change_size_start[0] + N);
                    let Y = lsDeepCopyObject(store.config);
                    Y.rowlen == null && (Y.rowlen = {}),
                        Y.customHeight == null && (Y.customHeight = {}),
                        Y.customHeight[store.luckysheet_rows_change_size_start[1]] = 1;
                    let X = store.luckysheet_rows_change_size_start[1]
                        , ee = !1;
                    store.luckysheet_select_save.length > 0 && store.luckysheet_select_save.filter(ce => ce.row_select).some(ce => (X >= ce.row[0] && X <= ce.row[1] && (ee = !0),
                        ee)),
                        ee ? store.luckysheet_select_save.filter(ce => ce.row_select).forEach(ce => {
                            for (let se = ce.row[0]; se <= ce.row[1]; se++)
                                Y.rowlen[se] = Math.ceil(q / store.zoomRatio)
                        }
                        ) : Y.rowlen[store.luckysheet_rows_change_size_start[1]] = Math.ceil(q / store.zoomRatio);
                    let te = Re.moveChangeSize("row", store.luckysheet_rows_change_size_start[1], q);
                    store.clearjfundo && (store.jfundo.length = 0,
                        store.jfredo.push({
                            type: "resize",
                            ctrlType: "resizeR",
                            sheetIndex: store.currentSheetIndex,
                            config: lsDeepCopyObject(store.config),
                            curconfig: lsDeepCopyObject(Y),
                            images: lsDeepCopyObject(Re.images),
                            curImages: lsDeepCopyObject(te)
                        })),
                        store.config = Y,
                        store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                        server.saveParam("cg", store.currentSheetIndex, Y.rowlen, {
                            k: "rowlen"
                        }),
                        store.luckysheetfile[sheetPosition(store.currentSheetIndex)].images = te,
                        server.saveParam("all", store.currentSheetIndex, te, {
                            k: "images"
                        }),
                        Re.images = te,
                        Re.allImagesShow(),
                        Ct(store.flowdata.length, null)
                }
                if (store.luckysheet_cols_change_size) {
                    store.luckysheet_cols_change_size = !1,
                        $("#luckysheet-change-size-line").hide(),
                        $("#luckysheet-cols-change-size").css("opacity", 0),
                        $("#luckysheet-sheettable, #luckysheet-cols-h-c, .luckysheet-cols-h-cells, .luckysheet-cols-h-cells canvas").css("cursor", "default");
                    let F = nt(g.pageX, g.pageY)
                        , N = $("#luckysheet-cols-h-c").scrollLeft()
                        , D = F[0] + N
                        , E = $(window).width()
                        , P = store.visibledatarow.length - 1
                        , z = store.visibledatarow[P]
                        , O = 0
                        , V = kt(D)
                        , q = V[1]
                        , Y = V[0]
                        , X = V[2]
                        , ee = D + 3 - store.luckysheet_cols_change_size_start[0]
                        , te = store.defaultcollen;
                    if (store.config.columnlen != null && store.config.columnlen[store.luckysheet_cols_change_size_start[1]] != null && (te = store.config.columnlen[store.luckysheet_cols_change_size_start[1]]),
                        Math.abs(ee - te) < 3)
                        return;
                    D + 3 - store.luckysheet_cols_change_size_start[0] < 30 && (ee = 30),
                        D >= E - 100 + N && (ee = E - 100 - store.luckysheet_cols_change_size_start[0] + N);
                    let ce = lsDeepCopyObject(store.config);
                    ce.columnlen == null && (ce.columnlen = {}),
                        ce.customWidth == null && (ce.customWidth = {}),
                        ce.customWidth[store.luckysheet_cols_change_size_start[1]] = 1;
                    let se = store.luckysheet_cols_change_size_start[1]
                        , ie = !1;
                    store.luckysheet_select_save.length > 0 && store.luckysheet_select_save.filter(he => he.column_select).some(he => (se >= he.column[0] && se <= he.column[1] && (ie = !0),
                        ie)),
                        ie ? store.luckysheet_select_save.filter(he => he.column_select).forEach(he => {
                            for (let J = he.column[0]; J <= he.column[1]; J++)
                                ce.columnlen[J] = Math.ceil(ee / store.zoomRatio)
                        }
                        ) : ce.columnlen[store.luckysheet_cols_change_size_start[1]] = Math.ceil(ee / store.zoomRatio);
                    let ue = Re.moveChangeSize("column", store.luckysheet_cols_change_size_start[1], ee);
                    store.clearjfundo && (store.jfundo.length = 0,
                        store.jfredo.push({
                            type: "resize",
                            ctrlType: "resizeC",
                            sheetIndex: store.currentSheetIndex,
                            config: lsDeepCopyObject(store.config),
                            curconfig: lsDeepCopyObject(ce),
                            images: lsDeepCopyObject(Re.images),
                            curImages: lsDeepCopyObject(ue)
                        })),
                        store.config = ce,
                        store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                        server.saveParam("cg", store.currentSheetIndex, ce.columnlen, {
                            k: "columnlen"
                        }),
                        store.luckysheetfile[sheetPosition(store.currentSheetIndex)].images = ue,
                        server.saveParam("all", store.currentSheetIndex, ue, {
                            k: "images"
                        }),
                        Re.images = ue,
                        Re.allImagesShow(),
                        Ct(null, store.flowdata[0].length),
                        setTimeout(function () {
                            redrawGrid()
                        }, 1)
                }
                if (formula.rangeMove && formula.rangeMoveDragged(formula.rangeMoveObj),
                    store.luckysheet_cell_selected_move) {
                    $("#luckysheet-cell-selected-move").hide(),
                        store.luckysheet_cell_selected_move = !1;
                    let F = nt(g.pageX, g.pageY);
                    if (!gr(store.luckysheet_select_save, store.currentSheetIndex))
                        return;
                    let N = $("#luckysheet-cell-main").scrollLeft()
                        , D = $("#luckysheet-cell-main").scrollTop()
                        , E = F[0] + N
                        , P = F[1] + D
                        , z = $(window).height() + D - store.sheetBarHeight - store.statisticBarHeight
                        , O = $(window).width() + N
                        , V = wt(P)[2]
                        , q = kt(E)[2]
                        , Y = store.luckysheet_cell_selected_move_index[0]
                        , X = store.luckysheet_cell_selected_move_index[1];
                    if (V == Y && q == X)
                        return;
                    let ee = editor.deepCopyFlowData(store.flowdata)
                        , te = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                        , ce = getDataBySelection(te)
                        , se = lsDeepCopyObject(store.config);
                    if (se.merge == null && (se.merge = {}),
                        se.rowlen == null && (se.rowlen = {}),
                        Dt(se, te.row[0], te.row[1], te.column[0], te.column[1])) {
                        de() ? alert(l.noMerge) : tooltip.info('<i class="fa fa-exclamation-triangle"></i>', l.noMerge);
                        return
                    }
                    let ie = te.row[0] - Y + V
                        , ue = te.row[1] - Y + V
                        , he = te.column[0] - X + q
                        , J = te.column[1] - X + q;
                    if (!gr([{
                        row: [ie, ue],
                        column: [he, J]
                    }], store.currentSheetIndex))
                        return;
                    if ((ie < 0 || P < 0) && (ie = 0,
                        ue = te.row[1] - te.row[0]),
                        (he < 0 || E < 0) && (he = 0,
                            J = te.column[1] - te.column[0]),
                        (ue >= store.visibledatarow[store.visibledatarow.length - 1] || P > z) && (ie = store.visibledatarow.length - 1 - te.row[1] + te.row[0],
                            ue = store.visibledatarow.length - 1),
                        (J >= store.visibledatacolumn[store.visibledatacolumn.length - 1] || E > O) && (he = store.visibledatacolumn.length - 1 - te.column[1] + te.column[0],
                            J = store.visibledatacolumn.length - 1),
                        Dt(se, ie, ue, he, J)) {
                        de() ? alert(l.noMerge) : tooltip.info('<i class="fa fa-exclamation-triangle"></i>', l.noMerge);
                        return
                    }
                    let G = Ur(store.currentSheetIndex)
                        , le = null;
                    for (let _e = te.row[0]; _e <= te.row[1]; _e++) {
                        _e in se.rowlen && (le = !0);
                        for (let Pe = te.column[0]; Pe <= te.column[1]; Pe++) {
                            let Ue = ee[_e][Pe];
                            typeOf(Ue) == "object" && "mc" in Ue && Ue.mc.r + "_" + Ue.mc.c in se.merge && delete se.merge[Ue.mc.r + "_" + Ue.mc.c],
                                ee[_e][Pe] = null
                        }
                    }
                    if (se.borderInfo && se.borderInfo.length > 0) {
                        let _e = [];
                        for (let Pe = 0; Pe < se.borderInfo.length; Pe++) {
                            let Ue = se.borderInfo[Pe].rangeType;
                            if (Ue == "range") {
                                let ze = se.borderInfo[Pe].range
                                    , et = [];
                                for (let gt = 0; gt < ze.length; gt++)
                                    et = et.concat($e.CFSplitRange(ze[gt], {
                                        row: te.row,
                                        column: te.column
                                    }, {
                                        row: [ie, ue],
                                        column: [he, J]
                                    }, "restPart"));
                                se.borderInfo[Pe].range = et,
                                    _e.push(se.borderInfo[Pe])
                            } else if (Ue == "cell") {
                                let ze = se.borderInfo[Pe].value.row_index
                                    , et = se.borderInfo[Pe].value.col_index;
                                ze >= te.row[0] && ze <= te.row[1] && et >= te.column[0] && et <= te.column[1] || _e.push(se.borderInfo[Pe])
                            }
                        }
                        se.borderInfo = _e
                    }
                    let pe = {};
                    for (let _e = 0; _e < ce.length; _e++)
                        for (let Pe = 0; Pe < ce[0].length; Pe++) {
                            if (G[_e + te.row[0] + "_" + (Pe + te.column[0])]) {
                                let ze = {
                                    rangeType: "cell",
                                    value: {
                                        row_index: _e + ie,
                                        col_index: Pe + he,
                                        l: G[_e + te.row[0] + "_" + (Pe + te.column[0])].l,
                                        r: G[_e + te.row[0] + "_" + (Pe + te.column[0])].r,
                                        t: G[_e + te.row[0] + "_" + (Pe + te.column[0])].t,
                                        b: G[_e + te.row[0] + "_" + (Pe + te.column[0])].b
                                    }
                                };
                                se.borderInfo == null && (se.borderInfo = []),
                                    se.borderInfo.push(ze)
                            }
                            let Ue = "";
                            if (ce[_e] != null && ce[_e][Pe] != null && (Ue = ce[_e][Pe]),
                                typeOf(Ue) == "object" && "mc" in Ue) {
                                let ze = lsDeepCopyObject(Ue.mc);
                                "rs" in Ue.mc ? (pe[ze.r + "_" + ze.c] = [_e + ie, Pe + he],
                                    Ue.mc.r = _e + ie,
                                    Ue.mc.c = Pe + he,
                                    se.merge[_e + ie + "_" + (Pe + he)] = Ue.mc) : (Ue.mc.r = pe[ze.r + "_" + ze.c][0],
                                        Ue.mc.c = pe[ze.r + "_" + ze.c][1])
                            }
                            ee[_e + ie][Pe + he] = Ue
                        }
                    le && (se = yl(ee, te.row[0], te.row[1], se),
                        se = yl(ee, ie, ue, se));
                    let oe = lsDeepCopyArray(store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save);
                    if (oe != null && oe.length > 0)
                        for (let _e = 0; _e < oe.length; _e++) {
                            let Pe = oe[_e].cellrange
                                , Ue = [];
                            for (let ze = 0; ze < Pe.length; ze++) {
                                let et = $e.CFSplitRange(Pe[ze], {
                                    row: te.row,
                                    column: te.column
                                }, {
                                    row: [ie, ue],
                                    column: [he, J]
                                }, "allPart");
                                Ue = Ue.concat(et)
                            }
                            oe[_e].cellrange = Ue
                        }
                    let Fe;
                    store.luckysheet_select_save[0].row_focus == store.luckysheet_select_save[0].row[0] ? Fe = ie : Fe = ue;
                    let ae;
                    store.luckysheet_select_save[0].column_focus == store.luckysheet_select_save[0].column[0] ? ae = he : ae = J;
                    let Ne = [];
                    Ne.push({
                        row: te.row,
                        column: te.column
                    }),
                        Ne.push({
                            row: [ie, ue],
                            column: [he, J]
                        }),
                        te.row = [ie, ue],
                        te.column = [he, J],
                        te.row_focus = Fe,
                        te.column_focus = ae,
                        refreshGrid(ee, Ne, {
                            cfg: se,
                            RowlChange: le,
                            cdformat: oe
                        }),
                        showSelectionHighlight(),
                        $("#luckysheet-sheettable").css("cursor", "default"),
                        clearTimeout(store.countfuncTimeout),
                        store.countfuncTimeout = setTimeout(function () {
                            wl()
                        }, 500)
                }
                if (store.chart_selection.rangeMove && store.chart_selection.rangeMoveDragged(),
                    store.chart_selection.rangeResize && store.chart_selection.rangeResizeDragged(),
                    store.luckysheet_cell_selected_extend) {
                    if (store.luckysheet_cell_selected_extend = !1,
                        $("#luckysheet-cell-selected-extend").hide(),
                        !gr(store.luckysheet_select_save, store.currentSheetIndex))
                        return;
                    let F = nt(g.pageX, g.pageY)
                        , N = $("#luckysheet-cell-main").scrollLeft()
                        , D = $("#luckysheet-cell-main").scrollTop()
                        , E = F[0] + N - 5
                        , P = F[1] + D - 5
                        , z = $(window).height() + D - store.sheetBarHeight - store.statisticBarHeight
                        , O = $(window).width() + N
                        , V = wt(P)
                        , q = V[1]
                        , Y = V[0]
                        , X = V[2]
                        , ee = kt(E)
                        , te = ee[1]
                        , ce = ee[0]
                        , se = ee[2]
                        , ie = store.luckysheet_cell_selected_extend_index[0]
                        , ue = store.luckysheet_cell_selected_extend_index[1]
                        , he = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                        , J = he.row[0]
                        , G = he.row[1]
                        , le = he.column[0]
                        , pe = he.column[1];
                    (J < 0 || P < 0) && (J = 0,
                        G = he.row[1] - he.row[0]),
                        (le < 0 || E < 0) && (le = 0,
                            pe = he.column[1] - he.column[0]),
                        (G >= store.visibledatarow[store.visibledatarow.length - 1] || P > z) && (J = store.visibledatarow.length - 1 - he.row[1] + he.row[0],
                            G = store.visibledatarow.length - 1),
                        (pe >= store.visibledatacolumn[store.visibledatacolumn.length - 1] || E > O) && (le = store.visibledatacolumn.length - 1 - he.column[1] + he.column[0],
                            pe = store.visibledatacolumn.length - 1),
                        dropCell.copyRange = {
                            row: lsDeepCopyArray(he.row),
                            column: lsDeepCopyArray(he.column)
                        };
                    let oe = dropCell.typeItemHide();
                    if (!oe[0] && !oe[1] && !oe[2] && !oe[3] && !oe[4] && !oe[5] && !oe[6] ? dropCell.applyType = "0" : dropCell.applyType = "1",
                        Math.abs(ie - X) > Math.abs(ue - se)) {
                        if (X >= J && X <= G)
                            return;
                        if (store.luckysheet_select_save[0].top_move >= Y) {
                            if (dropCell.applyRange = {
                                row: [X, he.row[0] - 1],
                                column: he.column
                            },
                                dropCell.direction = "up",
                                J -= he.row[0] - X,
                                Be.isPivotRange(J, pe)) {
                                tooltip.info(l.affectPivot, "");
                                return
                            }
                        } else if (dropCell.applyRange = {
                            row: [he.row[1] + 1, X],
                            column: he.column
                        },
                            dropCell.direction = "down",
                            G += X - he.row[1],
                            Be.isPivotRange(G, pe)) {
                            tooltip.info(l.affectPivot, "");
                            return
                        }
                    } else {
                        if (se >= le && se <= pe)
                            return;
                        if (store.luckysheet_select_save[0].left_move >= ce) {
                            if (dropCell.applyRange = {
                                row: he.row,
                                column: [se, he.column[0] - 1]
                            },
                                dropCell.direction = "left",
                                le -= he.column[0] - se,
                                Be.isPivotRange(G, le)) {
                                tooltip.info(l.affectPivot, "");
                                return
                            }
                        } else if (dropCell.applyRange = {
                            row: he.row,
                            column: [he.column[1] + 1, se]
                        },
                            dropCell.direction = "right",
                            pe += se - he.column[1],
                            Be.isPivotRange(G, pe)) {
                            tooltip.info(l.affectPivot, "");
                            return
                        }
                    }
                    if (store.config.merge != null) {
                        let Fe = !1;
                        for (let ae = he.row[0]; ae <= he.row[1]; ae++)
                            for (let Ne = he.column[0]; Ne <= he.column[1]; Ne++) {
                                let qe = store.flowdata[ae][Ne];
                                if (qe != null && qe.mc != null) {
                                    Fe = !0;
                                    break
                                }
                            }
                        if (Fe) {
                            de() ? alert(l.noMerge) : tooltip.info(l.noMerge, "");
                            return
                        }
                        for (let ae = J; ae <= G; ae++)
                            for (let Ne = le; Ne <= pe; Ne++) {
                                let qe = store.flowdata[ae][Ne];
                                if (qe != null && qe.mc != null) {
                                    Fe = !0;
                                    break
                                }
                            }
                        if (Fe) {
                            de() ? alert(l.noMerge) : tooltip.info(l.noMerge, "");
                            return
                        }
                    }
                    he.row = [J, G],
                        he.column = [le, pe],
                        dropCell.update(),
                        dropCell.createIcon(),
                        $("#luckysheet-cell-selected-move").hide(),
                        $("#luckysheet-sheettable").css("cursor", "default"),
                        clearTimeout(store.countfuncTimeout),
                        store.countfuncTimeout = setTimeout(function () {
                            wl()
                        }, 500)
                }
            }),
            $(".luckysheet-grid-container, #luckysheet-rightclick-menu").on("contextmenu", function (g) {
                g.preventDefault()
            }),
            $("#luckysheet-cell-main div.luckysheet-cs-draghandle").mousedown(function (g) {
                if (de() || store.allowEdit === !1)
                    return;
                $("#luckysheet-cell-selected").find(".luckysheet-cs-fillhandle").css("cursor", "move").end().find(".luckysheet-cs-draghandle").css("cursor", "move"),
                    $("#luckysheet-cell-main, #luckysheetTableContent, #luckysheet-sheettable_0").css("cursor", "move"),
                    store.luckysheet_cell_selected_move = !0,
                    store.luckysheet_scroll_status = !0;
                let y = nt(g.pageX, g.pageY)
                    , v = y[0] + $("#luckysheet-cell-main").scrollLeft()
                    , k = y[1] + $("#luckysheet-cell-main").scrollTop()
                    , b = wt(k)
                    , w = b[0]
                    , x = b[1]
                    , C = b[2]
                    , S = kt(v)
                    , _ = S[0]
                    , T = S[1]
                    , A = S[2];
                store.luckysheet_cell_selected_move_index = [C, A],
                    $("#luckysheet-cell-selected-move").css({
                        left: _,
                        width: T - _ - 1,
                        top: w,
                        height: x - w - 1,
                        display: "block"
                    }),
                    g.stopPropagation()
            }),
            $("#luckysheet-cell-main div.luckysheet-cs-fillhandle").mousedown(function (g) {
                de() || store.allowEdit === !1 || ($("#luckysheet-cell-selected").find(".luckysheet-cs-fillhandle").css("cursor", "crosshair").end().find(".luckysheet-cs-draghandle").css("cursor", "crosshair"),
                    $("#luckysheet-cell-main, #luckysheetTableContent, #luckysheet-sheettable_0").css("cursor", "crosshair"),
                    store.luckysheet_cell_selected_extend_time = setTimeout(function () {
                        store.luckysheet_cell_selected_extend = !0,
                            store.luckysheet_scroll_status = !0;
                        let y = nt(g.pageX, g.pageY)
                            , v = y[0] + $("#luckysheet-cell-main").scrollLeft() - 5
                            , k = y[1] + $("#luckysheet-cell-main").scrollTop() - 5
                            , b = wt(k)
                            , w = b[0]
                            , x = b[1]
                            , C = b[2]
                            , S = kt(v)
                            , _ = S[0]
                            , T = S[1]
                            , A = S[2];
                        store.luckysheet_cell_selected_extend_index = [C, A],
                            $("#luckysheet-cell-selected-extend").css({
                                left: _,
                                width: T - _ - 1,
                                top: w,
                                height: x - w - 1,
                                display: "block"
                            })
                    }, 100),
                    g.stopPropagation())
            }).click(function () {
                clearTimeout(store.luckysheet_cell_selected_extend_time),
                    event.stopPropagation()
            }).dblclick(function () {
                let g = store.luckysheet_select_save[0]
                    , y = g.row[0]
                    , v = g.row[1]
                    , k = g.column[0]
                    , b = g.column[1];
                if (Be.isPivotRange(y, k))
                    return;
                let w = !1
                    , x = 0;
                for (let S = v + 1; S < store.flowdata.length; S++)
                    if (k - 1 >= 0 && b + 1 < store.flowdata[0].length) {
                        let _ = store.flowdata[S][k - 1]
                            , T = store.flowdata[S][b + 1];
                        if (S == v + 1)
                            if ((_ == null || isRealNull(_.v)) && (T == null || isRealNull(T.v))) {
                                w = !1;
                                break
                            } else
                                w = !0,
                                    x++;
                        else {
                            if ((_ == null || isRealNull(_.v)) && (T == null || isRealNull(T.v)))
                                break;
                            x++
                        }
                    } else if (k - 1 >= 0) {
                        let _ = store.flowdata[S][k - 1];
                        if (S == v + 1)
                            if (_ == null || isRealNull(_.v)) {
                                w = !1;
                                break
                            } else
                                w = !0,
                                    x++;
                        else {
                            if (_ == null || isRealNull(_.v))
                                break;
                            x++
                        }
                    } else if (b + 1 < store.flowdata[0].length) {
                        let _ = store.flowdata[S][b + 1];
                        if (S == v + 1)
                            if (_ == null || isRealNull(_.v)) {
                                w = !1;
                                break
                            } else
                                w = !0,
                                    x++;
                        else {
                            if (_ == null || isRealNull(_.v))
                                break;
                            x++
                        }
                    }
                if (!w || x == 0) {
                    event.stopPropagation();
                    return
                }
                dropCell.copyRange = {
                    row: [y, v],
                    column: [k, b]
                };
                let C = dropCell.typeItemHide();
                !C[0] && !C[1] && !C[2] && !C[3] && !C[4] && !C[5] && !C[6] ? dropCell.applyType = "0" : dropCell.applyType = "1",
                    dropCell.applyRange = {
                        row: [v + 1, v + x],
                        column: [k, b]
                    },
                    dropCell.direction = "down",
                    store.luckysheet_select_save = [{
                        row: [y, v + x],
                        column: [k, b]
                    }],
                    dropCell.update(),
                    dropCell.createIcon(),
                    $("#luckysheet-cell-selected-move").hide(),
                    $("#luckysheet-sheettable").css("cursor", "default"),
                    clearTimeout(store.countfuncTimeout),
                    store.countfuncTimeout = setTimeout(function () {
                        wl()
                    }, 500),
                    event.stopPropagation()
            }),
            $("#luckysheet-bottom-add-row, #luckysheet-bottom-add-row-input, #luckysheet-bottom-return-top").on("mousedown dblclick mouseup", function (g) {
                g.stopPropagation()
            }),
            $("#luckysheet-bottom-add-row").on("click", function (g) {
                $("#luckysheet-rightclick-menu").hide(),
                    rt();
                let y = $(this)
                    , v = $("#luckysheet-bottom-add-row-input").val();
                if (v == "" && (v = settings.addRowCount || 100),
                    isNaN(parseInt(v))) {
                    de() ? alert(a.tipInputNumber) : tooltip.info("error", a.tipInputNumber);
                    return
                }
                if (v = parseInt(v),
                    v < 1 || v > 100) {
                    de() ? alert(a.tipInputNumberLimit) : tooltip.info("error", a.tipInputNumberLimit);
                    return
                }
                Sr("row", store.flowdata.length - 1, v)
            }),
            $("#luckysheet-bottom-return-top").on("click", function (g) {
                $("#luckysheet-scrollbar-y").scrollTop(0)
            }),
            $("#luckysheet-copy-btn, #luckysheet-cols-copy-btn, #luckysheet-paste-btn-title").click(function (g) {
                if ($(this).parent().hide(),
                    store.config.merge != null) {
                    let v = !1;
                    for (let k = 0; k < store.luckysheet_select_save.length; k++) {
                        let b = store.luckysheet_select_save[k].row[0]
                            , w = store.luckysheet_select_save[k].row[1]
                            , x = store.luckysheet_select_save[k].column[0]
                            , C = store.luckysheet_select_save[k].column[1];
                        if (v = Dt(store.config, b, w, x, C),
                            v)
                            break
                    }
                    if (v) {
                        de() ? alert(l.noPartMerge) : tooltip.info(l.noPartMerge, "");
                        return
                    }
                }
                let y = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save;
                if (store.luckysheet_select_save.length > 1 && y != null && y.length > 0) {
                    let v = !1
                        , k = $e.getComputeMap();
                    e: for (let b = 0; b < store.luckysheet_select_save.length && !v; b++) {
                        let w = store.luckysheet_select_save[b].row[0]
                            , x = store.luckysheet_select_save[b].row[1]
                            , C = store.luckysheet_select_save[b].column[0]
                            , S = store.luckysheet_select_save[b].column[1];
                        for (let _ = w; _ <= x; _++)
                            for (let T = C; T <= S; T++)
                                if ($e.checksCF(_, T, k) != null) {
                                    v = !0;
                                    continue e
                                }
                    }
                    if (v) {
                        de() ? alert(l.noMulti) : tooltip.info(l.noMulti, "");
                        return
                    }
                }
                if (store.luckysheet_select_save.length > 1) {
                    let v = !0
                        , k = store.luckysheet_select_save[0].row[0]
                        , b = store.luckysheet_select_save[0].row[1]
                        , w = !0
                        , x = store.luckysheet_select_save[0].column[0]
                        , C = store.luckysheet_select_save[0].column[1];
                    for (let S = 1; S < store.luckysheet_select_save.length; S++)
                        (store.luckysheet_select_save[S].row[0] != k || store.luckysheet_select_save[S].row[1] != b) && (v = !1),
                            (store.luckysheet_select_save[S].column[0] != x || store.luckysheet_select_save[S].column[1] != C) && (w = !1);
                    if (!v && !w || Yr()) {
                        de() ? alert(l.noMulti) : tooltip.info(l.noMulti, "");
                        return
                    }
                }
                selection.copy(g)
            }),
            $("#luckysheet-copy-paste, #luckysheet-cols-paste-btn, #luckysheet-paste-btn-title").click(function (g) {
                selection.paste(g, "btn"),
                    $(this).parent().hide()
            }),
            $("#luckysheet-paste-values").click(function (g) {
                selection.pasteValue(g, "btn"),
                    $(this).parent().hide()

            }),
            $("#luckysheet-chart-btn-title").click(function () {
                Sc()
            }),
            $("#luckysheetdatavisual").click(function () {
                Sc(),
                    $("#luckysheet-rightclick-menu").hide()
            }),
            $("#luckysheet-pivot-btn-title").click(function (g) {
                !It(store.currentSheetIndex, "usePivotTablereports") || Be.createPivotTable(g)
            }),
            $("#luckysheet-chart-btn-screenshot").click(function () {
                let g = t.screenshot;
                if (store.luckysheet_select_save.length == 0) {
                    de() ? alert(g.screenshotTipNoSelection) : tooltip.info(g.screenshotTipTitle, g.screenshotTipNoSelection);
                    return
                }
                if (store.luckysheet_select_save.length > 1) {
                    de() ? alert(g.screenshotTipHasMulti) : tooltip.info(g.screenshotTipTitle, g.screenshotTipHasMulti);
                    return
                }
                if (store.config.merge != null) {
                    let F = !1;
                    for (let N = 0; N < store.luckysheet_select_save.length; N++) {
                        let D = store.luckysheet_select_save[N].row[0]
                            , E = store.luckysheet_select_save[N].row[1]
                            , P = store.luckysheet_select_save[N].column[0]
                            , z = store.luckysheet_select_save[N].column[1];
                        if (F = Dt(store.config, D, E, P, z),
                            F)
                            break
                    }
                    if (F) {
                        de() ? alert(g.screenshotTipHasMerge) : tooltip.info(g.screenshotTipTitle, g.screenshotTipHasMerge);
                        return
                    }
                }
                let y = store.luckysheet_select_save[0].row[0], v = store.luckysheet_select_save[0].row[1], k = store.luckysheet_select_save[0].column[0], b = store.luckysheet_select_save[0].column[1], w, x;
                y - 1 < 0 ? (w = 0,
                    x = store.visibledatarow[v]) : (w = store.visibledatarow[y - 1],
                        x = store.visibledatarow[v] - store.visibledatarow[y - 1]);
                let C, S;
                k - 1 < 0 ? (C = 0,
                    S = store.visibledatacolumn[b]) : (C = store.visibledatacolumn[k - 1],
                        S = store.visibledatacolumn[b] - store.visibledatacolumn[k - 1]);
                let _ = $("<canvas>").attr({
                    width: Math.ceil(S * store.devicePixelRatio),
                    height: Math.ceil(x * store.devicePixelRatio)
                }).css({
                    width: S,
                    height: x
                });
                Vl(C, w, S, x, 1, 1, null, null, _);
                let T = _.get(0).getContext("2d");
                T.beginPath(),
                    T.moveTo(0, 0),
                    T.lineTo(0, store.devicePixelRatio * x),
                    T.lineWidth = store.devicePixelRatio * 2,
                    T.strokeStyle = pl.strokeStyle,
                    T.stroke(),
                    T.closePath(),
                    T.beginPath(),
                    T.moveTo(0, 0),
                    T.lineTo(store.devicePixelRatio * S, 0),
                    T.lineWidth = store.devicePixelRatio * 2,
                    T.strokeStyle = pl.strokeStyle,
                    T.stroke(),
                    T.closePath();
                let A = new Image
                    , R = _.get(0).toDataURL("image/png");
                A.src = R,
                    S > x ? A.style.width = "100%" : A.style.height = "100%";
                let I = $(window).height() - 200;
                tooltip.screenshot(g.screenshotTipSuccess, '<div id="luckysheet-confirm-screenshot-save" style="height:' + I + 'px;overflow:auto;"></div>', R),
                    $("#luckysheet-confirm-screenshot-save").append(A),
                    _.remove()
            }),
            $(document).on("click.luckysheetEvent", "a.download", function () {
                let g = $("#luckysheet-confirm-screenshot-save img").attr("src")
                    , y = t.screenshot
                    , v = atob(g.split(",")[1])
                    , k = v.length
                    , b = new Uint8Array(k);
                for (let S = 0; S < k; S++)
                    b[S] = v.charCodeAt(S);
                let w = new Blob([b])
                    , x = document.createElement("a");
                x.setAttribute("href", URL.createObjectURL(w)),
                    x.setAttribute("download", y.screenshotImageName + ".png"),
                    x.style.display = "none",
                    document.body.appendChild(x),
                    x.click();
                let C;
                x.addEventListener("click", C = function () {
                    requestAnimationFrame(function () {
                        URL.revokeObjectURL(x.href)
                    }),
                        x.removeAttribute("href"),
                        x.removeEventListener("click", C)
                }
                ),
                    document.body.removeChild(x)
            }),
            $("#luckysheet-splitColumn-btn-title").click(function () {
                if (!qr(store.currentSheetIndex) || store.luckysheet_select_save == null || store.luckysheet_select_save.length == 0)
                    return;
                let g = t.splitText;
                if (store.luckysheet_select_save.length > 1) {
                    tooltip.info(g.tipNoMulti, "");
                    return
                }
                if (store.luckysheet_select_save[0].column[0] != store.luckysheet_select_save[0].column[1]) {
                    tooltip.info(g.tipNoMultiColumn, "");
                    return
                }
                eu.createDialog(),
                    eu.init()
            }),
            $("#luckysheet-insertImg-btn-title").click(function () {
                if (!Fl()) {
                    tooltip.info("", getLocale().pivotTable.errorNotAllowEdit);
                    return
                }
                !It(store.currentSheetIndex, "editObjects") || $("#luckysheet-imgUpload").click()
            }),
            $("#luckysheetInsertImage").click(function () {
                !It(store.currentSheetIndex, "editObjects") || ($("#luckysheet-imgUpload").click(),
                    $("#luckysheet-rightclick-menu").hide())
            }),
            $("#luckysheet-imgUpload").click(function (g) {
                g.stopPropagation()
            }),
            $("#luckysheet-imgUpload").on("change", function (g) {
                if (!It(store.currentSheetIndex, "editObjects", !1))
                    return;
                let y = g.currentTarget.files[0];
                Re.insertImg(y)
            }),
            $("#luckysheet-insertLink-btn-title").click(function () {
                Fl() || tooltip.info("", getLocale().pivotTable.errorNotAllowEdit),
                    !!qr(store.currentSheetIndex) && (Cl.createDialog(),
                        Cl.init())
            }),
            $("#luckysheetInsertLink").click(function () {
                $("#luckysheet-insertLink-btn-title").click(),
                    $("#luckysheet-rightclick-menu").hide()
            }),
            $("#luckysheet-dataVerification-btn-title").click(function () {
                !qr(store.currentSheetIndex) || store.luckysheet_select_save == null || store.luckysheet_select_save.length == 0 || (dataVerificationCtrl.createDialog(),
                    dataVerificationCtrl.init())
            }),
            $("#luckysheetDataVerification").click(function () {
                $("#luckysheet-dataVerification-btn-title").click(),
                    $("#luckysheet-rightclick-menu").hide()
            }),
            $("#luckysheetCellFormatRightClickMenu").click(function () {
                pm()
            }),
            $("#luckysheet-freezen-btn-horizontal").click(function () {
                $.trim($(this).text()) == getLocale().freezen.freezenCancel ? (freeze.saveFrozen("freezenCancel"),
                    freeze.freezenverticaldata != null && (freeze.cancelFreezenVertical(),
                        freeze.createAssistCanvas(),
                        redrawGrid()),
                    freeze.freezenhorizontaldata != null && (freeze.cancelFreezenHorizontal(),
                        freeze.createAssistCanvas(),
                        redrawGrid()),
                    freeze.scrollAdapt(),
                    $("#luckysheet-icon-freezen-menu-menuButton").find(".fa.fa-check").remove()) : (freeze.saveFrozen("freezenRow"),
                        freeze.freezenverticaldata != null && (freeze.cancelFreezenVertical(),
                            freeze.createAssistCanvas(),
                            redrawGrid()),
                        freeze.freezenhorizontaldata == null && (freeze.createFreezenHorizontal(),
                            freeze.createAssistCanvas()))
            }),
            $("#luckysheet-freezen-btn-vertical").click(function () {
                freeze.freezenverticaldata != null ? (freeze.saveFrozen("freezenCancel"),
                    freeze.cancelFreezenVertical(),
                    redrawGrid()) : (freeze.saveFrozen("freezenColumn"),
                        freeze.createFreezenVertical()),
                    freeze.createAssistCanvas()
            }),
            $("#luckysheet-rightclick-menu input").on("keydown", function (g) {
                g.stopPropagation()
            }),
            $("#luckysheet-modal-dialog-mask").on("click dbclick mousedown mousemove mouseup", function (g) {
                g.stopPropagation(),
                    g.preventDefault()
            }),
            $("#luckysheet-exportXlsx-btn-title").click(function () {
                var y;
                let g = store.plugins.find(v => v.name === "exportXlsx");
                if (g) {
                    let v = (y = g == null ? void 0 : g.config) == null ? void 0 : y.url;
                    v && km(v, null, () => {
                        tooltip.info(t.exportXlsx.serverError, "")
                    }
                    )
                } else
                    tooltip.info(t.exportXlsx.notice, "")
            });
        let d = function () {
            (document.hidden || document.webkitHidden || document.msHidden) && (store.iscopyself = !1)
        };
        $(document).on("visibilitychange.luckysheetEvent webkitvisibilitychange.luckysheetEvent msvisibilitychange.luckysheetEvent", d).on("mouseleave.luckysheetEvent", function () {
            store.iscopyself = !1
        }).on("mousedown.luckysheetEvent", function (g) {
            Ve.removeActivePs(),
                _r(g),
                $(g.target).closest("#luckysheet-wa-editor").length > 0 && parseInt($("#luckysheet-input-box").css("top")) > 0 && (formula.updatecell(store.luckysheetCellUpdate[0], store.luckysheetCellUpdate[1]),
                    qt("down", 0, "rangeOfSelect"))
        }),
            $("#luckysheet-left-top").click(function (g) {
                !Ii(store.currentSheetIndex) || ($("#luckysheet-wa-functionbox-confirm").click(),
                    store.luckysheet_select_status = !1,
                    store.luckysheet_select_save = [{
                        row: [0, store.flowdata.length - 1],
                        column: [0, store.flowdata[0].length - 1],
                        row_focus: 0,
                        column_focus: 0,
                        row_select: !0,
                        column_select: !0
                    }],
                    showSelectionHighlight(),
                    clearTimeout(store.countfuncTimeout),
                    store.countfuncTimeout = setTimeout(function () {
                        wl()
                    }, 500),
                    server.saveParam("mv", store.currentSheetIndex, store.luckysheet_select_save),
                    g.stopPropagation())
            }),
            $("#luckysheet-icon-undo").click(function (g) {
                $(this).hasClass("disabled") || _n.redo(g)
            }),
            $("#luckysheet-icon-redo").click(function (g) {
                $(this).hasClass("disabled") || _n.undo(g)
            }),
            $(document).on("mousedown.luckysheetEvent", "div.luckysheet-modal-dialog", function (g) {
                if (!$(g.target).is(".luckysheet-modal-dialog"))
                    return;
                store.luckysheet_model_move_state = !0,
                    store.luckysheet_model_move_obj = $(g.currentTarget);
                let y = store.luckysheet_model_move_obj.offset();
                store.luckysheet_model_xy = [g.pageX - y.left, g.pageY - y.top]
            }),
            $(document).on("click.luckysheetEvent", ".luckysheet-modal-dialog-title-close, .luckysheet-model-close-btn", function (g) {
                ($("#textcolorselect").is(":visible") || $("#cellcolorselect").is(":visible")) && $("#luckysheet-conditionformat-dialog").show(),
                    $(g.currentTarget).parents(".luckysheet-modal-dialog").hide(),
                    $("#luckysheet-modal-dialog-mask").hide(),
                    $(this).parents(".luckysheet-modal-dialog").hasClass("luckysheet-search-formula") && (formula.dontupdate(),
                        qt("down", 0, "rangeOfSelect")),
                    $(this).parents(".luckysheet-modal-dialog").hasClass("luckysheet-search-formula-parm") && (formula.dontupdate(),
                        qt("down", 0, "rangeOfSelect")),
                    $(this).parents(".luckysheet-modal-dialog").hasClass("luckysheet-search-formula-parm-select") && (formula.dontupdate(),
                        qt("down", 0, "rangeOfSelect")),
                    rt()
            }),
            $("#luckysheet_info_detail_title").click(function () {
                window.open(settings.myFolderUrl, "_self")
            }),
            $("#luckysheet-chart-rangeShow").on("mousedown.chartRangeShowMove", ".luckysheet-chart-rangeShow-move", function (g) {
                store.chart_selection.rangeMove = !0,
                    store.luckysheet_scroll_status = !0,
                    store.chart_selection.rangeMoveObj = $(this).parent();
                let y = store.currentChart
                    , v = $(this).parent().attr("id");
                if (v == "luckysheet-chart-rangeShow-content") {
                    let _ = y.rangeArray[0].row[0] + y.rangeSplitArray.content.row[0]
                        , T = y.rangeArray[0].column[0] + y.rangeSplitArray.content.column[0];
                    store.chart_selection.rangeMoveIndex = [_, T]
                } else if (v == "luckysheet-chart-rangeShow-rowtitle") {
                    let _ = y.rangeArray[0].row[0] + y.rangeSplitArray.rowtitle.row[0]
                        , T = y.rangeArray[0].column[0] + y.rangeSplitArray.rowtitle.column[0];
                    store.chart_selection.rangeMoveIndex = [_, T]
                } else if (v == "luckysheet-chart-rangeShow-coltitle") {
                    let _ = y.rangeArray[0].row[0] + y.rangeSplitArray.coltitle.row[0]
                        , T = y.rangeArray[0].column[0] + y.rangeSplitArray.coltitle.column[0];
                    store.chart_selection.rangeMoveIndex = [_, T]
                }
                let k = nt(g.pageX, g.pageY)
                    , b = k[0] + $("#luckysheet-cell-main").scrollLeft()
                    , w = k[1] + $("#luckysheet-cell-main").scrollTop()
                    , x = $(this).data("type");
                x == "top" ? w += 3 : x == "right" ? b -= 3 : x == "bottom" ? w -= 3 : x == "left" && (b += 3);
                let C = wt(w)[2]
                    , S = kt(b)[2];
                store.chart_selection.rangeMovexy = [C, S],
                    g.stopPropagation()
            }),
            $("#luckysheet-chart-rangeShow").on("mousedown.chartRangeShowResize", ".luckysheet-chart-rangeShow-resize", function (g) {
                store.chart_selection.rangeResize = $(this).data("type"),
                    store.luckysheet_scroll_status = !0,
                    store.chart_selection.rangeResizeObj = $(this).parent();
                let y = store.currentChart, v, k, b, w, x = $(this).parent().attr("id");
                if (x == "luckysheet-chart-rangeShow-content")
                    y.rangeRowCheck.exits ? (v = y.rangeArray[0].row[0] + y.rangeSplitArray.content.row[0],
                        k = y.rangeArray[0].row[0] + y.rangeSplitArray.content.row[1]) : (v = y.rangeSplitArray.content.row[0],
                            k = y.rangeSplitArray.content.row[0]),
                        y.rangeColCheck.exits ? (b = y.rangeArray[0].column[0] + y.rangeSplitArray.content.column[0],
                            w = y.rangeArray[0].column[0] + y.rangeSplitArray.content.column[1]) : (b = y.rangeSplitArray.content.column[0],
                                w = y.rangeSplitArray.content.column[1]),
                        store.chart_selection.rangeResizeIndex = {
                            row: [v, k],
                            column: [b, w]
                        };
                else if (x == "luckysheet-chart-rangeShow-rowtitle") {
                    let R = y.rangeArray[0].row[0] + y.rangeSplitArray.rowtitle.row[0]
                        , I = y.rangeArray[0].row[0] + y.rangeSplitArray.rowtitle.row[1]
                        , F = y.rangeArray[0].column[0] + y.rangeSplitArray.rowtitle.column[0]
                        , N = y.rangeArray[0].column[0] + y.rangeSplitArray.rowtitle.column[1];
                    store.chart_selection.rangeResizeIndex = {
                        row: [R, I],
                        column: [F, N]
                    }
                } else if (x == "luckysheet-chart-rangeShow-coltitle") {
                    let R = y.rangeArray[0].row[0] + y.rangeSplitArray.coltitle.row[0]
                        , I = y.rangeArray[0].row[0] + y.rangeSplitArray.coltitle.row[1]
                        , F = y.rangeArray[0].column[0] + y.rangeSplitArray.coltitle.column[0]
                        , N = y.rangeArray[0].column[0] + y.rangeSplitArray.coltitle.column[1];
                    store.chart_selection.rangeResizeIndex = {
                        row: [R, I],
                        column: [F, N]
                    }
                }
                let C = nt(g.pageX, g.pageY)
                    , S = C[0] + $("#luckysheet-cell-main").scrollLeft()
                    , _ = C[1] + $("#luckysheet-cell-main").scrollTop();
                store.chart_selection.rangeResize == "lt" ? (S += 3,
                    _ += 3) : store.chart_selection.rangeResize == "lb" ? (S += 3,
                        _ -= 3) : store.chart_selection.rangeResize == "rt" ? (S -= 3,
                            _ += 3) : store.chart_selection.rangeResize == "rb" && (S -= 3,
                                _ -= 3);
                let T = wt(_)[2]
                    , A = kt(S)[2];
                store.chart_selection.rangeResizexy = [T, A],
                    g.stopPropagation()
            }),
            $("#luckysheet-wa-calculate-size").mousedown(function (g) {
                let y = g.pageY;
                formula.functionResizeData.y = y,
                    formula.functionResizeStatus = !0,
                    formula.functionResizeData.calculatebarHeight = store.calculatebarHeight,
                    formula.rangetosheet && formula.rangetosheet != null && formula.updatecell(store.luckysheetCellUpdate[0], store.luckysheetCellUpdate[1])
            }),
            be.initialMenuButton();
        let f = document.getElementById("testdpidiv").offsetWidth * store.devicePixelRatio
            , m = document.getElementById("testdpidiv").offsetHeight * store.devicePixelRatio;
        $(document).on("paste.luckysheetEvent", function (g) {
            if (!de()) {
                if (selection.isPasteAction) {
                    $("#luckysheet-rich-text-editor").blur(),
                        selection.isPasteAction = !1;
                    let y = window.clipboardData;
                    y || (y = g.originalEvent.clipboardData);
                    let v = y.getData("text/html") || y.getData("text/plain")
                        , k = !0;
                    if (v.indexOf("luckysheet_copy_action_table") > -1 && store.luckysheet_copy_save.copyRange != null && store.luckysheet_copy_save.copyRange.length > 0) {
                        let w = []
                            , x = new RegExp("<tr.*?>(.*?)</tr>", "gs")
                            , C = new RegExp("<td.*?>(.*?)</td>", "gs")
                            , S = v.match(x) || [];
                        for (let N = 0; N < S.length; N++) {
                            let D = []
                                , E = S[N].match(C);
                            if (E != null)
                                for (let P = 0; P < E.length; P++) {
                                    let z = E[P].replace(/<td.*?>/gs, "").replace(/<\/td>/gs, "");
                                    D.push(z)
                                }
                            w.push(D)
                        }
                        let _ = store.luckysheet_copy_save.copyRange[0].row[0], T = store.luckysheet_copy_save.copyRange[0].row[1], A = store.luckysheet_copy_save.copyRange[0].column[0], R = store.luckysheet_copy_save.copyRange[0].column[1], I = store.luckysheet_copy_save.dataSheetIndex, F;
                        I == store.currentSheetIndex ? F = editor.deepCopyFlowData(store.flowdata) : F = store.luckysheetfile[sheetPosition(I)].data;
                        for (let N = _; N <= T && !(N - _ > w.length - 1); N++)
                            for (let D = A; D <= R; D++) {
                                let E = F[N][D]
                                    , P = !1;
                                if (E != null && E.mc != null && E.mc.rs == null)
                                    continue;
                                let z;
                                if (E != null ? E.ct != null && E.ct.fa.indexOf("w") > -1 ? z = F[N][D].v : z = F[N][D].m : z = "",
                                    z == null && F[N][D] && F[N][D].ct && F[N][D].ct.t == "inlineStr" && (z = F[N][D].ct.s.map(O => O.v).join(""),
                                        P = !0),
                                    z == null && (z = ""),
                                    P) {
                                    let O = $(w[N - _][D - A]).text().replace(/\s|\n/g, " ")
                                        , V = z.replace(/\n/g, "").replace(/\s/g, " ");
                                    if (O != V) {
                                        k = !1;
                                        break
                                    }
                                } else if (w[N - _][D - A] != z) {
                                    k = !1;
                                    break
                                }
                            }
                    }
                    let b = getLocale().fontjson;
                    if (!methods.createHookFunction("rangePasteBefore", store.luckysheet_select_save, v))
                        return;
                    if (v.indexOf("luckysheet_copy_action_table") > -1 && store.luckysheet_copy_save.copyRange != null && store.luckysheet_copy_save.copyRange.length > 0 && k)
                        store.luckysheet_paste_iscut ? (store.luckysheet_paste_iscut = !1,
                            selection.pasteHandlerOfCutPaste(store.luckysheet_copy_save),
                            selection.clearcopy(g)) : selection.pasteHandlerOfCopyPaste(store.luckysheet_copy_save);
                    else if (v.indexOf("luckysheet_copy_action_image") > -1)
                        Re.pasteImgItem();
                    else {
                        if (v.indexOf("table") > -1) {
                            $("#luckysheet-copy-content").html(v);
                            let w = new Array($("#luckysheet-copy-content").find("table tr").length)
                                , x = 0
                                , C = "th, td";
                            $("#luckysheet-copy-content").find("table tr").eq(0).find(C).each(function () {
                                let T = parseInt($(this).attr("colspan"));
                                isNaN(T) && (T = 1),
                                    x += T
                            });
                            for (let T = 0; T < w.length; T++)
                                w[T] = new Array(x);
                            let S = 0
                                , _ = {};
                            $("#luckysheet-copy-content").find("table tr").each(function () {
                                let T = $(this)
                                    , A = 0;
                                T.find(C).each(function () {
                                    let R = $(this)
                                        , I = {}
                                        , F = R.text();
                                    if ($.trim(F).length == 0)
                                        I.v = null,
                                            I.m = "";
                                    else {
                                        let ee = generateCellValue(R.text());
                                        I.v = ee[2],
                                            I.ct = ee[1],
                                            I.m = ee[0]
                                    }
                                    let N = R.css("background-color");
                                    N == "rgba(0, 0, 0, 0)" && (N = null),
                                        I.bg = N;
                                    let D = R.css("font-weight");
                                    D == 400 || D == "normal" ? I.bl = 0 : I.bl = 1,
                                        R.css("text-decoration").indexOf("underline") != -1 && (I.un = 1),
                                        R.css("font-style") == "normal" ? I.it = 0 : I.it = 1;
                                    let O = R.css("font-family").split(",");
                                    for (let ee = 0; ee < O.length; ee++) {
                                        let te = $.trim(O[ee].toLowerCase());
                                        if (te = b[te],
                                            te == null)
                                            I.ff = 0;
                                        else {
                                            I.ff = te;
                                            break
                                        }
                                    }
                                    let V = Math.round(parseInt(R.css("font-size")) * 72 / 96);
                                    I.fs = V;
                                    let q = R.css("color");
                                    I.fc = q;
                                    let Y = R.css("text-align");
                                    Y == "center" ? I.ht = 0 : Y == "right" ? I.ht = 2 : I.ht = 1;
                                    let X = R.css("vertical-align");
                                    for (X == "middle" ? I.vt = 0 : X == "top" || X == "text-top" ? I.vt = 1 : I.vt = 2; A < x && w[S][A] != null;)
                                        A++;
                                    if (A == x)
                                        return !0;
                                    if (w[S][A] == null) {
                                        w[S][A] = I;
                                        let ee = parseInt(R.attr("rowspan"))
                                            , te = parseInt(R.attr("colspan"));
                                        isNaN(ee) && (ee = 1),
                                            isNaN(te) && (te = 1);
                                        let ce = store.luckysheet_select_save[0].row[0] + S
                                            , se = store.luckysheet_select_save[0].column[0] + A;
                                        for (let ie = 0; ie < ee; ie++)
                                            for (let ue = 0; ue < te; ue++) {
                                                if (ie == 0) {
                                                    let he = R.css("border-top");
                                                    if (he != null && he.length > 0 && he.substr(0, 3).toLowerCase() != "0px") {
                                                        let J = R.css("border-top-width")
                                                            , G = R.css("border-top-style")
                                                            , le = R.css("border-top-color")
                                                            , pe = be.getQKBorder(J, G, le);
                                                        _[S + ie + "_" + (A + ue)] == null && (_[S + ie + "_" + (A + ue)] = {}),
                                                            _[S + ie + "_" + (A + ue)].t = {
                                                                style: pe[0],
                                                                color: pe[1]
                                                            }
                                                    }
                                                }
                                                if (ie == ee - 1) {
                                                    let he = R.css("border-bottom");
                                                    if (he != null && he.length > 0 && he.substr(0, 3).toLowerCase() != "0px") {
                                                        let J = R.css("border-bottom-width")
                                                            , G = R.css("border-bottom-style")
                                                            , le = R.css("border-bottom-color")
                                                            , pe = be.getQKBorder(J, G, le);
                                                        _[S + ie + "_" + (A + ue)] == null && (_[S + ie + "_" + (A + ue)] = {}),
                                                            _[S + ie + "_" + (A + ue)].b = {
                                                                style: pe[0],
                                                                color: pe[1]
                                                            }
                                                    }
                                                }
                                                if (ue == 0) {
                                                    let he = R.css("border-left");
                                                    if (he != null && he.length > 0 && he.substr(0, 3).toLowerCase() != "0px") {
                                                        let J = R.css("border-left-width")
                                                            , G = R.css("border-left-style")
                                                            , le = R.css("border-left-color")
                                                            , pe = be.getQKBorder(J, G, le);
                                                        _[S + ie + "_" + (A + ue)] == null && (_[S + ie + "_" + (A + ue)] = {}),
                                                            _[S + ie + "_" + (A + ue)].l = {
                                                                style: pe[0],
                                                                color: pe[1]
                                                            }
                                                    }
                                                }
                                                if (ue == te - 1) {
                                                    let he = R.css("border-right");
                                                    if (he != null && he.length > 0 && he.substr(0, 3).toLowerCase() != "0px") {
                                                        let J = R.css("border-right-width")
                                                            , G = R.css("border-right-style")
                                                            , le = R.css("border-right-color")
                                                            , pe = be.getQKBorder(J, G, le);
                                                        _[S + ie + "_" + (A + ue)] == null && (_[S + ie + "_" + (A + ue)] = {}),
                                                            _[S + ie + "_" + (A + ue)].r = {
                                                                style: pe[0],
                                                                color: pe[1]
                                                            }
                                                    }
                                                }
                                                ie == 0 && ue == 0 || (w[S + ie][A + ue] = {
                                                    mc: {
                                                        r: ce,
                                                        c: se
                                                    }
                                                })
                                            }
                                        if (ee > 1 || te > 1) {
                                            let ie = {
                                                rs: ee,
                                                cs: te,
                                                r: ce,
                                                c: se
                                            };
                                            w[S][A].mc = ie
                                        }
                                    }
                                    if (A++,
                                        A == x)
                                        return !0
                                }),
                                    S++
                            }),
                                store.luckysheet_selection_range = [],
                                selection.pasteHandler(w, _),
                                $("#luckysheet-copy-content").empty()
                        } else if (y.files.length == 1 && y.files[0].type.indexOf("image") > -1) {
                            Re.insertImg(y.files[0]);
                            return
                        } else
                            v = y.getData("text/plain"),
                                selection.pasteHandler(v);
                        $("#luckysheet-copy-content").empty()
                    }
                } else if ($(g.target).closest("#luckysheet-rich-text-editor").length > 0) {
                    g.preventDefault();
                    let y = window.clipboardData;
                    y || (y = g.originalEvent.clipboardData);
                    let v = y.getData("text/plain");
                    document.execCommand("insertText", !1, v)
                }
            }
        }),
            settings.enablePage && $("#luckysheet-bottom-page-next").click(function () {
                let g = settings.pageInfo.queryExps
                    , y = settings.pageInfo.reportId
                    , v = settings.pageInfo.fields
                    , k = settings.pageInfo.mobile
                    , b = settings.pageInfo.frezon
                    , w = settings.pageInfo.currentPage
                    , x = settings.pageInfo.totalPage
                    , C = settings.pageInfo.pageUrl;
                methods.addDataAjax({
                    queryExps: g,
                    reportId: y,
                    fields: v,
                    mobile: k,
                    frezon: b,
                    pageIndex: w,
                    currentPage: w
                }, store.currentSheetIndex, C, function () {
                    if (settings.pageInfo.currentPage++,
                        settings.pageInfo.totalPage == settings.pageInfo.currentPage) {
                        $("#luckysheet-bottom-page-next").hide();
                        let S = xe(a.pageInfoFull, {
                            total: settings.total,
                            totalPage: settings.pageInfo.totalPage
                        });
                        $("#luckysheet-bottom-page-info").html(S)
                    } else {
                        let S = xe(a.pageInfo, {
                            total: settings.total,
                            totalPage: settings.pageInfo.totalPage,
                            currentPage: settings.pageInfo.currentPage
                        });
                        $("#luckysheet-bottom-page-info").html(S)
                    }
                })
            }).mousedown(function (g) {
                g.stopPropagation()
            }),
            $("#luckysheet-bottom-bottom-top").click(function () {
                $("#luckysheet-scrollbar-y").scrollTop(0)
            }).mousedown(function (g) {
                g.stopPropagation()
            }),
            $("#luckysheet-wa-editor,#luckysheet-icon-morebtn-div,.luckysheet-toolbar-button").click(function (g) {
                this.id != "luckysheet-icon-paintformat" && be.luckysheetPaintModelOn && be.cancelPaintModel()
            })
    }
    function Fy() {
        let e = We(".luckysheet-multipleRange-show");
        e.length === void 0 && (e = [e]),
            e.forEach(n => {
                let t = n.id.replace("luckysheet-multipleRange-show-", "");
                store.cooperativeEdit.usernameTimeout["user" + t] === null && (We(".username", n).style.display = "none")
            }
            )
    }
    var bm = lazyInit(() => {
        hm();
        Sl();
        Hl();
        on();
        Zs();
        jr();
        Vr();
        Ha();
        pr();
        nl();
        mr();
        Na();
        Xc();
        gl();
        Jt();
        ga();
        Pr();
        rr();
        Ea();
        Xt();
        qa();
        Fo();
        dm();
        mn();
        jt();
        _l();
        gm();
        ht();
        Et();
        Xl();
        dr();
        Mt();
        Ma();
        va();
        Ht();
        sa();
        ym();
        Gt();
        Yt();
        el();
        Kt();
        Al();
        Pl();
        za();
        Fi();
        vt();
        Ze();
        Io();
        Ht();
        tu()
    }
    );

export { bm, lu };
