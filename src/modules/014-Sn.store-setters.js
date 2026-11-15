import { Ie } from "./000-runtime-header.js";
import { Ze, h } from "./002-Ze.store.js";
import { Et } from "./013-Et.store-getters.js";

    function qu(e) {
        h.luckysheet_select_save = e
    }
    function Qr(e) {
        h.luckysheet_scroll_status = e
    }
    function Wn(e) {
        h.luckysheetfile = e
    }
    var Sn = Ie(() => {
        Et();
        Ze()
    }
    );

export { Qr, Sn, Wn, qu };
