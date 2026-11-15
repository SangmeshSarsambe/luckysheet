import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { isRealNumber, Mt, isRealNull } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Yt, jd } from "./030-Yt.js";
import { Al, mt } from "./038-Al.js";

    function wl() {
        if (store.luckysheet_select_save.length == 0)
            return;
        let e = Infinity
            , n = -Infinity
            , t = 0
            , l = 0
            , a = 0;
        for (let u = 0; u < store.luckysheet_select_save.length; u++) {
            let d = jd(store.luckysheet_select_save[u]);
            for (let f = 0; f < d.length; f++)
                for (let m = 0; m < d[0].length; m++) {
                    if (isRealNull(d[f][m] && d[f][m].v) || (l++,
                        d[f][m].ct != null && d[f][m].ct.t == "d"))
                        continue;
                    let g = d[f][m].v;
                    !isRealNumber(g) || (g = parseFloat(g),
                        t += g,
                        g < e && (e = g),
                        g > n && (n = g))
                }
        }
        let o = getLocale().formula
            , s = "";
        s += "<span>" + o.count + ":" + l + "</span>",
            (isFinite(n) || isFinite(e)) && (s += "<span>" + o.sum + ":" + mt("w", t) + "</span>",
                s += "<span>" + o.average + ":" + mt("w", Math.round(t / l * 1e4) / 1e4) + "</span>"),
            isFinite(n) && (s += "<span>" + o.max + ":" + mt("w", n) + "</span>"),
            isFinite(e) && (s += "<span>" + o.min + ":" + mt("w", e) + "</span>"),
            $("#luckysheet-sta-content").html(s)
    }
    var Ma = lazyInit(() => {
        Ze();
        Yt();
        Mt();
        Al();
        vt()
    }
    );

export { Ma, wl };
