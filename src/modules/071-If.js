import { lazyInit } from "./000-runtime-header.js";

    function $f(e) {
        e == null && (e = "chart");
        for (var n = window.navigator.userAgent.replace(/[^a-zA-Z0-9]/g, "").split(""), t = "", l = 0; l < 12; l++)
            t += n[Math.round(Math.random() * (n.length - 1))];
        var a = new Date().getTime();
        return e + "_" + t + "_" + a
    }
    function kc(e, n) {
        return e.replace(/\$\{([\w]+)\}/g, function (t, l) {
            var a = n[l];
            return typeof a != "undefined" ? a : t
        })
    }
    var If = lazyInit(() => { }
    );

export { $f, If, kc };
