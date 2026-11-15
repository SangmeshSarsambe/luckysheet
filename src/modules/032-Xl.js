import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Pr, ot } from "./031-Pr.js";

    function Qt(e) {
        let n = 0
            , t = 0;
        return n = store.visibledatarow[e],
            e == 0 ? t = 0 : t = store.visibledatarow[e - 1],
            [t, n, e]
    }
    function wt(e) {
        let n = ot(store.visibledatarow, e);
        return n == -1 && e > 0 ? n = store.visibledatarow.length - 1 : n == -1 && e <= 0 && (n = 0),
            Qt(n)
    }
    function Rt(e) {
        let n = 0
            , t = 0;
        return n = store.visibledatacolumn[e],
            e == 0 ? t = 0 : t = store.visibledatacolumn[e - 1],
            [t, n, e]
    }
    function Wd(e, n) {
        let t = 0
            , l = 0;
        return t = store.visibledatacolumn[e + n - 1],
            e == 0 ? l = 0 : l = store.visibledatacolumn[e - 1],
            [l, t, e]
    }
    function kt(e) {
        let n = ot(store.visibledatacolumn, e);
        return n == -1 && e > 0 ? n = store.visibledatacolumn.length - 1 : n == -1 && e <= 0 && (n = 0),
            Rt(n)
    }
    function nt(e, n) {
        let t = $("#" + store.container).offset()
            , l = e - t.left - store.rowHeaderWidth
            , a = n - t.top - store.infobarHeight - store.toolbarHeight - store.calculatebarHeight - store.columnHeaderHeight;
        return [l, a]
    }
    var Xl = lazyInit(() => {
        Pr();
        Ze()
    }
    );

export { Qt, Rt, Wd, Xl, kt, nt, wt };
