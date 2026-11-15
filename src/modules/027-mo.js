import { Ie } from "./000-runtime-header.js";
import { Ze, h } from "./002-Ze.store.js";
import { Et, K } from "./013-Et.store-getters.js";
import { L, ht } from "./099-ht.js";

    function xi(e) {
        let n = {};
        if (L(e) == "array")
            for (let t = 0; t < e.length; t++) {
                let l = e[t].r
                    , a = e[t].c
                    , o = e[t].f;
                if (l < h.flowdata.length && h.flowdata[l][a] != null  && h.flowdata[l][a].f != null && h.flowdata[l][a].f == o) {
                    l + "_" + a in n && (n = N2(n, l, a));
                    let s = e[t].data
                        , u = s.length
                        , d = 1;
                    if (L(s[0]) == "array" && (d = s[0].length),
                        P2({
                            row: [l, l + u - 1],
                            column: [a, a + d - 1]
                        }, h.flowdata))
                        for (let f = 0; f < u; f++)
                            for (let m = 0; m < d; m++) {
                                let g = l + f
                                    , y = a + m;
                                L(s[0]) == "array" ? n[g + "_" + y] = {
                                    v: s[f][m],
                                    r: l,
                                    c: a
                                } : n[g + "_" + y] = {
                                    v: s[f],
                                    r: l,
                                    c: a
                                }
                            }
                    else
                        n[l + "_" + a] = {
                            v: "#SPILL!",
                            r: l,
                            c: a
                        }
                }
            }
        return n
    }
    function N2(e, n, t) {
        let l = e[n + "_" + t].r
            , a = e[n + "_" + t].c;
        for (let o in e)
            o == l + "_" + a ? e[o].v = "#SPILL!" : e[o].r == l && e[o].c == a && delete e[o];
        return e
    }
    function P2(e, n) {
        let t = e.row[0]
            , l = e.row[1]
            , a = e.column[0]
            , o = e.column[1]
            , s = !0;
        for (let u = t; u <= l; u++)
            for (let d = a; d <= o; d++)
                if (!(u == t && d == a) && u < n.length && n[u][d] != null && n[u][d].v != null && n[u][d].v.toString() != "") {
                    s = !1;
                    break
                }
        return s
    }
    function Dd(e, n) {
        let t = h.luckysheetfile[K(h.currentSheetIndex)].dynamicArray == null ? [] : h.luckysheetfile[K(h.currentSheetIndex)].dynamicArray
            , l = xi(t);
        if (e + "_" + n in l && l[e + "_" + n].v != "#SPILL!") {
            let a = l[e + "_" + n].r, o = l[e + "_" + n].c, s = h.flowdata[a][o].f, u, d;
            for (let b = 0; b < t.length; b++)
                t[b].f == s && (u = t[b].data.length,
                    L(t[b].data[0]) == "array" ? d = t[b].data[0].length : d = 1);
            let f = a + u - 1
                , m = o + d - 1
                , g = h.visibledatarow[f]
                , y = a - 1 == -1 ? 0 : h.visibledatarow[a - 1]
                , v = h.visibledatacolumn[m]
                , k = o - 1 == -1 ? 0 : h.visibledatacolumn[o - 1];
            $("#luckysheet-dynamicArray-hightShow").css({
                left: k,
                width: v - k - 1,
                top: y,
                height: g - y - 1,
                display: "block"
            })
        } else
            $("#luckysheet-dynamicArray-hightShow").hide()
    }
    var mo = Ie(() => {
        ht();
        Et();
        Ze()
    }
    );

export { Dd, mo, xi };
