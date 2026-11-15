import { lazyCommonJs } from "./000-runtime-header.js";
import { dh, gs, hn } from "./016-gs.vendor-pako-1.js";
import { ys } from "./017-ys.vendor-pako-2.js";
import { Qi } from "./018-Qi.vendor-pako-3.js";

    var Ch = lazyCommonJs(rn => {
        "use strict";
        var Wl = hn()
            , kr = dh()
            , gh = gs()
            , $n = ys()
            , y0 = Qi()
            , Xn = 0
            , v0 = 1
            , k0 = 3
            , In = 4
            , yh = 5
            , tn = 0
            , vh = 1
            , br = -2
            , b0 = -3
            , vs = -5
            , w0 = -1
            , x0 = 1
            , eo = 2
            , _0 = 3
            , C0 = 4
            , T0 = 0
            , S0 = 2
            , to = 8
            , $0 = 9
            , I0 = 15
            , R0 = 8
            , A0 = 29
            , D0 = 256
            , ks = D0 + 1 + A0
            , M0 = 30
            , F0 = 19
            , E0 = 2 * ks + 1
            , N0 = 15
            , Vt = 3
            , Rn = 258
            , Er = Rn + Vt + 1
            , P0 = 32
            , lo = 42
            , bs = 69
            , ro = 73
            , no = 91
            , ao = 103
            , Kn = 113
            , hi = 666
            , $l = 1
            , di = 2
            , Zn = 3
            , xa = 4
            , L0 = 3;
        function An(e, n) {
            return e.msg = y0[n],
                n
        }
        function kh(e) {
            return (e << 1) - (e > 4 ? 9 : 0)
        }
        function Dn(e) {
            for (var n = e.length; --n >= 0;)
                e[n] = 0
        }
        function Mn(e) {
            var n = e.state
                , t = n.pending;
            t > e.avail_out && (t = e.avail_out),
                t !== 0 && (Wl.arraySet(e.output, n.pending_buf, n.pending_out, t, e.next_out),
                    e.next_out += t,
                    n.pending_out += t,
                    e.total_out += t,
                    e.avail_out -= t,
                    n.pending -= t,
                    n.pending === 0 && (n.pending_out = 0))
        }
        function El(e, n) {
            kr._tr_flush_block(e, e.block_start >= 0 ? e.block_start : -1, e.strstart - e.block_start, n),
                e.block_start = e.strstart,
                Mn(e.strm)
        }
        function Ut(e, n) {
            e.pending_buf[e.pending++] = n
        }
        function fi(e, n) {
            e.pending_buf[e.pending++] = n >>> 8 & 255,
                e.pending_buf[e.pending++] = n & 255
        }
        function z0(e, n, t, l) {
            var a = e.avail_in;
            return a > l && (a = l),
                a === 0 ? 0 : (e.avail_in -= a,
                    Wl.arraySet(n, e.input, e.next_in, a, t),
                    e.state.wrap === 1 ? e.adler = gh(e.adler, n, a, t) : e.state.wrap === 2 && (e.adler = $n(e.adler, n, a, t)),
                    e.next_in += a,
                    e.total_in += a,
                    a)
        }
        function bh(e, n) {
            var t = e.max_chain_length, l = e.strstart, a, o, s = e.prev_length, u = e.nice_match, d = e.strstart > e.w_size - Er ? e.strstart - (e.w_size - Er) : 0, f = e.window, m = e.w_mask, g = e.prev, y = e.strstart + Rn, v = f[l + s - 1], k = f[l + s];
            e.prev_length >= e.good_match && (t >>= 2),
                u > e.lookahead && (u = e.lookahead);
            do
                if (a = n,
                    !(f[a + s] !== k || f[a + s - 1] !== v || f[a] !== f[l] || f[++a] !== f[l + 1])) {
                    l += 2,
                        a++;
                    do
                        ;
                    while (f[++l] === f[++a] && f[++l] === f[++a] && f[++l] === f[++a] && f[++l] === f[++a] && f[++l] === f[++a] && f[++l] === f[++a] && f[++l] === f[++a] && f[++l] === f[++a] && l < y);
                    if (o = Rn - (y - l),
                        l = y - Rn,
                        o > s) {
                        if (e.match_start = n,
                            s = o,
                            o >= u)
                            break;
                        v = f[l + s - 1],
                            k = f[l + s]
                    }
                }
            while ((n = g[n & m]) > d && --t != 0);
            return s <= e.lookahead ? s : e.lookahead
        }
        function Jn(e) {
            var n = e.w_size, t, l, a, o, s;
            do {
                if (o = e.window_size - e.lookahead - e.strstart,
                    e.strstart >= n + (n - Er)) {
                    Wl.arraySet(e.window, e.window, n, n, 0),
                        e.match_start -= n,
                        e.strstart -= n,
                        e.block_start -= n,
                        l = e.hash_size,
                        t = l;
                    do
                        a = e.head[--t],
                            e.head[t] = a >= n ? a - n : 0;
                    while (--l);
                    l = n,
                        t = l;
                    do
                        a = e.prev[--t],
                            e.prev[t] = a >= n ? a - n : 0;
                    while (--l);
                    o += n
                }
                if (e.strm.avail_in === 0)
                    break;
                if (l = z0(e.strm, e.window, e.strstart + e.lookahead, o),
                    e.lookahead += l,
                    e.lookahead + e.insert >= Vt)
                    for (s = e.strstart - e.insert,
                        e.ins_h = e.window[s],
                        e.ins_h = (e.ins_h << e.hash_shift ^ e.window[s + 1]) & e.hash_mask; e.insert && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[s + Vt - 1]) & e.hash_mask,
                            e.prev[s & e.w_mask] = e.head[e.ins_h],
                            e.head[e.ins_h] = s,
                            s++,
                            e.insert--,
                            !(e.lookahead + e.insert < Vt));)
                        ;
            } while (e.lookahead < Er && e.strm.avail_in !== 0)
        }
        function O0(e, n) {
            var t = 65535;
            for (t > e.pending_buf_size - 5 && (t = e.pending_buf_size - 5); ;) {
                if (e.lookahead <= 1) {
                    if (Jn(e),
                        e.lookahead === 0 && n === Xn)
                        return $l;
                    if (e.lookahead === 0)
                        break
                }
                e.strstart += e.lookahead,
                    e.lookahead = 0;
                var l = e.block_start + t;
                if ((e.strstart === 0 || e.strstart >= l) && (e.lookahead = e.strstart - l,
                    e.strstart = l,
                    El(e, !1),
                    e.strm.avail_out === 0) || e.strstart - e.block_start >= e.w_size - Er && (El(e, !1),
                        e.strm.avail_out === 0))
                    return $l
            }
            return e.insert = 0,
                n === In ? (El(e, !0),
                    e.strm.avail_out === 0 ? Zn : xa) : (e.strstart > e.block_start && (El(e, !1),
                        e.strm.avail_out === 0),
                        $l)
        }
        function ws(e, n) {
            for (var t, l; ;) {
                if (e.lookahead < Er) {
                    if (Jn(e),
                        e.lookahead < Er && n === Xn)
                        return $l;
                    if (e.lookahead === 0)
                        break
                }
                if (t = 0,
                    e.lookahead >= Vt && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + Vt - 1]) & e.hash_mask,
                        t = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h],
                        e.head[e.ins_h] = e.strstart),
                    t !== 0 && e.strstart - t <= e.w_size - Er && (e.match_length = bh(e, t)),
                    e.match_length >= Vt)
                    if (l = kr._tr_tally(e, e.strstart - e.match_start, e.match_length - Vt),
                        e.lookahead -= e.match_length,
                        e.match_length <= e.max_lazy_match && e.lookahead >= Vt) {
                        e.match_length--;
                        do
                            e.strstart++,
                                e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + Vt - 1]) & e.hash_mask,
                                t = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h],
                                e.head[e.ins_h] = e.strstart;
                        while (--e.match_length != 0);
                        e.strstart++
                    } else
                        e.strstart += e.match_length,
                            e.match_length = 0,
                            e.ins_h = e.window[e.strstart],
                            e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 1]) & e.hash_mask;
                else
                    l = kr._tr_tally(e, 0, e.window[e.strstart]),
                        e.lookahead--,
                        e.strstart++;
                if (l && (El(e, !1),
                    e.strm.avail_out === 0))
                    return $l
            }
            return e.insert = e.strstart < Vt - 1 ? e.strstart : Vt - 1,
                n === In ? (El(e, !0),
                    e.strm.avail_out === 0 ? Zn : xa) : e.last_lit && (El(e, !1),
                        e.strm.avail_out === 0) ? $l : di
        }
        function _a(e, n) {
            for (var t, l, a; ;) {
                if (e.lookahead < Er) {
                    if (Jn(e),
                        e.lookahead < Er && n === Xn)
                        return $l;
                    if (e.lookahead === 0)
                        break
                }
                if (t = 0,
                    e.lookahead >= Vt && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + Vt - 1]) & e.hash_mask,
                        t = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h],
                        e.head[e.ins_h] = e.strstart),
                    e.prev_length = e.match_length,
                    e.prev_match = e.match_start,
                    e.match_length = Vt - 1,
                    t !== 0 && e.prev_length < e.max_lazy_match && e.strstart - t <= e.w_size - Er && (e.match_length = bh(e, t),
                        e.match_length <= 5 && (e.strategy === x0 || e.match_length === Vt && e.strstart - e.match_start > 4096) && (e.match_length = Vt - 1)),
                    e.prev_length >= Vt && e.match_length <= e.prev_length) {
                    a = e.strstart + e.lookahead - Vt,
                        l = kr._tr_tally(e, e.strstart - 1 - e.prev_match, e.prev_length - Vt),
                        e.lookahead -= e.prev_length - 1,
                        e.prev_length -= 2;
                    do
                        ++e.strstart <= a && (e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + Vt - 1]) & e.hash_mask,
                            t = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h],
                            e.head[e.ins_h] = e.strstart);
                    while (--e.prev_length != 0);
                    if (e.match_available = 0,
                        e.match_length = Vt - 1,
                        e.strstart++,
                        l && (El(e, !1),
                            e.strm.avail_out === 0))
                        return $l
                } else if (e.match_available) {
                    if (l = kr._tr_tally(e, 0, e.window[e.strstart - 1]),
                        l && El(e, !1),
                        e.strstart++,
                        e.lookahead--,
                        e.strm.avail_out === 0)
                        return $l
                } else
                    e.match_available = 1,
                        e.strstart++,
                        e.lookahead--
            }
            return e.match_available && (l = kr._tr_tally(e, 0, e.window[e.strstart - 1]),
                e.match_available = 0),
                e.insert = e.strstart < Vt - 1 ? e.strstart : Vt - 1,
                n === In ? (El(e, !0),
                    e.strm.avail_out === 0 ? Zn : xa) : e.last_lit && (El(e, !1),
                        e.strm.avail_out === 0) ? $l : di
        }
        function B0(e, n) {
            for (var t, l, a, o, s = e.window; ;) {
                if (e.lookahead <= Rn) {
                    if (Jn(e),
                        e.lookahead <= Rn && n === Xn)
                        return $l;
                    if (e.lookahead === 0)
                        break
                }
                if (e.match_length = 0,
                    e.lookahead >= Vt && e.strstart > 0 && (a = e.strstart - 1,
                        l = s[a],
                        l === s[++a] && l === s[++a] && l === s[++a])) {
                    o = e.strstart + Rn;
                    do
                        ;
                    while (l === s[++a] && l === s[++a] && l === s[++a] && l === s[++a] && l === s[++a] && l === s[++a] && l === s[++a] && l === s[++a] && a < o);
                    e.match_length = Rn - (o - a),
                        e.match_length > e.lookahead && (e.match_length = e.lookahead)
                }
                if (e.match_length >= Vt ? (t = kr._tr_tally(e, 1, e.match_length - Vt),
                    e.lookahead -= e.match_length,
                    e.strstart += e.match_length,
                    e.match_length = 0) : (t = kr._tr_tally(e, 0, e.window[e.strstart]),
                        e.lookahead--,
                        e.strstart++),
                    t && (El(e, !1),
                        e.strm.avail_out === 0))
                    return $l
            }
            return e.insert = 0,
                n === In ? (El(e, !0),
                    e.strm.avail_out === 0 ? Zn : xa) : e.last_lit && (El(e, !1),
                        e.strm.avail_out === 0) ? $l : di
        }
        function H0(e, n) {
            for (var t; ;) {
                if (e.lookahead === 0 && (Jn(e),
                    e.lookahead === 0)) {
                    if (n === Xn)
                        return $l;
                    break
                }
                if (e.match_length = 0,
                    t = kr._tr_tally(e, 0, e.window[e.strstart]),
                    e.lookahead--,
                    e.strstart++,
                    t && (El(e, !1),
                        e.strm.avail_out === 0))
                    return $l
            }
            return e.insert = 0,
                n === In ? (El(e, !0),
                    e.strm.avail_out === 0 ? Zn : xa) : e.last_lit && (El(e, !1),
                        e.strm.avail_out === 0) ? $l : di
        }
        function ln(e, n, t, l, a) {
            this.good_length = e,
                this.max_lazy = n,
                this.nice_length = t,
                this.max_chain = l,
                this.func = a
        }
        var Ca;
        Ca = [new ln(0, 0, 0, 0, O0), new ln(4, 4, 8, 4, ws), new ln(4, 5, 16, 8, ws), new ln(4, 6, 32, 32, ws), new ln(4, 4, 16, 16, _a), new ln(8, 16, 32, 32, _a), new ln(8, 16, 128, 128, _a), new ln(8, 32, 128, 256, _a), new ln(32, 128, 258, 1024, _a), new ln(32, 258, 258, 4096, _a)];
        function V0(e) {
            e.window_size = 2 * e.w_size,
                Dn(e.head),
                e.max_lazy_match = Ca[e.level].max_lazy,
                e.good_match = Ca[e.level].good_length,
                e.nice_match = Ca[e.level].nice_length,
                e.max_chain_length = Ca[e.level].max_chain,
                e.strstart = 0,
                e.block_start = 0,
                e.lookahead = 0,
                e.insert = 0,
                e.match_length = e.prev_length = Vt - 1,
                e.match_available = 0,
                e.ins_h = 0
        }
        function q0() {
            this.strm = null,
                this.status = 0,
                this.pending_buf = null,
                this.pending_buf_size = 0,
                this.pending_out = 0,
                this.pending = 0,
                this.wrap = 0,
                this.gzhead = null,
                this.gzindex = 0,
                this.method = to,
                this.last_flush = -1,
                this.w_size = 0,
                this.w_bits = 0,
                this.w_mask = 0,
                this.window = null,
                this.window_size = 0,
                this.prev = null,
                this.head = null,
                this.ins_h = 0,
                this.hash_size = 0,
                this.hash_bits = 0,
                this.hash_mask = 0,
                this.hash_shift = 0,
                this.block_start = 0,
                this.match_length = 0,
                this.prev_match = 0,
                this.match_available = 0,
                this.strstart = 0,
                this.match_start = 0,
                this.lookahead = 0,
                this.prev_length = 0,
                this.max_chain_length = 0,
                this.max_lazy_match = 0,
                this.level = 0,
                this.strategy = 0,
                this.good_match = 0,
                this.nice_match = 0,
                this.dyn_ltree = new Wl.Buf16(E0 * 2),
                this.dyn_dtree = new Wl.Buf16((2 * M0 + 1) * 2),
                this.bl_tree = new Wl.Buf16((2 * F0 + 1) * 2),
                Dn(this.dyn_ltree),
                Dn(this.dyn_dtree),
                Dn(this.bl_tree),
                this.l_desc = null,
                this.d_desc = null,
                this.bl_desc = null,
                this.bl_count = new Wl.Buf16(N0 + 1),
                this.heap = new Wl.Buf16(2 * ks + 1),
                Dn(this.heap),
                this.heap_len = 0,
                this.heap_max = 0,
                this.depth = new Wl.Buf16(2 * ks + 1),
                Dn(this.depth),
                this.l_buf = 0,
                this.lit_bufsize = 0,
                this.last_lit = 0,
                this.d_buf = 0,
                this.opt_len = 0,
                this.static_len = 0,
                this.matches = 0,
                this.insert = 0,
                this.bi_buf = 0,
                this.bi_valid = 0
        }
        function wh(e) {
            var n;
            return !e || !e.state ? An(e, br) : (e.total_in = e.total_out = 0,
                e.data_type = S0,
                n = e.state,
                n.pending = 0,
                n.pending_out = 0,
                n.wrap < 0 && (n.wrap = -n.wrap),
                n.status = n.wrap ? lo : Kn,
                e.adler = n.wrap === 2 ? 0 : 1,
                n.last_flush = Xn,
                kr._tr_init(n),
                tn)
        }
        function xh(e) {
            var n = wh(e);
            return n === tn && V0(e.state),
                n
        }
        function j0(e, n) {
            return !e || !e.state || e.state.wrap !== 2 ? br : (e.state.gzhead = n,
                tn)
        }
        function _h(e, n, t, l, a, o) {
            if (!e)
                return br;
            var s = 1;
            if (n === w0 && (n = 6),
                l < 0 ? (s = 0,
                    l = -l) : l > 15 && (s = 2,
                        l -= 16),
                a < 1 || a > $0 || t !== to || l < 8 || l > 15 || n < 0 || n > 9 || o < 0 || o > C0)
                return An(e, br);
            l === 8 && (l = 9);
            var u = new q0;
            return e.state = u,
                u.strm = e,
                u.wrap = s,
                u.gzhead = null,
                u.w_bits = l,
                u.w_size = 1 << u.w_bits,
                u.w_mask = u.w_size - 1,
                u.hash_bits = a + 7,
                u.hash_size = 1 << u.hash_bits,
                u.hash_mask = u.hash_size - 1,
                u.hash_shift = ~~((u.hash_bits + Vt - 1) / Vt),
                u.window = new Wl.Buf8(u.w_size * 2),
                u.head = new Wl.Buf16(u.hash_size),
                u.prev = new Wl.Buf16(u.w_size),
                u.lit_bufsize = 1 << a + 6,
                u.pending_buf_size = u.lit_bufsize * 4,
                u.pending_buf = new Wl.Buf8(u.pending_buf_size),
                u.d_buf = 1 * u.lit_bufsize,
                u.l_buf = (1 + 2) * u.lit_bufsize,
                u.level = n,
                u.strategy = o,
                u.method = t,
                xh(e)
        }
        function U0(e, n) {
            return _h(e, n, to, I0, R0, T0)
        }
        function G0(e, n) {
            var t, l, a, o;
            if (!e || !e.state || n > yh || n < 0)
                return e ? An(e, br) : br;
            if (l = e.state,
                !e.output || !e.input && e.avail_in !== 0 || l.status === hi && n !== In)
                return An(e, e.avail_out === 0 ? vs : br);
            if (l.strm = e,
                t = l.last_flush,
                l.last_flush = n,
                l.status === lo)
                if (l.wrap === 2)
                    e.adler = 0,
                        Ut(l, 31),
                        Ut(l, 139),
                        Ut(l, 8),
                        l.gzhead ? (Ut(l, (l.gzhead.text ? 1 : 0) + (l.gzhead.hcrc ? 2 : 0) + (l.gzhead.extra ? 4 : 0) + (l.gzhead.name ? 8 : 0) + (l.gzhead.comment ? 16 : 0)),
                            Ut(l, l.gzhead.time & 255),
                            Ut(l, l.gzhead.time >> 8 & 255),
                            Ut(l, l.gzhead.time >> 16 & 255),
                            Ut(l, l.gzhead.time >> 24 & 255),
                            Ut(l, l.level === 9 ? 2 : l.strategy >= eo || l.level < 2 ? 4 : 0),
                            Ut(l, l.gzhead.os & 255),
                            l.gzhead.extra && l.gzhead.extra.length && (Ut(l, l.gzhead.extra.length & 255),
                                Ut(l, l.gzhead.extra.length >> 8 & 255)),
                            l.gzhead.hcrc && (e.adler = $n(e.adler, l.pending_buf, l.pending, 0)),
                            l.gzindex = 0,
                            l.status = bs) : (Ut(l, 0),
                                Ut(l, 0),
                                Ut(l, 0),
                                Ut(l, 0),
                                Ut(l, 0),
                                Ut(l, l.level === 9 ? 2 : l.strategy >= eo || l.level < 2 ? 4 : 0),
                                Ut(l, L0),
                                l.status = Kn);
                else {
                    var s = to + (l.w_bits - 8 << 4) << 8
                        , u = -1;
                    l.strategy >= eo || l.level < 2 ? u = 0 : l.level < 6 ? u = 1 : l.level === 6 ? u = 2 : u = 3,
                        s |= u << 6,
                        l.strstart !== 0 && (s |= P0),
                        s += 31 - s % 31,
                        l.status = Kn,
                        fi(l, s),
                        l.strstart !== 0 && (fi(l, e.adler >>> 16),
                            fi(l, e.adler & 65535)),
                        e.adler = 1
                }
            if (l.status === bs)
                if (l.gzhead.extra) {
                    for (a = l.pending; l.gzindex < (l.gzhead.extra.length & 65535) && !(l.pending === l.pending_buf_size && (l.gzhead.hcrc && l.pending > a && (e.adler = $n(e.adler, l.pending_buf, l.pending - a, a)),
                        Mn(e),
                        a = l.pending,
                        l.pending === l.pending_buf_size));)
                        Ut(l, l.gzhead.extra[l.gzindex] & 255),
                            l.gzindex++;
                    l.gzhead.hcrc && l.pending > a && (e.adler = $n(e.adler, l.pending_buf, l.pending - a, a)),
                        l.gzindex === l.gzhead.extra.length && (l.gzindex = 0,
                            l.status = ro)
                } else
                    l.status = ro;
            if (l.status === ro)
                if (l.gzhead.name) {
                    a = l.pending;
                    do {
                        if (l.pending === l.pending_buf_size && (l.gzhead.hcrc && l.pending > a && (e.adler = $n(e.adler, l.pending_buf, l.pending - a, a)),
                            Mn(e),
                            a = l.pending,
                            l.pending === l.pending_buf_size)) {
                            o = 1;
                            break
                        }
                        l.gzindex < l.gzhead.name.length ? o = l.gzhead.name.charCodeAt(l.gzindex++) & 255 : o = 0,
                            Ut(l, o)
                    } while (o !== 0);
                    l.gzhead.hcrc && l.pending > a && (e.adler = $n(e.adler, l.pending_buf, l.pending - a, a)),
                        o === 0 && (l.gzindex = 0,
                            l.status = no)
                } else
                    l.status = no;
            if (l.status === no)
                if (l.gzhead.comment) {
                    a = l.pending;
                    do {
                        if (l.pending === l.pending_buf_size && (l.gzhead.hcrc && l.pending > a && (e.adler = $n(e.adler, l.pending_buf, l.pending - a, a)),
                            Mn(e),
                            a = l.pending,
                            l.pending === l.pending_buf_size)) {
                            o = 1;
                            break
                        }
                        l.gzindex < l.gzhead.comment.length ? o = l.gzhead.comment.charCodeAt(l.gzindex++) & 255 : o = 0,
                            Ut(l, o)
                    } while (o !== 0);
                    l.gzhead.hcrc && l.pending > a && (e.adler = $n(e.adler, l.pending_buf, l.pending - a, a)),
                        o === 0 && (l.status = ao)
                } else
                    l.status = ao;
            if (l.status === ao && (l.gzhead.hcrc ? (l.pending + 2 > l.pending_buf_size && Mn(e),
                l.pending + 2 <= l.pending_buf_size && (Ut(l, e.adler & 255),
                    Ut(l, e.adler >> 8 & 255),
                    e.adler = 0,
                    l.status = Kn)) : l.status = Kn),
                l.pending !== 0) {
                if (Mn(e),
                    e.avail_out === 0)
                    return l.last_flush = -1,
                        tn
            } else if (e.avail_in === 0 && kh(n) <= kh(t) && n !== In)
                return An(e, vs);
            if (l.status === hi && e.avail_in !== 0)
                return An(e, vs);
            if (e.avail_in !== 0 || l.lookahead !== 0 || n !== Xn && l.status !== hi) {
                var d = l.strategy === eo ? H0(l, n) : l.strategy === _0 ? B0(l, n) : Ca[l.level].func(l, n);
                if ((d === Zn || d === xa) && (l.status = hi),
                    d === $l || d === Zn)
                    return e.avail_out === 0 && (l.last_flush = -1),
                        tn;
                if (d === di && (n === v0 ? kr._tr_align(l) : n !== yh && (kr._tr_stored_block(l, 0, 0, !1),
                    n === k0 && (Dn(l.head),
                        l.lookahead === 0 && (l.strstart = 0,
                            l.block_start = 0,
                            l.insert = 0))),
                    Mn(e),
                    e.avail_out === 0))
                    return l.last_flush = -1,
                        tn
            }
            return n !== In ? tn : l.wrap <= 0 ? vh : (l.wrap === 2 ? (Ut(l, e.adler & 255),
                Ut(l, e.adler >> 8 & 255),
                Ut(l, e.adler >> 16 & 255),
                Ut(l, e.adler >> 24 & 255),
                Ut(l, e.total_in & 255),
                Ut(l, e.total_in >> 8 & 255),
                Ut(l, e.total_in >> 16 & 255),
                Ut(l, e.total_in >> 24 & 255)) : (fi(l, e.adler >>> 16),
                    fi(l, e.adler & 65535)),
                Mn(e),
                l.wrap > 0 && (l.wrap = -l.wrap),
                l.pending !== 0 ? tn : vh)
        }
        function W0(e) {
            var n;
            return !e || !e.state ? br : (n = e.state.status,
                n !== lo && n !== bs && n !== ro && n !== no && n !== ao && n !== Kn && n !== hi ? An(e, br) : (e.state = null,
                    n === Kn ? An(e, b0) : tn))
        }
        function Y0(e, n) {
            var t = n.length, l, a, o, s, u, d, f, m;
            if (!e || !e.state || (l = e.state,
                s = l.wrap,
                s === 2 || s === 1 && l.status !== lo || l.lookahead))
                return br;
            for (s === 1 && (e.adler = gh(e.adler, n, t, 0)),
                l.wrap = 0,
                t >= l.w_size && (s === 0 && (Dn(l.head),
                    l.strstart = 0,
                    l.block_start = 0,
                    l.insert = 0),
                    m = new Wl.Buf8(l.w_size),
                    Wl.arraySet(m, n, t - l.w_size, l.w_size, 0),
                    n = m,
                    t = l.w_size),
                u = e.avail_in,
                d = e.next_in,
                f = e.input,
                e.avail_in = t,
                e.next_in = 0,
                e.input = n,
                Jn(l); l.lookahead >= Vt;) {
                a = l.strstart,
                    o = l.lookahead - (Vt - 1);
                do
                    l.ins_h = (l.ins_h << l.hash_shift ^ l.window[a + Vt - 1]) & l.hash_mask,
                        l.prev[a & l.w_mask] = l.head[l.ins_h],
                        l.head[l.ins_h] = a,
                        a++;
                while (--o);
                l.strstart = a,
                    l.lookahead = Vt - 1,
                    Jn(l)
            }
            return l.strstart += l.lookahead,
                l.block_start = l.strstart,
                l.insert = l.lookahead,
                l.lookahead = 0,
                l.match_length = l.prev_length = Vt - 1,
                l.match_available = 0,
                e.next_in = d,
                e.input = f,
                e.avail_in = u,
                l.wrap = s,
                tn
        }
        rn.deflateInit = U0;
        rn.deflateInit2 = _h;
        rn.deflateReset = xh;
        rn.deflateResetKeep = wh;
        rn.deflateSetHeader = j0;
        rn.deflate = G0;
        rn.deflateEnd = W0;
        rn.deflateSetDictionary = Y0;
        rn.deflateInfo = "pako deflate (from Nodeca project)"
    }
    );
    var xs = lazyCommonJs(Ta => {
        "use strict";
        var io = hn()
            , Th = !0
            , Sh = !0;
        try {
            String.fromCharCode.apply(null, [0])
        } catch (e) {
            Th = !1
        }
        try {
            String.fromCharCode.apply(null, new Uint8Array(1))
        } catch (e) {
            Sh = !1
        }
        var mi = new io.Buf8(256);
        for (var Fn = 0; Fn < 256; Fn++)
            mi[Fn] = Fn >= 252 ? 6 : Fn >= 248 ? 5 : Fn >= 240 ? 4 : Fn >= 224 ? 3 : Fn >= 192 ? 2 : 1;
        mi[254] = mi[254] = 1;
        Ta.string2buf = function (e) {
            var n, t, l, a, o, s = e.length, u = 0;
            for (a = 0; a < s; a++)
                t = e.charCodeAt(a),
                    (t & 64512) == 55296 && a + 1 < s && (l = e.charCodeAt(a + 1),
                        (l & 64512) == 56320 && (t = 65536 + (t - 55296 << 10) + (l - 56320),
                            a++)),
                    u += t < 128 ? 1 : t < 2048 ? 2 : t < 65536 ? 3 : 4;
            for (n = new io.Buf8(u),
                o = 0,
                a = 0; o < u; a++)
                t = e.charCodeAt(a),
                    (t & 64512) == 55296 && a + 1 < s && (l = e.charCodeAt(a + 1),
                        (l & 64512) == 56320 && (t = 65536 + (t - 55296 << 10) + (l - 56320),
                            a++)),
                    t < 128 ? n[o++] = t : t < 2048 ? (n[o++] = 192 | t >>> 6,
                        n[o++] = 128 | t & 63) : t < 65536 ? (n[o++] = 224 | t >>> 12,
                            n[o++] = 128 | t >>> 6 & 63,
                            n[o++] = 128 | t & 63) : (n[o++] = 240 | t >>> 18,
                                n[o++] = 128 | t >>> 12 & 63,
                                n[o++] = 128 | t >>> 6 & 63,
                                n[o++] = 128 | t & 63);
            return n
        }
            ;
        function $h(e, n) {
            if (n < 65534 && (e.subarray && Sh || !e.subarray && Th))
                return String.fromCharCode.apply(null, io.shrinkBuf(e, n));
            for (var t = "", l = 0; l < n; l++)
                t += String.fromCharCode(e[l]);
            return t
        }
        Ta.buf2binstring = function (e) {
            return $h(e, e.length)
        }
            ;
        Ta.binstring2buf = function (e) {
            for (var n = new io.Buf8(e.length), t = 0, l = n.length; t < l; t++)
                n[t] = e.charCodeAt(t);
            return n
        }
            ;
        Ta.buf2string = function (e, n) {
            var t, l, a, o, s = n || e.length, u = new Array(s * 2);
            for (l = 0,
                t = 0; t < s;) {
                if (a = e[t++],
                    a < 128) {
                    u[l++] = a;
                    continue
                }
                if (o = mi[a],
                    o > 4) {
                    u[l++] = 65533,
                        t += o - 1;
                    continue
                }
                for (a &= o === 2 ? 31 : o === 3 ? 15 : 7; o > 1 && t < s;)
                    a = a << 6 | e[t++] & 63,
                        o--;
                if (o > 1) {
                    u[l++] = 65533;
                    continue
                }
                a < 65536 ? u[l++] = a : (a -= 65536,
                    u[l++] = 55296 | a >> 10 & 1023,
                    u[l++] = 56320 | a & 1023)
            }
            return $h(u, l)
        }
            ;
        Ta.utf8border = function (e, n) {
            var t;
            for (n = n || e.length,
                n > e.length && (n = e.length),
                t = n - 1; t >= 0 && (e[t] & 192) == 128;)
                t--;
            return t < 0 || t === 0 ? n : t + mi[e[t]] > n ? t : n
        }
    }
    );
    var _s = lazyCommonJs((Uv, Ih) => {
        "use strict";
        function X0() {
            this.input = null,
                this.next_in = 0,
                this.avail_in = 0,
                this.total_in = 0,
                this.output = null,
                this.next_out = 0,
                this.avail_out = 0,
                this.total_out = 0,
                this.msg = "",
                this.state = null,
                this.data_type = 2,
                this.adler = 0
        }
        Ih.exports = X0
    }
    );

export { Ch, _s, xs };
