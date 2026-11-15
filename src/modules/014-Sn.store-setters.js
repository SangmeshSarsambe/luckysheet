import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Et } from "./013-Et.store-getters.js";

    function qu(e) {
        store.luckysheet_select_save = e
    }
    function Qr(e) {
        store.luckysheet_scroll_status = e
    }
    function setAllSheets(e) {
        store.luckysheetfile = e
    }
    var Sn = lazyInit(() => {
        Et();
        Ze()
    }
    );

export { Qr, Sn, setAllSheets, qu };
