import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { ft, jt, pl } from "./012-jt.js";
import { Fi, Vl } from "./061-Fi.js";
import { ht, xe } from "./099-ht.js";

    function Qo() {
        let e = ['<button class="btn btn-default luckysheet-model-confirm-btn">', "findIndex", "querySelector", "left", "height_move", "margin", ".luckysheet-print .luckysheet-model-confirm-btn", "column", "end", "area", "scrollTop", "17648ZKhGzp", "drawLine", "body", "3234684wgcwpf", "moveTo", "close", "find", "confirm", "beginPath", "luckysheetfile", "append", "current", "canvasList", "outerHeight", "querySelectorAll", "originHeight", "className", "vertical", "<canvas>", "px auto", "css", "2378260nuWBXU", `</p>
                <select class="luckysheet-print-select-area">
                    <option value="0" selected="selected">`, "src", "remove", "letter", "rh_height", "395647fjqpNx", "button", "flowdata", "currentTarget", `</option>
                </select>
                <p class="luckysheet-print-title">`, "left_move", "closePath", "appendChild", ".luckysheet-print-preview", "drawImage", "push", "value", `<div class="luckysheet-print-content">
                <p class="luckysheet-print-suggest">`, "luckysheet_select_save", "visibledatarow", "bottom", "hide", "lineTo", "off", "change.printArea", "luckysheet-print-break", "key", "lineWidth", "then", "law", "549ayPjDe", "horizontal", "padding", "sizeList", "createElement", "1309010fhvLqU", "all", "#luckysheet-print", "direction", "length", `</option>
                    <option value="1">`, "unshift", "visibledatacolumn", "breakPage", "#luckysheet-modal-dialog-mask", "1834752GqVmhu", "click.printConfirm", "selectArea", '</button><button class="btn btn-default luckysheet-model-close-btn">', "height", "strokeStyle", "getContext", "3NPsOkk", "images", "style", "7717654Duxrxy", "findValue", "min", "attr", `(21.6cm\xD735.6cm)</option>
                    <option value="8">`, "ceil", ".luckysheet-print-radio input", "onbeforeprint", "onload", "forEach", "div", "</button>", "default", "right", "devicePixelRatio", "index", "change.printSize", "canvas", "z-index:100003", "range", "handleImage", "width_move", "printBefore", "max", "luckysheet-print-canvas", "get", "size", "currentSheetIndex", "luckysheet-print", "change.printInput", "width", ".luckysheet-modal-dialog-content", "scrollLeft", "top", "stroke", "saveRange", "row"];
        return Qo = function () {
            return e
        }
            ,
            Qo()
    }
    function Kr(e, n) {
        let t = Qo();
        return Kr = function (l, a) {
            return l = l - 201,
                t[l]
        }
            ,
            Kr(e, n)
    }
    var zm, Om = lazyInit(() => {
        Ze();
        vt();
        ht();
        jt();
        Fi();
        (function (e, n) {
            let t = Kr
                , l = e();
            for (; [];)
                try {
                    if (-parseInt(t(286)) / 1 + -parseInt(t(316)) / 2 * (parseInt(t(208)) / 3) + -parseInt(t(201)) / 4 + parseInt(t(280)) / 5 + parseInt(t(262)) / 6 + parseInt(t(211)) / 7 + parseInt(t(259)) / 8 * (parseInt(t(311)) / 9) === n)
                        break;
                    l.push(l.shift())
                } catch (a) {
                    l.push(l.shift())
                }
        }
        )(Qo, 743014);
        zm = {
            selectArea: "0",
            direction: "0",
            size: "1",
            sizeList: [[29.7, 42], [21, 29.7], [14.8, 21], [25, 35.3], [17.6, 25], [21.6, 27.9], [27.9, 43.2], [21.6, 35.6], [18.4, 26.7]],
            padding: [20, 20, 20, 20],
            saveRange: null,
            canvasList: [],
            createDialog: function () {
                let e = Kr;
                $(e(325)).hide(),
                    $(e(318))[e(283)]();
                let n = getLocale()
                    , t = n.print
                    , l = n[e(287)]
                    , a = e(298) + t.suggest + `</p>
                <p class="luckysheet-print-title">` + t[e(230)] + e(281) + t[e(270)] + e(321) + t[e(257)] + e(290) + t[e(237)] + `</p>
                <select class="luckysheet-print-size">
                    <option value="0">A3(29.7cm\xD742.0cm)</option>
                    <option value="1" selected="selected">A4(21.0cm\xD729.7cm)</option>
                    <option value="2">A5(14.8cm\xD721.0cm)</option>
                    <option value="3">B4(25.0cm\xD735.3cm)</option>
                    <option value="4">B5(17.6cm\xD725.0cm)</option>
                    <option value="5">` + t[e(284)] + `(21.6cm\xD727.9cm)</option>
                    <option value="6">` + t.paper + `(27.9cm\xD743.2cm)</option>
                    <option value="7">` + t[e(310)] + e(215) + t.admin + `(18.4cm\xD726.7cm)</option>
                </select>
                <p class="luckysheet-print-title">` + t[e(319)] + `</p>
                <div class="luckysheet-print-radio">
                    <div><input value="0" name="print" type="radio" id="horizontal" checked/><label for="horizontal">` + t[e(312)] + `</label></div>
                    <div><input value="1" name="print" type="radio" id="vertical"/><label for="vertical">` + t[e(276)] + `</label></div>
                </div>
        </div>`;
                $(e(261))[e(269)](xe(ft, {
                    id: e(239),
                    addclass: e(239),
                    title: t.title,
                    content: a,
                    botton: e(248) + l[e(266)] + e(204) + l.close + e(222),
                    style: e(229),
                    close: l[e(264)]
                }));
                let o = $(e(318))[e(265)](e(242))[e(279)]("min-width", 350)[e(256)]()
                    , s = o[e(272)]()
                    , u = o.outerWidth()
                    , d = $(window).width()
                    , f = $(window)[e(205)]()
                    , m = $(document)[e(243)]()
                    , g = $(document)[e(258)]();
                $(e(318))[e(279)]({
                    left: (d + m - u) / 2,
                    top: (f + g - s) / 3
                }).show()
            },
            init: function () {
                let e = Kr
                    , n = this;
                this[e(203)] = "0",
                    this.direction = "0",
                    this.size = "1",
                    $(document)[e(304)](e(305)).on(e(305), ".luckysheet-print-select-area", function (t) {
                        let l = e;
                        n[l(203)] = t[l(289)][l(297)]
                    }),
                    $(document)[e(304)]("change.printSize").on(e(227), ".luckysheet-print-size", function (t) {
                        let l = e;
                        n[l(237)] = t[l(289)][l(297)]
                    }),
                    $(document).off(e(240)).on("change.printInput", e(217), function (t) {
                        let l = e;
                        n[l(319)] = t[l(289)][l(297)]
                    }),
                    $(document)[e(304)](e(202)).on("click.printConfirm", e(254), function () {
                        let t = e;
                        $("#luckysheet-print")[t(302)](),
                            Promise[t(317)](n[t(233)]())[t(309)](l => {
                                let a = t;
                                n[a(271)] = l,
                                    window.print()
                            }
                            )
                    }),
                    window[e(218)] = t => {
                        let l = e, a = this[l(246)][l(247)][0], o = this[l(246)].row[1], s = this[l(246)][l(255)][0], u = this[l(246)][l(255)][1], d, f;
                        a - 1 < 0 ? (d = 0,
                            f = store.visibledatarow[o]) : (d = store.visibledatarow[a - 1],
                                f = store[l(300)][o] - store.visibledatarow[a - 1]);
                        let m, g;
                        s - 1 < 0 ? (m = 0,
                            g = store[l(323)][u]) : (m = store[l(323)][s - 1],
                                g = store[l(323)][u] - store[l(323)][s - 1]),
                            this.drawCanvas(g, f, m, d)
                    }
                    ,
                    window.onafterprint = t => {
                        let l = e;
                        document[l(250)](l(294))[l(283)]()
                    }
            },
            printBefore() {
                let e = Kr, n = [], t = store[e(268)][e(265)](o => o[e(226)] == store[e(238)]), l = t[e(209)], a;
                if (store.luckysheet_select_save.length === 0 || this[e(203)] === "0") {
                    let o = store.flowdata[0][e(320)] - 1
                        , s = store[e(288)][e(320)] - 1;
                    a = {
                        row: [0, s],
                        column: [0, o],
                        left_move: 0,
                        top_move: 0,
                        width_move: t.ch_width,
                        height_move: t[e(285)]
                    }
                } else
                    store[e(299)][e(320)] === 1 ? a = store.luckysheet_select_save[0] : a = store[e(299)][store[e(299)][e(320)] - 1];
                this[e(246)] = a;
                for (let o in l) {
                    let s = l[o]
                        , u = new Image;
                    u[e(282)] = s[e(282)],
                        u[e(241)] = s.originWidth,
                        u[e(205)] = s[e(274)];
                    let d = document[e(315)](e(228));
                    d[e(241)] = s[e(223)][e(241)],
                        d[e(205)] = s[e(223)][e(205)];
                    let f = d[e(207)]("2d");
                    n[e(296)](new Promise((m, g) => {
                        let y = e;
                        u[y(219)] = () => {
                            let v = y;
                            f[v(295)](u, 0, 0, u.width, u[v(205)], 0, 0, d[v(241)], d[v(205)]),
                                m({
                                    key: o,
                                    canvas: d
                                })
                        }
                    }
                    ))
                }
                return n
            },
            handleImage(e, n) {
                let t = Kr
                    , l = store[t(268)][t(265)](g => g[t(226)] === store.currentSheetIndex)
                    , a = l[t(209)][n[t(307)]]
                    , o = {
                        top: a[t(223)][t(244)],
                        bottom: a[t(223)][t(244)] + a.default[t(205)],
                        left: a[t(223)][t(251)],
                        right: a.default.left + a[t(223)][t(241)]
                    }
                    , s = {
                        top: this[t(246)].top_move,
                        bottom: this[t(246)].top + this[t(246)][t(252)],
                        left: this[t(246)][t(291)],
                        right: this[t(246)].left + this[t(246)][t(232)]
                    };
                if (o.bottom < s[t(244)] || o[t(224)] < s.left || o[t(251)] > s[t(224)] || o[t(244)] > s.bottom)
                    return;
                let u, d, f, m;
                u = Math[t(234)](o.left, s[t(251)]),
                    f = Math[t(234)](o[t(244)], s[t(244)]),
                    d = Math[t(213)](o[t(224)], s.right),
                    m = Math.min(o[t(301)], s[t(301)]),
                    e[t(295)](n.canvas, u - o.left, f - o[t(244)], n[t(228)][t(241)] - u + o.left, n[t(228)][t(205)] - f + o[t(244)], u - s[t(251)], f - s[t(244)], n[t(228)].width - u + o.left, n[t(228)][t(205)] - f + o[t(244)])
            },
            drawCanvas(e, n, t, l) {
                let a = Kr
                    , o = this
                    , s = $(a(277))[a(214)]({
                        width: Math[a(216)](e * store[a(225)]),
                        height: Math[a(216)](n * store.devicePixelRatio)
                    })[a(279)]({
                        width: e,
                        height: n
                    });
                Vl(t, l, e, n, 1, 1, null, null, s);
                let u = s[a(236)](0);
                u.id = a(235);
                let d = s[a(236)](0)[a(207)]("2d");
                d[a(267)](),
                    d[a(263)](0, 0),
                    d[a(303)](0, store.devicePixelRatio * n),
                    d[a(308)] = store[a(225)] * 2,
                    d[a(206)] = pl.strokeStyle,
                    d[a(245)](),
                    d[a(292)](),
                    d.beginPath(),
                    d.moveTo(0, 0),
                    d.lineTo(store[a(225)] * e, 0),
                    d.lineWidth = store[a(225)] * 2,
                    d[a(206)] = pl.strokeStyle,
                    d[a(245)](),
                    d.closePath(),
                    o[a(271)][a(220)](f => {
                        o[a(231)](d, f)
                    }
                    ),
                    o[a(324)](u)
            },
            breakPage(e) {
                let n = Kr, t = this, l = store.devicePixelRatio * 96, a = t[n(314)][t[n(237)]][t[n(319)] === "0" ? 1 : 0] * l / 2.54 - 100, o = t[n(314)][t[n(237)]][t[n(319)] === "0" ? 0 : 1] * l / 2.54 - 150, s = a - t[n(313)][1] - t[n(313)][3], u = o - t[n(313)][0] - t.padding[2], d, f;
                if (t[n(203)] == "0")
                    d = [0, ...store[n(323)]],
                        f = [0, ...store[n(300)]];
                else {
                    let b = t.saveRange[n(255)][0]
                        , w = t[n(246)][n(255)][1] + 1;
                    d = [0];
                    let x = b > 0 ? store[n(323)][b - 1] : 0;
                    for (let T = b; T < w; T++)
                        d[n(296)](store[n(323)][T] - x);
                    let C = t[n(246)].row[0]
                        , S = t[n(246)][n(247)][1] + 1;
                    f = [0];
                    let _ = C > 0 ? store.visibledatarow[C - 1] : 0;
                    for (let T = C; T < S; T++)
                        f[n(296)](store[n(300)][T] - _)
                }
                let m = this[n(212)](0, d[n(320)] - 1, s, d);
                m[n(322)](0),
                    d[n(249)](b => b === m[m.length - 1]) !== d.length - 1 && m.push(d[d[n(320)] - 1]);
                let y = this[n(212)](0, f[n(320)] - 1, u, f);
                y[n(322)](0),
                    f.findIndex(b => b === y[y[n(320)] - 1]) !== f[n(320)] - 1 && y.push(f[f[n(320)] - 1]);
                let k = document[n(315)](n(221));
                k[n(275)] = "luckysheet-print-preview",
                    document[n(261)][n(293)](k);
                for (let b = 0; b < y[n(320)]; b++) {
                    if (b == 0)
                        continue;
                    let w = y[b] - y[b - 1];
                    for (let x = 0; x < m.length; x++) {
                        if (x == 0)
                            continue;
                        width = m[x] - m[x - 1];
                        let C = document.createElement(n(221));
                        C[n(275)] = n(306);
                        let S = document[n(315)](n(221));
                        S[n(275)] = "luckysheet-print-box";
                        let _ = document[n(315)](n(228));
                        _[n(241)] = width,
                            _[n(205)] = w,
                            _[n(210)][n(253)] = t[n(313)][0] + n(278);
                        let T = _[n(207)]("2d");
                        T[n(295)](e, m[x - 1], y[b - 1], width, w, 0, 0, width, w),
                            this[n(260)](T, 0, 0, store[n(225)] * width, 0),
                            this[n(260)](T, width, 0, width, store[n(225)] * w),
                            this[n(260)](T, 0, w, width, store[n(225)] * w),
                            this[n(260)](T, 0, 0, 0, store[n(225)] * w),
                            S[n(293)](_),
                            k[n(293)](S),
                            k[n(293)](C)
                    }
                    if (b === y[n(320)] - 1) {
                        let x = document[n(273)](".luckysheet-print-break");
                        x[x[n(320)] - 1][n(283)]()
                    }
                }
            },
            findValue(e, n, t, l) {
                let a = Kr
                    , o = []
                    , s = l[e];
                for (let u = e; u < n; u++)
                    if (l[u] - s > t) {
                        o = this[a(212)](u, n, t, l),
                            o[a(322)](l[u - 1]);
                        break
                    }
                return o
            },
            drawLine(e, n, t, l, a) {
                let o = Kr;
                e[o(267)](),
                    e[o(263)](n, t),
                    e[o(303)](l, a),
                    e.lineWidth = store.devicePixelRatio * 2,
                    e[o(206)] = pl.strokeStyle,
                    e[o(245)](),
                    e[o(292)]()
            }
        }
    }
    );

export { Om, zm };
