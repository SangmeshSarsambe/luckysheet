import { lazyInit } from "./000-runtime-header.js";

    function Cf(e, n, t) {
        return new Promise((l, a) => {
            let o = new XMLHttpRequest || new ActiveXObject("Microsoft.XMLHTTP");
            o.open(e, n),
                o.send(JSON.stringify(t)),
                o.onreadystatechange = function () {
                    o.readyState == 4 && (o.status == 200 ? l(o.responseText) : a("error"))
                }
        }
        )
    }
    var Tf = lazyInit(() => { }
    );

export { Cf, Tf };
