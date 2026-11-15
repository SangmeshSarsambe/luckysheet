import { lazyInit } from "./000-runtime-header.js";

    function jm(e) {
        let n = e.trim().split(`
`).map(a => a.trim().split("	"))
            , t = n[0].map(a => ({
                v: a
            }))
            , l = n.slice(1).map(a => a.map(o => ({
                v: o
            })));
        return [t, ...l]
    }
    function Um(e) {
        let n = e.trim().split(`
`).map(a => a.trim().split("	"))
            , t = n[0]
            , l = n.slice(1).map(a => a.map(o => o));
        return [t, ...l]
    }
    function Vy(e, n) {
        let t = e.shift()
            , l = n.rows
            , a = n.values
            , o = [];
        function s(m, g) {
            switch (m) {
                case "sum":
                    return g.reduce((y, v) => y + (parseFloat(v) || 0), 0);
                case "count":
                    return g.length;
                default:
                    return null
            }
        }
        let u = e.filter(m => m[l[0]] != null).sort((m, g) => m[l[0]] < g[l[0]] ? -1 : m[l[0]] > g[l[0]] ? 1 : 0)
            , d = null
            , f = -1;
        return u.forEach(m => {
            if (m[l[0]] !== d) {
                f++,
                    d = m[l[0]],
                    o[f] = [{
                        v: d
                    }];
                for (let g = 0; g < a.length; g++)
                    o[f].push({
                        v: ""
                    })
            }
            for (let g = 0; g < a.length; g++) {
                let y = a[g].column
                    , v = a[g].type
                    , k = m[y]
                    , b = s(v, [k]);
                o[f][g + 1].v === "" ? o[f][g + 1].v = b : o[f][g + 1].v += b
            }
        }
        ),
            o.unshift([{
                v: t[l[0]]
            }].concat(a.map(m => ({
                v: `${t[m.column]}`
            })))),
            o
    }
    function qy(e) {
        e.sort(function (t, l) {
            return l[1].v = Math.round(l[1].v) || l[1].v || 0,
                t[1].v = Math.round(t[1].v) || t[1].v || 0,
                l[1].v - t[1].v
        }),
            e[0].unshift({
                v: "\u6392\u540D"
            });
        for (var n = 1; n < e.length; n++)
            e[n].unshift({
                v: n
            });
        return e
    }
    function jy(e, n) {
        e[0].splice(1, 0, {
            v: n[0][0]
        }),
            e[0].push({
                v: n[0][2]
            });
        let t = {};
        for (let l = 1; l < n.length; l++)
            t[n[l][1]] = {
                area: n[l][0],
                salesTarget: n[l][2]
            };
        for (let l = 1; l < e.length; l++) {
            let a = e[l][1].v
                , o = t[a].area || ""
                , s = parseFloat(t[a].salesTarget) || 0;
            e[l].splice(1, 0, {
                v: o
            }),
                e[l].push({
                    v: s
                })
        }
        return e
    }
    function Uy(e) {
        let n = e[0].length - 1
            , t = [{
                v: ""
            }, {
                v: "\u5408\u8BA1"
            }, {
                v: ""
            }];
        for (let l = 3; l <= n; l++) {
            let a = 0;
            for (let o = 1; o < e.length; o++)
                a += parseInt(e[o][l].v) || 0;
            t.push({
                v: parseInt(a) || 0
            })
        }
        return e.splice(1, 0, t),
            e
    }
    function Gy(e) {
        let n = [];
        for (let t = 3; t < e.length; t++) {
            let l = e[t][1].v;
            n.includes(l) || n.push(l)
        }
        for (let t = 0; t < n.length; t++) {
            let l = n[t]
                , a = 0
                , o = 0
                , s = 0
                , u = 0;
            for (let f = 3; f < e.length; f++)
                e[f][1].v === l && (a += parseInt(e[f][3].v) || 0,
                    o += parseInt(e[f][4].v) || 0,
                    s += parseInt(e[f][5].v) || 0,
                    u += parseInt(e[f][6].v) || 0);
            let d = [{
                v: ""
            }, {
                v: l
            }, {
                v: ""
            }, {
                v: parseInt(a) || 0
            }, {
                v: o
            }, {
                v: s
            }, {
                v: u
            }];
            e.splice(2, 0, d)
        }
        return e
    }
    function Wy(e, n = "\u8FBE\u6210\u7387(\u9500\u552E\u989D/\u9500\u552E\u76EE\u6807)") {
        e[0].push({
            v: n
        });
        for (let t = 1; t < e.length; t++) {
            let l = e[t][3].v
                , a = e[t][6].v * 1e4
                , o = (l / a * 100).toFixed(0) + "%";
            e[t].push({
                v: o
            })
        }
        return e
    }
    function Gm(e, n) {
        let t = {
            rows: [0],
            values: [{
                column: e[0].length - 2,
                type: "sum"
            }, {
                column: e[0].length - 1,
                type: "sum"
            }, {
                column: 2,
                type: "count"
            }]
        }
            , l = Vy(e, t);
        return l = qy(l),
            l = jy(l, n),
            l = Uy(l),
            l = Gy(l),
            l = Wy(l),
            l
    }
    function Wm(e, n = {}, t, l) {
        $.ajax({
            url: e,
            data: n,
            beforeSend: function (a) {
                a.setRequestHeader("Authorization", `Bearer ${By}.${Hy}`)
            },
            success(a) {
                t == null || t(a)
            },
            error(a) {
                l == null || l(a)
            }
        })
    }
    function Ym(e, n = 0, t = 1, l, a) {
        let o = "https://api.airtable.com"
            , s = e.replace("https://airtable.com/", "").split("/")
            , u = s[0]
            , d = s[1]
            , f = s[2].split("?")[0]
            , m = "asc";
        t || (m = "desc");
        let g = `${o}/v0/meta/bases/${u}/tables`;
        Wm(g, {}, y => {
            let k = y.tables.find(x => x.id === d).fields
                , b = `${o}/v0/${u}/${d}`
                , w = {
                    view: f,
                    sort: [{
                        field: k[n].name,
                        direction: m
                    }]
                };
            Wm(b, w, x => {
                let C = x.records
                    , S = new Array;
                S.length = C.length;
                for (let _ = 0; _ < C.length; _++) {
                    S[_] = [];
                    for (let T = 0; T < k.length; T++) {
                        let A = C[_].fields[k[T].name];
                        A ? S[_].push(A) : S[_].push(null)
                    }
                }
                l && l(S)
            }
                , x => {
                    console.dir(x),
                        a && a(x)
                }
            )
        }
            , y => {
                console.dir(y),
                    a && a(y)
            }
        )
    }
    var By, Hy, nu, Xm = lazyInit(() => {
        By = atob("cGF0b0h0bFlqMlJGWThhZks="),
            Hy = atob("M2Y1ZThmNjNlMWM3OTRjN2Y1YjExOWFmNWJlMTg5MjRkOTIzZjc3YTQ3YjZhYWY5OTk2Y2E3NWMyZDU3YWRjNQ=="),
            nu = `\u533A\u57DF	\u5206\u516C\u53F8	\u9500\u552E\u76EE\u6807(\u4E07\u5143)
\u4E2D\u5FC3\u533A	\u9752\u5C9B	2360
\u5317\u533A	\u5185\u8499\u53E4	400
\u4E2D\u5FC3\u533A	\u4F5B\u5C71	450
\u5317\u533A	\u5B89\u5FBD	1810
\u5317\u533A	\u6CB3\u5317	2210
\u4E2D\u5FC3\u533A	\u5317\u4EAC	2160
\u7701\u4F1A	\u9752\u6D77	40
\u5357\u533A	\u798F\u5EFA	1200
\u5357\u533A	\u6D59\u6C5F	2060
\u5357\u533A	\u6C5F\u897F	2660
\u5357\u533A	\u6E56\u5357	1460
\u4E2D\u5FC3\u533A	\u5929\u6D25	750
\u5317\u533A	\u5C71\u4E1C	7280
\u4E2D\u5FC3\u533A	\u6DF1\u5733	1410
\u7701\u4F1A	\u9655\u897F	1000
\u5317\u533A	\u8FBD\u5B81	2210
\u4E2D\u5FC3\u533A	\u4E0A\u6D77	1000
\u5357\u533A	\u6C5F\u82CF	2760
\u5317\u533A	\u9ED1\u9F99\u6C5F	5720
\u5357\u533A	\u5E7F\u897F	1100
\u7701\u4F1A	\u65B0\u7586	600
\u5317\u533A	\u6CB3\u5357	2710
\u7701\u4F1A	\u56DB\u5DDD	7330
\u5357\u533A	\u6E56\u5317	5170
\u5317\u533A	\u5409\u6797	1560
\u7701\u4F1A	\u91CD\u5E86	1610
\u4E2D\u5FC3\u533A	\u82CF\u5DDE	2060
\u4E2D\u5FC3\u533A	\u5B81\u6CE2	500
\u7701\u4F1A	\u4E91\u5357	1960
\u7701\u4F1A	\u8D35\u5DDE	600
\u5317\u533A	\u5C71\u897F	1660
\u5357\u533A	\u5E7F\u4E1C	3060
\u7701\u4F1A	\u7518\u8083	450
\u4E2D\u5FC3\u533A	\u5927\u8FDE	550
\u7701\u4F1A	\u6D77\u5357	170
`
    }
    );

export { Gm, Um, Xm, Ym, jm, nu };
