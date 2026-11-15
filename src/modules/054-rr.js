import { Ie } from "./000-runtime-header.js";
import { Sl, me } from "./001-Sl.config.js";
import { Ze, h } from "./002-Ze.store.js";
import { Q, vt } from "./010-vt.locale-index.js";
import { Mr, as, ns } from "./011-as.js";
import { lsDeepCopyObject } from "./026-Kt.flowdata-control.js";
import { Hl, W } from "./053-Hl.freeze.js";
import { Gt, He } from "./063-Gt.refresh-undo.js";
import { U, el } from "./066-el.dialogs.js";
import { gl, ve } from "./077-gl.sheet-manage.js";
import { L, Tn, We, ht } from "./099-ht.js";

    function $t(e = !0) {
        me.showinfobar ? ($("#luckysheet_info_detail").show(),
            h.infobarHeight = document.querySelector("#luckysheet_info_detail").offsetHeight) : (h.infobarHeight = 0,
                $("#luckysheet_info_detail").hide()),
            !!h.toobarObject && !!h.toobarObject.toobarElements && h.toobarObject.toobarElements.length === 0 ? ($("#" + h.container).find(".luckysheet-wa-editor").hide(),
                h.toolbarHeight = 0) : ($("#" + h.container).find(".luckysheet-wa-editor").show(),
                    h.toolbarHeight = document.querySelector("#" + h.container + " .luckysheet-wa-editor").offsetHeight),
            ap(),
            ip();
        let n = document.querySelector("#" + h.container + " .luckysheet-wa-calculate");
        me.sheetFormulaBar ? (n.style.display = "block",
            h.calculatebarHeight = n.offsetHeight) : (n.style.display = "none",
                h.calculatebarHeight = 0),
            $("#" + h.container).find(".luckysheet-grid-container").css("top", h.toolbarHeight + h.infobarHeight + h.calculatebarHeight),
            Hn = $("#" + h.container).width(),
            me.showConfigWindowResize && ($("#luckysheet-modal-dialog-slider-pivot").is(":visible") ? Hn -= $("#luckysheet-modal-dialog-slider-pivot").outerWidth() : $(".chartSetting").is(":visible") ? Hn -= $(".chartSetting").outerWidth() : $("#luckysheet-modal-dialog-slider-alternateformat").is(":visible") && (Hn -= $("#luckysheet-modal-dialog-slider-alternateformat").outerWidth()),
                $("#luckysheet-modal-dialog-slider-protection").is(":visible") && (Hn -= $("#luckysheet-modal-dialog-slider-protection").outerWidth()));
        let l = Q().toolbar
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
            , u = '<div id="luckysheet-icon-morebtn-div" class="luckysheet-wa-editor" style="position:absolute;top:' + (h.infobarHeight + h.toolbarHeight + $("#" + h.container).offset().top + $("body").scrollTop()) + 'px;right:0px;z-index:1003;padding:5.5px;visibility:hidden;height:auto;white-space:initial;"></div>';
        $("#luckysheet-icon-morebtn-div").length == 0 && $("body").append(u),
            We("#luckysheet-icon-morebtn-div").style.visibility = "hidden",
            $("#luckysheet-icon-morebtn-div > div").each(function () {
                let g = $(this)[0]
                    , y = $("#luckysheet-wa-editor")[0];
                y.appendChild(document.createTextNode(" ")),
                    y.appendChild(g)
            }),
            $("#luckysheet-icon-morebtn").remove();
        let d = h.toobarObject.toobarWidths
            , f = h.toobarObject.toobarElements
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
                    let g = We(`#${h.container}`).getBoundingClientRect ? We(`#${h.container}`).getBoundingClientRect().left : 0;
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
                U.createHoverTip("#luckysheet-icon-morebtn-div", ".luckysheet-toolbar-menu-button, .luckysheet-toolbar-button, .luckysheet-toolbar-combo-button")),
                $("#" + h.container + " .luckysheet-wa-editor .luckysheet-toolbar-button-split-left").off("hover").hover(function () {
                    $(this).next(".luckysheet-toolbar-button-split-right").addClass("luckysheet-toolbar-button-split-right-hover")
                }, function () {
                    $(this).next(".luckysheet-toolbar-button-split-right").removeClass("luckysheet-toolbar-button-split-right-hover")
                }),
                $("#" + h.container + " .luckysheet-wa-editor .luckysheet-toolbar-button-split-right").off("hover").hover(function () {
                    $(this).prev(".luckysheet-toolbar-button-split-left").addClass("luckysheet-toolbar-button-hover")
                }, function () {
                    $(this).prev(".luckysheet-toolbar-button-split-left").removeClass("luckysheet-toolbar-button-hover")
                }),
                Js = $("#" + h.container).height(),
                $("#" + h.container).find(".luckysheet").height(Js - 2).width(Hn - 2),
                Qs(Hn, Js),
                e && He($("#luckysheet-cell-main").scrollLeft(), $("#luckysheet-cell-main").scrollTop()),
                ve.sheetArrowShowAndHide(),
                ve.sheetBarShowAndHide()
        }
    }
    function Qs(e, n) {
        e == null && (e = $("#" + h.container).width()),
            n == null && (n = $("#" + h.container).height()),
            h.cellmainHeight = n - (h.infobarHeight + h.toolbarHeight + h.calculatebarHeight + h.columnHeaderHeight + h.sheetBarHeight + h.statisticBarHeight),
            h.cellmainWidth = e - h.rowHeaderWidth,
            $("#luckysheet-cols-h-c, #luckysheet-cell-main").width(h.cellmainWidth),
            $("#luckysheet-cell-main").height(h.cellmainHeight),
            $("#luckysheet-rows-h").height(h.cellmainHeight - h.cellMainSrollBarSize),
            $("#luckysheet-scrollbar-y").height(h.cellmainHeight + h.columnHeaderHeight - h.cellMainSrollBarSize - 3),
            $("#luckysheet-scrollbar-x").height(h.cellMainSrollBarSize),
            $("#luckysheet-scrollbar-y").width(h.cellMainSrollBarSize),
            $("#luckysheet-scrollbar-x").width(h.cellmainWidth).css("left", h.rowHeaderWidth - 2),
            h.luckysheetTableContentHW = [h.cellmainWidth + h.rowHeaderWidth - h.cellMainSrollBarSize, h.cellmainHeight + h.columnHeaderHeight - h.cellMainSrollBarSize],
            $("#luckysheetTableContent, #luckysheetTableContentF").attr({
                width: Math.ceil(h.luckysheetTableContentHW[0] * h.devicePixelRatio),
                height: Math.ceil(h.luckysheetTableContentHW[1] * h.devicePixelRatio)
            }).css({
                width: h.luckysheetTableContentHW[0],
                height: h.luckysheetTableContentHW[1]
            }),
            $("#" + h.container).find("#luckysheet-grid-window-1").css("bottom", h.sheetBarHeight),
            $("#" + h.container).find(".luckysheet-grid-window").css("bottom", h.statisticBarHeight);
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
            W.createAssistCanvas()
    }
    function lf() {
        let e = me.showtoolbar
            , n = me.showtoolbarConfig
            , t = h.toobarObject.toobarWidths = []
            , l = h.toobarObject.toobarElements = []
            , a = h.toobarObject.toolbarConfig = o();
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
                        k === "|" && (L(y[v].ele) === "array" ? y[v].ele.push(`#toolbar-separator-${Tn(v)}`) : y[v].ele = [y[v].ele, `#toolbar-separator-${Tn(v)}`]);
                return y
            }
            if (L(n) === "array")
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
                            y === "|" && (L(d[g].ele) === "array" ? d[g].ele.push(`#toolbar-separator-${Tn(g)}`) : d[g].ele = [d[g].ele, `#toolbar-separator-${Tn(g)}`]))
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
        let u = $("#" + h.container).offset().left;
        t.forEach((d, f) => {
            t[f] -= u
        }
        )
    }
    function ap() {
        if (!me.initShowsheetbarConfig) {
            me.initShowsheetbarConfig = !0;
            let t = {
                add: !0,
                menu: !0,
                sheet: !0
            };
            if (!me.showsheetbar)
                for (let l in t)
                    t[l] = !1;
            JSON.stringify(me.showsheetbarConfig) !== "{}" && Object.assign(t, me.showsheetbarConfig),
                me.showsheetbarConfig = t
        }
        let e = me.showsheetbarConfig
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
        n === 3 ? ($("#" + h.container).find("#luckysheet-sheet-area").hide(),
            h.sheetBarHeight = 0) : ($("#" + h.container).find("#luckysheet-sheet-area").show(),
                h.sheetBarHeight = 31)
    }
    function ip() {
        if (!me.initStatisticBarConfig) {
            me.initStatisticBarConfig = !0;
            let t = {
                count: !0,
                view: !0,
                zoom: !0
            };
            if (!me.showstatisticBar)
                for (let l in t)
                    t[l] = !1;
            JSON.stringify(me.showstatisticBarConfig) !== "{}" && Object.assign(t, me.showstatisticBarConfig),
                me.showstatisticBarConfig = t
        }
        let e = me.showstatisticBarConfig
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
        n === 3 ? ($("#" + h.container).find(".luckysheet-stat-area").hide(),
            h.statisticBarHeight = 0) : ($("#" + h.container).find(".luckysheet-stat-area").show(),
                h.statisticBarHeight = 23)
    }
    var Hn, Js, rr = Ie(() => {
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
