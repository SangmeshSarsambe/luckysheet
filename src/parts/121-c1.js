    function Ky(e) {
        clearTimeout(i1),
            i1 = setTimeout(() => {
                $("#luckysheet-icon-undo")[e ? "removeClass" : "addClass"]("disabled")
            }
                , 10)
    }
    function Zy(e) {
        clearTimeout(o1),
            o1 = setTimeout(() => {
                $("#luckysheet-icon-redo")[e ? "removeClass" : "addClass"]("disabled")
            }
                , 10)
    }
    var i1, o1, s1, c1 = Ie(() => {
        ht();
        Ze();
        Pl();
        Et();
        pa();
        s1 = function () {
            Ko(h, "jfredo", (e, n, t, l) => {
                n !== "length" && Je.createHookFunction("updated", t),
                    Ky(h.jfredo.length)
            }
            ),
                Ko(h, "jfundo", (e, n, t, l) => {
                    Zy(h.jfundo.length)
                }
                ),
                Ko(h, "asyncLoad", (e, n, t, l) => {
                    n === "length" && t === 0 && Je.createHookFunction("workbookCreateAfter", Go())
                }
                )
        }
    }
    );
