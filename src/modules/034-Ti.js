import { Ie } from "./000-runtime-header.js";
import { Sl, me } from "./001-Sl.config.js";
import { Ze, h } from "./002-Ze.store.js";
import { Xd, Yd, dr } from "./033-dr.js";

    function gn(e, n) {
        if (j2(),
            e != null) {
            h.visibledatarow = [],
                h.rh_height = 0;
            for (let t = 0; t < e; t++) {
                let l = h.defaultrowlen;
                if (h.config.rowlen != null && h.config.rowlen[t] != null && (l = h.config.rowlen[t]),
                    h.config.rowhidden != null && h.config.rowhidden[t] != null) {
                    h.visibledatarow.push(h.rh_height);
                    continue
                }
                l === "auto" && (l = Yd(h.flowdata, t)),
                    h.rh_height += Math.round((l + 1) * h.zoomRatio),
                    h.visibledatarow.push(h.rh_height)
            }
            !me.enableAddRow && !me.enableAddBackTop ? h.rh_height += 29 : h.rh_height += 80
        }
        if (n != null) {
            h.visibledatacolumn = [],
                h.ch_width = 0;
            let t = 120;
            for (let l = 0; l < n; l++) {
                let a = h.defaultcollen;
                if (h.config.columnlen != null && h.config.columnlen[l] != null ? a = h.config.columnlen[l] : h.flowdata[0] != null && h.flowdata[0][l] != null && (a > 300 ? a = 300 : a < h.defaultcollen && (a = h.defaultcollen),
                    a != h.defaultcollen && (h.config.columnlen == null && (h.config.columnlen = {}),
                        h.config.columnlen[l] = a)),
                    h.config.colhidden != null && h.config.colhidden[l] != null) {
                    h.visibledatacolumn.push(h.ch_width);
                    continue
                }
                a === "auto" && (a = Xd(h.flowdata, l, e)),
                    h.ch_width += Math.round((a + 1) * h.zoomRatio),
                    h.visibledatacolumn.push(h.ch_width)
            }
            h.ch_width += t
        }
    }
    function j2() {
        h.rowHeaderWidth = me.rowHeaderWidth * h.zoomRatio,
            h.columnHeaderHeight = me.columnHeaderHeight * h.zoomRatio,
            $("#luckysheet-rows-h").width(h.rowHeaderWidth - 1.5),
            $("#luckysheet-cols-h-c").height(h.columnHeaderHeight - 1.5),
            $("#luckysheet-left-top").css({
                width: h.rowHeaderWidth - 1.5,
                height: h.columnHeaderHeight - 1.5
            })
    }
    var Ti = Ie(() => {
        Ze();
        dr();
        Sl()
    }
    );

export { Ti, gn };
