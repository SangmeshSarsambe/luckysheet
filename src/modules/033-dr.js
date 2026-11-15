import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Cn, Mt, isRealNull, ls } from "./003-Mt.js";
import { lsDeepCopyObject } from "./026-Kt.flowdata-control.js";
import { pn, xl } from "./029-pn.js";
import { Cr, Yt } from "./030-Yt.js";
import { Rt, Wd, Xl } from "./032-Xl.js";
import { be, nl } from "./098-nl.menu-button.js";
import { ht, ra } from "./099-ht.js";

    function yl(e, n, t, l) {
        var s;
        let a = lsDeepCopyObject(l);
        a.rowlen == null && (a.rowlen = {}),
            a.customHeight == null && (a.customHeight = {});
        let o = $("#luckysheetTableContent").get(0).getContext("2d");
        o.textBaseline = "top";
        for (let u = n; u <= t; u++) {
            if (a.rowhidden != null && a.rowhidden[u] != null)
                continue;
            let d = store.defaultrowlen;
            if (a.customHeight[u] != 1) {
                delete a.rowlen[u];
                for (let f = 0; f < e[u].length; f++) {
                    let m = e[u][f];
                    if (m != null && m != null && (m.v != null || xl(m))) {
                        let g;
                        if (m.mc)
                            if (f === m.mc.c) {
                                let k = Rt(f)[0];
                                g = Rt(m.mc.c + m.mc.cs - 1)[1] - k - 2
                            } else
                                continue;
                        else
                            g = Rt(f)[1] - Rt(f)[0] - 2;
                        let y = Tr(m, o, {
                            r: u,
                            c: f,
                            cellWidth: g
                        })
                            , v = 0;
                        y != null && (v = y.textHeightAll + 2),
                            v > d && (d = v)
                    }
                }
                d = d / store.zoomRatio,
                    d != store.defaultrowlen ? a.rowlen[u] = d : ((s = l.rowlen) == null ? void 0 : s[u]) && (a.rowlen[u] = l.rowlen[u])
            }
        }
        return a
    }
    function Yd(e, n) {
        let t = 0
            , l = $("#luckysheetTableContent").get(0).getContext("2d");
        l.textBaseline = "top";
        for (let a = 0; a < e[n].length; a++) {
            let o = e[n][a];
            if (o != null && !(o.mc != null && o.mc.rs !== 1) && !(store.config.colhidden != null && store.config.colhidden[a] != null) && o != null && (o.v != null || xl(o))) {
                let s = V2(o, a)
                    , u = Tr(o, l, {
                        r: n,
                        c: a,
                        cellWidth: s
                    })
                    , d = 0;
                u != null && (d = u.textHeightAll + 2),
                    d > t && (t = d)
            }
        }
        return t
    }
    function V2(e, n) {
        let t = Rt(n);
        return e.mc && e.mc.cs !== 1 && (t = Wd(n, e.mc.cs)),
            t[1] - t[0] - 2
    }
    function Xd(e, n, t) {
        let l = 0
            , a = yo(t, n)
            , o = $("#luckysheetTableContent").get(0).getContext("2d");
        o.textBaseline = "top";
        for (var s = 0; s < e.length; s++) {
            var u = e[s][n];
            if (u != null && (u.v != null || xl(u))) {
                let d = a[n]
                    , f = Tr(u, o, {
                        r: s,
                        c: n,
                        cellHeight: d
                    })
                    , m = 0;
                f != null && (m = f.textWidthAll + 2),
                    m > l && (l = m)
            }
        }
        return l
    }
    function yo(e, n) {
        let t = []
            , l = 0;
        for (let a = 0; a < e; a++) {
            let o = store.defaultrowlen;
            if (n.rowlen != null && n.rowlen[a] != null && (o = n.rowlen[a]),
                n.rowhidden != null && n.rowhidden[a] != null) {
                o = n.rowhidden[a],
                    t.push(l);
                continue
            } else
                l += o + 1;
            t.push(l)
        }
        return t
    }
    function Lr(e, n, t) {
        let l = store.measureTextCache[e + "_" + n.font];
        if (t != null && (l = store.measureTextCache[e + "_" + t]),
            l != null)
            return l;
        {
            if (t != null) {
                let s = n.font;
                n.font = t
            }
            let a = n.measureText(e)
                , o = {};
            if (o.width = a.width,
                t != null && (n.font = t),
                o.actualBoundingBoxDescent = a.actualBoundingBoxDescent,
                o.actualBoundingBoxAscent = a.actualBoundingBoxAscent,
                o.actualBoundingBoxDescent == null || o.actualBoundingBoxAscent == null || isNaN(o.actualBoundingBoxDescent) || isNaN(o.actualBoundingBoxAscent)) {
                let s = "M";
                Cn(e) && (s = "\u7530");
                let u = be.getTextSize(s, n.font)[1] * .8;
                n.textBaseline == "top" ? (o.actualBoundingBoxDescent = u,
                    o.actualBoundingBoxAscent = 0) : n.textBaseline == "middle" ? (o.actualBoundingBoxDescent = u / 2,
                        o.actualBoundingBoxAscent = u / 2) : (o.actualBoundingBoxDescent = 0,
                            o.actualBoundingBoxAscent = u)
            }
            if (n.textBaseline == "alphabetic") {
                let s = "gjpqy"
                    , u = "abcdABCD"
                    , d = store.measureTextCache[s + "_" + n.font];
                t != null && (d = store.measureTextCache[s + "_" + t]);
                let f = store.measureTextCache[u + "_" + n.font];
                t != null && (f = store.measureTextCache[u + "_" + t]),
                    d == null && (d = n.measureText(s)),
                    f == null && (f = n.measureText(u)),
                    o.actualBoundingBoxDescent <= f.actualBoundingBoxDescent && (o.actualBoundingBoxDescent = d.actualBoundingBoxDescent,
                        o.actualBoundingBoxDescent == null && (o.actualBoundingBoxDescent = 0))
            }
            return o.width *= store.zoomRatio,
                o.actualBoundingBoxDescent *= store.zoomRatio,
                o.actualBoundingBoxAscent *= store.zoomRatio,
                store.measureTextCache[e + "_" + store.zoomRatio + "_" + n.font] = o,
                o
        }
    }
    function q2(e) {
        return e.measureText("\u7530").actualBoundingBoxAscent != null
    }
    function Tr(e, n, t) {
        let l = t.cellWidth
            , a = t.cellHeight
            , o = ""
            , s = "";
        l == null && (o = "onlyWidth",
            s = "_");
        let u = store.measureTextCellInfoCache[t.r + "_" + t.c + s + o];
        if (u != null)
            return u;
        let d = t.space_width
            , f = t.space_height;
        d == null && (d = 2),
            f == null && (f = 2);
        let m = Cr(e, "ht")
            , g = Cr(e, "vt")
            , y = Cr(e, "tb")
            , v = Cr(e, "tr")
            , k = Cr(e, "rt")
            , b = 1
            , w = 0;
        k == null && (v == "0" ? k = 0 : v == "1" ? k = 45 : v == "4" ? k = 90 : v == "2" ? k = 135 : v == "5" && (k = 180),
            k == null && (k = 0)),
            (k > 180 || k < 0) && (k = 0),
            k = parseInt(k),
            k > 90 && (k = 90 - k,
                b = 0,
                w = 1),
            n.textAlign = "start";
        let x = {};
        x.values = [];
        let C, S = "0", _ = "0", T = 11, A = !1, R, I = [];
        if (xl(e)) {
            let F = e.ct.s
                , N = 0;
            for (let D = 0; D < F.length; D++) {
                let E = F[D]
                    , P = ra(E)
                    , z = E.fc
                    , O = E.cl
                    , V = E.un
                    , q = E.v
                    , Y = E.fs;
                q = q.replace(/\r\n/g, "_x000D_").replace(/&#13;&#10;/g, "_x000D_").replace(/\r/g, "_x000D_").replace(/\n/g, "_x000D_");
                let X = q.split("_x000D_");
                for (let ee = 0; ee < X.length; ee++) {
                    let te = X[ee];
                    if (te == "" && ee != X.length - 1)
                        I.push({
                            fontset: P,
                            fc: z == null ? "#000" : z,
                            cl: O == null ? 0 : O,
                            un: V == null ? 0 : V,
                            wrap: !0,
                            fs: Y == null ? 11 : Y
                        }),
                            N++;
                    else {
                        let ce = te.split("");
                        for (let se = 0; se < ce.length; se++) {
                            let ie = ce[se];
                            I.push({
                                fontset: P,
                                fc: z == null ? "#000" : z,
                                cl: O == null ? 0 : O,
                                un: V == null ? 0 : V,
                                v: ie,
                                si: N,
                                fs: Y == null ? 11 : Y
                            })
                        }
                        ee != X.length - 1 && (I.push({
                            fontset: P,
                            fc: z == null ? "#000" : z,
                            cl: O == null ? 0 : O,
                            un: V == null ? 0 : V,
                            wrap: !0,
                            fs: Y == null ? 11 : Y
                        }),
                            N++)
                    }
                }
                N++
            }
            A = !0
        } else if (C = ra(e),
            n.font = C,
            S = Cr(e, "cl"),
            _ = Cr(e, "un"),
            T = Cr(e, "fs"),
            e instanceof Object ? (R = e.m,
                R == null && (R = e.v)) : R = e,
            isRealNull(R))
            return null;
        if (v == "3") {
            n.textBaseline = "top";
            let F = 0
                , N = 0
                , D = 0
                , E = 0
                , P = {}
                , z = [];
            if (A) {
                let q = null;
                for (let Y = 0; Y < I.length; Y++) {
                    let X = I[Y]
                        , ee = X.v
                        , te = X.v;
                    if (X.wrap === !0 && (ee = "M",
                        te = "",
                        q != null && q.wrap !== !0 && Y < I.length - 1)) {
                        z.push(E),
                            E = 0,
                            D += 1,
                            q = X;
                        continue
                    }
                    let ce = Lr(ee, n, X.fontset)
                        , se = ce.width + d
                        , ie = ce.actualBoundingBoxAscent + ce.actualBoundingBoxDescent + f;
                    E += ie,
                        y == "2" && !X.wrap && E > a && P[D] != null && (z.push(E - ie),
                            E = ie,
                            D += 1),
                        Y == I.length - 1 && z.push(E),
                        P[D] == null && (P[D] = []);
                    let ue = {
                        content: te,
                        style: X,
                        width: se,
                        height: ie,
                        left: 0,
                        top: 0,
                        colIndex: D,
                        asc: ce.actualBoundingBoxAscent,
                        desc: ce.actualBoundingBoxDescent,
                        inline: !0
                    };
                    X.wrap === !0 && (ue.wrap = !0),
                        P[D].push(ue),
                        console.log("normal", Y, D, X, q, P),
                        q = X
                }
            } else {
                let q = Lr(R, n)
                    , Y = q.actualBoundingBoxDescent + q.actualBoundingBoxAscent;
                R = R.toString();
                let X = [];
                R.length > 1 ? X = R.split("") : X.push(R);
                let ee = Lr(X[0], n).width;
                for (let te = 0; te < X.length; te++) {
                    let ce = ee + d
                        , se = Y + f;
                    E += se,
                        y == "2" && E > a && P[D] != null && (z.push(E - se),
                            E = se,
                            D += 1),
                        te == X.length - 1 && z.push(E),
                        P[D] == null && (P[D] = []),
                        P[D].push({
                            content: X[te],
                            style: C,
                            width: ce,
                            height: se,
                            left: 0,
                            top: 0,
                            colIndex: D,
                            asc: q.actualBoundingBoxAscent,
                            desc: q.actualBoundingBoxDescent
                        })
                }
            }
            let O = [];
            for (let q = 0; q < z.length; q++) {
                let Y = z[q]
                    , X = P[q]
                    , ee = 0;
                for (let te = 0; te < X.length; te++) {
                    let ce = X[te];
                    ee = Math.max(ee, ce.width)
                }
                O.push(ee),
                    F += ee,
                    N = Math.max(N, Y)
            }
            if (x.type = "verticalWrap",
                x.textWidthAll = F,
                x.textHeightAll = N,
                o == "onlyWidth")
                return x;
            let V = 0;
            for (let q = 0; q < z.length; q++) {
                let Y = z[q]
                    , X = O[q]
                    , ee = P[q]
                    , te = 0;
                for (let ce = 0; ce < ee.length; ce++) {
                    let se = ee[ce]
                        , ie = d + V;
                    m == "0" ? ie = l / 2 + V - F / 2 + d * z.length : m == "2" && (ie = l + V - F + d);
                    let ue = a - f + te - Y;
                    g == "0" ? ue = a / 2 + te - Y / 2 : g == "1" && (ue = f + te),
                        te += se.height,
                        se.left = ie,
                        se.top = ue,
                        Ci(se, S, _, {
                            width: X,
                            height: se.height,
                            left: ie,
                            top: ue + se.height - f,
                            asc: se.height,
                            desc: 0,
                            fs: T
                        }),
                        x.values.push(se)
                }
                V += X
            }
        } else {
            let F = q2(n);
            if (F ? n.textBaseline = "alphabetic" : n.textBaseline = "bottom",
                y == "2" || A) {
                let N = 0
                    , D = 0
                    , E = 0
                    , P = 0
                    , z = 0
                    , O = {}
                    , V = [];
                x.rotate = k,
                    k = Math.abs(k);
                let q = 0, Y = 0, X = 0, ee, te, ce, se, ie = 1, ue = {}, he = null, J = null;
                if (A)
                    for (; ie <= I.length;) {
                        let ze = I.slice(q, ie);
                        if (ze[ze.length - 1].wrap === !0) {
                            if (q = ie,
                                ze.length > 1)
                                for (let Ge = 0; Ge < ze.length - 1; Ge++) {
                                    let Se = ze[Ge]
                                        , Qe = {
                                            content: Se.v,
                                            style: Se,
                                            width: Se.measureText.width,
                                            height: Se.measureText.actualBoundingBoxAscent + Se.measureText.actualBoundingBoxDescent,
                                            left: 0,
                                            top: 0,
                                            splitIndex: P,
                                            asc: Se.measureText.actualBoundingBoxAscent,
                                            desc: Se.measureText.actualBoundingBoxDescent,
                                            inline: !0,
                                            fs: Se.fs
                                        };
                                    O[P].push(Qe)
                                }
                            if (ze.length == 1 || ie == I.length) {
                                let Ge = ze[0]
                                    , Se = Lr("M", n, Ge.fontset);
                                O[P] == null && (O[P] = []),
                                    O[P].push({
                                        content: "",
                                        style: Ge,
                                        width: Se.width,
                                        height: Se.actualBoundingBoxAscent + Se.actualBoundingBoxDescent,
                                        left: 0,
                                        top: 0,
                                        splitIndex: P,
                                        asc: Se.actualBoundingBoxAscent,
                                        desc: Se.actualBoundingBoxDescent,
                                        inline: !0,
                                        wrap: !0,
                                        fs: Ge.fs
                                    })
                            }
                            P += 1,
                                ie++;
                            continue
                        }
                        let et = 0
                            , gt = 0;
                        for (let Ge = 0; Ge < ze.length; Ge++) {
                            let Se = ze[Ge];
                            Se.measureText == null && (Se.measureText = Lr(Se.v, n, Se.fontset)),
                                et += Se.measureText.width,
                                gt = Math.max(Se.measureText.actualBoundingBoxAscent + Se.measureText.actualBoundingBoxDescent)
                        }
                        let Tt = et * Math.cos(k * Math.PI / 180) + gt * Math.sin(k * Math.PI / 180)
                            , st = et * Math.sin(k * Math.PI / 180) + gt * Math.cos(k * Math.PI / 180)
                            , yt = ze[ze.length - 1];
                        if ((yt.v == " " || ls(yt.v) == 2) && (J = ie),
                            k != 0)
                            if (console.log(st, f, a, ze, st + f > a),
                                st + f > a && O[P] != null && y == "2" && ie != I.length)
                                if (J != null && J < ie) {
                                    for (let Ge = 0; Ge < J - q; Ge++) {
                                        let Se = ze[Ge];
                                        O[P].push({
                                            content: Se.v,
                                            style: Se,
                                            width: Se.measureText.width,
                                            height: Se.measureText.actualBoundingBoxAscent + Se.measureText.actualBoundingBoxDescent,
                                            left: 0,
                                            top: 0,
                                            splitIndex: P,
                                            asc: Se.measureText.actualBoundingBoxAscent,
                                            desc: Se.measureText.actualBoundingBoxDescent,
                                            inline: !0,
                                            fs: Se.fs
                                        })
                                    }
                                    q = J,
                                        ie = J + 1,
                                        P += 1,
                                        J = null
                                } else {
                                    q = ie - 1;
                                    for (let Ge = 0; Ge < ze.length - 1; Ge++) {
                                        let Se = ze[Ge];
                                        O[P].push({
                                            content: Se.v,
                                            style: Se,
                                            width: Se.measureText.width,
                                            height: Se.measureText.actualBoundingBoxAscent + Se.measureText.actualBoundingBoxDescent,
                                            left: 0,
                                            top: 0,
                                            splitIndex: P,
                                            asc: Se.measureText.actualBoundingBoxAscent,
                                            desc: Se.measureText.actualBoundingBoxDescent,
                                            inline: !0,
                                            fs: Se.fs
                                        })
                                    }
                                    P += 1
                                }
                            else if (ie == I.length) {
                                O[P] == null && (O[P] = []);
                                for (let Ge = 0; Ge < ze.length; Ge++) {
                                    let Se = ze[Ge];
                                    O[P].push({
                                        content: Se.v,
                                        style: Se,
                                        width: Se.measureText.width,
                                        height: Se.measureText.actualBoundingBoxAscent + Se.measureText.actualBoundingBoxDescent,
                                        left: 0,
                                        top: 0,
                                        splitIndex: P,
                                        asc: Se.measureText.actualBoundingBoxAscent,
                                        desc: Se.measureText.actualBoundingBoxDescent,
                                        inline: !0,
                                        fs: Se.fs
                                    })
                                }
                                break
                            } else
                                O[P] == null && (O[P] = []),
                                    ie++;
                        else if (Tt + d > l && O[P] != null && y == "2" && ie != I.length)
                            if (J != null && J < ie) {
                                for (let Ge = 0; Ge < J - q; Ge++) {
                                    let Se = ze[Ge];
                                    O[P].push({
                                        content: Se.v,
                                        style: Se,
                                        width: Se.measureText.width,
                                        height: Se.measureText.actualBoundingBoxAscent + Se.measureText.actualBoundingBoxDescent,
                                        left: 0,
                                        top: 0,
                                        splitIndex: P,
                                        asc: Se.measureText.actualBoundingBoxAscent,
                                        desc: Se.measureText.actualBoundingBoxDescent,
                                        inline: !0,
                                        fs: Se.fs
                                    })
                                }
                                q = J,
                                    ie = J + 1,
                                    P += 1,
                                    J = null
                            } else {
                                q = ie - 1;
                                for (let Ge = 0; Ge < ze.length - 1; Ge++) {
                                    let Se = ze[Ge];
                                    O[P].push({
                                        content: Se.v,
                                        style: Se,
                                        width: Se.measureText.width,
                                        height: Se.measureText.actualBoundingBoxAscent + Se.measureText.actualBoundingBoxDescent,
                                        left: 0,
                                        top: 0,
                                        splitIndex: P,
                                        asc: Se.measureText.actualBoundingBoxAscent,
                                        desc: Se.measureText.actualBoundingBoxDescent,
                                        inline: !0,
                                        fs: Se.fs
                                    })
                                }
                                P += 1
                            }
                        else if (ie == I.length) {
                            O[P] == null && (O[P] = []);
                            for (let Ge = 0; Ge < ze.length; Ge++) {
                                let Se = ze[Ge];
                                O[P].push({
                                    content: Se.v,
                                    style: Se,
                                    width: Se.measureText.width,
                                    height: Se.measureText.actualBoundingBoxAscent + Se.measureText.actualBoundingBoxDescent,
                                    left: 0,
                                    top: 0,
                                    splitIndex: P,
                                    asc: Se.measureText.actualBoundingBoxAscent,
                                    desc: Se.measureText.actualBoundingBoxDescent,
                                    inline: !0,
                                    fs: Se.fs
                                })
                            }
                            break
                        } else
                            O[P] == null && (O[P] = []),
                                ie++
                    }
                else
                    for (R = R.toString(); ie <= R.length;) {
                        let ze = R.substring(q, ie)
                            , et = Lr(ze, n)
                            , gt = et.width
                            , Tt = et.actualBoundingBoxAscent + et.actualBoundingBoxDescent
                            , st = gt * Math.cos(k * Math.PI / 180) + Tt * Math.sin(k * Math.PI / 180)
                            , yt = gt * Math.sin(k * Math.PI / 180) + Tt * Math.cos(k * Math.PI / 180)
                            , Ge = ze.substr(ze.length - 1, 1);
                        if ((Ge == " " || ls(Ge) == 2) && se != null && (he = {
                            index: ie,
                            str: ee + Ge,
                            width: ce,
                            height: te,
                            asc: se.actualBoundingBoxAscent,
                            desc: se.actualBoundingBoxDescent
                        }),
                            k != 0)
                            if (yt + f > a && O[P] != null && ie != R.length)
                                he != null && he.index < ie ? (q = he.index,
                                    ie = he.index + 1,
                                    O[P].push({
                                        content: he.str,
                                        style: C,
                                        width: he.width,
                                        height: he.height,
                                        left: 0,
                                        top: 0,
                                        splitIndex: P,
                                        asc: he.asc,
                                        desc: he.desc,
                                        fs: T
                                    }),
                                    P += 1,
                                    he = null) : (q = ie - 1,
                                        O[P].push({
                                            content: ee,
                                            style: C,
                                            left: 0,
                                            top: 0,
                                            splitIndex: P,
                                            height: te,
                                            width: ce,
                                            asc: et.actualBoundingBoxAscent,
                                            desc: et.actualBoundingBoxDescent,
                                            fs: T
                                        }),
                                        P += 1);
                            else if (ie == R.length) {
                                O[P] == null && (O[P] = []),
                                    O[P].push({
                                        content: ze,
                                        style: C,
                                        left: 0,
                                        top: 0,
                                        splitIndex: P,
                                        height: Tt,
                                        width: gt,
                                        asc: et.actualBoundingBoxAscent,
                                        desc: et.actualBoundingBoxDescent,
                                        fs: T
                                    });
                                break
                            } else
                                O[P] == null && (O[P] = []),
                                    ie++;
                        else if (st + d > l && O[P] != null && ie != R.length)
                            he != null && he.index < ie ? (q = he.index,
                                ie = he.index + 1,
                                O[P].push({
                                    content: he.str,
                                    style: C,
                                    width: he.width,
                                    height: he.height,
                                    left: 0,
                                    top: 0,
                                    splitIndex: P,
                                    asc: he.asc,
                                    desc: he.desc,
                                    fs: T
                                }),
                                P += 1,
                                he = null) : (he = null,
                                    q = ie - 1,
                                    O[P].push({
                                        content: ee,
                                        style: C,
                                        width: ce,
                                        height: te,
                                        left: 0,
                                        top: 0,
                                        splitIndex: P,
                                        asc: et.actualBoundingBoxAscent,
                                        desc: et.actualBoundingBoxDescent,
                                        fs: T
                                    }),
                                    P += 1);
                        else if (ie == R.length) {
                            O[P] == null && (O[P] = []),
                                O[P].push({
                                    content: ze,
                                    style: C,
                                    width: gt,
                                    height: Tt,
                                    left: 0,
                                    top: 0,
                                    splitIndex: P,
                                    asc: et.actualBoundingBoxAscent,
                                    desc: et.actualBoundingBoxDescent,
                                    fs: T
                                });
                            break
                        } else
                            O[P] == null && (O[P] = []),
                                ie++;
                        ee = ze,
                            te = Tt,
                            ce = gt,
                            se = et
                    }
                let G = []
                    , le = 0
                    , pe = Object.keys(O).length;
                for (let ze = 0; ze < pe; ze++) {
                    let et = O[ze];
                    if (et == null)
                        continue;
                    let gt = 0
                        , Tt = 0
                        , st = 0
                        , yt = 0
                        , Ge = 0
                        , Se = 0;
                    for (let Qe = 0; Qe < et.length; Qe++) {
                        let Ee = et[Qe];
                        k != 0,
                            gt += Ee.width,
                            Tt = Math.max(Tt, Ee.height - (F ? Ee.desc : 0)),
                            st = Math.max(st, F ? Ee.desc : 0),
                            yt = Math.max(yt, Ee.asc),
                            Se++
                    }
                    Ge = Tt / 2,
                        le = Math.max(le, Se),
                        k != 0 ? (Tt += Ge,
                            E = Math.max(E, gt),
                            D += Tt) : (Tt += Ge,
                                N = Math.max(N, gt),
                                D += Tt),
                        G.push({
                            width: gt,
                            height: Tt,
                            desc: st,
                            asc: yt,
                            lineHeight: Ge,
                            wordCount: Se
                        })
                }
                let oe = 0
                    , Fe = 0
                    , ae = k * Math.PI / 180
                    , Ne = G[pe - 1]
                    , qe = Ne.lineHeight;
                D = D - qe + Ne.desc;
                let _e = D / Math.sin(ae) + E * Math.cos(ae)
                    , Pe = E * Math.sin(ae)
                    , Ue = 0;
                if (k != 0 ? (pe == 1 ? (N = E + 2 * (D / Math.tan(ae)),
                    Ue = D / Math.tan(ae)) : N = E + D / Math.tan(ae),
                    x.textWidthAll = _e,
                    x.textHeightAll = Pe) : (x.textWidthAll = N,
                        x.textHeightAll = D),
                    o == "onlyWidth")
                    return x;
                if (k != 0 && b == "1") {
                    n.textAlign = "end";
                    for (let ze = 0; ze < pe; ze++) {
                        let et = O[ze];
                        if (et == null)
                            continue;
                        let gt = G[ze];
                        Fe = 0;
                        for (let Tt = et.length - 1; Tt >= 0; Tt--) {
                            let st = et[Tt], yt, Ge;
                            if (k != 0) {
                                let Se, Qe = oe + gt.asc;
                                if (Se = oe / Math.tan(ae) - Fe + E,
                                    m == "0") {
                                    let Ee = D / Math.sin(ae);
                                    g == "0" ? (yt = Se + l / 2 - N / 2 + qe * Math.cos(ae) / 2,
                                        Ge = Qe + a / 2 - D / 2 - qe * Math.cos(ae) / 2) : g == "1" ? (yt = Se + l / 2 - N / 2,
                                            Ge = Qe - (D / 2 - Pe / 2)) : g == "2" && (yt = Se + l / 2 - N / 2 + qe * Math.cos(ae),
                                                Ge = Qe + a - Pe / 2 - D / 2 - qe * Math.cos(ae))
                                } else
                                    m == "1" ? g == "0" ? (yt = Se - Pe * Math.sin(ae) / 2 + qe * Math.cos(ae) / 2,
                                        Ge = Qe + a / 2 + Pe * Math.cos(ae) / 2 - qe * Math.cos(ae) / 2) : g == "1" ? (yt = Se - Pe * Math.sin(ae),
                                            Ge = Qe + Pe * Math.cos(ae)) : g == "2" && (yt = Se + qe * Math.cos(ae),
                                                Ge = Qe + a - qe * Math.cos(ae)) : m == "2" && (g == "0" ? (yt = Se + l - _e / 2 - (E / 2 + D / 2 / Math.tan(ae)) + qe * Math.cos(ae) / 2,
                                                    Ge = Qe + a / 2 - D / 2 - qe * Math.cos(ae) / 2) : g == "1" ? (yt = Se + l - N + Ue,
                                                        Ge = Qe - D) : g == "2" && (yt = Se + l - _e * Math.cos(ae) + qe * Math.cos(ae),
                                                            Ge = Qe + a - _e * Math.sin(ae) - qe * Math.cos(ae)))
                            }
                            st.left = yt,
                                st.top = Ge,
                                Ci(st, S, _, {
                                    width: st.width,
                                    height: st.height,
                                    left: yt - st.width,
                                    top: Ge,
                                    asc: gt.asc,
                                    desc: gt.desc,
                                    fs: st.fs
                                }),
                                x.values.push(st),
                                Fe += st.width
                        }
                        oe += gt.height
                    }
                } else
                    for (let ze = 0; ze < pe; ze++) {
                        let et = O[ze];
                        if (et == null)
                            continue;
                        let gt = G[ze];
                        Fe = 0;
                        for (let Tt = 0; Tt < et.length; Tt++) {
                            let st = et[Tt], yt, Ge;
                            if (k != 0) {
                                let Se, Qe = oe + gt.asc;
                                if (Se = (D - oe) / Math.tan(ae) + Fe,
                                    m == "0") {
                                    let Ee = D / Math.sin(ae);
                                    g == "0" ? (yt = Se + l / 2 - N / 2 - qe * Math.cos(ae) / 2,
                                        Ge = Qe + a / 2 - D / 2 + qe * Math.cos(ae) / 2) : g == "1" ? (yt = Se + l / 2 - N / 2 - qe * Math.cos(ae) / 2,
                                            Ge = Qe - (D / 2 - Pe / 2) + qe * Math.cos(ae) / 2) : g == "2" && (yt = Se + l / 2 - N / 2 - qe * Math.cos(ae),
                                                Ge = Qe + a - Pe / 2 - D / 2 - qe * Math.cos(ae))
                                } else
                                    m == "1" ? g == "0" ? (yt = Se - Pe * Math.sin(ae) / 2 - qe * Math.cos(ae) / 2,
                                        Ge = Qe - D + a / 2 - Pe * Math.cos(ae) / 2 - qe * Math.cos(ae) / 2) : g == "1" ? (yt = Se,
                                            Ge = Qe - D) : g == "2" && (yt = Se - Pe * Math.sin(ae) - qe * Math.cos(ae),
                                                Ge = Qe - D + a - Pe * Math.cos(ae) - qe * Math.cos(ae)) : m == "2" && (g == "0" ? (yt = Se + l - _e / 2 - N / 2 - qe * Math.cos(ae) / 2,
                                                    Ge = Qe + a / 2 - D / 2 - qe * Math.cos(ae) / 2) : g == "1" ? (yt = Se + l - _e * Math.cos(ae),
                                                        Ge = Qe + Pe * Math.cos(ae)) : g == "2" && (yt = Se + l - N - qe * Math.cos(ae) + Ue,
                                                            Ge = Qe + a - qe * Math.cos(ae)));
                                Ci(st, S, _, {
                                    width: st.width,
                                    height: st.height,
                                    left: yt,
                                    top: Ge,
                                    asc: gt.asc,
                                    desc: gt.desc,
                                    fs: st.fs
                                })
                            } else
                                yt = d + Fe,
                                    m == "0" ? yt = l / 2 + Fe - gt.width / 2 : m == "2" && (yt = l + Fe - gt.width),
                                    Ge = a - f + oe + gt.asc - D,
                                    g == "0" ? Ge = a / 2 + oe - D / 2 + gt.asc : g == "1" && (Ge = f + oe + gt.asc),
                                    Ci(st, S, _, {
                                        width: st.width,
                                        height: st.height,
                                        left: yt,
                                        top: Ge,
                                        asc: gt.asc,
                                        desc: gt.desc,
                                        fs: st.fs
                                    });
                            st.left = yt,
                                st.top = Ge,
                                x.values.push(st),
                                Fe += st.width
                        }
                        oe += gt.height
                    }
                x.type = "plainWrap",
                    k != 0 && (m == "0" ? g == "0" ? (x.textLeftAll = l / 2,
                        x.textTopAll = a / 2) : g == "1" ? (x.textLeftAll = l / 2,
                            x.textTopAll = Pe / 2) : g == "2" && (x.textLeftAll = l / 2,
                                x.textTopAll = a - Pe / 2) : m == "1" ? g == "0" ? (x.textLeftAll = 0,
                                    x.textTopAll = a / 2) : g == "1" ? (x.textLeftAll = 0,
                                        x.textTopAll = 0) : g == "2" && (x.textLeftAll = 0,
                                            x.textTopAll = a) : m == "2" && (g == "0" ? (x.textLeftAll = l - _e / 2,
                                                x.textTopAll = a / 2) : g == "1" ? (x.textLeftAll = l,
                                                    x.textTopAll = 0) : g == "2" && (x.textLeftAll = l,
                                                        x.textTopAll = a)))
            } else {
                let N = Lr(R, n)
                    , D = N.width
                    , E = N.actualBoundingBoxDescent + N.actualBoundingBoxAscent;
                x.rotate = k,
                    k = Math.abs(k);
                let P = k * Math.PI / 180
                    , z = D * Math.cos(P) + E * Math.sin(P)
                    , O = D * Math.sin(P) + E * Math.cos(P);
                if (k != 0 ? x.textHeightAll = O : x.textHeightAll = O + E / 2 - N.actualBoundingBoxDescent - f,
                    x.textWidthAll = z,
                    o == "onlyWidth")
                    return x;
                let V = z
                    , q = O
                    , Y = d + E * Math.sin(P) * b;
                m == "0" ? Y = l / 2 - V / 2 + E * Math.sin(P) * b : m == "2" && (Y = l - d - V + E * Math.sin(P) * b);
                let X = a - f - q + N.actualBoundingBoxAscent * Math.cos(P) + D * Math.sin(P) * b;
                g == "0" ? X = a / 2 - q / 2 + N.actualBoundingBoxAscent * Math.cos(P) + D * Math.sin(P) * b : g == "1" && (X = f + N.actualBoundingBoxAscent * Math.cos(P) + D * Math.sin(P) * b),
                    x.type = "plain";
                let ee = {
                    content: R,
                    style: C,
                    width: V,
                    height: q,
                    left: Y,
                    top: X
                };
                Ci(ee, S, _, {
                    width: D,
                    height: E,
                    left: Y,
                    top: X,
                    asc: N.actualBoundingBoxAscent,
                    desc: N.actualBoundingBoxDescent,
                    fs: T
                }),
                    x.values.push(ee),
                    x.textLeftAll = Y,
                    x.textTopAll = X,
                    x.asc = N.actualBoundingBoxAscent,
                    x.desc = N.actualBoundingBoxDescent
            }
        }
        return x
    }
    function Ci(e, n, t, l) {
        let a = l.left
            , o = l.top
            , s = l.width
            , u = l.height
            , d = l.asc
            , f = l.desc
            , m = l.fs;
        if (e.wrap !== !0 && (e.inline == !0 && e.style != null && (n = e.style.cl,
            t = e.style.un),
            n != "0" && (e.cancelLine = {},
                e.cancelLine.startX = a,
                e.cancelLine.startY = o - d / 2 + 1,
                e.cancelLine.endX = a + s,
                e.cancelLine.endY = o - d / 2 + 1,
                e.cancelLine.fs = m),
            t != "0")) {
            if (e.underLine = [],
                t == "1" || t == "2") {
                let g = {};
                g.startX = a,
                    g.startY = o + 3,
                    g.endX = a + s,
                    g.endY = o + 3,
                    g.fs = m,
                    e.underLine.push(g)
            }
            if (t == "2") {
                let g = {};
                g.startX = a,
                    g.startY = o + f,
                    g.endX = a + s,
                    g.endY = o + f,
                    g.fs = m,
                    e.underLine.push(g)
            }
            if (t == "3" || t == "4") {
                let g = {};
                g.startX = a,
                    g.startY = o + f,
                    g.endX = a + s,
                    g.endY = o + f,
                    g.fs = m,
                    e.underLine.push(g)
            }
            if (t == "4") {
                let g = {};
                g.startX = a,
                    g.startY = o + f + 2,
                    g.endX = a + s,
                    g.endY = o + f + 2,
                    g.fs = m,
                    e.underLine.push(g)
            }
        }
    }
    var dr = lazyInit(() => {
        ht();
        nl();
        Yt();
        Xl();
        Mt();
        pn();
        Ze()
    }
    );

export { Lr, Tr, Xd, Yd, dr, yl, yo };
