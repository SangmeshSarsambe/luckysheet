    var Xy, t1, l1 = Ie(() => {
        Zm();
        Ze();
        vt();
        e1();
        Xy = function (e) {
            let n = Q()
                , t = [...Qm(n.functionlist)];
            for (let a = 0; a < t.length; a++) {
                let o = t[a];
                o.f = Km[o.n]
            }
            e && t.push(...e),
                h.functionlist = t;
            let l = {};
            for (let a = 0; a < t.length; a++) {
                let o = t[a];
                l[o.n] = o
            }
            window.luckysheet_function = l,
                h.luckysheet_function = l
        }
            ,
            t1 = Xy
    }
    );
