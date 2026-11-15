import { lazyInit, Ml } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { yn } from "./035-yn.js";
import { Al, Ws, mt } from "./038-Al.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Bo, Lc } from "./087-Lc.js";
import { Ka, pa, zc } from "./092-pa.js";
import { be, nl } from "./098-nl.menu-button.js";

    var Ho, Pp, Lp, Yf, Xf = lazyInit(() => {
        nl();
        Ht();
        Ze();
        Lc();
        Ho = Ml(yn());
        Al();
        pa();
        Pp = e => {
            let n = e.replace(/y/g, "Y");
            return n = n.replace(/d/g, "D"),
                n = n.replace(/h/g, "H"),
                n = n.replace(/上午\/下午/g, "A"),
                n = n.replace(/上午/g, "A"),
                n = n.replace(/下午/g, "A"),
                n = n.replace(/AM\/PM/g, "A"),
                n = n.replace(/AM/g, "A"),
                n = n.replace(/PM/g, "A"),
                n = n.replace(/\"/g, ""),
                n.includes("A") && (n = n.replace(/H/g, "h")),
                n
        }
            ,
            Lp = {
                cellFocus: function (e, n, t) {
                    let l = store.visibledatarow[e]
                        , a = e == 0 ? 0 : store.visibledatarow[e - 1]
                        , o = store.visibledatacolumn[n]
                        , s = n == 0 ? 0 : store.visibledatacolumn[n - 1]
                        , u = be.mergeborer(store.flowdata, e, n)
                        , d = t.ct.fa || "YYYY-MM-DD"
                        , f = mt("yyyy-MM-dd hh:mm:ss", t.v)
                        , m = Pp(d)
                        , g = !1
                        , y = !1
                        , v = !1
                        , k = !0
                        , b = !1;
                    u && (l = u.row[1],
                        a = u.row[0],
                        o = u.column[1],
                        s = u.column[0]),
                        $(".cell-date-picker").show().css({
                            width: o - s + 1,
                            height: l - a + 1,
                            left: s,
                            top: a
                        }),
                        /[上午下午]/.test(d) && (b = !0),
                        /[Hhms]/.test(m) && (g = !0),
                        /[YMD]/.test(m) || (y = !0),
                        /s/.test(m) && (v = !0),
                        /A/.test(m) && (k = !1);
                    let w = Bo("#luckysheet-input-box", {
                        allowInput: !1,
                        noCalendar: y,
                        enableSeconds: v,
                        enableTime: g,
                        dateFormat: m,
                        time_24hr: k,
                        defaultDate: f,
                        onClose() {
                            setTimeout(() => {
                                w.destroy()
                            }
                                , 0)
                        },
                        parseDate: (x, C) => (0,
                            Ho.default)(x).toDate(),
                        formatDate: (x, C, S) => b ? (0,
                            Ho.default)(x).format(C).replace("AM", "\u4E0A\u5348").replace("PM", "\u4E0B\u5348") : (0,
                                Ho.default)(x).format(C),
                        onChange: function (x, C) {
                            let S = Ws(new Date(x));
                            $("#luckysheet-rich-text-editor").html(C),
                                Ka(e, n, S, {
                                    isRefresh: !1
                                }),
                                zc(e, n, "ct", t.ct),
                                g || formula.updatecell(store.luckysheetCellUpdate[0], store.luckysheetCellUpdate[1])
                        }
                    });
                    $("#luckysheet-input-box").click()
                }
            },
            Yf = Lp
    }
    );

export { Xf, Yf };
