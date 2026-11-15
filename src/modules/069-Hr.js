import { lazyInit } from "./000-runtime-header.js";
import { qa, selection } from "./068-qa.selection-copy-paste.js";
import { be, nl } from "./098-nl.menu-button.js";

    function tl(e) {
        $("#luckysheet-cols-h-hover").hide(),
            $("#luckysheet-rightclick-menu").hide(),
            $("#luckysheet-cell-selected-boxs .luckysheet-cell-selected").hide(),
            $("#luckysheet-cols-h-selected .luckysheet-cols-h-selected").hide(),
            $("#luckysheet-rows-h-selected .luckysheet-rows-h-selected").hide(),
            $("#luckysheet-cell-selected-focus").hide(),
            $("#luckysheet-rows-h-hover").hide(),
            $("#luckysheet-selection-copy .luckysheet-selection-copy").hide(),
            $("#luckysheet-cols-menu-btn").hide(),
            $("#luckysheet-row-count-show, #luckysheet-column-count-show").hide(),
            e || selection.clearcopy(e),
            $("#luckysheet-dropCell-icon").is(":visible") && e && $("#luckysheet-dropCell-icon").remove(),
            be.luckysheetPaintModelOn && !e && be.cancelPaintModel()
    }
    var Hr = lazyInit(() => {
        qa();
        nl()
    }
    );

export { Hr, tl };
