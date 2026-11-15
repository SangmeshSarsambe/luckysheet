import { lazyCommonJs } from "./000-runtime-header.js";

    var ys = lazyCommonJs((Hv, mh) => {
        "use strict";
        function m0() {
            for (var e, n = [], t = 0; t < 256; t++) {
                e = t;
                for (var l = 0; l < 8; l++)
                    e = e & 1 ? 3988292384 ^ e >>> 1 : e >>> 1;
                n[t] = e
            }
            return n
        }
        var p0 = m0();
        function g0(e, n, t, l) {
            var a = p0
                , o = l + t;
            e ^= -1;
            for (var s = l; s < o; s++)
                e = e >>> 8 ^ a[(e ^ n[s]) & 255];
            return e ^ -1
        }
        mh.exports = g0
    }
    );

export { ys };
