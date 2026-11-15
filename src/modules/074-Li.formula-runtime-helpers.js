import { Ie, Ml } from "./000-runtime-header.js";
import { lsState } from "../engine/state.js";
import { Ze, h } from "./002-Ze.store.js";
import { B, H, Me, Mt } from "./003-Mt.js";
import { Et, Ft, K, bt } from "./013-Et.store-getters.js";
import { Yt, la } from "./030-Yt.js";
import { na } from "./037-na.js";
import { Al, it } from "./038-Al.js";
import { U, el } from "./066-el.dialogs.js";
import { M, Ni } from "./072-Ni.js";
import { $o, bc } from "./073-bc.js";
import { Ht, p } from "./078-Ht.formula-engine.js";
import { L, cl, ht } from "./099-ht.js";

    function ja() {
        let e = arguments[1], n = arguments[0], t;
        L(n) == "object" && n.startCell != null ? (e == "&" ? t = M.getCellDataDyadicArr(n, "text") : t = M.getCellDataDyadicArr(n, "number"),
            t.length == 1 && t[0].length == 1 && (t = t[0][0])) : t = n;
        let l = arguments[2], a;
        if (L(l) == "object" && l.startCell != null ? (e == "&" ? a = M.getCellDataDyadicArr(l, "text") : a = M.getCellDataDyadicArr(l, "number"),
            a.length == 1 && a[0].length == 1 && (a = a[0][0])) : a = l,
            H(t))
            return t;
        if (H(a))
            return a;
        if (L(t) == "array" && L(t[0]) == "array" && !M.isDyadicArr(t))
            return Me.v;
        if (L(a) == "array" && L(a[0]) == "array" && !M.isDyadicArr(a))
            return Me.v;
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
            return Me.d;
        function o(u, d, f) {
            if (B(u) && (u = parseFloat(u)),
                B(f) && (f = parseFloat(f)),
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
            if (L(t) == "array" && L(a) == "array") {
                let u = [];
                if (L(t[0]) == "array" && L(a[0]) == "array")
                    if (t.length == a.length && t[0].length == a[0].length)
                        for (let d = 0; d < t.length; d++) {
                            let f = [];
                            for (let m = 0; m < t[d].length; m++) {
                                t[d][m] = s(t[d][m]),
                                    a[d][m] = s(a[d][m]);
                                let g;
                                B(t[d][m]) && B(a[d][m]) ? g = _t(t[d][m], e, a[d][m]) : g = Me.v,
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
                                        B(t[m][k]) && B(a[k][y]) ? v += _t(t[m][k], e, a[k][y]) : v += Me.v;
                                v.toString() == "NaN" && (v = Me.v),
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
                                        B(a[m][k]) && B(t[k][y]) ? v += _t(t[k][y], e, a[m][k]) : v += Me.v;
                                v.toString() == "NaN" && (v = Me.v),
                                    g.push(v)
                            }
                            u.push(g)
                        }
                    } else
                        return Me.na;
                else if (L(t[0]) == "array")
                    if (t[0].length == a.length)
                        for (let d = 0; d < t.length; d++) {
                            let f = [];
                            for (let m = 0; m < t[d].length; m++) {
                                t[d][m] = s(t[d][m]),
                                    a[m] = s(a[m]);
                                let g;
                                B(t[d][m]) && B(a[m]) ? g = _t(t[d][m], e, a[m]) : g = Me.v,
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
                                B(t[m][0]) && B(a[y]) ? v = _t(t[m][0], e, a[y]) : v = Me.v,
                                    g.push(v)
                            }
                            u.push(g)
                        }
                    } else
                        return Me.na;
                else if (L(a[0]) == "array")
                    if (a[0].length == t.length)
                        for (let d = 0; d < a.length; d++) {
                            let f = [];
                            for (let m = 0; m < a[d].length; m++) {
                                t[m] = s(t[m]),
                                    a[d][m] = s(a[d][m]);
                                let g;
                                B(t[m]) && B(a[d][m]) ? g = _t(t[m], e, a[d][m]) : g = Me.v,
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
                                B(t[y]) && B(a[m][0]) ? v = _t(t[y], e, a[m][0]) : v = Me.v,
                                    g.push(v)
                            }
                            u.push(g)
                        }
                    } else
                        return Me.na;
                else {
                    if (t.length != a.length)
                        return Me.na;
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]),
                            a[d] = s(a[d]);
                        let f;
                        B(t[d]) && B(a[d]) ? f = _t(t[d], e, a[d]) : f = Me.v,
                            u.push(f)
                    }
                }
                return u
            } else if (L(t) == "array") {
                a = s(a);
                let u = [];
                if (L(t[0]) == "array")
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]);
                            let g;
                            B(t[d][m]) && B(a) ? g = _t(t[d][m], e, a) : g = Me.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]);
                        let f;
                        B(t[d]) && B(a) ? f = _t(t[d], e, a) : f = Me.v,
                            u.push(f)
                    }
                return u
            } else if (L(a) == "array") {
                t = s(t);
                let u = [];
                if (L(a[0]) == "array")
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++) {
                            a[d][m] = s(a[d][m]);
                            let g;
                            B(t) && B(a[d][m]) ? g = _t(t, e, a[d][m]) : g = Me.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < a.length; d++) {
                        a[d] = s(a[d]);
                        let f;
                        B(t) && B(a[d]) ? f = _t(t, e, a[d]) : f = Me.v,
                            u.push(f)
                    }
                return u
            } else {
                t = s(t),
                    a = s(a);
                let u;
                return B(t) && B(a) ? u = _t(t, e, a) : u = Me.v,
                    u
            }
        else if (e == "/")
            if (L(t) == "array" && L(a) == "array") {
                let u = [];
                if (L(t[0]) == "array" && L(a[0]) == "array")
                    if (t.length == a.length && t[0].length == a[0].length)
                        for (let d = 0; d < t.length; d++) {
                            let f = [];
                            for (let m = 0; m < t[d].length; m++) {
                                t[d][m] = s(t[d][m]),
                                    a[d][m] = s(a[d][m]);
                                let g;
                                B(t[d][m]) && B(a[d][m]) ? parseFloat(a[d][m]) == 0 ? g = Me.d : g = _t(t[d][m], e, a[d][m]) : g = Me.v,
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
                                        B(t[g][b]) && B(d[b][v]) ? k += _t(t[g][b], "*", d[b][v]) : k += Me.v;
                                k.toString() == "NaN" && (k = Me.v),
                                    y.push(k)
                            }
                            u.push(y)
                        }
                    } else
                        return Me.na;
                else if (L(t[0]) == "array")
                    if (t[0].length == a.length)
                        for (let d = 0; d < t.length; d++) {
                            let f = [];
                            for (let m = 0; m < t[d].length; m++) {
                                t[d][m] = s(t[d][m]),
                                    a[m] = s(a[m]);
                                let g;
                                B(t[d][m]) && B(a[m]) ? parseFloat(a[m]) == 0 ? g = Me.d : g = _t(t[d][m], e, a[m]) : g = Me.v,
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
                                B(t[m][0]) && B(a[y]) ? parseFloat(a[y]) == 0 ? v = Me.d : v = _t(t[m][0], e, a[y]) : v = Me.v,
                                    g.push(v)
                            }
                            u.push(g)
                        }
                    } else
                        return Me.na;
                else if (L(a[0]) == "array")
                    if (a[0].length == t.length)
                        for (let d = 0; d < a.length; d++) {
                            let f = [];
                            for (let m = 0; m < a[d].length; m++) {
                                t[m] = s(t[m]),
                                    a[d][m] = s(a[d][m]);
                                let g;
                                B(t[m]) && B(a[d][m]) ? parseFloat(a[d][m]) == 0 ? g = Me.d : g = _t(t[m], e, a[d][m]) : g = Me.v,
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
                                B(t[y]) && B(a[m][0]) ? parseFloat(a[m][0]) == 0 ? v = Me.d : v = _t(t[y], e, a[m][0]) : v = Me.v,
                                    g.push(v)
                            }
                            u.push(g)
                        }
                    } else
                        return Me.na;
                else {
                    if (t.length != a.length)
                        return Me.na;
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]),
                            a[d] = s(a[d]);
                        let f;
                        B(t[d]) && B(a[d]) ? parseFloat(a[d]) == 0 ? f = Me.d : f = _t(t[d], e, a[d]) : f = Me.v,
                            u.push(f)
                    }
                }
                return u
            } else if (L(t) == "array") {
                a = s(a);
                let u = [];
                if (L(t[0]) == "array")
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]);
                            let g;
                            B(t[d][m]) && B(a) ? parseFloat(a) == 0 ? g = Me.d : g = _t(t[d][m], e, a) : g = Me.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]);
                        let f;
                        B(t[d]) && B(a) ? parseFloat(a) == 0 ? f = Me.d : f = _t(t[d], e, a) : f = Me.v,
                            u.push(f)
                    }
                return u
            } else if (L(a) == "array") {
                t = s(t);
                let u = [];
                if (L(a[0]) == "array")
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++) {
                            a[d][m] = s(a[d][m]);
                            let g;
                            B(t) && B(a[d][m]) ? parseFloat(a[d][m]) == 0 ? g = Me.d : g = _t(t, e, a[d][m]) : g = Me.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < a.length; d++) {
                        a[d] = s(a[d]);
                        let f;
                        B(t) && B(a[d]) ? parseFloat(a[d]) == 0 ? f = Me.d : f = _t(t, e, a[d]) : f = Me.v,
                            u.push(f)
                    }
                return u
            } else {
                t = s(t),
                    a = s(a);
                let u;
                return B(t) && B(a) ? parseFloat(a) == 0 ? u = Me.d : u = _t(t, e, a) : u = Me.v,
                    u
            }
        else if (e == "+" || e == "-" || e == "%")
            if (L(t) == "array" && L(a) == "array") {
                let u = [];
                if (L(t[0]) == "array" && L(a[0]) == "array") {
                    if (t.length != a.length && t[0].length != a[0].length)
                        return Me.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]),
                                a[d][m] = s(a[d][m]);
                            let g;
                            B(t[d][m]) && B(a[d][m]) ? e == "%" && parseFloat(a[d][m]) == 0 ? g = Me.d : g = _t(t[d][m], e, a[d][m]) : g = Me.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                } else if (L(t[0]) == "array") {
                    if (t[0].length != a.length)
                        return Me.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]),
                                a[m] = s(a[m]);
                            let g;
                            B(t[d][m]) && B(a[m]) ? e == "%" && parseFloat(a[m]) == 0 ? g = Me.d : g = _t(t[d][m], e, a[m]) : g = Me.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                } else if (L(a[0]) == "array") {
                    if (a[0].length != t.length)
                        return Me.na;
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++) {
                            t[m] = s(t[m]),
                                a[d][m] = s(a[d][m]);
                            let g;
                            B(t[m]) && B(a[d][m]) ? e == "%" && parseFloat(a[d][m]) == 0 ? g = Me.d : g = _t(t[m], e, a[d][m]) : g = Me.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                } else {
                    if (t.length != a.length)
                        return Me.na;
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]),
                            a[d] = s(a[d]);
                        let f;
                        B(t[d]) && B(a[d]) ? e == "%" && parseFloat(a[d]) == 0 ? f = Me.d : f = _t(t[d], e, a[d]) : f = Me.v,
                            u.push(f)
                    }
                }
                return u
            } else if (L(t) == "array") {
                a = s(a);
                let u = [];
                if (L(t[0]) == "array")
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]);
                            let g;
                            B(t[d][m]) && B(a) ? e == "%" && parseFloat(a) == 0 ? g = Me.d : g = _t(t[d][m], e, a) : g = Me.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]);
                        let f;
                        B(t[d]) && B(a) ? e == "%" && parseFloat(a) == 0 ? f = Me.d : f = _t(t[d], e, a) : f = Me.v,
                            u.push(f)
                    }
                return u
            } else if (L(a) == "array") {
                t = s(t);
                let u = [];
                if (L(a[0]) == "array")
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++) {
                            a[d][m] = s(a[d][m]);
                            let g;
                            B(t) && B(a[d][m]) ? e == "%" && parseFloat(a[d][m]) == 0 ? g = Me.d : g = _t(t, e, a[d][m]) : g = Me.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < a.length; d++) {
                        a[d] = s(a[d]);
                        let f;
                        B(t) && B(a[d]) ? e == "%" && parseFloat(a[d]) == 0 ? f = Me.d : f = _t(t, e, a[d]) : f = Me.v,
                            u.push(f)
                    }
                return u
            } else {
                t = s(t),
                    a = s(a);
                let u;
                return B(t) && B(a) ? e == "%" && parseFloat(a) == 0 ? u = Me.d : u = _t(t, e, a) : u = Me.v,
                    u
            }
        else if (e == "==" || e == "!=" || e == ">=" || e == "<=" || e == ">" || e == "<")
            if (L(t) == "array" && L(a) == "array") {
                let u = [];
                if (L(t[0]) == "array" && L(a[0]) == "array") {
                    if (t.length != a.length && t[0].length != a[0].length)
                        return Me.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            let g = o(t[d][m], e, a[d][m]);
                            f.push(g)
                        }
                        u.push(f)
                    }
                } else if (L(t[0]) == "array") {
                    if (t[0].length != a.length)
                        return Me.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            let g = o(t[d][m], e, a[m]);
                            f.push(g)
                        }
                        u.push(f)
                    }
                } else if (L(a[0]) == "array") {
                    if (a[0].length != t.length)
                        return Me.na;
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
                        return Me.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = o(t[d], e, a[d]);
                        u.push(f)
                    }
                }
                return u
            } else if (L(t) == "array") {
                let u = [];
                if (L(t[0]) == "array")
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
            } else if (L(a) == "array") {
                let u = [];
                if (L(a[0]) == "array")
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
            if (L(t) == "array" && L(a) == "array") {
                let u = [];
                if (L(t[0]) == "array" && L(a[0]) == "array") {
                    if (t.length != a.length && t[0].length != a[0].length)
                        return Me.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++)
                            f.push(t[d][m] + "" + a[d][m]);
                        u.push(f)
                    }
                } else if (L(t[0]) == "array") {
                    if (t[0].length != a.length)
                        return Me.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++)
                            f.push(t[d][m] + "" + a[m]);
                        u.push(f)
                    }
                } else if (L(a[0]) == "array") {
                    if (a[0].length != t.length)
                        return Me.na;
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++)
                            f.push(t[m] + "" + a[d][m]);
                        u.push(f)
                    }
                } else {
                    if (t.length != a.length)
                        return Me.na;
                    for (let d = 0; d < t.length; d++)
                        u.push(t[d] + "" + a[d])
                }
                return u
            } else if (L(t) == "array") {
                let u = [];
                if (L(t[0]) == "array")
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
            } else if (L(a) == "array") {
                let u = [];
                if (L(a[0]) == "array")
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
            if (L(t) == "array" && L(a) == "array") {
                let u = [];
                if (L(t[0]) == "array" && L(a[0]) == "array") {
                    if (t.length != a.length && t[0].length != a[0].length)
                        return Me.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]),
                                a[d][m] = s(a[d][m]);
                            let g;
                            B(t[d][m]) && B(a[d][m]) ? g = Math.pow(parseFloat(t[d][m]), parseFloat(a[d][m])) : g = Me.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                } else if (L(t[0]) == "array") {
                    if (t[0].length != a.length)
                        return Me.na;
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]),
                                a[m] = s(a[m]);
                            let g;
                            B(t[d][m]) && B(a[m]) ? g = Math.pow(parseFloat(t[d][m]), parseFloat(a[m])) : g = Me.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                } else if (L(a[0]) == "array") {
                    if (a[0].length != t.length)
                        return Me.na;
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++) {
                            t[m] = s(t[m]),
                                a[d][m] = s(a[d][m]);
                            let g;
                            B(t[m]) && B(a[d][m]) ? g = Math.pow(parseFloat(t[m]), parseFloat(a[d][m])) : g = Me.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                } else {
                    if (t.length != a.length)
                        return Me.na;
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]),
                            a[d] = s(a[d]);
                        let f;
                        B(t[d]) && B(a[d]) ? f = Math.pow(parseFloat(t[d]), parseFloat(a[d])) : f = Me.v,
                            u.push(f)
                    }
                }
                return u
            } else if (L(t) == "array") {
                a = s(a);
                let u = [];
                if (L(t[0]) == "array")
                    for (let d = 0; d < t.length; d++) {
                        let f = [];
                        for (let m = 0; m < t[d].length; m++) {
                            t[d][m] = s(t[d][m]);
                            let g;
                            B(t[d][m]) && B(a) ? g = Math.pow(parseFloat(t[d][m]), parseFloat(a)) : g = Me.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < t.length; d++) {
                        t[d] = s(t[d]);
                        let f;
                        B(t[d]) && B(a) ? f = Math.pow(parseFloat(t[d]), parseFloat(a)) : f = Me.v,
                            u.push(f)
                    }
                return u
            } else if (L(a) == "array") {
                t = s(t);
                let u = [];
                if (L(a[0]) == "array")
                    for (let d = 0; d < a.length; d++) {
                        let f = [];
                        for (let m = 0; m < a[d].length; m++) {
                            a[d][m] = s(a[d][m]);
                            let g;
                            B(t) && B(a[d][m]) ? g = Math.pow(parseFloat(t), parseFloat(a[d][m])) : g = Me.v,
                                f.push(g)
                        }
                        u.push(f)
                    }
                else
                    for (let d = 0; d < a.length; d++) {
                        a[d] = s(a[d]);
                        let f;
                        B(t) && B(a[d]) ? f = Math.pow(parseFloat(t), parseFloat(a[d])) : f = Me.v,
                            u.push(f)
                    }
                return u
            } else {
                t = s(t),
                    a = s(a);
                let u;
                return B(t) && B(a) ? u = Math.pow(parseFloat(t), parseFloat(a)) : u = Me.v,
                    u
            }
    }
    function wc() {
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
    function _t(e, n, t) {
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
        if (p.execFunctionGlobalData == null)
            return;
        if (f.length === r1 - r0 + 1) {
            // Row-indexed pending results: only rows that actually have one are touched.
            let _rows = p._egdRowsFor(o);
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
                    let b = p.execFunctionGlobalData[v + "_" + k + "_" + o];
                    b != null && (f[v - r0][k - c0] = b)
                }
    }
    function nr(e) {
        if (lsState.cellDataCache == null && (lsState.cellDataCache = {}),
            e in lsState.cellDataCache)
            return lsState.cellDataCache[e];
        let n = Ft()
            , t = e.split("!")
            , l = ""
            , a = ""
            , o = -1
            , s = null;
        if (t.length > 1) {
            l = t[0].replace(/''/g, "'"),
                a = t[1],
                l.substr(0, 1) == "'" && l.substr(l.length - 1, 1) == "'" && (l = l.substring(1, l.length - 1));
            for (let u in n)
                if (l == n[u].name) {
                    o = n[u].index,
                        s = n[u].data;
                    break
                }
            o == -1 && (o = 0, s = null)
        } else {
            let u = K(h.calculateSheetIndex);
            l = n[u].name,
                o = n[u].index,
                s = n[u].data,
                a = t[0]
        }
        if (a.indexOf(":") == -1) {
            let u = parseInt(a.replace(/[^0-9]/g, "")) - 1
                , d = cl(a.replace(/[^A-Za-z]/g, ""));
            if (!isNaN(u) && !isNaN(d)) {
                let f = la(s, {
                    row: [u, u],
                    column: [d, d]
                }, s == null ? null : o)[0][0];
                if (p.execFunctionGlobalData != null) {
                    let v = p.execFunctionGlobalData[u + "_" + d + "_" + o];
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
                return U.info("Selection failed", "Incorrect input range!"),
                    [];
            if (d[0] = cl(a[0].replace(/[^A-Za-z]/g, "")),
                d[1] = cl(a[1].replace(/[^A-Za-z]/g, "")),
                d[1] = s && d[1] > s[0].length - 1 ? s[0].length - 1 : d[1],
                isNaN(d[0]) && (d[0] = 0),
                isNaN(d[1]) && s && s[0] && (d[1] = s[0].length - 1),
                d[0] > d[1])
                return U.info("Selection failed", "Incorrect input range!"),
                    [];
            // Pass-level range cache (custom): within one recalculation pass many formulas
            // read the same large range. Reuse the materialised copy instead of re-copying
            // and re-overlaying it for every formula. p._passRangeCachePatch keeps it in
            // sync as formula results are produced, so readers see exactly what a fresh
            // read would return.
            let _pc = p._passRangeCache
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
                        let _extra = la(s, {
                            row: [_fam.r1 + 1, u[1]],
                            column: d
                        }, o);
                        _extra.length === u[1] - _fam.r1 && (lsOverlayPending(_extra, _fam.r1 + 1, u[1], d[0], d[1], o),
                            f = _fam.data.concat(_extra),
                            p._passRangeFamilyExtend(_fk, _fam, o, u, d, f))
                    }
                f !== null && _pc.meta.set(f, { fk: _fk, r0: u[0], r1: u[1] })
            }
            let _fresh = f === null;
            _fresh && (f = la(s, {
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
            _pc && _fresh && f.length === m && p._passRangeCacheAdd(_pk, o, u, d, f, _fk);
            return lsState.cellDataCache[e] = y,
                y
        }
    }
    function Ua(e) {
        if (typeof e == "object")
            return e == null ? "" : Array.isArray(e) ? it(e[0])[2] : Array.isArray(e.data) ? Me.v : e.data.v === void 0 ? "" : e.data.v;
        if (p.isCompareOperator(e).flag) {
            if (typeof e == "string" || typeof e == "number")
                return e
        } else
            return it(e)[2];
        return Me.v
    }
    function qn() {
        let e = arguments[0];
        for (let n = 0; n < e.length; n++) {
            let t = e[n];
            typeof t == "object" ? t == null ? t = "" : Array.isArray(t) ? t = it(t[0])[2] : Array.isArray(t.data) ? t = t.data : t.data.v === void 0 ? t = "" : t = t.data.v : p.isCompareOperator(t).flag || (t = it(t)[2]),
                e[n] = t
        }
    }
    function xc() {
        let e = arguments[0];
        return e == null || e.length == 0 ? null : e
    }
    function _c(e) {
        return e
    }
    function Cc() {
        if (!(L(arguments[0]) == "object" && arguments[0].startCell != null))
            return p.error.v;
        var e = arguments[0].startCell
            , n = M.getFirstValue(arguments[1]);
        if (H(n))
            return n;
        if (!B(n))
            return p.error.v;
        n = parseInt(n);
        var t = M.getFirstValue(arguments[2]);
        if (H(t))
            return t;
        if (!B(t))
            return p.error.v;
        t = parseInt(t);
        var l = arguments[0].rowl;
        if (arguments.length >= 4) {
            if (l = M.getFirstValue(arguments[3]),
                H(l))
                return l;
            if (!B(l))
                return p.error.v;
            l = parseInt(l)
        }
        var a = arguments[0].coll;
        if (arguments.length == 5) {
            if (a = M.getFirstValue(arguments[4]),
                H(a))
                return a;
            if (!B(a))
                return p.error.v;
            a = parseInt(a)
        }
        if (l < 1 || a < 1)
            return p.error.r;
        var o = p.getcellrange(e)
            , s = o.row[0]
            , u = o.column[0];
        s += n,
            u += t;
        var d = s + l - 1
            , f = u + a - 1;
        return s < 0 || d >= h.flowdata.length || u < 0 || f >= h.flowdata[0].length ? p.error.r : bt(h.calculateSheetIndex, {
            row: [s, d],
            column: [u, f]
        })
    }
    function Tc(e, n, t) {
        let l, a;
        if (e ? (a = n,
            l = t) : (l = n,
                a = t),
            l.startCell.indexOf(":") > -1 || a.indexOf(":") > -1)
            return Me.v;
        if (e)
            return nr(a + ":" + l.startCell);
        {
            let o = a
                , s = "";
            if (a.indexOf("!") > -1) {
                let u = a.split("!");
                s = u[0] + "!",
                    o = u[1]
            }
            return nr(s + l.startCell + ":" + o)
        }
    }
    var Pi, Li = Ie(() => {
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

export { Cc, Li, Tc, Ua, _c, _t, ja, nr, qn, wc, xc };
