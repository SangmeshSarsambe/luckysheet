import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { ft, jt } from "./012-jt.js";
import { setCellValue, fr } from "./039-fr.js";
import { _l, qr } from "./055-_l.js";
import { Gt, refreshGrid } from "./063-Gt.refresh-undo.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { be, nl } from "./098-nl.menu-button.js";
import { ca, ht, xe } from "./099-ht.js";

    function Ay() {
        let n = getLocale().cellFormat;
        $("#luckysheet-cellFormat-confirm").click(function () {
            let t = $("#luckysheet-protection-check-locked").is(":checked")
                , l = $("#luckysheet-protection-check-hidden").is(":checked");
            t = t == !0 ? 1 : 0,
                l = l == !0 ? 1 : 0;
            let a = mm(function (o, s, u, d) {
                o == null ? setCellValue(s, u, d, {
                    lo: t,
                    hi: l
                }) : (o.lo = t,
                    o.hi = l)
            }, function () {
                alert(n.sheetDataIsNullAlert)
            });
            refreshGrid(a, void 0, void 0, !1),
                $("#luckysheet-cellFormat-config").hide(),
                $("#luckysheet-modal-dialog-mask").hide()
        })
    }
    function mm(e, n) {
        if (store.luckysheet_select_save != null && store.luckysheet_select_save.length > 0) {
            let t = sheetManage.getSheetByIndex()
                , l = t.data;
            if (l != null)
                for (let a = 0; a < store.luckysheet_select_save.length; a++) {
                    let o = store.luckysheet_select_save[a]
                        , s = o.row
                        , u = o.column;
                    for (let d = s[0]; d <= s[1]; d++)
                        for (let f = u[0]; f <= u[1]; f++) {
                            let m, g = be.mergeborer(l, d, f);
                            if (g) {
                                let y = g.row[2]
                                    , v = g.column[2];
                                m = l[y][v]
                            } else
                                m = l[d][f];
                            e(m, d, f, l)
                        }
                }
            else
                n();
            return l
        }
    }
    function Dy() {
        if (fm)
            return;
        fm = !0;
        let e = getLocale()
            , n = e.cellFormat
            , t = e.button;
        $("body").append(xe(ft, {
            id: "luckysheet-cellFormat-config",
            addclass: "luckysheet-cellFormat-config",
            title: n.cellFormatTitle,
            content: `
            <div class="luckysheet-cellFormat-menu-c">
                <div class="luckysheet-cellFormat-menu luckysheet-cellFormat-menu-active" id="luckysheet-cellFormat-protection">
                    ${n.protection}
                </div>
            </div>
            <div id="luckysheet-cellFormat-protection-content" class="luckysheet-cellFormat-content">
                <div class="luckysheet-cellFormat-protection">
                    <p>
                        ${n.protectionTips}
                    </p>
                    <label for="luckysheet-protection-check-locked"><input id="luckysheet-protection-check-locked" name="luckysheet-protection-check-locked" type="checkbox">${n.locked}</label><span>\u90E8\u5206\u9009\u4E2D</span>
                    <br/>
                    <label for="luckysheet-protection-check-hidden"><input id="luckysheet-protection-check-hidden" name="luckysheet-protection-check-hidden" type="checkbox">${n.hidden}</label><span>\u5168\u90E8\u9009\u4E2D</span>
                </div>
            </div>
        `,
            botton: `<button id="luckysheet-cellFormat-confirm" class="btn btn-primary">${t.confirm}</button>
                    <button class="btn btn-default luckysheet-model-close-btn">${t.cancel}</button>`,
            style: "z-index:100003"
        })),
            Ay()
    }
    function pm() {
        Dy();
        let e = getLocale()
            , n = e.cellFormat
            , t = e.button;
        if ($("#luckysheet-rightclick-menu").hide(),
            !qr(store.currentSheetIndex))
            return;
        let l = !1
            , a = !1
            , o = 0
            , s = 0
            , u = 0;
        if (store.luckysheet_select_save != null && store.luckysheet_select_save.length > 0)
            mm(function (m) {
                (m == null || m.lo == null || m.lo == 1) && (l = !0,
                    o++),
                    m != null && m.hi == 1 && (a = !0,
                        s++),
                    u++
            }, function () {
                l = !0
            });
        else {
            alert(n.selectionIsNullAlert);
            return
        }
        let d = ""
            , f = "";
        l && (d = o == u ? n.tipsAll : n.tipsPart),
            a && (f = s == u ? n.tipsAll : n.tipsPart),
            $("#luckysheet-protection-check-locked").prop("checked", l).parent().next().html(d),
            $("#luckysheet-protection-check-hidden").prop("checked", a).parent().next().html(f),
            ca("luckysheet-cellFormat-config")
    }
    var fm, gm = lazyInit(() => {
        Ze();
        ht();
        jt();
        gl();
        nl();
        _l();
        Gt();
        vt();
        fr();
        fm = !1
    }
    );

export { gm, pm };
