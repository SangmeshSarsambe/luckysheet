import { lazyInit } from "./000-runtime-header.js";
import { Rc, jn } from "./080-Rc.js";
import { Ac, No } from "./081-Ac.js";
import { Nc, Vi, Ya, qf } from "./084-Nc.js";

    function cr(e, n, t = !0) {
        return t !== !1 ? new Date(e.getTime()).setHours(0, 0, 0, 0) - new Date(n.getTime()).setHours(0, 0, 0, 0) : e.getTime() - n.getTime()
    }
    function Oo(e) {
        let n = e.defaultHour
            , t = e.defaultMinute
            , l = e.defaultSeconds;
        if (e.minDate !== void 0) {
            let a = e.minDate.getHours()
                , o = e.minDate.getMinutes()
                , s = e.minDate.getSeconds();
            n < a && (n = a),
                n === a && t < o && (t = o),
                n === a && t === o && l < s && (l = e.minDate.getSeconds())
        }
        if (e.maxDate !== void 0) {
            let a = e.maxDate.getHours()
                , o = e.maxDate.getMinutes();
            n = Math.min(n, a),
                n === a && (t = Math.min(o, t)),
                n === a && t === o && (l = e.maxDate.getSeconds())
        }
        return {
            hours: n,
            minutes: t,
            seconds: l
        }
    }
    var Pc, zo, jf, Uf, Gf = lazyInit(() => {
        Nc();
        Rc();
        Ac();
        Pc = ({ config: e = jn, l10n: n = No, isMobile: t = !1 }) => (l, a, o) => {
            let s = o || n;
            return e.formatDate !== void 0 && !t ? e.formatDate(l, a, s) : a.split("").map((u, d, f) => Ya[u] && f[d - 1] !== "\\" ? Ya[u](l, s, e) : u !== "\\" ? u : "").join("")
        }
            ,
            zo = ({ config: e = jn, l10n: n = No }) => (t, l, a, o) => {
                if (t !== 0 && !t)
                    return;
                let s = o || n, u, d = t;
                if (t instanceof Date)
                    u = new Date(t.getTime());
                else if (typeof t != "string" && t.toFixed !== void 0)
                    u = new Date(t);
                else if (typeof t == "string") {
                    let f = l || (e || jn).dateFormat
                        , m = String(t).trim();
                    if (m === "today")
                        u = new Date,
                            a = !0;
                    else if (/Z$/.test(m) || /GMT$/.test(m))
                        u = new Date(t);
                    else if (e && e.parseDate)
                        u = e.parseDate(t, f);
                    else {
                        u = !e || !e.noCalendar ? new Date(new Date().getFullYear(), 0, 1, 0, 0, 0, 0) : new Date(new Date().setHours(0, 0, 0, 0));
                        let g, y = [];
                        for (let v = 0, k = 0, b = ""; v < f.length; v++) {
                            let w = f[v]
                                , x = w === "\\"
                                , C = f[v - 1] === "\\" || x;
                            if (Vi[w] && !C) {
                                b += Vi[w];
                                let S = new RegExp(b).exec(t);
                                S && (g = !0) && y[w !== "Y" ? "push" : "unshift"]({
                                    fn: qf[w],
                                    val: S[++k]
                                })
                            } else
                                x || (b += ".");
                            y.forEach(({ fn: S, val: _ }) => u = S(u, _, s) || u)
                        }
                        u = g ? u : void 0
                    }
                }
                if (!(u instanceof Date && !isNaN(u.getTime()))) {
                    e.errorHandler(new Error(`Invalid date provided: ${d}`));
                    return
                }
                return a === !0 && u.setHours(0, 0, 0, 0),
                    u
            }
            ;
        jf = (e, n, t) => e > Math.min(n, t) && e < Math.max(n, t),
            Uf = {
                DAY: 864e5
            }
    }
    );

export { Gf, Oo, Pc, Uf, cr, jf, zo };
