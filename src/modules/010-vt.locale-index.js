import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { mu, pu } from "./006-pu.locale-1.js";
import { gu, yu } from "./007-yu.locale-2.js";
import { ku, vu } from "./008-ku.locale-3.js";
import { bu, wu } from "./009-wu.locale-4.js";

    function P1() {
        return rs[store.lang]
    }
    var rs, getLocale, vt = lazyInit(() => {
        pu();
        yu();
        ku();
        wu();
        Ze();
        rs = {
            en: mu,
            zh: gu,
            es: vu,
            zh_tw: bu
        };
        getLocale = P1
    }
    );

export { getLocale, rs, vt };
