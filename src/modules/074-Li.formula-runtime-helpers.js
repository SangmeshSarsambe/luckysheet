import { lazyInit, Ml } from "./000-runtime-header.js";
import { lsState } from "../engine/state.js";
import { Ze, store } from "./002-Ze.store.js";
import { isRealNumber, isErrorValue, errorCodes, Mt } from "./003-Mt.js";
import { Et, getAllSheets, sheetPosition, rangeToAddress } from "./013-Et.store-getters.js";
import { Yt, getRangeData } from "./030-Yt.js";
import { na } from "./037-na.js";
import { Al, generateCellValue } from "./038-Al.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { funcMethods, Ni } from "./072-Ni.js";
import { $o, bc } from "./073-bc.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { typeOf, columnLettersToIndex, ht } from "./099-ht.js";

    function compareWith() {
        let e = arguments[1], n = arguments[0], t;
        typeOf(n) == "object" && n.startCell != null ? (e == "&" ? t = funcMethods.getCellDataDyadicArr(n, "text") : t = funcMethods.getCellDataDyadicArr(n, "number"),
            t.length == 1 && t[0].length == 1 && (t = t[0][0])) : t = n;
        let l = arguments[2], a;
        if (typeOf(l) == "object" && l.startCell != null ? (e == "&" ? a = funcMethods.getCellDataDyadicArr(l, "text") : a = funcMethods.getCellDataDyadicArr(l, "number"),
            a.length == 1 && a[0].length == 1 && (a = a[0][0])) : a = l,
            isErrorValue(t))
            return t;
        if (isErrorValue(a))
            return a;
        if (typeOf(t) == "array" && typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
            return errorCodes.v;
        if (typeOf(a) == "array" && typeOf(a[0]) == "array" && !funcMethods.isDyadicArr(a))
            return errorCodes.v;
        // (custom fix) DATE(), NOW() and friends hand back date text such as "2026-11-15".
        // Arithmetic on it ("DATE(...) - A1") and comparisons against a number used to fail
        // or compare text with a number. Treat such text as the date's serial number there.
        if (typeof t == "string" || typeof a == "string") {
            let _arith = e == "+" || e == "-" || e == "*" || e == "/"
                , _cmp = e == "=" || e == "==" || e == "<>" || e == "!=" || e == ">" || e == "<" || e == ">=" || e == "<=";
            if (_arith || _cmp) {
                typeof t == "string" && (_arith || typeof a == "number") && (t = lsDateTextToSerial(t));
                typeof a == "string" && (_arith || typeof t == "number") && (a = lsDateTextToSerial(a))
            }
        }
        if (e == "<>" && (e = "!="),
            e == "=" && (e = "=="),
            t == null && a == null)
            return "#INVERSE!";
        if (t == "#INVERSE!")
            t = 0,
                e == "-" ? e = "+" : e == "+" && (e = "-");
        else if (e == "-" && t == null)
            t = 0;
        else if (e == "/" && (a == 0 || a == null))
            return errorCodes.d;
        function o(u, d, f) {
            if (isRealNumber(u) && (u = parseFloat(u)),
                isRealNumber(f) && (f = parseFloat(f)),
                d == "==")
                return u == f;
            if (d == "!=")
                return u != f;
            if (d == ">=")
                return u >= f;
            if (d == "<=")
                return u <= f;
            if (d == ">")
                return u > f;
            if (d == "<")
                return u < f
        }
        function s(u) {
            return u == null ? u : u.toString().toLowerCase() == "true" ? 1 : u.toString().toLowerCase() == "false" ? 0 : u
        }
        if (e == "*")
            if (typeOf(t) == "array" && typeOf(a) == "array") {
                let u = [];
                if (typeOf(t[0]) == "array" && typeOf(a[0]) == "array")
                    if (t.length == a.length && t[0].length == a[0].length)
                        for (let d = 0; d < t.length; d++) {
                            let f = [];
                            for (let m = 0; m < t[d].length; m++) {
                                t[d][m] = s(t[d][m]),
                                    a[d][m] = s(a[d][m]);
                                let g;
                                isRealNumber(t[d][m]) && isRealNumber(a[d][m]) ? g = preciseCalc(t[d][m], e, a[d][m]) : g = errorCodes.v,
                                    f.push(g)
                            }
                            u.push(f)
                        }
                    else if (t[0].length == a.length) {
                        let d = t.length
                            , f = a[0].length;
                        for (let m = 0; m < d; m++) {
                            let g = [];
                            for (let y = 0; y < f; y++) {
                                let v = 0;
                                for (let k = 0; k < t[0].length; k++)
                                    t[m][k] = s(t[m][k]),
                                        a[k][y] = s(a[k][y]),
                                        isRealNumber(t[m][k]) && isRealNumber(a[k][y]) ? v += preciseCalc(t[m][k], e, a[k][y]) : v += errorCodes.v;
                                v.toString() == "NaN" && (v = errorCodes.v),
                                    g.push(v)
                            }
                            u.push(g)
                        }
                    } else if (t.length == a[0].length) {
                        let d = a.length
                            , f = t[0].length;
                        for (let m = 0; m < d; m++) {
                            let g = [];
                            for (let y = 0; y < f; y++) {
                                let v = 0;
                                for (let k = 0; k < a[0].length; k++)
                                    t[k][y] = s(t[k][y]),
                                        a[m][k] = s(a[m][k]),
                                        isRealNumber(a[m][k]) && isRealNumber(t[k][y]) ? v += preciseCalc(t[k][y], e, a[m][k]) : v += errorCodes.v;
                                v.toString() == "NaN" && (v = errorCodes.v),
                                    g.push(v)
                            }
                            u.push(g)
                        }
                    } else
                        return errorCodes.na;
                else if (typeOf(t[0]) == "array")
                    if (t[0].length == a.length)
                        for (let d = 0; d < t.length; d++) {
                            let f = [];
                            for (let m = 0; m < t[d].length; m++) {
                                t[d][m] = s(t[d][m]),
                                    a[m] = s(a[m]);
                                let g;
                                isRealNumber(t[d][m]) && isRealNumber(a[m]) ? g = preciseCalc(t[d][m], e, a[m]) : g = errorCodes.v,
                                    f.push(g)
                            }
                            u.push(f)
                        }
                    else if (t[0].length == 1) {
                        let d = t.length
                            , f = a.length;
                        for (let m = 0; m < d; m++) {
                            let g = [];
                            for (let y = 0; y < f; y++) {
                                t[m][0] = s(t[m][0]),
                                    a[y] = s(a[y]);
                                let v;
                                isRealNumber(t[m][0]) && isRealNumber(a[y]) ? v = preciseCalc(t[m][0], e, a[y]) : v = errorCodes.v,
                                    g.push(v)
                            }
                            u.push(g)
                        }
                    } else
                        return errorCodes.na;
                else if (typeOf(a[0]) == "array")
                    if (a[0].length == t.length)
                        for (let d = 0; d < a.length; d++) {
                            let f = [];
                            for (let m = 0; m < a[d].length; m++) {
                                t[m] = s(t[m]),
                                    a[d][m] = s(a[d][m]);
                                let g;
                                isRealNumber(t[m]) && isRealNumber(a[d][m]) ? g = preciseCalc(t[m], e, a[d][m]) : g = errorCodes.v,
                                    f.push(g)
                            }
                            u.push(f)
                        }
                    else if (a[0].length == 1) {
                        let d = a.length
                            , f = t.length;
                        for (let m = 0; m < d; m++) {
                            let g = [];
                            for (let y = 0; y < f; y++) {
                                t[y] = s(t[y]),
                                    a[m][0] = s(a[m][0]);
                                let v;
                                isRealNumber(t[y]) && isRealNumber(a[m][0]) ? v = preciseCalc(t[y], e, a[m][0]) : v = errorCodes.v,
                                    g.push(v)
                            }
                            u.push(g)
                        }
                    } else
                        return errorCodes.na;
                else {
                    if (t.length != a.length)
                        return errorCodes.na;
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]),
                            a[d] = s(a[d]);
                        let f;
                        isRealNumber(t[d]) && isRealNumber(a[d]) ? f = preciseCalc(t[d], e, a[d]) : f = errorCodes.v,
                            u.push(f)
                    }
                }
                return u
            } else if (typeOf(t) == "array") {
                a = s(a);
                let u = [];
                if (typeOf(t[0]) == "array")
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]);
                            let g;
                            isRealNumber(t[d][m]) && isRealNumber(a) ? g = preciseCalc(t[d][m], e, a) : g = errorCodes.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]);
                        let f;
                        isRealNumber(t[d]) && isRealNumber(a) ? f = preciseCalc(t[d], e, a) : f = errorCodes.v,
                            u.push(f)
                    }
                return u
            } else if (typeOf(a) == "array") {
                t = s(t);
                let u = [];
                if (typeOf(a[0]) == "array")
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++) {
                            a[d][m] = s(a[d][m]);
                            let g;
                            isRealNumber(t) && isRealNumber(a[d][m]) ? g = preciseCalc(t, e, a[d][m]) : g = errorCodes.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < a.length; d++) {
                        a[d] = s(a[d]);
                        let f;
                        isRealNumber(t) && isRealNumber(a[d]) ? f = preciseCalc(t, e, a[d]) : f = errorCodes.v,
                            u.push(f)
                    }
                return u
            } else {
                t = s(t),
                    a = s(a);
                let u;
                return isRealNumber(t) && isRealNumber(a) ? u = preciseCalc(t, e, a) : u = errorCodes.v,
                    u
            }
        else if (e == "/")
            if (typeOf(t) == "array" && typeOf(a) == "array") {
                let u = [];
                if (typeOf(t[0]) == "array" && typeOf(a[0]) == "array")
                    if (t.length == a.length && t[0].length == a[0].length)
                        for (let d = 0; d < t.length; d++) {
                            let f = [];
                            for (let m = 0; m < t[d].length; m++) {
                                t[d][m] = s(t[d][m]),
                                    a[d][m] = s(a[d][m]);
                                let g;
                                isRealNumber(t[d][m]) && isRealNumber(a[d][m]) ? parseFloat(a[d][m]) == 0 ? g = errorCodes.d : g = preciseCalc(t[d][m], e, a[d][m]) : g = errorCodes.v,
                                    f.push(g)
                            }
                            u.push(f)
                        }
                    else if (t[0].length == a.length) {
                        let d = $o(a)
                            , f = t.length
                            , m = d[0].length;
                        for (let g = 0; g < f; g++) {
                            let y = [];
                            for (let v = 0; v < m; v++) {
                                let k = 0;
                                for (let b = 0; b < t[0].length; b++)
                                    t[g][b] = s(t[g][b]),
                                        d[b][v] = s(d[b][v]),
                                        isRealNumber(t[g][b]) && isRealNumber(d[b][v]) ? k += preciseCalc(t[g][b], "*", d[b][v]) : k += errorCodes.v;
                                k.toString() == "NaN" && (k = errorCodes.v),
                                    y.push(k)
                            }
                            u.push(y)
                        }
                    } else
                        return errorCodes.na;
                else if (typeOf(t[0]) == "array")
                    if (t[0].length == a.length)
                        for (let d = 0; d < t.length; d++) {
                            let f = [];
                            for (let m = 0; m < t[d].length; m++) {
                                t[d][m] = s(t[d][m]),
                                    a[m] = s(a[m]);
                                let g;
                                isRealNumber(t[d][m]) && isRealNumber(a[m]) ? parseFloat(a[m]) == 0 ? g = errorCodes.d : g = preciseCalc(t[d][m], e, a[m]) : g = errorCodes.v,
                                    f.push(g)
                            }
                            u.push(f)
                        }
                    else if (t[0].length == 1) {
                        let d = t.length
                            , f = a.length;
                        for (let m = 0; m < d; m++) {
                            let g = [];
                            for (let y = 0; y < f; y++) {
                                t[m][0] = s(t[m][0]),
                                    a[y] = s(a[y]);
                                let v;
                                isRealNumber(t[m][0]) && isRealNumber(a[y]) ? parseFloat(a[y]) == 0 ? v = errorCodes.d : v = preciseCalc(t[m][0], e, a[y]) : v = errorCodes.v,
                                    g.push(v)
                            }
                            u.push(g)
                        }
                    } else
                        return errorCodes.na;
                else if (typeOf(a[0]) == "array")
                    if (a[0].length == t.length)
                        for (let d = 0; d < a.length; d++) {
                            let f = [];
                            for (let m = 0; m < a[d].length; m++) {
                                t[m] = s(t[m]),
                                    a[d][m] = s(a[d][m]);
                                let g;
                                isRealNumber(t[m]) && isRealNumber(a[d][m]) ? parseFloat(a[d][m]) == 0 ? g = errorCodes.d : g = preciseCalc(t[m], e, a[d][m]) : g = errorCodes.v,
                                    f.push(g)
                            }
                            u.push(f)
                        }
                    else if (a[0].length == 1) {
                        let d = a.length
                            , f = t.length;
                        for (let m = 0; m < d; m++) {
                            let g = [];
                            for (let y = 0; y < f; y++) {
                                t[y] = s(t[y]),
                                    a[m][0] = s(a[m][0]);
                                let v;
                                isRealNumber(t[y]) && isRealNumber(a[m][0]) ? parseFloat(a[m][0]) == 0 ? v = errorCodes.d : v = preciseCalc(t[y], e, a[m][0]) : v = errorCodes.v,
                                    g.push(v)
                            }
                            u.push(g)
                        }
                    } else
                        return errorCodes.na;
                else {
                    if (t.length != a.length)
                        return errorCodes.na;
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]),
                            a[d] = s(a[d]);
                        let f;
                        isRealNumber(t[d]) && isRealNumber(a[d]) ? parseFloat(a[d]) == 0 ? f = errorCodes.d : f = preciseCalc(t[d], e, a[d]) : f = errorCodes.v,
                            u.push(f)
                    }
                }
                return u
            } else if (typeOf(t) == "array") {
                a = s(a);
                let u = [];
                if (typeOf(t[0]) == "array")
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]);
                            let g;
                            isRealNumber(t[d][m]) && isRealNumber(a) ? parseFloat(a) == 0 ? g = errorCodes.d : g = preciseCalc(t[d][m], e, a) : g = errorCodes.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]);
                        let f;
                        isRealNumber(t[d]) && isRealNumber(a) ? parseFloat(a) == 0 ? f = errorCodes.d : f = preciseCalc(t[d], e, a) : f = errorCodes.v,
                            u.push(f)
                    }
                return u
            } else if (typeOf(a) == "array") {
                t = s(t);
                let u = [];
                if (typeOf(a[0]) == "array")
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++) {
                            a[d][m] = s(a[d][m]);
                            let g;
                            isRealNumber(t) && isRealNumber(a[d][m]) ? parseFloat(a[d][m]) == 0 ? g = errorCodes.d : g = preciseCalc(t, e, a[d][m]) : g = errorCodes.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < a.length; d++) {
                        a[d] = s(a[d]);
                        let f;
                        isRealNumber(t) && isRealNumber(a[d]) ? parseFloat(a[d]) == 0 ? f = errorCodes.d : f = preciseCalc(t, e, a[d]) : f = errorCodes.v,
                            u.push(f)
                    }
                return u
            } else {
                t = s(t),
                    a = s(a);
                let u;
                return isRealNumber(t) && isRealNumber(a) ? parseFloat(a) == 0 ? u = errorCodes.d : u = preciseCalc(t, e, a) : u = errorCodes.v,
                    u
            }
        else if (e == "+" || e == "-" || e == "%")
            if (typeOf(t) == "array" && typeOf(a) == "array") {
                let u = [];
                if (typeOf(t[0]) == "array" && typeOf(a[0]) == "array") {
                    if (t.length != a.length && t[0].length != a[0].length)
                        return errorCodes.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]),
                                a[d][m] = s(a[d][m]);
                            let g;
                            isRealNumber(t[d][m]) && isRealNumber(a[d][m]) ? e == "%" && parseFloat(a[d][m]) == 0 ? g = errorCodes.d : g = preciseCalc(t[d][m], e, a[d][m]) : g = errorCodes.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                } else if (typeOf(t[0]) == "array") {
                    if (t[0].length != a.length)
                        return errorCodes.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]),
                                a[m] = s(a[m]);
                            let g;
                            isRealNumber(t[d][m]) && isRealNumber(a[m]) ? e == "%" && parseFloat(a[m]) == 0 ? g = errorCodes.d : g = preciseCalc(t[d][m], e, a[m]) : g = errorCodes.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                } else if (typeOf(a[0]) == "array") {
                    if (a[0].length != t.length)
                        return errorCodes.na;
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++) {
                            t[m] = s(t[m]),
                                a[d][m] = s(a[d][m]);
                            let g;
                            isRealNumber(t[m]) && isRealNumber(a[d][m]) ? e == "%" && parseFloat(a[d][m]) == 0 ? g = errorCodes.d : g = preciseCalc(t[m], e, a[d][m]) : g = errorCodes.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                } else {
                    if (t.length != a.length)
                        return errorCodes.na;
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]),
                            a[d] = s(a[d]);
                        let f;
                        isRealNumber(t[d]) && isRealNumber(a[d]) ? e == "%" && parseFloat(a[d]) == 0 ? f = errorCodes.d : f = preciseCalc(t[d], e, a[d]) : f = errorCodes.v,
                            u.push(f)
                    }
                }
                return u
            } else if (typeOf(t) == "array") {
                a = s(a);
                let u = [];
                if (typeOf(t[0]) == "array")
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]);
                            let g;
                            isRealNumber(t[d][m]) && isRealNumber(a) ? e == "%" && parseFloat(a) == 0 ? g = errorCodes.d : g = preciseCalc(t[d][m], e, a) : g = errorCodes.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]);
                        let f;
                        isRealNumber(t[d]) && isRealNumber(a) ? e == "%" && parseFloat(a) == 0 ? f = errorCodes.d : f = preciseCalc(t[d], e, a) : f = errorCodes.v,
                            u.push(f)
                    }
                return u
            } else if (typeOf(a) == "array") {
                t = s(t);
                let u = [];
                if (typeOf(a[0]) == "array")
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++) {
                            a[d][m] = s(a[d][m]);
                            let g;
                            isRealNumber(t) && isRealNumber(a[d][m]) ? e == "%" && parseFloat(a[d][m]) == 0 ? g = errorCodes.d : g = preciseCalc(t, e, a[d][m]) : g = errorCodes.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < a.length; d++) {
                        a[d] = s(a[d]);
                        let f;
                        isRealNumber(t) && isRealNumber(a[d]) ? e == "%" && parseFloat(a[d]) == 0 ? f = errorCodes.d : f = preciseCalc(t, e, a[d]) : f = errorCodes.v,
                            u.push(f)
                    }
                return u
            } else {
                t = s(t),
                    a = s(a);
                let u;
                return isRealNumber(t) && isRealNumber(a) ? e == "%" && parseFloat(a) == 0 ? u = errorCodes.d : u = preciseCalc(t, e, a) : u = errorCodes.v,
                    u
            }
        else if (e == "==" || e == "!=" || e == ">=" || e == "<=" || e == ">" || e == "<")
            if (typeOf(t) == "array" && typeOf(a) == "array") {
                let u = [];
                if (typeOf(t[0]) == "array" && typeOf(a[0]) == "array") {
                    if (t.length != a.length && t[0].length != a[0].length)
                        return errorCodes.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            let g = o(t[d][m], e, a[d][m]);
                            f.push(g)
                        }
                        u.push(f)
                    }
                } else if (typeOf(t[0]) == "array") {
                    if (t[0].length != a.length)
                        return errorCodes.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            let g = o(t[d][m], e, a[m]);
                            f.push(g)
                        }
                        u.push(f)
                    }
                } else if (typeOf(a[0]) == "array") {
                    if (a[0].length != t.length)
                        return errorCodes.na;
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++) {
                            let g = o(t[m], e, a[d][m]);
                            f.push(g)
                        }
                        u.push(f)
                    }
                } else {
                    if (t.length != a.length)
                        return errorCodes.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = o(t[d], e, a[d]);
                        u.push(f)
                    }
                }
                return u
            } else if (typeOf(t) == "array") {
                let u = [];
                if (typeOf(t[0]) == "array")
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            let g = o(t[d][m], e, a);
                            f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < t.length; d++) {
                        let f = o(t[d], e, a);
                        u.push(f)
                    }
                return u
            } else if (typeOf(a) == "array") {
                let u = [];
                if (typeOf(a[0]) == "array")
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++) {
                            let g = o(t, e, a[d][m]);
                            f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < a.length; d++) {
                        let f = o(t, e, a[d]);
                        u.push(f)
                    }
                return u
            } else
                return o(t, e, a);
        else if (e == "&")
            if (typeOf(t) == "array" && typeOf(a) == "array") {
                let u = [];
                if (typeOf(t[0]) == "array" && typeOf(a[0]) == "array") {
                    if (t.length != a.length && t[0].length != a[0].length)
                        return errorCodes.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++)
                            f.push(t[d][m] + "" + a[d][m]);
                        u.push(f)
                    }
                } else if (typeOf(t[0]) == "array") {
                    if (t[0].length != a.length)
                        return errorCodes.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++)
                            f.push(t[d][m] + "" + a[m]);
                        u.push(f)
                    }
                } else if (typeOf(a[0]) == "array") {
                    if (a[0].length != t.length)
                        return errorCodes.na;
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++)
                            f.push(t[m] + "" + a[d][m]);
                        u.push(f)
                    }
                } else {
                    if (t.length != a.length)
                        return errorCodes.na;
                    for (let d = 0; d < t.length; d++)
                        u.push(t[d] + "" + a[d])
                }
                return u
            } else if (typeOf(t) == "array") {
                let u = [];
                if (typeOf(t[0]) == "array")
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++)
                            f.push(t[d][m] + "" + a);
                        u.push(f)
                    }
                else
                    for (let d = 0; d < t.length; d++)
                        u.push(t[d] + "" + a);
                return u
            } else if (typeOf(a) == "array") {
                let u = [];
                if (typeOf(a[0]) == "array")
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++)
                            f.push(t + "" + a[d][m]);
                        u.push(f)
                    }
                else
                    for (let d = 0; d < a.length; d++)
                        u.push(t + "" + a[d]);
                return u
            } else
                return t + "" + a;
        else if (e == "^")
            if (typeOf(t) == "array" && typeOf(a) == "array") {
                let u = [];
                if (typeOf(t[0]) == "array" && typeOf(a[0]) == "array") {
                    if (t.length != a.length && t[0].length != a[0].length)
                        return errorCodes.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]),
                                a[d][m] = s(a[d][m]);
                            let g;
                            isRealNumber(t[d][m]) && isRealNumber(a[d][m]) ? g = Math.pow(parseFloat(t[d][m]), parseFloat(a[d][m])) : g = errorCodes.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                } else if (typeOf(t[0]) == "array") {
                    if (t[0].length != a.length)
                        return errorCodes.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]),
                                a[m] = s(a[m]);
                            let g;
                            isRealNumber(t[d][m]) && isRealNumber(a[m]) ? g = Math.pow(parseFloat(t[d][m]), parseFloat(a[m])) : g = errorCodes.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                } else if (typeOf(a[0]) == "array") {
                    if (a[0].length != t.length)
                        return errorCodes.na;
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++) {
                            t[m] = s(t[m]),
                                a[d][m] = s(a[d][m]);
                            let g;
                            isRealNumber(t[m]) && isRealNumber(a[d][m]) ? g = Math.pow(parseFloat(t[m]), parseFloat(a[d][m])) : g = errorCodes.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                } else {
                    if (t.length != a.length)
                        return errorCodes.na;
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]),
                            a[d] = s(a[d]);
                        let f;
                        isRealNumber(t[d]) && isRealNumber(a[d]) ? f = Math.pow(parseFloat(t[d]), parseFloat(a[d])) : f = errorCodes.v,
                            u.push(f)
                    }
                }
                return u
            } else if (typeOf(t) == "array") {
                a = s(a);
                let u = [];
                if (typeOf(t[0]) == "array")
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]);
                            let g;
                            isRealNumber(t[d][m]) && isRealNumber(a) ? g = Math.pow(parseFloat(t[d][m]), parseFloat(a)) : g = errorCodes.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]);
                        let f;
                        isRealNumber(t[d]) && isRealNumber(a) ? f = Math.pow(parseFloat(t[d]), parseFloat(a)) : f = errorCodes.v,
                            u.push(f)
                    }
                return u
            } else if (typeOf(a) == "array") {
                t = s(t);
                let u = [];
                if (typeOf(a[0]) == "array")
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++) {
                            a[d][m] = s(a[d][m]);
                            let g;
                            isRealNumber(t) && isRealNumber(a[d][m]) ? g = Math.pow(parseFloat(t), parseFloat(a[d][m])) : g = errorCodes.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < a.length; d++) {
                        a[d] = s(a[d]);
                        let f;
                        isRealNumber(t) && isRealNumber(a[d]) ? f = Math.pow(parseFloat(t), parseFloat(a[d])) : f = errorCodes.v,
                            u.push(f)
                    }
                return u
            } else {
                t = s(t),
                    a = s(a);
                let u;
                return isRealNumber(t) && isRealNumber(a) ? u = Math.pow(parseFloat(t), parseFloat(a)) : u = errorCodes.v,
                    u
            }
    }
    // (custom) "2026-11-15" or "2026-11-15 13:45[:10]" -> Excel serial number (wall-clock,
    // no time-zone shift). Anything else is returned unchanged.
    function lsDateTextToSerial(text) {
        let m = /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?$/.exec(text);
        if (!m) {
            // time only: "13:45", "1:45:00 pm" -> fraction of a day
            let tm = /^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(am|pm)?$/i.exec(text);
            if (!tm)
                return text;
            let hh = +tm[1], ap = (tm[4] || "").toLowerCase();
            ap == "pm" && hh < 12 && (hh += 12);
            ap == "am" && hh == 12 && (hh = 0);
            if (hh > 23 || +tm[2] > 59 || +(tm[3] || 0) > 59)
                return text;
            return (hh * 3600 + +tm[2] * 60 + +(tm[3] || 0)) / 86400
        }
        let mo = +m[2], d = +m[3], h = +(m[4] || 0), mi = +(m[5] || 0), s = +(m[6] || 0);
        if (mo < 1 || mo > 12 || d < 1 || d > 31 || h > 23 || mi > 59 || s > 59)
            return text;
        return (Date.UTC(+m[1], mo - 1, d, h, mi, s) - Date.UTC(1899, 11, 30)) / 86400000
    }
    function getArrayData() {
        let e = arguments[0];
        e = e.replace("{", "").replace("}", "").replace(/\"/g, "");
        let n = [];
        if (e.indexOf(";") > -1) {
            n = e.split(";");
            for (let t = 0; t < n.length; t++)
                n[t] = n[t].split(",")
        } else
            n = e.split(",");
        return n
    }
    function preciseCalc(e, n, t) {
        // (custom) Whole numbers need no decimal correction: the precise adder's factor is 1
        // and it returns exactly e + t. Skips two toString/split calls per addition.
        if (n == "+" && typeof e == "number" && typeof t == "number" && Number.isSafeInteger(e) && Number.isSafeInteger(t))
            return e + t + 0;
        if (n == "+" && typeof e == "number" && typeof t == "number" && e === e && t === t && e !== 1 / 0 && e !== -1 / 0 && t !== 1 / 0 && t !== -1 / 0) {
            // factor = 10^(most decimals of the two), result = (round(f*e) + round(f*t)) / f
            let _s = e.toString(), _i = _s.indexOf("."), _f = _i < 0 ? 1 : Math.pow(10, _s.length - _i - 1);
            _s = t.toString();
            _i = _s.indexOf(".");
            let _g = _i < 0 ? 1 : Math.pow(10, _s.length - _i - 1);
            _g > _f && (_f = _g);
            return (0 + Math.round(_f * (e === 0 ? 0 : e)) + Math.round(_f * t)) / _f
        }
        let l;
        return n == "+" ? l = (0,
            Pi.default)(e).add(t).value() : n == "-" ? l = (0,
                Pi.default)(e).subtract(t).value() : n == "%" ? l = new Function("return " + parseFloat(e) + n + "(" + parseFloat(t) + ")")() : n == "/" ? l = (0,
                    Pi.default)(e).divide(t).value() : n == "*" && (l = (0,
                        Pi.default)(e).multiply(t).value()),
            l
    }
    // (custom) Overlays pending formula results for rows r0..r1 / columns c0..c1 of sheet
    // `o` onto `f` (one array per row, starting at r0).
    function lsOverlayPending(f, r0, r1, c0, c1, o) {
        if (formula.execFunctionGlobalData == null)
            return;
        if (f.length === r1 - r0 + 1) {
            // Row-indexed pending results: only rows that actually have one are touched.
            let _rows = formula._egdRowsFor(o);
            if (_rows !== void 0 && _rows.size > 0)
                if (_rows.size < f.length)
                    _rows.forEach(function (_cols, _r) {
                        _r >= r0 && _r <= r1 && _cols.forEach(function (_b, _c) {
                            _b != null && _c >= c0 && _c <= c1 && (f[_r - r0][_c - c0] = _b)
                        })
                    });
                else
                    for (let v = r0; v <= r1; v++) {
                        let _cols = _rows.get(v);
                        _cols !== void 0 && _cols.forEach(function (_b, _c) {
                            _b != null && _c >= c0 && _c <= c1 && (f[v - r0][_c - c0] = _b)
                        })
                    }
        } else
            for (let v = r0; v <= r1; v++)
                for (let k = c0; k <= c1; k++) {
                    let b = formula.execFunctionGlobalData[v + "_" + k + "_" + o];
                    b != null && (f[v - r0][k - c0] = b)
                }
    }
    // (custom) "B12" -> [row, column] for single-cell references, parsed once per address
    var lsCellAddrCache = new Map();
    function lsParseCellAddr(a) {
        let hit = lsCellAddrCache.get(a);
        if (hit === void 0) {
            hit = [parseInt(a.replace(/[^0-9]/g, "")) - 1, columnLettersToIndex(a.replace(/[^A-Za-z]/g, ""))];
            lsCellAddrCache.size > 500000 && lsCellAddrCache.clear();
            lsCellAddrCache.set(a, hit)
        }
        return hit
    }
    function getCellData(e) {
        if (lsState.cellDataCache == null && (lsState.cellDataCache = {}),
            e in lsState.cellDataCache)
            return lsState.cellDataCache[e];
        let n = getAllSheets()
            , t = e.split("!")
            , l = ""
            , a = ""
            , o = -1
            , s = null
            , _sf = null;
        if (t.length > 1) {
            l = t[0].replace(/''/g, "'"),
                a = t[1],
                l.substr(0, 1) == "'" && l.substr(l.length - 1, 1) == "'" && (l = l.substring(1, l.length - 1));
            for (let u in n)
                if (l == n[u].name) {
                    o = n[u].index,
                        s = n[u].data,
                        _sf = n[u];
                    break
                }
            o == -1 && (o = 0, s = null)
        } else {
            let u = sheetPosition(store.calculateSheetIndex);
            l = n[u].name,
                o = n[u].index,
                s = n[u].data,
                _sf = n[u],
                a = t[0]
        }
        if (a.indexOf(":") == -1) {
            let _ad = lsParseCellAddr(a)
                , u = _ad[0]
                , d = _ad[1];
            if (!isNaN(u) && !isNaN(d)) {
                // (custom) plain cell on a sheet without spilled arrays: read it directly,
                // and look up a pending result through the row index (no key strings)
                let f;
                if (s != null && s[u] != null && _sf !== null && !(_sf.dynamicArray && _sf.dynamicArray.length > 0))
                    f = s[u][d];
                else
                    f = getRangeData(s, {
                        row: [u, u],
                        column: [d, d]
                    }, s == null ? null : o)[0][0];
                if (formula.execFunctionGlobalData != null) {
                    let _rows = formula._egdRowsFor(o)
                        , _cols = _rows === void 0 ? void 0 : _rows.get(u)
                        , v = _cols === void 0 ? void 0 : _cols.get(d);
                    v != null && (f = v)
                }
                let y = {
                    sheetName: l,
                    startCell: a,
                    rowl: 1,
                    coll: 1,
                    data: f
                };
                return lsState.cellDataCache[e] = y,
                    y
            } else
                return []
        } else {
            a = a.split(":");
            let u = []
                , d = [];
            if (u[0] = parseInt(a[0].replace(/[^0-9]/g, "")) - 1,
                u[1] = parseInt(a[1].replace(/[^0-9]/g, "")),
                u[1] = (s && s.length < u[1] ? s.length : u[1]) - 1,
                isNaN(u[0]) && (u[0] = 0),
                isNaN(u[1]) && (u[1] = s.length - 1),
                u[0] > u[1])
                return tooltip.info("Selection failed", "Incorrect input range!"),
                    [];
            if (d[0] = columnLettersToIndex(a[0].replace(/[^A-Za-z]/g, "")),
                d[1] = columnLettersToIndex(a[1].replace(/[^A-Za-z]/g, "")),
                d[1] = s && d[1] > s[0].length - 1 ? s[0].length - 1 : d[1],
                isNaN(d[0]) && (d[0] = 0),
                isNaN(d[1]) && s && s[0] && (d[1] = s[0].length - 1),
                d[0] > d[1])
                return tooltip.info("Selection failed", "Incorrect input range!"),
                    [];
            // Pass-level range cache (custom): within one recalculation pass many formulas
            // read the same large range. Reuse the materialised copy instead of re-copying
            // and re-overlaying it for every formula. p._passRangeCachePatch keeps it in
            // sync as formula results are produced, so readers see exactly what a fresh
            // read would return.
            let _pc = formula._passRangeCache
                , _pk = null;
            if (_pc) {
                _pk = o + "|" + u[0] + "_" + u[1] + "_" + d[0] + "_" + d[1];
                let _hit = _pc.byKey.get(_pk);
                if (_hit) {
                    let _yh = {
                        sheetName: l,
                        startCell: a[0],
                        rowl: _hit.rowl,
                        coll: _hit.coll,
                        data: _hit.data
                    };
                    return lsState.cellDataCache[e] = _yh,
                        _yh
                }
            }
            // (custom) Ranges that share sheet, top row and columns (e.g. A$1:A5, A$1:A6, ...)
            // form a "family". The longest one read so far is kept; a shorter request is a
            // prefix of it and a longer one only has to read the extra rows. Row arrays are
            // shared, so p._passRangeCachePatch keeps every member in sync.
            let f = null
                , _fk = null
                , _fam = null;
            if (_pc && s != null) {
                _fk = o + "|" + u[0] + "|" + d[0] + "_" + d[1];
                _fam = _pc.family.get(_fk);
                if (_fam !== void 0)
                    if (u[1] <= _fam.r1)
                        f = _fam.data.slice(0, u[1] - u[0] + 1);
                    else {
                        let _extra = getRangeData(s, {
                            row: [_fam.r1 + 1, u[1]],
                            column: d
                        }, o);
                        _extra.length === u[1] - _fam.r1 && (lsOverlayPending(_extra, _fam.r1 + 1, u[1], d[0], d[1], o),
                            f = _fam.data.concat(_extra),
                            formula._passRangeFamilyExtend(_fk, _fam, o, u, d, f))
                    }
                f !== null && _pc.meta.set(f, { fk: _fk, r0: u[0], r1: u[1] })
            }
            let _fresh = f === null;
            _fresh && (f = getRangeData(s, {
                row: u,
                column: d
            }, s == null ? null : o),
                lsOverlayPending(f, u[0], u[1], d[0], d[1], o));
            let m = u[1] - u[0] + 1
                , g = d[1] - d[0] + 1
                , y = {
                    sheetName: l,
                    startCell: a[0],
                    rowl: m,
                    coll: g,
                    data: f
                };
            _pc && _fresh && f.length === m && formula._passRangeCacheAdd(_pk, o, u, d, f, _fk);
            return lsState.cellDataCache[e] = y,
                y
        }
    }
    function parseData(e) {
        if (typeof e == "object")
            return e == null ? "" : Array.isArray(e) ? generateCellValue(e[0])[2] : Array.isArray(e.data) ? errorCodes.v : e.data.v === void 0 ? "" : e.data.v;
        if (formula.isCompareOperator(e).flag) {
            if (typeof e == "string" || typeof e == "number")
                return e
        } else
            return generateCellValue(e)[2];
        return errorCodes.v
    }
    function getValues() {
        let e = arguments[0];
        for (let n = 0; n < e.length; n++) {
            let t = e[n];
            typeof t == "object" ? t == null ? t = "" : Array.isArray(t) ? t = generateCellValue(t[0])[2] : Array.isArray(t.data) ? t = t.data : t.data.v === void 0 ? t = "" : t = t.data.v : formula.isCompareOperator(t).flag || (t = generateCellValue(t)[2]),
                e[n] = t
        }
    }
    function indirectCheck() {
        let e = arguments[0];
        return e == null || e.length == 0 ? null : e
    }
    function indirectCheckReturn(e) {
        return e
    }
    function offsetCheck() {
        if (!(typeOf(arguments[0]) == "object" && arguments[0].startCell != null))
            return formula.error.v;
        var e = arguments[0].startCell
            , n = funcMethods.getFirstValue(arguments[1]);
        if (isErrorValue(n))
            return n;
        if (!isRealNumber(n))
            return formula.error.v;
        n = parseInt(n);
        var t = funcMethods.getFirstValue(arguments[2]);
        if (isErrorValue(t))
            return t;
        if (!isRealNumber(t))
            return formula.error.v;
        t = parseInt(t);
        var l = arguments[0].rowl;
        if (arguments.length >= 4) {
            if (l = funcMethods.getFirstValue(arguments[3]),
                isErrorValue(l))
                return l;
            if (!isRealNumber(l))
                return formula.error.v;
            l = parseInt(l)
        }
        var a = arguments[0].coll;
        if (arguments.length == 5) {
            if (a = funcMethods.getFirstValue(arguments[4]),
                isErrorValue(a))
                return a;
            if (!isRealNumber(a))
                return formula.error.v;
            a = parseInt(a)
        }
        if (l < 1 || a < 1)
            return formula.error.r;
        var o = formula.getcellrange(e)
            , s = o.row[0]
            , u = o.column[0];
        s += n,
            u += t;
        var d = s + l - 1
            , f = u + a - 1;
        return s < 0 || d >= store.flowdata.length || u < 0 || f >= store.flowdata[0].length ? formula.error.r : rangeToAddress(store.calculateSheetIndex, {
            row: [s, d],
            column: [u, f]
        })
    }
    function getSpecialReference(e, n, t) {
        let l, a;
        if (e ? (a = n,
            l = t) : (l = n,
                a = t),
            l.startCell.indexOf(":") > -1 || a.indexOf(":") > -1)
            return errorCodes.v;
        if (e)
            return getCellData(a + ":" + l.startCell);
        {
            let o = a
                , s = "";
            if (a.indexOf("!") > -1) {
                let u = a.split("!");
                s = u[0] + "!",
                    o = u[1]
            }
            return getCellData(s + l.startCell + ":" + o)
        }
    }
    var Pi, Li = lazyInit(() => {
        Ni();
        Ht();
        el();
        Mt();
        Yt();
        Al();
        bc();
        Et();
        ht();
        Ze();
        Pi = Ml(na())
    }
    );

export { lsDateTextToSerial, offsetCheck, Li, getSpecialReference, parseData, indirectCheckReturn, preciseCalc, compareWith, getCellData, getValues, getArrayData, indirectCheck };
