import { Ie } from "./000-runtime-header.js";
import { Ze, h } from "./002-Ze.store.js";
import { Pr, ot } from "./031-Pr.js";

    function Qt(e) {
        let n = 0
            , t = 0;
        return n = h.visibledatarow[e],
            e == 0 ? t = 0 : t = h.visibledatarow[e - 1],
            [t, n, e]
    }
    function wt(e) {
        let n = ot(h.visibledatarow, e);
        return n == -1 && e > 0 ? n = h.visibledatarow.length - 1 : n == -1 && e <= 0 && (n = 0),
            Qt(n)
    }
    function Rt(e) {
        let n = 0
            , t = 0;
        return n = h.visibledatacolumn[e],
            e == 0 ? t = 0 : t = h.visibledatacolumn[e - 1],
            [t, n, e]
    }
    function Wd(e, n) {
        let t = 0
            , l = 0;
        return t = h.visibledatacolumn[e + n - 1],
            e == 0 ? l = 0 : l = h.visibledatacolumn[e - 1],
            [l, t, e]
    }
    function kt(e) {
        let n = ot(h.visibledatacolumn, e);
        return n == -1 && e > 0 ? n = h.visibledatacolumn.length - 1 : n == -1 && e <= 0 && (n = 0),
            Rt(n)
    }
    function nt(e, n) {
        let t = $("#" + h.container).offset()
            , l = e - t.left - h.rowHeaderWidth
            , a = n - t.top - h.infobarHeight - h.toolbarHeight - h.calculatebarHeight - h.columnHeaderHeight;
        return [l, a]
    }
    var Xl = Ie(() => {
        Pr();
        Ze()
    }
    );

export { Qt, Rt, Wd, Xl, kt, nt, wt };
