import { lazyInit } from "./000-runtime-header.js";

    function B2(e, n) {
        let t = 0
            , l = e.length - 1;
        for (; t <= l;) {
            let a = parseInt((l + t) / 2);
            if (n < e[a] && (a == 0 || n >= e[a - 1]))
                return a;
            if (n >= e[a])
                t = a + 1;
            else if (n < e[a])
                l = a - 1;
            else
                return -1
        }
    }
    function H2(e, n) {
        let t = 0
            , l = 0
            , a = 0
            , o = -1
            , s = e.length - 1;
        for (; t < e.length && s >= 0 && s >= t;) {
            if (l = e[s],
                s == 0 ? a = 0 : a = e[s - 1],
                n >= a && n < l) {
                o = s;
                break
            }
            if (l = e[t],
                t == 0 ? a = 0 : a = e[t - 1],
                n >= a && n < l) {
                o = t;
                break
            }
            t++,
                s--
        }
        return o
    }
    function ot(e, n) {
        let t = e.length - 1;
        return e.length < 40 || n <= e[20] || n >= e[t - 20] ? t = H2(e, n) : t = B2(e, n),
            t
    }
    var Pr = lazyInit(() => { }
    );

export { Pr, ot };
