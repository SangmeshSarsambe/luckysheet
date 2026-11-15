import { Ie } from "./000-runtime-header.js";
import { Ze } from "./002-Ze.store.js";
import { Pr } from "./031-Pr.js";
import { Je, Pl } from "./049-Pl.js";
import { Hl, W } from "./053-Hl.freeze.js";
import { Gt, He } from "./063-Gt.refresh-undo.js";

    var scrollRafId = null;
    function Zo(e) {
        let n = $("#luckysheet-cell-main")
            , t = $("#luckysheet-scrollbar-x").scrollLeft()
            , l = $("#luckysheet-scrollbar-y").scrollTop()
            , a = $("#luckysheetTableContent").height();
        if (W.freezenhorizontaldata != null && l < W.freezenhorizontaldata[2]) {
            l = W.freezenhorizontaldata[2],
                $("#luckysheet-scrollbar-y").scrollTop(l);
            return
        }
        if (W.freezenverticaldata != null && t < W.freezenverticaldata[2]) {
            t = W.freezenverticaldata[2],
                $("#luckysheet-scrollbar-x").scrollLeft(t);
            return
        }
        $("#luckysheet-cols-h-c").scrollLeft(t),
            $("#luckysheet-rows-h").scrollTop(l),
            n.scrollLeft(t).scrollTop(l),
            $("#luckysheet-input-box-index").css({
                left: $("#luckysheet-input-box").css("left"),
                top: parseInt($("#luckysheet-input-box").css("top")) - 20 + "px",
                "z-index": $("#luckysheet-input-box").css("z-index")
            }).show(),
            (function() {
                var _t = t, _l = l, _a = a;
                if (scrollRafId) {
                    window.cancelAnimationFrame(scrollRafId);
                }
                scrollRafId = window.requestAnimationFrame(function() {
                    scrollRafId = null;
                    He(_t, _l);
                });
            })(),
            $("#luckysheet-bottom-controll-row").css("left", t),
            (W.freezenhorizontaldata != null || W.freezenverticaldata != null) && W.scrollAdapt(),
            !!Je.createHookFunction("scroll", {
                scrollLeft: t,
                scrollTop: l,
                canvasHeight: a
            })
    }
    var ym = Ie(() => {
        Hl();
        Pr();
        Gt();
        Ze();
        Pl()
    }
    );

export { Zo, ym };
