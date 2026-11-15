import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Kt, editor } from "./026-Kt.flowdata-control.js";
import { Yt, il } from "./030-Yt.js";
import { Ti, gn } from "./034-Ti.js";
import { Gt, redrawGrid } from "./063-Gt.refresh-undo.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";

    function Xs(e, n, t, l, a) {
        a == null && (a = !0),
            store.visibledatarow = [],
            store.visibledatacolumn = [],
            store.ch_width = 0,
            store.rh_height = 0,
            store.zoomRatio = 1,
            l != null ? store.config = l : store.config = {},
            t.length == 0 ? store.flowdata = il(t, n, e) : t.length < n && t[0].length < e ? store.flowdata = il(t, n - t.length, e - t[0].length) : t.length < n ? store.flowdata = il(t, n - t.length, 0) : t[0].length < e ? store.flowdata = il(t, 0, e - t[0].length) : store.flowdata = t,
            editor.webWorkerFlowDataCache(store.flowdata),
            gn(n, e),
            a && (sheetManage.showSheet(),
                setTimeout(function () {
                    sheetManage.restoreCache(),
                        formula.execFunctionGroup(),
                        sheetManage.restoreSheetAll(store.currentSheetIndex),
                        redrawGrid()
                }, 1))
    }
    var tf = lazyInit(() => {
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
