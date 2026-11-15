import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Et } from "./013-Et.store-getters.js";
import { methods, Pl } from "./049-Pl.js";
import { Go, pa } from "./092-pa.js";
import { Ko, ht } from "./099-ht.js";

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
    var i1, o1, s1, c1 = lazyInit(() => {
        ht();
        Ze();
        Pl();
        Et();
        pa();
        s1 = function () {
            Ko(store, "jfredo", (e, n, t, l) => {
                n !== "length" && methods.createHookFunction("updated", t),
                    Ky(store.jfredo.length)
            }
            ),
                Ko(store, "jfundo", (e, n, t, l) => {
                    Zy(store.jfundo.length)
                }
                ),
                Ko(store, "asyncLoad", (e, n, t, l) => {
                    n === "length" && t === 0 && methods.hasHook("workbookCreateAfter") && methods.createHookFunction("workbookCreateAfter", Go())
                }
                )
        }
    }
    );

export { Ky, Zy, c1, s1 };
