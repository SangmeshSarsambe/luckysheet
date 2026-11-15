import { Ie } from "./000-runtime-header.js";
import { Sl, me } from "./001-Sl.config.js";
import { Ze, h } from "./002-Ze.store.js";
import { Dt, Fl, Mt, de, fe } from "./003-Mt.js";
import { Q, vt } from "./010-vt.locale-index.js";
import { jt, pl } from "./012-jt.js";
import { Et, K, bt } from "./013-Et.store-getters.js";
import { ur, va } from "./015-va.browser.js";
import { Kt, lsDeepCopyArray, lsDeepCopyObject, we } from "./026-Kt.flowdata-control.js";
import { _r, mn } from "./028-mn.js";
import { Nt, Yt } from "./030-Yt.js";
import { Pr, ot } from "./031-Pr.js";
import { Xl, kt, nt, wt } from "./032-Xl.js";
import { dr, yl } from "./033-dr.js";
import { Al, it } from "./038-Al.js";
import { Ma, wl } from "./040-Ma.js";
import { Ea, qt } from "./041-Ea.js";
import { Na, Zt } from "./042-Na.alternate-format.js";
import { Re, Vr } from "./045-Vr.image-ctrl.js";
import { Xe, pr } from "./046-pr.data-verification.js";
import { Sr, sa } from "./047-sa.js";
import { Je, Pl } from "./049-Pl.js";
import { Ve, jr } from "./050-jr.postil.js";
import { Ur, za } from "./051-za.js";
import { Zs, ll } from "./052-Zs.drop-cell-autofill.js";
import { Hl, W } from "./053-Hl.freeze.js";
import { $t, rr } from "./054-rr.js";
import { Ii, It, _l, gr, ic, qr } from "./055-_l.js";
import { Be, on } from "./059-on.pivot-table.js";
import { Fi, Vl } from "./061-Fi.js";
import { Cl, Ha } from "./062-Ha.hyperlink.js";
import { Ct, Gt, He, Ye } from "./063-Gt.refresh-undo.js";
import { Jt, ne } from "./065-Jt.server-sync.js";
import { U, el } from "./066-el.dialogs.js";
import { $e, mr } from "./067-mr.condition-format.js";
import { qa, xt } from "./068-qa.selection-copy-paste.js";
import { $c, Io, Sc } from "./075-Io.js";
import { gl, ve } from "./077-gl.sheet-manage.js";
import { Ht, p } from "./078-Ht.formula-engine.js";
import { Fo, _n } from "./079-Fo.js";
import { Rl, ga } from "./089-ga.js";
import { Lt, Xt, Yr, ir, tt } from "./093-Xt.js";
import { Ja, Xc } from "./096-Xc.if-formula-generator.js";
import { be, nl } from "./098-nl.menu-button.js";
import { Dr, Jc, L, We, ht, lt, rt, sn, xe } from "./099-ht.js";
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
        let t = Q(), l = t.drag, a = t.info, o, s;
        $("#luckysheet-grid-window-1").mousewheel(function (g, y) {
            let v = $("#luckysheet-scrollbar-x").scrollLeft()
                , k = $("#luckysheet-scrollbar-y").scrollTop()
                , b = h.visibledatacolumn
                , w = h.visibledatarow;
            W.freezenhorizontaldata != null && (w = W.freezenhorizontaldata[3]),
                W.freezenverticaldata != null && (b = W.freezenverticaldata[3]),
                clearTimeout(s),
                h.visibledatacolumn_unique != null ? b = h.visibledatacolumn_unique : (b = Jc(b),
                    h.visibledatacolumn_unique = b),
                h.visibledatarow_unique != null ? w = h.visibledatarow_unique : (w = Jc(w),
                    h.visibledatarow_unique = w);
            let x = ot(b, v)
                , C = ot(w, k);
            W.freezenhorizontaldata != null && (C = ot(w, k + W.freezenhorizontaldata[0]));
            let S = 0
                , _ = 0
                , T = g.deltaFactor < 40 ? 1 : g.deltaFactor < 80 ? 2 : 3;
            if (g.deltaY != 0) {
                let A, R = Math.round(T / h.zoomRatio);
                R = R < 1 ? 1 : R,
                    g.deltaY < 0 ? (A = C + R,
                        A >= w.length && (A = w.length - 1)) : (A = C - R,
                            A < 0 && (A = 0)),
                    _ = A == 0 ? 0 : w[A - 1],
                    W.freezenhorizontaldata != null && (_ -= W.freezenhorizontaldata[0]),
                    $("#luckysheet-scrollbar-y").scrollTop(_)
            } else if (g.deltaX != 0) {
                let A;
                g.deltaX > 0 ? v = v + 20 * h.zoomRatio : v = v - 20 * h.zoomRatio,
                    $("#luckysheet-scrollbar-x").scrollLeft(v)
            }
            s = setTimeout(() => {
                h.visibledatacolumn_unique = null,
                    h.visibledatarow_unique = null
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
                document.getElementById(h.container) && $t()
            }),
            $("#luckysheet-rich-text-editor").mouseup(function (g) {
                be.inputMenuButtonFocus(g.target)
            }),
	    document.querySelector('.luckysheet-scrollbar-x').addEventListener('scroll', function () {
                const cols = h.visibledatacolumn;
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
                if (y[0] >= h.cellmainWidth - h.cellMainSrollBarSize || y[1] >= h.cellmainHeight - h.cellMainSrollBarSize)
                    return;
                let v = y[0] + $("#luckysheet-cell-main").scrollLeft()
                    , k = y[1] + $("#luckysheet-cell-main").scrollTop();
                W.freezenverticaldata != null && y[0] < W.freezenverticaldata[0] - W.freezenverticaldata[2] && (v = y[0] + W.freezenverticaldata[2]),
                    W.freezenhorizontaldata != null && y[1] < W.freezenhorizontaldata[0] - W.freezenhorizontaldata[2] && (k = y[1] + W.freezenhorizontaldata[2]);
                let b = ve.getSheetByIndex()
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
                    , D = be.mergeborer(h.flowdata, _, I);
                if (D && (C = D.row[1],
                    S = D.row[0],
                    _ = D.row[2],
                    F = D.row[3],
                    A = D.column[1],
                    R = D.column[0],
                    I = D.column[2],
                    N = D.column[3]),
                    !Je.createHookFunction("cellMousedownBefore", h.flowdata[_][I], {
                        r: _,
                        c: I,
                        start_r: S,
                        start_c: R,
                        end_r: C,
                        end_c: A
                    }, b, w))
                    return;
                if (Xe.cellFocus(_, I, !0),
                    p.cellFocus(_, I),
                    R < $("#luckysheet-cell-main").scrollLeft() && $("#luckysheet-scrollbar-x").scrollLeft(R),
                    S < $("#luckysheet-cell-main").scrollTop() && $("#luckysheet-scrollbar-y").scrollTop(S),
                    g.which == "3") {
                    $("#luckysheet-dataVerification-showHintBox").hide();
                    let P = !1;
                    for (let z = 0; z < h.luckysheet_select_save.length; z++)
                        if (h.luckysheet_select_save[z].row != null && _ >= h.luckysheet_select_save[z].row[0] && _ <= h.luckysheet_select_save[z].row[1] && I >= h.luckysheet_select_save[z].column[0] && I <= h.luckysheet_select_save[z].column[1]) {
                            P = !0;
                            break
                        }
                    if (P)
                        return
                }
                if (h.flowdata[_] != null && h.flowdata[_][I] != null && h.flowdata[_][I].dd != null && me.fireMousedown != null && L(me.fireMousedown) == "function") {
                    me.fireMousedown(h.flowdata[_][I].dd);
                    return
                }
                if (Cl.hyperlink && Cl.hyperlink[_ + "_" + I] && g.which != "3") {
                    Cl.cellFocus(_, I);
                    return
                }
                h.luckysheet_scroll_status = !0;
                let E = $("#luckysheet-input-box");
                if (parseInt(E.css("top")) > 0)
                    if (p.rangestart || p.rangedrag_column_start || p.rangedrag_row_start || p.israngeseleciton()) {
                        let P = [_, F]
                            , z = [I, N]
                            , O = R
                            , V = A - R - 1
                            , q = S
                            , Y = C - S - 1;
                        if (g.shiftKey) {
                            let X = p.func_selectedrange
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
                                p.func_selectedrange = X
                        } else if (g.ctrlKey && $("#luckysheet-rich-text-editor").find("span").last().text() != ",") {
                            let X = $("#luckysheet-rich-text-editor").text();
                            if (X[X.length - 1] === ")" && (X = X.substr(0, X.length - 1)),
                                X.length > 0) {
                                let ee = X.substr(X.length - 1, 1);
                                ee != "," && ee != "=" && ee != "(" && (X += ",")
                            }
                            if (X.length > 0 && X.substr(0, 1) == "=") {
                                if (X = p.functionHTMLGenerate(X),
                                    window.getSelection) {
                                    let ee = window.getSelection();
                                    p.functionRangeIndex = [$(ee.anchorNode).parent().index(), ee.anchorOffset]
                                } else {
                                    let ee = document.selection.createRange();
                                    p.functionRangeIndex = ee
                                }
                                $("#luckysheet-rich-text-editor").html(X + ")"),
                                    p.canceFunctionrangeSelected(),
                                    p.createRangeHightlight()
                            }
                            p.rangestart = !1,
                                p.rangedrag_column_start = !1,
                                p.rangedrag_row_start = !1,
                                $("#luckysheet-functionbox-cell").html(X + ")"),
                                p.rangeHightlightselected($("#luckysheet-rich-text-editor")),
                                p.israngeseleciton(),
                                p.func_selectedrange = {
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
                            p.func_selectedrange = {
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
                        p.rangeSetValue({
                            row: P,
                            column: z
                        }),
                            p.rangestart = !0,
                            p.rangedrag_column_start = !1,
                            p.rangedrag_row_start = !1,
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
                                    p.rangechangeindex = p.data_parm_index) : te = $(ee).closest("div");
                                let ce = te.find("span[rangeindex='" + p.rangechangeindex + "']");
                                ce && ce != null && ce != null && ce && ce.html().length && p.setCaretPosition(ce.get(0), 0, ce.html().length)
                            }, 1);
                        return
                    } else
                        p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                            h.luckysheet_select_status = !0,
                            $("#luckysheet-info").is(":visible") && (h.luckysheet_select_status = !1);
                else
                    ic(_, I, h.currentSheetIndex) && (h.luckysheet_select_status = !0);
                if ($("#luckysheet-multiRange-dialog").is(":visible")) {
                    if ($e.selectStatus = !0,
                        h.luckysheet_select_status = !1,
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
                    h.luckysheet_select_status = !1,
                        Lt([{
                            row: [_, _],
                            column: [I, I]
                        }]);
                    let P = bt(h.currentSheetIndex, {
                        row: [_, _],
                        column: [I, I]
                    }, h.currentSheetIndex);
                    $("#luckysheet-singleRange-dialog input").val(P);
                    return
                }
                if ($("#luckysheet-dataVerificationRange-dialog").is(":visible")) {
                    if (Xe.selectStatus = !0,
                        h.luckysheet_select_status = !1,
                        g.shiftKey) {
                        let z = Xe.selectRange[Xe.selectRange.length - 1]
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
                            Xe.selectRange[Xe.selectRange.length - 1] = z
                    } else
                        Xe.selectRange = [],
                            Xe.selectRange.push({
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
                    Lt(Xe.selectRange);
                    let P = Xe.getTxtByRange(Xe.selectRange);
                    p.rangetosheet && p.rangetosheet != h.currentSheetIndex && (P = h.luckysheetfile[K(h.currentSheetIndex)].name + "!" + P),
                        $("#luckysheet-dataVerificationRange-dialog input").val(P);
                    return
                } else
                    Xe.selectStatus = !1,
                        Xe.selectRange = [];
                if (Ja.singleRangeFocus && $("#luckysheet-ifFormulaGenerator-dialog .singRange").click(),
                    $("#luckysheet-ifFormulaGenerator-singleRange-dialog").is(":visible")) {
                    h.luckysheet_select_status = !1,
                        p.rangestart = !1,
                        $("#luckysheet-formula-functionrange-select").css({
                            left: R,
                            width: A - R - 1,
                            top: S,
                            height: C - S - 1
                        }).show(),
                        $("#luckysheet-formula-help-c").hide();
                    let P = bt(h.currentSheetIndex, {
                        row: [_, _],
                        column: [I, I]
                    }, h.currentSheetIndex);
                    $("#luckysheet-ifFormulaGenerator-singleRange-dialog input").val(P);
                    return
                }
                if ($("#luckysheet-ifFormulaGenerator-multiRange-dialog").is(":visible")) {
                    h.luckysheet_select_status = !1,
                        p.func_selectedrange = {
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
                        p.rangestart = !0,
                        $("#luckysheet-formula-functionrange-select").css({
                            left: R,
                            width: A - R - 1,
                            top: S,
                            height: C - S - 1
                        }).show(),
                        $("#luckysheet-formula-help-c").hide();
                    let P = bt(h.currentSheetIndex, {
                        row: [_, _],
                        column: [I, I]
                    }, h.currentSheetIndex);
                    $("#luckysheet-ifFormulaGenerator-multiRange-dialog input").val(P),
                        $("#luckysheet-row-count-show").hide(),
                        $("#luckysheet-column-count-show").hide();
                    return
                }
                if (h.luckysheet_select_status) {
                    if (g.shiftKey) {
                        let P = lsDeepCopyObject(h.luckysheet_select_save[h.luckysheet_select_save.length - 1])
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
                            h.luckysheet_select_save[h.luckysheet_select_save.length - 1] = P,
                            $("#luckysheet-alternateformat-rangeDialog").is(":visible") && $("#luckysheet-alternateformat-rangeDialog input").val(bt(h.currentSheetIndex, h.luckysheet_select_save)),
                            Be.luckysheet_pivotTable_select_state && $("#luckysheet-pivotTable-range-selection-input").val(h.luckysheetfile[K(h.currentSheetIndex)].name + "!" + lt(h.luckysheet_select_save[0].column[0]) + (h.luckysheet_select_save[0].row[0] + 1) + ":" + lt(h.luckysheet_select_save[0].column[1]) + (h.luckysheet_select_save[0].row[1] + 1))
                    } else
                        g.ctrlKey ? h.luckysheet_select_save.push({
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
                        }) : (h.luckysheet_select_save.length = 0,
                            h.luckysheet_select_save.push({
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
                            be.menuButtonFocus(h.flowdata, _, I),
                            p.fucntionboxshow(_, I));
                    tt(),
                        (W.freezenhorizontaldata != null || W.freezenverticaldata != null) && W.scrollAdaptOfselect(),
                        ur.mobilecheck() || Dr(),
                        ne.saveParam("mv", h.currentSheetIndex, h.luckysheet_select_save)
                }
                Zt.rangefocus && (Zt.rangefocus = !1,
                    $("#luckysheet-alternateformat-range .fa-table").click()),
                    $("#luckysheet-row-count-show, #luckysheet-column-count-show").hide(),
                    de() || $c(),
                    Be.pivotclick(_, I, h.currentSheetIndex),
                    rt(),
                    Je.createHookFunction("cellMousedown", h.flowdata[_][I], {
                        r: _,
                        c: I,
                        start_r: S,
                        start_c: R,
                        end_r: C,
                        end_c: A
                    }, b, w)
            }).mouseup(function (g) {
                if (g.which == "3") {
                    if (!h.allowEdit || de())
                        return;
                    let y = g.pageX
                        , v = g.pageY
                        , k = h.flowdata
                        , b = h.luckysheet_select_save[0]
                        , w = me.cellRightClickConfig;
                    if ($("#luckysheet-cols-rows-data").show(),
                        $("#luckysheet-cols-rows-handleincell").show(),
                        $("#luckysheet-cols-rows-add, #luckysheet-cols-rows-shift").hide(),
                        We("#luckysheet-cols-rows-data .luckysheet-menuseparator").style.display = "block",
                        We("#luckysheet-cols-rows-handleincell .luckysheet-menuseparator").style.display = "block",
                        b.row != null && b.row[0] == 0 && b.row[1] == h.flowdata.length - 1) {
                        if (!w.copy && !w.copyAs && !w.paste && !w.insertColumn && !w.deleteColumn && !w.hideColumn && !w.columnWidth && !w.clear && !w.matrix && !w.sort && !w.filter && !w.chart && !w.image && !w.link && !w.data && !w.cellFormat)
                            return;
                        h.luckysheetRightHeadClickIs = "column",
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-word").text(Q().rightclick.column),
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-size").text(Q().rightclick.width),
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-left").text(Q().rightclick.left),
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-right").text(Q().rightclick.right),
                            $("#luckysheet-cols-rows-add").show(),
                            $("#luckysheet-cols-rows-shift").hide(),
                            $("#luckysheet-cols-rows-handleincell").hide(),
                            h.luckysheet_cols_menu_status = !0,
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
                        let x = lsDeepCopyObject(h.config);
                        x.columnlen == null && (x.columnlen = {});
                        let C = x.columnlen[h.luckysheet_select_save[0].column[0]] == null ? h.defaultcollen : x.columnlen[h.luckysheet_select_save[0].column[0]]
                            , S = !0;
                        for (let _ = 0; _ < h.luckysheet_select_save.length; _++) {
                            let T = h.luckysheet_select_save[_]
                                , A = T.column[0]
                                , R = T.column[1];
                            for (let I = A; I <= R; I++)
                                if ((x.columnlen[I] == null ? h.defaultcollen : x.columnlen[I]) != C) {
                                    S = !1;
                                    break
                                }
                        }
                        S ? $("#luckysheet-cols-rows-add").find("input[type='number'].rcsize").val(C) : $("#luckysheet-cols-rows-add").find("input[type='number'].rcsize").val("")
                    } else if (b.column != null && b.column[0] == 0 && b.column[1] == h.flowdata[0].length - 1) {
                        if (!w.copy && !w.copyAs && !w.paste && !w.insertRow && !w.deleteRow && !w.hideRow && !w.rowHeight && !w.clear && !w.matrix && !w.sort && !w.filter && !w.chart && !w.image && !w.link && !w.data && !w.cellFormat)
                            return;
                        h.luckysheetRightHeadClickIs = "row",
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-word").text(Q().rightclick.row),
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-size").text(Q().rightclick.height),
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-left").text(Q().rightclick.top),
                            $("#luckysheet-rightclick-menu .luckysheet-cols-rows-shift-right").text(Q().rightclick.bottom),
                            $("#luckysheet-cols-rows-add").show(),
                            $("#luckysheet-cols-rows-shift").hide(),
                            $("#luckysheet-cols-rows-handleincell").hide(),
                            h.luckysheet_cols_menu_status = !0,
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
                        let x = lsDeepCopyObject(h.config);
                        x.rowlen == null && (x.rowlen = {});
                        let C = x.rowlen[h.luckysheet_select_save[0].row[0]] == null ? h.defaultrowlen : x.rowlen[h.luckysheet_select_save[0].row[0]]
                            , S = !0;
                        for (let _ = 0; _ < h.luckysheet_select_save.length; _++) {
                            let T = h.luckysheet_select_save[_]
                                , A = T.row[0]
                                , R = T.row[1];
                            for (let I = A; I <= R; I++)
                                if ((x.rowlen[I] == null ? h.defaultrowlen : x.rowlen[I]) != C) {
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
                ne.saveParam("mv", h.currentSheetIndex, h.luckysheet_select_save)
            }).dblclick(function (g) {
                if ($(g.target).hasClass("luckysheet-mousedown-cancel") || !h.allowEdit || parseInt($("#luckysheet-input-box").css("top")) > 0)
                    return;
                let y = nt(g.pageX, g.pageY);
                if (y[0] >= h.cellmainWidth - h.cellMainSrollBarSize || y[1] >= h.cellmainHeight - h.cellMainSrollBarSize)
                    return;
                let v = $("#luckysheet-cell-main").scrollLeft()
                    , k = $("#luckysheet-cell-main").scrollTop()
                    , b = y[0] + v
                    , w = y[1] + k;
                W.freezenverticaldata != null && y[0] < W.freezenverticaldata[0] - W.freezenverticaldata[2] && (b = y[0] + W.freezenverticaldata[2]),
                    W.freezenhorizontaldata != null && y[1] < W.freezenhorizontaldata[0] - W.freezenhorizontaldata[2] && (w = y[1] + W.freezenhorizontaldata[2]);
                let x = wt(w)
                    , C = x[2]
                    , S = kt(b)
                    , _ = S[2]
                    , T = be.mergeborer(h.flowdata, C, _);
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
                    ve.addNewSheet(g),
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
                        let A = h.luckysheet_select_save[0].column_focus
                            , R = h.luckysheet_select_save[0].row_focus;
                        (A !== _ || R !== C) && (C = R,
                            _ = A),
                            Rl(C, _, h.flowdata),
                            tt()
                    }
                }
            }),
            document.getElementById("luckysheet-cell-main").addEventListener("drop", function (g) {
                g.preventDefault(),
                    g.stopPropagation();
                let y = g.dataTransfer.files;
                if (y.length == 1 && y[0].type.indexOf("image") > -1) {
                    if (!It(h.currentSheetIndex, "editObjects"))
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
            if (me && me.hook && me.hook.cellDragStop) {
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
                    , R = be.mergeborer(h.flowdata, C, A);
                R && (w = R.row[1],
                    x = R.row[0],
                    C = R.row[2],
                    _ = R.column[1],
                    T = R.column[0],
                    A = R.column[2]);
                let I = ve.getSheetByIndex()
                    , F = $("#luckysheetTableContent").get(0).getContext("2d");
                Je.createHookFunction("cellDragStop", h.flowdata[C][A], {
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
                window.cancelAnimationFrame(h.jfautoscrollTimeout),
                me && me.hook && me.hook.sheetMousemove) {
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
                    , R = be.mergeborer(h.flowdata, C, A);
                R && (w = R.row[1],
                    x = R.row[0],
                    C = R.row[2],
                    _ = R.column[1],
                    T = R.column[0],
                    A = R.column[2]);
                let I = ve.getSheetByIndex()
                    , F = {
                        functionResizeStatus: p.functionResizeStatus,
                        horizontalmoveState: !!W.horizontalmovestate,
                        verticalmoveState: !!W.verticalmovestate,
                        pivotTableMoveState: !!Be && Be.movestate,
                        sheetMoveStatus: h.luckysheet_sheet_move_status,
                        scrollStatus: !!h.luckysheet_scroll_status,
                        selectStatus: !!h.luckysheet_select_status,
                        rowsSelectedStatus: !!h.luckysheet_rows_selected_status,
                        colsSelectedStatus: !!h.luckysheet_cols_selected_status,
                        cellSelectedMove: !!h.luckysheet_cell_selected_move,
                        cellSelectedExtend: !!h.luckysheet_cell_selected_extend,
                        colsChangeSize: !!h.luckysheet_cols_change_size,
                        rowsChangeSize: !!h.luckysheet_rows_change_size,
                        chartMove: !!h.chartparam.luckysheetCurrentChartMove,
                        chartResize: !!h.chartparam.luckysheetCurrentChartResize,
                        rangeResize: !!p.rangeResize,
                        rangeMove: !!p.rangeMove
                    }
                    , N = $("#luckysheetTableContent").get(0).getContext("2d");
                h.flowdata && h.flowdata[C] && Je.createHookFunction("sheetMousemove", h.flowdata[C][A], {
                    r: C,
                    c: A,
                    start_r: x,
                    start_c: T,
                    end_r: w,
                    end_c: _
                }, I, F, N)
            }
            if (p.functionResizeStatus) {
                let v = g.pageY - p.functionResizeData.y
                    , k = p.functionResizeData.calculatebarHeight + v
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
                h.calculatebarHeight = k,
                    $("#luckysheet-wa-calculate").css("height", h.calculatebarHeight - 2),
                    $("#luckysheet-wa-calculate-size").css({
                        background: "#5e5e5e",
                        cursor: "ns-resize"
                    }),
                    clearTimeout(p.functionResizeTimeout),
                    p.functionResizeTimeout = setTimeout(function () {
                        $t()
                    }, 15)
            } else if (W.horizontalmovestate) {
                let y = nt(g.pageX, g.pageY)
                    , v = $("#luckysheet-cell-main").scrollLeft()
                    , k = $("#luckysheet-cell-main").scrollTop()
                    , b = y[0] + v
                    , w = y[1] + k
                    , x = wt(w)
                    , C = x[1]
                    , S = x[0]
                    , _ = x[2]
                    , T = y[1] + h.columnHeaderHeight;
                T < h.columnHeaderHeight && (T = h.columnHeaderHeight),
                    T > W.windowHeight - 4 && (T = W.windowHeight - 4),
                    $("#luckysheet-freezebar-horizontal").find(".luckysheet-freezebar-horizontal-handle").css({
                        top: T
                    }),
                    T + k - h.columnHeaderHeight >= S + (C - S) / 2 ? (T = C - 2 - k + h.columnHeaderHeight,
                        W.freezenhorizontaldata = [C, _ + 1, k, W.cutVolumn(h.visibledatarow, _ + 1), T]) : (T = S - 2 - k + h.columnHeaderHeight,
                            W.freezenhorizontaldata = [S, _, k, W.cutVolumn(h.visibledatarow, _), T]),
                    $("#luckysheet-freezebar-horizontal").find(".luckysheet-freezebar-horizontal-drop").css({
                        top: T
                    }),
                    W.saveFreezen(W.freezenhorizontaldata, T, null, null)
            } else if (W.verticalmovestate) {
                let y = nt(g.pageX, g.pageY)
                    , v = $("#luckysheet-cell-main").scrollLeft()
                    , k = $("#luckysheet-cell-main").scrollTop()
                    , b = y[0] + v
                    , w = y[1] + k
                    , x = kt(b)
                    , C = x[1]
                    , S = x[0]
                    , _ = x[2]
                    , T = y[0] + h.rowHeaderWidth;
                T < h.rowHeaderWidth && (T = h.rowHeaderWidth),
                    T > W.windowWidth - 4 && (T = W.windowWidth - 4),
                    $("#luckysheet-freezebar-vertical").find(".luckysheet-freezebar-vertical-handle").css({
                        left: T
                    }),
                    T + v - h.rowHeaderWidth >= S + (C - S) / 2 ? (T = C - 2 - v + h.rowHeaderWidth,
                        W.freezenverticaldata = [C, _ + 1, v, W.cutVolumn(h.visibledatacolumn, _ + 1), T]) : (T = S - 2 - v + h.rowHeaderWidth,
                            W.freezenverticaldata = [S, _, v, W.cutVolumn(h.visibledatacolumn, _), T]),
                    $("#luckysheet-freezebar-vertical").find(".luckysheet-freezebar-vertical-drop").css({
                        left: T
                    }),
                    W.saveFreezen(null, null, W.freezenverticaldata, T),
                    $t()
            } else if (!!Be && Be.movestate) {
                let y = g.pageX
                    , v = g.pageY;
                $("#luckysheet-modal-dialog-slider-pivot-move").css({
                    left: y - Be.movesave.width / 2,
                    top: v - Be.movesave.height
                })
            } else if (h.luckysheet_sheet_move_status) {
                let y = $("#luckysheet-sheet-container-c").scrollLeft()
                    , v = g.pageX + y;
                if (Math.abs(g.pageX - h.luckysheet_sheet_move_data.pageX) < 3)
                    return;
                let k = $("#luckysheet-sheet-container").width()
                    , b = v - h.luckysheet_sheet_move_data.curleft - $("#luckysheet-sheet-container").offset().left;
                h.luckysheet_sheet_move_data.activeobject.css({
                    left: b
                });
                let w = ot(h.luckysheet_sheet_move_data.widthlist, b + h.luckysheet_sheet_move_data.curleft);
                h.luckysheet_sheet_move_data.cursorobject.css({
                    cursor: "move"
                }),
                    b - y <= 6 && $("#luckysheet-sheets-leftscroll").click(),
                    b - y >= k - 40 && $("#luckysheet-sheets-rightscroll").click(),
                    w != h.luckysheet_sheet_move_data.curindex && (w == -1 && b > 0 ? (w = h.luckysheet_sheet_move_data.widthlist.length - 1,
                        $("#luckysheet-sheets-item-clone").insertAfter($("#luckysheet-sheet-area div.luckysheet-sheets-item:visible").eq(w))) : w == -1 && b <= 0 ? $("#luckysheet-sheets-item-clone").insertBefore($("#luckysheet-sheet-area div.luckysheet-sheets-item:visible").eq(0)) : $("#luckysheet-sheets-item-clone").insertAfter($("#luckysheet-sheet-area div.luckysheet-sheets-item:visible").eq(w)),
                        h.luckysheet_sheet_move_data.widthlist = [],
                        $("#luckysheet-sheet-area div.luckysheet-sheets-item:visible").each(function (x) {
                            x == 0 ? h.luckysheet_sheet_move_data.widthlist.push(parseInt($(this).outerWidth())) : h.luckysheet_sheet_move_data.widthlist.push(parseInt($(this).outerWidth()) + h.luckysheet_sheet_move_data.widthlist[x - 1])
                        }),
                        h.luckysheet_sheet_move_data.curindex = $("#luckysheet-sheet-area div.luckysheet-sheets-item:visible").index($("#luckysheet-sheets-item-clone")))
            } else if (h.luckysheet_model_move_state) {
                let y = $(document).scrollTop()
                    , v = $(document).scrollLeft()
                    , k = g.pageY + y
                    , b = g.pageX + v
                    , w = $(window).height()
                    , x = $(window).width()
                    , C = h.luckysheet_model_move_obj.height()
                    , S = h.luckysheet_model_move_obj.width()
                    , _ = k - h.luckysheet_model_xy[1]
                    , T = b - h.luckysheet_model_xy[0];
                _ < 0 && (_ = 0),
                    _ + C + 62 > w && (_ = w - C - 62),
                    T < 0 && (T = 0),
                    T + S + 86 > x && (T = x - S - 86),
                    h.luckysheet_model_move_obj.css({
                        top: _,
                        left: T
                    }),
                    g.preventDefault()
            } else if (!!h.luckysheet_scroll_status || !!h.luckysheet_select_status || !!h.luckysheet_rows_selected_status || !!h.luckysheet_cols_selected_status || !!h.luckysheet_cell_selected_move || !!h.luckysheet_cell_selected_extend || !!h.luckysheet_cols_change_size || !!h.luckysheet_rows_change_size || !!h.chartparam.luckysheetCurrentChartMove || !!h.chartparam.luckysheetCurrentChartResize || !!p.rangeResize || !!p.rangeMove) {
                let y = function () {
                    if (h.luckysheet_scroll_status && !h.luckysheet_cols_change_size && !h.luckysheet_rows_change_size) {
                        let v = nt(g.pageX, g.pageY)
                            , k = $("#luckysheet-scrollbar-x").scrollLeft()
                            , b = $("#luckysheet-scrollbar-y").scrollTop()
                            , w = v[0]
                            , x = v[1]
                            , C = $("#luckysheet-cell-main").height() - 20 * h.zoomRatio
                            , S = $("#luckysheet-cell-main").width() - 60 * h.zoomRatio;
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
                    if (h.luckysheet_select_status) {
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
                        if (!ic(S, R, h.currentSheetIndex))
                            return;
                        let _srcSel = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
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
                            h.luckysheet_select_save[h.luckysheet_select_save.length - 1] = I,
                            tt(),
                            W.scrollFreezen(),
                            $("#luckysheet-alternateformat-rangeDialog").is(":visible") && $("#luckysheet-alternateformat-rangeDialog input").val(bt(h.currentSheetIndex, h.luckysheet_select_save[h.luckysheet_select_save.length - 1])),
                            Be.luckysheet_pivotTable_select_state && $("#luckysheet-pivotTable-range-selection-input").val(h.luckysheetfile[K(h.currentSheetIndex)].name + "!" + lt(h.luckysheet_select_save[0].column[0]) + (h.luckysheet_select_save[0].row[0] + 1) + ":" + lt(h.luckysheet_select_save[0].column[1]) + (h.luckysheet_select_save[0].row[1] + 1))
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
                    } else if (Xe.selectStatus) {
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
                            , I = Xe.selectRange[Xe.selectRange.length - 1]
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
                            Xe.selectRange[Xe.selectRange.length - 1] = I,
                            Lt(Xe.selectRange);
                        let V = Xe.getTxtByRange(Xe.selectRange);
                        p.rangetosheet && p.rangetosheet != h.currentSheetIndex && (V = h.luckysheetfile[K(h.currentSheetIndex)].name + "!" + V),
                            $("#luckysheet-dataVerificationRange-dialog input").val(V)
                    } else if (p.rangestart)
                        p.rangedrag(g);
                    else if (p.rangedrag_row_start)
                        p.rangedrag_row(g);
                    else if (p.rangedrag_column_start)
                        p.rangedrag_column(g);
                    else if (h.luckysheet_rows_selected_status) {
                        let k = nt(g.pageX, g.pageY)[1] + $("#luckysheet-rows-h").scrollTop();
                        if (k < 0)
                            return !1;
                        let b = wt(k)
                            , w = b[1]
                            , x = b[0]
                            , C = b[2]
                            , S = h.visibledatacolumn.length - 1
                            , _ = h.visibledatacolumn[S]
                            , T = 0
                            , A = lsDeepCopyObject(h.luckysheet_select_save[h.luckysheet_select_save.length - 1])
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
                            h.luckysheet_select_save[h.luckysheet_select_save.length - 1] = A,
                            tt(),
                            clearTimeout(h.countfuncTimeout),
                            h.countfuncTimeout = setTimeout(function () {
                                wl()
                            }, 500)
                    } else if (h.luckysheet_cols_selected_status) {
                        let k = nt(g.pageX, g.pageY)[0] + $("#luckysheet-cols-h-c").scrollLeft();
                        if (k < 0)
                            return !1;
                        let b = h.visibledatarow.length - 1
                            , w = h.visibledatarow[b]
                            , x = 0
                            , C = kt(k)
                            , S = C[1]
                            , _ = C[0]
                            , T = C[2]
                            , A = lsDeepCopyObject(h.luckysheet_select_save[h.luckysheet_select_save.length - 1])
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
                            h.luckysheet_select_save[h.luckysheet_select_save.length - 1] = A,
                            tt(),
                            clearTimeout(h.countfuncTimeout),
                            h.countfuncTimeout = setTimeout(function () {
                                wl()
                            }, 500)
                    } else if (h.luckysheet_cell_selected_move) {
                        let v = nt(g.pageX, g.pageY)
                            , k = $("#luckysheet-cell-main").scrollLeft()
                            , b = $("#luckysheet-cell-main").scrollTop()
                            , w = v[0] + k
                            , x = v[1] + b
                            , C = $(window).height() + b - h.sheetBarHeight - h.statisticBarHeight
                            , S = $(window).width() + k
                            , _ = wt(x)
                            , T = _[1]
                            , A = _[0]
                            , R = _[2]
                            , I = kt(w)
                            , F = I[1]
                            , N = I[0]
                            , D = I[2]
                            , E = h.luckysheet_cell_selected_move_index[0]
                            , P = h.luckysheet_cell_selected_move_index[1]
                            , z = h.luckysheet_select_save[0].row[0] - E + R
                            , O = h.luckysheet_select_save[0].row[1] - E + R
                            , V = h.luckysheet_select_save[0].column[0] - P + D
                            , q = h.luckysheet_select_save[0].column[1] - P + D;
                        (z < 0 || x < 0) && (z = 0,
                            O = h.luckysheet_select_save[0].row[1] - h.luckysheet_select_save[0].row[0]),
                            (V < 0 || w < 0) && (V = 0,
                                q = h.luckysheet_select_save[0].column[1] - h.luckysheet_select_save[0].column[0]),
                            (O >= h.visibledatarow[h.visibledatarow.length - 1] || x > C) && (z = h.visibledatarow.length - 1 - h.luckysheet_select_save[0].row[1] + h.luckysheet_select_save[0].row[0],
                                O = h.visibledatarow.length - 1),
                            (q >= h.visibledatacolumn[h.visibledatacolumn.length - 1] || w > S) && (V = h.visibledatacolumn.length - 1 - h.luckysheet_select_save[0].column[1] + h.luckysheet_select_save[0].column[0],
                                q = h.visibledatacolumn.length - 1),
                            N = V - 1 == -1 ? 0 : h.visibledatacolumn[V - 1],
                            F = h.visibledatacolumn[q],
                            A = z - 1 == -1 ? 0 : h.visibledatarow[z - 1],
                            T = h.visibledatarow[O],
                            $("#luckysheet-cell-selected-move").css({
                                left: N,
                                width: F - N - 2,
                                top: A,
                                height: T - A - 2,
                                display: "block"
                            })
                    } else if (h.luckysheet_cell_selected_extend) {
                        let v = nt(g.pageX, g.pageY)
                            , k = $("#luckysheet-cell-main").scrollLeft() - 5
                            , b = $("#luckysheet-cell-main").scrollTop() - 5
                            , w = v[0] + k
                            , x = v[1] + b
                            , C = $(window).height() + b - h.sheetBarHeight - h.statisticBarHeight
                            , S = $(window).width() + k
                            , _ = wt(x)
                            , T = _[1]
                            , A = _[0]
                            , R = _[2]
                            , I = kt(w)
                            , F = I[1]
                            , N = I[0]
                            , D = I[2]
                            , E = h.luckysheet_cell_selected_extend_index[0]
                            , P = h.luckysheet_cell_selected_extend_index[1]
                            , z = h.luckysheet_select_save[0].row[0]
                            , O = h.luckysheet_select_save[0].row[1]
                            , V = h.luckysheet_select_save[0].column[0]
                            , q = h.luckysheet_select_save[0].column[1];
                        (z < 0 || x < 0) && (z = 0,
                            O = h.luckysheet_select_save[0].row[1] - h.luckysheet_select_save[0].row[0]),
                            (V < 0 || w < 0) && (V = 0,
                                q = h.luckysheet_select_save[0].column[1] - h.luckysheet_select_save[0].column[0]),
                            (O >= h.visibledatarow[h.visibledatarow.length - 1] || x > C) && (z = h.visibledatarow.length - 1 - h.luckysheet_select_save[0].row[1] + h.luckysheet_select_save[0].row[0],
                                O = h.visibledatarow.length - 1),
                            (q >= h.visibledatacolumn[h.visibledatacolumn.length - 1] || w > S) && (V = h.visibledatacolumn.length - 1 - h.luckysheet_select_save[0].column[1] + h.luckysheet_select_save[0].column[0],
                                q = h.visibledatacolumn.length - 1);
                        let Y = h.luckysheet_select_save[0].top_move
                            , X = h.luckysheet_select_save[0].height_move
                            , ee = h.luckysheet_select_save[0].left_move
                            , te = h.luckysheet_select_save[0].width_move;
                        Math.abs(E - R) > Math.abs(P - D) ? R >= z && R <= O || (h.luckysheet_select_save[0].top_move >= A ? (Y = A,
                            X = h.luckysheet_select_save[0].top_move + h.luckysheet_select_save[0].height_move - A) : (Y = h.luckysheet_select_save[0].top_move,
                                X = T - h.luckysheet_select_save[0].top_move - 1)) : D >= V && D <= q || (h.luckysheet_select_save[0].left_move >= N ? (ee = N,
                                    te = h.luckysheet_select_save[0].left_move + h.luckysheet_select_save[0].width_move - N) : (ee = h.luckysheet_select_save[0].left_move,
                                        te = F - h.luckysheet_select_save[0].left_move - 1)),
                            $("#luckysheet-cell-selected-extend").css({
                                left: ee,
                                width: te,
                                top: Y,
                                height: X,
                                display: "block"
                            })
                    } else if (h.luckysheet_cols_change_size) {
                        let v = nt(g.pageX, g.pageY)
                            , k = $("#luckysheet-cols-h-c").scrollLeft()
                            , b = v[0] + k
                            , w = $(window).width()
                            , x = h.visibledatarow.length - 1
                            , C = h.visibledatarow[x]
                            , S = 0
                            , _ = kt(b)
                            , T = _[1]
                            , A = _[0]
                            , R = _[2];
                        b + 3 - h.luckysheet_cols_change_size_start[0] > 30 && b < w + k - 100 && ($("#luckysheet-change-size-line").css({
                            left: b
                        }),
                            $("#luckysheet-cols-change-size").css({
                                left: b - 2
                            }))
                    } else if (h.luckysheet_rows_change_size) {
                        let v = nt(g.pageX, g.pageY)
                            , k = $("#luckysheet-rows-h").scrollTop()
                            , b = v[1] + k
                            , w = $(window).height()
                            , x = wt(b)
                            , C = x[1]
                            , S = x[0]
                            , _ = x[2];
                        b + 3 - h.luckysheet_rows_change_size_start[0] > 19 && b < w + k - 200 && ($("#luckysheet-change-size-line").css({
                            top: b
                        }),
                            $("#luckysheet-rows-change-size").css({
                                top: b
                            }))
                    } else if (h.chartparam.luckysheetCurrentChartMove) {
                        let v = nt(g.pageX, g.pageY)
                            , k = v[0] + $("#luckysheet-cell-main").scrollLeft()
                            , b = v[1] + $("#luckysheet-cell-main").scrollTop()
                            , w = h.chartparam.luckysheetCurrentChartMoveObj.height()
                            , x = h.chartparam.luckysheetCurrentChartMoveObj.width()
                            , C = b - h.chartparam.luckysheetCurrentChartMoveXy[1]
                            , S = k - h.chartparam.luckysheetCurrentChartMoveXy[0];
                        if (C < 0 && (C = 0),
                            C + w + 42 + 6 > h.chartparam.luckysheetCurrentChartMoveWinH && (C = h.chartparam.luckysheetCurrentChartMoveWinH - w - 42 - 6),
                            S < 0 && (S = 0),
                            S + x + 22 + 36 > h.chartparam.luckysheetCurrentChartMoveWinW && (S = h.chartparam.luckysheetCurrentChartMoveWinW - x - 22 - 36),
                            h.chartparam.luckysheetCurrentChartMoveObj.css({
                                top: C,
                                left: S
                            }),
                            W.freezenhorizontaldata != null || W.freezenverticaldata != null) {
                            W.scrollAdapt();
                            let _ = h.chartparam.luckysheetCurrentChartMoveObj.offset()
                                , T = h.chartparam.luckysheetCurrentChartMoveObj.position();
                            h.chartparam.luckysheetCurrentChartMoveXy = [g.pageX - _.left, g.pageY - _.top, T.left, T.top, $("#luckysheet-scrollbar-x").scrollLeft(), $("#luckysheet-scrollbar-y").scrollTop()]
                        }
                    } else if (h.chartparam.luckysheetCurrentChartResize) {
                        let v = $("#luckysheet-cell-main").scrollTop()
                            , k = $("#luckysheet-cell-main").scrollLeft()
                            , b = nt(g.pageX, g.pageY)
                            , w = b[0] + k
                            , x = b[1] + v;
                        if (w < 0 || x < 0)
                            return !1;
                        let C = h.chartparam.luckysheetCurrentChartResizeObj.height()
                            , S = h.chartparam.luckysheetCurrentChartResizeObj.width()
                            , _ = x - h.chartparam.luckysheetCurrentChartResizeXy[1]
                            , T = w - h.chartparam.luckysheetCurrentChartResizeXy[0]
                            , A = h.chartparam.luckysheetCurrentChartResizeXy[5]
                            , R = h.chartparam.luckysheetCurrentChartResizeXy[3]
                            , I = h.chartparam.luckysheetCurrentChartResizeXy[4]
                            , F = h.chartparam.luckysheetCurrentChartResizeXy[2];
                        (h.chartparam.luckysheetCurrentChartResize == "lm" || h.chartparam.luckysheetCurrentChartResize == "lt" || h.chartparam.luckysheetCurrentChartResize == "lb") && (I = w,
                            F = h.chartparam.luckysheetCurrentChartResizeXy[2] - T,
                            I > h.chartparam.luckysheetCurrentChartResizeXy[2] + h.chartparam.luckysheetCurrentChartResizeXy[4] - 60 ? (I = h.chartparam.luckysheetCurrentChartResizeXy[2] + h.chartparam.luckysheetCurrentChartResizeXy[4] - 60,
                                F = h.chartparam.luckysheetCurrentChartResizeXy[2] - (h.chartparam.luckysheetCurrentChartResizeXy[2] + h.chartparam.luckysheetCurrentChartResizeXy[4] - 60 - h.chartparam.luckysheetCurrentChartResizeXy[0])) : I <= 0 && (I = 0,
                                    F = h.chartparam.luckysheetCurrentChartResizeXy[2] + h.chartparam.luckysheetCurrentChartResizeXy[0])),
                            (h.chartparam.luckysheetCurrentChartResize == "rm" || h.chartparam.luckysheetCurrentChartResize == "rt" || h.chartparam.luckysheetCurrentChartResize == "rb") && (F = h.chartparam.luckysheetCurrentChartResizeXy[2] + T,
                                F < 60 ? F = 60 : F >= h.chartparam.luckysheetCurrentChartResizeWinW - h.chartparam.luckysheetCurrentChartResizeXy[4] - 22 - 36 && (F = h.chartparam.luckysheetCurrentChartResizeWinW - h.chartparam.luckysheetCurrentChartResizeXy[4] - 22 - 36)),
                            (h.chartparam.luckysheetCurrentChartResize == "mt" || h.chartparam.luckysheetCurrentChartResize == "lt" || h.chartparam.luckysheetCurrentChartResize == "rt") && (A = x,
                                R = h.chartparam.luckysheetCurrentChartResizeXy[3] - _,
                                A > h.chartparam.luckysheetCurrentChartResizeXy[3] + h.chartparam.luckysheetCurrentChartResizeXy[5] - 60 ? (A = h.chartparam.luckysheetCurrentChartResizeXy[3] + h.chartparam.luckysheetCurrentChartResizeXy[5] - 60,
                                    R = h.chartparam.luckysheetCurrentChartResizeXy[3] - (h.chartparam.luckysheetCurrentChartResizeXy[3] + h.chartparam.luckysheetCurrentChartResizeXy[5] - 60 - h.chartparam.luckysheetCurrentChartResizeXy[1])) : A <= 0 && (A = 0,
                                        R = h.chartparam.luckysheetCurrentChartResizeXy[3] + h.chartparam.luckysheetCurrentChartResizeXy[1])),
                            (h.chartparam.luckysheetCurrentChartResize == "mb" || h.chartparam.luckysheetCurrentChartResize == "lb" || h.chartparam.luckysheetCurrentChartResize == "rb") && (R = h.chartparam.luckysheetCurrentChartResizeXy[3] + _,
                                R < 60 ? R = 60 : R >= h.chartparam.luckysheetCurrentChartResizeWinH - h.chartparam.luckysheetCurrentChartResizeXy[5] - 42 - 6 && (R = h.chartparam.luckysheetCurrentChartResizeWinH - h.chartparam.luckysheetCurrentChartResizeXy[5] - 42 - 6));
                        let N = {
                            top: A,
                            left: I,
                            height: R,
                            width: F
                        };
                        h.chartparam.luckysheetCurrentChartResizeObj.css(N),
                            h.resizeChart(h.chartparam.luckysheetCurrentChart)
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
                        w.isFixedPos && (T = h.infobarHeight + h.toolbarHeight + h.calculatebarHeight + h.columnHeaderHeight,
                            A = T + h.cellmainHeight - h.cellMainSrollBarSize - x,
                            R = h.rowHeaderWidth,
                            I = R + h.cellmainWidth - h.cellMainSrollBarSize - C),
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
                            let q = h.infobarHeight + h.toolbarHeight + h.calculatebarHeight + h.columnHeaderHeight
                                , Y = h.rowHeaderWidth;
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
                                            A > q + h.cellmainHeight - h.cellMainSrollBarSize - T && (A = q + h.cellmainHeight - h.cellMainSrollBarSize - T,
                                                I = Math.round(A * (C[2] / C[3])),
                                                R = C[4] - C[6] + C[2] - I)) : F == "rt" ? (R = C[4] - C[6],
                                                    I = C[2] + _,
                                                    I < 1 && (I = 1),
                                                    I > Y + h.cellmainWidth - h.cellMainSrollBarSize - R && (I = Y + h.cellmainWidth - h.cellMainSrollBarSize - R),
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
                                                            I > Y + h.cellmainWidth - h.cellMainSrollBarSize - R && (I = Y + h.cellmainWidth - h.cellMainSrollBarSize - R),
                                                            T = C[5] - C[7],
                                                            A = C[3]) : F == "rb" ? (R = C[4] - C[6],
                                                                I = C[2] + _,
                                                                I < 1 && (I = 1),
                                                                I > Y + h.cellmainWidth - h.cellMainSrollBarSize - R && (I = Y + h.cellmainWidth - h.cellMainSrollBarSize - R),
                                                                A = Math.round(I * (C[3] / C[2])),
                                                                T = C[5] - C[7],
                                                                A < 1 && (A = 1,
                                                                    I = Math.round(A * (C[2] / C[3]))),
                                                                A > q + h.cellmainHeight - h.cellMainSrollBarSize - T && (A = q + h.cellmainHeight - h.cellMainSrollBarSize - T,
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
                                                                            A > q + h.cellmainHeight - h.cellMainSrollBarSize - T && (A = q + h.cellmainHeight - h.cellMainSrollBarSize - T))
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
                        let D = h.toJsonOptions && h.toJsonOptions.imageUrlHandle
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
                        p.rangeResize ? p.rangeResizeDraging(g, p.rangeResizeObj, p.rangeResizexy, p.rangeResize, p.rangeResizeWinW, p.rangeResizeWinH, h.ch_width, h.rh_height) : p.rangeMove ? p.rangeMoveDraging(g, p.rangeMovexy, p.rangeMoveObj.data("range"), p.rangeMoveObj, h.sheetBarHeight, h.statisticBarHeight) : h.chart_selection.rangeResize ? h.chart_selection.rangeResizeDraging(g, h.sheetBarHeight, h.statisticBarHeight) : h.chart_selection.rangeMove && h.chart_selection.rangeMoveDraging(g, h.sheetBarHeight, h.statisticBarHeight);
                    h.jfautoscrollTimeout = window.requestAnimationFrame(y)
                };
                h.luckysheet_select_status && (clearTimeout(h.countfuncTimeout),
                    h.countfuncTimeout = setTimeout(function () {
                        wl()
                    }, 500)),
                    h.jfautoscrollTimeout = window.requestAnimationFrame(y)
            }
        }),
            $(document).on("mouseup.luckysheetEvent", function (g) {
                if (me && me.hook && me.hook.sheetMouseup) {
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
                        , ee = be.mergeborer(h.flowdata, O, X);
                    ee && (P = ee.row[1],
                        z = ee.row[0],
                        O = ee.row[2],
                        q = ee.column[1],
                        Y = ee.column[0],
                        X = ee.column[2]);
                    let te = ve.getSheetByIndex()
                        , ce = {
                            functionResizeStatus: p.functionResizeStatus,
                            horizontalmoveState: !!W.horizontalmovestate,
                            verticalmoveState: !!W.verticalmovestate,
                            pivotTableMoveState: !!Be && Be.movestate,
                            sheetMoveStatus: h.luckysheet_sheet_move_status,
                            scrollStatus: !!h.luckysheet_scroll_status,
                            selectStatus: !!h.luckysheet_select_status,
                            rowsSelectedStatus: !!h.luckysheet_rows_selected_status,
                            colsSelectedStatus: !!h.luckysheet_cols_selected_status,
                            cellSelectedMove: !!h.luckysheet_cell_selected_move,
                            cellSelectedExtend: !!h.luckysheet_cell_selected_extend,
                            colsChangeSize: !!h.luckysheet_cols_change_size,
                            rowsChangeSize: !!h.luckysheet_rows_change_size,
                            chartMove: !!h.chartparam.luckysheetCurrentChartMove,
                            chartResize: !!h.chartparam.luckysheetCurrentChartResize,
                            rangeResize: !!p.rangeResize,
                            rangeMove: !!p.rangeMove
                        }
                        , se = $("#luckysheetTableContent").get(0).getContext("2d");
                    Je.createHookFunction("sheetMouseup", h.flowdata[O][X], {
                        r: O,
                        c: X,
                        start_r: z,
                        start_c: Y,
                        end_r: P,
                        end_c: q
                    }, te, ce, se)
                }
                if (h.luckysheet_select_status && (clearTimeout(h.countfuncTimeout),
                    h.countfuncTimeout = setTimeout(function () {
                        wl()
                    }, 0),
                    be.luckysheetPaintModelOn && (xt.pasteHandlerOfPaintModel(h.luckysheet_copy_save),
                        be.luckysheetPaintSingle && be.cancelPaintModel())),
                    h.luckysheet_select_status = !1,
                    window.cancelAnimationFrame(h.jfautoscrollTimeout),
                    h.luckysheet_scroll_status = !1,
                    $("#luckysheet-cell-selected").find(".luckysheet-cs-fillhandle").css("cursor", "crosshair").end().find(".luckysheet-cs-draghandle").css("cursor", "move"),
                    $("#luckysheet-cell-main, #luckysheetTableContent, #luckysheet-sheettable_0").css("cursor", "default"),
                    h.luckysheet_rows_selected_status = !1,
                    h.luckysheet_cols_selected_status = !1,
                    h.luckysheet_model_move_state = !1,
                    p.functionResizeStatus && (p.functionResizeStatus = !1,
                        $("#luckysheet-wa-calculate-size").removeAttr("style")),
                    W.horizontalmovestate && (W.horizontalmovestate = !1,
                        $("#luckysheet-freezebar-horizontal").removeClass("luckysheet-freezebar-active"),
                        $("#luckysheet-freezebar-horizontal").find(".luckysheet-freezebar-horizontal-handle").css("cursor", "-webkit-grab"),
                        W.freezenhorizontaldata[4] <= h.columnHeaderHeight && W.cancelFreezenHorizontal(),
                        W.createAssistCanvas(),
                        He()),
                    W.verticalmovestate && (W.verticalmovestate = !1,
                        $("#luckysheet-freezebar-vertical").removeClass("luckysheet-freezebar-active"),
                        $("#luckysheet-freezebar-vertical").find(".luckysheet-freezebar-vertical-handle").css("cursor", "-webkit-grab"),
                        W.freezenverticaldata[4] <= h.rowHeaderWidth && W.cancelFreezenVertical(),
                        W.createAssistCanvas(),
                        He()),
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
                    h.luckysheet_sheet_move_status && (h.luckysheet_sheet_move_status = !1,
                        h.luckysheet_sheet_move_data.activeobject.insertBefore($("#luckysheet-sheets-item-clone")),
                        h.luckysheet_sheet_move_data.activeobject.removeAttr("style"),
                        $("#luckysheet-sheets-item-clone").remove(),
                        h.luckysheet_sheet_move_data.cursorobject.css({
                            cursor: "pointer"
                        }),
                        h.luckysheet_sheet_move_data = {},
                        ve.reOrderAllSheet()),
                    clearTimeout(h.chartparam.luckysheetCurrentChartMoveTimeout),
                    h.chartparam.luckysheetCurrentChartMove && (h.chartparam.luckysheetCurrentChartMove = !1,
                        h.chartparam.luckysheetInsertChartTosheetChange)) {
                    var y = h.chartparam.luckysheetCurrentChartMoveObj.css("top")
                        , v = h.chartparam.luckysheetCurrentChartMoveObj.css("left")
                        , k = $("#luckysheet-cell-main").scrollLeft()
                        , b = $("#luckysheet-cell-main").scrollTop()
                        , w = h.chartparam.luckysheetCurrentChartMoveXy[2]
                        , x = h.chartparam.luckysheetCurrentChartMoveXy[3]
                        , C = h.chartparam.luckysheetCurrentChartMoveXy[4]
                        , S = h.chartparam.luckysheetCurrentChartMoveXy[5]
                        , _ = h.chartparam.luckysheetCurrentChartMoveObj.find(".luckysheet-modal-dialog-content").attr("id");
                    h.jfredo.push({
                        type: "moveChart",
                        chart_id: _,
                        sheetIndex: h.currentSheetIndex,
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
                if (h.chartparam.luckysheetCurrentChartResize && (h.chartparam.luckysheetCurrentChartResize = null,
                    h.chartparam.luckysheetInsertChartTosheetChange)) {
                    var T = h.chartparam.luckysheetCurrentChartResizeObj.height()
                        , A = h.chartparam.luckysheetCurrentChartResizeObj.width()
                        , k = $("#luckysheet-cell-main").scrollLeft()
                        , b = $("#luckysheet-cell-main").scrollTop()
                        , y = h.chartparam.luckysheetCurrentChartMoveObj.css("top")
                        , v = h.chartparam.luckysheetCurrentChartMoveObj.css("left")
                        , _ = h.chartparam.luckysheetCurrentChartResizeObj.find(".luckysheet-modal-dialog-content").attr("id")
                        , R = h.chartparam.luckysheetCurrentChartResizeXy[2]
                        , I = h.chartparam.luckysheetCurrentChartResizeXy[3]
                        , w = h.chartparam.luckysheetCurrentChartResizeXy[4]
                        , x = h.chartparam.luckysheetCurrentChartResizeXy[5]
                        , C = h.chartparam.luckysheetCurrentChartResizeXy[6]
                        , S = h.chartparam.luckysheetCurrentChartResizeXy[7];
                    h.jfredo.push({
                        type: "resizeChart",
                        chart_id: _,
                        sheetIndex: h.currentSheetIndex,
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
                if (p.rangeResize && p.rangeResizeDragged(g, p.rangeResizeObj, p.rangeResize, p.rangeResizexy, p.rangeResizeWinW, p.rangeResizeWinH),
                    Re.move && Re.moveImgItem(),
                    Re.resize && Re.resizeImgItem(),
                    Re.cropChange && Re.cropChangeImgItem(),
                    Ve.move) {
                    Ve.move = !1;
                    let F = Ve.currentObj.closest(".luckysheet-postil-show").attr("id")
                        , N = F.split("luckysheet-postil-show_")[1].split("_")[0]
                        , D = F.split("luckysheet-postil-show_")[1].split("_")[1]
                        , E = we.deepCopyFlowData(h.flowdata)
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
                        , E = we.deepCopyFlowData(h.flowdata)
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
                if (h.luckysheet_rows_change_size) {
                    h.luckysheet_rows_change_size = !1,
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
                        , q = D + 3 - h.luckysheet_rows_change_size_start[0];
                    D + 3 - h.luckysheet_rows_change_size_start[0] < 19 && (q = 19),
                        D >= E - 200 + N && (q = E - 200 - h.luckysheet_rows_change_size_start[0] + N);
                    let Y = lsDeepCopyObject(h.config);
                    Y.rowlen == null && (Y.rowlen = {}),
                        Y.customHeight == null && (Y.customHeight = {}),
                        Y.customHeight[h.luckysheet_rows_change_size_start[1]] = 1;
                    let X = h.luckysheet_rows_change_size_start[1]
                        , ee = !1;
                    h.luckysheet_select_save.length > 0 && h.luckysheet_select_save.filter(ce => ce.row_select).some(ce => (X >= ce.row[0] && X <= ce.row[1] && (ee = !0),
                        ee)),
                        ee ? h.luckysheet_select_save.filter(ce => ce.row_select).forEach(ce => {
                            for (let se = ce.row[0]; se <= ce.row[1]; se++)
                                Y.rowlen[se] = Math.ceil(q / h.zoomRatio)
                        }
                        ) : Y.rowlen[h.luckysheet_rows_change_size_start[1]] = Math.ceil(q / h.zoomRatio);
                    let te = Re.moveChangeSize("row", h.luckysheet_rows_change_size_start[1], q);
                    h.clearjfundo && (h.jfundo.length = 0,
                        h.jfredo.push({
                            type: "resize",
                            ctrlType: "resizeR",
                            sheetIndex: h.currentSheetIndex,
                            config: lsDeepCopyObject(h.config),
                            curconfig: lsDeepCopyObject(Y),
                            images: lsDeepCopyObject(Re.images),
                            curImages: lsDeepCopyObject(te)
                        })),
                        h.config = Y,
                        h.luckysheetfile[K(h.currentSheetIndex)].config = h.config,
                        ne.saveParam("cg", h.currentSheetIndex, Y.rowlen, {
                            k: "rowlen"
                        }),
                        h.luckysheetfile[K(h.currentSheetIndex)].images = te,
                        ne.saveParam("all", h.currentSheetIndex, te, {
                            k: "images"
                        }),
                        Re.images = te,
                        Re.allImagesShow(),
                        Ct(h.flowdata.length, null)
                }
                if (h.luckysheet_cols_change_size) {
                    h.luckysheet_cols_change_size = !1,
                        $("#luckysheet-change-size-line").hide(),
                        $("#luckysheet-cols-change-size").css("opacity", 0),
                        $("#luckysheet-sheettable, #luckysheet-cols-h-c, .luckysheet-cols-h-cells, .luckysheet-cols-h-cells canvas").css("cursor", "default");
                    let F = nt(g.pageX, g.pageY)
                        , N = $("#luckysheet-cols-h-c").scrollLeft()
                        , D = F[0] + N
                        , E = $(window).width()
                        , P = h.visibledatarow.length - 1
                        , z = h.visibledatarow[P]
                        , O = 0
                        , V = kt(D)
                        , q = V[1]
                        , Y = V[0]
                        , X = V[2]
                        , ee = D + 3 - h.luckysheet_cols_change_size_start[0]
                        , te = h.defaultcollen;
                    if (h.config.columnlen != null && h.config.columnlen[h.luckysheet_cols_change_size_start[1]] != null && (te = h.config.columnlen[h.luckysheet_cols_change_size_start[1]]),
                        Math.abs(ee - te) < 3)
                        return;
                    D + 3 - h.luckysheet_cols_change_size_start[0] < 30 && (ee = 30),
                        D >= E - 100 + N && (ee = E - 100 - h.luckysheet_cols_change_size_start[0] + N);
                    let ce = lsDeepCopyObject(h.config);
                    ce.columnlen == null && (ce.columnlen = {}),
                        ce.customWidth == null && (ce.customWidth = {}),
                        ce.customWidth[h.luckysheet_cols_change_size_start[1]] = 1;
                    let se = h.luckysheet_cols_change_size_start[1]
                        , ie = !1;
                    h.luckysheet_select_save.length > 0 && h.luckysheet_select_save.filter(he => he.column_select).some(he => (se >= he.column[0] && se <= he.column[1] && (ie = !0),
                        ie)),
                        ie ? h.luckysheet_select_save.filter(he => he.column_select).forEach(he => {
                            for (let J = he.column[0]; J <= he.column[1]; J++)
                                ce.columnlen[J] = Math.ceil(ee / h.zoomRatio)
                        }
                        ) : ce.columnlen[h.luckysheet_cols_change_size_start[1]] = Math.ceil(ee / h.zoomRatio);
                    let ue = Re.moveChangeSize("column", h.luckysheet_cols_change_size_start[1], ee);
                    h.clearjfundo && (h.jfundo.length = 0,
                        h.jfredo.push({
                            type: "resize",
                            ctrlType: "resizeC",
                            sheetIndex: h.currentSheetIndex,
                            config: lsDeepCopyObject(h.config),
                            curconfig: lsDeepCopyObject(ce),
                            images: lsDeepCopyObject(Re.images),
                            curImages: lsDeepCopyObject(ue)
                        })),
                        h.config = ce,
                        h.luckysheetfile[K(h.currentSheetIndex)].config = h.config,
                        ne.saveParam("cg", h.currentSheetIndex, ce.columnlen, {
                            k: "columnlen"
                        }),
                        h.luckysheetfile[K(h.currentSheetIndex)].images = ue,
                        ne.saveParam("all", h.currentSheetIndex, ue, {
                            k: "images"
                        }),
                        Re.images = ue,
                        Re.allImagesShow(),
                        Ct(null, h.flowdata[0].length),
                        setTimeout(function () {
                            He()
                        }, 1)
                }
                if (p.rangeMove && p.rangeMoveDragged(p.rangeMoveObj),
                    h.luckysheet_cell_selected_move) {
                    $("#luckysheet-cell-selected-move").hide(),
                        h.luckysheet_cell_selected_move = !1;
                    let F = nt(g.pageX, g.pageY);
                    if (!gr(h.luckysheet_select_save, h.currentSheetIndex))
                        return;
                    let N = $("#luckysheet-cell-main").scrollLeft()
                        , D = $("#luckysheet-cell-main").scrollTop()
                        , E = F[0] + N
                        , P = F[1] + D
                        , z = $(window).height() + D - h.sheetBarHeight - h.statisticBarHeight
                        , O = $(window).width() + N
                        , V = wt(P)[2]
                        , q = kt(E)[2]
                        , Y = h.luckysheet_cell_selected_move_index[0]
                        , X = h.luckysheet_cell_selected_move_index[1];
                    if (V == Y && q == X)
                        return;
                    let ee = we.deepCopyFlowData(h.flowdata)
                        , te = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
                        , ce = Nt(te)
                        , se = lsDeepCopyObject(h.config);
                    if (se.merge == null && (se.merge = {}),
                        se.rowlen == null && (se.rowlen = {}),
                        Dt(se, te.row[0], te.row[1], te.column[0], te.column[1])) {
                        de() ? alert(l.noMerge) : U.info('<i class="fa fa-exclamation-triangle"></i>', l.noMerge);
                        return
                    }
                    let ie = te.row[0] - Y + V
                        , ue = te.row[1] - Y + V
                        , he = te.column[0] - X + q
                        , J = te.column[1] - X + q;
                    if (!gr([{
                        row: [ie, ue],
                        column: [he, J]
                    }], h.currentSheetIndex))
                        return;
                    if ((ie < 0 || P < 0) && (ie = 0,
                        ue = te.row[1] - te.row[0]),
                        (he < 0 || E < 0) && (he = 0,
                            J = te.column[1] - te.column[0]),
                        (ue >= h.visibledatarow[h.visibledatarow.length - 1] || P > z) && (ie = h.visibledatarow.length - 1 - te.row[1] + te.row[0],
                            ue = h.visibledatarow.length - 1),
                        (J >= h.visibledatacolumn[h.visibledatacolumn.length - 1] || E > O) && (he = h.visibledatacolumn.length - 1 - te.column[1] + te.column[0],
                            J = h.visibledatacolumn.length - 1),
                        Dt(se, ie, ue, he, J)) {
                        de() ? alert(l.noMerge) : U.info('<i class="fa fa-exclamation-triangle"></i>', l.noMerge);
                        return
                    }
                    let G = Ur(h.currentSheetIndex)
                        , le = null;
                    for (let _e = te.row[0]; _e <= te.row[1]; _e++) {
                        _e in se.rowlen && (le = !0);
                        for (let Pe = te.column[0]; Pe <= te.column[1]; Pe++) {
                            let Ue = ee[_e][Pe];
                            L(Ue) == "object" && "mc" in Ue && Ue.mc.r + "_" + Ue.mc.c in se.merge && delete se.merge[Ue.mc.r + "_" + Ue.mc.c],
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
                                L(Ue) == "object" && "mc" in Ue) {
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
                    let oe = lsDeepCopyArray(h.luckysheetfile[K(h.currentSheetIndex)].luckysheet_conditionformat_save);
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
                    h.luckysheet_select_save[0].row_focus == h.luckysheet_select_save[0].row[0] ? Fe = ie : Fe = ue;
                    let ae;
                    h.luckysheet_select_save[0].column_focus == h.luckysheet_select_save[0].column[0] ? ae = he : ae = J;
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
                        Ye(ee, Ne, {
                            cfg: se,
                            RowlChange: le,
                            cdformat: oe
                        }),
                        tt(),
                        $("#luckysheet-sheettable").css("cursor", "default"),
                        clearTimeout(h.countfuncTimeout),
                        h.countfuncTimeout = setTimeout(function () {
                            wl()
                        }, 500)
                }
                if (h.chart_selection.rangeMove && h.chart_selection.rangeMoveDragged(),
                    h.chart_selection.rangeResize && h.chart_selection.rangeResizeDragged(),
                    h.luckysheet_cell_selected_extend) {
                    if (h.luckysheet_cell_selected_extend = !1,
                        $("#luckysheet-cell-selected-extend").hide(),
                        !gr(h.luckysheet_select_save, h.currentSheetIndex))
                        return;
                    let F = nt(g.pageX, g.pageY)
                        , N = $("#luckysheet-cell-main").scrollLeft()
                        , D = $("#luckysheet-cell-main").scrollTop()
                        , E = F[0] + N - 5
                        , P = F[1] + D - 5
                        , z = $(window).height() + D - h.sheetBarHeight - h.statisticBarHeight
                        , O = $(window).width() + N
                        , V = wt(P)
                        , q = V[1]
                        , Y = V[0]
                        , X = V[2]
                        , ee = kt(E)
                        , te = ee[1]
                        , ce = ee[0]
                        , se = ee[2]
                        , ie = h.luckysheet_cell_selected_extend_index[0]
                        , ue = h.luckysheet_cell_selected_extend_index[1]
                        , he = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
                        , J = he.row[0]
                        , G = he.row[1]
                        , le = he.column[0]
                        , pe = he.column[1];
                    (J < 0 || P < 0) && (J = 0,
                        G = he.row[1] - he.row[0]),
                        (le < 0 || E < 0) && (le = 0,
                            pe = he.column[1] - he.column[0]),
                        (G >= h.visibledatarow[h.visibledatarow.length - 1] || P > z) && (J = h.visibledatarow.length - 1 - he.row[1] + he.row[0],
                            G = h.visibledatarow.length - 1),
                        (pe >= h.visibledatacolumn[h.visibledatacolumn.length - 1] || E > O) && (le = h.visibledatacolumn.length - 1 - he.column[1] + he.column[0],
                            pe = h.visibledatacolumn.length - 1),
                        ll.copyRange = {
                            row: lsDeepCopyArray(he.row),
                            column: lsDeepCopyArray(he.column)
                        };
                    let oe = ll.typeItemHide();
                    if (!oe[0] && !oe[1] && !oe[2] && !oe[3] && !oe[4] && !oe[5] && !oe[6] ? ll.applyType = "0" : ll.applyType = "1",
                        Math.abs(ie - X) > Math.abs(ue - se)) {
                        if (X >= J && X <= G)
                            return;
                        if (h.luckysheet_select_save[0].top_move >= Y) {
                            if (ll.applyRange = {
                                row: [X, he.row[0] - 1],
                                column: he.column
                            },
                                ll.direction = "up",
                                J -= he.row[0] - X,
                                Be.isPivotRange(J, pe)) {
                                U.info(l.affectPivot, "");
                                return
                            }
                        } else if (ll.applyRange = {
                            row: [he.row[1] + 1, X],
                            column: he.column
                        },
                            ll.direction = "down",
                            G += X - he.row[1],
                            Be.isPivotRange(G, pe)) {
                            U.info(l.affectPivot, "");
                            return
                        }
                    } else {
                        if (se >= le && se <= pe)
                            return;
                        if (h.luckysheet_select_save[0].left_move >= ce) {
                            if (ll.applyRange = {
                                row: he.row,
                                column: [se, he.column[0] - 1]
                            },
                                ll.direction = "left",
                                le -= he.column[0] - se,
                                Be.isPivotRange(G, le)) {
                                U.info(l.affectPivot, "");
                                return
                            }
                        } else if (ll.applyRange = {
                            row: he.row,
                            column: [he.column[1] + 1, se]
                        },
                            ll.direction = "right",
                            pe += se - he.column[1],
                            Be.isPivotRange(G, pe)) {
                            U.info(l.affectPivot, "");
                            return
                        }
                    }
                    if (h.config.merge != null) {
                        let Fe = !1;
                        for (let ae = he.row[0]; ae <= he.row[1]; ae++)
                            for (let Ne = he.column[0]; Ne <= he.column[1]; Ne++) {
                                let qe = h.flowdata[ae][Ne];
                                if (qe != null && qe.mc != null) {
                                    Fe = !0;
                                    break
                                }
                            }
                        if (Fe) {
                            de() ? alert(l.noMerge) : U.info(l.noMerge, "");
                            return
                        }
                        for (let ae = J; ae <= G; ae++)
                            for (let Ne = le; Ne <= pe; Ne++) {
                                let qe = h.flowdata[ae][Ne];
                                if (qe != null && qe.mc != null) {
                                    Fe = !0;
                                    break
                                }
                            }
                        if (Fe) {
                            de() ? alert(l.noMerge) : U.info(l.noMerge, "");
                            return
                        }
                    }
                    he.row = [J, G],
                        he.column = [le, pe],
                        ll.update(),
                        ll.createIcon(),
                        $("#luckysheet-cell-selected-move").hide(),
                        $("#luckysheet-sheettable").css("cursor", "default"),
                        clearTimeout(h.countfuncTimeout),
                        h.countfuncTimeout = setTimeout(function () {
                            wl()
                        }, 500)
                }
            }),
            $(".luckysheet-grid-container, #luckysheet-rightclick-menu").on("contextmenu", function (g) {
                g.preventDefault()
            }),
            $("#luckysheet-cell-main div.luckysheet-cs-draghandle").mousedown(function (g) {
                if (de() || h.allowEdit === !1)
                    return;
                $("#luckysheet-cell-selected").find(".luckysheet-cs-fillhandle").css("cursor", "move").end().find(".luckysheet-cs-draghandle").css("cursor", "move"),
                    $("#luckysheet-cell-main, #luckysheetTableContent, #luckysheet-sheettable_0").css("cursor", "move"),
                    h.luckysheet_cell_selected_move = !0,
                    h.luckysheet_scroll_status = !0;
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
                h.luckysheet_cell_selected_move_index = [C, A],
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
                de() || h.allowEdit === !1 || ($("#luckysheet-cell-selected").find(".luckysheet-cs-fillhandle").css("cursor", "crosshair").end().find(".luckysheet-cs-draghandle").css("cursor", "crosshair"),
                    $("#luckysheet-cell-main, #luckysheetTableContent, #luckysheet-sheettable_0").css("cursor", "crosshair"),
                    h.luckysheet_cell_selected_extend_time = setTimeout(function () {
                        h.luckysheet_cell_selected_extend = !0,
                            h.luckysheet_scroll_status = !0;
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
                        h.luckysheet_cell_selected_extend_index = [C, A],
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
                clearTimeout(h.luckysheet_cell_selected_extend_time),
                    event.stopPropagation()
            }).dblclick(function () {
                let g = h.luckysheet_select_save[0]
                    , y = g.row[0]
                    , v = g.row[1]
                    , k = g.column[0]
                    , b = g.column[1];
                if (Be.isPivotRange(y, k))
                    return;
                let w = !1
                    , x = 0;
                for (let S = v + 1; S < h.flowdata.length; S++)
                    if (k - 1 >= 0 && b + 1 < h.flowdata[0].length) {
                        let _ = h.flowdata[S][k - 1]
                            , T = h.flowdata[S][b + 1];
                        if (S == v + 1)
                            if ((_ == null || fe(_.v)) && (T == null || fe(T.v))) {
                                w = !1;
                                break
                            } else
                                w = !0,
                                    x++;
                        else {
                            if ((_ == null || fe(_.v)) && (T == null || fe(T.v)))
                                break;
                            x++
                        }
                    } else if (k - 1 >= 0) {
                        let _ = h.flowdata[S][k - 1];
                        if (S == v + 1)
                            if (_ == null || fe(_.v)) {
                                w = !1;
                                break
                            } else
                                w = !0,
                                    x++;
                        else {
                            if (_ == null || fe(_.v))
                                break;
                            x++
                        }
                    } else if (b + 1 < h.flowdata[0].length) {
                        let _ = h.flowdata[S][b + 1];
                        if (S == v + 1)
                            if (_ == null || fe(_.v)) {
                                w = !1;
                                break
                            } else
                                w = !0,
                                    x++;
                        else {
                            if (_ == null || fe(_.v))
                                break;
                            x++
                        }
                    }
                if (!w || x == 0) {
                    event.stopPropagation();
                    return
                }
                ll.copyRange = {
                    row: [y, v],
                    column: [k, b]
                };
                let C = ll.typeItemHide();
                !C[0] && !C[1] && !C[2] && !C[3] && !C[4] && !C[5] && !C[6] ? ll.applyType = "0" : ll.applyType = "1",
                    ll.applyRange = {
                        row: [v + 1, v + x],
                        column: [k, b]
                    },
                    ll.direction = "down",
                    h.luckysheet_select_save = [{
                        row: [y, v + x],
                        column: [k, b]
                    }],
                    ll.update(),
                    ll.createIcon(),
                    $("#luckysheet-cell-selected-move").hide(),
                    $("#luckysheet-sheettable").css("cursor", "default"),
                    clearTimeout(h.countfuncTimeout),
                    h.countfuncTimeout = setTimeout(function () {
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
                if (v == "" && (v = me.addRowCount || 100),
                    isNaN(parseInt(v))) {
                    de() ? alert(a.tipInputNumber) : U.info("error", a.tipInputNumber);
                    return
                }
                if (v = parseInt(v),
                    v < 1 || v > 100) {
                    de() ? alert(a.tipInputNumberLimit) : U.info("error", a.tipInputNumberLimit);
                    return
                }
                Sr("row", h.flowdata.length - 1, v)
            }),
            $("#luckysheet-bottom-return-top").on("click", function (g) {
                $("#luckysheet-scrollbar-y").scrollTop(0)
            }),
            $("#luckysheet-copy-btn, #luckysheet-cols-copy-btn, #luckysheet-paste-btn-title").click(function (g) {
                if ($(this).parent().hide(),
                    h.config.merge != null) {
                    let v = !1;
                    for (let k = 0; k < h.luckysheet_select_save.length; k++) {
                        let b = h.luckysheet_select_save[k].row[0]
                            , w = h.luckysheet_select_save[k].row[1]
                            , x = h.luckysheet_select_save[k].column[0]
                            , C = h.luckysheet_select_save[k].column[1];
                        if (v = Dt(h.config, b, w, x, C),
                            v)
                            break
                    }
                    if (v) {
                        de() ? alert(l.noPartMerge) : U.info(l.noPartMerge, "");
                        return
                    }
                }
                let y = h.luckysheetfile[K(h.currentSheetIndex)].luckysheet_conditionformat_save;
                if (h.luckysheet_select_save.length > 1 && y != null && y.length > 0) {
                    let v = !1
                        , k = $e.getComputeMap();
                    e: for (let b = 0; b < h.luckysheet_select_save.length && !v; b++) {
                        let w = h.luckysheet_select_save[b].row[0]
                            , x = h.luckysheet_select_save[b].row[1]
                            , C = h.luckysheet_select_save[b].column[0]
                            , S = h.luckysheet_select_save[b].column[1];
                        for (let _ = w; _ <= x; _++)
                            for (let T = C; T <= S; T++)
                                if ($e.checksCF(_, T, k) != null) {
                                    v = !0;
                                    continue e
                                }
                    }
                    if (v) {
                        de() ? alert(l.noMulti) : U.info(l.noMulti, "");
                        return
                    }
                }
                if (h.luckysheet_select_save.length > 1) {
                    let v = !0
                        , k = h.luckysheet_select_save[0].row[0]
                        , b = h.luckysheet_select_save[0].row[1]
                        , w = !0
                        , x = h.luckysheet_select_save[0].column[0]
                        , C = h.luckysheet_select_save[0].column[1];
                    for (let S = 1; S < h.luckysheet_select_save.length; S++)
                        (h.luckysheet_select_save[S].row[0] != k || h.luckysheet_select_save[S].row[1] != b) && (v = !1),
                            (h.luckysheet_select_save[S].column[0] != x || h.luckysheet_select_save[S].column[1] != C) && (w = !1);
                    if (!v && !w || Yr()) {
                        de() ? alert(l.noMulti) : U.info(l.noMulti, "");
                        return
                    }
                }
                xt.copy(g)
            }),
            $("#luckysheet-copy-paste, #luckysheet-cols-paste-btn, #luckysheet-paste-btn-title").click(function (g) {
                xt.paste(g, "btn"),
                    $(this).parent().hide()
            }),
            $("#luckysheet-paste-values").click(function (g) {
                xt.pasteValue(g, "btn"),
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
                !It(h.currentSheetIndex, "usePivotTablereports") || Be.createPivotTable(g)
            }),
            $("#luckysheet-chart-btn-screenshot").click(function () {
                let g = t.screenshot;
                if (h.luckysheet_select_save.length == 0) {
                    de() ? alert(g.screenshotTipNoSelection) : U.info(g.screenshotTipTitle, g.screenshotTipNoSelection);
                    return
                }
                if (h.luckysheet_select_save.length > 1) {
                    de() ? alert(g.screenshotTipHasMulti) : U.info(g.screenshotTipTitle, g.screenshotTipHasMulti);
                    return
                }
                if (h.config.merge != null) {
                    let F = !1;
                    for (let N = 0; N < h.luckysheet_select_save.length; N++) {
                        let D = h.luckysheet_select_save[N].row[0]
                            , E = h.luckysheet_select_save[N].row[1]
                            , P = h.luckysheet_select_save[N].column[0]
                            , z = h.luckysheet_select_save[N].column[1];
                        if (F = Dt(h.config, D, E, P, z),
                            F)
                            break
                    }
                    if (F) {
                        de() ? alert(g.screenshotTipHasMerge) : U.info(g.screenshotTipTitle, g.screenshotTipHasMerge);
                        return
                    }
                }
                let y = h.luckysheet_select_save[0].row[0], v = h.luckysheet_select_save[0].row[1], k = h.luckysheet_select_save[0].column[0], b = h.luckysheet_select_save[0].column[1], w, x;
                y - 1 < 0 ? (w = 0,
                    x = h.visibledatarow[v]) : (w = h.visibledatarow[y - 1],
                        x = h.visibledatarow[v] - h.visibledatarow[y - 1]);
                let C, S;
                k - 1 < 0 ? (C = 0,
                    S = h.visibledatacolumn[b]) : (C = h.visibledatacolumn[k - 1],
                        S = h.visibledatacolumn[b] - h.visibledatacolumn[k - 1]);
                let _ = $("<canvas>").attr({
                    width: Math.ceil(S * h.devicePixelRatio),
                    height: Math.ceil(x * h.devicePixelRatio)
                }).css({
                    width: S,
                    height: x
                });
                Vl(C, w, S, x, 1, 1, null, null, _);
                let T = _.get(0).getContext("2d");
                T.beginPath(),
                    T.moveTo(0, 0),
                    T.lineTo(0, h.devicePixelRatio * x),
                    T.lineWidth = h.devicePixelRatio * 2,
                    T.strokeStyle = pl.strokeStyle,
                    T.stroke(),
                    T.closePath(),
                    T.beginPath(),
                    T.moveTo(0, 0),
                    T.lineTo(h.devicePixelRatio * S, 0),
                    T.lineWidth = h.devicePixelRatio * 2,
                    T.strokeStyle = pl.strokeStyle,
                    T.stroke(),
                    T.closePath();
                let A = new Image
                    , R = _.get(0).toDataURL("image/png");
                A.src = R,
                    S > x ? A.style.width = "100%" : A.style.height = "100%";
                let I = $(window).height() - 200;
                U.screenshot(g.screenshotTipSuccess, '<div id="luckysheet-confirm-screenshot-save" style="height:' + I + 'px;overflow:auto;"></div>', R),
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
                if (!qr(h.currentSheetIndex) || h.luckysheet_select_save == null || h.luckysheet_select_save.length == 0)
                    return;
                let g = t.splitText;
                if (h.luckysheet_select_save.length > 1) {
                    U.info(g.tipNoMulti, "");
                    return
                }
                if (h.luckysheet_select_save[0].column[0] != h.luckysheet_select_save[0].column[1]) {
                    U.info(g.tipNoMultiColumn, "");
                    return
                }
                eu.createDialog(),
                    eu.init()
            }),
            $("#luckysheet-insertImg-btn-title").click(function () {
                if (!Fl()) {
                    U.info("", Q().pivotTable.errorNotAllowEdit);
                    return
                }
                !It(h.currentSheetIndex, "editObjects") || $("#luckysheet-imgUpload").click()
            }),
            $("#luckysheetInsertImage").click(function () {
                !It(h.currentSheetIndex, "editObjects") || ($("#luckysheet-imgUpload").click(),
                    $("#luckysheet-rightclick-menu").hide())
            }),
            $("#luckysheet-imgUpload").click(function (g) {
                g.stopPropagation()
            }),
            $("#luckysheet-imgUpload").on("change", function (g) {
                if (!It(h.currentSheetIndex, "editObjects", !1))
                    return;
                let y = g.currentTarget.files[0];
                Re.insertImg(y)
            }),
            $("#luckysheet-insertLink-btn-title").click(function () {
                Fl() || U.info("", Q().pivotTable.errorNotAllowEdit),
                    !!qr(h.currentSheetIndex) && (Cl.createDialog(),
                        Cl.init())
            }),
            $("#luckysheetInsertLink").click(function () {
                $("#luckysheet-insertLink-btn-title").click(),
                    $("#luckysheet-rightclick-menu").hide()
            }),
            $("#luckysheet-dataVerification-btn-title").click(function () {
                !qr(h.currentSheetIndex) || h.luckysheet_select_save == null || h.luckysheet_select_save.length == 0 || (Xe.createDialog(),
                    Xe.init())
            }),
            $("#luckysheetDataVerification").click(function () {
                $("#luckysheet-dataVerification-btn-title").click(),
                    $("#luckysheet-rightclick-menu").hide()
            }),
            $("#luckysheetCellFormatRightClickMenu").click(function () {
                pm()
            }),
            $("#luckysheet-freezen-btn-horizontal").click(function () {
                $.trim($(this).text()) == Q().freezen.freezenCancel ? (W.saveFrozen("freezenCancel"),
                    W.freezenverticaldata != null && (W.cancelFreezenVertical(),
                        W.createAssistCanvas(),
                        He()),
                    W.freezenhorizontaldata != null && (W.cancelFreezenHorizontal(),
                        W.createAssistCanvas(),
                        He()),
                    W.scrollAdapt(),
                    $("#luckysheet-icon-freezen-menu-menuButton").find(".fa.fa-check").remove()) : (W.saveFrozen("freezenRow"),
                        W.freezenverticaldata != null && (W.cancelFreezenVertical(),
                            W.createAssistCanvas(),
                            He()),
                        W.freezenhorizontaldata == null && (W.createFreezenHorizontal(),
                            W.createAssistCanvas()))
            }),
            $("#luckysheet-freezen-btn-vertical").click(function () {
                W.freezenverticaldata != null ? (W.saveFrozen("freezenCancel"),
                    W.cancelFreezenVertical(),
                    He()) : (W.saveFrozen("freezenColumn"),
                        W.createFreezenVertical()),
                    W.createAssistCanvas()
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
                let g = h.plugins.find(v => v.name === "exportXlsx");
                if (g) {
                    let v = (y = g == null ? void 0 : g.config) == null ? void 0 : y.url;
                    v && km(v, null, () => {
                        U.info(t.exportXlsx.serverError, "")
                    }
                    )
                } else
                    U.info(t.exportXlsx.notice, "")
            });
        let d = function () {
            (document.hidden || document.webkitHidden || document.msHidden) && (h.iscopyself = !1)
        };
        $(document).on("visibilitychange.luckysheetEvent webkitvisibilitychange.luckysheetEvent msvisibilitychange.luckysheetEvent", d).on("mouseleave.luckysheetEvent", function () {
            h.iscopyself = !1
        }).on("mousedown.luckysheetEvent", function (g) {
            Ve.removeActivePs(),
                _r(g),
                $(g.target).closest("#luckysheet-wa-editor").length > 0 && parseInt($("#luckysheet-input-box").css("top")) > 0 && (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                    qt("down", 0, "rangeOfSelect"))
        }),
            $("#luckysheet-left-top").click(function (g) {
                !Ii(h.currentSheetIndex) || ($("#luckysheet-wa-functionbox-confirm").click(),
                    h.luckysheet_select_status = !1,
                    h.luckysheet_select_save = [{
                        row: [0, h.flowdata.length - 1],
                        column: [0, h.flowdata[0].length - 1],
                        row_focus: 0,
                        column_focus: 0,
                        row_select: !0,
                        column_select: !0
                    }],
                    tt(),
                    clearTimeout(h.countfuncTimeout),
                    h.countfuncTimeout = setTimeout(function () {
                        wl()
                    }, 500),
                    ne.saveParam("mv", h.currentSheetIndex, h.luckysheet_select_save),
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
                h.luckysheet_model_move_state = !0,
                    h.luckysheet_model_move_obj = $(g.currentTarget);
                let y = h.luckysheet_model_move_obj.offset();
                h.luckysheet_model_xy = [g.pageX - y.left, g.pageY - y.top]
            }),
            $(document).on("click.luckysheetEvent", ".luckysheet-modal-dialog-title-close, .luckysheet-model-close-btn", function (g) {
                ($("#textcolorselect").is(":visible") || $("#cellcolorselect").is(":visible")) && $("#luckysheet-conditionformat-dialog").show(),
                    $(g.currentTarget).parents(".luckysheet-modal-dialog").hide(),
                    $("#luckysheet-modal-dialog-mask").hide(),
                    $(this).parents(".luckysheet-modal-dialog").hasClass("luckysheet-search-formula") && (p.dontupdate(),
                        qt("down", 0, "rangeOfSelect")),
                    $(this).parents(".luckysheet-modal-dialog").hasClass("luckysheet-search-formula-parm") && (p.dontupdate(),
                        qt("down", 0, "rangeOfSelect")),
                    $(this).parents(".luckysheet-modal-dialog").hasClass("luckysheet-search-formula-parm-select") && (p.dontupdate(),
                        qt("down", 0, "rangeOfSelect")),
                    rt()
            }),
            $("#luckysheet_info_detail_title").click(function () {
                window.open(me.myFolderUrl, "_self")
            }),
            $("#luckysheet-chart-rangeShow").on("mousedown.chartRangeShowMove", ".luckysheet-chart-rangeShow-move", function (g) {
                h.chart_selection.rangeMove = !0,
                    h.luckysheet_scroll_status = !0,
                    h.chart_selection.rangeMoveObj = $(this).parent();
                let y = h.currentChart
                    , v = $(this).parent().attr("id");
                if (v == "luckysheet-chart-rangeShow-content") {
                    let _ = y.rangeArray[0].row[0] + y.rangeSplitArray.content.row[0]
                        , T = y.rangeArray[0].column[0] + y.rangeSplitArray.content.column[0];
                    h.chart_selection.rangeMoveIndex = [_, T]
                } else if (v == "luckysheet-chart-rangeShow-rowtitle") {
                    let _ = y.rangeArray[0].row[0] + y.rangeSplitArray.rowtitle.row[0]
                        , T = y.rangeArray[0].column[0] + y.rangeSplitArray.rowtitle.column[0];
                    h.chart_selection.rangeMoveIndex = [_, T]
                } else if (v == "luckysheet-chart-rangeShow-coltitle") {
                    let _ = y.rangeArray[0].row[0] + y.rangeSplitArray.coltitle.row[0]
                        , T = y.rangeArray[0].column[0] + y.rangeSplitArray.coltitle.column[0];
                    h.chart_selection.rangeMoveIndex = [_, T]
                }
                let k = nt(g.pageX, g.pageY)
                    , b = k[0] + $("#luckysheet-cell-main").scrollLeft()
                    , w = k[1] + $("#luckysheet-cell-main").scrollTop()
                    , x = $(this).data("type");
                x == "top" ? w += 3 : x == "right" ? b -= 3 : x == "bottom" ? w -= 3 : x == "left" && (b += 3);
                let C = wt(w)[2]
                    , S = kt(b)[2];
                h.chart_selection.rangeMovexy = [C, S],
                    g.stopPropagation()
            }),
            $("#luckysheet-chart-rangeShow").on("mousedown.chartRangeShowResize", ".luckysheet-chart-rangeShow-resize", function (g) {
                h.chart_selection.rangeResize = $(this).data("type"),
                    h.luckysheet_scroll_status = !0,
                    h.chart_selection.rangeResizeObj = $(this).parent();
                let y = h.currentChart, v, k, b, w, x = $(this).parent().attr("id");
                if (x == "luckysheet-chart-rangeShow-content")
                    y.rangeRowCheck.exits ? (v = y.rangeArray[0].row[0] + y.rangeSplitArray.content.row[0],
                        k = y.rangeArray[0].row[0] + y.rangeSplitArray.content.row[1]) : (v = y.rangeSplitArray.content.row[0],
                            k = y.rangeSplitArray.content.row[0]),
                        y.rangeColCheck.exits ? (b = y.rangeArray[0].column[0] + y.rangeSplitArray.content.column[0],
                            w = y.rangeArray[0].column[0] + y.rangeSplitArray.content.column[1]) : (b = y.rangeSplitArray.content.column[0],
                                w = y.rangeSplitArray.content.column[1]),
                        h.chart_selection.rangeResizeIndex = {
                            row: [v, k],
                            column: [b, w]
                        };
                else if (x == "luckysheet-chart-rangeShow-rowtitle") {
                    let R = y.rangeArray[0].row[0] + y.rangeSplitArray.rowtitle.row[0]
                        , I = y.rangeArray[0].row[0] + y.rangeSplitArray.rowtitle.row[1]
                        , F = y.rangeArray[0].column[0] + y.rangeSplitArray.rowtitle.column[0]
                        , N = y.rangeArray[0].column[0] + y.rangeSplitArray.rowtitle.column[1];
                    h.chart_selection.rangeResizeIndex = {
                        row: [R, I],
                        column: [F, N]
                    }
                } else if (x == "luckysheet-chart-rangeShow-coltitle") {
                    let R = y.rangeArray[0].row[0] + y.rangeSplitArray.coltitle.row[0]
                        , I = y.rangeArray[0].row[0] + y.rangeSplitArray.coltitle.row[1]
                        , F = y.rangeArray[0].column[0] + y.rangeSplitArray.coltitle.column[0]
                        , N = y.rangeArray[0].column[0] + y.rangeSplitArray.coltitle.column[1];
                    h.chart_selection.rangeResizeIndex = {
                        row: [R, I],
                        column: [F, N]
                    }
                }
                let C = nt(g.pageX, g.pageY)
                    , S = C[0] + $("#luckysheet-cell-main").scrollLeft()
                    , _ = C[1] + $("#luckysheet-cell-main").scrollTop();
                h.chart_selection.rangeResize == "lt" ? (S += 3,
                    _ += 3) : h.chart_selection.rangeResize == "lb" ? (S += 3,
                        _ -= 3) : h.chart_selection.rangeResize == "rt" ? (S -= 3,
                            _ += 3) : h.chart_selection.rangeResize == "rb" && (S -= 3,
                                _ -= 3);
                let T = wt(_)[2]
                    , A = kt(S)[2];
                h.chart_selection.rangeResizexy = [T, A],
                    g.stopPropagation()
            }),
            $("#luckysheet-wa-calculate-size").mousedown(function (g) {
                let y = g.pageY;
                p.functionResizeData.y = y,
                    p.functionResizeStatus = !0,
                    p.functionResizeData.calculatebarHeight = h.calculatebarHeight,
                    p.rangetosheet && p.rangetosheet != null && p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1])
            }),
            be.initialMenuButton();
        let f = document.getElementById("testdpidiv").offsetWidth * h.devicePixelRatio
            , m = document.getElementById("testdpidiv").offsetHeight * h.devicePixelRatio;
        $(document).on("paste.luckysheetEvent", function (g) {
            if (!de()) {
                if (xt.isPasteAction) {
                    $("#luckysheet-rich-text-editor").blur(),
                        xt.isPasteAction = !1;
                    let y = window.clipboardData;
                    y || (y = g.originalEvent.clipboardData);
                    let v = y.getData("text/html") || y.getData("text/plain")
                        , k = !0;
                    if (v.indexOf("luckysheet_copy_action_table") > -1 && h.luckysheet_copy_save.copyRange != null && h.luckysheet_copy_save.copyRange.length > 0) {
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
                        let _ = h.luckysheet_copy_save.copyRange[0].row[0], T = h.luckysheet_copy_save.copyRange[0].row[1], A = h.luckysheet_copy_save.copyRange[0].column[0], R = h.luckysheet_copy_save.copyRange[0].column[1], I = h.luckysheet_copy_save.dataSheetIndex, F;
                        I == h.currentSheetIndex ? F = we.deepCopyFlowData(h.flowdata) : F = h.luckysheetfile[K(I)].data;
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
                    let b = Q().fontjson;
                    if (!Je.createHookFunction("rangePasteBefore", h.luckysheet_select_save, v))
                        return;
                    if (v.indexOf("luckysheet_copy_action_table") > -1 && h.luckysheet_copy_save.copyRange != null && h.luckysheet_copy_save.copyRange.length > 0 && k)
                        h.luckysheet_paste_iscut ? (h.luckysheet_paste_iscut = !1,
                            xt.pasteHandlerOfCutPaste(h.luckysheet_copy_save),
                            xt.clearcopy(g)) : xt.pasteHandlerOfCopyPaste(h.luckysheet_copy_save);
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
                                        let ee = it(R.text());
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
                                        let ce = h.luckysheet_select_save[0].row[0] + S
                                            , se = h.luckysheet_select_save[0].column[0] + A;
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
                                h.luckysheet_selection_range = [],
                                xt.pasteHandler(w, _),
                                $("#luckysheet-copy-content").empty()
                        } else if (y.files.length == 1 && y.files[0].type.indexOf("image") > -1) {
                            Re.insertImg(y.files[0]);
                            return
                        } else
                            v = y.getData("text/plain"),
                                xt.pasteHandler(v);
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
            me.enablePage && $("#luckysheet-bottom-page-next").click(function () {
                let g = me.pageInfo.queryExps
                    , y = me.pageInfo.reportId
                    , v = me.pageInfo.fields
                    , k = me.pageInfo.mobile
                    , b = me.pageInfo.frezon
                    , w = me.pageInfo.currentPage
                    , x = me.pageInfo.totalPage
                    , C = me.pageInfo.pageUrl;
                Je.addDataAjax({
                    queryExps: g,
                    reportId: y,
                    fields: v,
                    mobile: k,
                    frezon: b,
                    pageIndex: w,
                    currentPage: w
                }, h.currentSheetIndex, C, function () {
                    if (me.pageInfo.currentPage++,
                        me.pageInfo.totalPage == me.pageInfo.currentPage) {
                        $("#luckysheet-bottom-page-next").hide();
                        let S = xe(a.pageInfoFull, {
                            total: me.total,
                            totalPage: me.pageInfo.totalPage
                        });
                        $("#luckysheet-bottom-page-info").html(S)
                    } else {
                        let S = xe(a.pageInfo, {
                            total: me.total,
                            totalPage: me.pageInfo.totalPage,
                            currentPage: me.pageInfo.currentPage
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
                h.cooperativeEdit.usernameTimeout["user" + t] === null && (We(".username", n).style.display = "none")
            }
            )
    }
    var bm = Ie(() => {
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
