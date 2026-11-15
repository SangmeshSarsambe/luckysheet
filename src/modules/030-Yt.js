import { Ie } from "./000-runtime-header.js";
import { Ze, h } from "./002-Ze.store.js";
import { Q, vt } from "./010-vt.locale-index.js";
import { Et, K } from "./013-Et.store-getters.js";
import { Kt, we } from "./026-Kt.flowdata-control.js";
import { mo, xi } from "./027-mo.js";
import { Da, pn, xl } from "./029-pn.js";
import { Jt, ne } from "./065-Jt.server-sync.js";
import { gl, ve } from "./077-gl.sheet-manage.js";
import { Ht, p } from "./078-Ht.formula-engine.js";
import { En, L, ht } from "./099-ht.js";

    function Nt(e, n) {
        if (e == null && (e = h.luckysheet_select_save[0]),
            e.row == null || e.row.length == 0)
            return [];
        let t, l;
        n != null && n != h.currentSheetIndex ? (t = h.luckysheetfile[K(n)].data,
            l = h.luckysheetfile[K(n)].config) : (t = we.deepCopyFlowData(h.flowdata),
                l = h.config);
        let a = [];
        for (let o = e.row[0]; o <= e.row[1]; o++) {
            if (t[o] == null || l.rowhidden != null && l.rowhidden[o] != null)
                continue;
            let s = [];
            for (let u = e.column[0]; u <= e.column[1]; u++)
                s.push(t[o][u]);
            a.push(s)
        }
        return a
    }
    function Nt_v1(e, n) {
        if (e == null && (e = h.luckysheet_select_save[0]),
            e.row == null || e.row.length == 0)
            return [];
        let t, l;
        n != null && n != h.currentSheetIndex ? (t = h.luckysheetfile[K(n)].data,
            l = h.luckysheetfile[K(n)].config) : (t = we.deepCopyFlowData(h.flowdata),
                l = h.config);
        let a = [];
        for (let o = e.row[0]; o <= e.row[1]; o++) {
            if (t[o] == null)
            continue;
            let s = [];
            for (let u = e.column[0]; u <= e.column[1]; u++)
                s.push(t[o][u]);
            a.push(s)
        }
        return a
    }
    function la(e, n, sheetIndex) {
        if (n == null || n.row == null || n.row.length == 0)
            return [];
        // (custom fix) when the caller says which sheet `e` belongs to, overlay that
        // sheet's spilled values, not the ones of whatever sheet is on screen.
        let _sp = sheetIndex != null ? K(sheetIndex) : null
            , t = xi(h.luckysheetfile[_sp != null ? _sp : K(h.currentSheetIndex)].dynamicArray)
            , l = [];
        if (e == null)
            return l;
        // (custom) skip the per-cell "r_c" key lookups when there are no spill cells at all
        let _hasSpill = !1;
        for (let _k in t) {
            _hasSpill = !0;
            break
        }
        for (let a = n.row[0]; a <= n.row[1]; a++) {
            if (e[a] == null)
                continue;
            let o = [];
            if (_hasSpill)
                for (let s = n.column[0]; s <= n.column[1]; s++) {
                    let u;
                    a + "_" + s in t ? u = t[a + "_" + s] : u = e[a][s],
                        o.push(u)
                }
            else {
                let _row = e[a];
                for (let s = n.column[0]; s <= n.column[1]; s++)
                    o.push(_row[s])
            }
            l.push(o)
        }
        return l
    }
    function jd(e) {
        if (e == null || e.row == null || e.row.length == 0)
            return [];
        let n = [];
        for (let t = e.row[0]; t <= e.row[1]; t++) {
            let l = [];
            if (!(h.config.rowhidden != null && h.config.rowhidden[t] != null)) {
                for (let a = e.column[0]; a <= e.column[1]; a++) {
                    let o = "";
                    h.flowdata[t] != null && h.flowdata[t][a] != null && (o = h.flowdata[t][a]),
                        l.push(o)
                }
                n.push(l)
            }
        }
        return n
    }
    function Oe(e, n, t, l) {
        l == null && (l = "v"),
            t == null && (t = h.flowdata);
        let a;
        if (e != null && n != null)
            a = t[e][n];
        else if (e != null)
            a = t[e];
        else if (n != null)
            a = t[0].map(function (u, d) {
                return t.map(function (f) {
                    return f[d]
                })
            })[n];
        else
            return t;
        let o = a;
        return L(a) == "object" && (o = a[l],
            l == "f" && o != null ? o = p.functionHTMLGenerate(o) : l == "f" ? o = a.v : a && a.ct && a.ct.t == "d" && (o = a.m)),
            o == null && (o = null),
            o
    }
    function il(e, n, t, l) {
        if (n <= 0 && t <= 0)
            return e;
        n <= 0 && (n = 0),
            t <= 0 && (t = 0);
        let a = 0;
        e.length == 0 ? (e = [],
            a = 0) : a = e[0].length;
        let o = [];
        for (let u = 0; u < t; u++)
            o.push(null);
        let s = [];
        for (let u = 0; u < a + t; u++)
            s.push(null);
        if (o && o.length)
            for (let u = 0; u < e.length; u++)
                e[u] = [].concat(e[u].concat(o));
        for (let u = 0; u < n; u++)
            e.push([].concat(s));
        return l && (ne.saveParam("all", h.currentSheetIndex, e.length, {
            k: "row"
        }),
            ne.saveParam("all", h.currentSheetIndex, e[0].length, {
                k: "column"
            })),
            e
    }
    function zl(e, n, t, l) {
        let a;
        return l != null ? a = l[e][n] : a = O2(e, n, t),
            a == null ? null : a.f
    }
    function O2(e, n, t) {
        if (e == null || n == null)
            return;
        let l;
        if (t == null ? l = h.flowdata : l = ve.getSheetByIndex(t).data,
            !(!l || !l[e] || !l[e][n]))
            return l[e][n]
    }
    function qs(e, n) {
        let t = Oe(e, n, null, "m");
        if (t == null && (t = Oe(e, n),
            t == null)) {
            let l = Oe(e, n, null, "ct");
            Da(l) && (t = l.s)
        }
        return t
    }
    function Ud(e, n) {
        let t = Oe(e, n, null, "ct");
        if (Da(t)) {
            let l = t.s
                , a = "";
            for (let o = 0; o < l.length; o++) {
                let s = l[o];
                s.v != null && (a += s.v)
            }
            return a
        }
        return ""
    }
    function Gd(e, n, t) {
        let l = Oe(e, n, t, "ct");
        t == null && (t = h.flowdata);
        let a = t[e][n];
        if (Da(l)) {
            let o = l.s
                , s = "";
            for (let u = 0; u < o.length; u++) {
                let d = o[u];
                if (d.v != null) {
                    let f = _i(d);
                    s += "<span index='" + u + "' style='" + f + "'>" + d.v + "</span>"
                }
            }
            return s
        }
        return ""
    }
    function _i(e, n, t, l = !0) {
        if (e == null)
            return;
        let a = ""
            , s = Q().fontarray;
        for (let u in e) {
            let d = e[u];
            if (l && (d = Cr(e, u)),
                u == "bl" && d != "0" && (a += "font-weight: bold;"),
                u == "it" && d != "0" && (a += "font-style:italic;"),
                u == "ff") {
                let f = d;
                isNaN(parseInt(d)) ? f = d : f = s[parseInt(d)],
                    a += "font-family: " + f + ";"
            }
            u == "fs" && (a += "font-size: " + d + "pt;"),
                (u == "fc" && d != "#000000" || n != null || t != null && t.textColor != null) && (t != null && t.textColor != null ? a += "color: " + t.textColor + ";" : n != null ? a += "color: " + n[0] + ";" : a += "color: " + d + ";"),
                u == "cl" && d != "0" && (a += "text-decoration: line-through;")
        }
        return a
    }
    function Cr(e, n) {
        let t = e;
        return n in {
            bl: 1,
            it: 1,
            ff: 1,
            cl: 1,
            un: 1
        } || n == "fs" && xl(e) ? t == null ? t = "0" : (t = t[n],
            t == null && (t = "0")) : n == "fc" ? t == null ? t = "#000000" : (t = t[n],
                t == null && (t = "#000000"),
                t.indexOf("rgba") > -1 && (t = En(t))) : n == "bg" ? t == null ? t = null : (t = t[n],
                    t == null ? t = null : t.toString().indexOf("rgba") > -1 && (t = En(t))) : n.substr(0, 2) == "bs" ? t == null ? t = "none" : (t = t[n],
                        t == null && (t = "none")) : n.substr(0, 2) == "bc" ? t == null ? t = "#000000" : (t = t[n],
                            t == null && (t = "#000000")) : n == "ht" ? (t == null ? t = "1" : (t = t[n],
                                t == null && (t = "1")),
                                ["0", "1", "2"].indexOf(t.toString()) == -1 && (t = "1")) : n == "vt" ? (t == null ? t = "0" : (t = t[n],
                                    t == null && (t = "0")),
                                    ["0", "1", "2"].indexOf(t.toString()) == -1 && (t = "0")) : n == "ct" ? t == null ? t = null : (t = t[n],
                                        t == null && (t = null)) : n == "fs" ? t == null ? t = String(h.defaultFontSize) : (t = t[n],
                                            t == null && (t = String(h.defaultFontSize))) : n == "tb" || n == "tr" ? t == null ? t = "0" : (t = t[n],
                                                t == null && (t = "0")) : n == "rt" && (t == null ? t = null : (t = t[n],
                                                    t == null && (t = null))),
            t
    }
    function Nl(e) {
        return e == null || e.length == 0 ? e : e.replace(/^\s+|\s+$/gm, "")
    }
    var Yt = Ie(() => {
        ht();
        Et();
        Jt();
        Ht();
        Kt();
        mo();
        gl();
        pn();
        vt();
        Ze()
    }
    );

export { Cr, Gd, Nl, Nt, Nt_v1, O2, Oe, Ud, Yt, _i, il, jd, la, qs, zl };
