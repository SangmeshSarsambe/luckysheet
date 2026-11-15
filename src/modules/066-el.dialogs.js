import { lazyInit } from "./000-runtime-header.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Lu, ft, jt, zu } from "./012-jt.js";
import { ur, va } from "./015-va.browser.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { ht, xe } from "./099-ht.js";

    var kp, tooltip, el = lazyInit(() => {
        jt();
        va();
        ht();
        vt();
        Jt();
        kp = {
            info: function (e, n) {
                $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-info").remove();
                let l = getLocale().button;
                $("body").append(xe(ft, {
                    id: "luckysheet-info",
                    addclass: "",
                    title: e,
                    content: n,
                    botton: '<button class="btn btn-default luckysheet-model-close-btn">&nbsp;&nbsp;' + l.close + "&nbsp;&nbsp;</button>",
                    style: "z-index:100003"
                }));
                let a = $("#luckysheet-info").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                    , o = a.outerHeight()
                    , s = a.outerWidth()
                    , u = $(window).width()
                    , d = $(window).height()
                    , f = $(document).scrollLeft()
                    , m = $(document).scrollTop();
                $("#luckysheet-info").css({
                    left: (u + f - s) / 2,
                    top: (d + m - o) / 3
                }).show()
            },
            confirm: function (e, n, t, l, a, o) {
                $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-confirm").remove();
                let u = getLocale().button;
                a == null && (a = u.confirm),
                    o == null && (o = u.cancel),
                    $("body").append(xe(ft, {
                        id: "luckysheet-confirm",
                        addclass: "",
                        style: "z-index:100003",
                        title: e,
                        content: n,
                        botton: '<button class="btn btn-primary luckysheet-model-conform-btn">&nbsp;&nbsp;' + a + '&nbsp;&nbsp;</button><button class="btn btn-default luckysheet-model-cancel-btn">&nbsp;&nbsp;' + o + "&nbsp;&nbsp;</button>"
                    }));
                let d = $("#luckysheet-confirm").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                    , f = d.outerHeight()
                    , m = d.outerWidth()
                    , g = $(window).width()
                    , y = $(window).height()
                    , v = $(document).scrollLeft()
                    , k = $(document).scrollTop();
                $("#luckysheet-confirm").css({
                    left: (g + v - m) / 2,
                    top: (y + k - f) / 3
                }).show(),
                    d.find(".luckysheet-model-conform-btn").click(function () {
                        typeof t == "function" && t(),
                            server.keepHighLightBox(),
                            $("#luckysheet-confirm").hide(),
                            $("#luckysheet-modal-dialog-mask").hide()
                    }),
                    d.find(".luckysheet-model-cancel-btn").click(function () {
                        typeof l == "function" && l(),
                            $("#luckysheet-confirm").hide(),
                            $("#luckysheet-modal-dialog-mask").hide()
                    })
            },
            screenshot: function (e, n, t) {
                let a = getLocale().screenshot;
                $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-confirm").remove(),
                    $("body").append(xe(ft, {
                        id: "luckysheet-confirm",
                        addclass: "",
                        style: "z-index:100003",
                        title: e,
                        content: n,
                        botton: '<a style="text-decoration:none;color:#fff;" class="download btn btn-primary luckysheet-model-conform-btn">&nbsp;&nbsp;' + a.downLoadBtn + '&nbsp;&nbsp;</a>&nbsp;&nbsp;<button class="btn btn-primary luckysheet-model-copy-btn">&nbsp;&nbsp;' + a.downLoadCopy + '&nbsp;&nbsp;</button><button class="btn btn-default luckysheet-model-cancel-btn">&nbsp;&nbsp;' + a.downLoadClose + "&nbsp;&nbsp;</button>"
                    }));
                let o = $("#luckysheet-confirm").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                    , s = o.outerHeight()
                    , u = o.outerWidth()
                    , d = $(window).width()
                    , f = $(window).height()
                    , m = $(document).scrollLeft()
                    , g = $(document).scrollTop();
                $("#luckysheet-confirm").css({
                    left: (d + m - u) / 2,
                    top: (f + g - s) / 3
                }).show(),
                    o.find(".luckysheet-model-conform-btn").click(function () {
                        ur.isIE() == "1" ? alert(a.browserNotTip) : (!!window.ActiveXObject || "ActiveXObject" in window) && ($("#IframeReportImg").length === 0 && $('<iframe style="display:none;" id="IframeReportImg" name="IframeReportImg" onload="downloadImg();" width="0" height="0" src="about:blank"></iframe>').appendTo("body"),
                            $("#IframeReportImg").attr("src") != t ? $("#IframeReportImg").attr("src", t) : $("#IframeReportImg").src != "about:blank" && window.frames.IframeReportImg.document.execCommand("SaveAs"))
                    }),
                    o.find(".luckysheet-model-cancel-btn").click(function () {
                        $("#luckysheet-confirm").hide(),
                            $("#luckysheet-modal-dialog-mask").hide()
                    }),
                    $("#luckysheet-confirm .luckysheet-model-copy-btn").click(function () {
                        let y = new clipboard.DT;
                        y.setData("text/html", "<img src='" + t + "'>"),
                            ur.isIE() == "1" ? alert(a.rightclickTip) : (clipboard.write(y),
                                alert(a.successTip))
                    })
            },
            chartPointConfig: function (e, n, t) {
                $("body").append(xe(ft, {
                    id: e,
                    addclass: "luckysheet-chart-point-config-c",
                    title: "Data point batch settings",
                    content: Lu,
                    botton: '<button class="btn btn-danger luckysheet-model-save-btn">&nbsp;&nbsp;\u4FDD\u5B58\u8BBE\u7F6E&nbsp;&nbsp;</button><button class="btn btn-default luckysheet-model-close-btn">&nbsp;&nbsp;\u53D6\u6D88&nbsp;&nbsp;</button>',
                    style: "z-index:100003;height:80%;width:80%;top:10%;left:10%;"
                })),
                    $("#luckysheet-modal-dialog-mask").show();
                let l = $(window).width()
                    , a = $(window).height();
                $("#" + e).find(".luckysheet-chart-point-config").css("height", a - 160),
                    $("#" + e).css({
                        height: a - 90,
                        width: l - 100,
                        left: 7,
                        top: 14
                    }).show().find(".luckysheet-model-save-btn").click(function () {
                        typeof n == "function" && n(),
                            $("#" + e).hide(),
                            $("#luckysheet-modal-dialog-mask").hide()
                    }),
                    $("#" + e).find(".luckysheet-model-save-btn").click(function () {
                        typeof t == "function" && t(),
                            $("#" + e).hide(),
                            $("#luckysheet-modal-dialog-mask").hide()
                    })
            },
            sheetConfig: function () { },
            hoverTipshowState: !1,
            hoverTipshowTimeOut: null,
            createHoverTip: function (e, n) {
                let t = this;
                $(e).on("mouseover", n, function (l) {
                    t.hoverTipshowState || (clearTimeout(t.hoverTipshowTimeOut),
                        t.hoverTipshowTimeOut = setTimeout(function () {
                            let a = $(l.currentTarget)
                                , o = a.offset()
                                , s = $("#luckysheet-tooltip-up")
                                , u = a.data("tips");
                            if ((u == null || u.length == 0) && (u = a.prev().data("tips"),
                                u == null || u.length == 0))
                                return;
                            s.length == 0 && ($("body").append(zu),
                                s = $("#luckysheet-tooltip-up")),
                                s.removeClass("jfk-tooltip-hide").find("div.jfk-tooltip-contentId").html(u);
                            let d = s.outerWidth();
                            s.find("div.jfk-tooltip-arrow").css("left", d / 2);
                            let f = o.left + (a.outerWidth() - d) / 2;
                            f < 2 && (f = 2,
                                s.find("div.jfk-tooltip-arrow").css("left", a.outerWidth() / 2)),
                                s.css({
                                    top: o.top + a.outerHeight() + 1,
                                    left: f
                                })
                        }, 300))
                }).on("mouseout", n, function (l) {
                    t.hoverTipshowState = !1,
                        clearTimeout(t.hoverTipshowTimeOut),
                        $("#luckysheet-tooltip-up").addClass("jfk-tooltip-hide")
                }).on("click", n, function (l) {
                    t.hoverTipshowState = !0,
                        clearTimeout(t.hoverTipshowTimeOut),
                        $("#luckysheet-tooltip-up").addClass("jfk-tooltip-hide")
                })
            },
            popover: function (e, n, t, l, a, o) {
                let s = getLocale()
                    , u = s.button
                    , d = s.paint;
                a == null && (a = u.close);
                let f = '<div id="luckysheetpopover" class="luckysheetpopover"><div class="luckysheetpopover-content">' + d.start + '</div><div class="luckysheetpopover-btn">' + a + "</div></div>";
                $("#luckysheetpopover").remove(),
                    $("body").append(f),
                    $("#luckysheetpopover .luckysheetpopover-content").html(e);
                let m = $("#luckysheetpopover").outerWidth()
                    , g = $("#luckysheetpopover").outerHeight()
                    , y = {};
                n == "topLeft" ? (y.top = "20px",
                    y.left = "20px") : n == "topCenter" ? (y.top = "20px",
                        y.left = "50%",
                        y["margin-left"] = -m / 2) : n == "topRight" ? (y.top = "20px",
                            y.right = "20px") : n == "midLeft" ? (y.top = "50%",
                                y["margin-top"] = -g / 2,
                                y.left = "20px") : n == "center" ? (y.top = "50%",
                                    y["margin-top"] = -g / 2,
                                    y.left = "50%",
                                    y["margin-left"] = -m / 2) : n == "midRight" ? (y.top = "50%",
                                        y["margin-top"] = -g / 2,
                                        y.right = "20px") : n == "bottomLeft" ? (y.bottom = "20px",
                                            y.left = "20px") : n == "bottomCenter" ? (y.bottom = "20px",
                                                y.left = "50%",
                                                y["margin-left"] = -m / 2) : n == "bottomRight" ? (y.bottom = "20px",
                                                    y.right = "20px") : (y.top = "20px",
                                                        y.left = "50%",
                                                        y["margin-left"] = -m / 2),
                    l == "white" && (y.background = "rgba(255, 255, 255, 0.65)",
                        y.color = "#000",
                        $("#luckysheetpopover .luckysheetpopover-btn").css({
                            border: "1px solid #000"
                        })),
                    setTimeout(function () {
                        $("#luckysheetpopover .luckysheetpopover-content").css({
                            "margin-left": -$("#luckysheetpopover .luckysheetpopover-btn").outerWidth() / 2
                        })
                    }, 1),
                    $("#luckysheetpopover").css(y).fadeIn(),
                    $("#luckysheetpopover .luckysheetpopover-btn").click(function () {
                        typeof o == "function" && o()
                    }),
                    t != null && typeof t == "number" && setTimeout(function () {
                        $("#luckysheetpopover").fadeOut().remove(),
                            typeof o == "function" && o()
                    }, t)
            }
        },
            tooltip = kp
    }
    );

export { tooltip, el };
