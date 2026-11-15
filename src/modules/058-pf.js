import { lazyInit } from "./000-runtime-header.js";
import { Il, ht } from "./099-ht.js";

    var hp, Ri, pf = lazyInit(() => {
        ht();
        hp = {
            STDEVP: function (e, n) {
                let t = 0;
                for (let l = 0; l < n.length; l++) {
                    let a = n[l];
                    t += Math.pow(a - e, 2)
                }
                return Il(Math.sqrt(t / n.length))
            },
            STDEV: function (e, n) {
                let t = 0;
                for (let l = 0; l < n.length; l++) {
                    let a = n[l];
                    t += Math.pow(a - e, 2)
                }
                return Il(Math.sqrt(t / (n.length - 1)))
            },
            VARP: function (e, n) {
                let t = 0;
                for (let l = 0; l < n.length; l++) {
                    let a = n[l];
                    t += Math.pow(a - e, 2)
                }
                return Il(t / n.length)
            },
            let: function (e, n) {
                let t = 0;
                for (let l = 0; l < n.length; l++) {
                    let a = n[l];
                    t += Math.pow(a - e, 2)
                }
                return Il(t / (n.length - 1))
            }
        },
            Ri = hp
    }
    );

export { Ri, pf };
