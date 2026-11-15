import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { ht, columnIndexToLetters } from "./099-ht.js";

    function sheetPosition(e) {
        for (let n = 0; n < store.luckysheetfile.length; n++)
            if (store.luckysheetfile[n].index == e)
                return n;
        return null
    }
    function rangeToAddress(e, n, t) {
        let l = "";
        t == null && (t = store.currentSheetIndex),
            e != t && (l = store.luckysheetfile[sheetPosition(e)].name.replace(/'/g, "''"),
                /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/.test(l) ? l = l + "!" : l = "'" + l + "'!");
        let a = n.row[0]
            , o = n.row[1]
            , s = n.column[0]
            , u = n.column[1];
        return a == null && o == null ? l + columnIndexToLetters(s) + ":" + columnIndexToLetters(u) : s == null && u == null ? l + (a + 1) + ":" + (o + 1) : s == u && a == o ? l + columnIndexToLetters(s) + (a + 1) : l + columnIndexToLetters(s) + (a + 1) + ":" + columnIndexToLetters(u) + (o + 1)
    }
    function Bu() {
        return store.luckysheet_select_save
    }
    function getAllSheets(e) {
        return e && store.luckysheetfile.forEach(n => {
            n.chart && n.chart.forEach(t => {
                let l = store.getChartJson(t.chart_id);
                t.chartOptions = l
            }
            )
        }
        ),
            store.luckysheetfile
    }
    function Hu() {
        return store.config
    }
    function Xi() {
        return store.visibledatarow
    }
    function Ki() {
        return store.visibledatacolumn
    }
    function Vu() {
        return store.conditionFormatCells
    }
    var Et = lazyInit(() => {
        ht();
        Ze()
    }
    );

export { Bu, Et, getAllSheets, Hu, sheetPosition, Ki, Vu, Xi, rangeToAddress };
