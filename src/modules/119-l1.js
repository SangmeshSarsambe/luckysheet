import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Km, Zm } from "./116-Zm.functions-impl.js";
import { Qm, e1 } from "./118-e1.js";
import { lsDateTextToSerial } from "./074-Li.formula-runtime-helpers.js";

    // (custom fix) NOW(), DATE(), TIME() ... return date text such as "2026-11-15 22:10".
    // A function that needs a number (INT, ROUND, ...) rejected that text, so
    // =INT(NOW()) gave #VALUE!. For parameters declared as numbers, such text is turned
    // into the date's serial number before the function runs. Nothing else is touched.
    function lsWrapNumericParams(entry) {
        let raw = entry.f
            , params = entry.p;
        if (typeof raw != "function" || !Array.isArray(params) || params.length == 0)
            return raw;
        let numeric = params.map(function (q) {
            let ty = q && typeof q.type == "string" ? q.type : "";
            return ty.indexOf("number") > -1 && ty.indexOf("all") < 0 && ty.indexOf("string") < 0 && ty.indexOf("date") < 0
        });
        if (numeric.indexOf(!0) < 0)
            return raw;
        let last = numeric.length - 1;
        return function () {
            let args = arguments;
            for (let i = 0; i < args.length; i++) {
                let a = args[i];
                if (typeof a == "string" && numeric[i < last ? i : last]) {
                    let s = lsDateTextToSerial(a);
                    if (typeof s == "number") {
                        args === arguments && (args = Array.prototype.slice.call(arguments));
                        args[i] = s
                    }
                }
            }
            return raw.apply(this, args)
        }
    }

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
                o.f = Km[o.n],
                    o.f = lsWrapNumericParams(o)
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
