    function Vm(e, n) {
        e.length && e.forEach(t => {
            zy[t.name](n, t.config, Oy)
        }
        )
    }
    var zy, Oy, qm = Ie(() => {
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
