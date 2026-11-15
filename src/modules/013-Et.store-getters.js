import { Ie } from "./000-runtime-header.js";
import { Ze, h } from "./002-Ze.store.js";
import { ht, lt } from "./099-ht.js";

    function K(e) {
        for (let n = 0; n < h.luckysheetfile.length; n++)
            if (h.luckysheetfile[n].index == e)
                return n;
        return null
    }
    function bt(e, n, t) {
        let l = "";
        t == null && (t = h.currentSheetIndex),
            e != t && (l = h.luckysheetfile[K(e)].name.replace(/'/g, "''"),
                /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/.test(l) ? l = l + "!" : l = "'" + l + "'!");
        let a = n.row[0]
            , o = n.row[1]
            , s = n.column[0]
            , u = n.column[1];
        return a == null && o == null ? l + lt(s) + ":" + lt(u) : s == null && u == null ? l + (a + 1) + ":" + (o + 1) : s == u && a == o ? l + lt(s) + (a + 1) : l + lt(s) + (a + 1) + ":" + lt(u) + (o + 1)
    }
    function Bu() {
        return h.luckysheet_select_save
    }
    function Ft(e) {
        return e && h.luckysheetfile.forEach(n => {
            n.chart && n.chart.forEach(t => {
                let l = h.getChartJson(t.chart_id);
                t.chartOptions = l
            }
            )
        }
        ),
            h.luckysheetfile
    }
    function Hu() {
        return h.config
    }
    function Xi() {
        return h.visibledatarow
    }
    function Ki() {
        return h.visibledatacolumn
    }
    function Vu() {
        return h.conditionFormatCells
    }
    var Et = Ie(() => {
        ht();
        Ze()
    }
    );

export { Bu, Et, Ft, Hu, K, Ki, Vu, Xi, bt };
