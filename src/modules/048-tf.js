import { Ie } from "./000-runtime-header.js";
import { Ze, h } from "./002-Ze.store.js";
import { Kt, we } from "./026-Kt.flowdata-control.js";
import { Yt, il } from "./030-Yt.js";
import { Ti, gn } from "./034-Ti.js";
import { Gt, He } from "./063-Gt.refresh-undo.js";
import { gl, ve } from "./077-gl.sheet-manage.js";
import { Ht, p } from "./078-Ht.formula-engine.js";

    function Xs(e, n, t, l, a) {
        a == null && (a = !0),
            h.visibledatarow = [],
            h.visibledatacolumn = [],
            h.ch_width = 0,
            h.rh_height = 0,
            h.zoomRatio = 1,
            l != null ? h.config = l : h.config = {},
            t.length == 0 ? h.flowdata = il(t, n, e) : t.length < n && t[0].length < e ? h.flowdata = il(t, n - t.length, e - t[0].length) : t.length < n ? h.flowdata = il(t, n - t.length, 0) : t[0].length < e ? h.flowdata = il(t, 0, e - t[0].length) : h.flowdata = t,
            we.webWorkerFlowDataCache(h.flowdata),
            gn(n, e),
            a && (ve.showSheet(),
                setTimeout(function () {
                    ve.restoreCache(),
                        p.execFunctionGroup(),
                        ve.restoreSheetAll(h.currentSheetIndex),
                        He()
                }, 1))
    }
    var tf = Ie(() => {
        Yt();
        Kt();
        Ti();
        Ht();
        Gt();
        gl();
        Ze()
    }
    );

export { Xs, tf };
