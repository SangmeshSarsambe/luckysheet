import { lazyInit, Ml } from "./000-runtime-header.js";
import { isRealNumber, isErrorValue, Mt, isRealNull } from "./003-Mt.js";
import { yn } from "./035-yn.js";
import { Al, mt } from "./038-Al.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { typeOf, ht } from "./099-ht.js";

    var yr, xn, xp, funcMethods, Ni = lazyInit(() => {
        ht();
        Mt();
        Al();
        Ht();
        yr = Ml(yn()),
            xn = {
                v: "#VALUE!",
                n: "#NAME?",
                na: "#N/A",
                r: "#REF!",
                d: "#DIV/0!",
                nm: "#NUM!",
                nl: "#NULL!",
                sp: "#SPILL!"
            },
            xp = {
                getCellDataArr: function (e, n, t) {
                    let l = [];
                    if (e.data == null)
                        t || (n === "number" ? l.push(0) : n === "text" && l.push(""));
                    else if (typeOf(e.data) === "array")
                        for (let a = 0; a < e.data.length; a++)
                            for (let o = 0; o < e.data[a].length; o++) {
                                let s = e.data[a][o]
                                    , u = s;
                                typeOf(s) === "object" && (u = s.v),
                                    u == null ? t || (n === "number" ? u = 0 : n === "text" && (u = ""),
                                        l.push(u)) : l.push(u)
                            }
                    else
                        isRealNull(e.data.v) ? t || (n == "number" ? l.push(0) : n == "text" && l.push("")) : l.push(e.data.v);
                    return l
                },
                getCellDataDyadicArr: function (e, n) {
                    let t = [];
                    if (e.data == null) {
                        let l = [];
                        n == "number" ? l.push(0) : n == "text" && l.push(""),
                            t.push(l)
                    } else if (typeOf(e.data) == "array")
                        for (let l = 0; l < e.data.length; l++) {
                            let a = [];
                            for (let o = 0; o < e.data[l].length; o++) {
                                let s = e.data[l][o]
                                    , u = s;
                                typeOf(s) === "object" && (u = s.v),
                                    u == null && (n === "number" ? u = 0 : n === "text" && (u = "")),
                                    a.push(u)
                            }
                            t.push(a)
                        }
                    else {
                        let l = []
                            , a = e.data.v ?? (typeof e.data === "number" || !isNaN(Number(e.data)) ? e.data : undefined);
                        isRealNull(a) && (n == "number" ? a = 0 : n == "text" && (a = "")),
                            l.push(n == "number" && a == "" ? '0' : a ),
                            t.push(l)
                    }
                    return t
                },
                getCellDataDyadicArr_v1: function (e, n, rowLimit) {
                    let t = [];

                    // NEW: rowLimit clamp
                    let maxRow = null;
                    if (typeof rowLimit === "number" && rowLimit >= 0) {
                        maxRow = rowLimit;
                    }

                    if (e.data == null) {
                        let l = [];
                        n == "number" ? l.push(0) : n == "text" && l.push("");
                        t.push(l);
                    }
                    else if (typeOf(e.data) == "array") {

                        // NEW: limit rows copied
                        let end = e.data.length - 1;
                        if (maxRow != null && maxRow < end) end = maxRow;

                        for (let r = 0; r <= end; r++) {
                            let a = [];
                            for (let c = 0; c < e.data[r].length; c++) {
                                let cell = e.data[r][c];
                                let v = cell;

                                // cell object format → extract value
                                if (typeOf(cell) === "object") v = cell.v;

                                if (v == null)
                                    v = (n === "number" ? 0 : "");

                                a.push(v);
                            }
                            t.push(a);
                        }
                    }
                    else {
                        let row = [];
                        let v = e.data.v;
                        if (isRealNull(v)) v = (n === "number" ? 0 : "");
                        row.push(v);
                        t.push(row);
                    }

                    return t;
                },
                getDataArr: function (e, n) {
                    let t = [];
                    if (n == null && (n = !1),
                        typeOf(e[0]) == "array")
                        for (let l = 0; l < e.length; l++)
                            for (let a = 0; a < e[l].length; a++)
                                n && !isRealNumber(e[l][a]) || t.push(e[l][a]);
                    else
                        for (let l = 0; l < e.length; l++)
                            n && !isRealNumber(e[l]) || t.push(e[l]);
                    return t
                },
                getDataDyadicArr: function (e) {
                    let n = [];
                    if (typeOf(e[0]) == "array")
                        for (let t = 0; t < e.length; t++) {
                            let l = [];
                            for (let a = 0; a < e[t].length; a++)
                                l.push(e[t][a]);
                            n.push(l)
                        }
                    else {
                        let t = [];
                        for (let l = 0; l < e.length; l++)
                            t.push(e[l]);
                        n.push(t)
                    }
                    return n
                },
                isDyadicArr: function (e) {
                    let n = !0;
                    if (e.length > 1) {
                        let t = e[0].length;
                        for (let l = 1; l < e.length; l++)
                            if (e[l].length != t) {
                                n = !1;
                                break
                            }
                    }
                    return n
                },
                getFirstValue: function (e, n) {
                    let t = this;
                    n == null && (n = "number");
                    let l;
                    if (typeOf(e) == "array")
                        if (typeOf(e[0]) == "array") {
                            if (!t.isDyadicArr(e))
                                return xn.v;
                            l = e[0][0]
                        } else
                            l = e[0];
                    else if (typeOf(e) == "object" && e.startCell != null)
                        if (e.data == null)
                            n == "number" ? l = 0 : n == "text" && (l = "");
			else if (typeof e.data !== "object")
                            l = n === "number" ? Number(e.data) : (n === "text" ? String(e.data) : e.data);
                        else {
                            let a = window.luckysheetCurrentRow
                                , o = window.luckysheetCurrentColumn;
                            if (e.rowl == 1 && e.coll == 1)
                                l = e.data,
                                    l == null || isRealNull(l.v) ? n == "number" ? l = 0 : n == "text" && (l = "") : l = l.v;
                            else if (e.data[0][0].mc != null && e.data[0][0].mc.rs == e.rowl && e.data[0][0].mc.cs == e.coll)
                                l = e.data[0][0],
                                    l == null || isRealNull(l.v) ? n == "number" ? l = 0 : n == "text" && (l = "") : l = l.v;
                            else if (e.rowl == 1 || e.coll == 1) {
                                let s = formula.getcellrange(e.startCell)
                                    , u = s.row[0]
                                    , d = u + e.rowl - 1
                                    , f = s.column[0]
                                    , m = f + e.coll - 1;
                                if (e.rowl == 1) {
                                    if (o < f || o > m)
                                        return xn.v;
                                    l = e.data[0][o - f]
                                } else if (e.coll == 1) {
                                    if (a < u || a > d)
                                        return xn.v;
                                    l = e.data[a - u][0]
                                }
                                l == null || isRealNull(l.v) || l.mc != null ? n == "number" ? l = 0 : n == "text" && (l = "") : l = l.v
                            } else
                                return xn.v
                        }
                    else
                        l = e;
                    return l
                },
                getCellBoolen: function (e) {
                    let t = this.getFirstValue(e);
                    if (isErrorValue(t))
                        return t;
                    if (typeOf(t) != "boolean")
                        if (typeOf(t) == "string" && (t.toLowerCase() == "true" || t.toLowerCase() == "false"))
                            t.toLowerCase() == "true" ? t = !0 : t.toLowerCase() == "false" && (t = !1);
                        else if (isRealNumber(t))
                            t = parseFloat(t),
                                t = t != 0;
                        else
                            return xn.v;
                    return t
                },
                getCellDate: function (e) {
                    let n = this, t;
                    if (typeOf(e) == "array")
                        if (typeOf(e[0]) == "array") {
                            if (!n.isDyadicArr(e))
                                return xn.v;
                            t = e[0][0]
                        } else
                            t = e[0];
                    else if (typeOf(e) == "object" && e.startCell != null) {
                        if (e.data == null || typeOf(e.data) == "array" || isRealNull(e.data.v))
                            return xn.v;
                        t = e.data.v,
                            e.data.ct != null && e.data.ct.t == "d" && (t = mt("YYYY-MM-DD h:mm:ss", t))
                    } else
                        t = e;
                    // (custom fix) A date that arrives as a plain serial number (TODAY(), a literal,
                    // a cell without a date format) used to be handed on as-is and then read as
                    // milliseconds since 1970. Turn it into the same kind of date text a
                    // date-formatted cell produces.
                    // numeric text ("4", "46341") is a serial number too; the date library would
                    // otherwise read "4" as the year 4
                    typeof t == "string" && /^\s*[+-]?(\d+\.?\d*|\.\d+)\s*$/.test(t) && (t = parseFloat(t));
                    typeof t == "number" && t === t && t > -657435 && t < 2958466 && (t = this.serialToDateText(t));
                    if (typeof t == "string") {
                        // time-only text ("13:45", "1:45:00 pm") has no date part for the date library
                        let tm = /^\s*(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(am|pm)?\s*$/i.exec(t);
                        if (tm) {
                            let hh = +tm[1], ap = (tm[4] || "").toLowerCase();
                            ap == "pm" && hh < 12 && (hh += 12);
                            ap == "am" && hh == 12 && (hh = 0);
                            hh < 24 && +tm[2] < 60 && (t = "1899-12-30 " + (hh < 10 ? "0" : "") + hh + ":" + tm[2] + ":" + (tm[3] || "00"))
                        }
                    }
                    return t
                },
                // Excel serial number -> "YYYY-MM-DD HH:mm:ss" (wall-clock, no time-zone shift)
                serialToDateText: function (serial) {
                    let d = new Date(Date.UTC(1899, 11, 30) + Math.round(serial * 86400000))
                        , p2 = function (x) { return (x < 10 ? "0" : "") + x };
                    return d.getUTCFullYear() + "-" + p2(d.getUTCMonth() + 1) + "-" + p2(d.getUTCDate()) + " " + p2(d.getUTCHours()) + ":" + p2(d.getUTCMinutes()) + ":" + p2(d.getUTCSeconds())
                },
                getCellrangeDate: function (e) {
                    let n = this
                        , t = [];
                    if (typeOf(e) == "array") {
                        if (typeOf(e[0]) == "array" && !n.isDyadicArr(e))
                            return xn.v;
                        t = t.concat(n.getDataArr(e, !1))
                    } else if (typeOf(e) == "object" && e.startCell != null)
                        if (e.data == null)
                            t.push(0);
                        else if (typeOf(e.data) == "array")
                            for (let l = 0; l < e.data.length; l++)
                                for (let a = 0; a < e.data[l].length; a++)
                                    if (e.data[l][a] != null && !isRealNull(e.data[l][a].v)) {
                                        let o = e.data[l][a].v;
                                        e.data[l][a].ct != null && e.data[l][a].ct.t == "d" && (o = mt("YYYY-MM-DD h:mm:ss", o)),
                                            t.push(o)
                                    } else
                                        t.push(0);
                        else {
                            let l = e.data.v;
                            e.data.ct != null && e.data.ct.t == "d" && (l = mt("YYYY-MM-DD h:mm:ss", l)),
                                t.push(l)
                        }
                    else
                        t.push(e);
                    return t
                },
                getRegExpStr: function (e) {
                    return e.replace("~*", "\\*").replace("~?", "\\?").replace(".", "\\.").replace("*", ".*").replace("?", ".")
                },
                factorial: function (e) {
                    return e == 0 || e == 1 ? 1 : e * this.factorial(e - 1)
                },
                factorialDouble: function (e) {
                    return e <= 0 ? 1 : e * this.factorialDouble(e - 2)
                },
                variance: function (e) {
                    let n = 0
                        , t = 0;
                    for (let o = 0; o < e.length; o++)
                        n += e[o],
                            t++;
                    let l = n / t
                        , a = 0;
                    for (let o = 0; o < e.length; o++) {
                        let s = e[o];
                        a += (s - l) * (s - l)
                    }
                    return a / t
                },
                variance_s: function (e) {
                    let n = 0
                        , t = 0;
                    for (let o = 0; o < e.length; o++)
                        n += e[o],
                            t++;
                    let l = n / t
                        , a = 0;
                    for (let o = 0; o < e.length; o++) {
                        let s = e[o];
                        a += (s - l) * (s - l)
                    }
                    return a / (t - 1)
                },
                standardDeviation: function (e) {
                    let n = 0
                        , t = 0;
                    for (let o = 0; o < e.length; o++)
                        n += e[o],
                            t++;
                    let l = n / t
                        , a = 0;
                    for (let o = 0; o < e.length; o++) {
                        let s = e[o];
                        a += (s - l) * (s - l)
                    }
                    return Math.sqrt(a / t)
                },
                standardDeviation_s: function (e) {
                    let n = 0
                        , t = 0;
                    for (let o = 0; o < e.length; o++)
                        n += e[o],
                            t++;
                    let l = n / t
                        , a = 0;
                    for (let o = 0; o < e.length; o++) {
                        let s = e[o];
                        a += (s - l) * (s - l)
                    }
                    return Math.sqrt(a / (t - 1))
                },
                isLeapYear: function (e) {
                    return new Date(e, 1, 29).getMonth() === 1
                },
                feb29Between: function (e, n) {
                    let t = this
                        , l = (0,
                            yr.default)(e).year()
                        , a = (0,
                            yr.default)().set({
                                year: l,
                                month: 2,
                                date: 1
                            });
                    if (t.isLeapYear(l) && (0,
                        yr.default)(e) < (0,
                            yr.default)(a) && (0,
                                yr.default)(n) >= (0,
                                    yr.default)(a))
                        return !0;
                    let o = (0,
                        yr.default)(n).year()
                        , s = (0,
                            yr.default)().set({
                                year: o,
                                month: 2,
                                date: 1
                            });
                    return t.isLeapYear(o) && (0,
                        yr.default)(n) >= (0,
                            yr.default)(s) && (0,
                                yr.default)(e) < (0,
                                    yr.default)(s)
                },
                findResultIndex: function (e, n) {
                    let t = {};
                    for (let o = 1; o < e[0].length; ++o)
                        t[o] = !0;
                    let l = n[0].length;
                    for (i = 1; i < n.length; ++i)
                        n[i].length > l && (l = n[i].length);
                    for (let o = 1; o < e.length; ++o)
                        for (let s = 1; s < e[o].length; ++s) {
                            let u = !1
                                , d = !1;
                            for (let f = 0; f < n.length; ++f) {
                                let m = n[f];
                                if (m.length < l)
                                    continue;
                                let g = m[0];
                                if (e[o][0] === g) {
                                    d = !0;
                                    for (let y = 1; y < m.length; ++y)
                                        u = u || new Function("return " + e[o][s] + m[y])()
                                }
                            }
                            d && (t[s] = t[s] && u)
                        }
                    let a = [];
                    for (let o = 0; o < e[0].length; ++o)
                        t[o] && a.push(o - 1);
                    return a
                },
                findField: function (e, n) {
                    let t = null;
                    for (let l = 0; l < e.length; l++)
                        if (e[l][0] == n) {
                            t = l;
                            break
                        }
                    return t == null ? xn.v : t
                },
                rest: function (e, n) {
                    return n = n || 1,
                        !e || typeof e.slice != "function" ? e : e.slice(n)
                },
                compact: function (e) {
                    if (!e)
                        return e;
                    let n = [];
                    for (let t = 0; t < e.length; ++t)
                        !e[t] || n.push(e[t]);
                    return n
                }
            },
            funcMethods = xp
    }
    );

export { funcMethods, Ni };
