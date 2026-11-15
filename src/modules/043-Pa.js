import { Ie } from "./000-runtime-header.js";
import { L, ht } from "./099-ht.js";

    var Q2, Ln, Pa = Ie(() => {
        ht();
        Q2 = {
            parseJsonParm: function (e) {
                if (e == null)
                    return {};
                if (L(e) == "string")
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
