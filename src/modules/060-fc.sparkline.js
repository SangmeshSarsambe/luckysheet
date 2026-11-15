import { lazyInit } from "./000-runtime-header.js";
import { Ze } from "./002-Ze.store.js";

    var yf, dp, Di, uc, hc, dc, To, vf, fp, mp, Mi, Ir, kf, pp, gp, Kl, fc = lazyInit(() => {
        Ze();
        yf = function () {
            let e, n;
            return e = function () {
                this.init.apply(this, arguments)
            }
                ,
                arguments.length > 1 ? (arguments[0] ? (e.prototype = $.extend(new arguments[0], arguments[arguments.length - 1]),
                    e._super = arguments[0].prototype) : e.prototype = arguments[arguments.length - 1],
                    arguments.length > 2 && (n = Array.prototype.slice.call(arguments, 1, -1),
                        n.unshift(e.prototype),
                        $.extend.apply($, n))) : e.prototype = arguments[0],
                e.prototype.cls = e,
                e
        }
            ,
            dp = yf({
                fre: /\{\{([\w.]+?)(:(.+?))?\}\}/g,
                precre: /(\w+)\.(\d+)/,
                init: function (e, n) {
                    this.format = e,
                        this.fclass = n
                },
                render: function (e, n, t) {
                    let l = this, a = e, o, s, u, d, f;
                    return this.format.replace(this.fre, function () {
                        let m;
                        return s = arguments[1],
                            u = arguments[3],
                            o = l.precre.exec(s),
                            o ? (f = o[2],
                                s = o[1]) : f = !1,
                            d = a[s],
                            d === void 0 ? "" : u && n && n[u] ? (m = n[u],
                                m.get ? n[u].get(d) || d : n[u][d] || d) : (fp(d) && (t.get("numberFormatter") ? d = t.get("numberFormatter")(d) : d = mp(d, f, t.get("numberDigitGroupCount"), t.get("numberDigitGroupSep"), t.get("numberDecimalMark"))),
                                    d)
                    })
                }
            });
        $.spformat = function (e, n) {
            return new dp(e, n)
        }
            ;
        Di = function (e, n, t) {
            return e < n ? n : e > t ? t : e
        }
            ,
            uc = function (e, n) {
                let t;
                return n === 2 ? (t = Math.floor(e.length / 2),
                    e.length % 2 ? e[t] : (e[t - 1] + e[t]) / 2) : e.length % 2 ? (t = (e.length * n + n) / 4,
                        t % 1 ? (e[Math.floor(t)] + e[Math.floor(t) - 1]) / 2 : e[t - 1]) : (t = (e.length * n + 2) / 4,
                            t % 1 ? (e[Math.floor(t)] + e[Math.floor(t) - 1]) / 2 : e[t - 1])
            }
            ,
            hc = function (e) {
                let n;
                switch (e) {
                    case "undefined":
                        e = void 0;
                        break;
                    case "null":
                        e = null;
                        break;
                    case "true":
                        e = !0;
                        break;
                    case "false":
                        e = !1;
                        break;
                    default:
                        n = parseFloat(e),
                            e == n && (e = n)
                }
                return e
            }
            ,
            dc = function (e) {
                let n, t = [];
                for (n = e.length; n--;)
                    t[n] = hc(e[n]);
                return t
            }
            ,
            To = function (e, n, t) {
                let l;
                for (l = n.length; l--;)
                    if (!(t && n[l] === null) && n[l] !== e)
                        return !1;
                return !0
            }
            ,
            vf = function (e, n) {
                let t, l, a = [];
                for (t = 0,
                    l = e.length; t < l; t++)
                    e[t] !== n && a.push(e[t]);
                return a
            }
            ,
            fp = function (e) {
                return !isNaN(parseFloat(e)) && isFinite(e)
            }
            ,
            mp = function (e, n, t, l, a) {
                let o, s;
                for (e = (n === !1 ? parseFloat(e).toString() : e.toFixed(n)).split(""),
                    o = (o = $.inArray(".", e)) < 0 ? e.length : o,
                    o < e.length && (e[o] = a),
                    s = o - t; s > 0; s -= t)
                    e.splice(s, 0, l);
                return e.join("")
            }
            ,
            Mi = yf({
                init: function (e) {
                    let n, t, l = [];
                    for (n in e)
                        e.hasOwnProperty(n) && typeof n == "string" && n.indexOf(":") > -1 && (t = n.split(":"),
                            t[0] = t[0].length === 0 ? -Infinity : parseFloat(t[0]),
                            t[1] = t[1].length === 0 ? Infinity : parseFloat(t[1]),
                            t[2] = e[n],
                            l.push(t));
                    this.map = e,
                        this.rangelist = l || !1
                },
                get: function (e) {
                    let n = this.rangelist, t, l, a;
                    if ((a = this.map[e]) !== void 0)
                        return a;
                    if (n) {
                        for (t = n.length; t--;)
                            if (l = n[t],
                                l[0] <= e && l[1] >= e)
                                return l[2]
                    }
                }
            });
        $.range_map = function (e) {
            return new Mi(e)
        }
            ;
        Ir = {
            defaultOption: {
                common: {
                    type: "line",
                    lineColor: "#2ec7c9",
                    fillColor: "#CCF3F4",
                    defaultPixelsPerValue: 3,
                    width: "auto",
                    height: "auto",
                    composite: !1,
                    tagValuesAttribute: "values",
                    tagOptionsPrefix: "spark",
                    enableTagOptions: !1,
                    enableHighlight: !0,
                    highlightLighten: 1.4,
                    tooltipSkipNull: !0,
                    tooltipPrefix: "",
                    tooltipSuffix: "",
                    disableHiddenCheck: !1,
                    numberFormatter: !1,
                    numberDigitGroupCount: 3,
                    numberDigitGroupSep: ",",
                    numberDecimalMark: ".",
                    disableTooltips: !0,
                    disableInteraction: !0,
                    offsetX: 0,
                    offsetY: 0
                },
                line: {
                    spotColor: 0,
                    highlightSpotColor: "#5f5",
                    highlightLineColor: "#f22",
                    spotRadius: 1.5,
                    minSpotColor: 0,
                    maxSpotColor: 0,
                    lineWidth: 1,
                    normalRangeMin: void 0,
                    normalRangeMax: void 0,
                    normalRangeColor: "#ccc",
                    drawNormalOnTop: !0,
                    chartRangeMin: void 0,
                    chartRangeMax: void 0,
                    chartRangeMinX: void 0,
                    chartRangeMaxX: void 0
                },
                bar: {
                    barColor: "#fc5c5c",
                    negBarColor: "#97b552",
                    stackedBarColor: ["#2ec7c9", "#fc5c5c", "#5ab1ef", "#ffb980", "#d87a80", "#8d98b3", "#e5cf0d", "#97b552", "#95706d", "#dc69aa", "#07a2a4", "#9a7fd1", "#588dd5", "#f5994e", "#c05050", "#59678c", "#c9ab00", "#7eb00a", "#6f5553", "#c14089"],
                    zeroColor: void 0,
                    nullColor: void 0,
                    zeroAxis: !0,
                    barWidth: 4,
                    barSpacing: 1,
                    chartRangeMax: void 0,
                    chartRangeMin: void 0,
                    chartRangeClip: !1,
                    colorMap: void 0
                },
                column: {
                    barColor: "#fc5c5c",
                    negBarColor: "#97b552",
                    stackedBarColor: ["#2ec7c9", "#fc5c5c", "#5ab1ef", "#ffb980", "#d87a80", "#8d98b3", "#e5cf0d", "#97b552", "#95706d", "#dc69aa", "#07a2a4", "#9a7fd1", "#588dd5", "#f5994e", "#c05050", "#59678c", "#c9ab00", "#7eb00a", "#6f5553", "#c14089"],
                    zeroColor: void 0,
                    nullColor: void 0,
                    zeroAxis: !0,
                    barWidth: 4,
                    barSpacing: 1,
                    chartRangeMax: void 0,
                    chartRangeMin: void 0,
                    chartRangeClip: !1,
                    colorMap: void 0
                },
                tristate: {
                    barWidth: 4,
                    barSpacing: 1,
                    posBarColor: "#fc5c5c",
                    negBarColor: "#97b552",
                    zeroBarColor: "#999",
                    colorMap: {}
                },
                discrete: {
                    lineHeight: "auto",
                    thresholdColor: "#fc5c5c",
                    thresholdValue: 0,
                    chartRangeMax: void 0,
                    chartRangeMin: void 0,
                    chartRangeClip: !1
                },
                bullet: {
                    targetColor: "#f33",
                    targetWidth: 3,
                    performanceColor: "#33f",
                    rangeColors: ["#d3dafe", "#a8b6ff", "#7f94ff", "#6D87FF", "#5876FF", "#4465FF", "#2F54FF", "#1A43FF", "#0532FF"],
                    base: void 0
                },
                pie: {
                    offset: 0,
                    sliceColors: ["#2ec7c9", "#fc5c5c", "#5ab1ef", "#ffb980", "#d87a80", "#8d98b3", "#e5cf0d", "#97b552", "#95706d", "#dc69aa", "#07a2a4", "#9a7fd1", "#588dd5", "#f5994e", "#c05050", "#59678c", "#c9ab00", "#7eb00a", "#6f5553", "#c14089"],
                    borderWidth: 0,
                    borderColor: "#000"
                },
                box: {
                    raw: !1,
                    boxLineColor: "#000",
                    boxFillColor: "#cdf",
                    whiskerColor: "#000",
                    outlierLineColor: "#5E5E5E",
                    outlierFillColor: "#fff",
                    medianColor: "#f00",
                    showOutliers: !0,
                    outlierIQR: 1.5,
                    spotRadius: 1.5,
                    target: void 0,
                    targetColor: "#4a2",
                    chartRangeMax: void 0,
                    chartRangeMin: void 0
                }
            },
            line: {
                type: "line",
                init: function (e, n, t, l, a) {
                    this.vertices = [],
                        this.regionMap = [],
                        this.xvalues = [],
                        this.yvalues = [],
                        this.yminmax = [],
                        this.hightlightSpotId = null,
                        this.lastShapeId = null
                },
                getRegion: function (e, n, t) {
                    let l, a = this.regionMap;
                    for (l = a.length; l--;)
                        if (a[l] !== null && n >= a[l][0] && n <= a[l][1])
                            return a[l][2]
                },
                getCurrentRegionFields: function () {
                    let e = this.currentRegion;
                    return {
                        isNull: this.yvalues[e] === null,
                        x: this.xvalues[e],
                        y: this.yvalues[e],
                        color: this.options.get("lineColor"),
                        fillColor: this.options.get("fillColor"),
                        offset: e
                    }
                },
                renderHighlight: function () {
                    let e = this.currentRegion, n = this.target, t = this.vertices[e], l = this.options, a = l.get("spotRadius"), o = l.get("highlightSpotColor"), s = l.get("highlightLineColor"), u, d;
                    !t || (a && o && (u = n.drawCircle(t[0], t[1], a, void 0, o),
                        this.highlightSpotId = u.id,
                        n.insertAfterShape(this.lastShapeId, u)),
                        s && (d = n.drawLine(t[0], this.canvasTop, t[0], this.canvasTop + this.canvasHeight, s),
                            this.highlightLineId = d.id,
                            n.insertAfterShape(this.lastShapeId, d)))
                },
                removeHighlight: function () {
                    let e = this.target;
                    this.highlightSpotId && (e.removeShapeId(this.highlightSpotId),
                        this.highlightSpotId = null),
                        this.highlightLineId && (e.removeShapeId(this.highlightLineId),
                            this.highlightLineId = null)
                },
                scanValues: function () {
                    let e = this.values, n = e.length, t = this.xvalues, l = this.yvalues, a = this.yminmax, o, s, u, d, f;
                    for (o = 0; o < n; o++)
                        s = e[o],
                            u = typeof e[o] == "string",
                            d = typeof e[o] == "object" && e[o] instanceof Array,
                            f = u && e[o].split(":"),
                            u && f.length === 2 ? (t.push(Number(f[0])),
                                l.push(Number(f[1])),
                                a.push(Number(f[1]))) : d ? (t.push(s[0]),
                                    l.push(s[1]),
                                    a.push(s[1])) : (t.push(o),
                                        e[o] === null || e[o] === "null" ? l.push(null) : (l.push(Number(s)),
                                            a.push(Number(s))));
                    this.options.get("xvalues") && (t = this.options.get("xvalues")),
                        this.maxy = this.maxyorg = Math.max.apply(Math, a),
                        this.miny = this.minyorg = Math.min.apply(Math, a),
                        this.maxx = Math.max.apply(Math, t),
                        this.minx = Math.min.apply(Math, t),
                        this.xvalues = t,
                        this.yvalues = l,
                        this.yminmax = a
                },
                processRangeOptions: function () {
                    let e = this.options
                        , n = e.get("normalRangeMin")
                        , t = e.get("normalRangeMax");
                    n !== void 0 && (n < this.miny && (this.miny = n),
                        t > this.maxy && (this.maxy = t)),
                        e.get("chartRangeMin") !== void 0 && (e.get("chartRangeClip") || e.get("chartRangeMin") < this.miny) && (this.miny = e.get("chartRangeMin")),
                        e.get("chartRangeMax") !== void 0 && (e.get("chartRangeClip") || e.get("chartRangeMax") > this.maxy) && (this.maxy = e.get("chartRangeMax")),
                        e.get("chartRangeMinX") !== void 0 && (e.get("chartRangeClipX") || e.get("chartRangeMinX") < this.minx) && (this.minx = e.get("chartRangeMinX")),
                        e.get("chartRangeMaxX") !== void 0 && (e.get("chartRangeClipX") || e.get("chartRangeMaxX") > this.maxx) && (this.maxx = e.get("chartRangeMaxX"))
                },
                drawNormalRange: function (e, n, t, l, a) {
                    let o = this.options.get("normalRangeMin")
                        , s = this.options.get("normalRangeMax")
                        , u = n + Math.round(t - t * ((s - this.miny) / a))
                        , d = Math.round(t * (s - o) / a);
                    d == 0 && o == s && (d = 1),
                        this.target.drawRect(e, u, l, d, void 0, this.options.get("normalRangeColor")).append()
                },
                render: function (e, n) {
                    this.vertices = [],
                        this.regionMap = [],
                        this.xvalues = [],
                        this.yvalues = [],
                        this.yminmax = [],
                        this.hightlightSpotId = null,
                        this.lastShapeId = null,
                        this.values = n;
                    let t = this.options, l = this.target, a = e.mergedOptions.width, o = e.mergedOptions.height, s = this.vertices, u = t.get("spotRadius"), d = this.regionMap, f, m, g, y, v, k, b, w, x, C, S, _, T, A, R, I, F, N, D, E, P, z, O, V, q;
                    if (this.scanValues(),
                        this.processRangeOptions(),
                        O = this.xvalues,
                        V = this.yvalues,
                        !(!this.yminmax.length || this.yvalues.length < 2)) {
                        for (y = v = 0,
                            f = this.maxx - this.minx == 0 ? 1 : this.maxx - this.minx,
                            m = this.maxy - this.miny == 0 ? 1 : this.maxy - this.miny,
                            g = this.yvalues.length - 1,
                            u && (a < u * 4 || o < u * 4) && (u = 0),
                            u && (P = t.get("highlightSpotColor") && !t.get("disableInteraction"),
                                (P || t.get("minSpotColor") || t.get("spotColor") && V[g] === this.miny) && (o -= Math.ceil(u)),
                                (P || t.get("maxSpotColor") || t.get("spotColor") && V[g] === this.maxy) && (o -= Math.ceil(u),
                                    y += Math.ceil(u)),
                                (P || (t.get("minSpotColor") || t.get("maxSpotColor")) && (V[0] === this.miny || V[0] === this.maxy)) && (v += Math.ceil(u),
                                    a -= Math.ceil(u)),
                                (P || t.get("spotColor") || t.get("minSpotColor") || t.get("maxSpotColor") && (V[g] === this.miny || V[g] === this.maxy)) && (a -= Math.ceil(u))),
                            o--,
                            t.get("normalRangeMin") !== void 0 && !t.get("drawNormalOnTop") && this.drawNormalRange(v, y, o, a, m),
                            b = [],
                            w = [b],
                            A = R = null,
                            I = V.length,
                            q = 0; q < I; q++)
                            x = O[q],
                                S = O[q + 1],
                                C = V[q],
                                _ = v + Math.round((x - this.minx) * (a / f)),
                                T = q < I - 1 ? v + Math.round((S - this.minx) * (a / f)) : a,
                                R = _ + (T - _) / 2,
                                d[q] = [A || 0, R, q],
                                A = R,
                                C === null ? q && (V[q - 1] !== null && (b = [],
                                    w.push(b)),
                                    s.push(null)) : (C < this.miny && (C = this.miny),
                                        C > this.maxy && (C = this.maxy),
                                        b.length || b.push([_, y + o]),
                                        k = [_, y + Math.round(o - o * ((C - this.miny) / m))],
                                        b.push(k),
                                        s.push(k));
                        for (F = [],
                            N = [],
                            D = w.length,
                            q = 0; q < D; q++)
                            b = w[q],
                                b.length && (t.get("fillColor") && (b.push([b[b.length - 1][0], y + o]),
                                    N.push(b.slice(0)),
                                    b.pop()),
                                    b.length > 2 && (b[0] = [b[0][0], b[1][1]]),
                                    F.push(b));
                        for (D = N.length,
                            q = 0; q < D; q++)
                            l.drawShape(N[q], t.get("fillColor"), t.get("fillColor")).append();
                        for (D = F.length,
                            q = 0; q < D; q++)
                            l.drawShape(F[q], t.get("lineColor"), void 0, t.get("lineWidth")).append();
                        if (t.get("normalRangeMin") !== void 0 && t.get("drawNormalOnTop") && this.drawNormalRange(v, y, o, a, m),
                            u && t.get("valueSpots"))
                            for (E = t.get("valueSpots"),
                                E.get === void 0 && (E = new Mi(E)),
                                q = 0; q < I; q++)
                                z = E.get(V[q]),
                                    z && l.drawCircle(v + Math.round((O[q] - this.minx) * (a / f)), y + Math.round(o - o * ((V[q] - this.miny) / m)), u, void 0, z).append();
                        u && t.get("spotColor") && V[g] !== null && l.drawCircle(v + Math.round((O[O.length - 1] - this.minx) * (a / f)), y + Math.round(o - o * ((V[g] - this.miny) / m)), u, void 0, t.get("spotColor")).append(),
                            this.maxy !== this.minyorg && (u && t.get("minSpotColor") && (x = O[$.inArray(this.minyorg, V)],
                                l.drawCircle(v + Math.round((x - this.minx) * (a / f)), y + Math.round(o - o * ((this.minyorg - this.miny) / m)), u, void 0, t.get("minSpotColor")).append()),
                                u && t.get("maxSpotColor") && (x = O[$.inArray(this.maxyorg, V)],
                                    l.drawCircle(v + Math.round((x - this.minx) * (a / f)), y + Math.round(o - o * ((this.maxyorg - this.miny) / m)), u, void 0, t.get("maxSpotColor")).append()))
                    }
                }
            },
            bar: {
                type: "bar",
                init: function (e, n) {
                    let t = this.options
                        , l = e.mergedOptions.height
                        , a = e.mergedOptions.width;
                    this.canvasWidth = e.mergedOptions.height,
                        this.canvasHeight = e.mergedOptions.width;
                    let o = parseInt(t.get("barWidth"), 10), s = parseInt(t.get("barSpacing"), 10), u = t.get("chartRangeMin"), d = t.get("chartRangeMax"), f = t.get("chartRangeClip"), m = Infinity, g = -Infinity, y, v, k, b, w, x, C, S, _, T, A, R, I, F, N, D, E, P, z, O, V, q, Y;
                    for (this.values = n,
                        x = 0,
                        C = n.length; x < C; x++)
                        O = n[x],
                            y = typeof O == "string" && O.indexOf(":") > -1,
                            (y || $.isArray(O)) && (N = !0,
                                y && (O = n[x] = dc(O.split(":"))),
                                O = vf(O, null),
                                v = Math.min.apply(Math, O),
                                k = Math.max.apply(Math, O),
                                v < m && (m = v),
                                k > g && (g = k));
                    this.stacked = N,
                        this.regionShapes = {},
                        this.barWidth = Math.floor(l / n.length) - s,
                        this.barSpacing = s,
                        this.totalBarWidth = this.barWidth + s,
                        this.width = l,
                        f && (I = u === void 0 ? -Infinity : u,
                            F = d === void 0 ? Infinity : d),
                        w = [],
                        b = N ? [] : w;
                    let X = []
                        , ee = [];
                    for (x = 0,
                        C = n.length; x < C; x++)
                        if (N)
                            for (D = n[x],
                                n[x] = z = [],
                                X[x] = 0,
                                b[x] = ee[x] = 0,
                                E = 0,
                                P = D.length; E < P; E++)
                                O = z[E] = f ? Di(D[E], I, F) : D[E],
                                    O !== null && (O > 0 && (X[x] += O),
                                        m < 0 && g > 0 ? O < 0 ? ee[x] += Math.abs(O) : b[x] += O : b[x] += Math.abs(O),
                                        w.push(O));
                        else
                            O = f ? Di(n[x], I, F) : n[x],
                                O = n[x] = hc(O),
                                O !== null && w.push(O);
                    this.max = R = Math.max.apply(Math, w),
                        this.min = A = Math.min.apply(Math, w),
                        this.stackMax = g = N ? Math.max.apply(Math, X) : R,
                        this.stackMin = m = N ? Math.min.apply(Math, w) : A,
                        t.get("chartRangeMin") !== void 0 && (t.get("chartRangeClip") || t.get("chartRangeMin") < A) && (A = t.get("chartRangeMin")),
                        t.get("chartRangeMax") !== void 0 && (t.get("chartRangeClip") || t.get("chartRangeMax") > R) && (R = t.get("chartRangeMax")),
                        this.zeroAxis = _ = t.get("zeroAxis", !0),
                        A <= 0 && R >= 0 && _ ? T = 0 : _ == !1 ? T = A : A > 0 ? T = 0 : T = R,
                        this.xaxisOffset = T,
                        S = N ? Math.max.apply(Math, b) + Math.max.apply(Math, ee) : R - T,
                        this.canvasHeightEf = _ && A < 0 ? this.canvasHeight - 2 : this.canvasHeight - 1,
                        this.isNeg = !1,
                        A < T ? (V = Math.floor(this.canvasHeight / 2),
                            this.isNeg = !0,
                            V !== Math.ceil(V) && (this.canvasHeightEf -= 2,
                                V = Math.ceil(V))) : V = 0,
                        this.yoffset = V,
                        $.isArray(t.get("colorMap")) ? (this.colorMapByIndex = t.get("colorMap"),
                            this.colorMapByValue = null) : (this.colorMapByIndex = null,
                                this.colorMapByValue = t.get("colorMap"),
                                this.colorMapByValue && this.colorMapByValue.get === void 0 && (this.colorMapByValue = new Mi(this.colorMapByValue))),
                        this.range = S
                },
                getRegion: function (e, n, t) {
                    let l = Math.floor(n / this.totalBarWidth);
                    return l < 0 || l >= this.values.length ? void 0 : l
                },
                getCurrentRegionFields: function () {
                    let e = this.currentRegion, n = ensureArray(this.values[e]), t = [], l, a;
                    for (a = n.length; a--;)
                        l = n[a],
                            t.push({
                                isNull: l === null,
                                value: l,
                                color: this.calcColor(a, l, e),
                                offset: e
                            });
                    return t
                },
                calcColor: function (e, n, t) {
                    let l = this.colorMapByIndex, a = this.colorMapByValue, o = this.options, s, u;
                    return this.stacked ? s = o.get("stackedBarColor") : s = n < 0 ? o.get("negBarColor") : o.get("barColor"),
                        n === 0 && o.get("zeroColor") !== void 0 && (s = o.get("zeroColor")),
                        a && (u = a.get(n)) ? s = u : l && l.length > t && (s = l[t]),
                        $.isArray(s) ? s[e % s.length] : s
                },
                renderRegion: function (e, n) {
                    let t = this.values[e], l = this.options, a = this.xaxisOffset, o = [], s = this.range, u = this.stacked, d = this.target, f = e * this.totalBarWidth, m = this.canvasHeightEf, g = this.yoffset, y, v, k, b, w, x, C, S, _, T;
                    if (t = $.isArray(t) ? t : [t],
                        C = t.length,
                        S = t[0],
                        b = To(null, t),
                        T = To(a, t, !0),
                        b)
                        return l.get("nullColor") ? (k = n ? l.get("nullColor") : this.calcHighlightColor(l.get("nullColor"), l),
                            y = g > 0 ? g - 1 : g,
                            d.drawRect(y, f, 0, this.barWidth - 1, k, k)) : void 0;
                    for (w = g,
                        this.isNeg && (m = Math.floor(m / 2)),
                        x = 0; x < C; x++) {
                        if (S = t[x],
                            u && S === a) {
                            if (!T || _)
                                continue;
                            _ = !0
                        }
                        s > 0 ? v = Math.floor(m * (Math.abs(S - a) / s)) : v = m,
                            S < a || S === a && g === 0 ? (y = w - v,
                                w += v) : u ? (y = g,
                                    g += v) : (y = g,
                                        g -= v),
                            k = this.calcColor(x, S, e),
                            n && (k = this.calcHighlightColor(k, l)),
                            o.push(d.drawRect(y, f, v - 1, this.barWidth - 1, k, k))
                    }
                    return o.length === 1 ? o[0] : o
                }
            },
            column: {
                type: "column",
                init: function (e, n) {
                    let t = this.options
                        , l = e.mergedOptions.width
                        , a = e.mergedOptions.height;
                    this.canvasWidth = e.mergedOptions.width,
                        this.canvasHeight = e.mergedOptions.height;
                    let o = parseInt(t.get("barWidth"), 10), s = parseInt(t.get("barSpacing"), 10), u = t.get("chartRangeMin"), d = t.get("chartRangeMax"), f = t.get("chartRangeClip"), m = Infinity, g = -Infinity, y, v, k, b, w, x, C, S, _, T, A, R, I, F, N, D, E, P, z, O, V, q, Y;
                    for (this.values = n,
                        x = 0,
                        C = n.length; x < C; x++)
                        O = n[x],
                            y = typeof O == "string" && O.indexOf(":") > -1,
                            (y || $.isArray(O)) && (N = !0,
                                y && (O = n[x] = dc(O.split(":"))),
                                O = vf(O, null),
                                v = Math.min.apply(Math, O),
                                k = Math.max.apply(Math, O),
                                v < m && (m = v),
                                k > g && (g = k));
                    this.stacked = N,
                        this.regionShapes = {},
                        this.barWidth = Math.floor(l / n.length) - s,
                        this.barSpacing = s,
                        this.totalBarWidth = this.barWidth + s,
                        this.width = l,
                        f && (I = u === void 0 ? -Infinity : u,
                            F = d === void 0 ? Infinity : d),
                        w = [],
                        b = N ? [] : w;
                    let X = []
                        , ee = [];
                    for (x = 0,
                        C = n.length; x < C; x++)
                        if (N)
                            for (D = n[x],
                                n[x] = z = [],
                                X[x] = 0,
                                b[x] = ee[x] = 0,
                                E = 0,
                                P = D.length; E < P; E++)
                                O = z[E] = f ? Di(D[E], I, F) : D[E],
                                    O !== null && (O > 0 && (X[x] += O),
                                        m < 0 && g > 0 ? O < 0 ? ee[x] += Math.abs(O) : b[x] += O : b[x] += Math.abs(O),
                                        w.push(O));
                        else
                            O = f ? Di(n[x], I, F) : n[x],
                                O = n[x] = hc(O),
                                O !== null && w.push(O);
                    this.max = R = Math.max.apply(Math, w),
                        this.min = A = Math.min.apply(Math, w),
                        this.stackMax = g = N ? Math.max.apply(Math, X) : R,
                        this.stackMin = m = N ? Math.min.apply(Math, w) : A,
                        t.get("chartRangeMin") !== void 0 && (t.get("chartRangeClip") || t.get("chartRangeMin") < A) && (A = t.get("chartRangeMin")),
                        t.get("chartRangeMax") !== void 0 && (t.get("chartRangeClip") || t.get("chartRangeMax") > R) && (R = t.get("chartRangeMax")),
                        this.zeroAxis = _ = t.get("zeroAxis", !0),
                        A <= 0 && R >= 0 && _ ? T = 0 : _ == !1 ? T = A : A > 0 ? T = 0 : T = R,
                        this.xaxisOffset = T,
                        S = N ? Math.max.apply(Math, b) + Math.max.apply(Math, ee) : R - T,
                        this.canvasHeightEf = _ && A < 0 ? this.canvasHeight - 2 : this.canvasHeight - 1,
                        this.isNeg = !1,
                        A < T ? (V = Math.floor(this.canvasHeight / 2),
                            this.isNeg = !0,
                            V !== Math.ceil(V) && (this.canvasHeightEf -= 2,
                                V = Math.ceil(V))) : V = this.canvasHeight,
                        this.yoffset = V,
                        $.isArray(t.get("colorMap")) ? (this.colorMapByIndex = t.get("colorMap"),
                            this.colorMapByValue = null) : (this.colorMapByIndex = null,
                                this.colorMapByValue = t.get("colorMap"),
                                this.colorMapByValue && this.colorMapByValue.get === void 0 && (this.colorMapByValue = new Mi(this.colorMapByValue))),
                        this.range = S
                },
                getRegion: function (e, n, t) {
                    let l = Math.floor(n / this.totalBarWidth);
                    return l < 0 || l >= this.values.length ? void 0 : l
                },
                getCurrentRegionFields: function () {
                    let e = this.currentRegion, n = ensureArray(this.values[e]), t = [], l, a;
                    for (a = n.length; a--;)
                        l = n[a],
                            t.push({
                                isNull: l === null,
                                value: l,
                                color: this.calcColor(a, l, e),
                                offset: e
                            });
                    return t
                },
                calcColor: function (e, n, t) {
                    let l = this.colorMapByIndex, a = this.colorMapByValue, o = this.options, s, u;
                    return this.stacked ? s = o.get("stackedBarColor") : s = n < 0 ? o.get("negBarColor") : o.get("barColor"),
                        n === 0 && o.get("zeroColor") !== void 0 && (s = o.get("zeroColor")),
                        a && (u = a.get(n)) ? s = u : l && l.length > t && (s = l[t]),
                        $.isArray(s) ? s[e % s.length] : s
                },
                renderRegion: function (e, n) {
                    let t = this.values[e], l = this.options, a = this.xaxisOffset, o = [], s = this.range, u = this.stacked, d = this.target, f = e * this.totalBarWidth, m = this.canvasHeightEf, g = this.yoffset, y, v, k, b, w, x, C, S, _, T;
                    if (t = $.isArray(t) ? t : [t],
                        C = t.length,
                        S = t[0],
                        b = To(null, t),
                        T = To(a, t, !0),
                        b)
                        return l.get("nullColor") ? (k = n ? l.get("nullColor") : this.calcHighlightColor(l.get("nullColor"), l),
                            y = g > 0 ? g - 1 : g,
                            d.drawRect(f, y, this.barWidth - 1, 0, k, k)) : void 0;
                    for (w = g,
                        this.isNeg && (m = Math.floor(m / 2)),
                        x = 0; x < C; x++) {
                        if (S = t[x],
                            u && S === a) {
                            if (!T || _)
                                continue;
                            _ = !0
                        }
                        s > 0 ? v = Math.floor(m * (Math.abs(S - a) / s)) : v = m,
                            S < a || S === a && g === 0 ? (y = w,
                                w += v) : (y = g - v,
                                    g -= v),
                            k = this.calcColor(x, S, e),
                            n && (k = this.calcHighlightColor(k, l)),
                            o.push(d.drawRect(f, y, this.barWidth - 1, v - 1, k, k))
                    }
                    return o.length === 1 ? o[0] : o
                }
            },
            tristate: {
                type: "tristate",
                init: function (e, n) {
                    let t = this.options
                        , l = e.mergedOptions.width
                        , a = e.mergedOptions.height;
                    this.canvasWidth = e.mergedOptions.width,
                        this.canvasHeight = e.mergedOptions.height;
                    let o = parseInt(t.get("barWidth"), 10)
                        , s = parseInt(t.get("barSpacing"), 10);
                    this.regionShapes = {},
                        this.barWidth = o,
                        this.barSpacing = s,
                        this.totalBarWidth = o + s,
                        this.values = $.map(n, Number),
                        this.width = l = n.length * o + (n.length - 1) * s,
                        $.isArray(t.get("colorMap")) ? (this.colorMapByIndex = t.get("colorMap"),
                            this.colorMapByValue = null) : (this.colorMapByIndex = null,
                                this.colorMapByValue = t.get("colorMap"),
                                this.colorMapByValue && this.colorMapByValue.get === void 0 && (this.colorMapByValue = new Mi(this.colorMapByValue)))
                },
                getRegion: function (e, n, t) {
                    return Math.floor(n / this.totalBarWidth)
                },
                getCurrentRegionFields: function () {
                    let e = this.currentRegion;
                    return {
                        isNull: this.values[e] === void 0,
                        value: this.values[e],
                        color: this.calcColor(this.values[e], e),
                        offset: e
                    }
                },
                calcColor: function (e, n) {
                    let t = this.values, l = this.options, a = this.colorMapByIndex, o = this.colorMapByValue, s, u;
                    return o && (u = o.get(e)) ? s = u : a && a.length > n ? s = a[n] : t[n] < 0 ? s = l.get("negBarColor") : t[n] > 0 ? s = l.get("posBarColor") : s = l.get("zeroBarColor"),
                        s
                },
                renderRegion: function (e, n) {
                    let t = this.values, l = this.options, a = this.target, o, s, u, d, f, m;
                    if (o = this.canvasHeight,
                        u = Math.round(o / 2),
                        d = e * this.totalBarWidth,
                        t[e] < 0 ? (f = u,
                            s = u - 1) : t[e] > 0 ? (f = 0,
                                s = u - 1) : (f = u - 1,
                                    s = 2),
                        m = this.calcColor(t[e], e),
                        m !== null)
                        return n && (m = this.calcHighlightColor(m, l)),
                            a.drawRect(d, f, this.barWidth - 1, s - 1, m, m)
                }
            },
            discrete: {
                type: "discrete",
                init: function (e, n) {
                    let t = this.options
                        , l = e.mergedOptions.width
                        , a = e.mergedOptions.height;
                    this.canvasWidth = e.mergedOptions.width,
                        this.canvasHeight = e.mergedOptions.height,
                        this.regionShapes = {},
                        this.values = n = $.map(n, Number),
                        this.min = Math.min.apply(Math, n),
                        this.max = Math.max.apply(Math, n),
                        this.range = this.max - this.min,
                        this.width = l,
                        this.interval = Math.floor(l / n.length),
                        this.itemWidth = l / n.length,
                        t.get("chartRangeMin") !== void 0 && (t.get("chartRangeClip") || t.get("chartRangeMin") < this.min) && (this.min = t.get("chartRangeMin")),
                        t.get("chartRangeMax") !== void 0 && (t.get("chartRangeClip") || t.get("chartRangeMax") > this.max) && (this.max = t.get("chartRangeMax")),
                        this.target && (this.lineHeight = t.get("lineHeight") === "auto" ? Math.round(this.canvasHeight * .3) : t.get("lineHeight"))
                },
                getRegion: function (e, n, t) {
                    return Math.floor(n / this.itemWidth)
                },
                getCurrentRegionFields: function () {
                    let e = this.currentRegion;
                    return {
                        isNull: this.values[e] === void 0,
                        value: this.values[e],
                        offset: e
                    }
                },
                renderRegion: function (e, n) {
                    let t = this.values, l = this.options, a = this.min, o = this.max, s = this.range, u = this.interval, d = this.target, f = this.canvasHeight, m = this.lineHeight, g = f - m, y, v, k, b;
                    return v = Di(t[e], a, o),
                        b = e * u,
                        y = Math.round(g - g * ((v - a) / s)),
                        k = l.get("thresholdColor") && v < l.get("thresholdValue") ? l.get("thresholdColor") : l.get("lineColor"),
                        n && (k = this.calcHighlightColor(k, l)),
                        this.target.drawRect(b, y, u <= 2 ? 1 : u - 2, m, k, k)
                }
            },
            bullet: {
                type: "bullet",
                init: function (e, n) {
                    let t = this.options
                        , l = e.mergedOptions.width
                        , a = e.mergedOptions.height;
                    this.canvasWidth = e.mergedOptions.width,
                        this.canvasHeight = e.mergedOptions.height;
                    let o, s, u;
                    this.values = n = dc(n),
                        u = n.slice(),
                        u[0] = u[0] === null ? u[2] : u[0],
                        u[1] = n[1] === null ? u[2] : u[1],
                        o = Math.min.apply(Math, n),
                        s = Math.max.apply(Math, n),
                        t.get("base") === void 0 ? o = o < 0 ? o : 0 : o = t.get("base"),
                        this.min = o,
                        this.max = s,
                        this.range = s - o,
                        this.shapes = {},
                        this.valueShapes = {},
                        this.regiondata = {},
                        this.width = l,
                        n.length || (this.disabled = !0)
                },
                getRegion: function (e, n, t) {
                    let l = this.target.getShapeAt(e, n, t);
                    return l !== void 0 && this.shapes[l] !== void 0 ? this.shapes[l] : void 0
                },
                getCurrentRegionFields: function () {
                    let e = this.currentRegion;
                    return {
                        fieldkey: e.substr(0, 1),
                        value: this.values[e.substr(1)],
                        region: e
                    }
                },
                changeHighlight: function (e) {
                    let n = this.currentRegion, t = this.valueShapes[n], l;
                    switch (delete this.shapes[t],
                    n.substr(0, 1)) {
                        case "r":
                            l = this.renderRange(n.substr(1), e);
                            break;
                        case "p":
                            l = this.renderPerformance(e);
                            break;
                        case "t":
                            l = this.renderTarget(e);
                            break
                    }
                    this.valueShapes[n] = l.id,
                        this.shapes[l.id] = n,
                        this.target.replaceWithShape(t, l)
                },
                renderRange: function (e, n) {
                    let t = this.values[e]
                        , l = Math.round(this.canvasWidth * ((t - this.min) / this.range))
                        , a = this.options.get("rangeColors")[e - 2];
                    return n && (a = this.calcHighlightColor(a, this.options)),
                        this.target.drawRect(0, 0, l - 1, this.canvasHeight - 1, a, a)
                },
                renderPerformance: function (e) {
                    let n = this.values[1]
                        , t = Math.round(this.canvasWidth * ((n - this.min) / this.range))
                        , l = this.options.get("performanceColor");
                    return e && (l = this.calcHighlightColor(l, this.options)),
                        this.target.drawRect(0, Math.round(this.canvasHeight * .3), t - 1, Math.round(this.canvasHeight * .4) - 1, l, l)
                },
                renderTarget: function (e) {
                    let n = this.values[0]
                        , t = Math.round(this.canvasWidth * ((n - this.min) / this.range) - this.options.get("targetWidth") / 2)
                        , l = Math.round(this.canvasHeight * .1)
                        , a = this.canvasHeight - l * 2
                        , o = this.options.get("targetColor");
                    return e && (o = this.calcHighlightColor(o, this.options)),
                        this.target.drawRect(t, l, this.options.get("targetWidth") - 1, a - 1, o, o)
                },
                render: function (e, n) {
                    this.init(e, n);
                    let t = this.values.length, l = this.target, a, o;
                    for (a = 2; a < t; a++)
                        o = this.renderRange(a).append(),
                            this.shapes[o.id] = "r" + a,
                            this.valueShapes["r" + a] = o.id;
                    this.values[1] !== null && (o = this.renderPerformance().append(),
                        this.shapes[o.id] = "p1",
                        this.valueShapes.p1 = o.id),
                        this.values[0] !== null && (o = this.renderTarget().append(),
                            this.shapes[o.id] = "t0",
                            this.valueShapes.t0 = o.id)
                }
            },
            pie: {
                type: "pie",
                init: function (e, n) {
                    let t = this.options
                        , l = e.mergedOptions.width
                        , a = e.mergedOptions.height;
                    this.canvasWidth = e.mergedOptions.width,
                        this.canvasHeight = e.mergedOptions.height;
                    let o = 0, s;
                    if (this.shapes = {},
                        this.valueShapes = {},
                        this.values = n = $.map(n, Number),
                        t.get("width") === "auto" && (this.width = this.height),
                        n.length > 0)
                        for (s = n.length; s--;)
                            o += n[s];
                    this.total = o,
                        this.radius = Math.floor(Math.min(this.canvasWidth, this.canvasHeight) / 2)
                },
                getRegion: function (e, n, t) {
                    let l = this.target.getShapeAt(e, n, t);
                    return l !== void 0 && this.shapes[l] !== void 0 ? this.shapes[l] : void 0
                },
                getCurrentRegionFields: function () {
                    let e = this.currentRegion;
                    return {
                        isNull: this.values[e] === void 0,
                        value: this.values[e],
                        percent: this.values[e] / this.total * 100,
                        color: this.options.get("sliceColors")[e % this.options.get("sliceColors").length],
                        offset: e
                    }
                },
                changeHighlight: function (e) {
                    let n = this.currentRegion
                        , t = this.renderSlice(n, e)
                        , l = this.valueShapes[n];
                    delete this.shapes[l],
                        this.target.replaceWithShape(l, t),
                        this.valueShapes[n] = t.id,
                        this.shapes[t.id] = n
                },
                renderSlice: function (e, n) {
                    let t = this.target, l = this.options, a = this.radius, o = l.get("borderWidth"), s = l.get("offset"), u = 2 * Math.PI, d = this.values, f = this.total, m = s ? 2 * Math.PI * (s / 360) : 0, g, y, v, k, b;
                    for (k = d.length,
                        v = 0; v < k; v++) {
                        if (g = m,
                            y = m,
                            f > 0 && (y = m + u * (d[v] / f)),
                            e === v)
                            return b = l.get("sliceColors")[v % l.get("sliceColors").length],
                                n && (b = this.calcHighlightColor(b, l)),
                                t.drawPieSlice(a, a, a - o, g, y, void 0, b);
                        m = y
                    }
                },
                render: function (e, n) {
                    this.init(e, n);
                    let t = this.target, l = this.values, a = this.options, o = this.radius, s = a.get("borderWidth"), u, d;
                    for (s && t.drawCircle(o, o, Math.floor(o - s / 2), a.get("borderColor"), void 0, s).append(),
                        d = l.length; d--;)
                        l[d] && (u = this.renderSlice(d).append(),
                            this.valueShapes[d] = u.id,
                            this.shapes[u.id] = d)
                }
            },
            box: {
                type: "box",
                init: function (e, n) {
                    let t = this.options
                        , l = e.mergedOptions.width
                        , a = e.mergedOptions.height;
                    this.canvasWidth = e.mergedOptions.width,
                        this.canvasHeight = e.mergedOptions.height,
                        this.values = $.map(n, Number),
                        this.width = t.get("width") === "auto" ? "4.0em" : l,
                        this.values.length || (this.disabled = 1)
                },
                getRegion: function () {
                    return 1
                },
                getCurrentRegionFields: function () {
                    let e = [{
                        field: "lq",
                        value: this.quartiles[0]
                    }, {
                        field: "med",
                        value: this.quartiles[1]
                    }, {
                        field: "uq",
                        value: this.quartiles[2]
                    }];
                    return this.loutlier !== void 0 && e.push({
                        field: "lo",
                        value: this.loutlier
                    }),
                        this.routlier !== void 0 && e.push({
                            field: "ro",
                            value: this.routlier
                        }),
                        this.lwhisker !== void 0 && e.push({
                            field: "lw",
                            value: this.lwhisker
                        }),
                        this.rwhisker !== void 0 && e.push({
                            field: "rw",
                            value: this.rwhisker
                        }),
                        e
                },
                render: function (e, n) {
                    this.init(e, n);
                    let t = this.target, l = this.values, a = l.length, o = this.options, s = this.canvasWidth, u = this.canvasHeight, d = o.get("chartRangeMin") === void 0 ? Math.min.apply(Math, l) : o.get("chartRangeMin"), f = o.get("chartRangeMax") === void 0 ? Math.max.apply(Math, l) : o.get("chartRangeMax"), m = 0, g, y, v, k, b, w, x, C, S, _, T;
                    if (o.get("raw"))
                        o.get("showOutliers") && l.length > 5 ? (y = l[0],
                            g = l[1],
                            k = l[2],
                            b = l[3],
                            w = l[4],
                            x = l[5],
                            C = l[6]) : (g = l[0],
                                k = l[1],
                                b = l[2],
                                w = l[3],
                                x = l[4]);
                    else if (l.sort(function (A, R) {
                        return A - R
                    }),
                        k = uc(l, 1),
                        b = uc(l, 2),
                        w = uc(l, 3),
                        v = w - k,
                        o.get("showOutliers")) {
                        for (g = x = void 0,
                            S = 0; S < a; S++)
                            g === void 0 && l[S] > k - v * o.get("outlierIQR") && (g = l[S]),
                                l[S] < w + v * o.get("outlierIQR") && (x = l[S]);
                        y = l[0],
                            C = l[a - 1]
                    } else
                        g = l[0],
                            x = l[a - 1];
                    this.quartiles = [k, b, w],
                        this.lwhisker = g,
                        this.rwhisker = x,
                        this.loutlier = y,
                        this.routlier = C,
                        T = s / (f - d + 1),
                        o.get("showOutliers") && (m = Math.ceil(o.get("spotRadius")),
                            s -= 2 * Math.ceil(o.get("spotRadius")),
                            T = s / (f - d + 1),
                            y < g && t.drawCircle((y - d) * T + m, u / 2, o.get("spotRadius"), o.get("outlierLineColor"), o.get("outlierFillColor")).append(),
                            C > x && t.drawCircle((C - d) * T + m, u / 2, o.get("spotRadius"), o.get("outlierLineColor"), o.get("outlierFillColor")).append()),
                        t.drawRect(Math.round((k - d) * T + m), Math.round(u * .1), Math.round((w - k) * T), Math.round(u * .8), o.get("boxLineColor"), o.get("boxFillColor")).append(),
                        t.drawLine(Math.round((g - d) * T + m), Math.round(u / 2), Math.round((k - d) * T + m), Math.round(u / 2), o.get("lineColor")).append(),
                        t.drawLine(Math.round((g - d) * T + m), Math.round(u / 4), Math.round((g - d) * T + m), Math.round(u - u / 4), o.get("whiskerColor")).append(),
                        t.drawLine(Math.round((x - d) * T + m), Math.round(u / 2), Math.round((w - d) * T + m), Math.round(u / 2), o.get("lineColor")).append(),
                        t.drawLine(Math.round((x - d) * T + m), Math.round(u / 4), Math.round((x - d) * T + m), Math.round(u - u / 4), o.get("whiskerColor")).append(),
                        t.drawLine(Math.round((b - d) * T + m), Math.round(u * .1), Math.round((b - d) * T + m), Math.round(u * .9), o.get("medianColor")).append(),
                        o.get("target") && (_ = Math.ceil(o.get("spotRadius")),
                            t.drawLine(Math.round((o.get("target") - d) * T + m), Math.round(u / 2 - _), Math.round((o.get("target") - d) * T + m), Math.round(u / 2 + _), o.get("targetColor")).append(),
                            t.drawLine(Math.round((o.get("target") - d) * T + m - _), Math.round(u / 2), Math.round((o.get("target") - d) * T + m + _), Math.round(u / 2), o.get("targetColor")).append())
                }
            },
            shapeCount: 0,
            shapes: {},
            shapeseq: [],
            lastShapeId: null,
            mergedOptions: null,
            init: function (e, n) {
                let t, l, a;
                n = n || {};
                let o = this;
                return l = this.defaultOption,
                    a = l.common,
                    t = l[n.type || a.type],
                    o.shapeCount = 0,
                    o.shapes = {},
                    o.shapeseq = [],
                    o.lastShapeId = null,
                    o.mergedOptions = $.extend({}, a, t, n),
                    o.mergedOptions.width = o.mergedOptions.width,
                    o.mergedOptions.height = o.mergedOptions.height,
                    o[o.mergedOptions.type].render(o, e),
                {
                    shapes: o.shapes,
                    shapeseq: o.shapeseq,
                    offsetX: o.mergedOptions.offsetX,
                    offsetY: o.mergedOptions.offsetY,
                    pixelWidth: o.mergedOptions.width,
                    pixelHeight: o.mergedOptions.height
                }
            },
            _getContext: function (e, n, t) {
                let l;
                return this.ctx != null ? l = this.ctx : l = $("#" + this._canvasID).get(0).getContext("2d"),
                    e !== void 0 && (l.strokeStyle = e),
                    l.lineWidth = t === void 0 ? 1 : t,
                    n !== void 0 && (l.fillStyle = n),
                    l
            },
            reset: function () {
                this._getContext().clearRect(0, 0, this.pixelWidth, this.pixelHeight),
                    this.shapes = {},
                    this.shapeseq = [],
                    this.currentTargetShapeId = void 0
            },
            _drawShape: function (e, n, t, l, a) {
                let o = this._getContext(t, l, a), s, u;
                for (o.beginPath(),
                    o.moveTo(n[0][0] + .5 + this.offsetX, n[0][1] + .5 + this.offsetY),
                    s = 1,
                    u = n.length; s < u; s++)
                    o.lineTo(n[s][0] + .5 + this.offsetX, n[s][1] + .5 + this.offsetY);
                t !== void 0 && o.stroke(),
                    l !== void 0 && o.fill(),
                    this.targetX !== void 0 && this.targetY !== void 0 && o.isPointInPath(this.targetX + this.offsetX, this.targetY + this.offsetY) && (this.currentTargetShapeId = e)
            },
            _drawCircle: function (e, n, t, l, a, o, s) {
                let u = this._getContext(a, o, s);
                u.beginPath(),
                    n += this.offsetX,
                    t += this.offsetY,
                    u.arc(n, t, l, 0, 2 * Math.PI, !1),
                    this.targetX !== void 0 && this.targetY !== void 0 && u.isPointInPath(this.targetX + this.offsetX, this.targetY + this.offsetY) && (this.currentTargetShapeId = e),
                    a !== void 0 && u.stroke(),
                    o !== void 0 && u.fill()
            },
            _drawPieSlice: function (e, n, t, l, a, o, s, u) {
                let d = this._getContext(s, u);
                n += this.offsetX,
                    t += this.offsetY,
                    d.beginPath(),
                    d.moveTo(n, t),
                    d.arc(n, t, l, a, o, !1),
                    d.lineTo(n, t),
                    d.closePath(),
                    s !== void 0 && d.stroke(),
                    u && d.fill(),
                    this.targetX !== void 0 && this.targetY !== void 0 && d.isPointInPath(this.targetX + this.offsetX, this.targetY + this.offsetY) && (this.currentTargetShapeId = e)
            },
            _drawRect: function (e, n, t, l, a, o, s) {
                return this._drawShape(e, [[n, t], [n + l, t], [n + l, t + a], [n, t + a], [n, t]], o, s)
            },
            appendShape: function (e) {
                return this.shapes[e.id] = e,
                    this.shapeseq.push(e.id),
                    this.lastShapeId = e.id,
                    e.id
            },
            replaceWithShape: function (e, n) {
                let t = this.shapeseq, l;
                for (this.shapes[n.id] = n,
                    l = t.length; l--;)
                    t[l] == e && (t[l] = n.id);
                delete this.shapes[e]
            },
            replaceWithShapes: function (e, n) {
                let t = this.shapeseq, l = {}, a, o, s;
                for (o = e.length; o--;)
                    l[e[o]] = !0;
                for (o = t.length; o--;)
                    a = t[o],
                        l[a] && (t.splice(o, 1),
                            delete this.shapes[a],
                            s = o);
                for (o = n.length; o--;)
                    t.splice(s, 0, n[o].id),
                        this.shapes[n[o].id] = n[o]
            },
            insertAfterShape: function (e, n) {
                let t = this.shapeseq, l;
                for (l = t.length; l--;)
                    if (t[l] === e) {
                        t.splice(l + 1, 0, n.id),
                            this.shapes[n.id] = n;
                        return
                    }
            },
            removeShapeId: function (e) {
                let n = this.shapeseq, t;
                for (t = n.length; t--;)
                    if (n[t] === e) {
                        n.splice(t, 1);
                        break
                    }
                delete this.shapes[e]
            },
            getShapeAt: function (e, n, t) {
                return this.targetX = n,
                    this.targetY = t,
                    this.render(),
                    this.currentTargetShapeId
            },
            _canvasID: "luckysheetTableContent",
            render: function (e, n, t, l, a, o, s, u) {
                s == null && (s = "luckysheetTableContent"),
                    this._canvasID = s,
                    u != null && (this.ctx = u);
                let d = e.length, f = this._getContext(), m, g, y;
                for (this.offsetX = t,
                    this.offsetY = l,
                    this.pixelWidth = a,
                    this.pixelHeight = o,
                    y = 0; y < d; y++)
                    m = e[y],
                        g = n[m],
                        this["_draw" + g.type].apply(this, g.args)
            },
            drawLine: function (e, n, t, l, a, o) {
                return this.drawShape([[e, n], [t, l]], a, o)
            },
            drawShape: function (e, n, t, l) {
                return this._genShape("Shape", [e, n, t, l])
            },
            drawCircle: function (e, n, t, l, a, o) {
                return this._genShape("Circle", [e, n, t, l, a, o])
            },
            drawPieSlice: function (e, n, t, l, a, o, s) {
                return this._genShape("PieSlice", [e, n, t, l, a, o, s])
            },
            drawRect: function (e, n, t, l, a, o) {
                return this._genShape("Rect", [e, n, t, l, a, o])
            },
            _genShape: function (e, n) {
                let t = this.shapeCount++;
                n.unshift(t);
                let l = {
                    id: t,
                    type: e,
                    args: n
                };
                return this.shapes[t] = l,
                    this.shapeseq.push(t),
                    this.lastShapeId = t,
                {
                    append: function () {
                        return l
                    },
                    get: function () {
                        return t
                    }
                }
            }
        },
            kf = {
                changeHighlight: function (e) {
                    let n = this.currentRegion, t = this.target, l = this.regionShapes[n], a;
                    l && (a = this.renderRegion(n, e),
                        $.isArray(a) || $.isArray(l) ? (t.replaceWithShapes(l, a),
                            this.regionShapes[n] = $.map(a, function (o) {
                                return o.id
                            })) : (t.replaceWithShape(l, a),
                                this.regionShapes[n] = a.id))
                },
                render: function (e, n) {
                    this.init(e, n);
                    let t = this.values, l = this.target, a = this.regionShapes, o, s, u, d;
                    for (u = t.length; u--;)
                        if (o = this.renderRegion(u),
                            o)
                            if ($.isArray(o)) {
                                for (s = [],
                                    d = o.length; d--;)
                                    o[d].append(),
                                        s.push(o[d].id);
                                a[u] = s
                            } else
                                o.append(),
                                    a[u] = o.id;
                        else
                            a[u] = null
                }
            },
            pp = {
                get: function (e) {
                    return Ir.mergedOptions[e]
                }
            },
            gp = {
                drawLine: function (e, n, t, l, a, o) {
                    return Ir.drawLine(e, n, t, l, a, o)
                },
                drawShape: function (e, n, t, l) {
                    return Ir.drawShape(e, n, t, l)
                },
                drawCircle: function (e, n, t, l, a, o) {
                    return Ir.drawCircle(e, n, t, l, a, o)
                },
                drawPieSlice: function (e, n, t, l, a, o, s) {
                    return Ir.drawPieSlice(e, n, t, l, a, o, s)
                },
                drawRect: function (e, n, t, l, a, o) {
                    return Ir.drawRect(e, n, t, l, a, o)
                }
            };
        for (let e in Ir)
            e in {
                line: null,
                bar: null,
                column: null,
                tristate: null,
                discrete: null,
                bullet: null,
                pie: null,
                box: null
            } && (Ir[e].options = pp,
                Ir[e].target = gp),
                e in {
                    bar: null,
                    column: null,
                    tristate: null,
                    discrete: null
                } && (Ir[e].changeHighlight = kf.changeHighlight,
                    Ir[e].render = kf.render);
        Kl = Ir
    }
    );

export { Kl, fc };
