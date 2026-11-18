import { lazyInit } from "./000-runtime-header.js";
import { Io, Mf } from "./075-Io.js";
import { tu, vm } from "./104-tu.js";
import { Bm, Hm } from "./113-Hm.js";

    function Vm(e, n) {
        // (custom) a plugin is { name, config } or just its name; unknown names are skipped
        Array.isArray(e) && e.forEach(t => {
            const name = typeof t == "string" ? t : t && t.name;
            typeof zy[name] == "function" && zy[name](n, t && typeof t == "object" ? t.config : void 0, Oy)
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
