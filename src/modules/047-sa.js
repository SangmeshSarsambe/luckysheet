import { lazyInit } from "./000-runtime-header.js";
import { lsState } from "../engine/state.js";
import { chartHooks } from "../engine/chart-hooks.js";
import { outlineHooks } from "../engine/outline-hooks.js";
import { Ze, store } from "./002-Ze.store.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { Kt, lsDeepCopyArray, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { Yt, il, getCellFormula } from "./030-Yt.js";
import { Pr, ot } from "./031-Pr.js";
import { setCellValue, fr } from "./039-fr.js";
import { Hl, freeze } from "./053-Hl.freeze.js";
import { It, _l, qr } from "./055-_l.js";
import { $i, refreshAfterRowColChange, Ct, Gt } from "./063-Gt.refresh-undo.js";
import { mr } from "./067-mr.condition-format.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Xt, showSelectionHighlight } from "./093-Xt.js";
import { _shiftCrossSheetReference } from "./099-ht.js";
import { methods } from "./049-Pl.js";
import { lsShiftRefsForDeletedCells } from "./099-ht.js";

    function Sr(e, n, t, l, a) {
        if (a = a != null ? a : store.currentSheetIndex,
            e == "row" && !It(a, "insertRows"))
            return;
        if (e == "column" && !It(a, "insertColumns"))
            return;
        formula._dependencyInvalidate && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled() && formula._dependencyInvalidate("rowcol-insert");
        lsState.dependentSheets = null;
        let o = sheetPosition(a)
            , s = store.luckysheetfile[o]
            , u = lsDeepCopyArray(s.data);
        t = Math.floor(t);
        let d = lsDeepCopyObject(s.config);
        d.merge == null && (d.merge = {});
        let f = {};
        for (let E in d.merge) {
            let P = d.merge[E]
                , z = P.r
                , O = P.c
                , V = P.rs
                , q = P.cs;
            e == "row" ? n < z ? f[z + t + "_" + O] = {
                r: z + t,
                c: O,
                rs: V,
                cs: q
            } : n == z && V != 1 ? l == "lefttop" ? f[z + t + "_" + O] = {
                r: z + t,
                c: O,
                rs: V,
                cs: q
            } : f[z + "_" + O] = {
                r: z,
                c: O,
                rs: V + t,
                cs: q
            } : n < z + V - 1 ? f[z + "_" + O] = {
                r: z,
                c: O,
                rs: V + t,
                cs: q
            } : n == z + V - 1 ? l == "lefttop" ? V == 1 ? f[z + t + "_" + O] = {
                r: z + t,
                c: O,
                rs: V,
                cs: q
            } : f[z + "_" + O] = {
                r: z,
                c: O,
                rs: V + t,
                cs: q
            } : f[z + "_" + O] = {
                r: z,
                c: O,
                rs: V,
                cs: q
            } : f[z + "_" + O] = {
                r: z,
                c: O,
                rs: V,
                cs: q
            } : e == "column" && (n < O ? f[z + "_" + (O + t)] = {
                r: z,
                c: O + t,
                rs: V,
                cs: q
            } : n == O && q != 1 ? l == "lefttop" ? f[z + "_" + (O + t)] = {
                r: z,
                c: O + t,
                rs: V,
                cs: q
            } : f[z + "_" + O] = {
                r: z,
                c: O,
                rs: V,
                cs: q + t
            } : n < O + q - 1 ? f[z + "_" + O] = {
                r: z,
                c: O,
                rs: V,
                cs: q + t
            } : n == O + q - 1 ? l == "lefttop" ? q == 1 ? f[z + "_" + (O + t)] = {
                r: z,
                c: O + t,
                rs: V,
                cs: q
            } : f[z + "_" + O] = {
                r: z,
                c: O,
                rs: V,
                cs: q + t
            } : f[z + "_" + O] = {
                r: z,
                c: O,
                rs: V,
                cs: q
            } : f[z + "_" + O] = {
                r: z,
                c: O,
                rs: V,
                cs: q
            })
        }
        d.merge = f;
        let m = s.calcChain
            , g = [];
        if (m != null && m.length > 0)
            for (let E = 0; E < m.length; E++) {
                let P = lsDeepCopyObject(m[E])
                    , z = P.r
                    , O = P.c
                    , V = P.index
                    , q = getCellFormula(z, O, V);
                if (!!q) {
                    if (e == "row") {
                        let Y = "=" + formula.functionStrChange(q, "add", "row", l, n, t);
                        u[z][O] && u[z][O].f == q && (u[z][O].f = Y),
                            l == "lefttop" ? z >= n && (P.r += t) : l == "rightbottom" && z > n && (P.r += t),
                            g.push(P)
                    } else if (e == "column") {
                        let Y = "=" + formula.functionStrChange(q, "add", "col", l, n, t);
                        u[z][O] && u[z][O].f == q && (u[z][O].f = Y),
                            l == "lefttop" ? O >= n && (P.c += t) : l == "rightbottom" && O > n && (P.c += t),
                            g.push(P)
                    }
                }
            }
        let y = s.filter_select
            , v = s.filter
            , k = null;
        if (y != null && JSON.stringify(y) != "{}") {
            k = {
                filter_select: null,
                filter: null
            };
            let E = y.row[0]
                , P = y.row[1]
                , z = y.column[0]
                , O = y.column[1];
            if (e == "row") {
                if (E < n ? (P == n && l == "lefttop" || P > n) && (P += t) : E == n ? l == "lefttop" ? (E += t,
                    P += t) : l == "rightbottom" && P > n && (P += t) : (E += t,
                        P += t),
                    v != null) {
                    k.filter = {};
                    for (let V in v) {
                        let q = v[V].rowhidden
                            , Y = {};
                        for (let X in q)
                            X = parseFloat(X),
                                X < n ? Y[X] = 0 : X == n ? l == "lefttop" ? Y[X + t] = 0 : l == "rightbottom" && (Y[X] = 0) : Y[X + t] = 0;
                        k.filter[V] = lsDeepCopyObject(v[V]),
                            k.filter[V].rowhidden = Y,
                            k.filter[V].str = E,
                            k.filter[V].edr = P
                    }
                }
            } else if (e == "column" && (z < n ? (O == n && l == "lefttop" || O > n) && (O += t) : z == n ? l == "lefttop" ? (z += t,
                O += t) : l == "rightbottom" && O > n && (O += t) : (z += t,
                    O += t),
                v != null)) {
                k.filter = {};
                for (let V in v) {
                    let q = v[V].cindex;
                    (q == n && l == "lefttop" || q > n) && (q += t),
                        k.filter[q - z] = lsDeepCopyObject(v[V]),
                        k.filter[q - z].cindex = q,
                        k.filter[q - z].stc = z,
                        k.filter[q - z].edc = O
                }
            }
            k.filter_select = {
                row: [E, P],
                column: [z, O]
            }
        }
        if (k != null && k.filter != null) {
            d.rowhidden == null && (d.rowhidden = {});
            for (let E in k.filter) {
                let P = k.filter[E].rowhidden;
                for (let z in P)
                    d.rowhidden[z] = 0
            }
        }
        let b = s.luckysheet_conditionformat_save
            , w = [];
        if (b != null && b.length > 0)
            for (let E = 0; E < b.length; E++) {
                let P = b[E].cellrange
                    , z = [];
                for (let V = 0; V < P.length; V++) {
                    let q = P[V].row[0]
                        , Y = P[V].row[1]
                        , X = P[V].column[0]
                        , ee = P[V].column[1];
                    e == "row" ? q < n ? (Y == n && l == "lefttop" || Y > n) && (Y += t) : q == n ? l == "lefttop" ? (q += t,
                        Y += t) : l == "rightbottom" && Y > n && (Y += t) : (q += t,
                            Y += t) : e == "column" && (X < n ? (ee == n && l == "lefttop" || ee > n) && (ee += t) : X == n ? l == "lefttop" ? (X += t,
                                ee += t) : l == "rightbottom" && ee > n && (ee += t) : (X += t,
                                    ee += t)),
                        z.push({
                            row: [q, Y],
                            column: [X, ee]
                        })
                }
                let O = lsDeepCopyObject(b[E]);
                O.cellrange = z,
                    w.push(O)
            }
        let x = s.luckysheet_alternateformat_save
            , C = [];
        if (x != null && x.length > 0)
            for (let E = 0; E < x.length; E++) {
                let P = x[E].cellrange.row[0]
                    , z = x[E].cellrange.row[1]
                    , O = x[E].cellrange.column[0]
                    , V = x[E].cellrange.column[1]
                    , q = lsDeepCopyObject(x[E]);
                e == "row" ? P < n ? (z == n && l == "lefttop" || z > n) && (z += t) : P == n ? l == "lefttop" ? (P += t,
                    z += t) : l == "rightbottom" && z > n && (z += t) : (P += t,
                        z += t) : e == "column" && (O < n ? (V == n && l == "lefttop" || V > n) && (V += t) : O == n ? l == "lefttop" ? (O += t,
                            V += t) : l == "rightbottom" && V > n && (V += t) : (O += t,
                                V += t)),
                    q.cellrange = {
                        row: [P, z],
                        column: [O, V]
                    },
                    C.push(q)
            }
        let S = {
            freezenhorizontaldata: null,
            freezenverticaldata: null
        };
        if (freeze.freezenhorizontaldata != null && e == "row") {
            let E = freeze.freezenhorizontaldata[2]
                , P = freeze.freezenhorizontaldata[1] - 1;
            (P == n && l == "lefttop" || P > n) && (P += t);
            let z = store.visibledatarow[P] - 2 - E + store.columnHeaderHeight;
            S.freezenhorizontaldata = [store.visibledatarow[P], P + 1, E, freeze.cutVolumn(store.visibledatarow, P + 1), z]
        } else
            S.freezenhorizontaldata = freeze.freezenhorizontaldata;
        if (freeze.freezenverticaldata != null && e == "column") {
            let E = freeze.freezenverticaldata[2]
                , P = freeze.freezenverticaldata[1] - 1;
            (P == n && l == "lefttop" || P > n) && (P += t);
            let z = store.visibledatacolumn[P] - 2 - E + store.rowHeaderWidth;
            S.freezenverticaldata = [store.visibledatacolumn[P], P + 1, E, freeze.cutVolumn(store.visibledatacolumn, P + 1), z]
        } else
            S.freezenverticaldata = freeze.freezenverticaldata;
        let _ = s.dataVerification
            , T = {};
        if (_ != null)
            for (let E in _) {
                let P = Number(E.split("_")[0])
                    , z = Number(E.split("_")[1])
                    , O = _[E];
                if (e == "row")
                    if (n < P)
                        T[P + t + "_" + z] = O;
                    else if (n == P)
                        if (l == "lefttop") {
                            T[P + t + "_" + z] = O;
                            for (let V = 0; V < t; V++)
                                T[P + V + "_" + z] = O
                        } else {
                            T[P + "_" + z] = O;
                            for (let V = 0; V < t; V++)
                                T[P + V + 1 + "_" + z] = O
                        }
                    else
                        T[P + "_" + z] = O;
                else if (e == "column")
                    if (n < z)
                        T[P + "_" + (z + t)] = O;
                    else if (n == z)
                        if (l == "lefttop") {
                            T[P + "_" + (z + t)] = O;
                            for (let V = 0; V < t; V++)
                                T[P + "_" + (z + V)] = O
                        } else {
                            T[P + "_" + z] = O;
                            for (let V = 0; V < t; V++)
                                T[P + "_" + (z + V + 1)] = O
                        }
                    else
                        T[P + "_" + z] = O
            }
        let A = s.hyperlink
            , R = {};
        if (A != null)
            for (let E in A) {
                let P = Number(E.split("_")[0])
                    , z = Number(E.split("_")[1])
                    , O = A[E];
                e == "row" ? n < P || n == P && l == "lefttop" ? R[P + t + "_" + z] = O : R[P + "_" + z] = O : e == "column" && (n < z || n == z && l == "lefttop" ? R[P + "_" + (z + t)] = O : R[P + "_" + z] = O)
            }
        let I;
        if (e == "row") {
            if (I = "r",
                d.rowlen != null) {
                let z = {};
                for (let O in d.rowlen)
                    O = parseFloat(O),
                        O < n ? z[O] = d.rowlen[O] : O == n ? l == "lefttop" ? z[O + t] = d.rowlen[O] : l == "rightbottom" && (z[O] = d.rowlen[O]) : z[O + t] = d.rowlen[O];
                d.rowlen = z
            }
            if (d.rowhidden != null) {
                let z = {};
                for (let O in d.rowhidden)
                    O = parseFloat(O),
                        O < n ? z[O] = d.rowhidden[O] : O == n ? l == "lefttop" ? z[O + t] = d.rowhidden[O] : l == "rightbottom" && (z[O] = d.rowhidden[O]) : z[O + t] = d.rowhidden[O];
                d.rowhidden = z
            }
            let E = [];
            for (let z = 0; z < u[0].length; z++)
                E.push(null);
            var F = [];
            if (d.borderInfo && d.borderInfo.length > 0) {
                let z = [];
                for (let O = 0; O < d.borderInfo.length; O++) {
                    let V = d.borderInfo[O].rangeType;
                    if (V == "range") {
                        let q = d.borderInfo[O].range
                            , Y = [];
                        for (let X = 0; X < q.length; X++) {
                            let ee = q[X].row[0]
                                , te = q[X].row[1];
                            l == "lefttop" ? n <= ee ? (ee += t,
                                te += t) : n <= te && (te += t) : n < ee ? (ee += t,
                                    te += t) : n < te && (te += t),
                                te >= ee && Y.push({
                                    row: [ee, te],
                                    column: q[X].column
                                })
                        }
                        if (Y.length > 0) {
                            let X = {
                                rangeType: "range",
                                borderType: d.borderInfo[O].borderType,
                                style: d.borderInfo[O].style,
                                color: d.borderInfo[O].color,
                                range: Y
                            };
                            z.push(X)
                        }
                    } else if (V == "cell") {
                        let q = d.borderInfo[O].value.row_index;
                        q === n && F.push(JSON.parse(JSON.stringify(d.borderInfo[O]))),
                            l == "lefttop" ? n <= q && (q += t) : n < q && (q += t),
                            d.borderInfo[O].value.row_index = q,
                            z.push(d.borderInfo[O])
                    }
                }
                d.borderInfo = z
            }
            let P = [];
            for (let z = 0; z < t; z++)
                if (P.push(JSON.stringify(E)),
                    F.length) {
                    var N = JSON.parse(JSON.stringify(F));
                    N.forEach(O => {
                        l === "rightbottom" ? O.value.row_index += z + 1 : l === "lefttop" && (O.value.row_index += z)
                    }
                    ),
                        d.borderInfo.push(...N)
                }
            l == "lefttop" ? n == 0 ? new Function("d", "return d.unshift(" + P.join(",") + ")")(u) : new Function("d", "return d.splice(" + n + ", 0, " + P.join(",") + ")")(u) : new Function("d", "return d.splice(" + (n + 1) + ", 0, " + P.join(",") + ")")(u)
        } else {
            if (I = "c",
                d.columnlen != null) {
                let z = {};
                for (let O in d.columnlen)
                    O = parseFloat(O),
                        O < n ? z[O] = d.columnlen[O] : O == n ? l == "lefttop" ? z[O + t] = d.columnlen[O] : l == "rightbottom" && (z[O] = d.columnlen[O]) : z[O + t] = d.columnlen[O];
                d.columnlen = z
            }
            if (d.colhidden != null) {
                let z = {};
                for (let O in d.colhidden)
                    O = parseFloat(O),
                        O < n ? z[O] = d.colhidden[O] : O == n ? l == "lefttop" ? z[O + t] = d.colhidden[O] : l == "rightbottom" && (z[O] = d.colhidden[O]) : z[O + t] = d.colhidden[O];
                d.colhidden = z
            }
            let E = [];
            for (let z = 0; z < u.length; z++)
                E.push(null);
            var F = [];
            if (d.borderInfo && d.borderInfo.length > 0) {
                let z = [];
                for (let O = 0; O < d.borderInfo.length; O++) {
                    let V = d.borderInfo[O].rangeType;
                    if (V == "range") {
                        let q = d.borderInfo[O].range
                            , Y = [];
                        for (let X = 0; X < q.length; X++) {
                            let ee = q[X].column[0]
                                , te = q[X].column[1];
                            l == "lefttop" ? n <= ee ? (ee += t,
                                te += t) : n <= te && (te += t) : n < ee ? (ee += t,
                                    te += t) : n < te && (te += t),
                                te >= ee && Y.push({
                                    row: q[X].row,
                                    column: [ee, te]
                                })
                        }
                        if (Y.length > 0) {
                            let X = {
                                rangeType: "range",
                                borderType: d.borderInfo[O].borderType,
                                style: d.borderInfo[O].style,
                                color: d.borderInfo[O].color,
                                range: Y
                            };
                            z.push(X)
                        }
                    } else if (V == "cell") {
                        let q = d.borderInfo[O].value.col_index;
                        q === n && F.push(JSON.parse(JSON.stringify(d.borderInfo[O]))),
                            l == "lefttop" ? n <= q && (q += t) : n < q && (q += t),
                            d.borderInfo[O].value.col_index = q,
                            z.push(d.borderInfo[O])
                    }
                }
                d.borderInfo = z
            }
            if (F.length)
                for (let z = 0; z < t; z++) {
                    var N = JSON.parse(JSON.stringify(F));
                    N.forEach(V => {
                        l === "rightbottom" ? V.value.col_index += z + 1 : l === "lefttop" && (V.value.col_index += z)
                    }
                    ),
                        d.borderInfo.push(...N)
                }
            for (let z = 0; z < u.length; z++) {
                let O = u[z];
                for (let V = 0; V < t; V++) {
                    let q = JSON.parse(JSON.stringify(E[z]));
                    l == "lefttop" ? n == 0 ? O.unshift(q) : O.splice(n, 0, q) : O.splice(n + 1, 0, q)
                }
            }
        }
        // (custom) row/column groups move with the rows/columns
        outlineHooks.shiftConfig(d, {
            type: e == "row" ? "insertRow" : "insertCol",
            index: l == "lefttop" ? n : n + 1,
            count: t,
            filter: k && k.filter
        });
        s.index == store.currentSheetIndex ? refreshAfterRowColChange(u, d, "addRC", {
            index: n,
            len: t,
            direction: l,
            rc: I,
            restore: !1
        }, g, k, w, C, S, T, R) : (s.data = u,
            s.config = d,
            s.calcChain = g,
            s.filter = k.filter,
            s.filter_select = k.filter_select,
            s.luckysheet_conditionformat_save = w,
            s.luckysheet_alternateformat_save = C,
            s.dataVerification = T,
            s.hyperlink = R,
            typeof _shiftCrossSheetReference === "function" && _shiftCrossSheetReference({
                type: e == "row" ? "insertRow" : "insertCol",
                sheetIndex: s.index,
                rowIndex: e == "row" ? (l == "lefttop" ? n : n + 1) : undefined,
                colIndex: e == "column" ? (l == "lefttop" ? n : n + 1) : undefined,
                rowCount: e == "row" ? t : undefined,
                colCount: e == "column" ? t : undefined
            }));
        // (custom) chart data ranges on this sheet move with the rows/columns
        chartHooks.rowCol({
            type: e == "row" ? "insertRow" : "insertCol",
            sheetIndex: s.index,
            index: l == "lefttop" ? n : n + 1,
            count: t
        });
        window.markConditionalFormatDirty(s.index);
        let D = null;
        if (e == "row" ? l == "lefttop" ? D = [{
            row: [n, n + t - 1],
            column: [0, u[0].length - 1]
        }] : D = [{
            row: [n + 1, n + t],
            column: [0, u[0].length - 1]
        }] : l == "lefttop" ? D = [{
            row: [0, u.length - 1],
            column: [n, n + t - 1]
        }] : D = [{
            row: [0, u.length - 1],
            column: [n + 1, n + t]
        }],
            s.luckysheet_select_save = D,
            s.index == store.currentSheetIndex && (store.luckysheet_select_save = D,
                showSelectionHighlight()),
            e == "row") {
            let E = $("#luckysheet-cell-main").scrollLeft()
                , P = $("#luckysheet-cell-main").scrollTop()
                , z = $("#luckysheet-cell-main").height()
                , O = $("#luckysheet-cell-main").width()
                , V = store.visibledatarow[D[0].row[1]]
                , q = D[0].row[0] - 1 == -1 ? 0 : store.visibledatarow[D[0].row[0] - 1];
            V - P - z + 20 > 0 ? $("#luckysheet-scrollbar-y").scrollTop(V - z + 20) : q - P - 20 < 0 && $("#luckysheet-scrollbar-y").scrollTop(q - 20),
                t > 30 && ($("#luckysheet-row-count-show").hide(),
                    $("#luckysheet-column-count-show").hide())
        }
    }
    function wo(e, n) {
        let t = editor.deepCopyFlowData(store.flowdata)
            , l = lsDeepCopyObject(store.config);
        l.merge == null && (l.merge = {});
        let a = t[0].length
            , o = il([], e, a);
        t = t.concat(o);
        for (let s = 0; s < n.length; s++) {
            let u = n[s].r
                , d = n[s].c
                , f = n[s].v;
            setCellValue(u, d, t, f),
                f != null && f.mc != null && f.mc.rs != null && (l.merge[f.mc.r + "_" + f.mc.c] = lsDeepCopyObject(f.mc))
        }
        store.flowdata = t,
            editor.webWorkerFlowDataCache(store.flowdata),
            store.luckysheetfile[sheetPosition(store.currentSheetIndex)].data = t,
            store.config = l,
            store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
            Ct(store.flowdata.length, store.flowdata[0].length)
    }
    function On(e, n, t, l) {
        if (l = l || store.currentSheetIndex,
            e == "row" && !It(l, "deleteRows"))
            return;
        if (e == "column" && !It(l, "deleteColumns"))
            return;
        formula._dependencyInvalidate && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled() && formula._dependencyInvalidate("rowcol-delete");
        lsState.dependentSheets = null;
        let a = sheetPosition(l)
            , o = store.luckysheetfile[a]
            , s = lsDeepCopyArray(o.data);
        if (n < 0 && (n = 0),
            t < 0 && (t = 0),
            e == "row" ? (n > s.length - 1 && (n = s.length - 1),
                t > s.length - 1 && (t = s.length - 1)) : (n > s[0].length - 1 && (n = s[0].length - 1),
                    t > s[0].length - 1 && (t = s[0].length - 1)),
            n > t)
            return;
        let u = t - n + 1
            , d = lsDeepCopyObject(o.config);
        d.merge == null && (d.merge = {});
        let f = {};
        for (let F in d.merge) {
            let N = d.merge[F]
                , D = N.r
                , E = N.c
                , P = N.rs
                , z = N.cs;
            e == "row" ? D < n ? D + P - 1 < n ? f[D + "_" + E] = {
                r: D,
                c: E,
                rs: P,
                cs: z
            } : D + P - 1 >= n && D + P - 1 < t ? f[D + "_" + E] = {
                r: D,
                c: E,
                rs: n - D,
                cs: z
            } : D + P - 1 >= t && (f[D + "_" + E] = {
                r: D,
                c: E,
                rs: P - u,
                cs: z
            }) : D >= n && D <= t ? D + P - 1 > t && (f[n + "_" + E] = {
                r: n,
                c: E,
                rs: D + P - 1 - t,
                cs: z
            }) : D > t && (f[D - u + "_" + E] = {
                r: D - u,
                c: E,
                rs: P,
                cs: z
            }) : e == "column" && (E < n ? E + z - 1 < n ? f[D + "_" + E] = {
                r: D,
                c: E,
                rs: P,
                cs: z
            } : E + z - 1 >= n && E + z - 1 < t ? f[D + "_" + E] = {
                r: D,
                c: E,
                rs: P,
                cs: n - E
            } : E + z - 1 >= t && (f[D + "_" + E] = {
                r: D,
                c: E,
                rs: P,
                cs: z - u
            }) : E >= n && E <= t ? E + z - 1 > t && (f[D + "_" + n] = {
                r: D,
                c: n,
                rs: P,
                cs: E + z - 1 - t
            }) : E > t && (f[D + "_" + (E - u)] = {
                r: D,
                c: E - u,
                rs: P,
                cs: z
            }))
        }
        d.merge = f;
        let m = o.calcChain
            , g = [];
        if (m != null && m.length > 0)
            for (let F = 0; F < m.length; F++) {
                let N = lsDeepCopyObject(m[F])
                    , D = N.r
                    , E = N.c
                    , P = N.index
                    , z = getCellFormula(D, E, P);
                if (!!z) {
                    if (e == "row") {
                        if (D < n || D > t) {
                            let O = "=" + formula.functionStrChange(z, "del", "row", null, n, u);
                            s[D][E] && s[D][E].f == z && (s[D][E].f = O),
                                D > t && (N.r = D - u),
                                g.push(N)
                        }
                    } else if (e == "column" && (E < n || E > t)) {
                        let O = "=" + formula.functionStrChange(z, "del", "col", null, n, u);
                        s[D][E] && s[D][E].f == z && (s[D][E].f = O),
                            E > t && (N.c = E - u),
                            g.push(N)
                    }
                }
            }
        let y = o.filter_select
            , v = o.filter
            , k = null;
        if (y != null && JSON.stringify(y) != "{}") {
            k = {
                filter_select: null,
                filter: null
            };
            let F = y.row[0]
                , N = y.row[1]
                , D = y.column[0]
                , E = y.column[1];
            if (e == "row") {
                if (F > t ? (F -= u,
                    N -= u,
                    k.filter_select = {
                        row: [F, N],
                        column: [D, E]
                    }) : F < n && (N < n || (N <= t ? N = n - 1 : N -= u),
                        k.filter_select = {
                            row: [F, N],
                            column: [D, E]
                        }),
                    k.filter_select != null && v != null)
                    for (let P in v) {
                        let z = v[P].rowhidden
                            , O = {};
                        for (let V in z)
                            V < n ? O[V] = 0 : V > t && (O[V - u] = 0);
                        JSON.stringify(O) != "{}" && (k.filter == null && (k.filter = {}),
                            k.filter[P] = lsDeepCopyObject(v[P]),
                            k.filter[P].rowhidden = O,
                            k.filter[P].str = F,
                            k.filter[P].edr = N)
                    }
            } else if (e == "column" && (D > t ? (D -= u,
                E -= u,
                k.filter_select = {
                    row: [F, N],
                    column: [D, E]
                }) : D < n ? (E < n || (E <= t ? E = n - 1 : E -= u),
                    k.filter_select = {
                        row: [F, N],
                        column: [D, E]
                    }) : E > t && (D = n,
                        E -= u,
                        k.filter_select = {
                            row: [F, N],
                            column: [D, E]
                        }),
                k.filter_select != null && v != null))
                for (let P in v) {
                    let z = v[P].cindex;
                    z < n ? (k.filter == null && (k.filter = {}),
                        k.filter[z - D] = lsDeepCopyObject(v[P]),
                        k.filter[z - D].edc = E) : z > t && (z -= u,
                            k.filter == null && (k.filter = {}),
                            k.filter[z - D] = lsDeepCopyObject(v[P]),
                            k.filter[z - D].cindex = z,
                            k.filter[z - D].stc = D,
                            k.filter[z - D].edc = E)
                }
        }
        if (k != null && k.filter != null) {
            d.rowhidden == null && (d.rowhidden = {});
            for (let F in k.filter) {
                let N = k.filter[F].rowhidden;
                for (let D in N)
                    d.rowhidden[D] = 0
            }
        }
        let b = o.luckysheet_conditionformat_save
            , w = [];
        if (b != null && b.length > 0)
            for (let F = 0; F < b.length; F++) {
                let N = b[F].cellrange
                    , D = [];
                for (let E = 0; E < N.length; E++) {
                    let P = N[E].row[0]
                        , z = N[E].row[1]
                        , O = N[E].column[0]
                        , V = N[E].column[1];
                    e == "row" ? P >= n && z <= t || (P > t ? (P -= u,
                        z -= u) : P < n ? z < n || (z <= t ? z = n - 1 : z -= u) : z > t && (P = n,
                            z -= u),
                        D.push({
                            row: [P, z],
                            column: [O, V]
                        })) : e == "column" && (O >= n && V <= t || (O > t ? (O -= u,
                            V -= u) : O < n ? V < n || (V <= t ? V = n - 1 : V -= u) : V > t && (O = n,
                                V -= u),
                            D.push({
                                row: [P, z],
                                column: [O, V]
                            })))
                }
                if (D.length > 0) {
                    let E = lsDeepCopyObject(b[F]);
                    E.cellrange = D,
                        w.push(E)
                }
            }
        let x = o.luckysheet_alternateformat_save
            , C = [];
        if (x != null && x.length > 0)
            for (let F = 0; F < x.length; F++) {
                let N = x[F].cellrange.row[0]
                    , D = x[F].cellrange.row[1]
                    , E = x[F].cellrange.column[0]
                    , P = x[F].cellrange.column[1];
                if (e == "row") {
                    if (!(N >= n && D <= t)) {
                        let z = lsDeepCopyObject(x[F]);
                        N > t ? (N -= u,
                            D -= u) : N < n ? D < n || (D <= t ? D = n - 1 : D -= u) : D > t && (N = n,
                                D -= u),
                            z.cellrange = {
                                row: [N, D],
                                column: [E, P]
                            },
                            C.push(z)
                    }
                } else if (e == "column" && !(E >= n && P <= t)) {
                    let z = lsDeepCopyObject(x[F]);
                    E > t ? (E -= u,
                        P -= u) : E < n ? P < n || (P <= t ? P = n - 1 : P -= u) : P > t && (E = n,
                            P -= u),
                        z.cellrange = {
                            row: [N, D],
                            column: [E, P]
                        },
                        C.push(z)
                }
            }
        let S = {
            freezenhorizontaldata: null,
            freezenverticaldata: null
        };
        if (freeze.freezenhorizontaldata != null && e == "row") {
            let F = freeze.freezenhorizontaldata[2]
                , N = ot(store.visibledatarow, F);
            N == -1 && (N = 0);
            let D = freeze.freezenhorizontaldata[1] - 1;
            D >= n && (D < t ? D = n - 1 : D -= u),
                D < N && (D = N);
            let E = store.visibledatarow[D] - 2 - F + store.columnHeaderHeight;
            S.freezenhorizontaldata = [store.visibledatarow[D], D + 1, F, freeze.cutVolumn(store.visibledatarow, D + 1), E]
        } else
            S.freezenhorizontaldata = freeze.freezenhorizontaldata;
        if (freeze.freezenverticaldata != null && e == "column") {
            let F = freeze.freezenverticaldata[2]
                , N = ot(store.visibledatacolumn, F);
            N == -1 && (N = 0);
            let D = freeze.freezenverticaldata[1] - 1;
            D >= n && (D < t ? D = n - 1 : D -= u),
                D < N && (D = N);
            let E = store.visibledatacolumn[D] - 2 - F + store.rowHeaderWidth;
            S.freezenverticaldata = [store.visibledatacolumn[D], D + 1, F, freeze.cutVolumn(store.visibledatacolumn, D + 1), E]
        } else
            S.freezenverticaldata = freeze.freezenverticaldata;
        let _ = o.dataVerification
            , T = {};
        if (_ != null)
            for (let F in _) {
                let N = Number(F.split("_")[0])
                    , D = Number(F.split("_")[1])
                    , E = _[F];
                e == "row" ? N < n ? T[N + "_" + D] = E : N > t && (T[N - u + "_" + D] = E) : e == "column" && (D < n ? T[N + "_" + D] = E : D > t && (T[N + "_" + (D - u)] = E))
            }
        let A = o.hyperlink
            , R = {};
        if (A != null)
            for (let F in A) {
                let N = Number(F.split("_")[0])
                    , D = Number(F.split("_")[1])
                    , E = A[F];
                e == "row" ? N < n ? R[N + "_" + D] = E : N > t && (R[N - u + "_" + D] = E) : e == "column" && (D < n ? R[N + "_" + D] = E : D > t && (R[N + "_" + (D - u)] = E))
            }
        let I;
        if (e == "row") {
            I = "r",
                d.rowlen == null && (d.rowlen = {});
            let F = {};
            for (let D in d.rowlen)
                D < n ? F[D] = d.rowlen[D] : D > t && (F[D - u] = d.rowlen[D]);
            d.rowlen = F,
                d.rowhidden == null && (d.rowhidden = {});
            let N = {};
            for (let D in d.rowhidden)
                D < n ? N[D] = d.rowhidden[D] : D > t && (N[D - u] = d.rowhidden[D]);
            if (d.rowhidden = N,
                d.borderInfo && d.borderInfo.length > 0) {
                let D = [];
                for (let E = 0; E < d.borderInfo.length; E++) {
                    let P = d.borderInfo[E].rangeType;
                    if (P == "range") {
                        let z = d.borderInfo[E].range
                            , O = [];
                        for (let V = 0; V < z.length; V++) {
                            let q = z[V].row[0]
                                , Y = z[V].row[1];
                            for (let X = n; X <= t; X++)
                                X < z[V].row[0] ? (q -= 1,
                                    Y -= 1) : X <= z[V].row[1] && (Y -= 1);
                            Y >= q && O.push({
                                row: [q, Y],
                                column: z[V].column
                            })
                        }
                        if (O.length > 0) {
                            let V = {
                                rangeType: "range",
                                borderType: d.borderInfo[E].borderType,
                                style: d.borderInfo[E].style,
                                color: d.borderInfo[E].color,
                                range: O
                            };
                            D.push(V)
                        }
                    } else if (P == "cell") {
                        let z = d.borderInfo[E].value.row_index;
                        z < n ? D.push(d.borderInfo[E]) : z > t && (d.borderInfo[E].value.row_index = z - (t - n + 1),
                            D.push(d.borderInfo[E]))
                    }
                }
                d.borderInfo = D
            }
            s.splice(n, u)
        } else {
            I = "c",
                d.columnlen == null && (d.columnlen = {});
            let F = {};
            for (let D in d.columnlen)
                D < n ? F[D] = d.columnlen[D] : D > t && (F[D - u] = d.columnlen[D]);
            d.columnlen = F,
                d.colhidden == null && (d.colhidden = {});
            let N = {};
            for (let D in d.colhidden)
                D < n ? N[D] = d.colhidden[D] : D > t && (N[D - u] = d.colhidden[D]);
            if (d.colhidden = N,
                d.borderInfo && d.borderInfo.length > 0) {
                let D = [];
                for (let E = 0; E < d.borderInfo.length; E++) {
                    let P = d.borderInfo[E].rangeType;
                    if (P == "range") {
                        let z = d.borderInfo[E].range
                            , O = [];
                        for (let V = 0; V < z.length; V++) {
                            let q = z[V].column[0]
                                , Y = z[V].column[1];
                            for (let X = n; X <= t; X++)
                                X < z[V].column[0] ? (q -= 1,
                                    Y -= 1) : X <= z[V].column[1] && (Y -= 1);
                            Y >= q && O.push({
                                row: z[V].row,
                                column: [q, Y]
                            })
                        }
                        if (O.length > 0) {
                            let V = {
                                rangeType: "range",
                                borderType: d.borderInfo[E].borderType,
                                style: d.borderInfo[E].style,
                                color: d.borderInfo[E].color,
                                range: O
                            };
                            D.push(V)
                        }
                    } else if (P == "cell") {
                        let z = d.borderInfo[E].value.col_index;
                        z < n ? D.push(d.borderInfo[E]) : z > t && (d.borderInfo[E].value.col_index = z - (t - n + 1),
                            D.push(d.borderInfo[E]))
                    }
                }
                d.borderInfo = D
            }
            for (let D = 0; D < s.length; D++) {
                let E = [].concat(JSON.parse(JSON.stringify(s[D])));
                E.splice(n, u),
                    s[D] = E
            }
        }
        // (custom) row/column groups move with the rows/columns
        outlineHooks.shiftConfig(d, {
            type: e == "row" ? "deleteRow" : "deleteCol",
            index: n,
            count: t - n + 1,
            filter: k && k.filter
        });
        o.index == store.currentSheetIndex ? refreshAfterRowColChange(s, d, "delRC", {
            index: n,
            len: t - n + 1,
            rc: I
        }, g, k, w, C, S, T, R) : (o.data = s,
            o.config = d,
            o.calcChain = g,
            o.filter = k.filter,
            o.filter_select = k.filter_select,
            o.luckysheet_conditionformat_save = w,
            o.luckysheet_alternateformat_save = C,
            o.dataVerification = T,
            o.hyperlink = R,
            typeof _shiftCrossSheetReference === "function" && _shiftCrossSheetReference({
                type: e == "row" ? "deleteRow" : "deleteCol",
                sheetIndex: o.index,
                rowIndex: e == "row" ? n : undefined,
                colIndex: e == "column" ? n : undefined,
                rowCount: e == "row" ? t - n + 1 : undefined,
                colCount: e == "column" ? t - n + 1 : undefined
            }));
        chartHooks.rowCol({
            type: e == "row" ? "deleteRow" : "deleteCol",
            sheetIndex: o.index,
            index: n,
            count: t - n + 1
        });
        window.markConditionalFormatDirty(o.index);
    }
    function oa(e, n, t, l, a, o) {
        if (o = o || store.currentSheetIndex,
            // (custom fix) was "method.createHookFunction(..., r, c)": an undefined name, so every
            // delete-cells call (API and right-click "delete, shift up/left") failed
            !qr(o) || !methods.createHookFunction("rangeDeleteBefore", { row: [n, t], column: [l, a] }, e))
            return;
        let s = sheetPosition(o)
            , u = store.luckysheetfile[s]
            , d = lsDeepCopyArray(u.data)
            , f = t - n + 1
            , m = a - l + 1
            , g = lsDeepCopyObject(store.config);
        g.merge == null && (g.merge = {});
        let y = {};
        for (let F in g.merge) {
            let N = g.merge[F]
                , D = N.r
                , E = N.c
                , P = N.rs
                , z = N.cs;
            if (e == "moveLeft")
                if (n > D + P - 1 || t < D || l > E + z - 1)
                    y[D + "_" + E] = {
                        r: D,
                        c: E,
                        rs: P,
                        cs: z
                    };
                else if (n <= D && t >= D + P - 1 && a < E)
                    y[D + "_" + (E - m)] = {
                        r: D,
                        c: E - m,
                        rs: P,
                        cs: z
                    };
                else
                    for (let O = D; O <= D + P - 1; O++)
                        for (let V = E; V <= E + z - 1; V++)
                            delete d[O][V].mc;
            else if (e == "moveUp")
                if (l > E + z - 1 || a < E || n > D + P - 1)
                    y[D + "_" + E] = {
                        r: D,
                        c: E,
                        rs: P,
                        cs: z
                    };
                else if (l <= E && a >= E + z - 1 && t < D)
                    y[D - f + "_" + E] = {
                        r: D - f,
                        c: E,
                        rs: P,
                        cs: z
                    };
                else
                    for (let O = D; O <= D + P - 1; O++)
                        for (let V = E; V <= E + z - 1; V++)
                            delete d[O][V].mc
        }
        g.merge = y;
        let v = u.calcChain
            , k = []
            , _lsChanged = []
            , _lsCross = [];
        // formulas on other sheets that point into the block
        for (let _s = 0; _s < store.luckysheetfile.length; _s++) {
            let _sh = store.luckysheetfile[_s];
            if (_sh === u) continue;
            let _visit = (cell, r, c) => {
                if (!cell || typeof cell.f != "string" || cell.f.indexOf("!") < 0) return;
                let _nf = lsShiftRefsForDeletedCells(cell.f, _sh.name, u.name, e, n, t, l, a);
                _nf !== cell.f && (_lsCross.push({ sheetIndex: _sh.index, r: r, c: c, before: cell.f, after: _nf }), cell.f = _nf)
            };
            if (Array.isArray(_sh.data) && _sh.data.length)
                _sh.data.forEach((row, r) => row && row.forEach((cell, c) => _visit(cell, r, c)));
            else if (Array.isArray(_sh.celldata))
                _sh.celldata.forEach(cd => cd && _visit(cd.v, cd.r, cd.c))
        }
        if (v != null && v.length > 0)
            for (let F = 0; F < v.length; F++) {
                let N = lsDeepCopyObject(v[F])
                    , D = N.r
                    , E = N.c
                    , P = N.index
                    , z = getCellFormula(D, E, P);
                if (!!z && (D < n || D > t || E < l || E > a)) {
                    // (custom fix) only references into the shifted block move; the old code
                    // treated the block as whole deleted rows/columns
                    let O = lsShiftRefsForDeletedCells(z, u.name, u.name, e, n, t, l, a);
                    e == "moveLeft" ? E > a && D >= n && D <= t && (N.c = E - m) : e == "moveUp" && D > t && E >= l && E <= a && (N.r = D - f),
                        d[D][E] && d[D][E].f == z && (d[D][E].f = O),
                        O !== z && _lsChanged.push({ r: N.r, c: N.c, i: u.index }),
                        k.push(N)
                }
            }
        let b = u.filter_select
            , w = u.filter
            , x = null;
        if (b != null && JSON.stringify(b) != "{}") {
            x = {
                filter_select: null,
                filter: null
            };
            let F = b.row[0]
                , N = b.row[1]
                , D = b.column[0]
                , E = b.column[1];
            if (e == "moveUp")
                if (D >= l && E <= a) {
                    if (F > t ? x.filter_select = {
                        row: [F - f, N - f],
                        column: [D, E]
                    } : N < n ? x.filter_select = {
                        row: [F, N],
                        column: [D, E]
                    } : F < n && (N > t ? x.filter_select = {
                        row: [F, N - f],
                        column: [D, E]
                    } : x.filter_select = {
                        row: [F, n - 1],
                        column: [D, E]
                    }),
                        x.filter_select != null && w != null)
                        for (let P in w) {
                            let z = w[P].rowhidden
                                , O = {};
                            for (let V in z)
                                V < n ? O[V] = 0 : V > t && (O[V - slen] = 0);
                            x.filter == null && (x.filter = {}),
                                x.filter[P] = lsDeepCopyObject(w[P]),
                                JSON.stringify(O) != "{}" && (x.filter[P].rowhidden = O),
                                x.filter[P].str = x.filter_select.row[0],
                                x.filter[P].edr = x.filter_select.row[1]
                        }
                } else if (F >= n && N <= t) {
                    if (D > a ? x.filter_select = {
                        row: [F, N],
                        column: [D, E]
                    } : D >= l ? E > a && (x.filter_select = {
                        row: [F, N],
                        column: [l, E - m]
                    }) : E < l ? x.filter_select = {
                        row: [F, N],
                        column: [D, E]
                    } : E <= a ? x.filter_select = {
                        row: [F, N],
                        column: [D, l - 1]
                    } : x.filter_select = {
                        row: [F, N],
                        column: [D, E - m]
                    },
                        x.filter_select != null && w != null)
                        for (let P in w) {
                            let z = x.filter_select.column[0]
                                , O = x.filter_select.column[1]
                                , V = w[P].cindex;
                            if (V < l || V > a) {
                                x.filter == null && (x.filter = {}),
                                    V > a && (V -= m);
                                let q = V - z;
                                x.filter[q] = lsDeepCopyObject(w[P]),
                                    x.filter[q].cindex = V,
                                    x.filter[q].stc = z,
                                    x.filter[q].edc = O
                            }
                        }
                } else
                    x.filter_select = {
                        row: [F, N],
                        column: [D, E]
                    },
                        w != null && (x.filter = w);
            else if (e == "moveLeft")
                if (F >= n && N <= t) {
                    if (D > a ? x.filter_select = {
                        row: [F, N],
                        column: [D - m, E - m]
                    } : E < l ? x.filter_select = {
                        row: [F, N],
                        column: [D, E]
                    } : D < l && (E > a ? x.filter_select = {
                        row: [F, N],
                        column: [D, E - m]
                    } : x.filter_select = {
                        row: [F, N],
                        column: [D, l - 1]
                    }),
                        x.filter_select != null && w != null)
                        for (let P in w) {
                            let z = x.filter_select.column[0]
                                , O = x.filter_select.column[1]
                                , V = w[P].cindex;
                            if (V < l || V > a) {
                                x.filter == null && (x.filter = {}),
                                    V > a && (V -= m);
                                let q = V - z;
                                x.filter[q] = lsDeepCopyObject(w[P]),
                                    x.filter[q].cindex = V,
                                    x.filter[q].stc = z,
                                    x.filter[q].edc = O
                            }
                        }
                } else
                    D >= l && E <= a ? (F < n || F > t) && (x.filter_select = {
                        row: [F, N],
                        column: [D, E]
                    },
                        w != null && (x.filter = w)) : (x.filter_select = {
                            row: [F, N],
                            column: [D, E]
                        },
                            w != null && (x.filter = w))
        }
        if (x != null && x.filter != null) {
            g.rowhidden == null && (g.rowhidden = {});
            for (let F in x.filter) {
                let N = x.filter[F].rowhidden;
                for (let D in N)
                    g.rowhidden[D] = 0
            }
        }
        let C = u.luckysheet_conditionformat_save
            , S = [];
        if (C != null && C.length > 0)
            for (let F = 0; F < C.length; F++) {
                let N = C[F].cellrange
                    , D = [];
                for (let E = 0; E < N.length; E++) {
                    let P = N[E].row[0]
                        , z = N[E].row[1]
                        , O = N[E].column[0]
                        , V = N[E].column[1];
                    n <= P && t >= z && l <= O && a >= V || (D = ef(e, n, t, l, a, P, z, O, V, f, m))
                }
                if (D.length > 0) {
                    let E = lsDeepCopyObject(C[F]);
                    E.cellrange = D,
                        S.push(E)
                }
            }
        let _ = u.dataVerification
            , T = {};
        if (_ != null)
            for (let F in _) {
                let N = Number(F.split("_")[0])
                    , D = Number(F.split("_")[1])
                    , E = _[F];
                (N < n || N > t || D < l || D > a) && (e == "moveLeft" ? D > a && N >= n && N <= t ? T[N + "_" + (D - m)] = E : T[N + "_" + D] = E : e == "moveUp" && (N > t && D >= l && D <= a ? T[N - f + "_" + D] = E : T[N + "_" + D] = E))
            }
        let A = u.hyperlink
            , R = {};
        if (A != null)
            for (let F in A) {
                let N = Number(F.split("_")[0])
                    , D = Number(F.split("_")[1])
                    , E = A[F];
                (N < n || N > t || D < l || D > a) && (e == "moveLeft" ? D > a && N >= n && N <= t ? R[N + "_" + (D - m)] = E : R[N + "_" + D] = E : e == "moveUp" && (N > t && D >= l && D <= a ? R[N - f + "_" + D] = E : R[N + "_" + D] = E))
            }
        if (g.borderInfo && g.borderInfo.length > 0) {
            let F = [];
            for (let N = 0; N < g.borderInfo.length; N++) {
                let D = g.borderInfo[N].rangeType;
                if (D == "range") {
                    let E = g.borderInfo[N].range
                        , P = [];
                    for (let z = 0; z < E.length; z++) {
                        let O = E[z].row[0]
                            , V = E[z].row[1]
                            , q = E[z].column[0]
                            , Y = E[z].column[1];
                        n <= O && t >= V && l <= q && a >= Y || (P = ef(e, n, t, l, a, O, V, q, Y, f, m))
                    }
                    if (P.length > 0) {
                        let z = {
                            rangeType: "range",
                            borderType: g.borderInfo[N].borderType,
                            style: g.borderInfo[N].style,
                            color: g.borderInfo[N].color,
                            range: P
                        };
                        F.push(z)
                    }
                } else if (D == "cell") {
                    let E = g.borderInfo[N].value.row_index
                        , P = g.borderInfo[N].value.col_index;
                    (E < n || E > t || P < l || P > a) && (e == "moveLeft" ? P > a && E >= n && E <= t && (P -= m,
                        g.borderInfo[N].value.col_index = P) : e == "moveUp" && E > t && P >= l && P <= a && (E -= f,
                            g.borderInfo[N].value.row_index = E),
                        F.push(g.borderInfo[N]))
                }
            }
            g.borderInfo = F
        }
        let I = [];
        for (let F = l; F <= a; F++)
            I.push(null);
        if (e == "moveUp") {
            let F = [];
            for (let D = n; D <= d.length - 1; D++) {
                let E = [];
                for (let P = l; P <= a; P++)
                    E.push(d[D][P]);
                F.push(E)
            }
            F.splice(0, f);
            let N = [];
            for (let D = n; D <= t; D++)
                N.push(I);
            F = F.concat(N);
            for (let D = n; D <= d.length - 1; D++)
                for (let E = l; E <= a; E++)
                    d[D][E] = F[D - n][E - l]
        } else if (e == "moveLeft")
            for (let F = n; F <= t; F++)
                d[F].splice(l, m),
                    d[F] = d[F].concat(I);
        // (custom fix) was a bare _dependencyInvalidate(...) call: not defined here
        formula._dependencyInvalidate && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled() && formula._dependencyInvalidate("move-delete-cells-in-range");
        formula._rangeTextCacheClear && formula._rangeTextCacheClear();
        u.index == store.currentSheetIndex ? $i(d, g, {
            type: e,
            str: n,
            edr: t,
            stc: l,
            edc: a,
            changed: _lsChanged,
            cross: _lsCross
        }, k, x, S, T, R) : (u.data = d,
            u.config = g,
            u.calcChain = k,
            u.filter = x.filter,
            u.filter_select = x.filter_select,
            u.luckysheet_conditionformat_save = S,
            u.dataVerification = T,
            u.hyperlink = R)
    }
    function ef(e, n, t, l, a, o, s, u, d, f, m) {
        let g = [];
        if (e == "moveLeft") {
            if (n > s || t < o || l > d)
                g.push({
                    row: [o, s],
                    column: [u, d]
                });
            else if (a < u) {
                if (n <= o && t >= s)
                    g.push({
                        row: [o, s],
                        column: [u - m, d - m]
                    });
                else if (n > o && t < s) {
                    let y = [{
                        row: [o, n - 1],
                        column: [u, d]
                    }, {
                        row: [t + 1, s],
                        column: [u, d]
                    }, {
                        row: [n, t],
                        column: [u - m, d - m]
                    }];
                    g = g.concat(y)
                } else if (n > o) {
                    let y = [{
                        row: [o, n - 1],
                        column: [u, d]
                    }, {
                        row: [n, s],
                        column: [u - m, d - m]
                    }];
                    g = g.concat(y)
                } else if (t < s) {
                    let y = [{
                        row: [o, t],
                        column: [u - m, d - m]
                    }, {
                        row: [t + 1, s],
                        column: [u, d]
                    }];
                    g = g.concat(y)
                }
            } else if (a >= u) {
                if (l <= u && a >= d) {
                    if (n > o && t < s) {
                        let y = [{
                            row: [o, n - 1],
                            column: [u, d]
                        }, {
                            row: [t + 1, s],
                            column: [u, d]
                        }];
                        g = g.concat(y)
                    } else if (n > o) {
                        let y = [{
                            row: [o, n - 1],
                            column: [u, d]
                        }];
                        g = g.concat(y)
                    } else if (t < s) {
                        let y = [{
                            row: [t + 1, s],
                            column: [u, d]
                        }];
                        g = g.concat(y)
                    }
                } else if (l > u && a < d) {
                    if (n <= o && t >= s)
                        g.push({
                            row: [o, s],
                            column: [u, d - m]
                        });
                    else if (n > o && t < s) {
                        let y = [{
                            row: [o, n - 1],
                            column: [u, d]
                        }, {
                            row: [t + 1, s],
                            column: [u, d]
                        }, {
                            row: [n, t],
                            column: [u, d - m]
                        }];
                        g = g.concat(y)
                    } else if (n > o) {
                        let y = [{
                            row: [o, n - 1],
                            column: [u, d]
                        }, {
                            row: [n, s],
                            column: [u, d - m]
                        }];
                        g = g.concat(y)
                    } else if (t < s) {
                        let y = [{
                            row: [o, t],
                            column: [u, d - m]
                        }, {
                            row: [t + 1, s],
                            column: [u, d]
                        }];
                        g = g.concat(y)
                    }
                } else if (l > u) {
                    if (n <= o && t >= s)
                        g.push({
                            row: [o, s],
                            column: [u, l - 1]
                        });
                    else if (n > o && t < s) {
                        let y = [{
                            row: [o, n - 1],
                            column: [u, d]
                        }, {
                            row: [t + 1, s],
                            column: [u, d]
                        }, {
                            row: [n, t],
                            column: [u, l - 1]
                        }];
                        g = g.concat(y)
                    } else if (n > o) {
                        let y = [{
                            row: [o, n - 1],
                            column: [u, d]
                        }, {
                            row: [n, s],
                            column: [u, l - 1]
                        }];
                        g = g.concat(y)
                    } else if (t < s) {
                        let y = [{
                            row: [o, t],
                            column: [u, l - 1]
                        }, {
                            row: [t + 1, s],
                            column: [u, d]
                        }];
                        g = g.concat(y)
                    }
                } else if (a < d) {
                    if (n <= o && t >= s)
                        g.push({
                            row: [o, s],
                            column: [u - m, d - m]
                        });
                    else if (n > o && t < s) {
                        let y = [{
                            row: [o, n - 1],
                            column: [u, d]
                        }, {
                            row: [t + 1, s],
                            column: [u, d]
                        }, {
                            row: [n, t],
                            column: [u - m, d - m]
                        }];
                        g = g.concat(y)
                    } else if (n > o) {
                        let y = [{
                            row: [o, n - 1],
                            column: [u, d]
                        }, {
                            row: [n, s],
                            column: [u - m, d - m]
                        }];
                        g = g.concat(y)
                    } else if (t < s) {
                        let y = [{
                            row: [o, t],
                            column: [u - m, d - m]
                        }, {
                            row: [t + 1, s],
                            column: [u, d]
                        }];
                        g = g.concat(y)
                    }
                }
            }
        } else if (e == "moveUp") {
            if (l > d || a < u || n > s)
                g.push({
                    row: [o, s],
                    column: [u, d]
                });
            else if (t < o) {
                if (l <= u && a >= d)
                    g.push({
                        row: [o - f, s - f],
                        column: [u, d]
                    });
                else if (l > u && a < d) {
                    let y = [{
                        row: [o, s],
                        column: [u, l - 1]
                    }, {
                        row: [o, s],
                        column: [a + 1, d]
                    }, {
                        row: [o - f, s - f],
                        column: [l, a]
                    }];
                    g = g.concat(y)
                } else if (l > u) {
                    let y = [{
                        row: [o, s],
                        column: [u, l - 1]
                    }, {
                        row: [o - f, s - f],
                        column: [l, d]
                    }];
                    g = g.concat(y)
                } else if (a < d) {
                    let y = [{
                        row: [o - f, s - f],
                        column: [u, a]
                    }, {
                        row: [o, s],
                        column: [a + 1, d]
                    }];
                    g = g.concat(y)
                }
            } else if (t >= o) {
                if (n <= o && t >= s) {
                    if (l > u && a < d) {
                        let y = [{
                            row: [o, s],
                            column: [u, l - 1]
                        }, {
                            row: [o, s],
                            column: [a + 1, d]
                        }];
                        g = g.concat(y)
                    } else if (l > u) {
                        let y = [{
                            row: [o, s],
                            column: [u, l - 1]
                        }];
                        g = g.concat(y)
                    } else if (a < d) {
                        let y = [{
                            row: [o, s],
                            column: [a + 1, d]
                        }];
                        g = g.concat(y)
                    }
                } else if (n > o && t < s) {
                    if (l <= u && a >= d)
                        g.push({
                            row: [o, s - f],
                            column: [u, d]
                        });
                    else if (l > u && a < d) {
                        let y = [{
                            row: [o, s],
                            column: [u, l - 1]
                        }, {
                            row: [o, s],
                            column: [a + 1, d]
                        }, {
                            row: [o, s - f],
                            column: [l, a]
                        }];
                        g = g.concat(y)
                    } else if (l > u) {
                        let y = [{
                            row: [o, s],
                            column: [u, l - 1]
                        }, {
                            row: [o, s - f],
                            column: [l, d]
                        }];
                        g = g.concat(y)
                    } else if (a < d) {
                        let y = [{
                            row: [o, s - f],
                            column: [u, a]
                        }, {
                            row: [o, s],
                            column: [a + 1, d]
                        }];
                        g = g.concat(y)
                    }
                } else if (n > o) {
                    if (l <= u && a >= d)
                        g.push({
                            row: [o, n - 1],
                            column: [u, d]
                        });
                    else if (l > u && a < d) {
                        let y = [{
                            row: [o, s],
                            column: [u, l - 1]
                        }, {
                            row: [o, s],
                            column: [a + 1, d]
                        }, {
                            row: [o, n - 1],
                            column: [l, a]
                        }];
                        g = g.concat(y)
                    } else if (l > u) {
                        let y = [{
                            row: [o, s],
                            column: [u, l - 1]
                        }, {
                            row: [o, n - 1],
                            column: [l, d]
                        }];
                        g = g.concat(y)
                    } else if (a < d) {
                        let y = [{
                            row: [o, n - 1],
                            column: [u, a]
                        }, {
                            row: [o, s],
                            column: [a + 1, d]
                        }];
                        g = g.concat(y)
                    }
                } else if (t < s) {
                    if (l <= u && a >= d)
                        g.push({
                            row: [o - f, s - f],
                            column: [u, d]
                        });
                    else if (l > u && a < d) {
                        let y = [{
                            row: [o, s],
                            column: [u, l - 1]
                        }, {
                            row: [o, s],
                            column: [a + 1, d]
                        }, {
                            row: [o - f, s - f],
                            column: [l, a]
                        }];
                        g = g.concat(y)
                    } else if (l > u) {
                        let y = [{
                            row: [o, s],
                            column: [u, l - 1]
                        }, {
                            row: [o - f, s - f],
                            column: [l, d]
                        }];
                        g = g.concat(y)
                    } else if (a < d) {
                        let y = [{
                            row: [o - f, s - f],
                            column: [u, a]
                        }, {
                            row: [o, s],
                            column: [a + 1, d]
                        }];
                        g = g.concat(y)
                    }
                }
            }
        }
        return g
    }
    var sa = lazyInit(() => {
        Kt();
        Ht();
        Gt();
        Yt();
        fr();
        mr();
        Hl();
        Xt();
        Pr();
        _l();
        Et();
        Ze()
    }
    );

export { On, Sr, oa, sa, wo };
