import { lazyInit } from "./000-runtime-header.js";
import { Io, Mf } from "./075-Io.js";
import { tu, vm } from "./104-tu.js";
import { Bm, Hm } from "./113-Hm.js";

    function Vm(e, n) {
        e.length && e.forEach(t => {
            zy[t.name](n, t.config, Oy)
        }
        )
    }
    var zy, Oy, qm = lazyInit(() => {
        Io();
        Hm();
        tu();
        zy = {
            chart: Mf,
            print: Bm,
            exportXlsx: vm
        },
            Oy = !0
    }
    );

export { Vm, qm };
