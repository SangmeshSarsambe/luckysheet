import { lazyInit } from "./000-runtime-header.js";
import { Mc, or, ql } from "./082-Mc.js";

    var Ec, Hi, qf, Vi, Ya, Nc = lazyInit(() => {
        Mc();
        Ec = () => { }
            ,
            Hi = (e, n, t) => t.months[n ? "shorthand" : "longhand"][e],
            qf = {
                D: Ec,
                F: function (e, n, t) {
                    e.setMonth(t.months.longhand.indexOf(n))
                },
                G: (e, n) => {
                    e.setHours(parseFloat(n))
                }
                ,
                H: (e, n) => {
                    e.setHours(parseFloat(n))
                }
                ,
                J: (e, n) => {
                    e.setDate(parseFloat(n))
                }
                ,
                K: (e, n, t) => {
                    e.setHours(e.getHours() % 12 + 12 * or(new RegExp(t.amPM[1], "i").test(n)))
                }
                ,
                M: function (e, n, t) {
                    e.setMonth(t.months.shorthand.indexOf(n))
                },
                S: (e, n) => {
                    e.setSeconds(parseFloat(n))
                }
                ,
                U: (e, n) => new Date(parseFloat(n) * 1e3),
                W: function (e, n, t) {
                    let l = parseInt(n)
                        , a = new Date(e.getFullYear(), 0, 2 + (l - 1) * 7, 0, 0, 0, 0);
                    return a.setDate(a.getDate() - a.getDay() + t.firstDayOfWeek),
                        a
                },
                Y: (e, n) => {
                    e.setFullYear(parseFloat(n))
                }
                ,
                Z: (e, n) => new Date(n),
                d: (e, n) => {
                    e.setDate(parseFloat(n))
                }
                ,
                h: (e, n) => {
                    e.setHours(parseFloat(n))
                }
                ,
                i: (e, n) => {
                    e.setMinutes(parseFloat(n))
                }
                ,
                j: (e, n) => {
                    e.setDate(parseFloat(n))
                }
                ,
                l: Ec,
                m: (e, n) => {
                    e.setMonth(parseFloat(n) - 1)
                }
                ,
                n: (e, n) => {
                    e.setMonth(parseFloat(n) - 1)
                }
                ,
                s: (e, n) => {
                    e.setSeconds(parseFloat(n))
                }
                ,
                u: (e, n) => new Date(parseFloat(n)),
                w: Ec,
                y: (e, n) => {
                    e.setFullYear(2e3 + parseFloat(n))
                }
            },
            Vi = {
                D: "(\\w+)",
                F: "(\\w+)",
                G: "(\\d\\d|\\d)",
                H: "(\\d\\d|\\d)",
                J: "(\\d\\d|\\d)\\w+",
                K: "",
                M: "(\\w+)",
                S: "(\\d\\d|\\d)",
                U: "(.+)",
                W: "(\\d\\d|\\d)",
                Y: "(\\d{4})",
                Z: "(.+)",
                d: "(\\d\\d|\\d)",
                h: "(\\d\\d|\\d)",
                i: "(\\d\\d|\\d)",
                j: "(\\d\\d|\\d)",
                l: "(\\w+)",
                m: "(\\d\\d|\\d)",
                n: "(\\d\\d|\\d)",
                s: "(\\d\\d|\\d)",
                u: "(.+)",
                w: "(\\d\\d|\\d)",
                y: "(\\d{2})"
            },
            Ya = {
                Z: e => e.toISOString(),
                D: function (e, n, t) {
                    return n.weekdays.shorthand[Ya.w(e, n, t)]
                },
                F: function (e, n, t) {
                    return Hi(Ya.n(e, n, t) - 1, !1, n)
                },
                G: function (e, n, t) {
                    return ql(Ya.h(e, n, t))
                },
                H: e => ql(e.getHours()),
                J: function (e, n) {
                    return n.ordinal !== void 0 ? e.getDate() + n.ordinal(e.getDate()) : e.getDate()
                },
                K: (e, n) => n.amPM[or(e.getHours() > 11)],
                M: function (e, n) {
                    return Hi(e.getMonth(), !0, n)
                },
                S: e => ql(e.getSeconds()),
                U: e => e.getTime() / 1e3,
                W: function (e, n, t) {
                    return t.getWeek(e)
                },
                Y: e => ql(e.getFullYear(), 4),
                d: e => ql(e.getDate()),
                h: e => e.getHours() % 12 ? e.getHours() % 12 : 12,
                i: e => ql(e.getMinutes()),
                j: e => e.getDate(),
                l: function (e, n) {
                    return n.weekdays.longhand[e.getDay()]
                },
                m: e => ql(e.getMonth() + 1),
                n: e => e.getMonth() + 1,
                s: e => e.getSeconds(),
                u: e => e.getTime(),
                w: e => e.getDay(),
                y: e => String(e.getFullYear()).substring(2)
            }
    }
    );

export { Hi, Nc, Vi, Ya, qf };
