import { lazyInit, Ml } from "./000-runtime-header.js";
import { isRealNumber, isErrorValue, Mt } from "./003-Mt.js";
import { Oe, Yt } from "./030-Yt.js";
import { Pt, zr } from "./036-zr.js";
import { na } from "./037-na.js";

    function Ws(e, n) {
        var t = Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds())
            , l = Date.UTC(1899, 11, 31, 0, 0, 0);
        return n ? t -= 1461 * 24 * 60 * 60 * 1e3 : e >= W2 && (t += 24 * 60 * 60 * 1e3),
            (t - l) / (24 * 60 * 60 * 1e3)
    }
    function X2(e, n) {
        var t = new Date(e);
        if (Y2)
            return n > 0 ? t.setTime(t.getTime() + t.getTimezoneOffset() * 60 * 1e3) : n < 0 && t.setTime(t.getTime() - t.getTimezoneOffset() * 60 * 1e3),
                t;
        if (e instanceof Date)
            return e;
        if (ko.getFullYear() == 1917 && !isNaN(t.getFullYear())) {
            var l = t.getFullYear();
            return e.indexOf("" + l) > -1 || t.setFullYear(t.getFullYear() + 100),
                t
        }
        var a = e.match(/\d+/g) || ["2017", "2", "19", "0", "0", "0"]
            , o = new Date(+a[0], +a[1] - 1, +a[2], +a[3] || 0, +a[4] || 0, +a[5] || 0);
        return e.indexOf("Z") > -1 && (o = new Date(o.getTime() - o.getTimezoneOffset() * 60 * 1e3)),
            o
    }
    function K2(e) {
        var n = Number(e);
        if (typeof e == "number")
            return e;
        if (!isNaN(n))
            return n;
        var t = 1
            , l = e.replace(/([\d]),([\d])/g, "$1$2").replace(/[$]/g, "").replace(/[%]/g, function () {
                return t *= 100,
                    ""
            });
        return !isNaN(n = Number(l)) || (l = l.replace(/[(](.*)[)]/, function (a, o) {
            return t = -t,
                o
        }),
            !isNaN(n = Number(l))) ? n / t : n
    }
    function generateCellValue(e) {
        var n = []
            , t = null
            , l = {}
            , a = e;
        if (e == null)
            return null;
        if (/^-?[0-9]{1,}[,][0-9]{3}(.[0-9]{1,2})?$/.test(e)) {
            t = e,
                a = Number(e.replace(",", ""));
            // (custom fix) the decimals used to be dropped here: "1,234.50" was stored as 1234
            isNaN(a) && (a = Number(e.split(".")[0].replace(",", "")));
            let x = "#,##0";
            if (e.split(".")[1]) {
                x = "#,##0.";
                for (let C = 0; C < e.split(".")[1].length; C++)
                    x += 0
            }
            l = {
                fa: x,
                t: "n"
            }
        } else if (e.toString().substr(0, 1) === "'")
            t = e.toString().substr(1),
                l = {
                    fa: "@",
                    t: "s"
                };
        else if (e.toString().toUpperCase() === "TRUE")
            t = "TRUE",
                l = {
                    fa: "General",
                    t: "b"
                },
                a = !0;
        else if (e.toString().toUpperCase() === "FALSE")
            t = "FALSE",
                l = {
                    fa: "General",
                    t: "b"
                },
                a = !1;
        else if (isErrorValue(e))
            t = e.toString(),
                l = {
                    fa: "General",
                    t: "e"
                };
        else if (/^\d{6}(18|19|20)?\d{2}(0[1-9]|1[12])(0[1-9]|[12]\d|3[01])\d{3}(\d|X)$/i.test(e))
            t = e.toString(),
                l = {
                    fa: "@",
                    t: "s"
                };
        else if (isRealNumber(e) && Math.abs(parseFloat(e)) > 0 && (Math.abs(parseFloat(e)) >= 1e11 || Math.abs(parseFloat(e)) < 1e-9))
            if (e.length > 16)
                a = e,
                    l = {
                        fa: "@",
                        t: "s"
                    },
                    t = vl.format(l.fa, a);
            else {
                a = (0,
                    Or.default)(e).value();
                var o = a.toExponential();
                if (o.indexOf(".") > -1) {
                    var s = o.split(".")[1].split("e")[0].length;
                    s > 5 && (s = 5),
                        l = {
                            fa: "#0." + new Array(s + 1).join("0") + "E+00",
                            t: "n"
                        }
                } else
                    l = {
                        fa: "#0.E+00",
                        t: "n"
                    };
                t = vl.format(l.fa, a)
            }
        else if (e.toString().indexOf("%") > -1) {
            var u = e.toString().indexOf("%")
                , d = e.toString().substr(0, u)
                , f = d.replace(/,/g, "");
            if (u == e.toString().length - 1 && isRealNumber(f))
                if (d.indexOf(".") > -1)
                    if (d.indexOf(".") == d.lastIndexOf(".")) {
                        var m = d.split(".")[0]
                            , g = d.split(".")[1]
                            , y = g.length;
                        if (y > 9 && (y = 9),
                            m.indexOf(",") > -1) {
                            for (var v = !0, k = m.split(","), b = 1; b < k.length; b++)
                                if (k[b].length < 3) {
                                    v = !1;
                                    break
                                }
                            v ? (l = {
                                fa: "#,##0." + new Array(y + 1).join("0") + "%",
                                t: "n"
                            },
                                a = (0,
                                    Or.default)(e).value(),
                                t = vl.format(l.fa, a)) : (t = e.toString(),
                                    l = {
                                        fa: "@",
                                        t: "s"
                                    })
                        } else
                            l = {
                                fa: "0." + new Array(y + 1).join("0") + "%",
                                t: "n"
                            },
                                a = (0,
                                    Or.default)(e).value(),
                                t = vl.format(l.fa, a)
                    } else
                        t = e.toString(),
                            l = {
                                fa: "@",
                                t: "s"
                            };
                else if (d.indexOf(",") > -1) {
                    for (var v = !0, k = d.split(","), b = 1; b < k.length; b++)
                        if (k[b].length < 3) {
                            v = !1;
                            break
                        }
                    v ? (l = {
                        fa: "#,##0%",
                        t: "n"
                    },
                        a = (0,
                            Or.default)(e).value(),
                        t = vl.format(l.fa, a)) : (t = e.toString(),
                            l = {
                                fa: "@",
                                t: "s"
                            })
                } else
                    l = {
                        fa: "0%",
                        t: "n"
                    },
                        a = (0,
                            Or.default)(e).value(),
                        t = vl.format(l.fa, a);
            else
                t = e.toString(),
                    l = {
                        fa: "@",
                        t: "s"
                    }
        } else if (e.toString().indexOf(".") > -1)
            if (e.toString().indexOf(".") == e.toString().lastIndexOf(".")) {
                var w = e.toString().split(".")[0]
                    , d = e.toString().split(".")[1]
                    , y = d.length;
                if (y > 9 && (y = 9),
                    w.indexOf(",") > -1) {
                    for (var v = !0, k = w.split(","), b = 1; b < k.length; b++)
                        if (!isRealNumber(k[b]) || k[b].length < 3) {
                            v = !1;
                            break
                        }
                    v ? (l = {
                        fa: "#,##0." + new Array(y + 1).join("0"),
                        t: "n"
                    },
                        a = (0,
                            Or.default)(e).value(),
                        t = vl.format(l.fa, a)) : (t = e.toString(),
                            l = {
                                fa: "@",
                                t: "s"
                            })
                } else
                    isRealNumber(w) && isRealNumber(d) ? (l = {
                        fa: "0." + new Array(y + 1).join("0"),
                        t: "n"
                    },
                        a = (0,
                            Or.default)(e).value(),
                        t = vl.format(l.fa, a)) : (t = e.toString(),
                            l = {
                                fa: "@",
                                t: "s"
                            })
            } else
                t = e.toString(),
                    l = {
                        fa: "@",
                        t: "s"
                    };
        else
            isRealNumber(e) ? (t = e.toString(),
                l = {
                    fa: "General",
                    t: "n"
                },
                a = parseFloat(e)) : Pt(e) && (e.toString().indexOf(".") > -1 || e.toString().indexOf(":") > -1 || e.toString().length < 16) ? (a = Ws(X2(e.toString().replace(/-/g, "/"))),
                    a.toString().indexOf(".") > -1 ? e.toString().length > 18 ? l.fa = "yyyy-MM-dd hh:mm:ss" : e.toString().length > 11 ? l.fa = "yyyy-MM-dd hh:mm" : l.fa = "yyyy-MM-dd" : l.fa = "yyyy-MM-dd",
                    l.t = "d",
                    t = vl.format(l.fa, a)) : (t = e,
                        l.fa = "General",
                        l.t = "g");
        return [t, l, a]
    }
    function mt(e, n) {
        return vl.format(e, n)
    }
    function Zd(e, n) {
        return vl.is_date(e, n)
    }
    function vn(e, n, t) {
        var l = Oe(e, n, t, "m");
        return l == null ? l = Oe(e, n, t, "v") : isNaN(K2(l)) ? t[e][n].ct != null && t[e][n].ct.t == "d" || t[e][n].ct != null && t[e][n].ct.t == "b" || (l = Oe(e, n, t, "v")) : typeof l == "string" && l.indexOf("%") > -1 || (l = Oe(e, n, t, "v")),
            l
    }
    var Or, vl, U2, J5, Q5, G2, ek, W2, ko, Y2, Al = lazyInit(() => {
        Mt();
        zr();
        Yt();
        Or = Ml(na()),
            vl = {},
            U2 = function (n) {
                n.version = "0.11.2";
                function t(J) {
                    for (var G = "", le = J.length - 1; le >= 0;)
                        G += J.charAt(le--);
                    return G
                }
                function l(J, G) {
                    for (var le = ""; le.length < G;)
                        le += J;
                    return le
                }
                function a(J, G) {
                    var le = "" + J;
                    return le.length >= G ? le : l("0", G - le.length) + le
                }
                function o(J, G) {
                    var le = "" + J;
                    return le.length >= G ? le : l(" ", G - le.length) + le
                }
                function s(J, G) {
                    var le = "" + J;
                    return le.length >= G ? le : le + l(" ", G - le.length)
                }
                function u(J, G) {
                    var le = "" + Math.round(J);
                    return le.length >= G ? le : l("0", G - le.length) + le
                }
                function d(J, G) {
                    var le = "" + J;
                    return le.length >= G ? le : l("0", G - le.length) + le
                }
                var f = Math.pow(2, 32);
                function m(J, G) {
                    if (J > f || J < -f)
                        return u(J, G);
                    var le = Math.round(J);
                    return d(le, G)
                }
                function g(J, G) {
                    return G = G || 0,
                        J.length >= 7 + G && (J.charCodeAt(G) | 32) == 103 && (J.charCodeAt(G + 1) | 32) == 101 && (J.charCodeAt(G + 2) | 32) == 110 && (J.charCodeAt(G + 3) | 32) == 101 && (J.charCodeAt(G + 4) | 32) == 114 && (J.charCodeAt(G + 5) | 32) == 97 && (J.charCodeAt(G + 6) | 32) == 108
                }
                var y = [["Sun", "Sunday"], ["Mon", "Monday"], ["Tue", "Tuesday"], ["Wed", "Wednesday"], ["Thu", "Thursday"], ["Fri", "Friday"], ["Sat", "Saturday"]]
                    , v = [["J", "Jan", "January"], ["F", "Feb", "February"], ["M", "Mar", "March"], ["A", "Apr", "April"], ["M", "May", "May"], ["J", "Jun", "June"], ["J", "Jul", "July"], ["A", "Aug", "August"], ["S", "Sep", "September"], ["O", "Oct", "October"], ["N", "Nov", "November"], ["D", "Dec", "December"]];
                function k(J) {
                    J[0] = "General",
                        J[1] = "0",
                        J[2] = "0.00",
                        J[3] = "#,##0",
                        J[4] = "#,##0.00",
                        J[9] = "0%",
                        J[10] = "0.00%",
                        J[11] = "0.00E+00",
                        J[12] = "# ?/?",
                        J[13] = "# ??/??",
                        J[14] = "m/d/yy",
                        J[15] = "d-mmm-yy",
                        J[16] = "d-mmm",
                        J[17] = "mmm-yy",
                        J[18] = "h:mm AM/PM",
                        J[19] = "h:mm:ss AM/PM",
                        J[20] = "h:mm",
                        J[21] = "h:mm:ss",
                        J[22] = "m/d/yy h:mm",
                        J[37] = "#,##0 ;(#,##0)",
                        J[38] = "#,##0 ;[Red](#,##0)",
                        J[39] = "#,##0.00;(#,##0.00)",
                        J[40] = "#,##0.00;[Red](#,##0.00)",
                        J[45] = "mm:ss",
                        J[46] = "[h]:mm:ss",
                        J[47] = "mmss.0",
                        J[48] = "##0.0E+0",
                        J[49] = "@",
                        J[56] = '"\u4E0A\u5348/\u4E0B\u5348 "hh"\u6642"mm"\u5206"ss"\u79D2 "',
                        J[65535] = "General"
                }
                var b = {};
                k(b);
                var w = []
                    , x = 0;
                for (x = 5; x <= 8; ++x)
                    w[x] = 32 + x;
                for (x = 23; x <= 26; ++x)
                    w[x] = 0;
                for (x = 27; x <= 31; ++x)
                    w[x] = 14;
                for (x = 50; x <= 58; ++x)
                    w[x] = 14;
                for (x = 59; x <= 62; ++x)
                    w[x] = x - 58;
                for (x = 67; x <= 68; ++x)
                    w[x] = x - 58;
                for (x = 72; x <= 75; ++x)
                    w[x] = x - 58;
                for (x = 67; x <= 68; ++x)
                    w[x] = x - 57;
                for (x = 76; x <= 78; ++x)
                    w[x] = x - 56;
                for (x = 79; x <= 81; ++x)
                    w[x] = x - 34;
                var C = [];
                C[5] = C[63] = '"$"#,##0_);\\("$"#,##0\\)',
                    C[6] = C[64] = '"$"#,##0_);[Red]\\("$"#,##0\\)',
                    C[7] = C[65] = '"$"#,##0.00_);\\("$"#,##0.00\\)',
                    C[8] = C[66] = '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
                    C[41] = '_(* #,##0_);_(* \\(#,##0\\);_(* "-"_);_(@_)',
                    C[42] = '_("$"* #,##0_);_("$"* \\(#,##0\\);_("$"* "-"_);_(@_)',
                    C[43] = '_(* #,##0.00_);_(* \\(#,##0.00\\);_(* "-"??_);_(@_)',
                    C[44] = '_("$"* #,##0.00_);_("$"* \\(#,##0.00\\);_("$"* "-"??_);_(@_)';
                function S(J, G, le) {
                    for (var pe = J < 0 ? -1 : 1, oe = J * pe, Fe = 0, ae = 1, Ne = 0, qe = 1, _e = 0, Pe = 0, Ue = Math.floor(oe); _e < G && (Ue = Math.floor(oe),
                        Ne = Ue * ae + Fe,
                        Pe = Ue * _e + qe,
                        !(oe - Ue < 5e-8));)
                        oe = 1 / (oe - Ue),
                            Fe = ae,
                            ae = Ne,
                            qe = _e,
                            _e = Pe;
                    if (Pe > G && (_e > G ? (Pe = qe,
                        Ne = Fe) : (Pe = _e,
                            Ne = ae)),
                        !le)
                        return [0, pe * Ne, Pe];
                    var ze = Math.floor(pe * Ne / Pe);
                    return [ze, pe * Ne - ze * Pe, Pe]
                }
                function _(J, G, le) {
                    if (J > 2958465 || J < 0)
                        return null;
                    var pe = J | 0
                        , oe = Math.floor(86400 * (J - pe))
                        , Fe = 0
                        , ae = []
                        , Ne = {
                            D: pe,
                            T: oe,
                            u: 86400 * (J - pe) - oe,
                            y: 0,
                            m: 0,
                            d: 0,
                            H: 0,
                            M: 0,
                            S: 0,
                            q: 0
                        };
                    if (Math.abs(Ne.u) < 1e-6 && (Ne.u = 0),
                        G && G.date1904 && (pe += 1462),
                        Ne.u > .9999 && (Ne.u = 0,
                            ++oe == 86400 && (Ne.T = oe = 0,
                                ++pe,
                                ++Ne.D)),
                        pe === 60)
                        ae = le ? [1317, 10, 29] : [1900, 2, 29],
                            Fe = 3;
                    else if (pe === 0)
                        ae = le ? [1317, 8, 29] : [1900, 1, 0],
                            Fe = 6;
                    else {
                        pe > 60 && --pe;
                        var qe = new Date(1900, 0, 1);
                        qe.setDate(qe.getDate() + pe - 1),
                            ae = [qe.getFullYear(), qe.getMonth() + 1, qe.getDate()],
                            Fe = qe.getDay(),
                            pe < 60 && (Fe = (Fe + 6) % 7),
                            le && (Fe = E(qe, ae))
                    }
                    return Ne.y = ae[0],
                        Ne.m = ae[1],
                        Ne.d = ae[2],
                        Ne.S = oe % 60,
                        oe = Math.floor(oe / 60),
                        Ne.M = oe % 60,
                        oe = Math.floor(oe / 60),
                        Ne.H = oe,
                        Ne.q = Fe,
                        Ne
                }
                n.parse_date_code = _;
                var T = new Date(1899, 11, 31, 0, 0, 0)
                    , A = T.getTime()
                    , R = new Date(1900, 2, 1, 0, 0, 0);
                function I(J, G) {
                    var le = J.getTime();
                    return G ? le -= 1461 * 24 * 60 * 60 * 1e3 : J >= R && (le += 24 * 60 * 60 * 1e3),
                        (le - (A + (J.getTimezoneOffset() - T.getTimezoneOffset()) * 6e4)) / (24 * 60 * 60 * 1e3)
                }
                function F(J) {
                    return J.toString(10)
                }
                n._general_int = F;
                var N = function () {
                    var G = /(?:\.0*|(\.\d*[1-9])0+)$/;
                    function le(_e) {
                        return _e.indexOf(".") == -1 ? _e : _e.replace(G, "$1")
                    }
                    var pe = /(?:\.0*|(\.\d*[1-9])0+)[Ee]/
                        , oe = /(E[+-])(\d)$/;
                    function Fe(_e) {
                        return _e.indexOf("E") == -1 ? _e : _e.replace(pe, "$1E").replace(oe, "$10$2")
                    }
                    function ae(_e) {
                        var Pe = _e < 0 ? 12 : 11
                            , Ue = le(_e.toFixed(12));
                        return Ue.length <= Pe || (Ue = _e.toPrecision(10),
                            Ue.length <= Pe) ? Ue : _e.toExponential(5)
                    }
                    function Ne(_e) {
                        var Pe = le(_e.toFixed(11));
                        return Pe.length > (_e < 0 ? 12 : 11) || Pe === "0" || Pe === "-0" ? _e.toPrecision(6) : Pe
                    }
                    function qe(_e) {
                        var Pe = Math.floor(Math.log(Math.abs(_e)) * Math.LOG10E), Ue;
                        return Pe >= -4 && Pe <= -1 ? Ue = _e.toPrecision(10 + Pe) : Math.abs(Pe) <= 9 ? Ue = ae(_e) : Pe === 10 ? Ue = _e.toFixed(10).substr(0, 12) : Ue = Ne(_e),
                            le(Fe(Ue.toUpperCase()))
                    }
                    return qe
                }();
                n._general_num = N;
                function D(J, G) {
                    switch (typeof J) {
                        case "string":
                            return J;
                        case "boolean":
                            return J ? "TRUE" : "FALSE";
                        case "number":
                            return (J | 0) === J ? J.toString(10) : N(J);
                        case "undefined":
                            return "";
                        case "object":
                            if (J == null)
                                return "";
                            if (J instanceof Date)
                                return ue(14, I(J, G && G.date1904), G)
                    }
                    throw new Error("unsupported value in General format: " + J)
                }
                n._general = D;
                function E(J, G) {
                    G[0] -= 581;
                    var le = J.getDay();
                    return J < 60 && (le = (le + 6) % 7),
                        le
                }
                var P = "\u0E50\u0E51\u0E52\u0E53\u0E54\u0E55\u0E56\u0E57\u0E58\u0E59".split("");
                function z(J, G, le, pe) {
                    var oe = "", Fe = 0, ae = 0, Ne = le.y, qe, _e = 0;
                    switch (J) {
                        case 98:
                            Ne = le.y + 543;
                        case 121:
                            switch (G.length) {
                                case 1:
                                case 2:
                                    qe = Ne % 100,
                                        _e = 2;
                                    break;
                                default:
                                    qe = Ne % 1e4,
                                        _e = 4;
                                    break
                            }
                            break;
                        case 109:
                            switch (G.length) {
                                case 1:
                                case 2:
                                    qe = le.m,
                                        _e = G.length;
                                    break;
                                case 3:
                                    return v[le.m - 1][1];
                                case 5:
                                    return v[le.m - 1][0];
                                default:
                                    return v[le.m - 1][2]
                            }
                            break;
                        case 100:
                            switch (G.length) {
                                case 1:
                                case 2:
                                    qe = le.d,
                                        _e = G.length;
                                    break;
                                case 3:
                                    return y[le.q][0];
                                default:
                                    return y[le.q][1]
                            }
                            break;
                        case 104:
                            switch (G.length) {
                                case 1:
                                case 2:
                                    qe = 1 + (le.H + 11) % 12,
                                        _e = G.length;
                                    break;
                                default:
                                    throw "bad hour format: " + G
                            }
                            break;
                        case 72:
                            switch (G.length) {
                                case 1:
                                case 2:
                                    qe = le.H,
                                        _e = G.length;
                                    break;
                                default:
                                    throw "bad hour format: " + G
                            }
                            break;
                        case 77:
                            switch (G.length) {
                                case 1:
                                case 2:
                                    qe = le.M,
                                        _e = G.length;
                                    break;
                                default:
                                    throw "bad minute format: " + G
                            }
                            break;
                        case 115:
                            if (G != "s" && G != "ss" && G != ".0" && G != ".00" && G != ".000")
                                throw "bad second format: " + G;
                            return le.u === 0 && (G == "s" || G == "ss") ? a(le.S, G.length) : (pe >= 2 ? ae = pe === 3 ? 1e3 : 100 : ae = pe === 1 ? 10 : 1,
                                Fe = Math.round(ae * (le.S + le.u)),
                                Fe >= 60 * ae && (Fe = 0),
                                G === "s" ? Fe === 0 ? "0" : "" + Fe / ae : (oe = a(Fe, 2 + pe),
                                    G === "ss" ? oe.substr(0, 2) : "." + oe.substr(2, G.length - 1)));
                        case 90:
                            switch (G) {
                                case "[h]":
                                case "[hh]":
                                    qe = le.D * 24 + le.H;
                                    break;
                                case "[m]":
                                case "[mm]":
                                    qe = (le.D * 24 + le.H) * 60 + le.M;
                                    break;
                                case "[s]":
                                case "[ss]":
                                    qe = ((le.D * 24 + le.H) * 60 + le.M) * 60 + Math.round(le.S + le.u);
                                    break;
                                default:
                                    throw "bad abstime format: " + G
                            }
                            _e = G.length === 3 ? 1 : 2;
                            break;
                        case 101:
                            qe = Ne,
                                _e = 1;
                            break
                    }
                    var Pe = _e > 0 ? a(qe, _e) : "";
                    return Pe
                }
                function O(J) {
                    var G = 3;
                    if (J.length <= G)
                        return J;
                    for (var le = J.length % G, pe = J.substr(0, le); le != J.length; le += G)
                        pe += (pe.length > 0 ? "," : "") + J.substr(le, G);
                    return pe
                }
                var V = function () {
                    var G = /%/g;
                    function le(Ee, ge, ke) {
                        var dt = ge.replace(G, "")
                            , De = ge.length - dt.length;
                        return V(Ee, dt, ke * Math.pow(10, 2 * De)) + l("%", De)
                    }
                    function pe(Ee, ge, ke) {
                        for (var dt = ge.length - 1; ge.charCodeAt(dt - 1) === 44;)
                            --dt;
                        return V(Ee, ge.substr(0, dt), ke / Math.pow(10, 3 * (ge.length - dt)))
                    }
                    function oe(Ee, ge) {
                        var ke, dt = Ee.indexOf("E") - Ee.indexOf(".") - 1;
                        if (Ee.match(/^#+0.0E\+0$/)) {
                            if (ge == 0)
                                return "0.0E+0";
                            if (ge < 0)
                                return "-" + oe(Ee, -ge);
                            var De = Ee.indexOf(".");
                            De === -1 && (De = Ee.indexOf("E"));
                            var Ce = Math.floor(Math.log(ge) * Math.LOG10E) % De;
                            if (Ce < 0 && (Ce += De),
                                ke = (ge / Math.pow(10, Ce)).toPrecision(dt + 1 + (De + Ce) % De),
                                ke.indexOf("e") === -1) {
                                var St = Math.floor(Math.log(ge) * Math.LOG10E);
                                for (ke.indexOf(".") === -1 ? ke = ke.charAt(0) + "." + ke.substr(1) + "E+" + (St - ke.length + Ce) : ke += "E+" + (St - Ce); ke.substr(0, 2) === "0.";)
                                    ke = ke.charAt(0) + ke.substr(2, De) + "." + ke.substr(2 + De),
                                        ke = ke.replace(/^0+([1-9])/, "$1").replace(/^0+\./, "0.");
                                ke = ke.replace(/\+-/, "-")
                            }
                            ke = ke.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function (rl, ml, al, Ot) {
                                return ml + al + Ot.substr(0, (De + Ce) % De) + "." + Ot.substr(Ce) + "E"
                            })
                        } else
                            ke = ge.toExponential(dt);
                        return Ee.match(/E\+00$/) && ke.match(/e[+-]\d$/) && (ke = ke.substr(0, ke.length - 1) + "0" + ke.charAt(ke.length - 1)),
                            Ee.match(/E\-/) && ke.match(/e\+/) && (ke = ke.replace(/e\+/, "e")),
                            ke.replace("e", "E")
                    }
                    var Fe = /# (\?+)( ?)\/( ?)(\d+)/;
                    function ae(Ee, ge, ke) {
                        var dt = parseInt(Ee[4], 10)
                            , De = Math.round(ge * dt)
                            , Ce = Math.floor(De / dt)
                            , St = De - Ce * dt
                            , rl = dt;
                        return ke + (Ce === 0 ? "" : "" + Ce) + " " + (St === 0 ? l(" ", Ee[1].length + 1 + Ee[4].length) : o(St, Ee[1].length) + Ee[2] + "/" + Ee[3] + a(rl, Ee[4].length))
                    }
                    function Ne(Ee, ge, ke) {
                        return ke + (ge === 0 ? "" : "" + ge) + l(" ", Ee[1].length + 2 + Ee[4].length)
                    }
                    var qe = /^#*0*\.([0#]+)/
                        , _e = /\).*[0#]/
                        , Pe = /\(###\) ###\\?-####/;
                    function Ue(Ee) {
                        for (var ge = "", ke, dt = 0; dt != Ee.length; ++dt)
                            switch (ke = Ee.charCodeAt(dt)) {
                                case 35:
                                    break;
                                case 63:
                                    ge += " ";
                                    break;
                                case 48:
                                    ge += "0";
                                    break;
                                default:
                                    ge += String.fromCharCode(ke)
                            }
                        return ge
                    }
                    function ze(Ee, ge) {
                        var ke = Math.pow(10, ge);
                        return "" + Math.round(Ee * ke) / ke
                    }
                    function et(Ee, ge) {
                        var ke = Ee - Math.floor(Ee)
                            , dt = Math.pow(10, ge);
                        return ge < ("" + Math.round(ke * dt)).length ? 0 : Math.round(ke * dt)
                    }
                    function gt(Ee, ge) {
                        return ge < ("" + Math.round((Ee - Math.floor(Ee)) * Math.pow(10, ge))).length ? 1 : 0
                    }
                    function Tt(Ee) {
                        return Ee < 2147483647 && Ee > -2147483648 ? "" + (Ee >= 0 ? Ee | 0 : Ee - 1 | 0) : "" + Math.floor(Ee)
                    }
                    function st(Ee, ge, ke) {
                        if (Ee.charCodeAt(0) === 40 && !ge.match(_e)) {
                            var dt = ge.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
                            return ke >= 0 ? st("n", dt, ke) : "(" + st("n", dt, -ke) + ")"
                        }
                        if (ge.charCodeAt(ge.length - 1) === 44)
                            return pe(Ee, ge, ke);
                        if (ge.indexOf("%") !== -1)
                            return le(Ee, ge, ke);
                        if (ge.indexOf("E") !== -1)
                            return oe(ge, ke);
                        if (ge.charCodeAt(0) === 36)
                            return "$" + st(Ee, ge.substr(ge.charAt(1) == " " ? 2 : 1), ke);
                        var De, Ce, St, rl, ml = Math.abs(ke), al = ke < 0 ? "-" : "";
                        if (ge.match(/^00+$/))
                            return al + m(ml, ge.length);
                        if (ge.match(/^[#?]+$/))
                            return De = m(ke, 0),
                                De === "0" && (De = ""),
                                De.length > ge.length ? De : Ue(ge.substr(0, ge.length - De.length)) + De;
                        if (Ce = ge.match(Fe))
                            return ae(Ce, ml, al);
                        if (ge.match(/^#+0+$/))
                            return al + m(ml, ge.length - ge.indexOf("0"));
                        if (Ce = ge.match(qe))
                            return De = ze(ke, Ce[1].length).replace(/^([^\.]+)$/, "$1." + Ue(Ce[1])).replace(/\.$/, "." + Ue(Ce[1])).replace(/\.(\d*)$/, function (Z, re) {
                                return "." + re + l("0", Ue(Ce[1]).length - re.length)
                            }),
                                ge.indexOf("0.") !== -1 ? De : De.replace(/^0\./, ".");
                        if (ge = ge.replace(/^#+([0.])/, "$1"),
                            Ce = ge.match(/^(0*)\.(#*)$/))
                            return al + ze(ml, Ce[2].length).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, Ce[1].length ? "0." : ".");
                        if (Ce = ge.match(/^#{1,3},##0(\.?)$/))
                            return al + O(m(ml, 0));
                        if (Ce = ge.match(/^#,##0\.([#0]*0)$/))
                            return ke < 0 ? "-" + st(Ee, ge, -ke) : O("" + (Math.floor(ke) + gt(ke, Ce[1].length))) + "." + a(et(ke, Ce[1].length), Ce[1].length);
                        if (Ce = ge.match(/^#,#*,#0/))
                            return st(Ee, ge.replace(/^#,#*,/, ""), ke);
                        if (Ce = ge.match(/^([0#]+)(\\?-([0#]+))+$/))
                            return De = t(st(Ee, ge.replace(/[\\-]/g, ""), ke)),
                                St = 0,
                                t(t(ge.replace(/\\/g, "")).replace(/[0#]/g, function (Z) {
                                    return St < De.length ? De.charAt(St++) : Z === "0" ? "0" : ""
                                }));
                        if (ge.match(Pe))
                            return De = st(Ee, "##########", ke),
                                "(" + De.substr(0, 3) + ") " + De.substr(3, 3) + "-" + De.substr(6);
                        var Ot = "";
                        if (Ce = ge.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))
                            return St = Math.min(Ce[4].length, 7),
                                rl = S(ml, Math.pow(10, St) - 1, !1),
                                De = "" + al,
                                Ot = V("n", Ce[1], rl[1]),
                                Ot.charAt(Ot.length - 1) == " " && (Ot = Ot.substr(0, Ot.length - 1) + "0"),
                                De += Ot + Ce[2] + "/" + Ce[3],
                                Ot = s(rl[2], St),
                                Ot.length < Ce[4].length && (Ot = Ue(Ce[4].substr(Ce[4].length - Ot.length)) + Ot),
                                De += Ot,
                                De;
                        if (Ce = ge.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))
                            return St = Math.min(Math.max(Ce[1].length, Ce[4].length), 7),
                                rl = S(ml, Math.pow(10, St) - 1, !0),
                                al + (rl[0] || (rl[1] ? "" : "0")) + " " + (rl[1] ? o(rl[1], St) + Ce[2] + "/" + Ce[3] + s(rl[2], St) : l(" ", 2 * St + 1 + Ce[2].length + Ce[3].length));
                        if (Ce = ge.match(/^[#0?]+$/))
                            return De = m(ke, 0),
                                ge.length <= De.length ? De : Ue(ge.substr(0, ge.length - De.length)) + De;
                        if (Ce = ge.match(/^([#0?]+)\.([#0]+)$/)) {
                            De = "" + ke.toFixed(Math.min(Ce[2].length, 10)).replace(/([^0])0+$/, "$1"),
                                St = De.indexOf(".");
                            var Zl = ge.indexOf(".") - St
                                , Qa = ge.length - De.length - Zl;
                            return Ue(ge.substr(0, Zl) + De + ge.substr(ge.length - Qa))
                        }
                        if (Ce = ge.match(/^00,000\.([#0]*0)$/))
                            return St = et(ke, Ce[1].length),
                                ke < 0 ? "-" + st(Ee, ge, -ke) : O(Tt(ke)).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function (Z) {
                                    return "00," + (Z.length < 3 ? a(0, 3 - Z.length) : "") + Z
                                }) + "." + a(St, Ce[1].length);
                        switch (ge) {
                            case "###,##0.00":
                                return st(Ee, "#,##0.00", ke);
                            case "###,###":
                            case "##,###":
                            case "#,###":
                                var Un = O(m(ml, 0));
                                return Un !== "0" ? al + Un : "";
                            case "###,###.00":
                                return st(Ee, "###,##0.00", ke).replace(/^0\./, ".");
                            case "#,###.00":
                                return st(Ee, "#,##0.00", ke).replace(/^0\./, ".");
                            default:
                        }
                        throw new Error("unsupported format |" + ge + "|")
                    }
                    function yt(Ee, ge, ke) {
                        for (var dt = ge.length - 1; ge.charCodeAt(dt - 1) === 44;)
                            --dt;
                        return V(Ee, ge.substr(0, dt), ke / Math.pow(10, 3 * (ge.length - dt)))
                    }
                    function Ge(Ee, ge, ke) {
                        var dt = ge.replace(G, "")
                            , De = ge.length - dt.length;
                        return V(Ee, dt, ke * Math.pow(10, 2 * De)) + l("%", De)
                    }
                    function Se(Ee, ge) {
                        var ke, dt = Ee.indexOf("E") - Ee.indexOf(".") - 1;
                        if (Ee.match(/^#+0.0E\+0$/)) {
                            if (ge == 0)
                                return "0.0E+0";
                            if (ge < 0)
                                return "-" + Se(Ee, -ge);
                            var De = Ee.indexOf(".");
                            De === -1 && (De = Ee.indexOf("E"));
                            var Ce = Math.floor(Math.log(ge) * Math.LOG10E) % De;
                            if (Ce < 0 && (Ce += De),
                                ke = (ge / Math.pow(10, Ce)).toPrecision(dt + 1 + (De + Ce) % De),
                                !ke.match(/[Ee]/)) {
                                var St = Math.floor(Math.log(ge) * Math.LOG10E);
                                ke.indexOf(".") === -1 ? ke = ke.charAt(0) + "." + ke.substr(1) + "E+" + (St - ke.length + Ce) : ke += "E+" + (St - Ce),
                                    ke = ke.replace(/\+-/, "-")
                            }
                            ke = ke.replace(/^([+-]?)(\d*)\.(\d*)[Ee]/, function (rl, ml, al, Ot) {
                                return ml + al + Ot.substr(0, (De + Ce) % De) + "." + Ot.substr(Ce) + "E"
                            })
                        } else
                            ke = ge.toExponential(dt);
                        return Ee.match(/E\+00$/) && ke.match(/e[+-]\d$/) && (ke = ke.substr(0, ke.length - 1) + "0" + ke.charAt(ke.length - 1)),
                            Ee.match(/E\-/) && ke.match(/e\+/) && (ke = ke.replace(/e\+/, "e")),
                            ke.replace("e", "E")
                    }
                    function Qe(Ee, ge, ke) {
                        if (Ee.charCodeAt(0) === 40 && !ge.match(_e)) {
                            var dt = ge.replace(/\( */, "").replace(/ \)/, "").replace(/\)/, "");
                            return ke >= 0 ? Qe("n", dt, ke) : "(" + Qe("n", dt, -ke) + ")"
                        }
                        if (ge.charCodeAt(ge.length - 1) === 44)
                            return yt(Ee, ge, ke);
                        if (ge.indexOf("%") !== -1)
                            return Ge(Ee, ge, ke);
                        if (ge.indexOf("E") !== -1)
                            return Se(ge, ke);
                        if (ge.charCodeAt(0) === 36)
                            return "$" + Qe(Ee, ge.substr(ge.charAt(1) == " " ? 2 : 1), ke);
                        var De, Ce, St, rl, ml = Math.abs(ke), al = ke < 0 ? "-" : "";
                        if (ge.match(/^00+$/))
                            return al + a(ml, ge.length);
                        if (ge.match(/^[#?]+$/))
                            return De = "" + ke,
                                ke === 0 && (De = ""),
                                De.length > ge.length ? De : Ue(ge.substr(0, ge.length - De.length)) + De;
                        if (Ce = ge.match(Fe))
                            return Ne(Ce, ml, al);
                        if (ge.match(/^#+0+$/))
                            return al + a(ml, ge.length - ge.indexOf("0"));
                        if (Ce = ge.match(qe))
                            return De = ("" + ke).replace(/^([^\.]+)$/, "$1." + Ue(Ce[1])).replace(/\.$/, "." + Ue(Ce[1])),
                                De = De.replace(/\.(\d*)$/, function (Z, re) {
                                    return "." + re + l("0", Ue(Ce[1]).length - re.length)
                                }),
                                ge.indexOf("0.") !== -1 ? De : De.replace(/^0\./, ".");
                        if (ge = ge.replace(/^#+([0.])/, "$1"),
                            Ce = ge.match(/^(0*)\.(#*)$/))
                            return al + ("" + ml).replace(/\.(\d*[1-9])0*$/, ".$1").replace(/^(-?\d*)$/, "$1.").replace(/^0\./, Ce[1].length ? "0." : ".");
                        if (Ce = ge.match(/^#{1,3},##0(\.?)$/))
                            return al + O("" + ml);
                        if (Ce = ge.match(/^#,##0\.([#0]*0)$/))
                            return ke < 0 ? "-" + Qe(Ee, ge, -ke) : O("" + ke) + "." + l("0", Ce[1].length);
                        if (Ce = ge.match(/^#,#*,#0/))
                            return Qe(Ee, ge.replace(/^#,#*,/, ""), ke);
                        if (Ce = ge.match(/^([0#]+)(\\?-([0#]+))+$/))
                            return De = t(Qe(Ee, ge.replace(/[\\-]/g, ""), ke)),
                                St = 0,
                                t(t(ge.replace(/\\/g, "")).replace(/[0#]/g, function (Z) {
                                    return St < De.length ? De.charAt(St++) : Z === "0" ? "0" : ""
                                }));
                        if (ge.match(Pe))
                            return De = Qe(Ee, "##########", ke),
                                "(" + De.substr(0, 3) + ") " + De.substr(3, 3) + "-" + De.substr(6);
                        var Ot = "";
                        if (Ce = ge.match(/^([#0?]+)( ?)\/( ?)([#0?]+)/))
                            return St = Math.min(Ce[4].length, 7),
                                rl = S(ml, Math.pow(10, St) - 1, !1),
                                De = "" + al,
                                Ot = V("n", Ce[1], rl[1]),
                                Ot.charAt(Ot.length - 1) == " " && (Ot = Ot.substr(0, Ot.length - 1) + "0"),
                                De += Ot + Ce[2] + "/" + Ce[3],
                                Ot = s(rl[2], St),
                                Ot.length < Ce[4].length && (Ot = Ue(Ce[4].substr(Ce[4].length - Ot.length)) + Ot),
                                De += Ot,
                                De;
                        if (Ce = ge.match(/^# ([#0?]+)( ?)\/( ?)([#0?]+)/))
                            return St = Math.min(Math.max(Ce[1].length, Ce[4].length), 7),
                                rl = S(ml, Math.pow(10, St) - 1, !0),
                                al + (rl[0] || (rl[1] ? "" : "0")) + " " + (rl[1] ? o(rl[1], St) + Ce[2] + "/" + Ce[3] + s(rl[2], St) : l(" ", 2 * St + 1 + Ce[2].length + Ce[3].length));
                        if (Ce = ge.match(/^[#0?]+$/))
                            return De = "" + ke,
                                ge.length <= De.length ? De : Ue(ge.substr(0, ge.length - De.length)) + De;
                        if (Ce = ge.match(/^([#0]+)\.([#0]+)$/)) {
                            De = "" + ke.toFixed(Math.min(Ce[2].length, 10)).replace(/([^0])0+$/, "$1"),
                                St = De.indexOf(".");
                            var Zl = ge.indexOf(".") - St
                                , Qa = ge.length - De.length - Zl;
                            return Ue(ge.substr(0, Zl) + De + ge.substr(ge.length - Qa))
                        }
                        if (Ce = ge.match(/^00,000\.([#0]*0)$/))
                            return ke < 0 ? "-" + Qe(Ee, ge, -ke) : O("" + ke).replace(/^\d,\d{3}$/, "0$&").replace(/^\d*$/, function (Z) {
                                return "00," + (Z.length < 3 ? a(0, 3 - Z.length) : "") + Z
                            }) + "." + a(0, Ce[1].length);
                        switch (ge) {
                            case "###,###":
                            case "##,###":
                            case "#,###":
                                var Un = O("" + ml);
                                return Un !== "0" ? al + Un : "";
                            default:
                                if (ge.match(/\.[0#?]*$/))
                                    return Qe(Ee, ge.slice(0, ge.lastIndexOf(".")), ke) + Ue(ge.slice(ge.lastIndexOf(".")))
                        }
                        throw new Error("unsupported format |" + ge + "|")
                    }
                    return function (ge, ke, dt) {
                        return (dt | 0) === dt ? Qe(ge, ke, dt) : st(ge, ke, dt)
                    }
                }();
                function q(J) {
                    for (var G = [], le = !1, pe = 0, oe = 0; pe < J.length; ++pe)
                        switch (J.charCodeAt(pe)) {
                            case 34:
                                le = !le;
                                break;
                            case 95:
                            case 42:
                            case 92:
                                ++pe;
                                break;
                            case 59:
                                G[G.length] = J.substr(oe, pe - oe),
                                    oe = pe + 1
                        }
                    if (G[G.length] = J.substr(oe),
                        le === !0)
                        throw new Error("Format |" + J + "| unterminated string ");
                    return G
                }
                n._split = q;
                var Y = /\[[HhMmSs\u0E0A\u0E19\u0E17]*\]/;
                function X(J) {
                    for (var G = 0, le = "", pe = ""; G < J.length;)
                        switch (le = J.charAt(G)) {
                            case "G":
                                g(J, G) && (G += 6),
                                    G++;
                                break;
                            case '"':
                                for (; J.charCodeAt(++G) !== 34 && G < J.length;)
                                    ;
                                ++G;
                                break;
                            case "\\":
                                G += 2;
                                break;
                            case "_":
                                G += 2;
                                break;
                            case "@":
                                ++G;
                                break;
                            case "B":
                            case "b":
                                if (J.charAt(G + 1) === "1" || J.charAt(G + 1) === "2")
                                    return !0;
                            case "M":
                            case "D":
                            case "Y":
                            case "H":
                            case "S":
                            case "E":
                            case "m":
                            case "d":
                            case "y":
                            case "h":
                            case "s":
                            case "e":
                            case "g":
                                return !0;
                            case "A":
                            case "a":
                            case "\u4E0A":
                                if (J.substr(G, 3).toUpperCase() === "A/P" || J.substr(G, 5).toUpperCase() === "AM/PM" || J.substr(G, 5).toUpperCase() === "\u4E0A\u5348/\u4E0B\u5348")
                                    return !0;
                                ++G;
                                break;
                            case "[":
                                for (pe = le; J.charAt(G++) !== "]" && G < J.length;)
                                    pe += J.charAt(G);
                                if (pe.match(Y))
                                    return !0;
                                break;
                            case ".":
                            case "0":
                            case "#":
                                for (; G < J.length && ("0#?.,E+-%".indexOf(le = J.charAt(++G)) > -1 || le == "\\" && J.charAt(G + 1) == "-" && "0#".indexOf(J.charAt(G + 2)) > -1);)
                                    ;
                                break;
                            case "?":
                                for (; J.charAt(++G) === le;)
                                    ;
                                break;
                            case "*":
                                ++G,
                                    (J.charAt(G) == " " || J.charAt(G) == "*") && ++G;
                                break;
                            case "(":
                            case ")":
                                ++G;
                                break;
                            case "1":
                            case "2":
                            case "3":
                            case "4":
                            case "5":
                            case "6":
                            case "7":
                            case "8":
                            case "9":
                                for (; G < J.length && "0123456789".indexOf(J.charAt(++G)) > -1;)
                                    ;
                                break;
                            case " ":
                                ++G;
                                break;
                            default:
                                ++G;
                                break
                        }
                    return !1
                }
                n.is_date = X;
                function ee(J, G, le, pe) {
                    for (var oe = [], Fe = "", ae = 0, Ne = "", qe = "t", _e, Pe, Ue, ze = "H"; ae < J.length;)
                        switch (Ne = J.charAt(ae)) {
                            case "G":
                                if (!g(J, ae))
                                    throw new Error("unrecognized character " + Ne + " in " + J);
                                oe[oe.length] = {
                                    t: "G",
                                    v: "General"
                                },
                                    ae += 7;
                                break;
                            case '"':
                                for (Fe = ""; (Ue = J.charCodeAt(++ae)) !== 34 && ae < J.length;)
                                    Fe += String.fromCharCode(Ue);
                                oe[oe.length] = {
                                    t: "t",
                                    v: Fe
                                },
                                    ++ae;
                                break;
                            case "\\":
                                var et = J.charAt(++ae)
                                    , gt = et === "(" || et === ")" ? et : "t";
                                oe[oe.length] = {
                                    t: gt,
                                    v: et
                                },
                                    ++ae;
                                break;
                            case "_":
                                oe[oe.length] = {
                                    t: "t",
                                    v: " "
                                },
                                    ae += 2;
                                break;
                            case "@":
                                oe[oe.length] = {
                                    t: "T",
                                    v: G
                                },
                                    ++ae;
                                break;
                            case "B":
                            case "b":
                                if (J.charAt(ae + 1) === "1" || J.charAt(ae + 1) === "2") {
                                    if (_e == null && (_e = _(G, le, J.charAt(ae + 1) === "2"),
                                        _e == null))
                                        return "";
                                    oe[oe.length] = {
                                        t: "X",
                                        v: J.substr(ae, 2)
                                    },
                                        qe = Ne,
                                        ae += 2;
                                    break
                                }
                            case "M":
                            case "D":
                            case "Y":
                            case "H":
                            case "S":
                            case "E":
                                Ne = Ne.toLowerCase();
                            case "m":
                            case "d":
                            case "y":
                            case "h":
                            case "s":
                            case "e":
                            case "g":
                                if (G < 0)
                                    return "";
                                if (_e == null && (_e = _(G, le),
                                    _e == null))
                                    return "#####";
                                for (Fe = Ne; ++ae < J.length && J.charAt(ae).toLowerCase() === Ne;)
                                    Fe += Ne;
                                Ne === "m" && qe.toLowerCase() === "h" && (Ne = "M"),
                                    Ne === "h" && (Ne = ze),
                                    oe[oe.length] = {
                                        t: Ne,
                                        v: Fe
                                    },
                                    qe = Ne;
                                break;
                            case "A":
                            case "a":
                            case "\u4E0A":
                                var Tt = {
                                    t: Ne,
                                    v: Ne
                                };
                                if (_e == null && (_e = _(G, le)),
                                    J.substr(ae, 3).toUpperCase() === "A/P" ? (_e != null && (Tt.v = _e.H >= 12 ? "P" : "A"),
                                        Tt.t = "T",
                                        ze = "h",
                                        ae += 3) : J.substr(ae, 5).toUpperCase() === "AM/PM" ? (_e != null && (Tt.v = _e.H >= 12 ? "PM" : "AM"),
                                            Tt.t = "T",
                                            ae += 5,
                                            ze = "h") : J.substr(ae, 5).toUpperCase() === "\u4E0A\u5348/\u4E0B\u5348" ? (_e != null && (Tt.v = _e.H >= 12 ? "\u4E0B\u5348" : "\u4E0A\u5348"),
                                                Tt.t = "T",
                                                ae += 5,
                                                ze = "h") : (Tt.t = "t",
                                                    ++ae),
                                    _e == null && Tt.t === "T")
                                    return "";
                                oe[oe.length] = Tt,
                                    qe = Ne;
                                break;
                            case "[":
                                for (Fe = Ne; J.charAt(ae++) !== "]" && ae < J.length;)
                                    Fe += J.charAt(ae);
                                if (Fe.slice(-1) !== "]")
                                    throw 'unterminated "[" block: |' + Fe + "|";
                                if (Fe.match(Y)) {
                                    if (_e == null && (_e = _(G, le),
                                        _e == null))
                                        return "";
                                    oe[oe.length] = {
                                        t: "Z",
                                        v: Fe.toLowerCase()
                                    },
                                        qe = Fe.charAt(1)
                                } else
                                    Fe.indexOf("$") > -1 && (Fe = (Fe.match(/\$([^-\[\]]*)/) || [])[1] || "$",
                                        X(J) || (oe[oe.length] = {
                                            t: "t",
                                            v: Fe
                                        }));
                                break;
                            case ".":
                                if (_e != null) {
                                    for (Fe = Ne; ++ae < J.length && (Ne = J.charAt(ae)) === "0";)
                                        Fe += Ne;
                                    oe[oe.length] = {
                                        t: "s",
                                        v: Fe
                                    };
                                    break
                                }
                            case "0":
                            case "#":
                                for (Fe = Ne; ++ae < J.length && "0#?.,E+-%".indexOf(Ne = J.charAt(ae)) > -1;)
                                    Fe += Ne;
                                oe[oe.length] = {
                                    t: "n",
                                    v: Fe
                                };
                                break;
                            case "?":
                                for (Fe = Ne; J.charAt(++ae) === Ne;)
                                    Fe += Ne;
                                oe[oe.length] = {
                                    t: Ne,
                                    v: Fe
                                },
                                    qe = Ne;
                                break;
                            case "*":
                                ++ae,
                                    (J.charAt(ae) == " " || J.charAt(ae) == "*") && ++ae;
                                break;
                            case "(":
                            case ")":
                                oe[oe.length] = {
                                    t: pe === 1 ? "t" : Ne,
                                    v: Ne
                                },
                                    ++ae;
                                break;
                            case "1":
                            case "2":
                            case "3":
                            case "4":
                            case "5":
                            case "6":
                            case "7":
                            case "8":
                            case "9":
                                for (Fe = Ne; ae < J.length && "0123456789".indexOf(J.charAt(++ae)) > -1;)
                                    Fe += J.charAt(ae);
                                oe[oe.length] = {
                                    t: "D",
                                    v: Fe
                                };
                                break;
                            case " ":
                                oe[oe.length] = {
                                    t: Ne,
                                    v: Ne
                                },
                                    ++ae;
                                break;
                            case "$":
                                oe[oe.length] = {
                                    t: "t",
                                    v: "$"
                                },
                                    ++ae;
                                break;
                            default:
                                if ("\xA4\u0E3FBsBr\u20B5\u20A1\u20AB\u0192FtRs.\u20ADkr\xA3\u20A4Lm\u20A5\u20A6\u20B1PQRSkRp\u09F2\u09F3R$S/.\u3012\u20AE\u20A9\xA5NT\uFFE5z\u0142\u20B4\u20AA\u17DB\u0440\u0443\u0431\u20AC\uFF04,$-+/():!^&'~{}<>=\u20ACacfijklopqrtuvwxzP$\uFFE5LekdinAf$dhAflRial?\uFFE1BirrKzMOPPGKRsGsB/R$\u0440\u0440levkrKMzBsPNuFBuKPkrRD$NfkCFA?CVEGMDFrCDHTGNAfLFdjKGSFGGHSRielKCFknKshLSLL\uFFE1LtRFRONArRfMWKRMMURsMROS/KMDLMTnRC$kr\u20ACGELCHFSLLSCRDbSZLSDGSOSSomFCFPTShT$VUVQUGX\u0433\u0440\u043DsomWSTNT$FtDramRpZMWFCFA".indexOf(Ne) === -1)
                                    throw new Error("unrecognized character " + Ne + " in " + J);
                                oe[oe.length] = {
                                    t: "t",
                                    v: Ne
                                },
                                    ++ae;
                                break
                        }
                    var st = 0, yt = 0, Ge;
                    for (ae = oe.length - 1,
                        qe = "t"; ae >= 0; --ae)
                        switch (oe[ae].t) {
                            case "h":
                            case "H":
                                oe[ae].t = ze,
                                    qe = "h",
                                    st < 1 && (st = 1);
                                break;
                            case "s":
                                (Ge = oe[ae].v.match(/\.0+$/)) && (yt = Math.max(yt, Ge[0].length - 1)),
                                    st < 3 && (st = 3);
                            case "d":
                            case "y":
                            case "M":
                            case "e":
                                qe = oe[ae].t;
                                break;
                            case "m":
                                qe === "s" && (oe[ae].t = "M",
                                    st < 2 && (st = 2));
                                break;
                            case "X":
                                break;
                            case "Z":
                                st < 1 && oe[ae].v.match(/[Hh]/) && (st = 1),
                                    st < 2 && oe[ae].v.match(/[Mm]/) && (st = 2),
                                    st < 3 && oe[ae].v.match(/[Ss]/) && (st = 3)
                        }
                    switch (st) {
                        case 0:
                            break;
                        case 1:
                            _e.u >= .5 && (_e.u = 0,
                                ++_e.S),
                                _e.S >= 60 && (_e.S = 0,
                                    ++_e.M),
                                _e.M >= 60 && (_e.M = 0,
                                    ++_e.H);
                            break;
                        case 2:
                            _e.u >= .5 && (_e.u = 0,
                                ++_e.S),
                                _e.S >= 60 && (_e.S = 0,
                                    ++_e.M);
                            break
                    }
                    var Se = "", Qe;
                    for (ae = 0; ae < oe.length; ++ae)
                        switch (oe[ae].t) {
                            case "t":
                            case "T":
                            case " ":
                            case "D":
                                break;
                            case "X":
                                oe[ae].v = "",
                                    oe[ae].t = ";";
                                break;
                            case "d":
                            case "m":
                            case "y":
                            case "h":
                            case "H":
                            case "M":
                            case "s":
                            case "e":
                            case "b":
                            case "Z":
                                oe[ae].v = z(oe[ae].t.charCodeAt(0), oe[ae].v, _e, yt),
                                    oe[ae].t = "t";
                                break;
                            case "n":
                            case "?":
                                for (Qe = ae + 1; oe[Qe] != null && ((Ne = oe[Qe].t) === "?" || Ne === "D" || (Ne === " " || Ne === "t") && oe[Qe + 1] != null && (oe[Qe + 1].t === "?" || oe[Qe + 1].t === "t" && oe[Qe + 1].v === "/") || oe[ae].t === "(" && (Ne === " " || Ne === "n" || Ne === ")") || Ne === "t" && (oe[Qe].v === "/" || oe[Qe].v === " " && oe[Qe + 1] != null && oe[Qe + 1].t == "?"));)
                                    oe[ae].v += oe[Qe].v,
                                        oe[Qe] = {
                                            v: "",
                                            t: ";"
                                        },
                                        ++Qe;
                                Se += oe[ae].v,
                                    ae = Qe - 1;
                                break;
                            case "G":
                                oe[ae].t = "t",
                                    oe[ae].v = D(G, le);
                                break
                        }
                    var Ee = "", ge, ke;
                    if (Se.length > 0) {
                        Se.charCodeAt(0) == 40 ? (ge = G < 0 && Se.charCodeAt(0) === 45 ? -G : G,
                            ke = V("n", Se, ge)) : (ge = G < 0 && pe > 1 ? -G : G,
                                ke = V("n", Se, ge),
                                ge < 0 && oe[0] && oe[0].t == "t" && (ke = ke.substr(1),
                                    oe[0].v = "-" + oe[0].v)),
                            Qe = ke.length - 1;
                        var dt = oe.length;
                        for (ae = 0; ae < oe.length; ++ae)
                            if (oe[ae] != null && oe[ae].t != "t" && oe[ae].v.indexOf(".") > -1) {
                                dt = ae;
                                break
                            }
                        var De = oe.length;
                        if (dt === oe.length && ke.indexOf("E") === -1) {
                            for (ae = oe.length - 1; ae >= 0; --ae)
                                oe[ae] == null || "n?".indexOf(oe[ae].t) === -1 || (Qe >= oe[ae].v.length - 1 ? (Qe -= oe[ae].v.length,
                                    oe[ae].v = ke.substr(Qe + 1, oe[ae].v.length)) : Qe < 0 ? oe[ae].v = "" : (oe[ae].v = ke.substr(0, Qe + 1),
                                        Qe = -1),
                                    oe[ae].t = "t",
                                    De = ae);
                            Qe >= 0 && De < oe.length && (oe[De].v = ke.substr(0, Qe + 1) + oe[De].v)
                        } else if (dt !== oe.length && ke.indexOf("E") === -1) {
                            for (Qe = ke.indexOf(".") - 1,
                                ae = dt; ae >= 0; --ae)
                                if (!(oe[ae] == null || "n?".indexOf(oe[ae].t) === -1)) {
                                    for (Pe = oe[ae].v.indexOf(".") > -1 && ae === dt ? oe[ae].v.indexOf(".") - 1 : oe[ae].v.length - 1,
                                        Ee = oe[ae].v.substr(Pe + 1); Pe >= 0; --Pe)
                                        Qe >= 0 && (oe[ae].v.charAt(Pe) === "0" || oe[ae].v.charAt(Pe) === "#") && (Ee = ke.charAt(Qe--) + Ee);
                                    oe[ae].v = Ee,
                                        oe[ae].t = "t",
                                        De = ae
                                }
                            for (Qe >= 0 && De < oe.length && (oe[De].v = ke.substr(0, Qe + 1) + oe[De].v),
                                Qe = ke.indexOf(".") + 1,
                                ae = dt; ae < oe.length; ++ae)
                                if (!(oe[ae] == null || "n?(".indexOf(oe[ae].t) === -1 && ae !== dt)) {
                                    for (Pe = oe[ae].v.indexOf(".") > -1 && ae === dt ? oe[ae].v.indexOf(".") + 1 : 0,
                                        Ee = oe[ae].v.substr(0, Pe); Pe < oe[ae].v.length; ++Pe)
                                        Qe < ke.length && (Ee += ke.charAt(Qe++));
                                    oe[ae].v = Ee,
                                        oe[ae].t = "t",
                                        De = ae
                                }
                        }
                    }
                    for (ae = 0; ae < oe.length; ++ae)
                        oe[ae] != null && "n?".indexOf(oe[ae].t) > -1 && (ge = pe > 1 && G < 0 && ae > 0 && oe[ae - 1].v === "-" ? -G : G,
                            oe[ae].v = V(oe[ae].t, oe[ae].v, ge),
                            oe[ae].t = "t");
                    var Ce = "";
                    for (ae = 0; ae !== oe.length; ++ae)
                        oe[ae] != null && (Ce += oe[ae].v);
                    return Ce
                }
                n._eval = ee;
                var te = /\[[=<>]/
                    , ce = /\[(=|>[=]?|<[>=]?)(-?\d+(?:\.\d*)?)\]/;
                function se(J, G) {
                    if (G == null)
                        return !1;
                    var le = parseFloat(G[2]);
                    switch (G[1]) {
                        case "=":
                            if (J == le)
                                return !0;
                            break;
                        case ">":
                            if (J > le)
                                return !0;
                            break;
                        case "<":
                            if (J < le)
                                return !0;
                            break;
                        case "<>":
                            if (J != le)
                                return !0;
                            break;
                        case ">=":
                            if (J >= le)
                                return !0;
                            break;
                        case "<=":
                            if (J <= le)
                                return !0;
                            break
                    }
                    return !1
                }
                function ie(J, G) {
                    var le = q(J)
                        , pe = le.length
                        , oe = le[pe - 1].indexOf("@");
                    if (pe < 4 && oe > -1 && --pe,
                        le.length > 4)
                        throw new Error("cannot find right format for |" + le.join("|") + "|");
                    if (typeof G != "number")
                        return [4, le.length === 4 || oe > -1 ? le[le.length - 1] : "@"];
                    switch (le.length) {
                        case 1:
                            le = oe > -1 ? ["General", "General", "General", le[0]] : [le[0], le[0], le[0], "@"];
                            break;
                        case 2:
                            le = oe > -1 ? [le[0], le[0], le[0], le[1]] : [le[0], le[1], le[0], "@"];
                            break;
                        case 3:
                            le = oe > -1 ? [le[0], le[1], le[0], le[2]] : [le[0], le[1], le[2], "@"];
                            break;
                        case 4:
                            break
                    }
                    var Fe = G > 0 ? le[0] : G < 0 ? le[1] : le[2];
                    if (le[0].indexOf("[") === -1 && le[1].indexOf("[") === -1)
                        return [pe, Fe];
                    if (le[0].match(te) != null || le[1].match(te) != null) {
                        var ae = le[0].match(ce)
                            , Ne = le[1].match(ce);
                        return se(G, ae) ? [pe, le[0]] : se(G, Ne) ? [pe, le[1]] : [pe, le[ae != null && Ne != null ? 2 : 1]]
                    }
                    return [pe, Fe]
                }
                function ue(J, G, le) {
                    le == null && (le = {});
                    var pe = "";

                    // Determine format string
                    switch (typeof J) {
                        case "string":
                            pe = (J === "m/d/yy" && le.dateNF) ? le.dateNF : J;
                            break;
                        case "number":
                            pe = (J === 14 && le.dateNF) ? le.dateNF : (le.table != null ? le.table : b)[J];
                            if (pe == null) pe = (le.table && le.table[w[J]]) || b[w[J]];
                            if (pe == null) pe = C[J] || "General";
                            break;
                    }

                    // If format is w/W, return plain number
                    var oe = /^(w|W)((0?)|(0\.0+))$/;
                    if (pe.match(oe)) {
                        if (isNaN(G)) return G;
                        var isNegative = Number(G) < 0;
                        G = Math.abs(G);
                        return isNegative ? "-" + G : G;  // plain number, no symbols
                    }

                    // General fallback
                    if (g(pe, 0)) return D(G, le);
                    if (G instanceof Date) G = I(G, le.date1904);

                    var gt = ie(pe, G);
                    if (g(gt[1])) return D(G, le);

                    if (G === true) return "TRUE";
                    if (G === false) return "FALSE";
                    if (G === "" || G == null) return "";

                    return ee(gt[1], G, le, gt[0]);
                }
                function he(J, G) {
                    if (typeof G != "number") {
                        G = +G || -1;
                        for (var le = 0; le < 392; ++le) {
                            if (b[le] == null) {
                                G < 0 && (G = le);
                                continue
                            }
                            if (b[le] == J) {
                                G = le;
                                break
                            }
                        }
                        G < 0 && (G = 391)
                    }
                    return b[G] = J,
                        G
                }
                n.load = he,
                    n._table = b,
                    n.get_table = function () {
                        return b
                    }
                    ,
                    n.load_table = function (G) {
                        for (var le = 0; le != 392; ++le)
                            G[le] !== void 0 && he(G[le], le)
                    }
                    ,
                    n.init_table = k,
                    n.format = ue
            }
            ;
        U2(vl);
        J5 = {
            "General Number": "General",
            "General Date": vl._table[22],
            "Long Date": "dddd, mmmm dd, yyyy",
            "Medium Date": vl._table[15],
            "Short Date": vl._table[14],
            "Long Time": vl._table[19],
            "Medium Time": vl._table[18],
            "Short Time": vl._table[20],
            Currency: '"$"#,##0.00_);[Red]\\("$"#,##0.00\\)',
            Fixed: vl._table[2],
            Standard: vl._table[4],
            Percent: vl._table[10],
            Scientific: vl._table[11],
            "Yes/No": '"Yes";"Yes";"No";@',
            "True/False": '"True";"True";"False";@',
            "On/Off": '"Yes";"Yes";"No";@'
        },
            Q5 = function () {
                var e = /&(?:quot|apos|gt|lt|amp|#x?([\da-fA-F]+));/g
                    , n = /_x([\da-fA-F]{4})_/g;
                return function t(l) {
                    var a = l + ""
                        , o = a.indexOf("<![CDATA[");
                    if (o == -1)
                        return a.replace(e, function (u, d) {
                            return encodings[u] || String.fromCharCode(parseInt(d, u.indexOf("x") > -1 ? 16 : 10)) || u
                        }).replace(n, function (u, d) {
                            return String.fromCharCode(parseInt(d, 16))
                        });
                    var s = a.indexOf("]]>");
                    return t(a.slice(0, o)) + a.slice(o + 9, s) + t(a.slice(s + 3))
                }
            }(),
            G2 = new Date(1899, 11, 31, 0, 0, 0),
            ek = G2.getTime(),
            W2 = new Date(1900, 2, 1, 0, 0, 0);
        ko = new Date("2017-02-19T19:06:09.000Z");
        isNaN(ko.getFullYear()) && (ko = new Date("2/19/17"));
        Y2 = ko.getFullYear() == 2017
    }
    );

export { Al, Ws, Zd, generateCellValue, mt, vn };
