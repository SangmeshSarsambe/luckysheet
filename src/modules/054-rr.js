import { lazyInit } from "./000-runtime-header.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Mr, as, ns } from "./011-as.js";
import { lsDeepCopyObject } from "./026-Kt.flowdata-control.js";
import { Hl, freeze } from "./053-Hl.freeze.js";
import { Gt, redrawGrid } from "./063-Gt.refresh-undo.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { typeOf, Tn, We, ht } from "./099-ht.js";

    function $t(e = !0) {
        settings.showinfobar ? ($("#luckysheet_info_detail").show(),
            store.infobarHeight = document.querySelector("#luckysheet_info_detail").offsetHeight) : (store.infobarHeight = 0,
                $("#luckysheet_info_detail").hide()),
            !!store.toobarObject && !!store.toobarObject.toobarElements && store.toobarObject.toobarElements.length === 0 ? ($("#" + store.container).find(".luckysheet-wa-editor").hide(),
                store.toolbarHeight = 0) : ($("#" + store.container).find(".luckysheet-wa-editor").show(),
                    store.toolbarHeight = document.querySelector("#" + store.container + " .luckysheet-wa-editor").offsetHeight),
            ap(),
            ip();
        let n = document.querySelector("#" + store.container + " .luckysheet-wa-calculate");
        settings.sheetFormulaBar ? (n.style.display = "block",
            store.calculatebarHeight = n.offsetHeight) : (n.style.display = "none",
                store.calculatebarHeight = 0),
            $("#" + store.container).find(".luckysheet-grid-container").css("top", store.toolbarHeight + store.infobarHeight + store.calculatebarHeight),
            Hn = $("#" + store.container).width(),
            settings.showConfigWindowResize && ($("#luckysheet-modal-dialog-slider-pivot").is(":visible") ? Hn -= $("#luckysheet-modal-dialog-slider-pivot").outerWidth() : $(".chartSetting").is(":visible") ? Hn -= $(".chartSetting").outerWidth() : $("#luckysheet-modal-dialog-slider-alternateformat").is(":visible") && (Hn -= $("#luckysheet-modal-dialog-slider-alternateformat").outerWidth()),
                $("#luckysheet-modal-dialog-slider-protection").is(":visible") && (Hn -= $("#luckysheet-modal-dialog-slider-protection").outerWidth())),
            // (custom) the AI panel (modules/126-ai-assistant.js) always takes its width from the workbook
            $("#luckysheet-ai-panel").is(":visible") && (Hn -= $("#luckysheet-ai-panel").outerWidth());
        let l = getLocale().toolbar
            , a = !1
            , o = 0
            , s = `<div class="luckysheet-toolbar-button luckysheet-inline-block" data-tips="${l.toolMoreTip}" id="luckysheet-icon-morebtn" role="button" style="user-select: none;">
            <div class="luckysheet-toolbar-button-outer-box luckysheet-inline-block" style="user-select: none;">
                <div class="luckysheet-toolbar-button-inner-box luckysheet-inline-block" style="user-select: none;">

                    <div class="luckysheet-toolbar-menu-button-caption luckysheet-inline-block" style="user-select: none;">
                        ${l.toolMore}
                    </div>
                    <div class="luckysheet-toolbar-menu-button-dropdown luckysheet-inline-block iconfont luckysheet-iconfont-xiayige" style="user-select: none;font-size:12px;">
                    </div>

                </div>
            </div>
         </div>`
            , u = '<div id="luckysheet-icon-morebtn-div" class="luckysheet-wa-editor" style="position:absolute;top:' + (store.infobarHeight + store.toolbarHeight + $("#" + store.container).offset().top + $("body").scrollTop()) + 'px;right:0px;z-index:1003;padding:5.5px;visibility:hidden;height:auto;white-space:initial;"></div>';
        $("#luckysheet-icon-morebtn-div").length == 0 && $("body").append(u),
            We("#luckysheet-icon-morebtn-div").style.visibility = "hidden",
            $("#luckysheet-icon-morebtn-div > div").each(function () {
                let g = $(this)[0]
                    , y = $("#luckysheet-wa-editor")[0];
                y.appendChild(document.createTextNode(" ")),
                    y.appendChild(g)
            }),
            $("#luckysheet-icon-morebtn").remove();
        let d = store.toobarObject.toobarWidths
            , f = store.toobarObject.toobarElements
            , m = 0;
        if (d != null) {
            for (let g = d.length - 1; g >= 0; g--)
                if (d[g] < Hn - 90) {
                    m = g,
                        m < d.length - 1 && (a = !0);
                    break
                }
            for (let g = m; g < f.length; g++) {
                let y = f[g];
                if (y instanceof Array)
                    for (let v of y)
                        $("#luckysheet-icon-morebtn-div").append($(`${v}`));
                else
                    $("#luckysheet-icon-morebtn-div").append($(`${y}`))
            }
            a && ($("#luckysheet-wa-editor").append(s),
                $("#luckysheet-icon-morebtn").click(function () {
                    We("#luckysheet-icon-morebtn-div").style.left = "";
                    let g = We(`#${store.container}`).getBoundingClientRect ? We(`#${store.container}`).getBoundingClientRect().left : 0;
                    We("#luckysheet-icon-morebtn-div").getBoundingClientRect().left < g && (We("#luckysheet-icon-morebtn-div").style.left = g + "px");
                    let v = $(window).width() - $("#luckysheet-icon-morebtn").offset().left - $("#luckysheet-icon-morebtn").width() + $("body").scrollLeft();
                    if (We("#luckysheet-icon-morebtn-div").style.right = v < 0 ? 0 : v + "px",
                        We("#luckysheet-icon-morebtn-div").style.visibility === "hidden" ? We("#luckysheet-icon-morebtn-div").style.visibility = "visible" : We("#luckysheet-icon-morebtn-div").style.visibility = "hidden",
                        $(this).find(".luckysheet-toolbar-menu-button-caption").text().indexOf(l.toolMore) > -1) {
                        let b = `
                <div class="luckysheet-toolbar-menu-button-caption luckysheet-inline-block" style="user-select: none;">
                    ${l.toolClose}
                </div>
                <div class="luckysheet-toolbar-menu-button-dropdown luckysheet-inline-block iconfont luckysheet-iconfont-shangyige" style="user-select: none;font-size:12px;">
                </div>
                `;
                        $(this).find(".luckysheet-toolbar-button-inner-box").html(b)
                    } else {
                        let b = `
                <div class="luckysheet-toolbar-menu-button-caption luckysheet-inline-block" style="user-select: none;">
                    ${l.toolMore}
                </div>
                <div class="luckysheet-toolbar-menu-button-dropdown luckysheet-inline-block iconfont luckysheet-iconfont-xiayige" style="user-select: none;font-size:12px;">
                </div>
                `;
                        $(this).find(".luckysheet-toolbar-button-inner-box").html(b)
                    }
                }),
                $("#luckysheet-icon-morebtn-div .luckysheet-toolbar-button-split-left").off("hover").hover(function () {
                    $(this).next(".luckysheet-toolbar-button-split-right").addClass("luckysheet-toolbar-button-split-right-hover")
                }, function () {
                    $(this).next(".luckysheet-toolbar-button-split-right").removeClass("luckysheet-toolbar-button-split-right-hover")
                }),
                $("#luckysheet-icon-morebtn-div .luckysheet-toolbar-button-split-right").off("hover").hover(function () {
                    $(this).prev(".luckysheet-toolbar-button-split-left").addClass("luckysheet-toolbar-button-hover")
                }, function () {
                    $(this).prev(".luckysheet-toolbar-button-split-left").removeClass("luckysheet-toolbar-button-hover")
                }),
                tooltip.createHoverTip("#luckysheet-icon-morebtn-div", ".luckysheet-toolbar-menu-button, .luckysheet-toolbar-button, .luckysheet-toolbar-combo-button")),
                $("#" + store.container + " .luckysheet-wa-editor .luckysheet-toolbar-button-split-left").off("hover").hover(function () {
                    $(this).next(".luckysheet-toolbar-button-split-right").addClass("luckysheet-toolbar-button-split-right-hover")
                }, function () {
                    $(this).next(".luckysheet-toolbar-button-split-right").removeClass("luckysheet-toolbar-button-split-right-hover")
                }),
                $("#" + store.container + " .luckysheet-wa-editor .luckysheet-toolbar-button-split-right").off("hover").hover(function () {
                    $(this).prev(".luckysheet-toolbar-button-split-left").addClass("luckysheet-toolbar-button-hover")
                }, function () {
                    $(this).prev(".luckysheet-toolbar-button-split-left").removeClass("luckysheet-toolbar-button-hover")
                }),
                Js = $("#" + store.container).height(),
                $("#" + store.container).find(".luckysheet").height(Js - 2).width(Hn - 2),
                Qs(Hn, Js),
                e && redrawGrid($("#luckysheet-cell-main").scrollLeft(), $("#luckysheet-cell-main").scrollTop()),
                sheetManage.sheetArrowShowAndHide(),
                sheetManage.sheetBarShowAndHide()
        }
    }
    function Qs(e, n) {
        e == null && (e = $("#" + store.container).width()),
            n == null && (n = $("#" + store.container).height()),
            store.cellmainHeight = n - (store.infobarHeight + store.toolbarHeight + store.calculatebarHeight + store.columnHeaderHeight + store.sheetBarHeight + store.statisticBarHeight),
            store.cellmainWidth = e - store.rowHeaderWidth,
            $("#luckysheet-cols-h-c, #luckysheet-cell-main").width(store.cellmainWidth),
            $("#luckysheet-cell-main").height(store.cellmainHeight),
            $("#luckysheet-rows-h").height(store.cellmainHeight - store.cellMainSrollBarSize),
            $("#luckysheet-scrollbar-y").height(store.cellmainHeight + store.columnHeaderHeight - store.cellMainSrollBarSize - 3),
            $("#luckysheet-scrollbar-x").height(store.cellMainSrollBarSize),
            $("#luckysheet-scrollbar-y").width(store.cellMainSrollBarSize),
            $("#luckysheet-scrollbar-x").width(store.cellmainWidth).css("left", store.rowHeaderWidth - 2),
            store.luckysheetTableContentHW = [store.cellmainWidth + store.rowHeaderWidth - store.cellMainSrollBarSize, store.cellmainHeight + store.columnHeaderHeight - store.cellMainSrollBarSize],
            $("#luckysheetTableContent, #luckysheetTableContentF").attr({
                width: Math.ceil(store.luckysheetTableContentHW[0] * store.devicePixelRatio),
                height: Math.ceil(store.luckysheetTableContentHW[1] * store.devicePixelRatio)
            }).css({
                width: store.luckysheetTableContentHW[0],
                height: store.luckysheetTableContentHW[1]
            }),
            $("#" + store.container).find("#luckysheet-grid-window-1").css("bottom", store.sheetBarHeight),
            $("#" + store.container).find(".luckysheet-grid-window").css("bottom", store.statisticBarHeight);
        let t = $("#luckysheet-grid-window-1").width();
        $("#luckysheet-freezebar-horizontal").find(".luckysheet-freezebar-horizontal-handle").css({
            width: t - 10
        }).end().find(".luckysheet-freezebar-horizontal-drop").css({
            width: t - 10
        });
        let l = $("#luckysheet-grid-window-1").height();
        $("#luckysheet-freezebar-vertical").find(".luckysheet-freezebar-vertical-handle").css({
            height: l - 10
        }).end().find(".luckysheet-freezebar-vertical-drop").css({
            height: l - 10
        }),
            freeze.createAssistCanvas()
    }
    function lf() {
        let e = settings.showtoolbar
            , n = settings.showtoolbarConfig
            , t = store.toobarObject.toobarWidths = []
            , l = store.toobarObject.toobarElements = []
            , a = store.toobarObject.toolbarConfig = o();
        function o() {
            let d = {};
            function f(g) {
                let y = {}, v, k, b = 0;
                for (let w = 0; w < g.length; w++)
                    v = g[w],
                        k = g[w + 1],
                        v !== "|" && (y[v] = {
                            ele: ns[v],
                            index: b++
                        }),
                        k === "|" && (typeOf(y[v].ele) === "array" ? y[v].ele.push(`#toolbar-separator-${Tn(v)}`) : y[v].ele = [y[v].ele, `#toolbar-separator-${Tn(v)}`]);
                return y
            }
            if (typeOf(n) === "array")
                return e ? f(n) : d;
            let m = Mr.reduce(function (g, y) {
                return y !== "|" && (g[y] = !0),
                    g
            }, {});
            if (!e)
                for (let g in m)
                    m[g] = !1;
            if (JSON.stringify(n) !== "{}") {
                n.hasOwnProperty("undoRedo") && (m.undo = m.redo = n.undoRedo),
                    Object.assign(m, n);
                let g, y, v = 0;
                for (let k = 0; k < Mr.length; k++)
                    g = Mr[k],
                        y = Mr[k + 1],
                        m[g] !== !1 && (g !== "|" && m[g] && (d[g] = {
                            ele: ns[g],
                            index: v++
                        }),
                            y === "|" && (typeOf(d[g].ele) === "array" ? d[g].ele.push(`#toolbar-separator-${Tn(g)}`) : d[g].ele = [d[g].ele, `#toolbar-separator-${Tn(g)}`]))
            } else
                d = e ? f(Mr) : {};
            return d
        }
        for (let d in a)
            Object.prototype.hasOwnProperty.call(a, d) && l.push(lsDeepCopyObject(a[d]));
        l.sort(s);
        function s(d, f) {
            return d.index > f.index ? 1 : -1
        }
        l.forEach((d, f, m) => {
            m[f] = d.ele,
                f !== l.length - 1 ? d.ele instanceof Array ? t.push($(d.ele[0]).offset().left) : t.push($(d.ele).offset().left) : d.ele instanceof Array ? (t.push($(d.ele[0]).offset().left),
                    t.push($(d.ele[0]).offset().left + $(d.ele[0]).outerWidth() + 5)) : (t.push($(d.ele).offset().left),
                        t.push($(d.ele).offset().left + $(d.ele).outerWidth() + 5))
        }
        );
        let u = $("#" + store.container).offset().left;
        t.forEach((d, f) => {
            t[f] -= u
        }
        )
    }
    function ap() {
        if (!settings.initShowsheetbarConfig) {
            settings.initShowsheetbarConfig = !0;
            let t = {
                add: !0,
                menu: !0,
                sheet: !0
            };
            if (!settings.showsheetbar)
                for (let l in t)
                    t[l] = !1;
            JSON.stringify(settings.showsheetbarConfig) !== "{}" && Object.assign(t, settings.showsheetbarConfig),
                settings.showsheetbarConfig = t
        }
        let e = settings.showsheetbarConfig
            , n = 0;
        for (let t in e)
            if (!e[t])
                switch (t) {
                    case "add":
                        $("#luckysheet-sheets-add").hide(),
                            n++;
                        break;
                    case "menu":
                        $("#luckysheet-sheets-m").hide(),
                            n++;
                        break;
                    case "sheet":
                        $("#luckysheet-sheet-container").hide(),
                            $("#luckysheet-sheets-leftscroll").hide(),
                            $("#luckysheet-sheets-rightscroll").hide(),
                            n++;
                        break;
                    default:
                        break
                }
        n === 3 ? ($("#" + store.container).find("#luckysheet-sheet-area").hide(),
            store.sheetBarHeight = 0) : ($("#" + store.container).find("#luckysheet-sheet-area").show(),
                store.sheetBarHeight = 31)
    }
    function ip() {
        if (!settings.initStatisticBarConfig) {
            settings.initStatisticBarConfig = !0;
            let t = {
                count: !0,
                view: !0,
                zoom: !0
            };
            if (!settings.showstatisticBar)
                for (let l in t)
                    t[l] = !1;
            JSON.stringify(settings.showstatisticBarConfig) !== "{}" && Object.assign(t, settings.showstatisticBarConfig),
                settings.showstatisticBarConfig = t
        }
        let e = settings.showstatisticBarConfig
            , n = 0;
        for (let t in e)
            if (!e[t])
                switch (t) {
                    case "count":
                        $("#luckysheet-sta-content").hide(),
                            n++;
                        break;
                    case "view":
                        $(".luckysheet-print-viewList").hide(),
                            n++;
                        break;
                    case "zoom":
                        $("#luckysheet-zoom-content").hide(),
                            n++;
                        break;
                    default:
                        break
                }
        n === 3 ? ($("#" + store.container).find(".luckysheet-stat-area").hide(),
            store.statisticBarHeight = 0) : ($("#" + store.container).find(".luckysheet-stat-area").show(),
                store.statisticBarHeight = 23)
    }
    var Hn, Js, rr = lazyInit(() => {
        Sl();
        Hl();
        Gt();
        Ze();
        vt();
        gl();
        el();
        ht();
        as();
        Hn = 0,
            Js = 0
    }
    );

export { $t, Qs, lf, rr };
