import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Km, Zm } from "./116-Zm.functions-impl.js";
import { Qm, e1 } from "./118-e1.js";

    var Xy, initFunctionList, l1 = lazyInit(() => {
        Zm();
        Ze();
        vt();
        e1();
        Xy = function (e) {
            let n = getLocale()
                , t = [...Qm(n.functionlist)];
            for (let a = 0; a < t.length; a++) {
                let o = t[a];
                o.f = Km[o.n]
            }
            e && t.push(...e),
                store.functionlist = t;
            let l = {};
            for (let a = 0; a < t.length; a++) {
                let o = t[a];
                l[o.n] = o
            }
            window.luckysheet_function = l,
                store.luckysheet_function = l
        }
            ,
            initFunctionList = Xy
    }
    );

export { l1, initFunctionList };
