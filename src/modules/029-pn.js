import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Ed, Fd, Nd, mn } from "./028-mn.js";
import { Nl, Yt, _i } from "./030-Yt.js";

    function xl(e) {
        return e && e.ct != null && e.ct.t == "inlineStr" && e.ct.s != null && e.ct.s.length > 0
    }
    function Da(e) {
        return e != null && e.t == "inlineStr" && e.s != null && e.s.length > 0
    }
    function zd(e, n, t, l) {
        var a = window.getSelection(), o;
        a.type == "None" ? o = store.inlineStringEditRange : o = a.getRangeAt(0);
        let s = o.commonAncestorContainer, u;
        s.id == "luckysheet-rich-text-editor" ? u = $(s) : u = $(s).closest("#luckysheet-rich-text-editor");
        let d = $(s).closest("#luckysheet-functionbox-cell");
        if (u.length == 0 && d.length == 0 && store.inlineStringEditRange != null && (o = store.inlineStringEditRange,
            s = o.commonAncestorContainer,
            s.id == "luckysheet-rich-text-editor" ? u = $(s) : u = $(s).closest("#luckysheet-rich-text-editor"),
            d = $(s).closest("#luckysheet-functionbox-cell")),
            o.collapsed === !0)
            return;
        let f = o.endContainer
            , m = o.startContainer
            , g = o.endOffset
            , y = o.startOffset;
        if (u.length > 0) {
            if (m === f) {
                let v = m.parentNode, k, b = !1, w = v.innerText;
                u.html().substr(0, 5) != "<span" && (b = !0);
                let C = ""
                    , S = ""
                    , _ = ""
                    , T = 0
                    , A = y
                    , R = g
                    , I = w.length;
                C = w.substring(T, A),
                    S = w.substring(A, R),
                    _ = w.substring(R, I);
                let F = "";
                if (C != "") {
                    let D = v.style.cssText;
                    if (b) {
                        let E = $(v).closest("#luckysheet-input-box").get(0);
                        E != null && (D = Vs(E.style.cssText, D))
                    }
                    F += "<span style='" + D + "'>" + C + "</span>"
                }
                if (S != "") {
                    let D = go(v.style.cssText, n, t);
                    if (b) {
                        let E = $(v).closest("#luckysheet-input-box").get(0);
                        E != null && (D = Vs(E.style.cssText, D))
                    }
                    F += "<span style='" + D + "'>" + S + "</span>"
                }
                if (_ != "") {
                    let D = v.style.cssText;
                    if (b) {
                        let E = $(v).closest("#luckysheet-input-box").get(0);
                        E != null && (D = Vs(E.style.cssText, D))
                    }
                    F += "<span style='" + D + "'>" + _ + "</span>"
                }
                m.parentNode.tagName == "SPAN" ? (k = u.find("span").index(v),
                    $(v).replaceWith(F)) : (k = 0,
                        $(v).html(F));
                let N = 0;
                T == A ? N = k : N = k + 1,
                    Fd(u.find("span").get(N))
            } else if (m.parentNode.tagName == "SPAN" && f.parentNode.tagName == "SPAN") {
                let v = m.parentNode, k, b = f.parentNode, w;
                k = u.find("span").index(v),
                    w = u.find("span").index(b);
                let x = v.innerHTML
                    , C = b.innerHTML
                    , S = ""
                    , _ = ""
                    , T = ""
                    , A = ""
                    , R = 0
                    , I = y
                    , F = g
                    , N = C.length;
                S = x.substring(R, I),
                    _ = x.substring(I, x.length),
                    T = C.substring(0, F),
                    A = C.substring(F, N);
                let D = u.find("span")
                    , E = D.slice(k, w + 1)
                    , P = "";
                for (let V = 0; V < k; V++) {
                    let q = D.get(V)
                        , Y = q.innerHTML;
                    P += "<span style='" + q.style.cssText + "'>" + Y + "</span>"
                }
                if (S != "" && (P += "<span style='" + v.style.cssText + "'>" + S + "</span>"),
                    _ != "") {
                    let V = go(v.style.cssText, n, t);
                    P += "<span style='" + V + "'>" + _ + "</span>"
                }
                if (k < w)
                    for (let V = k + 1; V < w; V++) {
                        let q = D.get(V)
                            , Y = q.innerHTML
                            , X = go(q.style.cssText, n, t);
                        P += "<span style='" + X + "'>" + Y + "</span>"
                    }
                if (T != "") {
                    let V = go(b.style.cssText, n, t);
                    P += "<span style='" + V + "'>" + T + "</span>"
                }
                A != "" && (P += "<span style='" + b.style.cssText + "'>" + A + "</span>");
                for (let V = w + 1; V < D.length; V++) {
                    let q = D.get(V)
                        , Y = q.innerHTML;
                    P += "<span style='" + q.style.cssText + "'>" + Y + "</span>"
                }
                u.html(P);
                let z, O;
                R == I ? (z = k,
                    O = w) : (z = k + 1,
                        O = w + 1),
                    D = u.find("span"),
                    Ed(D.get(z), D.get(O))
            }
        } else
            d.length > 0
    }
    function Od(e) {
        var n = window.getSelection();
        if (n.type == "None")
            return;
        var t = n.getRangeAt(0);
        let l = t.commonAncestorContainer, a;
        l.id == "luckysheet-rich-text-editor" ? a = $(l) : a = $(l).closest("#luckysheet-rich-text-editor");
        let o = $(l).closest("#luckysheet-functionbox-cell")
            , s = t.endContainer
            , u = t.startContainer
            , d = t.endOffset
            , f = t.startOffset;
        if (a.length > 0) {
            let m = u.parentNode;
            u.id == "luckysheet-rich-text-editor" && (m = $(u).find("span"),
                m.length == 0 && (u.innerHTML = `<span>${u.innerText}</span>`,
                    m = $(u).find("span")),
                m = m.get(m.length - 1),
                f = m.innerHTML.length),
                t.collapsed === !1 && t.deleteContents();
            let g = m.innerText
                , y = ""
                , v = ""
                , k = 0
                , b = f;
            y = g.substring(k, b),
                v = g.substring(b, g.length);
            let w, x;
            if (u.parentNode.tagName == "SPAN") {
                let C = a.find("span");
                if (w = C.index(m),
                    w == C.length - 1 && v == "") {
                    let S = C[w].innerHTML;
                    S.substr(S.length - 1, 1) == `
` ? x = "<span style='" + m.style.cssText + "'>" + y + `
</span>` : x = "<span style='" + m.style.cssText + "'>" + y + `

</span>`
                } else
                    x = "<span style='" + m.style.cssText + "'>" + y + `
` + v + "</span>";
                $(m).replaceWith(x)
            } else {
                let C = m.style.cssText;
                if (v == "" ? x = "<span style='" + C + "'>" + y + `

</span>` : x = "<span style='" + C + "'>" + y + `
` + v + "</span>",
                    u.id == "luckysheet-rich-text-editor") {
                    $(m).replaceWith(x);
                    let S = a.find("span");
                    w = S.length - 1,
                        f = S.get(w).innerHTML.length - 1
                } else
                    $(m).html(x),
                        w = 0
            }
            Nd(a.find("span").get(w), f + 1)
        } else
            o.length > 0
    }
    function Bd(e, n, t) {
        if (e.ct == null)
            return;
        let l = e.ct.s;
        if (l != null)
            for (let a = 0; a < l.length; a++) {
                let o = l[a];
                o[n] = t
            }
    }
    function Hd(e) {
        let n = [], t, l = null;
        for (let a = 0; a < e.length; a++) {
            let o = e.get(a)
                , s = Hs(o.style.cssText)
                , u = JSON.stringify(s)
                , d = o.innerText;
            d = d.replace(/\n/g, `\r
`),
                u == l ? t.v += d : (s.v = d,
                    n.push(s),
                    l = u,
                    t = s)
        }
        return n
    }
    function Hs(e) {
        if (e == null || e.length == 0)
            return {};
        let n = e.split(";")
            , t = getLocale()
            , l = t.fontarray
            , a = t.fontjson
            , o = {
                ff: l[0],
                fc: "#000000",
                fs: 10,
                cl: 0,
                un: 0,
                bl: 0,
                it: 0
            };
        return n.forEach(s => {
            s = s.toLowerCase();
            let u = Nl(s.substr(0, s.indexOf(":")))
                , d = Nl(s.substr(s.indexOf(":") + 1));
            if (u == "font-weight" && (d == "bold" ? o.bl = 1 : o.bl = 0),
                u == "font-style" && (d == "italic" ? o.it = 1 : o.it = 0),
                u == "font-family") {
                let f = a[d];
                f == null ? o.ff = d : o.ff = f
            }
            u == "font-size" && (o.fs = parseInt(d)),
                u == "color" && (o.fc = d),
                u == "text-decoration" && (o.cl = 1),
                u == "border-bottom" && (o.un = 1),
                u == "lucky-strike" && (o.cl = d),
                u == "lucky-underline" && (o.un = d)
        }
        ),
            o
    }
    function qd(e, n) {
        let t = e.split(";");
        if (n == null || n.length == 0)
            return e;
        if (e.indexOf(n) > -1)
            for (let l = 0; l < t.length; l++) {
                let a = t[l];
                a = a.toLowerCase();
                let o = Nl(a.substr(0, a.indexOf(":")))
                    , s = Nl(a.substr(a.indexOf(":") + 1));
                if (o == n)
                    return s
            }
        return ""
    }
    function L2(e, n, t) {
        let l = e.split(";")
            , a = "";
        if (n == null || n.length == 0)
            return e;
        if (e.indexOf(n) > -1)
            for (let o = 0; o < l.length; o++) {
                let s = l[o];
                s = s.toLowerCase();
                let u = Nl(s.substr(0, s.indexOf(":")))
                    , d = Nl(s.substr(s.indexOf(":") + 1));
                u == n ? a += u + ":" + t + ";" : u.length > 0 && (a += u + ":" + d + ";")
            }
        else
            n.length > 0 && (e += n + ":" + t + ";",
                a = e);
        return a
    }
    function z2(e, n) {
        let t = e.split(";")
            , l = ""
            , a = n;
        if (n == null || n.length == 0)
            return e;
        if (n in Vd && (n = Vd[n]),
            e.indexOf(n) > -1)
            for (let o = 0; o < t.length; o++) {
                let s = t[o];
                s = s.toLowerCase();
                let u = Nl(s.substr(0, s.indexOf(":")))
                    , d = Nl(s.substr(s.indexOf(":") + 1));
                u == n || a == "cl" && u == "lucky-strike" || a == "un" && u == "lucky-underline" || u.length > 0 && (l += u + ":" + d + ";")
            }
        else
            l = e;
        return l
    }
    function go(e, n, t) {
        let l = {};
        if (l[n] = t,
            n == "un") {
            let u = qd(e, "color");
            u == "" && (u = "#000000");
            let d = qd(e, "font-size");
            d == "" && (d = 11),
                d = parseInt(d),
                l._fontSize = d,
                l._color = u
        }
        let a = _i(l, void 0, void 0, !1)
            , o = Nl(a.substr(0, a.indexOf(":")))
            , s = Nl(a.substr(a.indexOf(":") + 1));
        return s = s.substr(0, s.length - 1),
            e = z2(e, n),
            e = L2(e, o, s),
            e
    }
    function Vs(e, n, t = !0) {
        let l = e.split(";")
            , a = n.split(";")
            , o = ""
            , s = {};
        for (let u = 0; u < l.length; u++) {
            let d = l[u]
                , f = !0;
            d = d.toLowerCase();
            let m = Nl(d.substr(0, d.indexOf(":")));
            if (m == "font-size")
                continue;
            let g = Nl(d.substr(d.indexOf(":") + 1));
            if (!(t && !(m in Ld))) {
                for (let y = 0; y < a.length; y++) {
                    let v = a[y];
                    v = v.toLowerCase();
                    let k = Nl(v.substr(0, v.indexOf(":")))
                        , b = Nl(v.substr(v.indexOf(":") + 1));
                    if (m == k) {
                        o += k + ":" + b + ";",
                            f = !1;
                        continue
                    }
                }
                f && (o += m + ":" + g + ";"),
                    s[m] = 1
            }
        }
        for (let u = 0; u < a.length; u++) {
            let d = a[u];
            d = d.toLowerCase();
            let f = Nl(d.substr(0, d.indexOf(":")))
                , m = Nl(d.substr(d.indexOf(":") + 1));
            t && !(f in Ld) || f in s || (o += f + ":" + m + ";")
        }
        return o
    }
    var Pd, Ld, Vd, pn = lazyInit(() => {
        Yt();
        mn();
        vt();
        Ze();
        Pd = {
            bl: 1,
            it: 1,
            ff: 1,
            cl: 1,
            un: 1,
            fs: 1,
            fc: 1
        },
            Ld = {
                "font-weight": 1,
                "font-style": 1,
                "font-family": 1,
                "text-decoration": 1,
                "border-bottom": 1,
                "font-size": 1,
                color: 1
            };
        Vd = {
            bl: "font-weight",
            it: "font-style",
            ff: "font-family",
            fs: "font-size",
            fc: "color",
            cl: "text-decoration",
            un: "border-bottom"
        }
    }
    );

export { Bd, Da, Hd, Hs, Od, Pd, pn, xl, zd };
