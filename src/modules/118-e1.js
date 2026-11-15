import { lazyInit } from "./000-runtime-header.js";
import { Jm, au } from "./117-Jm.functions-list.js";

    var Qm, e1 = lazyInit(() => {
        Jm();
        Qm = e => (au.forEach(n => {
            let t = e[n.n];
            n.d = t.d,
                n.a = t.a,
                n.p.forEach((l, a) => {
                    Object.assign(l, t.p[a])
                }
                )
        }
        ),
            au)
    }
    );

export { Qm, e1 };
