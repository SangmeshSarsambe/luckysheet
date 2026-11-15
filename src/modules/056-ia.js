import { Ie, Ml } from "./000-runtime-header.js";
import { Ze, h } from "./002-Ze.store.js";
import { B, Mt, de, fe } from "./003-Mt.js";
import { Q, vt } from "./010-vt.locale-index.js";
import { Kt, lsDeepCopyObject, we } from "./026-Kt.flowdata-control.js";
import { dr, yl } from "./033-dr.js";
import { Pt, sl, zr } from "./036-zr.js";
import { na } from "./037-na.js";
import { It, _l } from "./055-_l.js";
import { Gt, Ye } from "./063-Gt.refresh-undo.js";
import { U, el } from "./066-el.dialogs.js";
import { L, ht } from "./099-ht.js";

    function Br(e, n, t) {
        t == null && (t = !0);
        let l = function (o, s) {
            let u = o[n]
                , d = s[n];
            if (L(o[n]) == "object" && (u = o[n].v),
                L(s[n]) == "object" && (d = s[n].v),
                fe(u))
                return 1;
            if (fe(d))
                return -1;
            if (Pt(u) && Pt(d))
                return sl(u, d);
            if (B(u) && B(d))
                return (0,
                    wn.default)(u).value() - (0,
                        wn.default)(d).value();
            if (!B(u) && !B(d))
                return u.localeCompare(d, "zh");
            if (B(u)) {
                if (!B(d))
                    return -1
            } else
                return 1
        }
            , a = function (o, s) {
                let u = o[n]
                    , d = s[n];
                if (L(o[n]) == "object" && (u = o[n].v),
                    L(s[n]) == "object" && (d = s[n].v),
                    fe(u))
                    return 1;
                if (fe(d))
                    return -1;
                if (Pt(u) && Pt(d))
                    return sl(d, u);
                if (B(u) && B(d))
                    return (0,
                        wn.default)(d).value() - (0,
                            wn.default)(u).value();
                if (!B(u) && !B(d))
                    return d.localeCompare(u, "zh");
                if (B(u)) {
                    if (!B(d))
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
            if (L(a) == "object" && (s = a.v),
                L(o) == "object" && (u = o.v),
                s == null && (s = ""),
                u == null && (u = ""),
                Pt(s) && Pt(u))
                return sl(s, u);
            if (B(s) && B(u))
                return (0,
                    wn.default)(s).value() - (0,
                        wn.default)(u).value();
            if (!B(s) && !B(u))
                return s.localeCompare(u, "zh");
            if (B(s)) {
                if (!B(u))
                    return -1
            } else
                return 1
        }
            , l = function (a, o) {
                let s = a
                    , u = o;
                if (L(a) == "object" && (s = a.v),
                    L(o) == "object" && (u = o.v),
                    s == null && (s = ""),
                    u == null && (u = ""),
                    Pt(s) && Pt(u))
                    return sl(u, s);
                if (B(s) && B(u))
                    return (0,
                        wn.default)(u).value() - (0,
                            wn.default)(s).value();
                if (!B(s) && !B(u))
                    return u.localeCompare(s, "zh");
                if (B(s)) {
                    if (!B(u))
                        return 1
                } else
                    return -1
            };
        return n ? e.sort(t) : e.sort(l)
    }
    function oc(e) {
        if (!It(h.currentSheetIndex, "sort"))
            return;
        let t = Q().sort;
        if (h.luckysheet_select_save.length > 1) {
            de() ? alert(t.noRangeError) : U.info(t.noRangeError, "");
            return
        }
        e == null && (e = !0);
        let l = we.deepCopyFlowData(h.flowdata), a = h.luckysheet_select_save[0].row[0], o = h.luckysheet_select_save[0].row[1], s = h.luckysheet_select_save[0].column[0], u = h.luckysheet_select_save[0].column[1], d, f;
        for (let v = a; v <= o; v++)
            if (l[v] != null && l[v][s] != null) {
                let k = l[v][s];
                if (k.mc != null || fe(k.v))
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
            de() ? alert(t.mergeError) : U.info(t.mergeError, "");
            return
        }
        g = Br(g, 0, e);
        for (let v = d; v <= f; v++)
            for (let k = s; k <= u; k++)
                l[v][k] = g[v - d][k - s];
        let y = {};
        if (h.config.rowlen != null) {
            let v = lsDeepCopyObject(h.config);
            v = yl(l, d, f, v),
                y = {
                    cfg: v,
                    RowlChange: !0
                }
        }
        Ye(l, [{
            row: [d, f],
            column: [s, u]
        }], y)
    }
    function sc(e, n) {
        if (!It(h.currentSheetIndex, "sort"))
            return;
        n == null && (n = !0);
        let l = Q().sort, a = we.deepCopyFlowData(h.flowdata), o = 0, s = a.length - 1, u = 0, d = a[0].length - 1, f, m;
        for (let k = o; k <= s; k++)
            if (!(a[k][e] != null && a[k][e].mc != null)) {
                if (a[k][e] != null && !fe(a[k][e].v) && /[\u4e00-\u9fa5]+/g.test(a[k][e].v) && f == null) {
                    f = k + 1,
                        m = k + 1;
                    continue
                }
                f == null && (f = k),
                    a[k][e] != null && !fe(a[k][e].v) && (m = k)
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
            de() ? alert(l.columnSortMergeError) : U.info(l.columnSortMergeError, "");
            return
        }
        y = Br(y, e, n);
        for (let k = f; k <= m; k++)
            for (let b = u; b <= d; b++)
                a[k][b] = y[k - f][b - u];
        let v = {};
        if (h.config.rowlen != null) {
            let k = lsDeepCopyObject(h.config);
            k = yl(a, f, m, k),
                v = {
                    cfg: k,
                    RowlChange: !0
                }
        }
        Ye(a, [{
            row: [f, m],
            column: [u, d]
        }], v)
    }
    var wn, ia = Ie(() => {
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
