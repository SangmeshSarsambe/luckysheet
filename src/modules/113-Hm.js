import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Ao, Ro, ht } from "./099-ht.js";
import { Om, zm } from "./112-Om.print.js";

    function Bm(e, n, t) {
        let l = e.data;
        Ao(Ly),
            Ro(Py, null, function () { }),
            store.luckysheetPrint = zm
    }
    var Py, Ly, Hm = lazyInit(() => {
        ht();
        Om();
        Ze();
        Py = ["http://localhost:8080/luckysheetPluginPrint.umd.js"],
            Ly = ["http://localhost:8080/luckysheetPluginPrint.css"]
    }
    );

export { Bm, Hm };
