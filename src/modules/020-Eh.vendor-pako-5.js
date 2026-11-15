import { lazyCommonJs } from "./000-runtime-header.js";
import { hn } from "./016-gs.vendor-pako-1.js";
import { Qi } from "./018-Qi.vendor-pako-3.js";
import { Ch, _s, xs } from "./019-_s.vendor-pako-4.js";

    var Mh = lazyCommonJs(yi => {
        "use strict";
        var pi = Ch()
            , gi = hn()
            , Cs = xs()
            , Ts = Qi()
            , K0 = _s()
            , Rh = Object.prototype.toString
            , Z0 = 0
            , Ss = 4
            , Sa = 0
            , Ah = 1
            , Dh = 2
            , J0 = -1
            , Q0 = 0
            , e2 = 8;
        function Qn(e) {
            if (!(this instanceof Qn))
                return new Qn(e);
            this.options = gi.assign({
                level: J0,
                method: e2,
                chunkSize: 16384,
                windowBits: 15,
                memLevel: 8,
                strategy: Q0,
                to: ""
            }, e || {});
            var n = this.options;
            n.raw && n.windowBits > 0 ? n.windowBits = -n.windowBits : n.gzip && n.windowBits > 0 && n.windowBits < 16 && (n.windowBits += 16),
                this.err = 0,
                this.msg = "",
                this.ended = !1,
                this.chunks = [],
                this.strm = new K0,
                this.strm.avail_out = 0;
            var t = pi.deflateInit2(this.strm, n.level, n.method, n.windowBits, n.memLevel, n.strategy);
            if (t !== Sa)
                throw new Error(Ts[t]);
            if (n.header && pi.deflateSetHeader(this.strm, n.header),
                n.dictionary) {
                var l;
                if (typeof n.dictionary == "string" ? l = Cs.string2buf(n.dictionary) : Rh.call(n.dictionary) === "[object ArrayBuffer]" ? l = new Uint8Array(n.dictionary) : l = n.dictionary,
                    t = pi.deflateSetDictionary(this.strm, l),
                    t !== Sa)
                    throw new Error(Ts[t]);
                this._dict_set = !0
            }
        }
        Qn.prototype.push = function (e, n) {
            var t = this.strm, l = this.options.chunkSize, a, o;
            if (this.ended)
                return !1;
            o = n === ~~n ? n : n === !0 ? Ss : Z0,
                typeof e == "string" ? t.input = Cs.string2buf(e) : Rh.call(e) === "[object ArrayBuffer]" ? t.input = new Uint8Array(e) : t.input = e,
                t.next_in = 0,
                t.avail_in = t.input.length;
            do {
                if (t.avail_out === 0 && (t.output = new gi.Buf8(l),
                    t.next_out = 0,
                    t.avail_out = l),
                    a = pi.deflate(t, o),
                    a !== Ah && a !== Sa)
                    return this.onEnd(a),
                        this.ended = !0,
                        !1;
                (t.avail_out === 0 || t.avail_in === 0 && (o === Ss || o === Dh)) && (this.options.to === "string" ? this.onData(Cs.buf2binstring(gi.shrinkBuf(t.output, t.next_out))) : this.onData(gi.shrinkBuf(t.output, t.next_out)))
            } while ((t.avail_in > 0 || t.avail_out === 0) && a !== Ah);
            return o === Ss ? (a = pi.deflateEnd(this.strm),
                this.onEnd(a),
                this.ended = !0,
                a === Sa) : (o === Dh && (this.onEnd(Sa),
                    t.avail_out = 0),
                    !0)
        }
            ;
        Qn.prototype.onData = function (e) {
            this.chunks.push(e)
        }
            ;
        Qn.prototype.onEnd = function (e) {
            e === Sa && (this.options.to === "string" ? this.result = this.chunks.join("") : this.result = gi.flattenChunks(this.chunks)),
                this.chunks = [],
                this.err = e,
                this.msg = this.strm.msg
        }
            ;
        function $s(e, n) {
            var t = new Qn(n);
            if (t.push(e, !0),
                t.err)
                throw t.msg || Ts[t.err];
            return t.result
        }
        function t2(e, n) {
            return n = n || {},
                n.raw = !0,
                $s(e, n)
        }
        function l2(e, n) {
            return n = n || {},
                n.gzip = !0,
                $s(e, n)
        }
        yi.Deflate = Qn;
        yi.deflate = $s;
        yi.deflateRaw = t2;
        yi.gzip = l2
    }
    );
    var Eh = lazyCommonJs((Wv, Fh) => {
        "use strict";
        var oo = 30
            , r2 = 12;
        Fh.exports = function (n, t) {
            var l, a, o, s, u, d, f, m, g, y, v, k, b, w, x, C, S, _, T, A, R, I, F, N, D;
            l = n.state,
                a = n.next_in,
                N = n.input,
                o = a + (n.avail_in - 5),
                s = n.next_out,
                D = n.output,
                u = s - (t - n.avail_out),
                d = s + (n.avail_out - 257),
                f = l.dmax,
                m = l.wsize,
                g = l.whave,
                y = l.wnext,
                v = l.window,
                k = l.hold,
                b = l.bits,
                w = l.lencode,
                x = l.distcode,
                C = (1 << l.lenbits) - 1,
                S = (1 << l.distbits) - 1;
            e: do {
                b < 15 && (k += N[a++] << b,
                    b += 8,
                    k += N[a++] << b,
                    b += 8),
                    _ = w[k & C];
                t: for (; ;) {
                    if (T = _ >>> 24,
                        k >>>= T,
                        b -= T,
                        T = _ >>> 16 & 255,
                        T === 0)
                        D[s++] = _ & 65535;
                    else if (T & 16) {
                        A = _ & 65535,
                            T &= 15,
                            T && (b < T && (k += N[a++] << b,
                                b += 8),
                                A += k & (1 << T) - 1,
                                k >>>= T,
                                b -= T),
                            b < 15 && (k += N[a++] << b,
                                b += 8,
                                k += N[a++] << b,
                                b += 8),
                            _ = x[k & S];
                        l: for (; ;) {
                            if (T = _ >>> 24,
                                k >>>= T,
                                b -= T,
                                T = _ >>> 16 & 255,
                                T & 16) {
                                if (R = _ & 65535,
                                    T &= 15,
                                    b < T && (k += N[a++] << b,
                                        b += 8,
                                        b < T && (k += N[a++] << b,
                                            b += 8)),
                                    R += k & (1 << T) - 1,
                                    R > f) {
                                    n.msg = "invalid distance too far back",
                                        l.mode = oo;
                                    break e
                                }
                                if (k >>>= T,
                                    b -= T,
                                    T = s - u,
                                    R > T) {
                                    if (T = R - T,
                                        T > g && l.sane) {
                                        n.msg = "invalid distance too far back",
                                            l.mode = oo;
                                        break e
                                    }
                                    if (I = 0,
                                        F = v,
                                        y === 0) {
                                        if (I += m - T,
                                            T < A) {
                                            A -= T;
                                            do
                                                D[s++] = v[I++];
                                            while (--T);
                                            I = s - R,
                                                F = D
                                        }
                                    } else if (y < T) {
                                        if (I += m + y - T,
                                            T -= y,
                                            T < A) {
                                            A -= T;
                                            do
                                                D[s++] = v[I++];
                                            while (--T);
                                            if (I = 0,
                                                y < A) {
                                                T = y,
                                                    A -= T;
                                                do
                                                    D[s++] = v[I++];
                                                while (--T);
                                                I = s - R,
                                                    F = D
                                            }
                                        }
                                    } else if (I += y - T,
                                        T < A) {
                                        A -= T;
                                        do
                                            D[s++] = v[I++];
                                        while (--T);
                                        I = s - R,
                                            F = D
                                    }
                                    for (; A > 2;)
                                        D[s++] = F[I++],
                                            D[s++] = F[I++],
                                            D[s++] = F[I++],
                                            A -= 3;
                                    A && (D[s++] = F[I++],
                                        A > 1 && (D[s++] = F[I++]))
                                } else {
                                    I = s - R;
                                    do
                                        D[s++] = D[I++],
                                            D[s++] = D[I++],
                                            D[s++] = D[I++],
                                            A -= 3;
                                    while (A > 2);
                                    A && (D[s++] = D[I++],
                                        A > 1 && (D[s++] = D[I++]))
                                }
                            } else if ((T & 64) == 0) {
                                _ = x[(_ & 65535) + (k & (1 << T) - 1)];
                                continue l
                            } else {
                                n.msg = "invalid distance code",
                                    l.mode = oo;
                                break e
                            }
                            break
                        }
                    } else if ((T & 64) == 0) {
                        _ = w[(_ & 65535) + (k & (1 << T) - 1)];
                        continue t
                    } else if (T & 32) {
                        l.mode = r2;
                        break e
                    } else {
                        n.msg = "invalid literal/length code",
                            l.mode = oo;
                        break e
                    }
                    break
                }
            } while (a < o && s < d);
            A = b >> 3,
                a -= A,
                b -= A << 3,
                k &= (1 << b) - 1,
                n.next_in = a,
                n.next_out = s,
                n.avail_in = a < o ? 5 + (o - a) : 5 - (a - o),
                n.avail_out = s < d ? 257 + (d - s) : 257 - (s - d),
                l.hold = k,
                l.bits = b
        }
    }
    );

export { Eh, Mh };
