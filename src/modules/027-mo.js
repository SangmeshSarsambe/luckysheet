import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { typeOf, ht } from "./099-ht.js";

    function xi(e) {
        let n = {};
        if (typeOf(e) == "array")
            for (let t = 0; t < e.length; t++) {
                let l = e[t].r
                    , a = e[t].c
                    , o = e[t].f;
                if (l < store.flowdata.length && store.flowdata[l][a] != null  && store.flowdata[l][a].f != null && store.flowdata[l][a].f == o) {
                    l + "_" + a in n && (n = N2(n, l, a));
                    let s = e[t].data
                        , u = s.length
                        , d = 1;
                    if (typeOf(s[0]) == "array" && (d = s[0].length),
                        P2({
                            row: [l, l + u - 1],
                            column: [a, a + d - 1]
                        }, store.flowdata))
                        for (let f = 0; f < u; f++)
                            for (let m = 0; m < d; m++) {
                                let g = l + f
                                    , y = a + m;
                                typeOf(s[0]) == "array" ? n[g + "_" + y] = {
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
        let t = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].dynamicArray == null ? [] : store.luckysheetfile[sheetPosition(store.currentSheetIndex)].dynamicArray
            , l = xi(t);
        if (e + "_" + n in l && l[e + "_" + n].v != "#SPILL!") {
            let a = l[e + "_" + n].r, o = l[e + "_" + n].c, s = store.flowdata[a][o].f, u, d;
            for (let b = 0; b < t.length; b++)
                t[b].f == s && (u = t[b].data.length,
                    typeOf(t[b].data[0]) == "array" ? d = t[b].data[0].length : d = 1);
            let f = a + u - 1
                , m = o + d - 1
                , g = store.visibledatarow[f]
                , y = a - 1 == -1 ? 0 : store.visibledatarow[a - 1]
                , v = store.visibledatacolumn[m]
                , k = o - 1 == -1 ? 0 : store.visibledatacolumn[o - 1];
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
    var mo = lazyInit(() => {
        ht();
        Et();
        Ze()
    }
    );

export { Dd, mo, xi };
