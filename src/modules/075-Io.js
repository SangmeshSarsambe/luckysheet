import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Mt, de } from "./003-Mt.js";
import { Et, sheetPosition, Ki, Xi, rangeToAddress } from "./013-Et.store-getters.js";
import { Qr, Sn } from "./014-Sn.store-setters.js";
import { lsDeepCopyArray, lsDeepCopyObject } from "./026-Kt.flowdata-control.js";
import { getDataBySelection, Oe, Yt } from "./030-Yt.js";
import { Xl, kt, nt, wt } from "./032-Xl.js";
import { Ea, Fa, an } from "./041-Ea.js";
import { $t, rr } from "./054-rr.js";
import { $f, If, kc } from "./071-If.js";
import { Li, getCellData } from "./074-Li.formula-runtime-helpers.js";
import { Ht } from "./078-Ht.formula-engine.js";
import { Ao, Do, Ro, ht } from "./099-ht.js";

    function Mf(e, n, t) {
        let l = e.data;
        Ao(Tp),
            Ro(Cp, null, function () {
                if (typeof ELEMENT !== "undefined" && ELEMENT.lang && ELEMENT.lang.en) {
                    ELEMENT.locale(ELEMENT.lang.en);
                }

                let a = new Vuex.Store;
                console.info("chartmix::", chartmix.default),
                    Vue.use(chartmix.default, {
                        store: a
                    });
                store.onWorkbookLoaded();
                let o = document.getElementsByTagName("body")[0];
                chartmix.default.initChart(o, store.lang),
                    $(".chartSetting").css({
                        top: "1px",
                        bottom: "1px",
                        position: "absolute",
                        right: "0px",
                        width: "350px",
                        background: "#fff",
                        border: "1px solid #E5E5E5",
                        "z-index": 1004,
                        "box-shadow": "0px 2px 4px rgba(0,0,0,0.2)",
                        "-webkit-box-shadow": "0px 2px 4px rgba(0,0,0,0.2)",
                        "-moz-box-shadow": "0px 2px 4px rgba(0,0,0,0.2)",
                        "-moz-user-select": "none",
                        "-khtml-user-select": "none",
                        "-webkit-user-select": "none",
                        "-ms-user-select": "none",
                        "user-select": "none",
                        "padding-left": "30px",
                        display: "none"
                    }),
                    store.createChart = chartmix.default.createChart,
                    store.highlightChart = chartmix.default.highlightChart,
                    store.deleteChart = chartmix.default.deleteChart,
                    store.resizeChart = chartmix.default.resizeChart,
                    store.changeChartRange = chartmix.default.changeChartRange,
                    store.changeChartCellData = chartmix.default.changeChartCellData,
                    store.getChartJson = chartmix.default.getChartJson,
                    store.chart_selection = Ip(),
                    store.chartparam.jfrefreshchartall = $p,
                    store.chartparam.changeChartCellData = chartmix.default.changeChartCellData,
                    store.chartparam.renderChart = chartmix.default.renderChart,
                    store.chartparam.getChartJson = chartmix.default.getChartJson,
                    store.chartparam.insertToStore = chartmix.default.insertToStore;
                for (let s = 0; s < l.length; s++)
                    Sp(l[s].chart, t);
                for (let s = 0; s < l.length; s++)
                    l[s].status == "1" && Ic(l[s].index);
                Do(store.asyncLoad, "chart")
            })
    }
    function Sp(e, n) {
        if (e != null)
            for (let t = 0; t < e.length; t++) {
                let l = e[t];
                n && store.chartparam.insertToStore({
                    chart_id: l.chart_id,
                    chartOptions: l.chartOptions
                });
                let a = l.chart_id, o = a + "_c", s = '<div id="${id}"class="luckysheet-modal-dialog luckysheet-modal-dialog-chart ${addclass}"tabindex="0"role="dialog"aria-labelledby=":41e"dir="ltr"><div class="luckysheet-modal-dialog-resize"><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-lt"data-type="lt"></div><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-mt"data-type="mt"></div><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-lm"data-type="lm"></div><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-rm"data-type="rm"></div><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-rt"data-type="rt"></div><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-lb"data-type="lb"></div><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-mb"data-type="mb"></div><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-rb"data-type="rb"></div></div><div class="luckysheet-modal-dialog-controll"><span class="luckysheet-modal-controll-btn luckysheet-modal-controll-update"role="button"tabindex="0"aria-label="\u4FEE\u6539\u56FE\u8868"title="Modify chart"><i class="fa fa-pencil"aria-hidden="true"></i></span><span class="luckysheet-modal-controll-btn luckysheet-modal-controll-max"role="butluckysheet_chartIns_indexton"tabindex="0"aria-label="\u6700\u5927\u5316"title="Maximize"><i class="fa fa-window-maximize"aria-hidden="true"></i></span><span class="luckysheet-modal-controll-btn luckysheet-modal-controll-del"role="button"tabindex="0"aria-label="\u5220\u9664"title="Delete"><i class="fa fa-trash"aria-hidden="true"></i></span></div><div class="luckysheet-modal-dialog-content">${content}</div></div>', u;
                if ($(`.luckysheet-cell-main #${o}`).length === 0 && (u = $(kc(s, {
                    id: o,
                    addclass: "luckysheet-data-visualization-chart",
                    title: "Generate chart",
                    content: ""
                })).appendTo($(".luckysheet-cell-main"))),
                    !u)
                    return;
                Ff(u),
                    $(`#${o}`).children(".luckysheet-modal-dialog-content")[0].id = a;
                let d = document.getElementById(o), f;
                f = store.chartparam.getChartJson(l.chart_id),
                    store.chartparam.renderChart({
                        chart_id: l.chart_id,
                        chartOptions: f
                    }),
                    store.currentChart = f,
                    Ga(a),
                    $(`#${a}_c .luckysheet-modal-controll-del`).click(function (k) {
                        Ef(a)
                    }),
                    $(`#${a}_c .luckysheet-modal-controll-update`).click(function (k) {
                        Lf()
                    }),
                    $(`#${a}_c`).mouseup(function (k) {
                        let b = $(this).css("width")
                            , w = $(this).css("height")
                            , x = $(this).css("top")
                            , C = $(this).css("left")
                            , S = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
                        S.chart || (S.chart = []),
                            S.chart.forEach(_ => {
                                _.chart_id === a && (_.width = parseFloat(b),
                                    _.height = parseFloat(w),
                                    _.left = parseFloat(C),
                                    _.top = parseFloat(x))
                            }
                            )
                    }),
                    u.children(".luckysheet-modal-dialog-content").mousedown(function (k) {
                        store.chartparam.luckysheetCurrentChartMaxState || Ga(a),
                            k.stopPropagation()
                    }),
                    u.mousedown(function (k) {
                        if (!store.chartparam.luckysheetCurrentChartMaxState) {
                            Ga(a),
                                Qr(!0),
                                !$(k.target).is(".luckysheet-modal-dialog-controll") && !$(k.target).is(".luckysheet-modal-controll-btn") && !$(k.target).is("i") && (store.chartparam.luckysheetCurrentChartMoveTimeout = setTimeout(function () {
                                    store.chartparam.luckysheetCurrentChartMove = !0
                                }, 100));
                            var b = store.chartparam.luckysheetCurrentChartMoveObj.offset()
                                , w = store.chartparam.luckysheetCurrentChartMoveObj.position();
                            store.chartparam.luckysheetCurrentChartMoveXy = [k.pageX - b.left, k.pageY - b.top, w.left, w.top, $("#luckysheet-scrollbar-x").scrollLeft(), $("#luckysheet-scrollbar-y").scrollTop()],
                                store.chartparam.luckysheetCurrentChartMoveWinH = $("#luckysheet-cell-main")[0].scrollHeight,
                                store.chartparam.luckysheetCurrentChartMoveWinW = $("#luckysheet-cell-main")[0].scrollWidth,
                                !$(k.target).hasClass("luckysheet-mousedown-cancel") && $(k.target).filter("[class*='sp-palette']").length == 0 && $(k.target).filter("[class*='sp-thumb']").length == 0 && $(k.target).filter("[class*='sp-']").length == 0 && ($("#luckysheet-rightclick-menu").hide(),
                                    $("#luckysheet-cols-h-hover").hide(),
                                    $("#luckysheet-cols-menu-btn").hide(),
                                    $("#luckysheet-rightclick-menu").hide(),
                                    $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu, #luckysheet-user-menu").hide(),
                                    $("body > .luckysheet-filter-menu, body > .luckysheet-filter-submenu, body > .luckysheet-cols-menu").hide()),
                                k.stopPropagation()
                        }
                    }).find(".luckysheet-modal-dialog-resize-item").mousedown(function (k) {
                        if (store.chartparam.luckysheetCurrentChartActive) {
                            store.chartparam.luckysheetCurrentChartResize = $(this).data("type");
                            var b = nt(k.pageX, k.pageY)
                                , w = $("#luckysheet-scrollbar-x").scrollLeft()
                                , x = $("#luckysheet-scrollbar-y").scrollTop()
                                , C = b[0] + w
                                , S = b[1] + x
                                , _ = store.chartparam.luckysheetCurrentChartResizeObj.position();
                            store.chartparam.luckysheetCurrentChartResizeXy = [C, S, u.width(), u.height(), _.left + w, _.top + x, w, x],
                                store.chartparam.luckysheetCurrentChartResizeWinH = $("#luckysheet-cell-main")[0].scrollHeight,
                                store.chartparam.luckysheetCurrentChartResizeWinW = $("#luckysheet-cell-main")[0].scrollWidth,
                                store.chartparam.luckysheetCurrentChart = a,
                                k.stopPropagation()
                        }
                    });
                let m = l.width
                    , g = l.height
                    , y = l.left
                    , v = l.top;
                d.style.width = m + "px",
                    d.style.height = g + "px",
                    d.style.position = "absolute",
                    d.style.background = "#fff",
                    d.style.left = y + "px",
                    d.style.top = v + "px",
                    d.style.zIndex = store.zIndex ? store.zIndex : 15,
                    store.zIndex++
            }
    }
    function $p(e, n, t, l, a) {
        let o = store.luckysheetfile.find(u => u.index == store.currentSheetIndex)
            , s = o.chart;
        s && s.forEach(u => {
            var d = getCellData(o.name + "!" + u.chartOptions.rangeTxt);
            if (typeof d == "object" && d.length != 0 && d.data.length != null) {
                var f = d.data;
                store.chartparam.changeChartCellData(u.chart_id, f)
            }
        }
        )
    }
    function Ip() {
        return {
            create: function () {
                var e = store.currentChart;
                if (e.rangeArray.length > 1)
                    return;
                $("#luckysheet-chart-rangeShow").empty(),
                    $("#luckysheet-cell-selected-boxs").hide(),
                    $("#luckysheet-cell-selected-focus").hide(),
                    $("#luckysheet-rows-h-selected").empty(),
                    $("#luckysheet-cols-h-selected").empty(),
                    $("#luckysheet-row-count-show").hide(),
                    $("#luckysheet-column-count-show").hide();
                var n = e.rangeArray[0].row[0]
                    , t = e.rangeArray[0].column[0]
                    , l = e.rangeSplitArray
                    , a = e.rangeRowCheck;
                if (a.exits)
                    var o = f("rowtitle", l.rowtitle.row[0] + n, l.rowtitle.row[1] + n, l.rowtitle.column[0] + t, l.rowtitle.column[1] + t);
                else
                    var o = "";
                var s = e.rangeColCheck;
                if (s.exits)
                    var u = f("coltitle", l.coltitle.row[0] + n, l.coltitle.row[1] + n, l.coltitle.column[0] + t, l.coltitle.column[1] + t);
                else
                    var u = "";
                var d = f("content", l.content.row[0] + n, l.content.row[1] + n, l.content.column[0] + t, l.content.column[1] + t);
                $("#luckysheet-chart-rangeShow").append(o + u + d);
                function f(m, g, y, v, k) {
                    var b = Xi()
                        , w = Ki()
                        , x = b[y]
                        , C = g - 1 == -1 ? 0 : b[g - 1]
                        , S = w[k]
                        , _ = v - 1 == -1 ? 0 : w[v - 1];
                    if (m == "rowtitle")
                        var T = "#C65151";
                    if (m == "coltitle")
                        var T = "#9667C0";
                    if (m == "content")
                        var T = "#4970D1";
                    var A = '<div id="luckysheet-chart-rangeShow-' + m + '" style="left: ' + _ + "px;width: " + (S - _ - 1) + "px;top: " + C + "px;height: " + (x - C - 1) + 'px;border: none;margin: 0;position: absolute;z-index: 14;"><div class="luckysheet-chart-rangeShow-move" data-type="top" style="height: 2px;border-top: 2px solid #fff;border-bottom: 2px solid #fff;background: ' + T + ';position: absolute;left: 0;right: 0;top: -2px;z-index: 18;opacity: 0.9;cursor: move;"></div><div class="luckysheet-chart-rangeShow-move" data-type="right" style="width: 2px;border-left: 2px solid #fff;border-right: 2px solid #fff;background: ' + T + ';position: absolute;top: 0;bottom: 0;right: -2px;z-index: 18;opacity: 0.9;cursor: move;"></div><div class="luckysheet-chart-rangeShow-move" data-type="bottom" style="height: 2px;border-top: 2px solid #fff;border-bottom: 2px solid #fff;background: ' + T + ';position: absolute;left: 0;right: 0;bottom: -2px;z-index: 18;opacity: 0.9;cursor: move;"></div><div class="luckysheet-chart-rangeShow-move" data-type="left" style="width: 2px;border-left: 2px solid #fff;border-right: 2px solid #fff;background: ' + T + ';position: absolute;top: 0;bottom: 0;left: -2px;z-index: 18;opacity: 0.9;cursor: move;"></div><div style="border: 2px solid #85c0fc;background: ' + T + ';position: absolute;top: 0;right: 0;bottom: 0;left: 0;z-index: 15;opacity: 0.1;"></div><div class="luckysheet-chart-rangeShow-resize" data-type="lt" style="width: 6px;height: 6px;border: 1px solid #fff;background: ' + T + ';position: absolute;left: -3px;top: -3px;z-index: 19;cursor: se-resize;"></div><div class="luckysheet-chart-rangeShow-resize" data-type="rt" style="width: 6px;height: 6px;border: 1px solid #fff;background: ' + T + ';position: absolute;right: -3px;top: -3px;z-index: 19;cursor: ne-resize;"></div><div class="luckysheet-chart-rangeShow-resize" data-type="lb" style="width: 6px;height: 6px;border: 1px solid #fff;background: ' + T + ';position: absolute;left: -3px;bottom: -3px;z-index: 19;cursor: ne-resize;"></div><div class="luckysheet-chart-rangeShow-resize" data-type="rb" style="width: 6px;height: 6px;border: 1px solid #fff;background: ' + T + ';position: absolute;right: -3px;bottom: -3px;z-index: 19;cursor: se-resize;"></div></div>';
                    return A
                }
            },
            rangeMove: !1,
            rangeMovexy: null,
            rangeMoveIndex: null,
            rangeMoveObj: null,
            rangeMoveDraging: function (e, n, t) {
                var l = store.currentChart
                    , a = l.rangeArray[0].row[0]
                    , o = l.rangeArray[0].column[0]
                    , s = l.rangeRowCheck
                    , u = l.rangeColCheck
                    , d = l.rangeSplitArray
                    , f = nt(e.pageX, e.pageY)
                    , m = $("#luckysheet-cell-main").scrollLeft()
                    , g = $("#luckysheet-cell-main").scrollTop()
                    , y = f[0] + m
                    , v = f[1] + g
                    , k = $(window).height() + g - n - t
                    , b = $(window).width() + m
                    , w = Af(v)
                    , x = w[2]
                    , C = Df(y)
                    , S = C[2]
                    , _ = Xi()
                    , T = Ki()
                    , A = store.chart_selection.rangeMoveObj.attr("id");
                if (A == "luckysheet-chart-rangeShow-content") {
                    var R = store.chart_selection.rangeMoveIndex[0] - store.chart_selection.rangeMovexy[0] + x;
                    s.exits ? (R < a + s.range[1] + 1 || v < 0) && (R = a + s.range[1] + 1) : (R < 0 || v < 0) && (R = 0);
                    var I = d.content.row[1] - d.content.row[0] + R;
                    (I >= _.length - 1 || v > k) && (R = _.length - 1 - d.content.row[1] + d.content.row[0],
                        I = _.length - 1);
                    var F = store.chart_selection.rangeMoveIndex[1] - store.chart_selection.rangeMovexy[1] + S;
                    u.exits ? (F < o + u.range[1] + 1 || y < 0) && (F = o + u.range[1] + 1) : (F < 0 || y < 0) && (F = 0);
                    var N = d.content.column[1] - d.content.column[0] + F;
                    (N >= T.length - 1 || y > b) && (F = T.length - 1 - d.content.column[1] + d.content.column[0],
                        N = T.length - 1),
                        s.exits && u.exits ? (l.rangeArray = [{
                            row: [a, I],
                            column: [o, N]
                        }],
                            l.rangeSplitArray.range = {
                                row: [a, I],
                                column: [o, N]
                            },
                            l.rangeSplitArray.content = {
                                row: [R - a, I - a],
                                column: [F - o, N - o]
                            },
                            l.rangeSplitArray.rowtitle = {
                                row: l.rangeSplitArray.rowtitle.row,
                                column: [F - o, N - o]
                            },
                            l.rangeSplitArray.coltitle = {
                                row: [R - a, I - a],
                                column: l.rangeSplitArray.coltitle.column
                            }) : s.exits ? (l.rangeArray = [{
                                row: [a, I],
                                column: [F, N]
                            }],
                                l.rangeSplitArray.range = {
                                    row: [a, I],
                                    column: [F, N]
                                },
                                l.rangeSplitArray.content = {
                                    row: [R - a, I - a],
                                    column: l.rangeSplitArray.content.column
                                }) : u.exits ? (l.rangeArray = [{
                                    row: [R, I],
                                    column: [o, N]
                                }],
                                    l.rangeSplitArray.range = {
                                        row: [R, I],
                                        column: [o, N]
                                    },
                                    l.rangeSplitArray.content = {
                                        row: l.rangeSplitArray.content.row,
                                        column: [F - o, N - o]
                                    }) : (l.rangeArray = [{
                                        row: [R, I],
                                        column: [F, N]
                                    }],
                                        l.rangeSplitArray.range = {
                                            row: [R, I],
                                            column: [F, N]
                                        })
                } else if (A == "luckysheet-chart-rangeShow-rowtitle") {
                    var F = store.chart_selection.rangeMoveIndex[1] - store.chart_selection.rangeMovexy[1] + S;
                    u.exits ? (F < o + u.range[1] + 1 || y < 0) && (F = o + u.range[1] + 1) : (F < 0 || y < 0) && (F = 0);
                    var N = d.rowtitle.column[1] - d.rowtitle.column[0] + F;
                    (N >= T.length - 1 || y > b) && (F = T.length - 1 - d.rowtitle.column[1] + d.rowtitle.column[0],
                        N = T.length - 1),
                        u.exits ? (l.rangeArray = [{
                            row: l.rangeArray[0].row,
                            column: [o, N]
                        }],
                            l.rangeSplitArray.range = {
                                row: l.rangeArray[0].row,
                                column: [o, N]
                            },
                            l.rangeSplitArray.rowtitle = {
                                row: l.rangeSplitArray.rowtitle.row,
                                column: [F - o, N - o]
                            },
                            l.rangeSplitArray.content = {
                                row: l.rangeSplitArray.content.row,
                                column: [F - o, N - o]
                            }) : (l.rangeArray = [{
                                row: l.rangeArray[0].row,
                                column: [F, N]
                            }],
                                l.rangeSplitArray.range = {
                                    row: l.rangeArray[0].row,
                                    column: [F, N]
                                })
                } else if (A == "luckysheet-chart-rangeShow-coltitle") {
                    var R = store.chart_selection.rangeMoveIndex[0] - store.chart_selection.rangeMovexy[0] + x;
                    s.exits ? (R < a + s.range[1] + 1 || v < 0) && (R = a + s.range[1] + 1) : (R < 0 || v < 0) && (R = 0);
                    var I = d.coltitle.row[1] - d.coltitle.row[0] + R;
                    (I >= _.length - 1 || v > k) && (R = _.length - 1 - d.coltitle.row[1] + d.coltitle.row[0],
                        I = _.length - 1),
                        s.exits ? (l.rangeArray = [{
                            row: [a, I],
                            column: l.rangeArray[0].column
                        }],
                            l.rangeSplitArray.range = {
                                row: [a, I],
                                column: l.rangeArray[0].column
                            },
                            l.rangeSplitArray.coltitle = {
                                row: [R - a, I - a],
                                column: l.rangeSplitArray.coltitle.column
                            },
                            l.rangeSplitArray.content = {
                                row: [R - a, I - a],
                                column: l.rangeSplitArray.content.column
                            }) : (l.rangeArray = [{
                                row: [R, I],
                                column: l.rangeArray[0].column
                            }],
                                l.rangeSplitArray.range = {
                                    row: [R, I],
                                    column: l.rangeArray[0].column
                                })
                }
                store.chart_selection.create()
            },
            rangeMoveDragged: function () {
                store.chart_selection.rangeMove = !1;
                var e = store.currentChart;
                e.rangeTxt = rangeToAddress(store.currentSheetIndex, e.rangeArray[0], store.currentSheetIndex),
                    e.chartData = getDataBySelection(e.rangeArray[0], store.currentSheetIndex),
                    store.changeChartRange(e.chart_id, e.chartData, e.rangeArray, e.rangeTxt)
            },
            rangeResize: !1,
            rangeResizexy: null,
            rangeResizeIndex: null,
            rangeResizeObj: null,
            rangeResizeDraging: function (e, n, t) {
                var l = store.currentChart
                    , a = l.rangeArray[0].row[0]
                    , o = l.rangeArray[0].column[0]
                    , s = l.rangeRowCheck
                    , u = l.rangeColCheck
                    , d = l.rangeSplitArray
                    , f = nt(e.pageX, e.pageY)
                    , m = $("#luckysheet-cell-main").scrollLeft()
                    , g = $("#luckysheet-cell-main").scrollTop()
                    , y = f[0] + m
                    , v = f[1] + g
                    , k = $(window).height() + g - n - t
                    , b = $(window).width() + m
                    , w = Af(v)
                    , x = w[2]
                    , C = Df(y)
                    , S = C[2]
                    , _ = Xi()
                    , T = Ki()
                    , A = store.chart_selection.rangeResizeObj.attr("id");
                if (A == "luckysheet-chart-rangeShow-content") {
                    var R, I, F, N;
                    if (store.chart_selection.rangeResize == "lt" ? (R = store.chart_selection.rangeResizeIndex.row[0],
                        F = store.chart_selection.rangeResizeIndex.column[0],
                        I = store.chart_selection.rangeResizeIndex.row[1],
                        N = store.chart_selection.rangeResizeIndex.column[1]) : store.chart_selection.rangeResize == "lb" ? (R = store.chart_selection.rangeResizeIndex.row[1],
                            F = store.chart_selection.rangeResizeIndex.column[0],
                            I = store.chart_selection.rangeResizeIndex.row[0],
                            N = store.chart_selection.rangeResizeIndex.column[1]) : store.chart_selection.rangeResize == "rt" ? (R = store.chart_selection.rangeResizeIndex.row[0],
                                F = store.chart_selection.rangeResizeIndex.column[1],
                                I = store.chart_selection.rangeResizeIndex.row[1],
                                N = store.chart_selection.rangeResizeIndex.column[0]) : store.chart_selection.rangeResize == "rb" && (R = store.chart_selection.rangeResizeIndex.row[1],
                                    F = store.chart_selection.rangeResizeIndex.column[1],
                                    I = store.chart_selection.rangeResizeIndex.row[0],
                                    N = store.chart_selection.rangeResizeIndex.column[0]),
                        s.exits) {
                        var D = R - store.chart_selection.rangeResizexy[0] + x;
                        D < a + s.range[1] + 1 || v < 0 ? D = a + s.range[1] + 1 : (D >= _.length - 1 || v > k) && (D = _.length - 1)
                    } else {
                        var D = a - store.chart_selection.rangeResizexy[0] + x;
                        D < 0 || v < 0 ? D = 0 : (D >= _.length - 1 || v > k) && (D = _.length - 1)
                    }
                    if (u.exits) {
                        var E = F - store.chart_selection.rangeResizexy[1] + S;
                        E < o + u.range[1] + 1 || y < 0 ? E = o + u.range[1] + 1 : (E >= T.length - 1 || y > b) && (E = T.length - 1)
                    } else {
                        var E = o - store.chart_selection.rangeResizexy[1] + S;
                        E < 0 || y < 0 ? E = 0 : (E >= T.length - 1 || y > b) && (E = T.length - 1)
                    }
                    var P, z, O, V;
                    D > I ? (P = I,
                        z = D) : (P = D,
                            z = I),
                        E > N ? (O = N,
                            V = E) : (O = E,
                                V = N),
                        !s.exits && !u.exits ? (l.rangeArray = [{
                            row: [P, z],
                            column: [O, V]
                        }],
                            l.rangeSplitArray.range = {
                                row: [P, z],
                                column: [O, V]
                            }) : (l.rangeArray = [{
                                row: [a, z],
                                column: [o, V]
                            }],
                                l.rangeSplitArray.range = {
                                    row: [a, z],
                                    column: [o, V]
                                },
                                l.rangeSplitArray.content = {
                                    row: [P - a, z - a],
                                    column: [O - o, V - o]
                                },
                                s.exits && (l.rangeSplitArray.rowtitle = {
                                    row: l.rangeSplitArray.rowtitle.row,
                                    column: [O - o, V - o]
                                }),
                                u.exits && (l.rangeSplitArray.coltitle = {
                                    row: [P - a, z - a],
                                    column: l.rangeSplitArray.coltitle.column
                                }))
                } else if (A == "luckysheet-chart-rangeShow-rowtitle") {
                    var F, N;
                    if (store.chart_selection.rangeResize == "lt" || store.chart_selection.rangeResize == "lb" ? (F = store.chart_selection.rangeResizeIndex.column[0],
                        N = store.chart_selection.rangeResizeIndex.column[1]) : (store.chart_selection.rangeResize == "rt" || store.chart_selection.rangeResize == "rb") && (F = store.chart_selection.rangeResizeIndex.column[1],
                            N = store.chart_selection.rangeResizeIndex.column[0]),
                        u.exits) {
                        var E = F - store.chart_selection.rangeResizexy[1] + S;
                        E < o + u.range[1] + 1 || y < 0 ? E = o + u.range[1] + 1 : (E >= T.length - 1 || y > b) && (E = T.length - 1)
                    } else {
                        var E = o - store.chart_selection.rangeResizexy[1] + S;
                        E < 0 || y < 0 ? E = 0 : (E >= T.length - 1 || y > b) && (E = T.length - 1)
                    }
                    var O, V;
                    E > N ? (O = N,
                        V = E) : (O = E,
                            V = N),
                        u.exits ? (l.rangeArray = [{
                            row: l.rangeArray[0].row,
                            column: [o, V]
                        }],
                            l.rangeSplitArray.range = {
                                row: l.rangeArray[0].row,
                                column: [o, V]
                            },
                            l.rangeSplitArray.rowtitle = {
                                row: l.rangeSplitArray.rowtitle.row,
                                column: [O - o, V - o]
                            },
                            l.rangeSplitArray.content = {
                                row: l.rangeSplitArray.content.row,
                                column: [O - o, V - o]
                            }) : (l.rangeArray = [{
                                row: l.rangeArray[0].row,
                                column: [O, V]
                            }],
                                l.rangeSplitArray.range = {
                                    row: l.rangeArray[0].row,
                                    column: [O, V]
                                })
                } else if (A == "luckysheet-chart-rangeShow-coltitle") {
                    var R, I;
                    if (store.chart_selection.rangeResize == "lt" || store.chart_selection.rangeResize == "rt" ? (R = store.chart_selection.rangeResizeIndex.row[0],
                        I = store.chart_selection.rangeResizeIndex.row[1]) : (store.chart_selection.rangeResize == "lb" || store.chart_selection.rangeResize == "rb") && (R = store.chart_selection.rangeResizeIndex.row[1],
                            I = store.chart_selection.rangeResizeIndex.row[0]),
                        s.exits) {
                        var D = R - store.chart_selection.rangeResizexy[0] + x;
                        D < a + s.range[1] + 1 || v < 0 ? D = a + s.range[1] + 1 : (D >= _.length - 1 || v > k) && (D = _.length - 1)
                    } else {
                        var D = a - store.chart_selection.rangeResizexy[0] + x;
                        D < 0 || v < 0 ? D = 0 : (D >= _.length - 1 || v > k) && (D = _.length - 1)
                    }
                    var P, z;
                    D > I ? (P = I,
                        z = D) : (P = D,
                            z = I),
                        s.exits ? (l.rangeArray = [{
                            row: [a, z],
                            column: l.rangeArray[0].column
                        }],
                            l.rangeSplitArray.range = {
                                row: [a, z],
                                column: l.rangeArray[0].column
                            },
                            l.rangeSplitArray.coltitle = {
                                row: [P - a, z - a],
                                column: l.rangeSplitArray.coltitle.column
                            },
                            l.rangeSplitArray.content = {
                                row: [P - a, z - a],
                                column: l.rangeSplitArray.content.column
                            }) : (l.rangeArray = [{
                                row: [P, z],
                                column: l.rangeArray[0].column
                            }],
                                l.rangeSplitArray.range = {
                                    row: [P, z],
                                    column: l.rangeArray[0].column
                                })
                }
                store.chart_selection.create()
            },
            rangeResizeDragged: function () {
                store.chart_selection.rangeResize = null;
                var e = store.currentChart;
                e.rangeTxt = rangeToAddress(store.currentSheetIndex, e.rangeArray[0], store.currentSheetIndex),
                    e.chartData = getDataBySelection(e.rangeArray[0], store.currentSheetIndex),
                    store.changeChartRange(e.chart_id, e.chartData, e.rangeArray, e.rangeTxt)
            }
        }
    }
    function Sc(e, n, t, l) {
        var a = luckysheet.getluckysheet_select_save();
        a.length == 1 && a[0].row[0] == a[0].row[1] && a[0].column[0] == a[0].column[1] && (an("right", "rangeOfSelect"),
            an("down", "rangeOfSelect"),
            a = luckysheet.getluckysheet_select_save());
        for (var o = -1, s = a[0].row[1] - a[0].row[0], u = a[0].row[0]; u <= a[0].row[1]; u++) {
            for (var d = a[0].column[0]; d <= a[0].column[1]; d++) {
                var f = Oe(u, d, luckysheet.flowdata());
                if (f != null && f.toString().length > 0) {
                    o = u;
                    break
                }
            }
            if (o !== -1)
                break
        }
        o == -1 && (o = 0),
            a[0].row = [o, o],
            a[0].row_focus = o,
            luckysheet.setluckysheet_select_save(a),
            store.luckysheet_shiftpositon = lsDeepCopyObject(a[0]),
            Fa("down", "range", !1, s),
            a = luckysheet.getluckysheet_select_save();
        for (var m = -1, g = a[0].column[1] - a[0].column[0], d = a[0].column[0]; d <= a[0].column[1]; d++) {
            for (var u = a[0].row[0]; u <= a[0].row[1]; u++) {
                var f = Oe(u, d, luckysheet.flowdata());
                if (f != null && f.toString().length > 0) {
                    m = d;
                    break
                }
            }
            if (m !== -1)
                break
        }
        m == -1 && (m = 0),
            a[0].column = [m, m],
            a[0].column_focus = m,
            luckysheet.setluckysheet_select_save(a),
            store.luckysheet_shiftpositon = lsDeepCopyObject(a[0]),
            Fa("right", "range", !1, g),
            a = luckysheet.getluckysheet_select_save();
        var y = lsDeepCopyArray(a)
            , v = rangeToAddress(store.currentSheetIndex, y[0], store.currentSheetIndex);
        let k = getDataBySelection();
        console.dir(k);
        let b = $f("chart")
            , w = b + "_c"
            , x = '<div id="${id}"class="luckysheet-modal-dialog luckysheet-modal-dialog-chart ${addclass}"tabindex="0"role="dialog"aria-labelledby=":41e"dir="ltr"><div class="luckysheet-modal-dialog-resize"><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-lt"data-type="lt"></div><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-mt"data-type="mt"></div><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-lm"data-type="lm"></div><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-rm"data-type="rm"></div><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-rt"data-type="rt"></div><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-lb"data-type="lb"></div><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-mb"data-type="mb"></div><div class="luckysheet-modal-dialog-resize-item luckysheet-modal-dialog-resize-item-rb"data-type="rb"></div></div><div class="luckysheet-modal-dialog-controll"><span class="luckysheet-modal-controll-btn luckysheet-modal-controll-update"role="button"tabindex="0"aria-label="\u4FEE\u6539\u56FE\u8868"title="Modify chart"><i class="fa fa-pencil"aria-hidden="true"></i></span><span class="luckysheet-modal-controll-btn luckysheet-modal-controll-max"role="butluckysheet_chartIns_indexton"tabindex="0"aria-label="\u6700\u5927\u5316"title="Maximize"><i class="fa fa-window-maximize"aria-hidden="true"></i></span><span class="luckysheet-modal-controll-btn luckysheet-modal-controll-del"role="button"tabindex="0"aria-label="\u5220\u9664"title="Delete"><i class="fa fa-trash"aria-hidden="true"></i></span></div><div class="luckysheet-modal-dialog-content">${content}</div></div>'
            , C = $(kc(x, {
                id: w,
                addclass: "luckysheet-data-visualization-chart",
                title: "\u56FE\u8868\u751F\u6210",
                content: ""
            })).appendTo($(".luckysheet-cell-main"))
            , S = document.getElementById(w)
            , { render: _, chart_json: T } = store.createChart($(`#${w}`).children(".luckysheet-modal-dialog-content")[0], k, b, y, v);
        console.dir(JSON.stringify(T)),
            e = e || 400,
            n = n || 250,
            t = t || 0,
            l = l || 0,
            S.style.width = e + "px",
            S.style.height = n + "px",
            S.style.position = "absolute",
            S.style.background = "#fff",
            S.style.left = t + "px",
            S.style.top = l + "px",
            _.style.width = "100%",
            _.style.height = "100%",
            S.style.zIndex = store.zIndex ? store.zIndex : 15,
            store.zIndex++;
        let A = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
        A.chart || (A.chart = []),
            A.chart.push({
                chart_id: b,
                width: e,
                height: n,
                left: t,
                top: l,
                chartOptions: T.chartOptions,
                sheetIndex: A.index
            }),
            Ga(b),
            $(`#${b}_c .luckysheet-modal-controll-del`).click(function (R) {
                Ef(b)
            }),
            Ff(C),
            $(`#${b}_c .luckysheet-modal-controll-update`).click(function (R) {
                Lf()
            }),
            C.children(".luckysheet-modal-dialog-content").mousedown(function (R) {
                store.chartparam.luckysheetCurrentChartMaxState || Ga(b),
                    R.stopPropagation()
            }),
            C.mousedown(function (R) {
                if (!store.chartparam.luckysheetCurrentChartMaxState) {
                    Ga(b),
                        Qr(!0),
                        !$(R.target).is(".luckysheet-modal-dialog-controll") && !$(R.target).is(".luckysheet-modal-controll-btn") && !$(R.target).is("i") && (store.chartparam.luckysheetCurrentChartMoveTimeout = setTimeout(function () {
                            store.chartparam.luckysheetCurrentChartMove = !0
                        }, 100));
                    var I = store.chartparam.luckysheetCurrentChartMoveObj.offset()
                        , F = store.chartparam.luckysheetCurrentChartMoveObj.position();
                    store.chartparam.luckysheetCurrentChartMoveXy = [R.pageX - I.left, R.pageY - I.top, F.left, F.top, $("#luckysheet-scrollbar-x").scrollLeft(), $("#luckysheet-scrollbar-y").scrollTop()],
                        store.chartparam.luckysheetCurrentChartMoveWinH = $("#luckysheet-cell-main")[0].scrollHeight,
                        store.chartparam.luckysheetCurrentChartMoveWinW = $("#luckysheet-cell-main")[0].scrollWidth,
                        !$(R.target).hasClass("luckysheet-mousedown-cancel") && $(R.target).filter("[class*='sp-palette']").length == 0 && $(R.target).filter("[class*='sp-thumb']").length == 0 && $(R.target).filter("[class*='sp-']").length == 0 && ($("#luckysheet-rightclick-menu").hide(),
                            $("#luckysheet-cols-h-hover").hide(),
                            $("#luckysheet-cols-menu-btn").hide(),
                            $("#luckysheet-rightclick-menu").hide(),
                            $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu, #luckysheet-user-menu").hide(),
                            $("body > .luckysheet-filter-menu, body > .luckysheet-filter-submenu, body > .luckysheet-cols-menu").hide()),
                        R.stopPropagation()
                }
            }).find(".luckysheet-modal-dialog-resize-item").mousedown(function (R) {
                if (store.chartparam.luckysheetCurrentChartActive) {
                    store.chartparam.luckysheetCurrentChartResize = $(this).data("type");
                    var I = nt(R.pageX, R.pageY)
                        , F = $("#luckysheet-scrollbar-x").scrollLeft()
                        , N = $("#luckysheet-scrollbar-y").scrollTop()
                        , D = I[0] + F
                        , E = I[1] + N
                        , P = store.chartparam.luckysheetCurrentChartResizeObj.position();
                    store.chartparam.luckysheetCurrentChartResizeXy = [D, E, C.width(), C.height(), P.left + F, P.top + N, F, N],
                        store.chartparam.luckysheetCurrentChartResizeWinH = $("#luckysheet-cell-main")[0].scrollHeight,
                        store.chartparam.luckysheetCurrentChartResizeWinW = $("#luckysheet-cell-main")[0].scrollWidth,
                        store.chartparam.luckysheetCurrentChart = b,
                        R.stopPropagation()
                }
            }),
            $(`#${b}_c`).mouseup(function (R) {
                let I = $(this).css("width")
                    , F = $(this).css("height")
                    , N = $(this).css("top")
                    , D = $(this).css("left")
                    , E = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
                E.chart || (E.chart = []),
                    E.chart.forEach(P => {
                        P.chart_id === b && (P.width = parseFloat(I),
                            P.height = parseFloat(F),
                            P.left = parseFloat(D),
                            P.top = parseFloat(N))
                    }
                    )
            })
    }
    function Ff(e) {
        e.find(".luckysheet-modal-dialog-content").hover(function () {
            e.removeClass("chart-moveable")
        }, function () {
            e.addClass("chart-moveable")
        }),
            e.hover(function () {
                e.addClass("chart-moveable")
            }, function () {
                e.removeClass("chart-moveable")
            })
    }
    function Ef(e) {
        $(`.luckysheet-cell-main #${e}_c`).remove(),
            $c();
        let n = store.luckysheetfile[sheetPosition(store.currentSheetIndex)]
            , t = n.chart.findIndex(l => l.chart_id == e);
        n.chart.splice(t, 1),
            store.deleteChart(e)
    }
    function Ga(e) {
        let n = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].chart;
        for (let t in n)
            n[t].needRangeShow = !1,
                n[t].chart_id == e && (n[t].needRangeShow = !0,
                    store.currentChart = store.getChartJson(e));
        Nf(e)
    }
    function $c() {
        let e = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].chart;
        for (let n in e)
            e[n].needRangeShow = !1;
        Pf()
    }
    function Nf(e) {
        let n = $("#" + e + "_c");
        store.chart_selection.create(),
            store.chartparam.luckysheetCurrentChartActive = !0,
            store.chartparam.luckysheetCurrentChartMoveObj = n,
            store.chartparam.luckysheetCurrentChartResizeObj = n,
            store.chartparam.luckysheetCurrentChart = e,
            $("#luckysheet-cell-main").find(".luckysheet-modal-dialog-chart .luckysheet-modal-dialog-resize").hide(),
            $("#luckysheet-cell-main").find(".luckysheet-modal-dialog-chart .luckysheet-modal-dialog-controll").hide(),
            n.css("z-index", store.chartparam.luckysheetCurrentChartZIndexRank++),
            n.find(".luckysheet-modal-dialog-resize").show(),
            n.find(".luckysheet-modal-dialog-controll").show(),
            ($(".chartSetting").is(":visible") || store.chartparam.luckysheet_chart_redo_click) && e != store.chartparam.luckysheetCurrentChart && $("body .luckysheet-cols-menu").hide(),
            store.currentChart = store.highlightChart(e)
    }
    function Pf(e) {
        $("#luckysheet-cell-main .luckysheet-modal-dialog-chart .luckysheet-modal-dialog-resize, #luckysheet-cell-main .luckysheet-modal-dialog-chart .luckysheet-modal-dialog-controll").hide(),
            $("#luckysheet-cell-main").find(".luckysheet-datavisual-selection-set div").remove(),
            store.chartparam.luckysheetCurrentChartActive = !1,
            $("#luckysheet-chart-rangeShow").empty(),
            !e && $(".chartSetting").is(":visible") && !de() && Rp()
    }
    function Lf(e, n) {
        $(".chartSetting").is(":visible") || ($(".chartSetting").show(),
            $("#luckysheet-cell-main").find(".luckysheet-datavisual-selection-set div").show(),
            store.chartparam.luckysheetCurrentChartActive = !0,
            setTimeout(function () {
                $t()
            }, 0))
    }
    function Rp(e) {
        $(".chartSetting").is(":visible") && ($(".chartSetting").hide(),
            $("#luckysheet-cell-main .luckysheet-modal-dialog-chart .luckysheet-modal-dialog-resize, #luckysheet-cell-main .luckysheet-modal-dialog-chart .luckysheet-modal-dialog-controll").hide(),
            $("#luckysheet-cell-main").find(".luckysheet-datavisual-selection-set div").remove(),
            store.chartparam.luckysheetCurrentChartActive = !1,
            !de() && !e && setTimeout(function () {
                $t()
            }, 0))
    }
    function Ic(e) {
        Pf("true"),
            store.luckysheetfile.forEach(t => {
                t.index == e ? (t.chart || []).forEach(a => {
                    a.isShow = !0,
                        $("#" + a.chart_id + "_c").show(),
                        typeof store?.resizeChart === "function" && a?.chart_id && store.resizeChart(a.chart_id),
                        a.needRangeShow == !0 && (store.currentChart = store.getChartJson(a.chart_id),
                            Nf(a.chart_id))
                }
                ) : (t.chart || []).forEach(a => {
                    a.isShow = !1,
                        $("#" + a.chart_id + "_c").hide()
                }
                )
            }
            )
    }
    var Af, Df, Cp, Tp, Io = lazyInit(() => {
        ht();
        If();
        Yt();
        Ze();
        Ht();
        Li();
        Et();
        Xl();
        Sn();
        Ea();
        Mt();
        rr();
        Ze();
        Af = wt,
            Df = kt,
            Cp = ["../../expendPlugins/chart/vue.min.js",
                "../../expendPlugins/chart/vuex.min.js",
                "../../expendPlugins/chart/element-ui.js",
                "../../expendPlugins/chart/en.js",
                "../../expendPlugins/chart/echarts.min.js",
                "../../expendPlugins/chart/chartmix.umd.min.js"],
            Tp = ["../../expendPlugins/chart/element-ui.css", "../../expendPlugins/chart/chartmix.css"]
    }
    );

export { $c, Ic, Io, Mf, Sc };
