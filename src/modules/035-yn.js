import { lazyCommonJs } from "./000-runtime-header.js";

    var yn = lazyCommonJs((js, Us) => {
        (function (e, n) {
            typeof js == "object" && typeof Us != "undefined" ? Us.exports = n() : typeof define == "function" && define.amd ? define(n) : e.dayjs = n()
        }
        )(js, function () {
            "use strict";
            var e = "millisecond"
                , n = "second"
                , t = "minute"
                , l = "hour"
                , a = "day"
                , o = "week"
                , s = "month"
                , u = "quarter"
                , d = "year"
                , f = "date"
                , m = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[^0-9]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/
                , g = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g
                , y = {
                    name: "en",
                    weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
                    months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_")
                }
                , v = function (R, I, F) {
                    var N = String(R);
                    return !N || N.length >= I ? R : "" + Array(I + 1 - N.length).join(F) + R
                }
                , k = {
                    s: v,
                    z: function (R) {
                        var I = -R.utcOffset()
                            , F = Math.abs(I)
                            , N = Math.floor(F / 60)
                            , D = F % 60;
                        return (I <= 0 ? "+" : "-") + v(N, 2, "0") + ":" + v(D, 2, "0")
                    },
                    m: function R(I, F) {
                        if (I.date() < F.date())
                            return -R(F, I);
                        var N = 12 * (F.year() - I.year()) + (F.month() - I.month())
                            , D = I.clone().add(N, s)
                            , E = F - D < 0
                            , P = I.clone().add(N + (E ? -1 : 1), s);
                        return +(-(N + (F - D) / (E ? D - P : P - D)) || 0)
                    },
                    a: function (R) {
                        return R < 0 ? Math.ceil(R) || 0 : Math.floor(R)
                    },
                    p: function (R) {
                        return {
                            M: s,
                            y: d,
                            w: o,
                            d: a,
                            D: f,
                            h: l,
                            m: t,
                            s: n,
                            ms: e,
                            Q: u
                        }[R] || String(R || "").toLowerCase().replace(/s$/, "")
                    },
                    u: function (R) {
                        return R === void 0
                    }
                }
                , b = "en"
                , w = {};
            w[b] = y;
            var x = function (R) {
                return R instanceof T
            }
                , C = function (R, I, F) {
                    var N;
                    if (!R)
                        return b;
                    if (typeof R == "string")
                        w[R] && (N = R),
                            I && (w[R] = I,
                                N = R);
                    else {
                        var D = R.name;
                        w[D] = R,
                            N = D
                    }
                    return !F && N && (b = N),
                        N || !F && b
                }
                , S = function (R, I) {
                    if (x(R))
                        return R.clone();
                    var F = typeof I == "object" ? I : {};
                    return F.date = R,
                        F.args = arguments,
                        new T(F)
                }
                , _ = k;
            _.l = C,
                _.i = x,
                _.w = function (R, I) {
                    return S(R, {
                        locale: I.$L,
                        utc: I.$u,
                        x: I.$x,
                        $offset: I.$offset
                    })
                }
                ;
            var T = function () {
                function R(F) {
                    this.$L = C(F.locale, null, !0),
                        this.parse(F)
                }
                var I = R.prototype;
                return I.parse = function (F) {
                    this.$d = function (N) {
                        var D = N.date
                            , E = N.utc;
                        if (D === null)
                            return new Date(NaN);
                        if (_.u(D))
                            return new Date;
                        if (D instanceof Date)
                            return new Date(D);
                        if (typeof D == "string" && !/Z$/i.test(D)) {
                            var P = D.match(m);
                            if (P) {
                                var z = P[2] - 1 || 0
                                    , O = (P[7] || "0").substring(0, 3);
                                return E ? new Date(Date.UTC(P[1], z, P[3] || 1, P[4] || 0, P[5] || 0, P[6] || 0, O)) : new Date(P[1], z, P[3] || 1, P[4] || 0, P[5] || 0, P[6] || 0, O)
                            }
                        }
                        return new Date(D)
                    }(F),
                        this.$x = F.x || {},
                        this.init()
                }
                    ,
                    I.init = function () {
                        var F = this.$d;
                        this.$y = F.getFullYear(),
                            this.$M = F.getMonth(),
                            this.$D = F.getDate(),
                            this.$W = F.getDay(),
                            this.$H = F.getHours(),
                            this.$m = F.getMinutes(),
                            this.$s = F.getSeconds(),
                            this.$ms = F.getMilliseconds()
                    }
                    ,
                    I.$utils = function () {
                        return _
                    }
                    ,
                    I.isValid = function () {
                        return this.$d.toString() !== "Invalid Date"
                    }
                    ,
                    I.isSame = function (F, N) {
                        var D = S(F);
                        return this.startOf(N) <= D && D <= this.endOf(N)
                    }
                    ,
                    I.isAfter = function (F, N) {
                        return S(F) < this.startOf(N)
                    }
                    ,
                    I.isBefore = function (F, N) {
                        return this.endOf(N) < S(F)
                    }
                    ,
                    I.$g = function (F, N, D) {
                        return _.u(F) ? this[N] : this.set(D, F)
                    }
                    ,
                    I.unix = function () {
                        return Math.floor(this.valueOf() / 1e3)
                    }
                    ,
                    I.valueOf = function () {
                        return this.$d.getTime()
                    }
                    ,
                    I.startOf = function (F, N) {
                        var D = this
                            , E = !!_.u(N) || N
                            , P = _.p(F)
                            , z = function (ce, se) {
                                var ie = _.w(D.$u ? Date.UTC(D.$y, se, ce) : new Date(D.$y, se, ce), D);
                                return E ? ie : ie.endOf(a)
                            }
                            , O = function (ce, se) {
                                return _.w(D.toDate()[ce].apply(D.toDate("s"), (E ? [0, 0, 0, 0] : [23, 59, 59, 999]).slice(se)), D)
                            }
                            , V = this.$W
                            , q = this.$M
                            , Y = this.$D
                            , X = "set" + (this.$u ? "UTC" : "");
                        switch (P) {
                            case d:
                                return E ? z(1, 0) : z(31, 11);
                            case s:
                                return E ? z(1, q) : z(0, q + 1);
                            case o:
                                var ee = this.$locale().weekStart || 0
                                    , te = (V < ee ? V + 7 : V) - ee;
                                return z(E ? Y - te : Y + (6 - te), q);
                            case a:
                            case f:
                                return O(X + "Hours", 0);
                            case l:
                                return O(X + "Minutes", 1);
                            case t:
                                return O(X + "Seconds", 2);
                            case n:
                                return O(X + "Milliseconds", 3);
                            default:
                                return this.clone()
                        }
                    }
                    ,
                    I.endOf = function (F) {
                        return this.startOf(F, !1)
                    }
                    ,
                    I.$set = function (F, N) {
                        var D, E = _.p(F), P = "set" + (this.$u ? "UTC" : ""), z = (D = {},
                            D[a] = P + "Date",
                            D[f] = P + "Date",
                            D[s] = P + "Month",
                            D[d] = P + "FullYear",
                            D[l] = P + "Hours",
                            D[t] = P + "Minutes",
                            D[n] = P + "Seconds",
                            D[e] = P + "Milliseconds",
                            D)[E], O = E === a ? this.$D + (N - this.$W) : N;
                        if (E === s || E === d) {
                            var V = this.clone().set(f, 1);
                            V.$d[z](O),
                                V.init(),
                                this.$d = V.set(f, Math.min(this.$D, V.daysInMonth())).$d
                        } else
                            z && this.$d[z](O);
                        return this.init(),
                            this
                    }
                    ,
                    I.set = function (F, N) {
                        return this.clone().$set(F, N)
                    }
                    ,
                    I.get = function (F) {
                        return this[_.p(F)]()
                    }
                    ,
                    I.add = function (F, N) {
                        var D, E = this;
                        F = Number(F);
                        var P = _.p(N)
                            , z = function (q) {
                                var Y = S(E);
                                return _.w(Y.date(Y.date() + Math.round(q * F)), E)
                            };
                        if (P === s)
                            return this.set(s, this.$M + F);
                        if (P === d)
                            return this.set(d, this.$y + F);
                        if (P === a)
                            return z(1);
                        if (P === o)
                            return z(7);
                        var O = (D = {},
                            D[t] = 6e4,
                            D[l] = 36e5,
                            D[n] = 1e3,
                            D)[P] || 1
                            , V = this.$d.getTime() + F * O;
                        return _.w(V, this)
                    }
                    ,
                    I.subtract = function (F, N) {
                        return this.add(-1 * F, N)
                    }
                    ,
                    I.format = function (F) {
                        var N = this;
                        if (!this.isValid())
                            return "Invalid Date";
                        var D = F || "YYYY-MM-DDTHH:mm:ssZ"
                            , E = _.z(this)
                            , P = this.$locale()
                            , z = this.$H
                            , O = this.$m
                            , V = this.$M
                            , q = P.weekdays
                            , Y = P.months
                            , X = function (se, ie, ue, he) {
                                return se && (se[ie] || se(N, D)) || ue[ie].substr(0, he)
                            }
                            , ee = function (se) {
                                return _.s(z % 12 || 12, se, "0")
                            }
                            , te = P.meridiem || function (se, ie, ue) {
                                var he = se < 12 ? "AM" : "PM";
                                return ue ? he.toLowerCase() : he
                            }
                            , ce = {
                                YY: String(this.$y).slice(-2),
                                YYYY: this.$y,
                                M: V + 1,
                                MM: _.s(V + 1, 2, "0"),
                                MMM: X(P.monthsShort, V, Y, 3),
                                MMMM: X(Y, V),
                                D: this.$D,
                                DD: _.s(this.$D, 2, "0"),
                                d: String(this.$W),
                                dd: X(P.weekdaysMin, this.$W, q, 2),
                                ddd: X(P.weekdaysShort, this.$W, q, 3),
                                dddd: q[this.$W],
                                H: String(z),
                                HH: _.s(z, 2, "0"),
                                h: ee(1),
                                hh: ee(2),
                                a: te(z, O, !0),
                                A: te(z, O, !1),
                                m: String(O),
                                mm: _.s(O, 2, "0"),
                                s: String(this.$s),
                                ss: _.s(this.$s, 2, "0"),
                                SSS: _.s(this.$ms, 3, "0"),
                                Z: E
                            };
                        return D.replace(g, function (se, ie) {
                            return ie || ce[se] || E.replace(":", "")
                        })
                    }
                    ,
                    I.utcOffset = function () {
                        return 15 * -Math.round(this.$d.getTimezoneOffset() / 15)
                    }
                    ,
                    I.diff = function (F, N, D) {
                        var E, P = _.p(N), z = S(F), O = 6e4 * (z.utcOffset() - this.utcOffset()), V = this - z, q = _.m(this, z);
                        return q = (E = {},
                            E[d] = q / 12,
                            E[s] = q,
                            E[u] = q / 3,
                            E[o] = (V - O) / 6048e5,
                            E[a] = (V - O) / 864e5,
                            E[l] = V / 36e5,
                            E[t] = V / 6e4,
                            E[n] = V / 1e3,
                            E)[P] || V,
                            D ? q : _.a(q)
                    }
                    ,
                    I.daysInMonth = function () {
                        return this.endOf(s).$D
                    }
                    ,
                    I.$locale = function () {
                        return w[this.$L]
                    }
                    ,
                    I.locale = function (F, N) {
                        if (!F)
                            return this.$L;
                        var D = this.clone()
                            , E = C(F, N, !0);
                        return E && (D.$L = E),
                            D
                    }
                    ,
                    I.clone = function () {
                        return _.w(this.$d, this)
                    }
                    ,
                    I.toDate = function () {
                        return new Date(this.valueOf())
                    }
                    ,
                    I.toJSON = function () {
                        return this.isValid() ? this.toISOString() : null
                    }
                    ,
                    I.toISOString = function () {
                        return this.$d.toISOString()
                    }
                    ,
                    I.toString = function () {
                        return this.$d.toUTCString()
                    }
                    ,
                    R
            }()
                , A = T.prototype;
            return S.prototype = A,
                [["$ms", e], ["$s", n], ["$m", t], ["$H", l], ["$W", a], ["$M", s], ["$y", d], ["$D", f]].forEach(function (R) {
                    A[R[1]] = function (I) {
                        return this.$g(I, R[0], R[1])
                    }
                }),
                S.extend = function (R, I) {
                    return R.$i || (R(I, T, S),
                        R.$i = !0),
                        S
                }
                ,
                S.locale = C,
                S.isDayjs = x,
                S.unix = function (R) {
                    return S(1e3 * R)
                }
                ,
                S.en = w[b],
                S.Ls = w,
                S.p = {},
                S
        })
    }
    );

export { yn };
