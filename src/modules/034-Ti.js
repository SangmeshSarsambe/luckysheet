import { lazyInit } from "./000-runtime-header.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";
import { Xd, Yd, dr } from "./033-dr.js";
import { outlineHooks } from "../engine/outline-hooks.js";

    function gn(e, n) {
        if (j2(),
            e != null) {
            store.visibledatarow = [],
                store.rh_height = 0;
            for (let t = 0; t < e; t++) {
                let l = store.defaultrowlen;
                if (store.config.rowlen != null && store.config.rowlen[t] != null && (l = store.config.rowlen[t]),
                    store.config.rowhidden != null && store.config.rowhidden[t] != null) {
                    store.visibledatarow.push(store.rh_height);
                    continue
                }
                l === "auto" && (l = Yd(store.flowdata, t)),
                    store.rh_height += Math.round((l + 1) * store.zoomRatio),
                    store.visibledatarow.push(store.rh_height)
            }
            !settings.enableAddRow && !settings.enableAddBackTop ? store.rh_height += 29 : store.rh_height += 80
        }
        if (n != null) {
            store.visibledatacolumn = [],
                store.ch_width = 0;
            let t = 120;
            for (let l = 0; l < n; l++) {
                let a = store.defaultcollen;
                if (store.config.columnlen != null && store.config.columnlen[l] != null ? a = store.config.columnlen[l] : store.flowdata[0] != null && store.flowdata[0][l] != null && (a > 300 ? a = 300 : a < store.defaultcollen && (a = store.defaultcollen),
                    a != store.defaultcollen && (store.config.columnlen == null && (store.config.columnlen = {}),
                        store.config.columnlen[l] = a)),
                    store.config.colhidden != null && store.config.colhidden[l] != null) {
                    store.visibledatacolumn.push(store.ch_width);
                    continue
                }
                a === "auto" && (a = Xd(store.flowdata, l, e)),
                    store.ch_width += Math.round((a + 1) * store.zoomRatio),
                    store.visibledatacolumn.push(store.ch_width)
            }
            store.ch_width += t
        }
    }
    function j2() {
        // (custom) plus the outline strip of row/column grouping (0 when the sheet has none)
        store.rowHeaderWidth = settings.rowHeaderWidth * store.zoomRatio + outlineHooks.rowGutter(),
            store.columnHeaderHeight = settings.columnHeaderHeight * store.zoomRatio + outlineHooks.colGutter(),
            $("#luckysheet-rows-h").width(store.rowHeaderWidth - 1.5),
            $("#luckysheet-cols-h-c").height(store.columnHeaderHeight - 1.5),
            $("#luckysheet-left-top").css({
                width: store.rowHeaderWidth - 1.5,
                height: store.columnHeaderHeight - 1.5
            })
    }
    var Ti = lazyInit(() => {
        Ze();
        dr();
        Sl()
    }
    );

export { Ti, gn };
