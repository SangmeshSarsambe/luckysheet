import { lazyCommonJs } from "./000-runtime-header.js";
import { gs, hn } from "./016-gs.vendor-pako-1.js";
import { ys } from "./017-ys.vendor-pako-2.js";
import { Eh } from "./020-Eh.vendor-pako-5.js";
import { Hh } from "./021-Hh.vendor-pako-6.js";

    var xd = lazyCommonJs(Nr => {
        "use strict";
        var hr = hn()
            , Rs = gs()
            , nn = ys()
            , s2 = Eh()
            , vi = Hh()
            , c2 = 0
            , Vh = 1
            , qh = 2
            , jh = 4
            , u2 = 5
            , so = 6
            , ea = 0
            , h2 = 1
            , d2 = 2
            , wr = -2
            , Uh = -3
            , As = -4
            , f2 = -5
            , Gh = 8
            , Wh = 1
            , Yh = 2
            , Xh = 3
            , Kh = 4
            , Zh = 5
            , Jh = 6
            , Qh = 7
            , ed = 8
            , td = 9
            , ld = 10
            , co = 11
            , fn = 12
            , Ds = 13
            , rd = 14
            , Ms = 15
            , nd = 16
            , ad = 17
            , id = 18
            , od = 19
            , uo = 20
            , ho = 21
            , sd = 22
            , cd = 23
            , ud = 24
            , hd = 25
            , dd = 26
            , Fs = 27
            , fd = 28
            , md = 29
            , hl = 30
            , Es = 31
            , m2 = 32
            , p2 = 852
            , g2 = 592
            , y2 = 15
            , v2 = y2;
        function pd(e) {
            return (e >>> 24 & 255) + (e >>> 8 & 65280) + ((e & 65280) << 8) + ((e & 255) << 24)
        }
        function k2() {
            this.mode = 0,
                this.last = !1,
                this.wrap = 0,
                this.havedict = !1,
                this.flags = 0,
                this.dmax = 0,
                this.check = 0,
                this.total = 0,
                this.head = null,
                this.wbits = 0,
                this.wsize = 0,
                this.whave = 0,
                this.wnext = 0,
                this.window = null,
                this.hold = 0,
                this.bits = 0,
                this.length = 0,
                this.offset = 0,
                this.extra = 0,
                this.lencode = null,
                this.distcode = null,
                this.lenbits = 0,
                this.distbits = 0,
                this.ncode = 0,
                this.nlen = 0,
                this.ndist = 0,
                this.have = 0,
                this.next = null,
                this.lens = new hr.Buf16(320),
                this.work = new hr.Buf16(288),
                this.lendyn = null,
                this.distdyn = null,
                this.sane = 0,
                this.back = 0,
                this.was = 0
        }
        function gd(e) {
            var n;
            return !e || !e.state ? wr : (n = e.state,
                e.total_in = e.total_out = n.total = 0,
                e.msg = "",
                n.wrap && (e.adler = n.wrap & 1),
                n.mode = Wh,
                n.last = 0,
                n.havedict = 0,
                n.dmax = 32768,
                n.head = null,
                n.hold = 0,
                n.bits = 0,
                n.lencode = n.lendyn = new hr.Buf32(p2),
                n.distcode = n.distdyn = new hr.Buf32(g2),
                n.sane = 1,
                n.back = -1,
                ea)
        }
        function yd(e) {
            var n;
            return !e || !e.state ? wr : (n = e.state,
                n.wsize = 0,
                n.whave = 0,
                n.wnext = 0,
                gd(e))
        }
        function vd(e, n) {
            var t, l;
            return !e || !e.state || (l = e.state,
                n < 0 ? (t = 0,
                    n = -n) : (t = (n >> 4) + 1,
                        n < 48 && (n &= 15)),
                n && (n < 8 || n > 15)) ? wr : (l.window !== null && l.wbits !== n && (l.window = null),
                    l.wrap = t,
                    l.wbits = n,
                    yd(e))
        }
        function kd(e, n) {
            var t, l;
            return e ? (l = new k2,
                e.state = l,
                l.window = null,
                t = vd(e, n),
                t !== ea && (e.state = null),
                t) : wr
        }
        function b2(e) {
            return kd(e, v2)
        }
        var bd = !0, Ns, Ps;
        function w2(e) {
            if (bd) {
                var n;
                for (Ns = new hr.Buf32(512),
                    Ps = new hr.Buf32(32),
                    n = 0; n < 144;)
                    e.lens[n++] = 8;
                for (; n < 256;)
                    e.lens[n++] = 9;
                for (; n < 280;)
                    e.lens[n++] = 7;
                for (; n < 288;)
                    e.lens[n++] = 8;
                for (vi(Vh, e.lens, 0, 288, Ns, 0, e.work, {
                    bits: 9
                }),
                    n = 0; n < 32;)
                    e.lens[n++] = 5;
                vi(qh, e.lens, 0, 32, Ps, 0, e.work, {
                    bits: 5
                }),
                    bd = !1
            }
            e.lencode = Ns,
                e.lenbits = 9,
                e.distcode = Ps,
                e.distbits = 5
        }
        function wd(e, n, t, l) {
            var a, o = e.state;
            return o.window === null && (o.wsize = 1 << o.wbits,
                o.wnext = 0,
                o.whave = 0,
                o.window = new hr.Buf8(o.wsize)),
                l >= o.wsize ? (hr.arraySet(o.window, n, t - o.wsize, o.wsize, 0),
                    o.wnext = 0,
                    o.whave = o.wsize) : (a = o.wsize - o.wnext,
                        a > l && (a = l),
                        hr.arraySet(o.window, n, t - l, a, o.wnext),
                        l -= a,
                        l ? (hr.arraySet(o.window, n, t - l, l, 0),
                            o.wnext = l,
                            o.whave = o.wsize) : (o.wnext += a,
                                o.wnext === o.wsize && (o.wnext = 0),
                                o.whave < o.wsize && (o.whave += a))),
                0
        }
        function x2(e, n) {
            var t, l, a, o, s, u, d, f, m, g, y, v, k, b, w = 0, x, C, S, _, T, A, R, I, F = new hr.Buf8(4), N, D, E = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
            if (!e || !e.state || !e.output || !e.input && e.avail_in !== 0)
                return wr;
            t = e.state,
                t.mode === fn && (t.mode = Ds),
                s = e.next_out,
                a = e.output,
                d = e.avail_out,
                o = e.next_in,
                l = e.input,
                u = e.avail_in,
                f = t.hold,
                m = t.bits,
                g = u,
                y = d,
                I = ea;
            e: for (; ;)
                switch (t.mode) {
                    case Wh:
                        if (t.wrap === 0) {
                            t.mode = Ds;
                            break
                        }
                        for (; m < 16;) {
                            if (u === 0)
                                break e;
                            u--,
                                f += l[o++] << m,
                                m += 8
                        }
                        if (t.wrap & 2 && f === 35615) {
                            t.check = 0,
                                F[0] = f & 255,
                                F[1] = f >>> 8 & 255,
                                t.check = nn(t.check, F, 2, 0),
                                f = 0,
                                m = 0,
                                t.mode = Yh;
                            break
                        }
                        if (t.flags = 0,
                            t.head && (t.head.done = !1),
                            !(t.wrap & 1) || (((f & 255) << 8) + (f >> 8)) % 31) {
                            e.msg = "incorrect header check",
                                t.mode = hl;
                            break
                        }
                        if ((f & 15) !== Gh) {
                            e.msg = "unknown compression method",
                                t.mode = hl;
                            break
                        }
                        if (f >>>= 4,
                            m -= 4,
                            R = (f & 15) + 8,
                            t.wbits === 0)
                            t.wbits = R;
                        else if (R > t.wbits) {
                            e.msg = "invalid window size",
                                t.mode = hl;
                            break
                        }
                        t.dmax = 1 << R,
                            e.adler = t.check = 1,
                            t.mode = f & 512 ? ld : fn,
                            f = 0,
                            m = 0;
                        break;
                    case Yh:
                        for (; m < 16;) {
                            if (u === 0)
                                break e;
                            u--,
                                f += l[o++] << m,
                                m += 8
                        }
                        if (t.flags = f,
                            (t.flags & 255) !== Gh) {
                            e.msg = "unknown compression method",
                                t.mode = hl;
                            break
                        }
                        if (t.flags & 57344) {
                            e.msg = "unknown header flags set",
                                t.mode = hl;
                            break
                        }
                        t.head && (t.head.text = f >> 8 & 1),
                            t.flags & 512 && (F[0] = f & 255,
                                F[1] = f >>> 8 & 255,
                                t.check = nn(t.check, F, 2, 0)),
                            f = 0,
                            m = 0,
                            t.mode = Xh;
                    case Xh:
                        for (; m < 32;) {
                            if (u === 0)
                                break e;
                            u--,
                                f += l[o++] << m,
                                m += 8
                        }
                        t.head && (t.head.time = f),
                            t.flags & 512 && (F[0] = f & 255,
                                F[1] = f >>> 8 & 255,
                                F[2] = f >>> 16 & 255,
                                F[3] = f >>> 24 & 255,
                                t.check = nn(t.check, F, 4, 0)),
                            f = 0,
                            m = 0,
                            t.mode = Kh;
                    case Kh:
                        for (; m < 16;) {
                            if (u === 0)
                                break e;
                            u--,
                                f += l[o++] << m,
                                m += 8
                        }
                        t.head && (t.head.xflags = f & 255,
                            t.head.os = f >> 8),
                            t.flags & 512 && (F[0] = f & 255,
                                F[1] = f >>> 8 & 255,
                                t.check = nn(t.check, F, 2, 0)),
                            f = 0,
                            m = 0,
                            t.mode = Zh;
                    case Zh:
                        if (t.flags & 1024) {
                            for (; m < 16;) {
                                if (u === 0)
                                    break e;
                                u--,
                                    f += l[o++] << m,
                                    m += 8
                            }
                            t.length = f,
                                t.head && (t.head.extra_len = f),
                                t.flags & 512 && (F[0] = f & 255,
                                    F[1] = f >>> 8 & 255,
                                    t.check = nn(t.check, F, 2, 0)),
                                f = 0,
                                m = 0
                        } else
                            t.head && (t.head.extra = null);
                        t.mode = Jh;
                    case Jh:
                        if (t.flags & 1024 && (v = t.length,
                            v > u && (v = u),
                            v && (t.head && (R = t.head.extra_len - t.length,
                                t.head.extra || (t.head.extra = new Array(t.head.extra_len)),
                                hr.arraySet(t.head.extra, l, o, v, R)),
                                t.flags & 512 && (t.check = nn(t.check, l, v, o)),
                                u -= v,
                                o += v,
                                t.length -= v),
                            t.length))
                            break e;
                        t.length = 0,
                            t.mode = Qh;
                    case Qh:
                        if (t.flags & 2048) {
                            if (u === 0)
                                break e;
                            v = 0;
                            do
                                R = l[o + v++],
                                    t.head && R && t.length < 65536 && (t.head.name += String.fromCharCode(R));
                            while (R && v < u);
                            if (t.flags & 512 && (t.check = nn(t.check, l, v, o)),
                                u -= v,
                                o += v,
                                R)
                                break e
                        } else
                            t.head && (t.head.name = null);
                        t.length = 0,
                            t.mode = ed;
                    case ed:
                        if (t.flags & 4096) {
                            if (u === 0)
                                break e;
                            v = 0;
                            do
                                R = l[o + v++],
                                    t.head && R && t.length < 65536 && (t.head.comment += String.fromCharCode(R));
                            while (R && v < u);
                            if (t.flags & 512 && (t.check = nn(t.check, l, v, o)),
                                u -= v,
                                o += v,
                                R)
                                break e
                        } else
                            t.head && (t.head.comment = null);
                        t.mode = td;
                    case td:
                        if (t.flags & 512) {
                            for (; m < 16;) {
                                if (u === 0)
                                    break e;
                                u--,
                                    f += l[o++] << m,
                                    m += 8
                            }
                            if (f !== (t.check & 65535)) {
                                e.msg = "header crc mismatch",
                                    t.mode = hl;
                                break
                            }
                            f = 0,
                                m = 0
                        }
                        t.head && (t.head.hcrc = t.flags >> 9 & 1,
                            t.head.done = !0),
                            e.adler = t.check = 0,
                            t.mode = fn;
                        break;
                    case ld:
                        for (; m < 32;) {
                            if (u === 0)
                                break e;
                            u--,
                                f += l[o++] << m,
                                m += 8
                        }
                        e.adler = t.check = pd(f),
                            f = 0,
                            m = 0,
                            t.mode = co;
                    case co:
                        if (t.havedict === 0)
                            return e.next_out = s,
                                e.avail_out = d,
                                e.next_in = o,
                                e.avail_in = u,
                                t.hold = f,
                                t.bits = m,
                                d2;
                        e.adler = t.check = 1,
                            t.mode = fn;
                    case fn:
                        if (n === u2 || n === so)
                            break e;
                    case Ds:
                        if (t.last) {
                            f >>>= m & 7,
                                m -= m & 7,
                                t.mode = Fs;
                            break
                        }
                        for (; m < 3;) {
                            if (u === 0)
                                break e;
                            u--,
                                f += l[o++] << m,
                                m += 8
                        }
                        switch (t.last = f & 1,
                        f >>>= 1,
                        m -= 1,
                        f & 3) {
                            case 0:
                                t.mode = rd;
                                break;
                            case 1:
                                if (w2(t),
                                    t.mode = uo,
                                    n === so) {
                                    f >>>= 2,
                                        m -= 2;
                                    break e
                                }
                                break;
                            case 2:
                                t.mode = ad;
                                break;
                            case 3:
                                e.msg = "invalid block type",
                                    t.mode = hl
                        }
                        f >>>= 2,
                            m -= 2;
                        break;
                    case rd:
                        for (f >>>= m & 7,
                            m -= m & 7; m < 32;) {
                            if (u === 0)
                                break e;
                            u--,
                                f += l[o++] << m,
                                m += 8
                        }
                        if ((f & 65535) != (f >>> 16 ^ 65535)) {
                            e.msg = "invalid stored block lengths",
                                t.mode = hl;
                            break
                        }
                        if (t.length = f & 65535,
                            f = 0,
                            m = 0,
                            t.mode = Ms,
                            n === so)
                            break e;
                    case Ms:
                        t.mode = nd;
                    case nd:
                        if (v = t.length,
                            v) {
                            if (v > u && (v = u),
                                v > d && (v = d),
                                v === 0)
                                break e;
                            hr.arraySet(a, l, o, v, s),
                                u -= v,
                                o += v,
                                d -= v,
                                s += v,
                                t.length -= v;
                            break
                        }
                        t.mode = fn;
                        break;
                    case ad:
                        for (; m < 14;) {
                            if (u === 0)
                                break e;
                            u--,
                                f += l[o++] << m,
                                m += 8
                        }
                        if (t.nlen = (f & 31) + 257,
                            f >>>= 5,
                            m -= 5,
                            t.ndist = (f & 31) + 1,
                            f >>>= 5,
                            m -= 5,
                            t.ncode = (f & 15) + 4,
                            f >>>= 4,
                            m -= 4,
                            t.nlen > 286 || t.ndist > 30) {
                            e.msg = "too many length or distance symbols",
                                t.mode = hl;
                            break
                        }
                        t.have = 0,
                            t.mode = id;
                    case id:
                        for (; t.have < t.ncode;) {
                            for (; m < 3;) {
                                if (u === 0)
                                    break e;
                                u--,
                                    f += l[o++] << m,
                                    m += 8
                            }
                            t.lens[E[t.have++]] = f & 7,
                                f >>>= 3,
                                m -= 3
                        }
                        for (; t.have < 19;)
                            t.lens[E[t.have++]] = 0;
                        if (t.lencode = t.lendyn,
                            t.lenbits = 7,
                            N = {
                                bits: t.lenbits
                            },
                            I = vi(c2, t.lens, 0, 19, t.lencode, 0, t.work, N),
                            t.lenbits = N.bits,
                            I) {
                            e.msg = "invalid code lengths set",
                                t.mode = hl;
                            break
                        }
                        t.have = 0,
                            t.mode = od;
                    case od:
                        for (; t.have < t.nlen + t.ndist;) {
                            for (; w = t.lencode[f & (1 << t.lenbits) - 1],
                                x = w >>> 24,
                                C = w >>> 16 & 255,
                                S = w & 65535,
                                !(x <= m);) {
                                if (u === 0)
                                    break e;
                                u--,
                                    f += l[o++] << m,
                                    m += 8
                            }
                            if (S < 16)
                                f >>>= x,
                                    m -= x,
                                    t.lens[t.have++] = S;
                            else {
                                if (S === 16) {
                                    for (D = x + 2; m < D;) {
                                        if (u === 0)
                                            break e;
                                        u--,
                                            f += l[o++] << m,
                                            m += 8
                                    }
                                    if (f >>>= x,
                                        m -= x,
                                        t.have === 0) {
                                        e.msg = "invalid bit length repeat",
                                            t.mode = hl;
                                        break
                                    }
                                    R = t.lens[t.have - 1],
                                        v = 3 + (f & 3),
                                        f >>>= 2,
                                        m -= 2
                                } else if (S === 17) {
                                    for (D = x + 3; m < D;) {
                                        if (u === 0)
                                            break e;
                                        u--,
                                            f += l[o++] << m,
                                            m += 8
                                    }
                                    f >>>= x,
                                        m -= x,
                                        R = 0,
                                        v = 3 + (f & 7),
                                        f >>>= 3,
                                        m -= 3
                                } else {
                                    for (D = x + 7; m < D;) {
                                        if (u === 0)
                                            break e;
                                        u--,
                                            f += l[o++] << m,
                                            m += 8
                                    }
                                    f >>>= x,
                                        m -= x,
                                        R = 0,
                                        v = 11 + (f & 127),
                                        f >>>= 7,
                                        m -= 7
                                }
                                if (t.have + v > t.nlen + t.ndist) {
                                    e.msg = "invalid bit length repeat",
                                        t.mode = hl;
                                    break
                                }
                                for (; v--;)
                                    t.lens[t.have++] = R
                            }
                        }
                        if (t.mode === hl)
                            break;
                        if (t.lens[256] === 0) {
                            e.msg = "invalid code -- missing end-of-block",
                                t.mode = hl;
                            break
                        }
                        if (t.lenbits = 9,
                            N = {
                                bits: t.lenbits
                            },
                            I = vi(Vh, t.lens, 0, t.nlen, t.lencode, 0, t.work, N),
                            t.lenbits = N.bits,
                            I) {
                            e.msg = "invalid literal/lengths set",
                                t.mode = hl;
                            break
                        }
                        if (t.distbits = 6,
                            t.distcode = t.distdyn,
                            N = {
                                bits: t.distbits
                            },
                            I = vi(qh, t.lens, t.nlen, t.ndist, t.distcode, 0, t.work, N),
                            t.distbits = N.bits,
                            I) {
                            e.msg = "invalid distances set",
                                t.mode = hl;
                            break
                        }
                        if (t.mode = uo,
                            n === so)
                            break e;
                    case uo:
                        t.mode = ho;
                    case ho:
                        if (u >= 6 && d >= 258) {
                            e.next_out = s,
                                e.avail_out = d,
                                e.next_in = o,
                                e.avail_in = u,
                                t.hold = f,
                                t.bits = m,
                                s2(e, y),
                                s = e.next_out,
                                a = e.output,
                                d = e.avail_out,
                                o = e.next_in,
                                l = e.input,
                                u = e.avail_in,
                                f = t.hold,
                                m = t.bits,
                                t.mode === fn && (t.back = -1);
                            break
                        }
                        for (t.back = 0; w = t.lencode[f & (1 << t.lenbits) - 1],
                            x = w >>> 24,
                            C = w >>> 16 & 255,
                            S = w & 65535,
                            !(x <= m);) {
                            if (u === 0)
                                break e;
                            u--,
                                f += l[o++] << m,
                                m += 8
                        }
                        if (C && (C & 240) == 0) {
                            for (_ = x,
                                T = C,
                                A = S; w = t.lencode[A + ((f & (1 << _ + T) - 1) >> _)],
                                x = w >>> 24,
                                C = w >>> 16 & 255,
                                S = w & 65535,
                                !(_ + x <= m);) {
                                if (u === 0)
                                    break e;
                                u--,
                                    f += l[o++] << m,
                                    m += 8
                            }
                            f >>>= _,
                                m -= _,
                                t.back += _
                        }
                        if (f >>>= x,
                            m -= x,
                            t.back += x,
                            t.length = S,
                            C === 0) {
                            t.mode = dd;
                            break
                        }
                        if (C & 32) {
                            t.back = -1,
                                t.mode = fn;
                            break
                        }
                        if (C & 64) {
                            e.msg = "invalid literal/length code",
                                t.mode = hl;
                            break
                        }
                        t.extra = C & 15,
                            t.mode = sd;
                    case sd:
                        if (t.extra) {
                            for (D = t.extra; m < D;) {
                                if (u === 0)
                                    break e;
                                u--,
                                    f += l[o++] << m,
                                    m += 8
                            }
                            t.length += f & (1 << t.extra) - 1,
                                f >>>= t.extra,
                                m -= t.extra,
                                t.back += t.extra
                        }
                        t.was = t.length,
                            t.mode = cd;
                    case cd:
                        for (; w = t.distcode[f & (1 << t.distbits) - 1],
                            x = w >>> 24,
                            C = w >>> 16 & 255,
                            S = w & 65535,
                            !(x <= m);) {
                            if (u === 0)
                                break e;
                            u--,
                                f += l[o++] << m,
                                m += 8
                        }
                        if ((C & 240) == 0) {
                            for (_ = x,
                                T = C,
                                A = S; w = t.distcode[A + ((f & (1 << _ + T) - 1) >> _)],
                                x = w >>> 24,
                                C = w >>> 16 & 255,
                                S = w & 65535,
                                !(_ + x <= m);) {
                                if (u === 0)
                                    break e;
                                u--,
                                    f += l[o++] << m,
                                    m += 8
                            }
                            f >>>= _,
                                m -= _,
                                t.back += _
                        }
                        if (f >>>= x,
                            m -= x,
                            t.back += x,
                            C & 64) {
                            e.msg = "invalid distance code",
                                t.mode = hl;
                            break
                        }
                        t.offset = S,
                            t.extra = C & 15,
                            t.mode = ud;
                    case ud:
                        if (t.extra) {
                            for (D = t.extra; m < D;) {
                                if (u === 0)
                                    break e;
                                u--,
                                    f += l[o++] << m,
                                    m += 8
                            }
                            t.offset += f & (1 << t.extra) - 1,
                                f >>>= t.extra,
                                m -= t.extra,
                                t.back += t.extra
                        }
                        if (t.offset > t.dmax) {
                            e.msg = "invalid distance too far back",
                                t.mode = hl;
                            break
                        }
                        t.mode = hd;
                    case hd:
                        if (d === 0)
                            break e;
                        if (v = y - d,
                            t.offset > v) {
                            if (v = t.offset - v,
                                v > t.whave && t.sane) {
                                e.msg = "invalid distance too far back",
                                    t.mode = hl;
                                break
                            }
                            v > t.wnext ? (v -= t.wnext,
                                k = t.wsize - v) : k = t.wnext - v,
                                v > t.length && (v = t.length),
                                b = t.window
                        } else
                            b = a,
                                k = s - t.offset,
                                v = t.length;
                        v > d && (v = d),
                            d -= v,
                            t.length -= v;
                        do
                            a[s++] = b[k++];
                        while (--v);
                        t.length === 0 && (t.mode = ho);
                        break;
                    case dd:
                        if (d === 0)
                            break e;
                        a[s++] = t.length,
                            d--,
                            t.mode = ho;
                        break;
                    case Fs:
                        if (t.wrap) {
                            for (; m < 32;) {
                                if (u === 0)
                                    break e;
                                u--,
                                    f |= l[o++] << m,
                                    m += 8
                            }
                            if (y -= d,
                                e.total_out += y,
                                t.total += y,
                                y && (e.adler = t.check = t.flags ? nn(t.check, a, y, s - y) : Rs(t.check, a, y, s - y)),
                                y = d,
                                (t.flags ? f : pd(f)) !== t.check) {
                                e.msg = "incorrect data check",
                                    t.mode = hl;
                                break
                            }
                            f = 0,
                                m = 0
                        }
                        t.mode = fd;
                    case fd:
                        if (t.wrap && t.flags) {
                            for (; m < 32;) {
                                if (u === 0)
                                    break e;
                                u--,
                                    f += l[o++] << m,
                                    m += 8
                            }
                            if (f !== (t.total & 4294967295)) {
                                e.msg = "incorrect length check",
                                    t.mode = hl;
                                break
                            }
                            f = 0,
                                m = 0
                        }
                        t.mode = md;
                    case md:
                        I = h2;
                        break e;
                    case hl:
                        I = Uh;
                        break e;
                    case Es:
                        return As;
                    case m2:
                    default:
                        return wr
                }
            return e.next_out = s,
                e.avail_out = d,
                e.next_in = o,
                e.avail_in = u,
                t.hold = f,
                t.bits = m,
                (t.wsize || y !== e.avail_out && t.mode < hl && (t.mode < Fs || n !== jh)) && wd(e, e.output, e.next_out, y - e.avail_out) ? (t.mode = Es,
                    As) : (g -= e.avail_in,
                        y -= e.avail_out,
                        e.total_in += g,
                        e.total_out += y,
                        t.total += y,
                        t.wrap && y && (e.adler = t.check = t.flags ? nn(t.check, a, y, e.next_out - y) : Rs(t.check, a, y, e.next_out - y)),
                        e.data_type = t.bits + (t.last ? 64 : 0) + (t.mode === fn ? 128 : 0) + (t.mode === uo || t.mode === Ms ? 256 : 0),
                        (g === 0 && y === 0 || n === jh) && I === ea && (I = f2),
                        I)
        }
        function _2(e) {
            if (!e || !e.state)
                return wr;
            var n = e.state;
            return n.window && (n.window = null),
                e.state = null,
                ea
        }
        function C2(e, n) {
            var t;
            return !e || !e.state || (t = e.state,
                (t.wrap & 2) == 0) ? wr : (t.head = n,
                    n.done = !1,
                    ea)
        }
        function T2(e, n) {
            var t = n.length, l, a, o;
            return !e || !e.state || (l = e.state,
                l.wrap !== 0 && l.mode !== co) ? wr : l.mode === co && (a = 1,
                    a = Rs(a, n, t, 0),
                    a !== l.check) ? Uh : (o = wd(e, n, t, t),
                        o ? (l.mode = Es,
                            As) : (l.havedict = 1,
                                ea))
        }
        Nr.inflateReset = yd;
        Nr.inflateReset2 = vd;
        Nr.inflateResetKeep = gd;
        Nr.inflateInit = b2;
        Nr.inflateInit2 = kd;
        Nr.inflate = x2;
        Nr.inflateEnd = _2;
        Nr.inflateGetHeader = C2;
        Nr.inflateSetDictionary = T2;
        Nr.inflateInfo = "pako inflate (from Nodeca project)"
    }
    );
    var Ls = lazyCommonJs((Kv, _d) => {
        "use strict";
        _d.exports = {
            Z_NO_FLUSH: 0,
            Z_PARTIAL_FLUSH: 1,
            Z_SYNC_FLUSH: 2,
            Z_FULL_FLUSH: 3,
            Z_FINISH: 4,
            Z_BLOCK: 5,
            Z_TREES: 6,
            Z_OK: 0,
            Z_STREAM_END: 1,
            Z_NEED_DICT: 2,
            Z_ERRNO: -1,
            Z_STREAM_ERROR: -2,
            Z_DATA_ERROR: -3,
            Z_BUF_ERROR: -5,
            Z_NO_COMPRESSION: 0,
            Z_BEST_SPEED: 1,
            Z_BEST_COMPRESSION: 9,
            Z_DEFAULT_COMPRESSION: -1,
            Z_FILTERED: 1,
            Z_HUFFMAN_ONLY: 2,
            Z_RLE: 3,
            Z_FIXED: 4,
            Z_DEFAULT_STRATEGY: 0,
            Z_BINARY: 0,
            Z_TEXT: 1,
            Z_UNKNOWN: 2,
            Z_DEFLATED: 8
        }
    }
    );

export { Ls, xd };
