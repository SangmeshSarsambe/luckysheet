import { lazyCommonJs } from "./000-runtime-header.js";
import { hn } from "./016-gs.vendor-pako-1.js";

    var Hh = lazyCommonJs((Yv, Bh) => {
        "use strict";
        var Nh = hn()
            , $a = 15
            , Ph = 852
            , Lh = 592
            , zh = 0
            , Is = 1
            , Oh = 2
            , n2 = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0]
            , a2 = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78]
            , i2 = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0]
            , o2 = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
        Bh.exports = function (n, t, l, a, o, s, u, d) {
            var f = d.bits, m = 0, g = 0, y = 0, v = 0, k = 0, b = 0, w = 0, x = 0, C = 0, S = 0, _, T, A, R, I, F = null, N = 0, D, E = new Nh.Buf16($a + 1), P = new Nh.Buf16($a + 1), z = null, O = 0, V, q, Y;
            for (m = 0; m <= $a; m++)
                E[m] = 0;
            for (g = 0; g < a; g++)
                E[t[l + g]]++;
            for (k = f,
                v = $a; v >= 1 && E[v] === 0; v--)
                ;
            if (k > v && (k = v),
                v === 0)
                return o[s++] = 1 << 24 | 64 << 16 | 0,
                    o[s++] = 1 << 24 | 64 << 16 | 0,
                    d.bits = 1,
                    0;
            for (y = 1; y < v && E[y] === 0; y++)
                ;
            for (k < y && (k = y),
                x = 1,
                m = 1; m <= $a; m++)
                if (x <<= 1,
                    x -= E[m],
                    x < 0)
                    return -1;
            if (x > 0 && (n === zh || v !== 1))
                return -1;
            for (P[1] = 0,
                m = 1; m < $a; m++)
                P[m + 1] = P[m] + E[m];
            for (g = 0; g < a; g++)
                t[l + g] !== 0 && (u[P[t[l + g]]++] = g);
            if (n === zh ? (F = z = u,
                D = 19) : n === Is ? (F = n2,
                    N -= 257,
                    z = a2,
                    O -= 257,
                    D = 256) : (F = i2,
                        z = o2,
                        D = -1),
                S = 0,
                g = 0,
                m = y,
                I = s,
                b = k,
                w = 0,
                A = -1,
                C = 1 << k,
                R = C - 1,
                n === Is && C > Ph || n === Oh && C > Lh)
                return 1;
            for (; ;) {
                V = m - w,
                    u[g] < D ? (q = 0,
                        Y = u[g]) : u[g] > D ? (q = z[O + u[g]],
                            Y = F[N + u[g]]) : (q = 32 + 64,
                                Y = 0),
                    _ = 1 << m - w,
                    T = 1 << b,
                    y = T;
                do
                    T -= _,
                        o[I + (S >> w) + T] = V << 24 | q << 16 | Y | 0;
                while (T !== 0);
                for (_ = 1 << m - 1; S & _;)
                    _ >>= 1;
                if (_ !== 0 ? (S &= _ - 1,
                    S += _) : S = 0,
                    g++,
                    --E[m] == 0) {
                    if (m === v)
                        break;
                    m = t[l + u[g]]
                }
                if (m > k && (S & R) !== A) {
                    for (w === 0 && (w = k),
                        I += y,
                        b = m - w,
                        x = 1 << b; b + w < v && (x -= E[b + w],
                            !(x <= 0));)
                        b++,
                            x <<= 1;
                    if (C += 1 << b,
                        n === Is && C > Ph || n === Oh && C > Lh)
                        return 1;
                    A = S & R,
                        o[A] = k << 24 | b << 16 | I - s | 0
                }
            }
            return S !== 0 && (o[I + S] = m - w << 24 | 64 << 16 | 0),
                d.bits = k,
                0
        }
    }
    );

export { Hh };
