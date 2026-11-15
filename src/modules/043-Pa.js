import { lazyInit } from "./000-runtime-header.js";
import { typeOf, ht } from "./099-ht.js";

    var Q2, Ln, Pa = lazyInit(() => {
        ht();
        Q2 = {
            parseJsonParm: function (e) {
                if (e == null)
                    return {};
                if (typeOf(e) == "string")
                    try {
                        return new Function("return " + e)()
                    } catch (n) {
                        return {}
                    }
                else
                    return e
            },
            hasKey: function (e) {
                let t = this.parseJsonParm(e);
                for (let l in t)
                    return !0;
                return !1
            }
        },
            Ln = Q2
    }
    );

export { Ln, Pa };
