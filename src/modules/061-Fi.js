import { Ie } from "./000-runtime-header.js";
import { Ze, h } from "./002-Ze.store.js";
import { B, Mt, fe } from "./003-Mt.js";
import { Q, vt } from "./010-vt.locale-index.js";
import { Gn, jt, pl, ya } from "./012-jt.js";
import { Et, K } from "./013-Et.store-getters.js";
import { ur, va } from "./015-va.browser.js";
import { mo, xi } from "./027-mo.js";
import { pn, xl } from "./029-pn.js";
import { Yt, qs } from "./030-Yt.js";
import { Pr, ot } from "./031-Pr.js";
import { Lr, Tr, dr } from "./033-dr.js";
import { Na, Zt } from "./042-Na.alternate-format.js";
import { Xe, pr } from "./046-pr.data-verification.js";
import { Je, Pl } from "./049-Pl.js";
import { Ks, za } from "./051-za.js";
import { Be, on } from "./059-on.pivot-table.js";
import { Kl, fc } from "./060-fc.sparkline.js";
import { $e, mr } from "./067-mr.condition-format.js";
import { gl, ve } from "./077-gl.sheet-manage.js";
import { be, nl } from "./098-nl.menu-button.js";
import { L, ht, lt, ra } from "./099-ht.js";

    function ua(e, n, t) {
        e == null && (e = $("#luckysheet-cell-main").scrollTop()),
            n == null && (n = h.luckysheetTableContentHW[1]),
            t == null && (t = h.columnHeaderHeight);
        let l = $("#luckysheetTableContent").get(0).getContext("2d");
        l.save(),
            l.scale(h.devicePixelRatio, h.devicePixelRatio),
            l.clearRect(0, t, h.rowHeaderWidth - 1, n),
            l.font = Gn(),
            l.textBaseline = pl.textBaseline,
            l.fillStyle = pl.fillStyle;
        let a, o;
        a = ot(h.visibledatarow, e),
            o = ot(h.visibledatarow, e + n),
            a == -1 && (a = 0),
            o == -1 && (o = h.visibledatarow.length - 1),
            l.save(),
            l.beginPath(),
            l.rect(0, t - 1, h.rowHeaderWidth - 1, n - 2),
            l.clip();
        let s, u, d = .5, f;
        for (let m = a; m <= o; m++) {
            m == 0 ? u = -e - 1 : u = h.visibledatarow[m - 1] - e - 1,
                s = h.visibledatarow[m] - e;
            let g = a == m ? -2 : 0
                , y = o == m ? -2 : 0;
            if (!!Je.createHookFunction("rowTitleCellRenderBefore", m + 1, {
                r: m,
                top: u + t + g,
                width: h.rowHeaderWidth - 1,
                height: s - u + 1 + y - g
            }, l)) {
                if (!(h.config.rowhidden != null && h.config.rowhidden[m] != null)) {
                    l.fillStyle = "#ffffff",
                        l.fillRect(0, u + t + g, h.rowHeaderWidth - 1, s - u + 1 + y - g),
                        l.fillStyle = "#000000",
                        l.save(),
                        l.scale(h.zoomRatio, h.zoomRatio);
                    let v = Lr(m + 1, l)
                        , k = (h.rowHeaderWidth - v.width) / 2
                        , b = u + (s - u) / 2 + t;
                    l.fillText(m + 1, k / h.zoomRatio, b / h.zoomRatio),
                        l.restore()
                }
                l.beginPath(),
                    l.moveTo(h.rowHeaderWidth - 2 + d, u + t - 2),
                    l.lineTo(h.rowHeaderWidth - 2 + d, s + t - 2),
                    l.lineWidth = 1,
                    l.strokeStyle = pl.strokeStyle,
                    l.stroke(),
                    l.closePath(),
                    h.config.rowhidden != null && h.config.rowhidden[m] == null && h.config.rowhidden[m + 1] != null ? (l.beginPath(),
                        l.moveTo(-1, s + t - 4 + d),
                        l.lineTo(h.rowHeaderWidth - 1, s + t - 4 + d),
                        l.closePath(),
                        l.stroke()) : (h.config.rowhidden == null || h.config.rowhidden[m] == null) && (l.beginPath(),
                            l.moveTo(-1, s + t - 2 + d),
                            l.lineTo(h.rowHeaderWidth - 1, s + t - 2 + d),
                            l.closePath(),
                            l.stroke()),
                    h.config.rowhidden != null && h.config.rowhidden[m - 1] != null && f != null && (l.beginPath(),
                        l.moveTo(-1, f + t + d),
                        l.lineTo(h.rowHeaderWidth - 1, f + t + d),
                        l.closePath(),
                        l.stroke()),
                    f = s,
                    Je.createHookFunction("rowTitleCellRenderAfter", m + 1, {
                        r: m,
                        top: u + t + g,
                        width: h.rowHeaderWidth - 1,
                        height: s - u + 1 + y - g
                    }, l)
            }
        }
        l.restore(),
            l.restore()
    }
    function ha(e, n, t) {
        e == null && (e = $("#luckysheet-cell-main").scrollLeft()),
            n == null && (n = h.luckysheetTableContentHW[0]),
            t == null && (t = h.rowHeaderWidth);
        let l = $("#luckysheetTableContent").get(0).getContext("2d");
        l.save(),
            l.scale(h.devicePixelRatio, h.devicePixelRatio),
            l.clearRect(t, 0, n, h.columnHeaderHeight - 1),
            l.font = Gn(),
            l.textBaseline = pl.textBaseline,
            l.fillStyle = pl.fillStyle;
        let a, o;
        a = ot(h.visibledatacolumn, e),
            o = ot(h.visibledatacolumn, e + n),
            a == -1 && (a = 0),
            o == -1 && (o = h.visibledatacolumn.length - 1),
            l.save(),
            l.beginPath(),
            l.rect(t - 1, 0, n, h.columnHeaderHeight - 1),
            l.clip();
        let s, u, d = .5, f;
        for (let m = a; m <= o; m++) {
            m == 0 ? u = -e : u = h.visibledatacolumn[m - 1] - e,
                s = h.visibledatacolumn[m] - e;
            let g = lt(m);
            if (!!Je.createHookFunction("columnTitleCellRenderBefore", g, {
                c: m,
                left: u + t - 1,
                width: s - u,
                height: h.columnHeaderHeight - 1
            }, l)) {
                if (!(h.config.colhidden != null && h.config.colhidden[m] != null)) {
                    l.fillStyle = "#ffffff",
                        l.fillRect(u + t - 1, 0, s - u, h.columnHeaderHeight - 1),
                        l.fillStyle = "#000000",
                        l.save(),
                        l.scale(h.zoomRatio, h.zoomRatio);
                    let y = Lr(g, l)
                        , v = Math.round(u + (s - u) / 2 + t - y.width / 2)
                        , k = Math.round(h.columnHeaderHeight / 2);
                    l.fillText(g, v / h.zoomRatio, k / h.zoomRatio),
                        l.restore()
                }
                h.config.colhidden != null && h.config.colhidden[m] == null && h.config.colhidden[m + 1] != null ? (l.beginPath(),
                    l.moveTo(s + t - 4 + d, 0),
                    l.lineTo(s + t - 4 + d, h.columnHeaderHeight - 2),
                    l.lineWidth = 1,
                    l.strokeStyle = pl.strokeStyle,
                    l.closePath(),
                    l.stroke()) : (h.config.colhidden == null || h.config.colhidden[m] == null) && (l.beginPath(),
                        l.moveTo(s + t - 2 + d, 0),
                        l.lineTo(s + t - 2 + d, h.columnHeaderHeight - 2),
                        l.lineWidth = 1,
                        l.strokeStyle = pl.strokeStyle,
                        l.closePath(),
                        l.stroke()),
                    h.config.colhidden != null && h.config.colhidden[m - 1] != null && f != null && (l.beginPath(),
                        l.moveTo(f + t + d, 0),
                        l.lineTo(f + t + d, h.columnHeaderHeight - 2),
                        l.closePath(),
                        l.stroke()),
                    l.beginPath(),
                    l.moveTo(u + t - 1, h.columnHeaderHeight - 2 + d),
                    l.lineTo(s + t - 1, h.columnHeaderHeight - 2 + d),
                    l.stroke(),
                    l.closePath(),
                    f = s,
                    Je.createHookFunction("columnTitleCellRenderAfter", g, {
                        c: m,
                        left: u + t - 1,
                        width: s - u,
                        height: h.columnHeaderHeight - 1
                    }, l)
            }
        }
        l.restore(),
            l.restore()
    }
    function Vl(e, n, t, l, a, o, s, u, d) {
        if (h.flowdata == null)
            return;
        let f = ve.getSheetByIndex();
        clearTimeout(h.measureTextCacheTimeOut),
            e == null && (e = $("#luckysheet-cell-main").scrollLeft()),
            n == null && (n = $("#luckysheet-cell-main").scrollTop()),
            t == null && (t = h.luckysheetTableContentHW[0]),
            l == null && (l = h.luckysheetTableContentHW[1]),
            a == null && (a = h.rowHeaderWidth),
            o == null && (o = h.columnHeaderHeight),
            s == null && (s = 0),
            u == null && (u = 0);
        let m = null;
        if (d == null)
            m = $("#luckysheetTableContent").get(0).getContext("2d");
        else if (L(d) == "object")
            try {
                m = d.get(0).getContext("2d")
            } catch (E) {
                m = d
            }
        else
            m = $("#" + d).get(0).getContext("2d");
        m.save(),
            m.scale(h.devicePixelRatio, h.devicePixelRatio),
            m.clearRect(0, 0, h.luckysheetTableContentHW[0], h.luckysheetTableContentHW[1]);
        let g, y, v, k;
        g = ot(h.visibledatarow, n),
            y = ot(h.visibledatarow, n + l),
            g == -1 && (g = 0),
            g += u,
            y == -1 && (y = h.visibledatarow.length - 1),
            y += u,
            y >= h.visibledatarow.length && (y = h.visibledatarow.length - 1),
            v = ot(h.visibledatacolumn, e),
            k = ot(h.visibledatacolumn, e + t),
            v == -1 && (v = 0),
            v += s,
            k == -1 && (k = h.visibledatacolumn.length - 1),
            k += s,
            k >= h.visibledatacolumn.length && (k = h.visibledatacolumn.length - 1);
        let b, w, x, C;
        g == 0 ? b = 0 : b = h.visibledatarow[g - 1],
            w = h.visibledatarow[y],
            v == 0 ? x = 0 : x = h.visibledatacolumn[v - 1],
            C = h.visibledatacolumn[k],
            m.fillStyle = "#ffffff",
            m.fillRect(a - 1, o - 1, C - e, w - n),
            m.font = Gn(),
            m.fillStyle = pl.fillStyle;
        let S = []
            , _ = {}
            , T = {}
            , A = .5;
        Je.createHookFunction("cellAllRenderBefore", h.flowdata, f, m);
        for (let E = g; E <= y; E++) {
            let P;
            E == 0 ? P = -n - 1 : P = h.visibledatarow[E - 1] - n - 1;
            let z = h.visibledatarow[E] - n;
            if (!(h.config.rowhidden != null && h.config.rowhidden[E] != null))
                for (let O = v; O <= k; O++) {
                    let V;
                    O == 0 ? V = -e : V = h.visibledatacolumn[O - 1] - e;
                    let q = h.visibledatacolumn[O] - e;
                    if (h.config.colhidden != null && h.config.colhidden[O] != null)
                        continue;
                    let Y = h.defaultcollen;
                    if (h.config.columnlen != null && h.config.columnlen[O] != null && (Y = h.config.columnlen[O]),
                        h.flowdata[E] != null && h.flowdata[E][O] != null) {
                        let X = h.flowdata[E][O];
                        if (L(X) == "object" && "mc" in X)
                            if (T[E + "_" + O] = {
                                start_r: P,
                                start_c: V,
                                end_r: z,
                                end_c: q
                            },
                                "rs" in X.mc) {
                                let ee = "r" + E + "c" + O;
                                _[ee] = S.length
                            } else {
                                let ee = "r" + X.mc.r + "c" + X.mc.c
                                    , te = S[_[ee]];
                                te == null ? (_[ee] = S.length,
                                    S.push({
                                        r: E,
                                        c: O,
                                        start_c: V,
                                        start_r: P,
                                        end_r: z,
                                        end_c: q,
                                        firstcolumnlen: Y
                                    })) : (te.c == O && (te.end_r += z - P - 1),
                                        te.r == E && (te.end_c += q - V,
                                            te.firstcolumnlen += Y));
                                continue
                            }
                    }
                    S.push({
                        r: E,
                        c: O,
                        start_r: P,
                        start_c: V,
                        end_r: z,
                        end_c: q,
                        firstcolumnlen: Y
                    }),
                        T[E + "_" + O] = {
                            start_r: P,
                            start_c: V,
                            end_r: z,
                            end_c: q
                        }
                }
        }
        let R = xi(h.luckysheetfile[K(h.currentSheetIndex)].dynamicArray)
            , I = Zt.getComputeMap()
            , F = $e.getComputeMap()
            , N = yp(m, v, k, g, y)
            , D = [];
        for (let E = 0; E < S.length; E++) {
            let P = S[E]
                , z = P.r
                , O = P.c
                , V = P.start_r
                , q = P.start_c
                , Y = P.end_r
                , X = P.end_c
                , ee = P.firstcolumnlen;
            if (h.flowdata[z] != null)
                if (h.flowdata[z][O] == null)
                    mc(z, O, V, q, Y, X, m, I, F, a, o, R, N, v, k, n, e, A);
                else {
                    let te = h.flowdata[z][O]
                        , ce = null;
                    if (typeof te == "object" && "mc" in te ? D.push(S[E]) : ce = qs(z, O),
                        ce == null || ce.toString().length == 0) {
                        mc(z, O, V, q, Y, X, m, I, F, a, o, R, N, v, k, n, e, A);
                        let se = be.borderfix(h.flowdata, z, O)
                            , ie = [q + a + se[0], V + o + se[1], X - q - 3 + se[2], Y - V - 3 - 1 + se[3]];
                        bf(z, O, ie[0], ie[1], "luckysheetTableContent", m)
                    } else
                        z + "_" + O in R && (ce = R[z + "_" + O].v),
                            wf(z, O, V, q, Y, X, ce, m, I, F, a, o, R, N, v, k, n, e, A)
                }
        }
        for (let E = 0; E < D.length; E++) {
            let P = D[E]
                , z = P.r
                , O = P.c
                , V = P.start_r
                , q = P.start_c
                , Y = P.end_r - 1
                , X = P.end_c - 1
                , ee = P.firstcolumnlen
                , te = h.flowdata[z][O]
                , ce = null
                , se = te.mc;
            ce = qs(se.r, se.c),
                z = se.r,
                O = se.c;
            let ie = h.flowdata[z][O];
            if (O == 0 ? q = -e : q = h.visibledatacolumn[O - 1] - e,
                z == 0 ? V = -n - 1 : V = h.visibledatarow[z - 1] - n - 1,
                Y = h.visibledatarow[z + ie.mc.rs - 1] - n,
                X = h.visibledatacolumn[O + ie.mc.cs - 1] - e,
                ce == null || ce.toString().length == 0) {
                mc(z, O, V, q, Y, X, m, I, F, a, o, R, N, v, k, n, e, A, !0);
                let ue = be.borderfix(h.flowdata, z, O)
                    , he = [q + a + ue[0], V + o + ue[1], X - q - 3 + ue[2], Y - V - 3 - 1 + ue[3]];
                bf(z, O, he[0], he[1], "luckysheetTableContent", m)
            } else
                z + "_" + O in R && (ce = R[z + "_" + O].v),
                    wf(z, O, V, q, Y, X, ce, m, I, F, a, o, R, N, v, k, n, e, A, !0)
        }
        for (let E = g; E <= y; E++) {
            let P;
            E == 0 ? P = -n - 1 : P = h.visibledatarow[E - 1] - n - 1;
            let z = h.visibledatarow[E] - n;
            for (let O = v; O <= k; O++) {
                let V;
                O == 0 ? V = -e : V = h.visibledatacolumn[O - 1] - e;
                let q = h.visibledatacolumn[O] - e;
                !!h.luckysheetcurrentisPivotTable && Be.drawPivotTable ? ((O == 0 || O == 5) && E <= 11 && (m.beginPath(),
                    m.moveTo(q - 2 + A + a, P + o),
                    m.lineTo(q - 2 + A + a, z - 2 + A + o),
                    m.lineWidth = 1,
                    m.strokeStyle = "#000000",
                    m.closePath(),
                    m.stroke()),
                    (E == 2 || E == 11) && O <= 5 && (m.beginPath(),
                        m.moveTo(V - 1 + a, z - 2 + A + o),
                        m.lineTo(q - 2 + A + a, z - 2 + A + o),
                        m.lineWidth = 1,
                        m.strokeStyle = "#000000",
                        m.closePath(),
                        m.stroke()),
                    E == 6 && O == 3 && (m.save(),
                        m.font = "bold 30px Arial",
                        m.fillStyle = "#626675",
                        m.textAlign = "center",
                        m.fillText(Q().pivotTable.title, V + (q - V) / 2 + 4 + a, P + (z - P) / 2 - 1 + o),
                        m.restore())) : h.luckysheetcurrentisPivotTable && O < Be.pivotTableBoundary[1] && E < Be.pivotTableBoundary[0] && (m.beginPath(),
                            m.moveTo(q - 2 + A + a, P + o),
                            m.lineTo(q - 2 + A + a, z - 2 + A + o),
                            m.lineWidth = 1,
                            m.strokeStyle = "#000000",
                            m.closePath(),
                            m.stroke(),
                            m.beginPath(),
                            m.moveTo(V - 1 + a, z - 2 + A + o),
                            m.lineTo(q - 2 + a, z - 2 + A + o),
                            m.lineWidth = 1,
                            m.strokeStyle = "#000000",
                            m.closePath(),
                            m.stroke())
            }
        }
        if (h.config.borderInfo != null && h.config.borderInfo.length > 0) {
            let E = function (q, Y, X, ee, te, ce, se, ie, ue) {
                let he = q
                    , J = ee - 2 + A + se
                    , G = X + ie - 1
                    , le = ee - 2 + A + se
                    , pe = te - 2 + A + ie;
                ue.save(),
                    be.setLineDash(ue, he, "v", J, G, le, pe),
                    ue.strokeStyle = Y,
                    ue.stroke(),
                    ue.closePath(),
                    ue.restore()
            }
                , P = function (q, Y, X, ee, te, ce, se, ie, ue) {
                    let he = q
                        , J = ce - 2 + A + se
                        , G = X + ie - 1
                        , le = ce - 2 + A + se
                        , pe = te - 2 + A + ie;
                    ue.save(),
                        be.setLineDash(ue, he, "v", J, G, le, pe),
                        ue.strokeStyle = Y,
                        ue.stroke(),
                        ue.closePath(),
                        ue.restore()
                }
                , z = function (q, Y, X, ee, te, ce, se, ie, ue) {
                    let he = q
                        , J = ee - 2 + A + se
                        , G = te - 2 + A + ie
                        , le = ce - 2 + A + se
                        , pe = te - 2 + A + ie;
                    ue.save(),
                        be.setLineDash(ue, he, "h", J, G, le, pe),
                        ue.strokeStyle = Y,
                        ue.stroke(),
                        ue.closePath(),
                        ue.restore()
                }
                , O = function (q, Y, X, ee, te, ce, se, ie, ue) {
                    let he = q
                        , J = ee - 2 + A + se
                        , G = X - 1 + A + ie
                        , le = ce - 2 + A + se
                        , pe = X - 1 + A + ie;
                    ue.save(),
                        be.setLineDash(ue, he, "h", J, G, le, pe),
                        ue.strokeStyle = Y,
                        ue.stroke(),
                        ue.closePath(),
                        ue.restore()
                }
                , V = Ks(g, y, v, k);
            for (let q in V) {
                let Y = q.substr(0, q.indexOf("_"))
                    , X = q.substr(q.indexOf("_") + 1);
                if (T[Y + "_" + X]) {
                    let ee = T[Y + "_" + X].start_r
                        , te = T[Y + "_" + X].start_c
                        , ce = T[Y + "_" + X].end_r
                        , se = T[Y + "_" + X].end_c
                        , ie = pc(N, Y, X, v, k)
                        , ue = V[q].l;
                    ue != null && (!ie.colIn || ie.stc == X) && E(ue.style, ue.color, ee, te, ce, se, a, o, m);
                    let he = V[q].r;
                    he != null && (!ie.colIn || ie.colLast) && P(he.style, he.color, ee, te, ce, se, a, o, m);
                    let J = V[q].t;
                    J != null && O(J.style, J.color, ee, te, ce, se, a, o, m);
                    let G = V[q].b;
                    G != null && z(G.style, G.color, ee, te, ce, se, a, o, m)
                }
            }
        }
        k == h.visibledatacolumn.length - 1 && m.clearRect(C - e + a - 1, o - 1, h.ch_width - h.visibledatacolumn[k], w - n),
            m.restore(),
            h.measureTextCacheTimeOut = setTimeout(() => {
                h.measureTextCache = {},
                    h.measureTextCellInfoCache = {},
                    h.cellOverflowMapCache = {}
            }
                , 500)
    }
    function yp(e, n, t, l, a) {
        let o = {}
            , s = h.flowdata;
        for (let u = l; u <= a; u++) {
            if (s[u] == null)
                continue;
            if (h.cellOverflowMapCache[u] != null) {
                o[u] = h.cellOverflowMapCache[u];
                continue
            }
            let d = !1;
            for (let f = 0; f < s[u].length; f++) {
                let m = s[u][f];
                if (!(h.config.colhidden != null && h.config.colhidden[f] != null) && m != null && (!fe(m.v) || xl(m)) && m.mc == null && m.tb == "1") {
                    let g = be.checkstatus(s, u, f, "ht")
                        , y = Tr(m, e, {
                            r: u,
                            c: f
                        })
                        , v = 0;
                    y != null && (v = y.textWidthAll);
                    let k = f - 1 < 0 ? 0 : h.visibledatacolumn[f - 1], b = h.visibledatacolumn[f], w, x;
                    if (b - k < v) {
                        if (g == "0") {
                            let C = Ba(u, f, f - 1, "forward", g, v)
                                , S = Ba(u, f, f + 1, "backward", g, v);
                            C.success ? w = C.c : w = C.c + 1,
                                S.success ? x = S.c : x = S.c - 1
                        } else if (g == "1") {
                            let C = Ba(u, f, f + 1, "backward", g, v);
                            w = f,
                                C.success ? x = C.c : x = C.c - 1
                        } else if (g == "2") {
                            let C = Ba(u, f, f - 1, "forward", g, v);
                            x = f,
                                C.success ? w = C.c : w = C.c + 1
                        }
                    } else
                        w = f,
                            x = f;
                    if ((w <= t || x >= n) && w < x) {
                        let C = {
                            r: u,
                            stc: w,
                            edc: x
                        };
                        o[u] == null && (o[u] = {}),
                            o[u][f] = C,
                            d = !0
                    }
                }
            }
            d && (h.cellOverflowMapCache[u] = o[u])
        }
        return o
    }
    function Ba(e, n, t, l, a, o) {
        let s = h.flowdata;
        if (l == "forward" && t < 0)
            return {
                success: !1,
                r: e,
                c: t
            };
        if (l == "backward" && t > s[e].length - 1)
            return {
                success: !1,
                r: e,
                c: t
            };
        let u = s[e][t];
        if (u != null && (!fe(u.v) || u.mc != null))
            return {
                success: !1,
                r: e,
                c: t
            };
        let d = n - 1 < 0 ? 0 : h.visibledatacolumn[n - 1]
            , f = h.visibledatacolumn[n]
            , m = o - (f - d);
        a == "0" ? (d -= m / 2,
            f += m / 2) : a == "1" ? f += m : a == "2" && (d -= m);
        let g = t - 1 < 0 ? 0 : h.visibledatacolumn[t - 1]
            , y = h.visibledatacolumn[t];
        if (l == "forward")
            return d < g ? Ba(e, n, t - 1, l, a, o) : d < y ? {
                success: !0,
                r: e,
                c: t
            } : {
                success: !1,
                r: e,
                c: t
            };
        if (l == "backward")
            return f > y ? Ba(e, n, t + 1, l, a, o) : f > g ? {
                success: !0,
                r: e,
                c: t
            } : {
                success: !1,
                r: e,
                c: t
            }
    }
    function pc(e, n, t, l, a) {
        let o = !1, s = !1, u, d, f, m;
        for (let g in e) {
            for (let y in e[g]) {
                u = g,
                    d = y;
                let v = e[g][y];
                if (f = v.stc,
                    m = v.edc,
                    u == n && t >= f && t <= m && (o = !0,
                        t == m || t == a)) {
                    s = !0;
                    break
                }
            }
            if (s)
                break
        }
        return {
            colIn: o,
            colLast: s,
            rowIndex: u,
            colIndex: d,
            stc: f,
            edc: m
        }
    }
    function _f(e, n, t) {
        if (e == null)
            return;
        let l = e.values
            , a = t.pos_x
            , o = t.pos_y;
        if (l != null) {
            e.rotate != 0 && e.type != "verticalWrap" && (n.save(),
                n.translate((a + e.textLeftAll) / h.zoomRatio, (o + e.textTopAll) / h.zoomRatio),
                n.rotate(-e.rotate * Math.PI / 180),
                n.translate(-(e.textLeftAll + a) / h.zoomRatio, -(o + e.textTopAll) / h.zoomRatio));
            for (let s = 0; s < l.length; s++) {
                let u = l[s];
                u.inline === !0 && u.style != null ? (n.font = u.style.fontset,
                    n.fillStyle = u.style.fc) : n.font = u.style;
                let d = typeof u.content == "object" ? u.content.m : u.content;
                if (n.fillText(d, (a + u.left) / h.zoomRatio, (o + u.top) / h.zoomRatio),
                    u.cancelLine != null) {
                    let f = u.cancelLine;
                    n.beginPath(),
                        n.moveTo(Math.floor((a + f.startX) / h.zoomRatio) + .5, Math.floor((o + f.startY) / h.zoomRatio) + .5),
                        n.lineTo(Math.floor((a + f.endX) / h.zoomRatio) + .5, Math.floor((o + f.endY) / h.zoomRatio) + .5),
                        n.lineWidth = Math.floor(f.fs / 9),
                        n.strokeStyle = n.fillStyle,
                        n.stroke(),
                        n.closePath()
                }
                if (u.underLine != null) {
                    let f = u.underLine;
                    for (let m = 0; m < f.length; m++) {
                        let g = f[m];
                        n.beginPath(),
                            n.moveTo(Math.floor((a + g.startX) / h.zoomRatio) + .5, Math.floor((o + g.startY) / h.zoomRatio)),
                            n.lineTo(Math.floor((a + g.endX) / h.zoomRatio) + .5, Math.floor((o + g.endY) / h.zoomRatio) + .5),
                            n.lineWidth = Math.floor(g.fs / 9),
                            n.strokeStyle = n.fillStyle,
                            n.stroke(),
                            n.closePath()
                    }
                }
            }
            e.rotate != 0 && e.type != "verticalWrap" && n.restore()
        }
    }
    var bf, mc, wf, xf, Fi = Ie(() => {
        on();
        mr();
        Na();
        fc();
        nl();
        pr();
        jt();
        Pr();
        mo();
        va();
        Mt();
        dr();
        Yt();
        za();
        Et();
        ht();
        pn();
        Pl();
        Ze();
        vt();
        gl();
        bf = function (e, n, t, l, a, o) {
            if (h.flowdata[e] == null || h.flowdata[e][n] == null)
                return;
            let s = h.flowdata[e][n].spl;
            if (s != null) {
                if (typeof s == "string" && (s = new Function("return " + s)()),
                    L(s) == "object") {
                    let u = s
                        , d = u.offsetX
                        , f = u.offsetY;
                    d = d == null ? 0 : d,
                        f = f == null ? 0 : f,
                        Kl.render(u.shapeseq, u.shapes, t + d, l + f, u.pixelWidth, u.pixelHeight, a, o)
                } else if (L(s) == "array" && L(s[0]) == "object")
                    for (let u = 0; u < s.length; u++) {
                        let d = s[u]
                            , f = d.offsetX
                            , m = d.offsetY;
                        f = f == null ? 0 : f,
                            m = m == null ? 0 : m,
                            Kl.render(d.shapeseq, d.shapes, t + f, l + m, d.pixelWidth, d.pixelHeight, a, o)
                    }
            }
        }
            ,
            mc = function (e, n, t, l, a, o, s, u, d, f, m, g, y, v, k, b, w, x, C) {
                let S = Zt.checksAF(e, n, u)
                    , _ = $e.checksCF(e, n, d)
                    , T = be.borderfix(h.flowdata, e, n)
                    , A = be.checkstatus(h.flowdata, e, n, "bg");
                S != null && S[1] != null && (A = S[1]),
                    _ != null && _.cellColor != null && (A = _.cellColor),
                    h.flowdata[e][n] != null && h.flowdata[e][n].tc != null && (A = h.flowdata[e][n].tc),
                    A == null ? s.fillStyle = "#FFFFFF" : s.fillStyle = A;
                let R = [l + f + T[0] + 1, t + m + T[1] + 1, o - l + T[2] - (C ? 1 : 0) - 1, a - t + T[3] - 1];
                if (!Je.createHookFunction("cellRenderBefore", h.flowdata[e][n], {
                    r: e,
                    c: n,
                    start_r: R[1],
                    start_c: R[0],
                    end_r: R[3] + R[1],
                    end_c: R[2] + R[0]
                }, ve.getSheetByIndex(), s))
                    return;
                if (s.fillRect(R[0], R[1], R[2], R[3]),
                    e + "_" + n in g) {
                    let F = g[e + "_" + n].v;
                    s.fillStyle = "#000000";
                    let N = Gn();
                    s.font = N;
                    let D = l + 4 + f
                        , E = ur.luckysheetrefreshfixed()
                        , P = a + m - 2;
                    s.textBaseline = "bottom",
                        s.fillText(F == null ? "" : F, D, P)
                }
                if (h.flowdata[e][n] != null && h.flowdata[e][n].ps != null) {
                    let F = 8 * h.zoomRatio
                        , N = 8 * h.zoomRatio;
                    s.beginPath(),
                        s.moveTo(o + f - 1 - F, t + m),
                        s.lineTo(o + f - 1, t + m),
                        s.lineTo(o + f - 1, t + m + N),
                        s.fillStyle = "#FC6666",
                        s.fill(),
                        s.closePath()
                }
                let I = pc(y, e, n, v, k);
                I.colLast && xf(I.rowIndex, I.colIndex, I.stc, I.edc, s, b, w, f, m, u, d),
                    (!I.colIn || I.colLast) && !h.luckysheetcurrentisPivotTable && h.showGridLines && (s.beginPath(),
                        s.moveTo(o + f - 2 + x, t + m),
                        s.lineTo(o + f - 2 + x, a + m),
                        s.lineWidth = 1,
                        s.strokeStyle = pl.strokeStyle,
                        s.stroke(),
                        s.closePath()),
                    !h.luckysheetcurrentisPivotTable && h.showGridLines && (s.beginPath(),
                        s.moveTo(l + f - 1, a + m - 2 + x),
                        s.lineTo(o + f - 1, a + m - 2 + x),
                        s.lineWidth = 1,
                        s.strokeStyle = pl.strokeStyle,
                        s.stroke(),
                        s.closePath()),
                    Je.createHookFunction("cellRenderAfter", h.flowdata[e][n], {
                        r: e,
                        c: n,
                        start_r: R[1],
                        start_c: R[0],
                        end_r: R[3] + R[1],
                        end_c: R[2] + R[0]
                    }, ve.getSheetByIndex(), s)
            }
            ,
            wf = function (e, n, t, l, a, o, s, u, d, f, m, g, y, v, k, b, w, x, C, S) {
                let _ = h.flowdata[e][n]
                    , T = o - l - 2
                    , A = a - t - 2
                    , R = 2
                    , I = 2
                    , F = be.checkstatus(h.flowdata, e, n, "ht")
                    , N = be.checkstatus(h.flowdata, e, n, "vt")
                    , D = Zt.checksAF(e, n, d)
                    , E = $e.checksCF(e, n, f)
                    , P = be.checkstatus(h.flowdata, e, n, "bg");
                D != null && D[1] != null && (P = D[1]),
                    E != null && E.cellColor != null && (P = E.cellColor),
                    P == null ? u.fillStyle = "#FFFFFF" : u.fillStyle = P;
                let z = be.borderfix(h.flowdata, e, n)
                    , O = [l + m + z[0] + 1, t + g + z[1] + 1, o - l + z[2] - (S ? 1 : 0) - 1, a - t + z[3] + 1];
                if (!Je.createHookFunction("cellRenderBefore", h.flowdata[e][n], {
                    r: e,
                    c: n,
                    start_r: O[1],
                    start_c: O[0],
                    end_r: O[3] + O[1],
                    end_c: O[2] + O[0]
                }, ve.getSheetByIndex(), u))
                    return;
                u.fillRect(O[0], O[1], O[2], O[3]);
                let V = Xe.dataVerification;
                if (V != null && V[e + "_" + n] != null && !Xe.validateCellData(s, V[e + "_" + n])) {
                    let X = 5 * h.zoomRatio
                        , ee = 5 * h.zoomRatio;
                    u.beginPath(),
                        u.moveTo(l + m, t + g),
                        u.lineTo(l + m + X, t + g),
                        u.lineTo(l + m, t + g + ee),
                        u.fillStyle = "#FC6666",
                        u.fill(),
                        u.closePath()
                }
                if (_.ps != null) {
                    let X = 8 * h.zoomRatio
                        , ee = 8 * h.zoomRatio;
                    u.beginPath(),
                        u.moveTo(o + m - X, t + g),
                        u.lineTo(o + m, t + g),
                        u.lineTo(o + m, t + g + ee),
                        u.fillStyle = "#FC6666",
                        u.fill(),
                        u.closePath()
                }
                if (_.qp == 1 && B(_.v)) {
                    let X = 6 * h.zoomRatio
                        , ee = 6 * h.zoomRatio;
                    u.beginPath(),
                        u.moveTo(l + m + X - 1, t + g),
                        u.lineTo(l + m - 1, t + g),
                        u.lineTo(l + m - 1, t + g + ee),
                        u.fillStyle = "#487f1e",
                        u.fill(),
                        u.closePath()
                }
                let q = !0
                    , Y = pc(v, e, n, k, b);
                if (_.tb == "1" && Y.colIn)
                    Y.colLast ? xf(Y.rowIndex, Y.colIndex, Y.stc, Y.edc, u, w, x, m, g, d, f) : q = !1;
                else if (V != null && V[e + "_" + n] != null && V[e + "_" + n].type == "checkbox") {
                    let X = l + m
                        , ee = t + g + 1;
                    u.save(),
                        u.beginPath(),
                        u.rect(X, ee, T, A),
                        u.clip(),
                        u.scale(h.zoomRatio, h.zoomRatio);
                    let te = Lr(s, u)
                        , ce = te.width + 14
                        , se = te.actualBoundingBoxDescent + te.actualBoundingBoxAscent
                        , ie = X + R;
                    F == "0" ? ie = X + T / 2 - ce / 2 : F == "2" && (ie = X + T - R - ce);
                    let ue = A > se ? A : se
                        , he = ee + ue - I;
                    u.textBaseline = "bottom";
                    let J = he - 13 * h.zoomRatio;
                    N == "0" ? (he = ee + ue / 2,
                        u.textBaseline = "middle",
                        J = he - 6 * h.zoomRatio) : N == "1" && (he = ee + I,
                            u.textBaseline = "top",
                            J = he + 1 * h.zoomRatio),
                        ie = ie / h.zoomRatio,
                        he = he / h.zoomRatio,
                        J = J / h.zoomRatio,
                        u.lineWidth = 1,
                        u.strokeStyle = "#000",
                        u.strokeRect(ie, J, 10, 10),
                        V[e + "_" + n].checked && (u.beginPath(),
                            u.lineTo(ie + 1, J + 6),
                            u.lineTo(ie + 4, J + 9),
                            u.lineTo(ie + 9, J + 2),
                            u.stroke(),
                            u.closePath()),
                        u.fillStyle = be.checkstatus(h.flowdata, e, n, "fc"),
                        u.fillText(s == null ? "" : s, ie + 14, he),
                        u.restore()
                } else {
                    if (E != null && E.dataBar != null && E.dataBar.valueLen && E.dataBar.valueLen.toString() !== "NaN") {
                        let ce = l + m + R
                            , se = t + g + I
                            , ie = T - R * 2
                            , ue = A - I * 2
                            , he = E.dataBar.valueType
                            , J = E.dataBar.valueLen
                            , G = E.dataBar.format;
                        if (he == "minus") {
                            let le = E.dataBar.minusLen;
                            if (G.length > 1) {
                                let pe = u.createLinearGradient(ce + ie * le * (1 - J), se, ce + ie * le, se);
                                pe.addColorStop(0, "#ffffff"),
                                    pe.addColorStop(1, "#ff0000"),
                                    u.fillStyle = pe
                            } else
                                u.fillStyle = "#ff0000";
                            u.fillRect(ce + ie * le * (1 - J), se, ie * le * J, ue),
                                u.beginPath(),
                                u.moveTo(ce + ie * le * (1 - J), se),
                                u.lineTo(ce + ie * le * (1 - J), se + ue),
                                u.lineTo(ce + ie * le, se + ue),
                                u.lineTo(ce + ie * le, se),
                                u.lineTo(ce + ie * le * (1 - J), se),
                                u.lineWidth = 1,
                                u.strokeStyle = "#ff0000",
                                u.stroke(),
                                u.closePath()
                        } else if (he == "plus") {
                            let le = E.dataBar.plusLen;
                            if (le == 1) {
                                if (G.length > 1) {
                                    let pe = u.createLinearGradient(ce, se, ce + ie * J, se);
                                    pe.addColorStop(0, G[0]),
                                        pe.addColorStop(1, G[1]),
                                        u.fillStyle = pe
                                } else
                                    u.fillStyle = G[0];
                                u.fillRect(ce, se, ie * J, ue),
                                    u.beginPath(),
                                    u.moveTo(ce, se),
                                    u.lineTo(ce, se + ue),
                                    u.lineTo(ce + ie * J, se + ue),
                                    u.lineTo(ce + ie * J, se),
                                    u.lineTo(ce, se),
                                    u.lineWidth = 1,
                                    u.strokeStyle = G[0],
                                    u.stroke(),
                                    u.closePath()
                            } else {
                                let pe = E.dataBar.minusLen;
                                if (G.length > 1) {
                                    let oe = u.createLinearGradient(ce + ie * pe, se, ce + ie * pe + ie * le * J, se);
                                    oe.addColorStop(0, G[0]),
                                        oe.addColorStop(1, G[1]),
                                        u.fillStyle = oe
                                } else
                                    u.fillStyle = G[0];
                                u.fillRect(ce + ie * pe, se, ie * le * J, ue),
                                    u.beginPath(),
                                    u.moveTo(ce + ie * pe, se),
                                    u.lineTo(ce + ie * pe, se + ue),
                                    u.lineTo(ce + ie * pe + ie * le * J, se + ue),
                                    u.lineTo(ce + ie * pe + ie * le * J, se),
                                    u.lineTo(ce + ie * pe, se),
                                    u.lineWidth = 1,
                                    u.strokeStyle = G[0],
                                    u.stroke(),
                                    u.closePath()
                            }
                        }
                    }
                    let X = l + m
                        , ee = t + g + 1;
                    u.save(),
                        u.beginPath(),
                        u.rect(X, ee, T, A),
                        u.clip(),
                        u.scale(h.zoomRatio, h.zoomRatio);
                    let te = Tr(_, u, {
                        cellWidth: T,
                        cellHeight: A,
                        space_width: R,
                        space_height: I,
                        r: e,
                        c: n
                    });
                    if (E != null && E.icons != null && te.type == "plain") {
                        let ce = E.icons.left
                            , se = E.icons.top
                            , ie = te.values[0]
                            , ue = X + ie.left
                            , he = ee + ie.top - te.textHeightAll;
                        N == "0" ? he = ee + A / 2 - te.textHeightAll / 2 : N == "1" ? he = ee : N == "2" && (he = he - te.desc),
                            he = he / h.zoomRatio,
                            ue = ue / h.zoomRatio,
                            u.drawImage(ya, ce * 42, se * 32, 32, 32, X / h.zoomRatio, he, te.textHeightAll / h.zoomRatio, te.textHeightAll / h.zoomRatio),
                            F != "0" && F != "2" && (ue = ue + te.textHeightAll / h.zoomRatio)
                    }
                    u.fillStyle = be.checkstatus(h.flowdata, e, n, "fc"),
                        D != null && D[0] != null && (u.fillStyle = D[0]),
                        E != null && E.textColor != null && (u.fillStyle = E.textColor),
                        _.ct && _.ct.fa && _.ct.fa.indexOf("[Red]") > -1 && _.ct.t == "n" && _.v < 0 && (u.fillStyle = "#ff0000"),
                        _f(te, u, {
                            pos_x: X,
                            pos_y: ee
                        }),
                        u.restore()
                }
                q && !h.luckysheetcurrentisPivotTable && h.showGridLines && (u.beginPath(),
                    u.moveTo(o + m - 2 + C, t + g),
                    u.lineTo(o + m - 2 + C, a + g),
                    u.lineWidth = 1,
                    u.strokeStyle = pl.strokeStyle,
                    u.stroke(),
                    u.closePath()),
                    !h.luckysheetcurrentisPivotTable && h.showGridLines && (u.beginPath(),
                        u.moveTo(l + m - 1, a + g - 2 + C),
                        u.lineTo(o + m - 1, a + g - 2 + C),
                        u.lineWidth = 1,
                        u.strokeStyle = pl.strokeStyle,
                        u.stroke(),
                        u.closePath()),
                    Je.createHookFunction("cellRenderAfter", h.flowdata[e][n], {
                        r: e,
                        c: n,
                        start_r: O[1],
                        start_c: O[0],
                        end_r: O[3] + O[1],
                        end_c: O[2] + O[0]
                    }, ve.getSheetByIndex(), u)
            }
            ,
            xf = function (e, n, t, l, a, o, s, u, d, f, m) {
                let g;
                e == 0 ? g = -o - 1 : g = h.visibledatarow[e - 1] - o - 1;
                let y = h.visibledatarow[e] - o, v;
                t == 0 ? v = -s : v = h.visibledatacolumn[t - 1] - s;
                let k = h.visibledatacolumn[l] - s
                    , b = h.flowdata[e][n]
                    , w = k - v - 2
                    , x = y - g - 2
                    , C = 2
                    , S = 2
                    , _ = v + u
                    , T = g + d + 1
                    , A = ra(b);
                a.font = A,
                    a.save(),
                    a.beginPath(),
                    a.rect(_, T, w, x),
                    a.clip(),
                    a.scale(h.zoomRatio, h.zoomRatio);
                let R = Tr(b, a, {
                    cellWidth: w,
                    cellHeight: x,
                    space_width: C,
                    space_height: S,
                    r: e,
                    c: n
                })
                    , I = Zt.checksAF(e, n, f)
                    , F = $e.checksCF(e, n, m);
                a.fillStyle = be.checkstatus(h.flowdata, e, n, "fc"),
                    I != null && I[0] != null && (a.fillStyle = I[0]),
                    F != null && F.textColor != null && (a.fillStyle = F.textColor),
                    _f(R, a, {
                        pos_x: _,
                        pos_y: T
                    }),
                    a.restore()
            }
    }
    );

export { Fi, Vl, ha, ua };
