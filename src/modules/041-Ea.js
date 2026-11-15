import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Mt, isRealNull } from "./003-Mt.js";
import { Ma, wl } from "./040-Ma.js";
import { freeze } from "./053-Hl.freeze.js";
import { Be, on } from "./059-on.pivot-table.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Xt, showSelectionHighlight } from "./093-Xt.js";
import { be, nl } from "./098-nl.menu-button.js";
import { typeOf, ht } from "./099-ht.js";

    function Fa(e, n, t, l, a) {
        t == null && (t = !0),
            e || (e = "down"),
            n || (n = "cell"),
            a == null && (a = !1);
        let o = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
            , s = o.row == null ? 0 : o.row[0]
            , u = o.column == null ? 0 : o.column[0]
            , d = o.row == null ? 0 : o.row[0]
            , f = o.column == null ? 0 : o.column[0]
            , m = o.row == null ? 0 : o.row[1]
            , g = o.column == null ? 0 : o.column[1];
        if (formula.fucntionboxshow(s, u),
            n == "range") {
            var y = store.luckysheet_shiftpositon.row[0]
                , v = store.luckysheet_shiftpositon.column[0];
            let S = store.luckysheet_shiftpositon.row[1]
                , _ = store.luckysheet_shiftpositon.column[1];
            e == "down" || e == "up" ? S < m ? s = o.row == null ? 0 : o.row[1] : y > d ? s = o.row == null ? 0 : o.row[0] : S == m && y == d && (e == "down" ? s = o.row == null ? 0 : o.row[1] : s = o.row == null ? 0 : o.row[0]) : (e == "right" || e == "left") && (_ < g ? u = o.column == null ? 0 : o.column[1] : v > f ? u = o.column == null ? 0 : o.column[0] : _ == g && v == f && (e == "right" ? u = o.column == null ? 0 : o.column[1] : u = o.column == null ? 0 : o.column[0]))
        }
        let k = store.flowdata.length
            , b = store.flowdata[0].length
            , w = store.flowdata
            , x = ""
            , C = 0;
        if (e == "up") {
            if (s == 0)
                return;
            {
                let S = []
                    , _ = null
                    , T = 0
                    , A = null;
                for (let R = f; R <= g; R++) {
                    S = [],
                        T = 0;
                    for (let I = s - 1; I >= 0; I--) {
                        let F = w[I][R];
                        if (typeOf(F) == "object" && isRealNull(F.v) || isRealNull(F) ? S.push(!1) : S.push(!0),
                            S.length > 1) {
                            if (S[T] == !0 && S[T - 1] == !1) {
                                _ = I;
                                break
                            } else if (S[T] == !1 && S[T - 1] == !0) {
                                _ = I + 1;
                                break
                            }
                        }
                        T++
                    }
                    _ == null && (_ = 0),
                        (A == null || _ < A) && (A = _)
                }
                x = "down",
                    C = A - s
            }
        } else if (e == "down") {
            if (s == k - 1)
                return;
            {
                let S = []
                    , _ = null
                    , T = 0
                    , A = null;
                for (let R = f; R <= g; R++) {
                    S = [],
                        T = 0;
                    for (let I = s + 1; I < w.length; I++) {
                        let F = w[I][R];
                        if (typeOf(F) == "object" && isRealNull(F.v) || isRealNull(F) ? S.push(!1) : S.push(!0),
                            S.length > 1) {
                            if (S[T] == !0 && S[T - 1] == !1) {
                                _ = I;
                                break
                            } else if (S[T] == !1 && S[T - 1] == !0) {
                                _ = I - 1;
                                break
                            }
                        }
                        T++
                    }
                    _ == null && (_ = w.length - 1),
                        (A == null || _ > A) && (A = _)
                }
                x = "down",
                    C = A - s
            }
        } else if (e == "left") {
            if (u == 0)
                return;
            {
                let S = []
                    , _ = null
                    , T = 0
                    , A = null;
                for (let R = d; R <= m; R++) {
                    S = [],
                        T = 0;
                    for (let I = u - 1; I >= 0; I--) {
                        let F = w[R][I];
                        if (typeOf(F) == "object" && isRealNull(F.v) || isRealNull(F) ? S.push(!1) : S.push(!0),
                            S.length > 1) {
                            if (S[T] == !0 && S[T - 1] == !1) {
                                _ = I;
                                break
                            } else if (S[T] == !1 && S[T - 1] == !0) {
                                _ = I + 1;
                                break
                            }
                        }
                        T++
                    }
                    _ == null && (_ = 0),
                        (A == null || _ < A) && (A = _)
                }
                x = "right",
                    C = A - u
            }
        } else if (e == "right") {
            if (u == b - 1)
                return;
            {
                let S = []
                    , _ = null
                    , T = 0
                    , A = null;
                for (let R = d; R <= m; R++) {
                    S = [],
                        T = 0;
                    for (let I = u + 1; I < w[0].length; I++) {
                        let F = w[R][I];
                        if (typeOf(F) == "object" && isRealNull(F.v) || isRealNull(F) ? S.push(!1) : S.push(!0),
                            S.length > 1) {
                            if (S[T] == !0 && S[T - 1] == !1) {
                                _ = I;
                                break
                            } else if (S[T] == !1 && S[T - 1] == !0) {
                                _ = I - 1;
                                break
                            }
                        }
                        T++
                    }
                    _ == null && (_ = w[0].length - 1),
                        (A == null || _ > A) && (A = _)
                }
                x = "right",
                    C = A - u
            }
        }
        if (n == "range" && (e == "up" ? p_endR < m && C + s < p_endR && (C = p_endR - s) : e == "down" ? y > d && C + s > y && (C = y - s) : e == "left" ? p_endC < g && C + u < p_endC && (C = p_endC - u) : e == "right" && v > f && C + u > v && (C = v - u),
            l != null && Math.abs(C) > Math.abs(l) && (C = l)),
            !a)
            n == "cell" ? qt(x, C, "rangeOfSelect", t) : n == "range" && Pn(x, C, "rangeOfSelect", t);
        else
            return C
    }
    function qt(e, n, t, l) {
        l == null && (l = !0),
            e || e == "down";
        let a = store.flowdata.length, o = store.flowdata[0].length, s, u, d, f, m, g, y, v;
        if (t == "rangeOfSelect") {
            let _ = store.luckysheet_select_save[store.luckysheet_select_save.length - 1], T;
            _.row_focus == null ? T = _.row[0] : T = _.row_focus;
            let A;
            _.column_focus == null ? A = _.column[0] : A = _.column_focus;
            let R = be.mergeborer(store.flowdata, T, A);
            if (R) {
                let D = R.row[2]
                    , E = R.row[3]
                    , P = R.column[2]
                    , z = R.column[3];
                n > 0 ? e == "down" ? (T = E,
                    A = P) : e == "right" && (T = D,
                        A = z) : (T = D,
                            A = P)
            }
            let I = _.moveXY == null ? T : _.moveXY.x
                , F = _.moveXY == null ? A : _.moveXY.y;
            e == "down" ? (T += n,
                I = T) : e == "right" && (A += n,
                    F = A),
                T >= a && (T = a - 1,
                    I = T),
                T < 0 && (T = 0,
                    I = T),
                A >= o && (A = o - 1,
                    F = A),
                A < 0 && (A = 0,
                    F = A);
            let N = be.mergeborer(store.flowdata, T, A);
            N ? (s = N.row[1],
                u = N.row[0],
                d = N.row[2],
                f = N.row[3],
                m = N.column[1],
                g = N.column[0],
                y = N.column[2],
                v = N.column[3]) : (s = store.visibledatarow[I],
                    u = I - 1 == -1 ? 0 : store.visibledatarow[I - 1],
                    m = store.visibledatacolumn[F],
                    g = F - 1 == -1 ? 0 : store.visibledatacolumn[F - 1],
                    d = f = T,
                    y = v = A),
                _.row = [d, f],
                _.column = [y, v],
                _.row_focus = d,
                _.column_focus = y,
                _.moveXY = {
                    x: I,
                    y: F
                },
                showSelectionHighlight(),
                Be.pivotclick(d, y),
                formula.fucntionboxshow(d, y)
        } else if (t == "rangeOfFormula") {
            let _ = formula.func_selectedrange, T;
            _.row_focus == null ? T = _.row[0] : T = _.row_focus;
            let A;
            _.column_focus == null ? A = _.column[0] : A = _.column_focus;
            let R = be.mergeborer(store.flowdata, T, A);
            if (R) {
                let D = R.row[2]
                    , E = R.row[3]
                    , P = R.column[2]
                    , z = R.column[3];
                n > 0 ? e == "down" ? (T = E,
                    A = P) : e == "right" && (T = D,
                        A = z) : (T = D,
                            A = P)
            }
            let I = _.moveXY == null ? T : _.moveXY.x
                , F = _.moveXY == null ? A : _.moveXY.y;
            e == "down" ? (T += n,
                I = T) : e == "right" && (A += n,
                    F = A),
                T >= a && (T = a - 1,
                    I = T),
                T < 0 && (T = 0,
                    I = T),
                A >= o && (A = o - 1,
                    F = A),
                A < 0 && (A = 0,
                    F = A);
            let N = be.mergeborer(store.flowdata, T, A);
            N ? (s = N.row[1],
                u = N.row[0],
                d = N.row[2],
                f = N.row[3],
                m = N.column[1],
                g = N.column[0],
                y = N.column[2],
                v = N.column[3]) : (s = store.visibledatarow[I],
                    u = I - 1 == -1 ? 0 : store.visibledatarow[I - 1],
                    d = I,
                    f = I,
                    m = store.visibledatacolumn[F],
                    g = F - 1 == -1 ? 0 : store.visibledatacolumn[F - 1],
                    y = F,
                    v = F),
                formula.func_selectedrange = {
                    left: g,
                    width: m - g - 1,
                    top: u,
                    height: s - u - 1,
                    left_move: g,
                    width_move: m - g - 1,
                    top_move: u,
                    height_move: s - u - 1,
                    row: [d, f],
                    column: [y, v],
                    row_focus: d,
                    column_focus: y,
                    moveXY: {
                        x: I,
                        y: F
                    }
                },
                $("#luckysheet-formula-functionrange-select").css({
                    left: g,
                    width: m - g - 1,
                    top: u,
                    height: s - u - 1
                }).show(),
                formula.rangeSetValue({
                    row: [d, f],
                    column: [y, v]
                })
        }
        let k = $("#luckysheet-cell-main").scrollLeft()
            , b = $("#luckysheet-cell-main").scrollTop()
            , w = $("#luckysheet-cell-main").height()
            , x = $("#luckysheet-cell-main").width()
            , C = 0
            , S = 0;
        m - k - x + 20 > 0 ? (C = m - x + 20,
            l && $("#luckysheet-scrollbar-x").scrollLeft(C)) : g - k - 20 < 0 && (C = g - 20,
                l && $("#luckysheet-scrollbar-x").scrollLeft(C)),
            s - b - w + 20 > 0 ? (S = s - w + 20,
                l && $("#luckysheet-scrollbar-y").scrollTop(S)) : u - b - 20 < 0 && (S = u - 20,
                    l && $("#luckysheet-scrollbar-y").scrollTop(S)),
            clearTimeout(store.countfuncTimeout),
            wl(),
            server.saveParam("mv", store.currentSheetIndex, store.luckysheet_select_save),
	    freeze.scrollFreezen()
    }
    function aa(e, n, t) {
        t || (t = !0);
        let l, a, o, s;
        if (n == "rangeOfSelect") {
            let v = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                , k = v.row_focus
                , b = v.column_focus
                , w = !1
                , x = {};
            if (store.config.merge != null && k + "_" + b in store.config.merge && (w = !0,
                x = store.config.merge[k + "_" + b]),
                e == "down") {
                if (k == store.flowdata.length - 1)
                    return;
                w ? k = pt("down", b, x.r + x.rs - 1, store.flowdata.length - 1) : k = pt("down", b, k, store.flowdata.length - 1)
            } else if (e == "up") {
                if (k == 0)
                    return;
                w ? k = pt("up", b, 0, x.r) : k = pt("up", b, 0, k)
            } else if (e == "right") {
                if (b == store.flowdata[0].length - 1)
                    return;
                w ? b = pt("right", k, x.c + x.cs - 1, store.flowdata[0].length - 1) : b = pt("right", k, b, store.flowdata[0].length - 1)
            } else if (e == "left") {
                if (b == 0)
                    return;
                w ? b = pt("left", k, 0, x.c) : b = pt("left", k, 0, b)
            }
            let C = [k, k]
                , S = [b, b];
            l = store.visibledatarow[k],
                a = k - 1 == -1 ? 0 : store.visibledatarow[k - 1],
                o = store.visibledatacolumn[b],
                s = b - 1 == -1 ? 0 : store.visibledatacolumn[b - 1];
            let _ = be.mergeMoveMain(S, C, v, a, l - a - 1, s, o - s - 1);
            _ != null && (S = _[0],
                C = _[1]),
                store.luckysheet_select_save = [{
                    row: C,
                    column: S
                }],
                showSelectionHighlight(),
                Be.pivotclick(k, b),
                formula.fucntionboxshow(k, b)
        } else if (n == "rangeOfFormula") {
            let v = formula.func_selectedrange
                , k = v.row_focus
                , b = v.column_focus
                , w = !1
                , x = {};
            if (store.config.merge != null && k + "_" + b in store.config.merge && (w = !0,
                x = store.config.merge[k + "_" + b]),
                e == "down") {
                if (k == store.flowdata.length - 1)
                    return;
                w ? k = pt("down", b, x.r + x.rs - 1, store.flowdata.length - 1) : k = pt("down", b, k, store.flowdata.length - 1)
            } else if (e == "up") {
                if (k == 0)
                    return;
                w ? k = pt("up", b, 0, x.r) : k = pt("up", b, 0, k)
            } else if (e == "right") {
                if (b == store.flowdata[0].length - 1)
                    return;
                w ? b = pt("right", k, x.c + x.cs - 1, store.flowdata[0].length - 1) : b = pt("right", k, b, store.flowdata[0].length - 1)
            } else if (e == "left") {
                if (b == 0)
                    return;
                w ? b = pt("left", k, 0, x.c) : b = pt("left", k, 0, b)
            }
            let C = [k, k]
                , S = [b, b];
            l = store.visibledatarow[k],
                a = k - 1 == -1 ? 0 : store.visibledatarow[k - 1],
                o = store.visibledatacolumn[b],
                s = b - 1 == -1 ? 0 : store.visibledatacolumn[b - 1];
            let _ = a
                , T = l - a - 1
                , A = s
                , R = o - s - 1
                , I = be.mergeMoveMain(S, C, v, _, T, A, R);
            I != null && (S = I[0],
                C = I[1],
                _ = I[2],
                T = I[3],
                A = I[4],
                R = I[5]),
                formula.func_selectedrange = {
                    left: A,
                    width: R,
                    top: _,
                    height: T,
                    left_move: A,
                    width_move: R,
                    top_move: _,
                    height_move: T,
                    row: C,
                    column: S,
                    row_focus: k,
                    column_focus: b
                },
                $("#luckysheet-formula-functionrange-select").css({
                    left: A,
                    width: R,
                    top: _,
                    height: T
                }).show(),
                formula.rangeSetValue({
                    row: C,
                    column: S
                })
        }
        let u = $("#luckysheet-cell-main").scrollLeft()
            , d = $("#luckysheet-cell-main").scrollTop()
            , f = $("#luckysheet-cell-main").height()
            , m = $("#luckysheet-cell-main").width()
            , g = 0
            , y = 0;
        o - u - m + 20 > 0 ? (g = o - m + 20,
            t && $("#luckysheet-scrollbar-x").scrollLeft(g)) : s - u - 20 < 0 && (g = s - 20,
                t && $("#luckysheet-scrollbar-x").scrollLeft(g)),
            l - d - f + 20 > 0 ? (y = l - f + 20,
                t && $("#luckysheet-scrollbar-y").scrollTop(y)) : a - d - 20 < 0 && (y = a - 20,
                    t && $("#luckysheet-scrollbar-y").scrollTop(y)),
            clearTimeout(store.countfuncTimeout),
            wl(),
	    freeze.scrollFreezen()
    }
    function Pn(e, n, t, l) {
        l == null && (l = !0),
            e || e == "down";
        let a, o, s, u;
        if (t == "rangeOfSelect") {
            let k = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                , b = k.row[0]
                , w = k.row[1]
                , x = k.column[0]
                , C = k.column[1]
                , S = k.row_focus
                , _ = k.column_focus
                , T = store.flowdata.length
                , A = store.flowdata[0].length;
            if (e == "down") {
                if (Ol(S, x, C)) {
                    let N = tr(S, x, C)
                        , D = N[0]
                        , E = N[1];
                    D > b && E == w ? (n > 0 && Ol(b, x, C) && (b = tr(b, x, C)[1]),
                        b += n) : E < w && D == b ? (n < 0 && Ol(w, x, C) && (w = tr(w, x, C)[0]),
                            w += n) : n > 0 ? w += n : b += n
                } else
                    S > b && S == w ? (n > 0 && Ol(b, x, C) && (b = tr(b, x, C)[1]),
                        b += n) : S < w && S == b ? (n < 0 && Ol(w, x, C) && (w = tr(w, x, C)[0]),
                            w += n) : S == b && S == w && (n > 0 ? w += n : b += n);
                w >= T && (w = T - 1),
                    w < 0 && (w = 0),
                    b >= T && (b = T - 1),
                    b < 0 && (b = 0)
            } else {
                if (Bl(_, b, w)) {
                    let N = lr(_, b, w)
                        , D = N[0]
                        , E = N[1];
                    D > x && E == C ? (n > 0 && Bl(x, b, w) && (x = lr(x, b, w)[1]),
                        x += n) : E < C && D == x ? (n < 0 && Bl(C, b, w) && (C = lr(C, b, w)[0]),
                            C += n) : n > 0 ? C += n : x += n
                } else
                    _ > x && _ == C ? (n > 0 && Bl(x, b, w) && (x = lr(x, b, w)[1]),
                        x += n) : _ < C && _ == x ? (n < 0 && Bl(C, b, w) && (C = lr(C, b, w)[0]),
                            C += n) : _ == x && _ == C && (n > 0 ? C += n : x += n);
                C >= A && (C = A - 1),
                    C < 0 && (C = 0),
                    x >= A && (x = A - 1),
                    x < 0 && (x = 0)
            }
            let R = [b, w]
                , I = [x, C];
            a = store.visibledatarow[w],
                o = b - 1 == -1 ? 0 : store.visibledatarow[b - 1],
                s = store.visibledatacolumn[C],
                u = x - 1 == -1 ? 0 : store.visibledatacolumn[x - 1];
            let F = be.mergeMoveMain(I, R, k, o, a - o - 1, u, s - u - 1);
            F != null && (I = F[0],
                R = F[1]),
                k.row = R,
                k.column = I,
                showSelectionHighlight()
        } else if (t == "rangeOfFormula") {
            let k = formula.func_selectedrange
                , b = k.row[0]
                , w = k.row[1]
                , x = k.column[0]
                , C = k.column[1]
                , S = k.row_focus
                , _ = k.column_focus
                , T = store.flowdata.length
                , A = store.flowdata[0].length;
            if (e == "down") {
                if (Ol(S, x, C)) {
                    let z = tr(S, x, C)
                        , O = z[0]
                        , V = z[1];
                    O > b && V == w ? (n > 0 && Ol(b, x, C) && (b = tr(b, x, C)[1]),
                        b += n) : V < w && O == b ? (n < 0 && Ol(w, x, C) && (w = tr(w, x, C)[0]),
                            w += n) : n > 0 ? w += n : b += n
                } else
                    S > b && S == w ? (n > 0 && Ol(b, x, C) && (b = tr(b, x, C)[1]),
                        b += n) : S < w && S == b ? (n < 0 && Ol(w, x, C) && (w = tr(w, x, C)[0]),
                            w += n) : S == b && S == w && (n > 0 ? w += n : b += n);
                w >= T && (w = T - 1),
                    w < 0 && (w = 0),
                    b >= T && (b = T - 1),
                    b < 0 && (b = 0)
            } else {
                if (Bl(_, b, w)) {
                    let z = lr(_, b, w)
                        , O = z[0]
                        , V = z[1];
                    O > x && V == C ? (n > 0 && Bl(x, b, w) && (x = lr(x, b, w)[1]),
                        x += n) : V < C && O == x ? (n < 0 && Bl(C, b, w) && (C = lr(C, b, w)[0]),
                            C += n) : n > 0 ? C += n : x += n
                } else
                    _ > x && _ == C ? (n > 0 && Bl(x, b, w) && (x = lr(x, b, w)[1]),
                        x += n) : _ < C && _ == x ? (n < 0 && Bl(C, b, w) && (C = lr(C, b, w)[0]),
                            C += n) : _ == x && _ == C && (n > 0 ? C += n : x += n);
                C >= A && (C = A - 1),
                    C < 0 && (C = 0),
                    x >= A && (x = A - 1),
                    x < 0 && (x = 0)
            }
            let R = [b, w]
                , I = [x, C];
            a = store.visibledatarow[w],
                o = b - 1 == -1 ? 0 : store.visibledatarow[b - 1],
                s = store.visibledatacolumn[C],
                u = x - 1 == -1 ? 0 : store.visibledatacolumn[x - 1];
            let F = o
                , N = a - o - 1
                , D = u
                , E = s - u - 1
                , P = be.mergeMoveMain(I, R, k, F, N, D, E);
            P != null && (I = P[0],
                R = P[1],
                F = P[2],
                N = P[3],
                D = P[4],
                E = P[5]),
                formula.func_selectedrange = {
                    left: D,
                    width: E,
                    top: F,
                    height: N,
                    left_move: D,
                    width_move: E,
                    top_move: F,
                    height_move: N,
                    row: R,
                    column: I,
                    row_focus: S,
                    column_focus: _
                },
                $("#luckysheet-formula-functionrange-select").css({
                    left: D,
                    width: E,
                    top: F,
                    height: N
                }).show(),
                formula.rangeSetValue({
                    row: R,
                    column: I
                })
        }
        let d = $("#luckysheet-cell-main").scrollLeft()
            , f = $("#luckysheet-cell-main").scrollTop()
            , m = $("#luckysheet-cell-main").height()
            , g = $("#luckysheet-cell-main").width()
            , y = 0
            , v = 0;
        s - d - g + 20 > 0 ? (y = s - g + 20,
            l && $("#luckysheet-scrollbar-x").scrollLeft(y)) : u - d - 20 < 0 && (y = u - 20,
                l && $("#luckysheet-scrollbar-x").scrollLeft(y)),
            a - f - m + 20 > 0 ? (v = a - m + 20,
                l && $("#luckysheet-scrollbar-y").scrollTop(v)) : o - f - 20 < 0 && (v = o - 20,
                    l && $("#luckysheet-scrollbar-y").scrollTop(v)),
            clearTimeout(store.countfuncTimeout),
            wl(),
	    freeze.scrollFreezen()
    }
    function an(e, n, t) {
        t || (t = !0);
        let l, a, o, s;
        if (n == "rangeOfSelect") {
            let v = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                , k = v.row_focus
                , b = v.column_focus
                , w = v.row[0]
                , x = v.row[1]
                , C = v.column[0]
                , S = v.column[1];
            if (e == "down") {
                if (x == store.flowdata.length - 1)
                    return;
                if (Ol(k, C, S)) {
                    let R = tr(k, C, S)
                        , I = R[0]
                        , F = R[1];
                    I > w && F == x ? w = pt("down", b, w, x) : x = pt("down", b, x, store.flowdata.length - 1)
                } else
                    k > w && k == x ? w = pt("down", b, w, x) : x = pt("down", b, x, store.flowdata.length - 1)
            } else if (e == "up") {
                if (w == 0)
                    return;
                if (Ol(k, C, S)) {
                    let R = tr(k, C, S)
                        , I = R[0];
                    R[1] < x && I == w ? x = pt("up", b, w, x) : w = pt("up", b, 0, w)
                } else
                    k < x && k == w ? x = pt("up", b, w, x) : w = pt("up", b, 0, w)
            } else if (e == "right") {
                if (S == store.flowdata[0].length - 1)
                    return;
                if (Bl(b, w, x)) {
                    let R = lr(b, w, x)
                        , I = R[0]
                        , F = R[1];
                    I > C && F == S ? C = pt("right", k, C, S) : S = pt("right", k, S, store.flowdata[0].length - 1)
                } else
                    b > C && b == S ? C = pt("right", k, C, S) : S = pt("right", k, S, store.flowdata[0].length - 1)
            } else if (e == "left") {
                if (C == 0)
                    return;
                if (Bl(b, w, x)) {
                    let R = lr(b, w, x)
                        , I = R[0];
                    R[1] < S && I == C ? S = pt("left", k, C, S) : C = pt("left", k, 0, C)
                } else
                    b < S && b == C ? S = pt("left", k, C, S) : C = pt("left", k, 0, C)
            }
            let _ = [w, x]
                , T = [C, S];
            l = store.visibledatarow[x],
                a = w - 1 == -1 ? 0 : store.visibledatarow[w - 1],
                o = store.visibledatacolumn[S],
                s = C - 1 == -1 ? 0 : store.visibledatacolumn[C - 1];
            let A = be.mergeMoveMain(T, _, v, a, l - a - 1, s, o - s - 1);
            A != null && (T = A[0],
                _ = A[1]),
                v.row = _,
                v.column = T,
                showSelectionHighlight()
        } else if (n == "rangeOfFormula") {
            let v = formula.func_selectedrange
                , k = v.row_focus
                , b = v.column_focus
                , w = v.row[0]
                , x = v.row[1]
                , C = v.column[0]
                , S = v.column[1];
            if (e == "down") {
                if (x == store.flowdata.length - 1)
                    return;
                if (Ol(k, C, S)) {
                    let D = tr(k, C, S)
                        , E = D[0]
                        , P = D[1];
                    E > w && P == x ? w = pt("down", b, w, x) : x = pt("down", b, x, store.flowdata.length - 1)
                } else
                    k > w && k == x ? w = pt("down", b, w, x) : x = pt("down", b, x, store.flowdata.length - 1)
            } else if (e == "up") {
                if (w == 0)
                    return;
                if (Ol(k, C, S)) {
                    let D = tr(k, C, S)
                        , E = D[0];
                    D[1] < x && E == w ? x = pt("up", b, w, x) : w = pt("up", b, 0, w)
                } else
                    k < x && k == w ? x = pt("up", b, w, x) : w = pt("up", b, 0, w)
            } else if (e == "right") {
                if (S == store.flowdata[0].length - 1)
                    return;
                if (Bl(b, w, x)) {
                    let D = lr(b, w, x)
                        , E = D[0]
                        , P = D[1];
                    E > C && P == S ? C = pt("right", k, C, S) : S = pt("right", k, S, store.flowdata[0].length - 1)
                } else
                    b > C && b == S ? C = pt("right", k, C, S) : S = pt("right", k, S, store.flowdata[0].length - 1)
            } else if (e == "left") {
                if (C == 0)
                    return;
                if (Bl(b, w, x)) {
                    let D = lr(b, w, x)
                        , E = D[0];
                    D[1] < S && E == C ? S = pt("left", k, C, S) : C = pt("left", k, 0, C)
                } else
                    b < S && b == C ? S = pt("left", k, C, S) : C = pt("left", k, 0, C)
            }
            let _ = [w, x]
                , T = [C, S];
            l = store.visibledatarow[x],
                a = w - 1 == -1 ? 0 : store.visibledatarow[w - 1],
                o = store.visibledatacolumn[S],
                s = C - 1 == -1 ? 0 : store.visibledatacolumn[C - 1];
            let A = a
                , R = l - a - 1
                , I = s
                , F = o - s - 1
                , N = be.mergeMoveMain(T, _, v, A, R, I, F);
            N != null && (T = N[0],
                _ = N[1],
                A = N[2],
                R = N[3],
                I = N[4],
                F = N[5]),
                formula.func_selectedrange = {
                    left: I,
                    width: F,
                    top: A,
                    height: R,
                    left_move: I,
                    width_move: F,
                    top_move: A,
                    height_move: R,
                    row: _,
                    column: T,
                    row_focus: k,
                    column_focus: b
                },
                $("#luckysheet-formula-functionrange-select").css({
                    left: I,
                    width: F,
                    top: A,
                    height: R
                }).show(),
                formula.rangeSetValue({
                    row: _,
                    column: T
                })
        }
        let u = $("#luckysheet-cell-main").scrollLeft()
            , d = $("#luckysheet-cell-main").scrollTop()
            , f = $("#luckysheet-cell-main").height()
            , m = $("#luckysheet-cell-main").width()
            , g = 0
            , y = 0;
        o - u - m + 20 > 0 ? (g = o - m + 20,
            t && $("#luckysheet-scrollbar-x").scrollLeft(g)) : s - u - 20 < 0 && (g = s - 20,
                t && $("#luckysheet-scrollbar-x").scrollLeft(g)),
            l - d - f + 20 > 0 ? (y = l - f + 20,
                t && $("#luckysheet-scrollbar-y").scrollTop(y)) : a - d - 20 < 0 && (y = a - 20,
                    t && $("#luckysheet-scrollbar-y").scrollTop(y)),
            clearTimeout(store.countfuncTimeout),
            wl(),
	    freeze.scrollFreezen()
    }
    function Ol(e, n, t) {
        let l = !1;
        for (let a = n; a <= t; a++) {
            let o = store.flowdata[e][a];
            if (typeOf(o) == "object" && "mc" in o) {
                l = !0;
                break
            }
        }
        return l
    }
    function Bl(e, n, t) {
        let l = !1;
        for (let a = n; a <= t; a++) {
            let o = store.flowdata[a][e];
            if (typeOf(o) == "object" && "mc" in o) {
                l = !0;
                break
            }
        }
        return l
    }
    function tr(e, n, t) {
        let l = 0
            , a = store.flowdata.length - 1
            , o = null;
        if (e > l)
            for (let u = e; u >= l; u--) {
                for (let d = n; d <= t; d++) {
                    let f = store.flowdata[u][d];
                    if (typeOf(f) == "object" && "mc" in f) {
                        let m = store.config.merge[f.mc.r + "_" + f.mc.c];
                        (o == null || m.r < o) && (o = m.r)
                    }
                }
                if (Ol(o - 1, n, t) && o > l)
                    u = o;
                else
                    break
            }
        else
            o = l;
        let s = null;
        if (e < a)
            for (let u = e; u <= a; u++) {
                for (let d = n; d <= t; d++) {
                    let f = store.flowdata[u][d];
                    if (typeOf(f) == "object" && "mc" in f) {
                        let m = store.config.merge[f.mc.r + "_" + f.mc.c];
                        (s == null || m.r + m.rs - 1 > s) && (s = m.r + m.rs - 1)
                    }
                }
                if (Ol(s + 1, n, t) && s < a)
                    u = s;
                else
                    break
            }
        else
            s = a;
        return [o, s]
    }
    function lr(e, n, t) {
        let l = 0
            , a = store.flowdata[0].length - 1
            , o = null;
        if (e > l)
            for (let u = e; u >= l; u--) {
                for (let d = n; d <= t; d++) {
                    let f = store.flowdata[d][u];
                    if (typeOf(f) == "object" && "mc" in f) {
                        let m = store.config.merge[f.mc.r + "_" + f.mc.c];
                        (o == null || m.c < o) && (o = m.c)
                    }
                }
                if (Bl(o - 1, n, t) && o > l)
                    u = o;
                else
                    break
            }
        else
            o = l;
        let s = null;
        if (e < a)
            for (let u = e; u <= a; u++) {
                for (let d = n; d <= t; d++) {
                    let f = store.flowdata[d][u];
                    if (typeOf(f) == "object" && "mc" in f) {
                        let m = store.config.merge[f.mc.r + "_" + f.mc.c];
                        (s == null || m.c + m.cs - 1 > s) && (s = m.c + m.cs - 1)
                    }
                }
                if (Bl(s + 1, n, t) && s < a)
                    u = s;
                else
                    break
            }
        else
            s = a;
        return [o, s]
    }
    function pt(e, n, t, l) {
        let a = null, o;
        if (e == "down") {
            let s = store.flowdata[t][n];
            typeOf(s) == "object" && isRealNull(s.v) || isRealNull(s) ? o = !0 : o = !1,
                console.log(o, "stNull");
            let u = []
                , d = 0;
            for (let f = t + 1; f <= l; f++) {
                let m = store.flowdata[f][n];
                if (typeOf(m) == "object" && isRealNull(m.v) || isRealNull(m) ? u.push(!0) : u.push(!1),
                    u.length == 1 && o == !0 && u[d] == !1) {
                    a = t + d + 1;
                    break
                } else if (u.length > 1) {
                    if (o && u[d] == !1) {
                        a = t + d + 1;
                        break
                    } else if (!o) {
                        if (u[d] == !1 && u[d - 1] == !0) {
                            a = t + d + 1;
                            break
                        } else if (u[d] == !0 && u[d - 1] == !1) {
                            a = t + d;
                            break
                        }
                    }
                }
                f == l && (a = l),
                    d++
            }
        } else if (e == "up") {
            let s = store.flowdata[l][n];
            typeOf(s) == "object" && isRealNull(s.v) || isRealNull(s) ? o = !0 : o = !1;
            let u = []
                , d = 0;
            for (let f = l - 1; f >= t; f--) {
                let m = store.flowdata[f][n];
                if (typeOf(m) == "object" && isRealNull(m.v) || isRealNull(m) ? u.push(!0) : u.push(!1),
                    u.length == 1 && o && u[d] == !1) {
                    a = l - (d + 1);
                    break
                } else if (u.length > 1) {
                    if (o && u[d] == !1) {
                        a = l - (d + 1);
                        break
                    } else if (!o) {
                        if (u[d] == !1 && u[d - 1] == !0) {
                            a = l - (d + 1);
                            break
                        } else if (u[d] == !0 && u[d - 1] == !1) {
                            a = l - d;
                            break
                        }
                    }
                }
                f == t && (a = t),
                    d++
            }
        } else if (e == "right") {
            let s = store.flowdata[n][t];
            typeOf(s) == "object" && isRealNull(s.v) || isRealNull(s) ? o = !0 : o = !1;
            let u = []
                , d = 0;
            for (let f = t + 1; f <= l; f++) {
                let m = store.flowdata[n][f];
                if (typeOf(m) == "object" && isRealNull(m.v) || isRealNull(m) ? u.push(!0) : u.push(!1),
                    u.length == 1 && o && u[d] == !1) {
                    a = t + d + 1;
                    break
                } else if (u.length > 1) {
                    if (o && u[d] == !1) {
                        a = t + d + 1;
                        break
                    } else if (!o) {
                        if (u[d] == !1 && u[d - 1] == !0) {
                            a = t + d + 1;
                            break
                        } else if (u[d] == !0 && u[d - 1] == !1) {
                            a = t + d;
                            break
                        }
                    }
                }
                f == l && (a = l),
                    d++
            }
        } else if (e == "left") {
            let s = store.flowdata[n][l];
            typeOf(s) == "object" && isRealNull(s.v) || isRealNull(s) ? o = !0 : o = !1;
            let u = []
                , d = 0;
            for (let f = l - 1; f >= t; f--) {
                let m = store.flowdata[n][f];
                if (typeOf(m) == "object" && isRealNull(m.v) || isRealNull(m) ? u.push(!0) : u.push(!1),
                    u.length == 1 && o && u[d] == !1) {
                    a = l - (d + 1);
                    break
                } else if (u.length > 1) {
                    if (o && u[d] == !1) {
                        a = l - (d + 1);
                        break
                    } else if (!o) {
                        if (u[d] == !1 && u[d - 1] == !0) {
                            a = l - (d + 1);
                            break
                        } else if (u[d] == !0 && u[d - 1] == !1) {
                            a = l - d;
                            break
                        }
                    }
                }
                f == t && (a = t),
                    d++
            }
        }
        return a
    }
    var Ea = lazyInit(() => {
        ht();
        Ht();
        Mt();
        Ma();
        nl();
        Xt();
        on();
        Ze();
        Jt()
    }
    );

export { Ea, Fa, Pn, aa, an, qt };
