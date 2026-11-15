import { lazyInit } from "./000-runtime-header.js";

    function Dc(e, n) {
        let t;
        return function () {
            clearTimeout(t),
                t = setTimeout(() => e.apply(this, arguments), n)
        }
    }
    var ql, or, Lo, Mc = lazyInit(() => {
        ql = (e, n = 2) => `000${e}`.slice(n * -1),
            or = e => e === !0 ? 1 : 0;
        Lo = e => e instanceof Array ? e : [e]
    }
    );

export { Dc, Lo, Mc, or, ql };
