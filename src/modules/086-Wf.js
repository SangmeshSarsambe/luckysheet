import { lazyInit } from "./000-runtime-header.js";

    var Wf = lazyInit(() => {
        "use strict";
        typeof Object.assign != "function" && (Object.assign = function (e, ...n) {
            if (!e)
                throw TypeError("Cannot convert undefined or null to object");
            for (let t of n)
                t && Object.keys(t).forEach(l => e[l] = t[l]);
            return e
        }
        )
    }
    );

export { Wf };
