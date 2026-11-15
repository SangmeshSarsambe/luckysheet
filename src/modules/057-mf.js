import { lazyInit } from "./000-runtime-header.js";
import { Oe, Yt } from "./030-Yt.js";

    var up, ff, mf = lazyInit(() => {
        Yt();
        up = {
            transpose: function (e, n = !0) {
                let t = [];
                if (e.length == 0)
                    return [];
                if (e[0].length == 0)
                    return [];
                for (let l = 0; l < e[0].length; l++) {
                    let a = [];
                    for (let o = 0; o < e.length; o++) {
                        let s = "";
                        e[o] != null && e[o][l] != null && (n ? s = Oe(o, l, e) : s = e[o][l]),
                            a.push(s)
                    }
                    t.push(a)
                }
                return t
            },
            minusClear: function (e, n) {
                if (n.row[0] > e.row[1] || n.row[1] < e.row[0] || n.column[0] > e.column[1] || n.column[1] < e.column[0])
                    return null;
                if (n.row[0] == e.row[0] && n.row[1] < e.row[1] && n.column[0] > e.column[0] && n.column[1] < e.column[1])
                    return [];
                let t = []
                    , l = {
                        row: [],
                        column: []
                    }
                    , a = null
                    , o = [e.column[0], e.column[1]];
                n.row[1] > e.row[0] && n.row[1] < e.row[1] ? a = [n.row[1] + 1, e.row[1]] : n.row[0] > e.row[0] && n.row[0] < e.row[1] && (a = [e.row[0], n.row[0] - 1]),
                    a != null && t.push({
                        row: a,
                        column: o
                    });
                let s = [e.row[0], e.row[1]]
                    , u = null;
                return n.column[1] > e.column[0] && n.column[1] < e.column[1] ? u = [n.column[1] + 1, e.column[1]] : n.column[0] > e.column[0] && n.column[0] < e.column[1] && (u = [e.column[0], n.column[0] - 1]),
                    u != null && t.push({
                        row: s,
                        column: u
                    }),
                    t
            }
        },
            ff = up
    }
    );

export { ff, mf };
