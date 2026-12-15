import { lazyInit, Ml } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { isRealNumber, Mt, de, isRealNull } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Kt, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { dr, yl } from "./033-dr.js";
import { Pt, sl, zr } from "./036-zr.js";
import { na } from "./037-na.js";
import { It, _l } from "./055-_l.js";
import { Gt, refreshGrid } from "./063-Gt.refresh-undo.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { typeOf, ht } from "./099-ht.js";
import { sortRows } from "../engine/sort-rows.js";

    function Br(e, n, t) {
        t == null && (t = !0);
        let l = function (o, s) {
            let u = o[n]
                , d = s[n];
            if (typeOf(o[n]) == "object" && (u = o[n].v),
                typeOf(s[n]) == "object" && (d = s[n].v),
                isRealNull(u))
                return 1;
            if (isRealNull(d))
                return -1;
            if (Pt(u) && Pt(d))
                return sl(u, d);
            if (isRealNumber(u) && isRealNumber(d))
                return (0,
                    wn.default)(u).value() - (0,
                        wn.default)(d).value();
            if (!isRealNumber(u) && !isRealNumber(d))
                return u.localeCompare(d, "zh");
            if (isRealNumber(u)) {
                if (!isRealNumber(d))
                    return -1
            } else
                return 1
        }
            , a = function (o, s) {
                let u = o[n]
                    , d = s[n];
                if (typeOf(o[n]) == "object" && (u = o[n].v),
                    typeOf(s[n]) == "object" && (d = s[n].v),
                    isRealNull(u))
                    return 1;
                if (isRealNull(d))
                    return -1;
                if (Pt(u) && Pt(d))
                    return sl(d, u);
                if (isRealNumber(u) && isRealNumber(d))
                    return (0,
                        wn.default)(d).value() - (0,
                            wn.default)(u).value();
                if (!isRealNumber(u) && !isRealNumber(d))
                    return d.localeCompare(u, "zh");
                if (isRealNumber(u)) {
                    if (!isRealNumber(d))
                        return 1
                } else
                    return -1
            };
        return t ? e.sort(l) : e.sort(a)
    }
    function bo(e, n) {
        n == null && (n = !0);
        let t = function (a, o) {
            let s = a
                , u = o;
            if (typeOf(a) == "object" && (s = a.v),
                typeOf(o) == "object" && (u = o.v),
                s == null && (s = ""),
                u == null && (u = ""),
                Pt(s) && Pt(u))
                return sl(s, u);
            if (isRealNumber(s) && isRealNumber(u))
                return (0,
                    wn.default)(s).value() - (0,
                        wn.default)(u).value();
            if (!isRealNumber(s) && !isRealNumber(u))
                return s.localeCompare(u, "zh");
            if (isRealNumber(s)) {
                if (!isRealNumber(u))
                    return -1
            } else
                return 1
        }
            , l = function (a, o) {
                let s = a
                    , u = o;
                if (typeOf(a) == "object" && (s = a.v),
                    typeOf(o) == "object" && (u = o.v),
                    s == null && (s = ""),
                    u == null && (u = ""),
                    Pt(s) && Pt(u))
                    return sl(u, s);
                if (isRealNumber(s) && isRealNumber(u))
                    return (0,
                        wn.default)(u).value() - (0,
                            wn.default)(s).value();
                if (!isRealNumber(s) && !isRealNumber(u))
                    return u.localeCompare(s, "zh");
                if (isRealNumber(s)) {
                    if (!isRealNumber(u))
                        return 1
                } else
                    return -1
            };
        return n ? e.sort(t) : e.sort(l)
    }
    function oc(e) {
        if (!It(store.currentSheetIndex, "sort"))
            return;
        let t = getLocale().sort;
        if (store.luckysheet_select_save.length > 1) {
            de() ? alert(t.noRangeError) : tooltip.info(t.noRangeError, "");
            return
        }
        e == null && (e = !0);
        let l = editor.deepCopyFlowData(store.flowdata), a = store.luckysheet_select_save[0].row[0], o = store.luckysheet_select_save[0].row[1], s = store.luckysheet_select_save[0].column[0], u = store.luckysheet_select_save[0].column[1], d, f;
        for (let v = a; v <= o; v++)
            if (l[v] != null && l[v][s] != null) {
                let k = l[v][s];
                if (k.mc != null || isRealNull(k.v))
                    continue;
                if (d == null && /[\u4e00-\u9fa5]+/g.test(k.v)) {
                    d = v + 1,
                        f = v + 1;
                    continue
                }
                d == null && (d = v),
                    f = v
            }
        if (d == null || d > o)
            return;
        let m = !1
            , g = [];
        for (let v = d; v <= f; v++) {
            let k = [];
            for (let b = s; b <= u; b++) {
                if (l[v][b] != null && l[v][b].mc != null) {
                    m = !0;
                    break
                }
                k.push(l[v][b])
            }
            g.push(k)
        }
        if (m) {
            de() ? alert(t.mergeError) : tooltip.info(t.mergeError, "");
            return
        }
        g = sortRows(g, [{ i: 0, asc: e }]);
        for (let v = d; v <= f; v++)
            for (let k = s; k <= u; k++)
                l[v][k] = g[v - d][k - s];
        let y = {};
        if (store.config.rowlen != null) {
            let v = lsDeepCopyObject(store.config);
            v = yl(l, d, f, v),
                y = {
                    cfg: v,
                    RowlChange: !0
                }
        }
        refreshGrid(l, [{
            row: [d, f],
            column: [s, u]
        }], y)
    }
    function sc(e, n) {
        if (!It(store.currentSheetIndex, "sort"))
            return;
        n == null && (n = !0);
        let l = getLocale().sort, a = editor.deepCopyFlowData(store.flowdata), o = 0, s = a.length - 1, u = 0, d = a[0].length - 1, f, m;
        for (let k = o; k <= s; k++)
            if (!(a[k][e] != null && a[k][e].mc != null)) {
                if (a[k][e] != null && !isRealNull(a[k][e].v) && /[\u4e00-\u9fa5]+/g.test(a[k][e].v) && f == null) {
                    f = k + 1,
                        m = k + 1;
                    continue
                }
                f == null && (f = k),
                    a[k][e] != null && !isRealNull(a[k][e].v) && (m = k)
            }
        if (f == null || f > s)
            return;
        let g = !1
            , y = [];
        for (let k = f; k <= m; k++) {
            let b = [];
            for (let w = u; w <= d; w++) {
                if (a[k][w] != null && a[k][w].mc != null) {
                    g = !0;
                    break
                }
                b.push(a[k][w])
            }
            y.push(b)
        }
        if (g) {
            de() ? alert(l.columnSortMergeError) : tooltip.info(l.columnSortMergeError, "");
            return
        }
        y = sortRows(y, [{ i: e, asc: n }]);
        for (let k = f; k <= m; k++)
            for (let b = u; b <= d; b++)
                a[k][b] = y[k - f][b - u];
        let v = {};
        if (store.config.rowlen != null) {
            let k = lsDeepCopyObject(store.config);
            k = yl(a, f, m, k),
                v = {
                    cfg: k,
                    RowlChange: !0
                }
        }
        refreshGrid(a, [{
            row: [f, m],
            column: [u, d]
        }], v)
    }
    var wn, ia = lazyInit(() => {
        ht();
        Mt();
        zr();
        el();
        Kt();
        dr();
        Gt();
        _l();
        Ze();
        vt();
        wn = Ml(na())
    }
    );

export { Br, bo, ia, oc, sc };
