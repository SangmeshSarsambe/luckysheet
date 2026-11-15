import { lazyCommonJs } from "./000-runtime-header.js";

    var Qf = lazyCommonJs((I_, Jf) => {
        "use strict";
        var zp = /["'&<>]/;
        Jf.exports = Op;
        function Op(e) {
            var n = "" + e
                , t = zp.exec(n);
            if (!t)
                return n;
            var l, a = "", o = 0, s = 0;
            for (o = t.index; o < n.length; o++) {
                switch (n.charCodeAt(o)) {
                    case 34:
                        l = "&quot;";
                        break;
                    case 38:
                        l = "&amp;";
                        break;
                    case 39:
                        l = "&#39;";
                        break;
                    case 60:
                        l = "&lt;";
                        break;
                    case 62:
                        l = "&gt;";
                        break;
                    default:
                        continue
                }
                s !== o && (a += n.substring(s, o)),
                    s = o + 1,
                    a += l
            }
            return s !== o ? a + n.substring(s, o) : a
        }
    }
    );

export { Qf };
