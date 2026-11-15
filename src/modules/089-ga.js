import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Mt, de } from "./003-Mt.js";
import { mn, xr } from "./028-mn.js";
import { pn, xl } from "./029-pn.js";
import { Gd, Oe, Yt } from "./030-Yt.js";
import { Al, vn } from "./038-Al.js";
import { Na, Zt } from "./042-Na.alternate-format.js";
import { dataVerificationCtrl, pr } from "./046-pr.data-verification.js";
import { methods, Pl } from "./049-Pl.js";
import { Hl, freeze } from "./053-Hl.freeze.js";
import { Co, _l, bn } from "./055-_l.js";
import { Be, on } from "./059-on.pivot-table.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { $e, mr } from "./067-mr.condition-format.js";
import { Hr, tl } from "./069-Hr.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Xf, Yf } from "./088-Xf.js";
import { be, nl } from "./098-nl.menu-button.js";
import { ht, columnIndexToLetters } from "./099-ht.js";

    function Rl(e, n, t, l, a) {
        if (!bn(e, n, store.currentSheetIndex)) {
            $("#luckysheet-functionbox-cell").blur();
            return
        }
        if (de() || store.allowEdit === !1 || !methods.createHookFunction("cellEditBefore", store.luckysheet_select_save))
            return;
        if (server.saveParam("mv", store.currentSheetIndex, {
            op: "enterEdit",
            range: store.luckysheet_select_save
        }),
            dataVerificationCtrl.dataVerification != null && dataVerificationCtrl.dataVerification[e + "_" + n] != null) {
            let N = dataVerificationCtrl.dataVerification[e + "_" + n];
            if (N.type == "dropdown")
                dataVerificationCtrl.dropdownListShow();
            else if (N.type == "checkbox")
                return
        }
        let o = Zf(e, n, t)
            , s = o.row
            , u = o.row_pre
            , d = o.col
            , f = o.col_pre
            , m = o.row_index
            , g = o.col_index;
        $("#luckysheet-dropCell-icon").is(":visible") && $("#luckysheet-dropCell-icon").remove();
        let y = $(window).height()
            , v = $(window).width()
            , k = $("#" + store.container).offset()
            , b = $("#luckysheet-cell-main").scrollLeft()
            , w = $("#luckysheet-cell-main").scrollTop();
        if (Be.isPivotRange(m, g))
            return;
        let x = f + k.left + store.rowHeaderWidth - b - 2;
        freeze.freezenverticaldata != null && n <= freeze.freezenverticaldata[1] && (x = f + k.left + store.rowHeaderWidth - 2);
        let C = u + k.top + store.infobarHeight + store.toolbarHeight + store.calculatebarHeight + store.columnHeaderHeight - w - 2;
        freeze.freezenhorizontaldata != null && e <= freeze.freezenhorizontaldata[1] && (C = u + k.top + store.infobarHeight + store.toolbarHeight + store.calculatebarHeight + store.columnHeaderHeight - 2);
        let S = {
            "min-width": d - f + 1 - 8,
            "min-height": s - u + 1 - 4,
            "max-width": v + b - f - 20 - store.rowHeaderWidth,
            "max-height": y + w - u - 20 - 15 - store.toolbarHeight - store.infobarHeight - store.calculatebarHeight - store.sheetBarHeight - store.statisticBarHeight,
            left: x,
            top: C
        }
            , _ = {
                transform: "scale(" + store.zoomRatio + ")",
                "transform-origin": "left top",
                width: 100 / store.zoomRatio + "%",
                height: 100 / store.zoomRatio + "%"
            };
        store.luckysheetCellUpdate = [m, g],
            a || $("#luckysheet-rich-text-editor").focus().select(),
            $("#luckysheet-input-box").removeAttr("style").css({
                "background-color": "rgb(255, 255, 255)",
                padding: "0px 2px",
                "font-size": `${store.defaultFontSize}pt`,
                right: "auto",
                "overflow-y": "auto",
                "box-sizing": "initial",
                display: "flex"
            }),
            (freeze.freezenverticaldata != null || freeze.freezenhorizontaldata != null) && $("#luckysheet-input-box").css("z-index", 10002),
            $("#luckysheet-input-box-index").html(columnIndexToLetters(g) + (m + 1)).hide(),
            $("#luckysheet-wa-functionbox-cancel, #luckysheet-wa-functionbox-confirm").addClass("luckysheet-wa-calculate-active");
        let T = ""
            , A = !1;
        if (t[m] != null && t[m][g] != null) {
            let N = t[m][g]
                , D = N.ht
                , E = "left"
                , P = "top";
            D == "0" ? (S = {
                "min-width": d - f + 1 - 8,
                "min-height": s - u + 1 - 4,
                "max-width": v * 2 / 3,
                "max-height": y + w - u - 20 - 15 - store.toolbarHeight - store.infobarHeight - store.calculatebarHeight - store.sheetBarHeight - store.statisticBarHeight,
                left: f + k.left + store.rowHeaderWidth - b - 2,
                top: u + k.top + store.infobarHeight + store.toolbarHeight + store.calculatebarHeight + store.columnHeaderHeight - w - 2
            },
                store.zoomRatio < 1 && (E = "center"),
                A = !0) : D == "2" && (S = {
                    "min-width": d - f + 1 - 8,
                    "min-height": s - u + 1 - 4,
                    "max-width": d + k.left - b - 8,
                    "max-height": y + w - u - 20 - 15 - store.toolbarHeight - store.infobarHeight - store.calculatebarHeight - store.sheetBarHeight - store.statisticBarHeight,
                    right: v - (k.left + (store.rowHeaderWidth - 1) - b) - d,
                    top: u + k.top + store.infobarHeight + store.toolbarHeight + store.calculatebarHeight + store.columnHeaderHeight - w - 2
                },
                    store.zoomRatio < 1 && (E = "right")),
                N.vt == "0" ? P = "center" : N.vt == "2" && (P = "bottom"),
                _["transform-origin"] = E + " " + P,
                l || (xl(N) ? T = Gd(m, g, t) : N.f != null ? T = Oe(m, g, t, "f") : (T = vn(m, g, t),
                    N.qp == "1" && (T = T && "" + T)));
            let z = be.getStyleByCell(t, m, g);
            z = $("#luckysheet-input-box").get(0).style.cssText + z,
                $("#luckysheet-input-box").get(0).style.cssText = z,
                $("#luckysheet-input-box").get(0).style.backgroundColor == "rgba(0, 0, 0, 0)" && ($("#luckysheet-input-box").get(0).style.background = "rgb(255,255,255)")
        } else {
            let N = Zt.getComputeMap();
            var R = Zt.checksAF(m, g, N)
                , I = $e.getComputeMap()
                , F = $e.checksCF(m, g, I);
            F != null && F.cellColor != null ? $("#luckysheet-input-box").get(0).style.background = F.cellColor : R != null && ($("#luckysheet-input-box").get(0).style.background = R[1])
        }
        if (S["min-height"] > S["max-height"] && (S["min-height"] = S["max-height"]),
            S["min-width"] > S["max-width"] && (S["min-width"] = S["max-width"]),
            T = formula.xssDeal(T),
            !Co(m, g, store.currentSheetIndex) && T.length > 0 && T.substr(0, 63) == '<span dir="auto" class="luckysheet-formula-text-color">=</span>' ? $("#luckysheet-rich-text-editor").html("") : (T = formula.ltGtSignDeal(T),
                $("#luckysheet-rich-text-editor").html(T),
                a || xr($("#luckysheet-rich-text-editor")[0])),
            A) {
            let N = $("#luckysheet-input-box").width();
            N > S["max-width"] && (N = S["max-width"]),
                N < S["min-width"] && (N = S["min-width"]);
            let D = S.left - N / 2 + (d - f) / 2;
            D < 2 && (D = 2),
                S.left = D - 2
        }
        $("#luckysheet-input-box").css(S),
            $("#luckysheet-rich-text-editor").css(_),
            t[e][n] && t[e][n].ct && t[e][n].ct.t == "d" && Yf.cellFocus(e, n, t[e][n]),
            formula.rangetosheet = store.currentSheetIndex,
            formula.createRangeHightlight(),
            formula.rangeResizeTo = $("#luckysheet-rich-text-editor"),
            tl()
    }
    function Kf(e, n, t) {
        if (e == null || n == null)
            return;
        let l = t[e][n];
        if (l == null)
            return;
        let a = l.ht;
        if (l != null && a != "0")
            return;
        let o = Zf(e, n, t)
            , s = o.row
            , u = o.row_pre
            , d = o.col
            , f = o.col_pre
            , m = $(window).height()
            , g = $(window).width()
            , y = $("#" + store.container).offset()
            , v = $("#luckysheet-cell-main").scrollLeft()
            , k = $("#luckysheet-cell-main").scrollTop()
            , b = {
                "min-width": d - f + 1 - 8,
                "max-width": g * 2 / 3,
                left: f + y.left + store.rowHeaderWidth - v - 2
            }
            , w = $("#luckysheet-input-box").width();
        w > b["max-width"] && (w = b["max-width"]),
            w < b["min-width"] && (w = b["min-width"]);
        let x = b.left - w / 2 + (d - f) / 2;
        x < 2 && (x = 2),
            b.left = x - 2,
            $("#luckysheet-input-box").css(b)
    }
    function Zf(e, n, t) {
        let l = store.visibledatarow[e]
            , a = e - 1 == -1 ? 0 : store.visibledatarow[e - 1]
            , o = store.visibledatacolumn[n]
            , s = n - 1 == -1 ? 0 : store.visibledatacolumn[n - 1];
        t == null && (t = store.flowdata);
        let u = be.mergeborer(t, e, n);
        return u && (l = u.row[1],
            a = u.row[0],
            e = u.row[2],
            o = u.column[1],
            s = u.column[0],
            n = u.column[2]),
        {
            row: l,
            row_pre: a,
            row_index: e,
            col: o,
            col_pre: s,
            col_index: n
        }
    }
    var ga = lazyInit(() => {
        on();
        Hl();
        nl();
        mr();
        Na();
        Xf();
        pr();
        _l();
        ht();
        Mt();
        Yt();
        Al();
        Ht();
        mn();
        Hr();
        pn();
        Ze();
        Jt();
        Pl()
    }
    );

export { Kf, Rl, ga };
