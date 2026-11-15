import { lazyInit } from "./000-runtime-header.js";
import { isRealNumber, Mt } from "./003-Mt.js";

    function E1(e) {
        return Math.floor(e) === e
    }
    function uu(e) {
        var n = {
            times: 1,
            num: 0
        };
        if (E1(e))
            return n.num = e,
                n;
        var t = e + ""
            , l = t.indexOf(".")
            , a = t.substr(l + 1).length
            , o = Math.pow(10, a)
            , s = parseInt(e * o + .5, 10);
        return n.times = o,
            n.num = s,
            n
    }
    function ni(e, n, t) {
        var l = uu(e)
            , a = uu(n)
            , o = l.num
            , s = a.num
            , u = l.times
            , d = a.times
            , f = u > d ? u : d
            , m = null;
        switch (t) {
            case "add":
                return u === d ? m = o + s : u > d ? m = o + s * (u / d) : m = o * (d / u) + s,
                    m / f;
            case "subtract":
                return u === d ? m = o - s : u > d ? m = o - s * (u / d) : m = o * (d / u) - s,
                    m / f;
            case "multiply":
                return m = o * s / (u * d),
                    m;
            case "divide":
                return m = function () {
                    var g = o / s
                        , y = d / u;
                    return ni(g, y, "multiply")
                }()
        }
    }
    function N1(e, n) {
        if (n || (n = 2),
            !isRealNumber(e))
            return e;
        let t = e.toFixed(n)
            , l = t.indexOf(".")
            , a = t.substring(0, l)
            , o = t.substring(l + 1, t.length);
        if (o)
            for (let s = o.length - 1; s != 0 && !(o.charAt(s) != "0" && s == o.length - 1); s--)
                o = o.substring(0, s);
        return Number(a + "." + o)
    }
    var hu = lazyInit(() => {
        Mt();
        Number.prototype.add = function (e) {
            let n = parseFloat(e);
            if (typeof n != "number" || Number.isNaN(n))
                throw new Error("\u8BF7\u8F93\u5165\u6570\u5B57\u6216\u8005\u6570\u5B57\u5B57\u7B26\u4E32\uFF5E");
            return ni(this, n, "add")
        }
            ;
        Number.prototype.subtract = function (e) {
            let n = parseFloat(e);
            if (typeof n != "number" || Number.isNaN(n))
                throw new Error("\u8BF7\u8F93\u5165\u6570\u5B57\u6216\u8005\u6570\u5B57\u5B57\u7B26\u4E32\uFF5E");
            return ni(this, n, "subtract")
        }
            ;
        Number.prototype.multiply = function (e) {
            let n = parseFloat(e);
            if (typeof n != "number" || Number.isNaN(n))
                throw new Error("\u8BF7\u8F93\u5165\u6570\u5B57\u6216\u8005\u6570\u5B57\u5B57\u7B26\u4E32\uFF5E");
            return ni(this, n, "multiply")
        }
            ;
        Number.prototype.divide = function (e) {
            let n = parseFloat(e);
            if (typeof n != "number" || Number.isNaN(n))
                throw new Error("\u8BF7\u8F93\u5165\u6570\u5B57\u6216\u8005\u6570\u5B57\u5B57\u7B26\u4E32\uFF5E");
            return ni(this, n, "divide")
        }
            ;
        Number.prototype.tofixed = function (e) {
            let n = parseFloat(e);
            if (typeof n != "number" || Number.isNaN(n))
                throw new Error("\u8BF7\u8F93\u5165\u6570\u5B57\u6216\u8005\u6570\u5B57\u5B57\u7B26\u4E32\uFF5E");
            return N1(this, n)
        }
    }
    );

export { hu };
