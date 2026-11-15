import { lazyInit, Ml } from "./000-runtime-header.js";
import { Cn, Mt } from "./003-Mt.js";
import { yn } from "./035-yn.js";

    function Pt(e) {
        if (e == null || e.toString().length < 5)
            return !1;
        return !!n(e);
        function n(t) {
            var l = /^(\d{4})-(\d{1,2})-(\d{1,2})(\s(\d{1,2}):(\d{1,2})(:(\d{1,2}))?)?$/
                , a = /^(\d{4})\/(\d{1,2})\/(\d{1,2})(\s(\d{1,2}):(\d{1,2})(:(\d{1,2}))?)?$/;
            if (!l.test(t) && !a.test(t))
                return !1;
            var o = RegExp.$1
                , s = RegExp.$2
                , u = RegExp.$3;
            if (o < 1900 || s > 12 || u > 31)
                return !1;
            if (s == 2) {
                if (new Date(o, 1, 29).getDate() == 29 && u > 29)
                    return !1;
                if (new Date(o, 1, 29).getDate() != 29 && u > 28)
                    return !1
            }
            return !0
        }
    }
    function sl(e, n) {
        return (0,
            Gs.default)(e).diff((0,
                Gs.default)(n))
    }
    function Nn(e) {
        let n = {};
        return Pt(e) && (n.date = !0),
            !isNaN(parseFloat(e)) && !Cn(e) && (n.num = !0),
            n
    }
    function er(e) {
        let n = "string";
        return Pt(e) ? n = "date" : !isNaN(parseFloat(e)) && !Cn(e) && (n = "num"),
            n
    }
    var Gs, zr = lazyInit(() => {
        Mt();
        Gs = Ml(yn())
    }
    );

export { Nn, Pt, er, sl, zr };
