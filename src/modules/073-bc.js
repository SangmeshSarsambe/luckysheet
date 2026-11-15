import { lazyInit } from "./000-runtime-header.js";

    function $o(e) {
        var n = Rf.sylvester_matrix.create(e);
        return n.inverse().elements
    }
    var Rf, _p, bc = lazyInit(() => {
        Rf = {},
            _p = function (n) {
                var t = function () { };
                t.precision = 1e-6,
                    t.create = function (a) {
                        var o = new t;
                        return o.setElements(a)
                    }
                    ;
                var l = t.create;
                t.I = function (a) {
                    for (var o = [], s = a, u; s--;)
                        for (u = a,
                            o[s] = []; u--;)
                            o[s][u] = s === u ? 1 : 0;
                    return t.create(o)
                }
                    ,
                    t.prototype = {
                        e: function (a, o) {
                            return a < 1 || a > this.elements.length || o < 1 || o > this.elements[0].length ? null : this.elements[a - 1][o - 1]
                        },
                        dimensions: function () {
                            var a = this.elements.length === 0 ? 0 : this.elements[0].length;
                            return {
                                rows: this.elements.length,
                                cols: a
                            }
                        },
                        rows: function () {
                            return this.elements.length
                        },
                        cols: function () {
                            return this.elements.length === 0 ? 0 : this.elements[0].length
                        },
                        eql: function (a) {
                            var o = a.elements || a;
                            if ((!o[0] || typeof o[0][0] == "undefined") && (o = t.create(o).elements),
                                this.elements.length === 0 || o.length === 0)
                                return this.elements.length === o.length;
                            if (this.elements.length !== o.length || this.elements[0].length !== o[0].length)
                                return !1;
                            for (var s = this.elements.length, u = this.elements[0].length, d; s--;)
                                for (d = u; d--;)
                                    if (Math.abs(this.elements[s][d] - o[s][d]) > t.precision)
                                        return !1;
                            return !0
                        },
                        dup: function () {
                            return t.create(this.elements)
                        },
                        map: function (a, o) {
                            if (this.elements.length === 0)
                                return t.create([]);
                            for (var s = [], u = this.elements.length, d = this.elements[0].length, f; u--;)
                                for (f = d,
                                    s[u] = []; f--;)
                                    s[u][f] = a.call(o, this.elements[u][f], u + 1, f + 1);
                            return t.create(s)
                        },
                        isSameSizeAs: function (a) {
                            var o = a.elements || a;
                            return typeof o[0][0] == "undefined" && (o = t.create(o).elements),
                                this.elements.length === 0 ? o.length === 0 : this.elements.length === o.length && this.elements[0].length === o[0].length
                        },
                        add: function (a) {
                            if (this.elements.length === 0)
                                return this.map(function (s) {
                                    return s
                                });
                            var o = a.elements || a;
                            return typeof o[0][0] == "undefined" && (o = t.create(o).elements),
                                this.isSameSizeAs(o) ? this.map(function (s, u, d) {
                                    return s + o[u - 1][d - 1]
                                }) : null
                        },
                        subtract: function (a) {
                            if (this.elements.length === 0)
                                return this.map(function (s) {
                                    return s
                                });
                            var o = a.elements || a;
                            return typeof o[0][0] == "undefined" && (o = t.create(o).elements),
                                this.isSameSizeAs(o) ? this.map(function (s, u, d) {
                                    return s - o[u - 1][d - 1]
                                }) : null
                        },
                        canMultiplyFromLeft: function (a) {
                            if (this.elements.length === 0)
                                return !1;
                            var o = a.elements || a;
                            return typeof o[0][0] == "undefined" && (o = t.create(o).elements),
                                this.elements[0].length === o.length
                        },
                        multiply: function (a) {
                            if (this.elements.length === 0)
                                return null;
                            if (!a.elements)
                                return this.map(function (k) {
                                    return k * a
                                });
                            var o = !!a.modulus
                                , s = a.elements || a;
                            if (typeof s[0][0] == "undefined" && (s = t.create(s).elements),
                                !this.canMultiplyFromLeft(s))
                                return null;
                            for (var u = this.elements.length, d = s[0].length, f, m = this.elements[0].length, g, y = [], v; u--;)
                                for (f = d,
                                    y[u] = []; f--;) {
                                    for (g = m,
                                        v = 0; g--;)
                                        v += this.elements[u][g] * s[g][f];
                                    y[u][f] = v
                                }
                            var s = t.create(y);
                            return o ? s.col(1) : s
                        },
                        minor: function (a, o, s, u) {
                            if (this.elements.length === 0)
                                return null;
                            for (var d = [], f = s, m, g, y, v = this.elements.length, k = this.elements[0].length; f--;)
                                for (m = s - f - 1,
                                    d[m] = [],
                                    g = u; g--;)
                                    y = u - g - 1,
                                        d[m][y] = this.elements[(a + m - 1) % v][(o + y - 1) % k];
                            return t.create(d)
                        },
                        transpose: function () {
                            if (this.elements.length === 0)
                                return t.create([]);
                            for (var a = this.elements.length, o, s = this.elements[0].length, u, d = [], o = s; o--;)
                                for (u = a,
                                    d[o] = []; u--;)
                                    d[o][u] = this.elements[u][o];
                            return t.create(d)
                        },
                        isSquare: function () {
                            var a = this.elements.length === 0 ? 0 : this.elements[0].length;
                            return this.elements.length === a
                        },
                        max: function () {
                            if (this.elements.length === 0)
                                return null;
                            for (var a = 0, o = this.elements.length, s = this.elements[0].length, u; o--;)
                                for (u = s; u--;)
                                    Math.abs(this.elements[o][u]) > Math.abs(a) && (a = this.elements[o][u]);
                            return a
                        },
                        indexOf: function (a) {
                            if (this.elements.length === 0)
                                return null;
                            var o = null, s = this.elements.length, u, d = this.elements[0].length, f;
                            for (u = 0; u < s; u++)
                                for (f = 0; f < d; f++)
                                    if (this.elements[u][f] === a)
                                        return {
                                            i: u + 1,
                                            j: f + 1
                                        };
                            return null
                        },
                        diagonal: function () {
                            if (!this.isSquare)
                                return null;
                            for (var a = [], o = this.elements.length, s = 0; s < o; s++)
                                a.push(this.elements[s][s]);
                            return t.create(a)
                        },
                        toRightTriangular: function () {
                            if (this.elements.length === 0)
                                return t.create([]);
                            var a = this.dup(), o, s = this.elements.length, u, d, f = this.elements[0].length, m;
                            for (u = 0; u < s; u++) {
                                if (a.elements[u][u] === 0) {
                                    for (d = u + 1; d < s; d++)
                                        if (a.elements[d][u] !== 0) {
                                            for (o = [],
                                                m = 0; m < f; m++)
                                                o.push(a.elements[u][m] + a.elements[d][m]);
                                            a.elements[u] = o;
                                            break
                                        }
                                }
                                if (a.elements[u][u] !== 0)
                                    for (d = u + 1; d < s; d++) {
                                        var g = a.elements[d][u] / a.elements[u][u];
                                        for (o = [],
                                            m = 0; m < f; m++)
                                            o.push(m <= u ? 0 : a.elements[d][m] - a.elements[u][m] * g);
                                        a.elements[d] = o
                                    }
                            }
                            return a
                        },
                        determinant: function () {
                            if (this.elements.length === 0)
                                return 1;
                            if (!this.isSquare())
                                return null;
                            for (var a = this.toRightTriangular(), o = a.elements[0][0], s = a.elements.length, u = 1; u < s; u++)
                                o = o * a.elements[u][u];
                            return o
                        },
                        isSingular: function () {
                            return this.isSquare() && this.determinant() === 0
                        },
                        trace: function () {
                            if (this.elements.length === 0)
                                return 0;
                            if (!this.isSquare())
                                return null;
                            for (var a = this.elements[0][0], o = this.elements.length, s = 1; s < o; s++)
                                a += this.elements[s][s];
                            return a
                        },
                        rank: function () {
                            if (this.elements.length === 0)
                                return 0;
                            for (var a = this.toRightTriangular(), o = 0, s = this.elements.length, u = this.elements[0].length, d; s--;)
                                for (d = u; d--;)
                                    if (Math.abs(a.elements[s][d]) > t.precision) {
                                        o++;
                                        break
                                    }
                            return o
                        },
                        augment: function (a) {
                            if (this.elements.length === 0)
                                return this.dup();
                            var o = a.elements || a;
                            typeof o[0][0] == "undefined" && (o = t.create(o).elements);
                            var s = this.dup(), u = s.elements[0].length, d = s.elements.length, f = o[0].length, m;
                            if (d !== o.length)
                                return null;
                            for (; d--;)
                                for (m = f; m--;)
                                    s.elements[d][u + m] = o[d][m];
                            return s
                        },
                        inverse: function () {
                            if (this.elements.length === 0 || !this.isSquare() || this.isSingular())
                                return null;
                            for (var a = this.elements.length, o = a, s, u = this.augment(t.I(a)).toRightTriangular(), d = u.elements[0].length, f, m, g, y = [], v; o--;) {
                                for (m = [],
                                    y[o] = [],
                                    g = u.elements[o][o],
                                    f = 0; f < d; f++)
                                    v = u.elements[o][f] / g,
                                        m.push(v),
                                        f >= a && y[o].push(v);
                                for (u.elements[o] = m,
                                    s = o; s--;) {
                                    for (m = [],
                                        f = 0; f < d; f++)
                                        m.push(u.elements[s][f] - u.elements[o][f] * u.elements[s][o]);
                                    u.elements[s] = m
                                }
                            }
                            return t.create(y)
                        },
                        round: function () {
                            return this.map(function (a) {
                                return Math.round(a)
                            })
                        },
                        snapTo: function (a) {
                            return this.map(function (o) {
                                return Math.abs(o - a) <= t.precision ? a : o
                            })
                        },
                        setElements: function (a) {
                            var o, s, u = a.elements || a;
                            if (u[0] && typeof u[0][0] != "undefined") {
                                for (o = u.length,
                                    this.elements = []; o--;)
                                    for (s = u[o].length,
                                        this.elements[o] = []; s--;)
                                        this.elements[o][s] = u[o][s];
                                return this
                            }
                            var d = u.length;
                            for (this.elements = [],
                                o = 0; o < d; o++)
                                this.elements.push([u[o]]);
                            return this
                        }
                    },
                    n.sylvester_matrix = t
            }
            ;
        _p(Rf)
    }
    );

export { $o, bc };
