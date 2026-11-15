import { lazyCommonJs } from "./000-runtime-header.js";

    var hn = lazyCommonJs(Gl => {
        "use strict";
        var V1 = typeof Uint8Array != "undefined" && typeof Uint16Array != "undefined" && typeof Int32Array != "undefined";
        function q1(e, n) {
            return Object.prototype.hasOwnProperty.call(e, n)
        }
        Gl.assign = function (e) {
            for (var n = Array.prototype.slice.call(arguments, 1); n.length;) {
                var t = n.shift();
                if (!!t) {
                    if (typeof t != "object")
                        throw new TypeError(t + "must be non-object");
                    for (var l in t)
                        q1(t, l) && (e[l] = t[l])
                }
            }
            return e
        }
            ;
        Gl.shrinkBuf = function (e, n) {
            return e.length === n ? e : e.subarray ? e.subarray(0, n) : (e.length = n,
                e)
        }
            ;
        var j1 = {
            arraySet: function (e, n, t, l, a) {
                if (n.subarray && e.subarray) {
                    e.set(n.subarray(t, t + l), a);
                    return
                }
                for (var o = 0; o < l; o++)
                    e[a + o] = n[t + o]
            },
            flattenChunks: function (e) {
                var n, t, l, a, o, s;
                for (l = 0,
                    n = 0,
                    t = e.length; n < t; n++)
                    l += e[n].length;
                for (s = new Uint8Array(l),
                    a = 0,
                    n = 0,
                    t = e.length; n < t; n++)
                    o = e[n],
                        s.set(o, a),
                        a += o.length;
                return s
            }
        }
            , U1 = {
                arraySet: function (e, n, t, l, a) {
                    for (var o = 0; o < l; o++)
                        e[a + o] = n[t + o]
                },
                flattenChunks: function (e) {
                    return [].concat.apply([], e)
                }
            };
        Gl.setTyped = function (e) {
            e ? (Gl.Buf8 = Uint8Array,
                Gl.Buf16 = Uint16Array,
                Gl.Buf32 = Int32Array,
                Gl.assign(Gl, j1)) : (Gl.Buf8 = Array,
                    Gl.Buf16 = Array,
                    Gl.Buf32 = Array,
                    Gl.assign(Gl, U1))
        }
            ;
        Gl.setTyped(V1)
    }
    );
    var dh = lazyCommonJs(wa => {
        "use strict";
        var G1 = hn()
            , W1 = 4
            , ju = 0
            , Uu = 1
            , Y1 = 2;
        function ka(e) {
            for (var n = e.length; --n >= 0;)
                e[n] = 0
        }
        var X1 = 0
            , Gu = 1
            , K1 = 2
            , Z1 = 3
            , J1 = 258
            , is = 29
            , ai = 256
            , ii = ai + 1 + is
            , ba = 30
            , os = 19
            , Wu = 2 * ii + 1
            , Yn = 15
            , ss = 16
            , Q1 = 7
            , cs = 256
            , Yu = 16
            , Xu = 17
            , Ku = 18
            , us = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]
            , Zi = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]
            , e0 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7]
            , Zu = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]
            , t0 = 512
            , dn = new Array((ii + 2) * 2);
        ka(dn);
        var oi = new Array(ba * 2);
        ka(oi);
        var si = new Array(t0);
        ka(si);
        var ci = new Array(J1 - Z1 + 1);
        ka(ci);
        var hs = new Array(is);
        ka(hs);
        var Ji = new Array(ba);
        ka(Ji);
        function ds(e, n, t, l, a) {
            this.static_tree = e,
                this.extra_bits = n,
                this.extra_base = t,
                this.elems = l,
                this.max_length = a,
                this.has_stree = e && e.length
        }
        var Ju, Qu, eh;
        function fs(e, n) {
            this.dyn_tree = e,
                this.max_code = 0,
                this.stat_desc = n
        }
        function th(e) {
            return e < 256 ? si[e] : si[256 + (e >>> 7)]
        }
        function ui(e, n) {
            e.pending_buf[e.pending++] = n & 255,
                e.pending_buf[e.pending++] = n >>> 8 & 255
        }
        function Ql(e, n, t) {
            e.bi_valid > ss - t ? (e.bi_buf |= n << e.bi_valid & 65535,
                ui(e, e.bi_buf),
                e.bi_buf = n >> ss - e.bi_valid,
                e.bi_valid += t - ss) : (e.bi_buf |= n << e.bi_valid & 65535,
                    e.bi_valid += t)
        }
        function en(e, n, t) {
            Ql(e, t[n * 2], t[n * 2 + 1])
        }
        function lh(e, n) {
            var t = 0;
            do
                t |= e & 1,
                    e >>>= 1,
                    t <<= 1;
            while (--n > 0);
            return t >>> 1
        }
        function l0(e) {
            e.bi_valid === 16 ? (ui(e, e.bi_buf),
                e.bi_buf = 0,
                e.bi_valid = 0) : e.bi_valid >= 8 && (e.pending_buf[e.pending++] = e.bi_buf & 255,
                    e.bi_buf >>= 8,
                    e.bi_valid -= 8)
        }
        function r0(e, n) {
            var t = n.dyn_tree, l = n.max_code, a = n.stat_desc.static_tree, o = n.stat_desc.has_stree, s = n.stat_desc.extra_bits, u = n.stat_desc.extra_base, d = n.stat_desc.max_length, f, m, g, y, v, k, b = 0;
            for (y = 0; y <= Yn; y++)
                e.bl_count[y] = 0;
            for (t[e.heap[e.heap_max] * 2 + 1] = 0,
                f = e.heap_max + 1; f < Wu; f++)
                m = e.heap[f],
                    y = t[t[m * 2 + 1] * 2 + 1] + 1,
                    y > d && (y = d,
                        b++),
                    t[m * 2 + 1] = y,
                    !(m > l) && (e.bl_count[y]++,
                        v = 0,
                        m >= u && (v = s[m - u]),
                        k = t[m * 2],
                        e.opt_len += k * (y + v),
                        o && (e.static_len += k * (a[m * 2 + 1] + v)));
            if (b !== 0) {
                do {
                    for (y = d - 1; e.bl_count[y] === 0;)
                        y--;
                    e.bl_count[y]--,
                        e.bl_count[y + 1] += 2,
                        e.bl_count[d]--,
                        b -= 2
                } while (b > 0);
                for (y = d; y !== 0; y--)
                    for (m = e.bl_count[y]; m !== 0;)
                        g = e.heap[--f],
                            !(g > l) && (t[g * 2 + 1] !== y && (e.opt_len += (y - t[g * 2 + 1]) * t[g * 2],
                                t[g * 2 + 1] = y),
                                m--)
            }
        }
        function rh(e, n, t) {
            var l = new Array(Yn + 1), a = 0, o, s;
            for (o = 1; o <= Yn; o++)
                l[o] = a = a + t[o - 1] << 1;
            for (s = 0; s <= n; s++) {
                var u = e[s * 2 + 1];
                u !== 0 && (e[s * 2] = lh(l[u]++, u))
            }
        }
        function n0() {
            var e, n, t, l, a, o = new Array(Yn + 1);
            for (t = 0,
                l = 0; l < is - 1; l++)
                for (hs[l] = t,
                    e = 0; e < 1 << us[l]; e++)
                    ci[t++] = l;
            for (ci[t - 1] = l,
                a = 0,
                l = 0; l < 16; l++)
                for (Ji[l] = a,
                    e = 0; e < 1 << Zi[l]; e++)
                    si[a++] = l;
            for (a >>= 7; l < ba; l++)
                for (Ji[l] = a << 7,
                    e = 0; e < 1 << Zi[l] - 7; e++)
                    si[256 + a++] = l;
            for (n = 0; n <= Yn; n++)
                o[n] = 0;
            for (e = 0; e <= 143;)
                dn[e * 2 + 1] = 8,
                    e++,
                    o[8]++;
            for (; e <= 255;)
                dn[e * 2 + 1] = 9,
                    e++,
                    o[9]++;
            for (; e <= 279;)
                dn[e * 2 + 1] = 7,
                    e++,
                    o[7]++;
            for (; e <= 287;)
                dn[e * 2 + 1] = 8,
                    e++,
                    o[8]++;
            for (rh(dn, ii + 1, o),
                e = 0; e < ba; e++)
                oi[e * 2 + 1] = 5,
                    oi[e * 2] = lh(e, 5);
            Ju = new ds(dn, us, ai + 1, ii, Yn),
                Qu = new ds(oi, Zi, 0, ba, Yn),
                eh = new ds(new Array(0), e0, 0, os, Q1)
        }
        function nh(e) {
            var n;
            for (n = 0; n < ii; n++)
                e.dyn_ltree[n * 2] = 0;
            for (n = 0; n < ba; n++)
                e.dyn_dtree[n * 2] = 0;
            for (n = 0; n < os; n++)
                e.bl_tree[n * 2] = 0;
            e.dyn_ltree[cs * 2] = 1,
                e.opt_len = e.static_len = 0,
                e.last_lit = e.matches = 0
        }
        function ah(e) {
            e.bi_valid > 8 ? ui(e, e.bi_buf) : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf),
                e.bi_buf = 0,
                e.bi_valid = 0
        }
        function a0(e, n, t, l) {
            ah(e),
                l && (ui(e, t),
                    ui(e, ~t)),
                G1.arraySet(e.pending_buf, e.window, n, t, e.pending),
                e.pending += t
        }
        function ih(e, n, t, l) {
            var a = n * 2
                , o = t * 2;
            return e[a] < e[o] || e[a] === e[o] && l[n] <= l[t]
        }
        function ms(e, n, t) {
            for (var l = e.heap[t], a = t << 1; a <= e.heap_len && (a < e.heap_len && ih(n, e.heap[a + 1], e.heap[a], e.depth) && a++,
                !ih(n, l, e.heap[a], e.depth));)
                e.heap[t] = e.heap[a],
                    t = a,
                    a <<= 1;
            e.heap[t] = l
        }
        function oh(e, n, t) {
            var l, a, o = 0, s, u;
            if (e.last_lit !== 0)
                do
                    l = e.pending_buf[e.d_buf + o * 2] << 8 | e.pending_buf[e.d_buf + o * 2 + 1],
                        a = e.pending_buf[e.l_buf + o],
                        o++,
                        l === 0 ? en(e, a, n) : (s = ci[a],
                            en(e, s + ai + 1, n),
                            u = us[s],
                            u !== 0 && (a -= hs[s],
                                Ql(e, a, u)),
                            l--,
                            s = th(l),
                            en(e, s, t),
                            u = Zi[s],
                            u !== 0 && (l -= Ji[s],
                                Ql(e, l, u)));
                while (o < e.last_lit);
            en(e, cs, n)
        }
        function ps(e, n) {
            var t = n.dyn_tree, l = n.stat_desc.static_tree, a = n.stat_desc.has_stree, o = n.stat_desc.elems, s, u, d = -1, f;
            for (e.heap_len = 0,
                e.heap_max = Wu,
                s = 0; s < o; s++)
                t[s * 2] !== 0 ? (e.heap[++e.heap_len] = d = s,
                    e.depth[s] = 0) : t[s * 2 + 1] = 0;
            for (; e.heap_len < 2;)
                f = e.heap[++e.heap_len] = d < 2 ? ++d : 0,
                    t[f * 2] = 1,
                    e.depth[f] = 0,
                    e.opt_len--,
                    a && (e.static_len -= l[f * 2 + 1]);
            for (n.max_code = d,
                s = e.heap_len >> 1; s >= 1; s--)
                ms(e, t, s);
            f = o;
            do
                s = e.heap[1],
                    e.heap[1] = e.heap[e.heap_len--],
                    ms(e, t, 1),
                    u = e.heap[1],
                    e.heap[--e.heap_max] = s,
                    e.heap[--e.heap_max] = u,
                    t[f * 2] = t[s * 2] + t[u * 2],
                    e.depth[f] = (e.depth[s] >= e.depth[u] ? e.depth[s] : e.depth[u]) + 1,
                    t[s * 2 + 1] = t[u * 2 + 1] = f,
                    e.heap[1] = f++,
                    ms(e, t, 1);
            while (e.heap_len >= 2);
            e.heap[--e.heap_max] = e.heap[1],
                r0(e, n),
                rh(t, d, e.bl_count)
        }
        function sh(e, n, t) {
            var l, a = -1, o, s = n[0 * 2 + 1], u = 0, d = 7, f = 4;
            for (s === 0 && (d = 138,
                f = 3),
                n[(t + 1) * 2 + 1] = 65535,
                l = 0; l <= t; l++)
                o = s,
                    s = n[(l + 1) * 2 + 1],
                    !(++u < d && o === s) && (u < f ? e.bl_tree[o * 2] += u : o !== 0 ? (o !== a && e.bl_tree[o * 2]++,
                        e.bl_tree[Yu * 2]++) : u <= 10 ? e.bl_tree[Xu * 2]++ : e.bl_tree[Ku * 2]++,
                        u = 0,
                        a = o,
                        s === 0 ? (d = 138,
                            f = 3) : o === s ? (d = 6,
                                f = 3) : (d = 7,
                                    f = 4))
        }
        function ch(e, n, t) {
            var l, a = -1, o, s = n[0 * 2 + 1], u = 0, d = 7, f = 4;
            for (s === 0 && (d = 138,
                f = 3),
                l = 0; l <= t; l++)
                if (o = s,
                    s = n[(l + 1) * 2 + 1],
                    !(++u < d && o === s)) {
                    if (u < f)
                        do
                            en(e, o, e.bl_tree);
                        while (--u != 0);
                    else
                        o !== 0 ? (o !== a && (en(e, o, e.bl_tree),
                            u--),
                            en(e, Yu, e.bl_tree),
                            Ql(e, u - 3, 2)) : u <= 10 ? (en(e, Xu, e.bl_tree),
                                Ql(e, u - 3, 3)) : (en(e, Ku, e.bl_tree),
                                    Ql(e, u - 11, 7));
                    u = 0,
                        a = o,
                        s === 0 ? (d = 138,
                            f = 3) : o === s ? (d = 6,
                                f = 3) : (d = 7,
                                    f = 4)
                }
        }
        function i0(e) {
            var n;
            for (sh(e, e.dyn_ltree, e.l_desc.max_code),
                sh(e, e.dyn_dtree, e.d_desc.max_code),
                ps(e, e.bl_desc),
                n = os - 1; n >= 3 && e.bl_tree[Zu[n] * 2 + 1] === 0; n--)
                ;
            return e.opt_len += 3 * (n + 1) + 5 + 5 + 4,
                n
        }
        function o0(e, n, t, l) {
            var a;
            for (Ql(e, n - 257, 5),
                Ql(e, t - 1, 5),
                Ql(e, l - 4, 4),
                a = 0; a < l; a++)
                Ql(e, e.bl_tree[Zu[a] * 2 + 1], 3);
            ch(e, e.dyn_ltree, n - 1),
                ch(e, e.dyn_dtree, t - 1)
        }
        function s0(e) {
            var n = 4093624447, t;
            for (t = 0; t <= 31; t++,
                n >>>= 1)
                if (n & 1 && e.dyn_ltree[t * 2] !== 0)
                    return ju;
            if (e.dyn_ltree[9 * 2] !== 0 || e.dyn_ltree[10 * 2] !== 0 || e.dyn_ltree[13 * 2] !== 0)
                return Uu;
            for (t = 32; t < ai; t++)
                if (e.dyn_ltree[t * 2] !== 0)
                    return Uu;
            return ju
        }
        var uh = !1;
        function c0(e) {
            uh || (n0(),
                uh = !0),
                e.l_desc = new fs(e.dyn_ltree, Ju),
                e.d_desc = new fs(e.dyn_dtree, Qu),
                e.bl_desc = new fs(e.bl_tree, eh),
                e.bi_buf = 0,
                e.bi_valid = 0,
                nh(e)
        }
        function hh(e, n, t, l) {
            Ql(e, (X1 << 1) + (l ? 1 : 0), 3),
                a0(e, n, t, !0)
        }
        function u0(e) {
            Ql(e, Gu << 1, 3),
                en(e, cs, dn),
                l0(e)
        }
        function h0(e, n, t, l) {
            var a, o, s = 0;
            e.level > 0 ? (e.strm.data_type === Y1 && (e.strm.data_type = s0(e)),
                ps(e, e.l_desc),
                ps(e, e.d_desc),
                s = i0(e),
                a = e.opt_len + 3 + 7 >>> 3,
                o = e.static_len + 3 + 7 >>> 3,
                o <= a && (a = o)) : a = o = t + 5,
                t + 4 <= a && n !== -1 ? hh(e, n, t, l) : e.strategy === W1 || o === a ? (Ql(e, (Gu << 1) + (l ? 1 : 0), 3),
                    oh(e, dn, oi)) : (Ql(e, (K1 << 1) + (l ? 1 : 0), 3),
                        o0(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, s + 1),
                        oh(e, e.dyn_ltree, e.dyn_dtree)),
                nh(e),
                l && ah(e)
        }
        function d0(e, n, t) {
            return e.pending_buf[e.d_buf + e.last_lit * 2] = n >>> 8 & 255,
                e.pending_buf[e.d_buf + e.last_lit * 2 + 1] = n & 255,
                e.pending_buf[e.l_buf + e.last_lit] = t & 255,
                e.last_lit++,
                n === 0 ? e.dyn_ltree[t * 2]++ : (e.matches++,
                    n--,
                    e.dyn_ltree[(ci[t] + ai + 1) * 2]++,
                    e.dyn_dtree[th(n) * 2]++),
                e.last_lit === e.lit_bufsize - 1
        }
        wa._tr_init = c0;
        wa._tr_stored_block = hh;
        wa._tr_flush_block = h0;
        wa._tr_tally = d0;
        wa._tr_align = u0
    }
    );
    var gs = lazyCommonJs((Bv, fh) => {
        "use strict";
        function f0(e, n, t, l) {
            for (var a = e & 65535 | 0, o = e >>> 16 & 65535 | 0, s = 0; t !== 0;) {
                s = t > 2e3 ? 2e3 : t,
                    t -= s;
                do
                    a = a + n[l++] | 0,
                        o = o + a | 0;
                while (--s);
                a %= 65521,
                    o %= 65521
            }
            return a | o << 16 | 0
        }
        fh.exports = f0
    }
    );

export { dh, gs, hn };
