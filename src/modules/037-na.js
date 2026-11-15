import { lazyCommonJs } from "./000-runtime-header.js";

    var na = lazyCommonJs((Kd, vo) => {
        (function (e, n) {
            typeof define == "function" && define.amd ? define(n) : typeof vo == "object" && vo.exports ? vo.exports = n() : e.numeral = n()
        }
        )(Kd, function () {
            var e, n, t = "2.0.6", l = {}, a = {}, o = {
                currentLocale: "en",
                zeroFormat: null,
                nullFormat: null,
                defaultFormat: "0,0",
                scalePercentBy100: !0
            }, s = {
                currentLocale: o.currentLocale,
                zeroFormat: o.zeroFormat,
                nullFormat: o.nullFormat,
                defaultFormat: o.defaultFormat,
                scalePercentBy100: o.scalePercentBy100
            };
            function u(d, f) {
                this._input = d,
                    this._value = f
            }
            return e = function (d) {
                var f, m, g, y;
                if (e.isNumeral(d))
                    f = d.value();
                else if (d === 0 || typeof d == "undefined")
                    f = 0;
                else if (d === null || n.isNaN(d))
                    f = null;
                else if (typeof d == "string")
                    if (s.zeroFormat && d === s.zeroFormat)
                        f = 0;
                    else if (s.nullFormat && d === s.nullFormat || !d.replace(/[^0-9]+/g, "").length)
                        f = null;
                    else {
                        for (m in l)
                            if (y = typeof l[m].regexps.unformat == "function" ? l[m].regexps.unformat() : l[m].regexps.unformat,
                                y && d.match(y)) {
                                g = l[m].unformat;
                                break
                            }
                        g = g || e._.stringToNumber,
                            f = g(d)
                    }
                else
                    f = Number(d) || null;
                return new u(d, f)
            }
                ,
                e.version = t,
                e.isNumeral = function (d) {
                    return d instanceof u
                }
                ,
                e._ = n = {
                    numberToFormat: function (d, f, m) {
                        var g = a[e.options.currentLocale], y = !1, v = !1, k = 0, b = "", w = 1e12, x = 1e9, C = 1e6, S = 1e3, _ = "", T = !1, A, R, I, F, N, D, E, P, z, O;
                        if (d = d || 0,
                            R = Math.abs(d),
                            e._.includes(f, "(") ? (y = !0,
                                f = f.replace(/[\(|\)]/g, "")) : (e._.includes(f, "+") || e._.includes(f, "-")) && (P = e._.includes(f, "+") ? f.indexOf("+") : d < 0 ? f.indexOf("-") : -1,
                                    f = f.replace(/[\+|\-]/g, "")),
                            e._.includes(f, "a") && (A = f.match(/a(k|m|b|t)?/),
                                A = A ? A[1] : !1,
                                e._.includes(f, " a") && (b = " "),
                                f = f.replace(new RegExp(b + "a[kmbt]?"), ""),
                                R >= w && !A || A === "t" ? (b += g.abbreviations.trillion,
                                    d = d / w) : R < w && R >= x && !A || A === "b" ? (b += g.abbreviations.billion,
                                        d = d / x) : R < x && R >= C && !A || A === "m" ? (b += g.abbreviations.million,
                                            d = d / C) : (R < C && R >= S && !A || A === "k") && (b += g.abbreviations.thousand,
                                                d = d / S)),
                            e._.includes(f, "[.]") && (v = !0,
                                f = f.replace("[.]", ".")),
                            D = d.toString().split(".")[0],
                            E = f.split(".")[1],
                            z = f.indexOf(","),
                            k = (f.split(".")[0].split(",")[0].match(/0/g) || []).length,
                            E ? (e._.includes(E, "[") ? (E = E.replace("]", ""),
                                E = E.split("["),
                                _ = e._.toFixed(d, E[0].length + E[1].length, m, E[1].length)) : _ = e._.toFixed(d, E.length, m),
                                D = _.split(".")[0],
                                e._.includes(_, ".") ? _ = g.delimiters.decimal + _.split(".")[1] : _ = "",
                                v && Number(_.slice(1)) === 0 && (_ = "")) : D = e._.toFixed(d, 0, m),
                            b && !A && Number(D) >= 1e3 && b !== g.abbreviations.trillion)
                            switch (D = String(Number(D) / 1e3),
                            b) {
                                case g.abbreviations.thousand:
                                    b = g.abbreviations.million;
                                    break;
                                case g.abbreviations.million:
                                    b = g.abbreviations.billion;
                                    break;
                                case g.abbreviations.billion:
                                    b = g.abbreviations.trillion;
                                    break
                            }
                        if (e._.includes(D, "-") && (D = D.slice(1),
                            T = !0),
                            D.length < k)
                            for (var V = k - D.length; V > 0; V--)
                                D = "0" + D;
                        return z > -1 && (D = D.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, "$1" + g.delimiters.thousands)),
                            f.indexOf(".") === 0 && (D = ""),
                            O = D + _ + (b || ""),
                            y ? O = (y && T ? "(" : "") + O + (y && T ? ")" : "") : P >= 0 ? O = P === 0 ? (T ? "-" : "+") + O : O + (T ? "-" : "+") : T && (O = "-" + O),
                            O
                    },
                    stringToNumber: function (d) {
                        var f = a[s.currentLocale], m = d, g = {
                            thousand: 3,
                            million: 6,
                            billion: 9,
                            trillion: 12
                        }, y, v, k, b;
                        if (s.zeroFormat && d === s.zeroFormat)
                            v = 0;
                        else if (s.nullFormat && d === s.nullFormat || !d.replace(/[^0-9]+/g, "").length)
                            v = null;
                        else {
                            v = 1,
                                f.delimiters.decimal !== "." && (d = d.replace(/\./g, "").replace(f.delimiters.decimal, "."));
                            for (y in g)
                                if (b = new RegExp("[^a-zA-Z]" + f.abbreviations[y] + "(?:\\)|(\\" + f.currency.symbol + ")?(?:\\))?)?$"),
                                    m.match(b)) {
                                    v *= Math.pow(10, g[y]);
                                    break
                                }
                            v *= (d.split("-").length + Math.min(d.split("(").length - 1, d.split(")").length - 1)) % 2 ? 1 : -1,
                                d = d.replace(/[^0-9\.]+/g, ""),
                                v *= Number(d)
                        }
                        return v
                    },
                    isNaN: function (d) {
                        return typeof d == "number" && isNaN(d)
                    },
                    includes: function (d, f) {
                        return d.indexOf(f) !== -1
                    },
                    insert: function (d, f, m) {
                        return d.slice(0, m) + f + d.slice(m)
                    },
                    reduce: function (d, f) {
                        if (this === null)
                            throw new TypeError("Array.prototype.reduce called on null or undefined");
                        if (typeof f != "function")
                            throw new TypeError(f + " is not a function");
                        var m = Object(d), g = m.length >>> 0, y = 0, v;
                        if (arguments.length === 3)
                            v = arguments[2];
                        else {
                            for (; y < g && !(y in m);)
                                y++;
                            if (y >= g)
                                throw new TypeError("Reduce of empty array with no initial value");
                            v = m[y++]
                        }
                        for (; y < g; y++)
                            y in m && (v = f(v, m[y], y, m));
                        return v
                    },
                    multiplier: function (d) {
                        var f = d.toString().split(".");
                        return f.length < 2 ? 1 : Math.pow(10, f[1].length)
                    },
                    correctionFactor: function () {
                        var d = Array.prototype.slice.call(arguments);
                        return d.reduce(function (f, m) {
                            var g = n.multiplier(m);
                            return f > g ? f : g
                        }, 1)
                    },
                    toFixed: function (d, f, m, g) {
                        var y = d.toString().split("."), v = f - (g || 0), k, b, w, x;
                        return y.length === 2 ? k = Math.min(Math.max(y[1].length, v), f) : k = v,
                            w = Math.pow(10, k),
                            x = (m(d + "e+" + k) / w).toFixed(k),
                            g > f - k && (b = new RegExp("\\.?0{1," + (g - (f - k)) + "}$"),
                                x = x.replace(b, "")),
                            x
                    }
                },
                e.options = s,
                e.formats = l,
                e.locales = a,
                e.locale = function (d) {
                    return d && (s.currentLocale = d.toLowerCase()),
                        s.currentLocale
                }
                ,
                e.localeData = function (d) {
                    if (!d)
                        return a[s.currentLocale];
                    if (d = d.toLowerCase(),
                        !a[d])
                        throw new Error("Unknown locale : " + d);
                    return a[d]
                }
                ,
                e.reset = function () {
                    for (var d in o)
                        s[d] = o[d]
                }
                ,
                e.zeroFormat = function (d) {
                    s.zeroFormat = typeof d == "string" ? d : null
                }
                ,
                e.nullFormat = function (d) {
                    s.nullFormat = typeof d == "string" ? d : null
                }
                ,
                e.defaultFormat = function (d) {
                    s.defaultFormat = typeof d == "string" ? d : "0.0"
                }
                ,
                e.register = function (d, f, m) {
                    if (f = f.toLowerCase(),
                        this[d + "s"][f])
                        throw new TypeError(f + " " + d + " already registered.");
                    return this[d + "s"][f] = m,
                        m
                }
                ,
                e.validate = function (d, f) {
                    var m, g, y, v, k, b, w, x;
                    if (typeof d != "string" && (d += "",
                        console.warn && console.warn("Numeral.js: Value is not string. It has been co-erced to: ", d)),
                        d = d.trim(),
                        d.match(/^\d+$/))
                        return !0;
                    if (d === "")
                        return !1;
                    try {
                        w = e.localeData(f)
                    } catch (C) {
                        w = e.localeData(e.locale())
                    }
                    return y = w.currency.symbol,
                        k = w.abbreviations,
                        m = w.delimiters.decimal,
                        w.delimiters.thousands === "." ? g = "\\." : g = w.delimiters.thousands,
                        x = d.match(/^[^\d]+/),
                        x !== null && (d = d.substr(1),
                            x[0] !== y) || (x = d.match(/[^\d]+$/),
                                x !== null && (d = d.slice(0, -1),
                                    x[0] !== k.thousand && x[0] !== k.million && x[0] !== k.billion && x[0] !== k.trillion)) ? !1 : (b = new RegExp(g + "{2}"),
                                        d.match(/[^\d.,]/g) ? !1 : (v = d.split(m),
                                            v.length > 2 ? !1 : v.length < 2 ? !!v[0].match(/^\d+.*\d$/) && !v[0].match(b) : v[0].length === 1 ? !!v[0].match(/^\d+$/) && !v[0].match(b) && !!v[1].match(/^\d+$/) : !!v[0].match(/^\d+.*\d$/) && !v[0].match(b) && !!v[1].match(/^\d+$/)))
                }
                ,
                e.fn = u.prototype = {
                    clone: function () {
                        return e(this)
                    },
                    format: function (d, f) {
                        var m = this._value, g = d || s.defaultFormat, y, v, k;
                        if (f = f || Math.round,
                            m === 0 && s.zeroFormat !== null)
                            v = s.zeroFormat;
                        else if (m === null && s.nullFormat !== null)
                            v = s.nullFormat;
                        else {
                            for (y in l)
                                if (g.match(l[y].regexps.format)) {
                                    k = l[y].format;
                                    break
                                }
                            k = k || e._.numberToFormat,
                                v = k(m, g, f)
                        }
                        return v
                    },
                    value: function () {
                        return this._value
                    },
                    input: function () {
                        return this._input
                    },
                    set: function (d) {
                        return this._value = Number(d),
                            this
                    },
                    add: function (d) {
                        var f = n.correctionFactor.call(null, this._value, d);
                        function m(g, y, v, k) {
                            return g + Math.round(f * y)
                        }
                        return this._value = n.reduce([this._value, d], m, 0) / f,
                            this
                    },
                    subtract: function (d) {
                        var f = n.correctionFactor.call(null, this._value, d);
                        function m(g, y, v, k) {
                            return g - Math.round(f * y)
                        }
                        return this._value = n.reduce([d], m, Math.round(this._value * f)) / f,
                            this
                    },
                    multiply: function (d) {
                        function f(m, g, y, v) {
                            var k = n.correctionFactor(m, g);
                            return Math.round(m * k) * Math.round(g * k) / Math.round(k * k)
                        }
                        return this._value = n.reduce([this._value, d], f, 1),
                            this
                    },
                    divide: function (d) {
                        function f(m, g, y, v) {
                            var k = n.correctionFactor(m, g);
                            return Math.round(m * k) / Math.round(g * k)
                        }
                        return this._value = n.reduce([this._value, d], f),
                            this
                    },
                    difference: function (d) {
                        return Math.abs(e(this._value).subtract(d).value())
                    }
                },
                e.register("locale", "en", {
                    delimiters: {
                        thousands: ",",
                        decimal: "."
                    },
                    abbreviations: {
                        thousand: "k",
                        million: "m",
                        billion: "b",
                        trillion: "t"
                    },
                    ordinal: function (d) {
                        var f = d % 10;
                        return ~~(d % 100 / 10) == 1 ? "th" : f === 1 ? "st" : f === 2 ? "nd" : f === 3 ? "rd" : "th"
                    },
                    currency: {
                        symbol: "$"
                    }
                }),
                function () {
                    e.register("format", "bps", {
                        regexps: {
                            format: /(BPS)/,
                            unformat: /(BPS)/
                        },
                        format: function (d, f, m) {
                            var g = e._.includes(f, " BPS") ? " " : "", y;
                            return d = d * 1e4,
                                f = f.replace(/\s?BPS/, ""),
                                y = e._.numberToFormat(d, f, m),
                                e._.includes(y, ")") ? (y = y.split(""),
                                    y.splice(-1, 0, g + "BPS"),
                                    y = y.join("")) : y = y + g + "BPS",
                                y
                        },
                        unformat: function (d) {
                            return +(e._.stringToNumber(d) * 1e-4).toFixed(15)
                        }
                    })
                }(),
                function () {
                    var d = {
                        base: 1e3,
                        suffixes: ["B", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"]
                    }
                        , f = {
                            base: 1024,
                            suffixes: ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB", "ZiB", "YiB"]
                        }
                        , m = d.suffixes.concat(f.suffixes.filter(function (y) {
                            return d.suffixes.indexOf(y) < 0
                        }))
                        , g = m.join("|");
                    g = "(" + g.replace("B", "B(?!PS)") + ")",
                        e.register("format", "bytes", {
                            regexps: {
                                format: /([0\s]i?b)/,
                                unformat: new RegExp(g)
                            },
                            format: function (y, v, k) {
                                var b, w = e._.includes(v, "ib") ? f : d, x = e._.includes(v, " b") || e._.includes(v, " ib") ? " " : "", C, S, _;
                                for (v = v.replace(/\s?i?b/, ""),
                                    C = 0; C <= w.suffixes.length; C++)
                                    if (S = Math.pow(w.base, C),
                                        _ = Math.pow(w.base, C + 1),
                                        y === null || y === 0 || y >= S && y < _) {
                                        x += w.suffixes[C],
                                            S > 0 && (y = y / S);
                                        break
                                    }
                                return b = e._.numberToFormat(y, v, k),
                                    b + x
                            },
                            unformat: function (y) {
                                var v = e._.stringToNumber(y), k, b;
                                if (v) {
                                    for (k = d.suffixes.length - 1; k >= 0; k--) {
                                        if (e._.includes(y, d.suffixes[k])) {
                                            b = Math.pow(d.base, k);
                                            break
                                        }
                                        if (e._.includes(y, f.suffixes[k])) {
                                            b = Math.pow(f.base, k);
                                            break
                                        }
                                    }
                                    v *= b || 1
                                }
                                return v
                            }
                        })
                }(),
                function () {
                    e.register("format", "currency", {
                        regexps: {
                            format: /(\$)/
                        },
                        format: function (d, f, m) {
                            var g = e.locales[e.options.currentLocale], y = {
                                before: f.match(/^([\+|\-|\(|\s|\$]*)/)[0],
                                after: f.match(/([\+|\-|\)|\s|\$]*)$/)[0]
                            }, v, k, b;
                            for (f = f.replace(/\s?\$\s?/, ""),
                                v = e._.numberToFormat(d, f, m),
                                d >= 0 ? (y.before = y.before.replace(/[\-\(]/, ""),
                                    y.after = y.after.replace(/[\-\)]/, "")) : d < 0 && !e._.includes(y.before, "-") && !e._.includes(y.before, "(") && (y.before = "-" + y.before),
                                b = 0; b < y.before.length; b++)
                                switch (k = y.before[b],
                                k) {
                                    case "$":
                                        v = e._.insert(v, g.currency.symbol, b);
                                        break;
                                    case " ":
                                        v = e._.insert(v, " ", b + g.currency.symbol.length - 1);
                                        break
                                }
                            for (b = y.after.length - 1; b >= 0; b--)
                                switch (k = y.after[b],
                                k) {
                                    case "$":
                                        v = b === y.after.length - 1 ? v + g.currency.symbol : e._.insert(v, g.currency.symbol, -(y.after.length - (1 + b)));
                                        break;
                                    case " ":
                                        v = b === y.after.length - 1 ? v + " " : e._.insert(v, " ", -(y.after.length - (1 + b) + g.currency.symbol.length - 1));
                                        break
                                }
                            return v
                        }
                    })
                }(),
                function () {
                    e.register("format", "exponential", {
                        regexps: {
                            format: /(e\+|e-)/,
                            unformat: /(e\+|e-)/
                        },
                        format: function (d, f, m) {
                            var g, y = typeof d == "number" && !e._.isNaN(d) ? d.toExponential() : "0e+0", v = y.split("e");
                            return f = f.replace(/e[\+|\-]{1}0/, ""),
                                g = e._.numberToFormat(Number(v[0]), f, m),
                                g + "e" + v[1]
                        },
                        unformat: function (d) {
                            var f = e._.includes(d, "e+") ? d.split("e+") : d.split("e-")
                                , m = Number(f[0])
                                , g = Number(f[1]);
                            g = e._.includes(d, "e-") ? g *= -1 : g;
                            function y(v, k, b, w) {
                                var x = e._.correctionFactor(v, k)
                                    , C = v * x * (k * x) / (x * x);
                                return C
                            }
                            return e._.reduce([m, Math.pow(10, g)], y, 1)
                        }
                    })
                }(),
                function () {
                    e.register("format", "ordinal", {
                        regexps: {
                            format: /(o)/
                        },
                        format: function (d, f, m) {
                            var g = e.locales[e.options.currentLocale], y, v = e._.includes(f, " o") ? " " : "";
                            return f = f.replace(/\s?o/, ""),
                                v += g.ordinal(d),
                                y = e._.numberToFormat(d, f, m),
                                y + v
                        }
                    })
                }(),
                function () {
                    e.register("format", "percentage", {
                        regexps: {
                            format: /(%)/,
                            unformat: /(%)/
                        },
                        format: function (d, f, m) {
                            var g = e._.includes(f, " %") ? " " : "", y;
                            return e.options.scalePercentBy100 && (d = d * 100),
                                f = f.replace(/\s?\%/, ""),
                                y = e._.numberToFormat(d, f, m),
                                e._.includes(y, ")") ? (y = y.split(""),
                                    y.splice(-1, 0, g + "%"),
                                    y = y.join("")) : y = y + g + "%",
                                y
                        },
                        unformat: function (d) {
                            var f = e._.stringToNumber(d);
                            return e.options.scalePercentBy100 ? f * .01 : f
                        }
                    })
                }(),
                function () {
                    e.register("format", "time", {
                        regexps: {
                            format: /(:)/,
                            unformat: /(:)/
                        },
                        format: function (d, f, m) {
                            var g = Math.floor(d / 60 / 60)
                                , y = Math.floor((d - g * 60 * 60) / 60)
                                , v = Math.round(d - g * 60 * 60 - y * 60);
                            return g + ":" + (y < 10 ? "0" + y : y) + ":" + (v < 10 ? "0" + v : v)
                        },
                        unformat: function (d) {
                            var f = d.split(":")
                                , m = 0;
                            return f.length === 3 ? (m = m + Number(f[0]) * 60 * 60,
                                m = m + Number(f[1]) * 60,
                                m = m + Number(f[2])) : f.length === 2 && (m = m + Number(f[0]) * 60,
                                    m = m + Number(f[1])),
                                Number(m)
                        }
                    })
                }(),
                e
        })
    }
    );

export { na };
