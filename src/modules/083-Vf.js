import { lazyInit } from "./000-runtime-header.js";

    function jl(e, n, t) {
        if (t === !0)
            return e.classList.add(n);
        e.classList.remove(n)
    }
    function Wt(e, n, t) {
        let l = window.document.createElement(e);
        return n = n || "",
            t = t || "",
            l.className = n,
            t !== void 0 && (l.textContent = t),
            l
    }
    function Oi(e) {
        for (; e.firstChild;)
            e.removeChild(e.firstChild)
    }
    function Fc(e, n) {
        if (n(e))
            return e;
        if (e.parentNode)
            return Fc(e.parentNode, n)
    }
    function Bi(e, n) {
        let t = Wt("div", "numInputWrapper")
            , l = Wt("input", "numInput " + e)
            , a = Wt("span", "arrowUp")
            , o = Wt("span", "arrowDown");
        if (navigator.userAgent.indexOf("MSIE 9.0") === -1 ? l.type = "number" : (l.type = "text",
            l.pattern = "\\d*"),
            n !== void 0)
            for (let s in n)
                l.setAttribute(s, n[s]);
        return t.appendChild(l),
            t.appendChild(a),
            t.appendChild(o),
            t
    }
    function sr(e) {
        try {
            return typeof e.composedPath == "function" ? e.composedPath()[0] : e.target
        } catch (n) {
            return e.target
        }
    }
    var Vf = lazyInit(() => { }
    );

export { Bi, Fc, Oi, Vf, Wt, jl, sr };
