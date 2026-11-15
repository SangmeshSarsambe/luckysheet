    var x1 = Object.create
        , ri = Object.defineProperty
        , _1 = Object.defineProperties
        , C1 = Object.getOwnPropertyDescriptor
        , T1 = Object.getOwnPropertyDescriptors
        , S1 = Object.getOwnPropertyNames
        , iu = Object.getOwnPropertySymbols
        , $1 = Object.getPrototypeOf
        , ou = Object.prototype.hasOwnProperty
        , I1 = Object.prototype.propertyIsEnumerable;
    var su = (e, n, t) => n in e ? ri(e, n, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: t
    }) : e[n] = t
        , je = (e, n) => {
            for (var t in n || (n = {}))
                ou.call(n, t) && su(e, t, n[t]);
            if (iu)
                for (var t of iu(n))
                    I1.call(n, t) && su(e, t, n[t]);
            return e
        }
        , cu = (e, n) => _1(e, T1(n))
        , R1 = e => ri(e, "__esModule", {
            value: !0
        });
    var lazyInit = (e, n) => () => (e && (n = e(e = 0)),
        n)
        , lazyCommonJs = (e, n) => () => (n || e((n = {
            exports: {}
        }).exports, n),
            n.exports)
        , A1 = (e, n) => {
            for (var t in n)
                ri(e, t, {
                    get: n[t],
                    enumerable: !0
                })
        }
        , D1 = (e, n, t) => {
            if (n && typeof n == "object" || typeof n == "function")
                for (let l of S1(n))
                    !ou.call(e, l) && l !== "default" && ri(e, l, {
                        get: () => n[l],
                        enumerable: !(t = C1(n, l)) || t.enumerable
                    });
            return e
        }
        , Ml = e => D1(R1(ri(e != null ? x1($1(e)) : {}, "default", e && e.__esModule && "default" in e ? {
            get: () => e.default,
            enumerable: !0
        } : {
            value: e,
            enumerable: !0
        })), e);

export { A1, lazyInit, Ml, cu, je, lazyCommonJs };
