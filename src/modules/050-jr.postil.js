import { Ie } from "./000-runtime-header.js";
import { Ze, h } from "./002-Ze.store.js";
import { Et, K } from "./013-Et.store-getters.js";
import { Qr, Sn } from "./014-Sn.store-setters.js";
import { Kt, lsDeepCopyObject, we } from "./026-Kt.flowdata-control.js";
import { mn, xr } from "./028-mn.js";
import { Xl, kt, nt, wt } from "./032-Xl.js";
import { Je, Pl } from "./049-Pl.js";
import { Hl, W } from "./053-Hl.freeze.js";
import { It, _l } from "./055-_l.js";
import { Gt, He } from "./063-Gt.refresh-undo.js";
import { Jt, ne } from "./065-Jt.server-sync.js";
import { Ht } from "./078-Ht.formula-engine.js";
import { be, nl } from "./098-nl.menu-button.js";
import { L, ht } from "./099-ht.js";

    var rp, Ve, jr = Ie(() => {
        Xl();
        Kt();
        Ht();
        mn();
        Gt();
        Sn();
        Et();
        ht();
        Hl();
        nl();
        _l();
        Jt();
        Ze();
        Pl();
        rp = {
            defaultWidth: 144,
            defaultHeight: 84,
            currentObj: null,
            currentWinW: null,
            currentWinH: null,
            resize: null,
            resizeXY: null,
            move: !1,
            moveXY: null,
            init: function () {
                let e = this;
                $("#luckysheet-postil-showBoxs").off("mousedown.showPs").on("mousedown.showPs", ".luckysheet-postil-show", function (n) {
                    if (!!It(h.currentSheetIndex, "editObjects", !1)) {
                        if (e.currentObj = $(this).find(".luckysheet-postil-show-main"),
                            $(this).hasClass("luckysheet-postil-show-active")) {
                            n.stopPropagation();
                            return
                        }
                        e.removeActivePs(),
                            $(this).addClass("luckysheet-postil-show-active"),
                            $(this).find(".luckysheet-postil-dialog-resize").show(),
                            $(this).find(".arrowCanvas").css("z-index", 200),
                            $(this).find(".luckysheet-postil-show-main").css("z-index", 200),
                            n.stopPropagation()
                    }
                }),
                    $("#luckysheet-postil-showBoxs").off("mouseup.showPs").on("mouseup.showPs", ".luckysheet-postil-show", function (n) {
                        n.which == "3" && n.stopPropagation()
                    }),
                    $("#luckysheet-postil-showBoxs").off("mousedown.resize").on("mousedown.resize", ".luckysheet-postil-show .luckysheet-postil-dialog-resize .luckysheet-postil-dialog-resize-item", function (n) {
                        if (!It(h.currentSheetIndex, "editObjects", !1))
                            return;
                        e.currentObj = $(this).closest(".luckysheet-postil-show-main"),
                            e.currentWinW = $("#luckysheet-cell-main")[0].scrollWidth,
                            e.currentWinH = $("#luckysheet-cell-main")[0].scrollHeight,
                            e.resize = $(this).data("type");
                        let t = $("#luckysheet-cell-main").scrollTop()
                            , l = $("#luckysheet-cell-main").scrollLeft()
                            , a = nt(n.pageX, n.pageY)
                            , o = a[0] + l
                            , s = a[1] + t
                            , u = e.currentObj.position()
                            , d = e.currentObj.width()
                            , f = e.currentObj.height();
                        if (e.resizeXY = [o, s, d, f, u.left + l, u.top + t, l, t],
                            Qr(!0),
                            $(this).closest(".luckysheet-postil-show").hasClass("luckysheet-postil-show-active")) {
                            n.stopPropagation();
                            return
                        }
                        e.removeActivePs(),
                            $(this).closest(".luckysheet-postil-show").addClass("luckysheet-postil-show-active"),
                            $(this).closest(".luckysheet-postil-show").find(".luckysheet-postil-dialog-resize").show(),
                            $(this).closest(".luckysheet-postil-show").find(".arrowCanvas").css("z-index", 200),
                            $(this).closest(".luckysheet-postil-show").find(".luckysheet-postil-show-main").css("z-index", 200),
                            n.stopPropagation()
                    }),
                    $("#luckysheet-postil-showBoxs").off("mousedown.move").on("mousedown.move", ".luckysheet-postil-show .luckysheet-postil-dialog-move .luckysheet-postil-dialog-move-item", function (n) {
                        if (!It(h.currentSheetIndex, "editObjects", !1))
                            return;
                        e.currentObj = $(this).closest(".luckysheet-postil-show-main"),
                            e.currentWinW = $("#luckysheet-cell-main")[0].scrollWidth,
                            e.currentWinH = $("#luckysheet-cell-main")[0].scrollHeight,
                            e.move = !0;
                        let t = $("#luckysheet-cell-main").scrollTop()
                            , l = $("#luckysheet-cell-main").scrollLeft()
                            , a = e.currentObj.offset()
                            , o = e.currentObj.position();
                        if (e.moveXY = [n.pageX - a.left, n.pageY - a.top, o.left, o.top, l, t],
                            Qr(!0),
                            $(this).closest(".luckysheet-postil-show").hasClass("luckysheet-postil-show-active")) {
                            n.stopPropagation();
                            return
                        }
                        e.removeActivePs(),
                            $(this).closest(".luckysheet-postil-show").addClass("luckysheet-postil-show-active"),
                            $(this).closest(".luckysheet-postil-show").find(".luckysheet-postil-dialog-resize").show(),
                            $(this).closest(".luckysheet-postil-show").find(".arrowCanvas").css("z-index", 200),
                            $(this).closest(".luckysheet-postil-show").find(".luckysheet-postil-show-main").css("z-index", 200),
                            n.stopPropagation()
                    })
            },
            overshow: function (e) {
                let n = this;
                if ($("#luckysheet-postil-overshow").remove(),
                    $(e.target).closest("#luckysheet-cell-main").length == 0)
                    return;
                let t = nt(e.pageX, e.pageY)
                    , l = $("#luckysheet-cell-main").scrollLeft()
                    , a = $("#luckysheet-cell-main").scrollTop()
                    , o = t[0]
                    , s = t[1]
                    , u = 0
                    , d = 0;
                W.freezenverticaldata != null && t[0] < W.freezenverticaldata[0] - W.freezenverticaldata[2] ? u = l : o += l,
                    W.freezenhorizontaldata != null && t[1] < W.freezenhorizontaldata[0] - W.freezenhorizontaldata[2] ? d = a : s += a;
                let f = wt(s)[2]
                    , m = kt(o)[2]
                    , g = be.mergeborer(h.flowdata, f, m);
                if (g && (f = g.row[2],
                    m = g.column[2]),
                    h.flowdata[f] == null || h.flowdata[f][m] == null || h.flowdata[f][m].ps == null)
                    return;
                let y = h.flowdata[f][m].ps;
                if (y.isshow || $("#luckysheet-postil-show_" + f + "_" + m).length > 0)
                    return;
                let v = y.value == null ? "" : y.value
                    , k = h.visibledatarow[f]
                    , b = f - 1 == -1 ? 0 : h.visibledatarow[f - 1]
                    , w = h.visibledatacolumn[m]
                    , x = m - 1 == -1 ? 0 : h.visibledatacolumn[m - 1];
                g && (k = g.row[1],
                    b = g.row[0],
                    w = g.column[1],
                    x = g.column[0]);
                let C = w + u
                    , S = b + d
                    , _ = C + 18 * h.zoomRatio
                    , T = S - 18 * h.zoomRatio;
                T < 0 && (T = 2);
                let A = y.width == null ? n.defaultWidth * h.zoomRatio : y.width * h.zoomRatio
                    , R = y.height == null ? n.defaultHeight * h.zoomRatio : y.height * h.zoomRatio
                    , I = n.getArrowCanvasSize(_, T, C, S)
                    , F = ""
                    , N = v.split(`
`);
                for (let P of N)
                    F += "<div>" + n.htmlEscape(P) + "</div>";
                let D = '<div id="luckysheet-postil-overshow"><canvas class="arrowCanvas" width="' + I[2] + '" height="' + I[3] + '" style="position:absolute;left:' + I[0] + "px;top:" + I[1] + 'px;z-index:100;pointer-events:none;"></canvas><div style="width:' + (A - 12) + "px;min-height:" + (R - 12) + "px;color:#000;padding:5px;border:1px solid #000;background-color:rgb(255,255,225);position:absolute;left:" + _ + "px;top:" + T + 'px;z-index:100;">' + F + "</div></div>";
                $(D).appendTo($("#luckysheet-cell-main"));
                let E = $("#luckysheet-postil-overshow .arrowCanvas").get(0).getContext("2d");
                n.drawArrow(E, I[4], I[5], I[6], I[7])
            },
            getArrowCanvasSize: function (e, n, t, l) {
                let a = t - 5;
                e < t && (a = e - 5);
                let o = l - 5;
                n < l && (o = n - 5);
                let s = Math.abs(e - t) + 10
                    , u = Math.abs(n - l) + 10
                    , d = s - 5
                    , f = 5;
                e < t && (d = 5,
                    f = s - 5);
                let m = u - 5
                    , g = 5;
                return n < l && (m = 5,
                    g = u - 5),
                    [a, o, s, u, d, m, f, g]
            },
            drawArrow: function (e, n, t, l, a, o, s, u, d) {
                o = L(o) == "undefined" ? 30 : o,
                    s = L(s) == "undefined" ? 6 : s,
                    u = L(u) == "undefined" ? 1 : u,
                    d = L(d) == "undefined" ? "#000" : d;
                let f = Math.atan2(t - a, n - l) * 180 / Math.PI
                    , m = (f + o) * Math.PI / 180
                    , g = (f - o) * Math.PI / 180
                    , y = s * Math.cos(m)
                    , v = s * Math.sin(m)
                    , k = s * Math.cos(g)
                    , b = s * Math.sin(g);
                e.save(),
                    e.beginPath();
                let w = n - y
                    , x = t - v;
                e.moveTo(w, x),
                    e.moveTo(n, t),
                    e.lineTo(l, a),
                    e.lineWidth = u,
                    e.strokeStyle = d,
                    e.stroke(),
                    w = l + y,
                    x = a + v,
                    e.moveTo(w, x),
                    e.lineTo(l, a),
                    w = l + k,
                    x = a + b,
                    e.lineTo(w, x),
                    e.fillStyle = d,
                    e.fill(),
                    e.restore()
            },
            buildAllPs: function (e) {
                let n = this;
                $("#luckysheet-cell-main #luckysheet-postil-showBoxs").empty();
                for (let t = 0; t < e.length; t++)
                    for (let l = 0; l < e[0].length; l++)
                        if (e[t][l] != null && e[t][l].ps != null) {
                            let a = e[t][l].ps;
                            n.buildPs(t, l, a)
                        }
                n.init()
            },
            buildPs: function (e, n, t) {
                if ($("#luckysheet-postil-show_" + e + "_" + n).length > 0 && $("#luckysheet-postil-show_" + e + "_" + n).remove(),
                    t == null)
                    return;
                let l = this;
                if (t.isshow == null ? !1 : t.isshow) {
                    let o = h.visibledatarow[e]
                        , s = e - 1 == -1 ? 0 : h.visibledatarow[e - 1]
                        , u = h.visibledatacolumn[n]
                        , d = n - 1 == -1 ? 0 : h.visibledatacolumn[n - 1]
                        , f = be.mergeborer(h.flowdata, e, n);
                    f && (o = f.row[1],
                        s = f.row[0],
                        u = f.column[1],
                        d = f.column[0]);
                    let m = u
                        , g = s
                        , y = t.left == null ? m + 18 * h.zoomRatio : t.left * h.zoomRatio
                        , v = t.top == null ? g - 18 * h.zoomRatio : t.top * h.zoomRatio
                        , k = t.width == null ? l.defaultWidth * h.zoomRatio : t.width * h.zoomRatio
                        , b = t.height == null ? l.defaultHeight * h.zoomRatio : t.height * h.zoomRatio
                        , w = t.value == null ? "" : t.value;
                    v < 0 && (v = 2);
                    let x = l.getArrowCanvasSize(y, v, m, g)
                        , C = ""
                        , S = w.split(`
`);
                    for (let A of S)
                        C += "<div>" + l.htmlEscape(A) + "</div>";
                    let _ = '<div id="luckysheet-postil-show_' + e + "_" + n + '" class="luckysheet-postil-show"><canvas class="arrowCanvas" width="' + x[2] + '" height="' + x[3] + '" style="position:absolute;left:' + x[0] + "px;top:" + x[1] + 'px;z-index:100;pointer-events:none;"></canvas><div class="luckysheet-postil-show-main" style="width:' + k + "px;height:" + b + "px;color:#000;padding:5px;border:1px solid #000;background-color:rgb(255,255,225);position:absolute;left:" + y + "px;top:" + v + 'px;box-sizing:border-box;z-index:100;"><div class="luckysheet-postil-dialog-move"><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-t" data-type="t"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-r" data-type="r"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-b" data-type="b"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-l" data-type="l"></div></div><div class="luckysheet-postil-dialog-resize" style="display:none;"><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lt" data-type="lt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-mt" data-type="mt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lm" data-type="lm"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rm" data-type="rm"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rt" data-type="rt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lb" data-type="lb"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-mb" data-type="mb"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rb" data-type="rb"></div></div><div style="width:100%;height:100%;overflow:hidden;"><div class="formulaInputFocus" style="width:' + (k - 12) + "px;height:" + (b - 12) + 'px;line-height:20px;box-sizing:border-box;text-align: center;;word-break:break-all;" spellcheck="false" contenteditable="true">' + C + "</div></div></div></div>";
                    $(_).appendTo($("#luckysheet-cell-main #luckysheet-postil-showBoxs"));
                    let T = $("#luckysheet-postil-show_" + e + "_" + n + " .arrowCanvas").get(0).getContext("2d");
                    l.drawArrow(T, x[4], x[5], x[6], x[7])
                }
            },
            newPs: function (e, n) {
                if (!It(h.currentSheetIndex, "editObjects") || !Je.createHookFunction("commentInsertBefore", e, n))
                    return;
                let t = this
                    , l = h.visibledatarow[e]
                    , a = e - 1 == -1 ? 0 : h.visibledatarow[e - 1]
                    , o = h.visibledatacolumn[n]
                    , s = n - 1 == -1 ? 0 : h.visibledatacolumn[n - 1]
                    , u = be.mergeborer(h.flowdata, e, n);
                u && (l = u.row[1],
                    a = u.row[0],
                    o = u.column[1],
                    s = u.column[0]);
                let d = o
                    , f = a
                    , m = d + 18 * h.zoomRatio
                    , g = f - 18 * h.zoomRatio;
                g < 0 && (g = 2);
                let y = t.defaultWidth * h.zoomRatio
                    , v = t.defaultHeight * h.zoomRatio
                    , k = t.getArrowCanvasSize(m, g, d, f)
                    , b = '<div id="luckysheet-postil-show_' + e + "_" + n + '" class="luckysheet-postil-show luckysheet-postil-show-active"><canvas class="arrowCanvas" width="' + k[2] + '" height="' + k[3] + '" style="position:absolute;left:' + k[0] + "px;top:" + k[1] + 'px;z-index:100;pointer-events:none;"></canvas><div class="luckysheet-postil-show-main" style="width:' + y + "px;height:" + v + "px;color:#000;padding:5px;border:1px solid #000;background-color:rgb(255,255,225);position:absolute;left:" + m + "px;top:" + g + 'px;box-sizing:border-box;z-index:100;"><div class="luckysheet-postil-dialog-move"><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-t" data-type="t"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-r" data-type="r"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-b" data-type="b"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-l" data-type="l"></div></div><div class="luckysheet-postil-dialog-resize"><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lt" data-type="lt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-mt" data-type="mt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lm" data-type="lm"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rm" data-type="rm"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rt" data-type="rt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lb" data-type="lb"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-mb" data-type="mb"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rb" data-type="rb"></div></div><div style="width:100%;height:100%;overflow:hidden;"><div class="formulaInputFocus" style="width:132px;height:72px;line-height:20px;box-sizing:border-box;text-align: center;word-break:break-all;" spellcheck="false" contenteditable="true"></div></div></div></div>';
                $(b).appendTo($("#luckysheet-cell-main #luckysheet-postil-showBoxs"));
                let w = $("#luckysheet-postil-show_" + e + "_" + n + " .arrowCanvas").get(0).getContext("2d");
                t.drawArrow(w, k[4], k[5], k[6], k[7]),
                    $("#luckysheet-postil-show_" + e + "_" + n + " .formulaInputFocus").focus(),
                    t.init();
                let x = we.deepCopyFlowData(h.flowdata)
                    , C = [];
                x[e][n] == null && (x[e][n] = {}),
                    x[e][n].ps = {
                        left: null,
                        top: null,
                        width: null,
                        height: null,
                        value: "",
                        isshow: !1
                    },
                    C.push(e + "_" + n),
                    t.ref(x, C),
                    setTimeout(() => {
                        Je.createHookFunction("commentInsertAfter", e, n, x[e][n])
                    }
                        , 0)
            },
            editPs: function (e, n) {
                let t = this;
                if (!!It(h.currentSheetIndex, "editObjects")) {
                    if ($("#luckysheet-postil-show_" + e + "_" + n).length > 0)
                        $("#luckysheet-postil-show_" + e + "_" + n).show(),
                            $("#luckysheet-postil-show_" + e + "_" + n).addClass("luckysheet-postil-show-active"),
                            $("#luckysheet-postil-show_" + e + "_" + n).find(".luckysheet-postil-dialog-resize").show();
                    else {
                        let l = h.flowdata[e][n].ps
                            , a = h.visibledatarow[e]
                            , o = e - 1 == -1 ? 0 : h.visibledatarow[e - 1]
                            , s = h.visibledatacolumn[n]
                            , u = n - 1 == -1 ? 0 : h.visibledatacolumn[n - 1]
                            , d = be.mergeborer(h.flowdata, e, n);
                        d && (a = d.row[1],
                            o = d.row[0],
                            s = d.column[1],
                            u = d.column[0]);
                        let f = s
                            , m = o
                            , g = l.left == null ? f + 18 * h.zoomRatio : l.left * h.zoomRatio
                            , y = l.top == null ? m - 18 * h.zoomRatio : l.top * h.zoomRatio
                            , v = l.width == null ? t.defaultWidth * h.zoomRatio : l.width * h.zoomRatio
                            , k = l.height == null ? t.defaultHeight * h.zoomRatio : l.height * h.zoomRatio
                            , b = l.value == null ? "" : l.value;
                        y < 0 && (y = 2);
                        let w = t.getArrowCanvasSize(g, y, f, m)
                            , x = ""
                            , C = b.split(`
`);
                        for (let T of C)
                            x += "<div>" + t.htmlEscape(T) + "</div>";
                        let S = '<div id="luckysheet-postil-show_' + e + "_" + n + '" class="luckysheet-postil-show luckysheet-postil-show-active"><canvas class="arrowCanvas" width="' + w[2] + '" height="' + w[3] + '" style="position:absolute;left:' + w[0] + "px;top:" + w[1] + 'px;z-index:100;pointer-events:none;"></canvas><div class="luckysheet-postil-show-main" style="width:' + v + "px;height:" + k + "px;color:#000;padding:5px;border:1px solid #000;background-color:rgb(255,255,225);position:absolute;left:" + g + "px;top:" + y + 'px;box-sizing:border-box;z-index:100;"><div class="luckysheet-postil-dialog-move"><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-t" data-type="t"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-r" data-type="r"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-b" data-type="b"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-l" data-type="l"></div></div><div class="luckysheet-postil-dialog-resize"><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lt" data-type="lt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-mt" data-type="mt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lm" data-type="lm"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rm" data-type="rm"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rt" data-type="rt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lb" data-type="lb"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-mb" data-type="mb"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rb" data-type="rb"></div></div><div style="width:100%;height:100%;overflow:hidden;"><div class="formulaInputFocus" style="width:' + (v - 12) + "px;height:" + (k - 12) + 'px;line-height:20px;box-sizing:border-box;text-align: center;;word-break:break-all;" spellcheck="false" contenteditable="true">' + x + "</div></div></div></div>";
                        $(S).appendTo($("#luckysheet-cell-main #luckysheet-postil-showBoxs"));
                        let _ = $("#luckysheet-postil-show_" + e + "_" + n + " .arrowCanvas").get(0).getContext("2d");
                        t.drawArrow(_, w[4], w[5], w[6], w[7])
                    }
                    $("#luckysheet-postil-show_" + e + "_" + n + " .formulaInputFocus").focus(),
                        xr($("#luckysheet-postil-show_" + e + "_" + n + " .formulaInputFocus").get(0)),
                        t.init()
                }
            },
            delPs: function (e, n) {
                if (!It(h.currentSheetIndex, "editObjects") || !Je.createHookFunction("commentDeleteBefore", e, n, h.flowdata[e][n]))
                    return;
                $("#luckysheet-postil-show_" + e + "_" + n).length > 0 && $("#luckysheet-postil-show_" + e + "_" + n).remove();
                let t = we.deepCopyFlowData(h.flowdata)
                    , l = [];
                delete t[e][n].ps,
                    l.push(e + "_" + n),
                    this.ref(t, l),
                    setTimeout(() => {
                        Je.createHookFunction("commentDeleteAfter", e, n, h.flowdata[e][n])
                    }
                        , 0)
            },
            showHidePs: function (e, n) {
                let t = this
                    , l = h.flowdata[e][n].ps
                    , a = l.isshow
                    , o = we.deepCopyFlowData(h.flowdata)
                    , s = [];
                if (a)
                    o[e][n].ps.isshow = !1,
                        $("#luckysheet-postil-show_" + e + "_" + n).remove();
                else {
                    o[e][n].ps.isshow = !0;
                    let u = h.visibledatarow[e]
                        , d = e - 1 == -1 ? 0 : h.visibledatarow[e - 1]
                        , f = h.visibledatacolumn[n]
                        , m = n - 1 == -1 ? 0 : h.visibledatacolumn[n - 1]
                        , g = be.mergeborer(h.flowdata, e, n);
                    g && (u = g.row[1],
                        d = g.row[0],
                        f = g.column[1],
                        m = g.column[0]);
                    let y = $("#luckysheet-cell-main").scrollLeft()
                        , v = $("#luckysheet-cell-main").scrollTop()
                        , k = f
                        , b = d;
                    W.freezenverticaldata != null && k < W.freezenverticaldata[0] - W.freezenverticaldata[2] && (k += y),
                        W.freezenhorizontaldata != null && b < W.freezenhorizontaldata[0] - W.freezenhorizontaldata[2] && (b += v);
                    let w = l.left == null ? k + 18 * h.zoomRatio : l.left * h.zoomRatio
                        , x = l.top == null ? b - 18 * h.zoomRatio : l.top * h.zoomRatio
                        , C = l.width == null ? t.defaultWidth * h.zoomRatio : l.width * h.zoomRatio
                        , S = l.height == null ? t.defaultHeight * h.zoomRatio : l.height * h.zoomRatio
                        , _ = l.value == null ? "" : l.value;
                    x < 0 && (x = 2);
                    let T = t.getArrowCanvasSize(w, x, k, b)
                        , A = ""
                        , R = _.split(`
`);
                    for (let N of R)
                        A += "<div>" + t.htmlEscape(N) + "</div>";
                    let I = '<div id="luckysheet-postil-show_' + e + "_" + n + '" class="luckysheet-postil-show"><canvas class="arrowCanvas" width="' + T[2] + '" height="' + T[3] + '" style="position:absolute;left:' + T[0] + "px;top:" + T[1] + 'px;z-index:100;pointer-events:none;"></canvas><div class="luckysheet-postil-show-main" style="width:' + C + "px;height:" + S + "px;color:#000;padding:5px;border:1px solid #000;background-color:rgb(255,255,225);position:absolute;left:" + w + "px;top:" + x + 'px;box-sizing:border-box;z-index:100;"><div class="luckysheet-postil-dialog-move"><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-t" data-type="t"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-r" data-type="r"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-b" data-type="b"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-l" data-type="l"></div></div><div class="luckysheet-postil-dialog-resize" style="display:none;"><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lt" data-type="lt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-mt" data-type="mt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lm" data-type="lm"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rm" data-type="rm"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rt" data-type="rt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lb" data-type="lb"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-mb" data-type="mb"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rb" data-type="rb"></div></div><div style="width:100%;height:100%;overflow:hidden;"><div class="formulaInputFocus" style="width:' + (C - 12) + "px;height:" + (S - 12) + 'px;line-height:20px;box-sizing:border-box;text-align: center;;word-break:break-all;" spellcheck="false" contenteditable="true">' + A + "</div></div></div></div>";
                    $(I).appendTo($("#luckysheet-cell-main #luckysheet-postil-showBoxs"));
                    let F = $("#luckysheet-postil-show_" + e + "_" + n + " .arrowCanvas").get(0).getContext("2d");
                    t.drawArrow(F, T[4], T[5], T[6], T[7]),
                        t.init()
                }
                s.push(e + "_" + n),
                    t.ref(o, s)
            },
            showHideAllPs: function () {
                let e = this
                    , n = we.deepCopyFlowData(h.flowdata)
                    , t = !0
                    , l = [];
                for (let o = 0; o < n.length; o++)
                    for (let s = 0; s < n[0].length; s++)
                        n[o] != null && n[o][s] != null && n[o][s].ps != null && (l.push(o + "_" + s),
                            n[o][s].ps.isshow || (t = !1));
                let a = [];
                if (l.length > 0)
                    if (t) {
                        $("#luckysheet-cell-main #luckysheet-postil-showBoxs").empty();
                        for (let o = 0; o < l.length; o++) {
                            let s = l[o].split("_")[0]
                                , u = l[o].split("_")[1];
                            n[s][u].ps.isshow && (n[s][u].ps.isshow = !1,
                                a.push(l[o]))
                        }
                    } else
                        for (let o = 0; o < l.length; o++) {
                            let s = l[o].split("_")[0]
                                , u = l[o].split("_")[1]
                                , d = n[s][u].ps;
                            if (!d.isshow) {
                                let f = h.visibledatarow[s]
                                    , m = s - 1 == -1 ? 0 : h.visibledatarow[s - 1]
                                    , g = h.visibledatacolumn[u]
                                    , y = u - 1 == -1 ? 0 : h.visibledatacolumn[u - 1]
                                    , v = be.mergeborer(h.flowdata, s, u);
                                v && (f = v.row[1],
                                    m = v.row[0],
                                    g = v.column[1],
                                    y = v.column[0]);
                                let k = $("#luckysheet-cell-main").scrollLeft()
                                    , b = $("#luckysheet-cell-main").scrollTop()
                                    , w = g
                                    , x = m;
                                W.freezenverticaldata != null && w < W.freezenverticaldata[0] - W.freezenverticaldata[2] && (w += k),
                                    W.freezenhorizontaldata != null && x < W.freezenhorizontaldata[0] - W.freezenhorizontaldata[2] && (x += b);
                                let C = d.left == null ? w + 18 * h.zoomRatio : d.left * h.zoomRatio
                                    , S = d.top == null ? x - 18 * h.zoomRatio : d.top * h.zoomRatio
                                    , _ = d.width == null ? e.defaultWidth * h.zoomRatio : d.width * h.zoomRatio
                                    , T = d.height == null ? e.defaultHeight * h.zoomRatio : d.height * h.zoomRatio
                                    , A = d.value == null ? "" : d.value;
                                S < 0 && (S = 2);
                                let R = e.getArrowCanvasSize(C, S, w, x)
                                    , I = ""
                                    , F = A.split(`
`);
                                for (let E of F)
                                    I += "<div>" + e.htmlEscape(E) + "</div>";
                                let N = '<div id="luckysheet-postil-show_' + s + "_" + u + '" class="luckysheet-postil-show"><canvas class="arrowCanvas" width="' + R[2] + '" height="' + R[3] + '" style="position:absolute;left:' + R[0] + "px;top:" + R[1] + 'px;z-index:100;pointer-events:none;"></canvas><div class="luckysheet-postil-show-main" style="width:' + _ + "px;height:" + T + "px;color:#000;padding:5px;border:1px solid #000;background-color:rgb(255,255,225);position:absolute;left:" + C + "px;top:" + S + 'px;box-sizing:border-box;z-index:100;"><div class="luckysheet-postil-dialog-move"><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-t" data-type="t"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-r" data-type="r"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-b" data-type="b"></div><div class="luckysheet-postil-dialog-move-item luckysheet-postil-dialog-move-item-l" data-type="l"></div></div><div class="luckysheet-postil-dialog-resize" style="display:none;"><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lt" data-type="lt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-mt" data-type="mt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lm" data-type="lm"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rm" data-type="rm"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rt" data-type="rt"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-lb" data-type="lb"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-mb" data-type="mb"></div><div class="luckysheet-postil-dialog-resize-item luckysheet-postil-dialog-resize-item-rb" data-type="rb"></div></div><div style="width:100%;height:100%;overflow:hidden;"><div class="formulaInputFocus" style="width:' + (_ - 12) + "px;height:" + (T - 12) + 'px;line-height:20px;box-sizing:border-box;text-align: center;;word-break:break-all;" spellcheck="false" contenteditable="true">' + I + "</div></div></div></div>";
                                $(N).appendTo($("#luckysheet-cell-main #luckysheet-postil-showBoxs"));
                                let D = $("#luckysheet-postil-show_" + s + "_" + u + " .arrowCanvas").get(0).getContext("2d");
                                e.drawArrow(D, R[4], R[5], R[6], R[7]),
                                    n[s][u].ps.isshow = !0,
                                    a.push(l[o])
                            }
                        }
                e.ref(n, a),
                    e.init()
            },
            removeActivePs: function () {
                if ($("#luckysheet-postil-showBoxs .luckysheet-postil-show-active").length > 0) {
                    let e = $("#luckysheet-postil-showBoxs .luckysheet-postil-show-active").attr("id")
                        , n = e.split("luckysheet-postil-show_")[1].split("_")[0]
                        , t = e.split("luckysheet-postil-show_")[1].split("_")[1]
                        , l = $("#" + e).find(".formulaInputFocus").html().replaceAll("<div>", `
`).replaceAll(/<(.*)>.*?|<(.*) \/>/g, "").trim();
                    if (!Je.createHookFunction("commentUpdateBefore", n, t, l)) {
                        h.flowdata[n][t].ps.isshow || $("#" + e).remove();
                        return
                    }
                    let a = lsDeepCopyObject(h.flowdata[n][t]);
                    $("#" + e).removeClass("luckysheet-postil-show-active"),
                        $("#" + e).find(".luckysheet-postil-dialog-resize").hide(),
                        $("#" + e).find(".arrowCanvas").css("z-index", 100),
                        $("#" + e).find(".luckysheet-postil-show-main").css("z-index", 100);
                    let o = we.deepCopyFlowData(h.flowdata)
                        , s = [];
                    o[n][t].ps.value = l,
                        s.push(n + "_" + t),
                        this.ref(o, s),
                        o[n][t].ps.isshow || $("#" + e).remove(),
                        setTimeout(() => {
                            Je.createHookFunction("commentUpdateAfter", n, t, a, o[n][t])
                        }
                            , 0)
                }
            },
            ref: function (e, n) {
                if (h.clearjfundo && (h.jfundo.length = 0,
                    h.jfredo.push({
                        type: "postil",
                        data: h.flowdata,
                        curdata: e,
                        sheetIndex: h.currentSheetIndex,
                        rc: n
                    })),
                    h.flowdata = e,
                    we.webWorkerFlowDataCache(h.flowdata),
                    h.luckysheetfile[K(h.currentSheetIndex)].data = h.flowdata,
                    ne.allowUpdate)
                    for (let t = 0; t < n.length; t++) {
                        let l = n[t].split("_")[0]
                            , a = n[t].split("_")[1];
                        ne.saveParam("v", h.currentSheetIndex, h.flowdata[l][a], {
                            r: l,
                            c: a
                        })
                    }
                setTimeout(function () {
                    He()
                }, 1)
            },
            positionSync: function () {
                let e = this;
                $("#luckysheet-postil-showBoxs .luckysheet-postil-show").each(function (n, t) {
                    let l = $(t).attr("id")
                        , a = l.split("luckysheet-postil-show_")[1].split("_")[0]
                        , o = l.split("luckysheet-postil-show_")[1].split("_")[1]
                        , s = h.flowdata[a][o];
                    s != null && s.ps != null ? e.buildPs(a, o, s.ps) : $("#" + l).hide()
                })
            },
            htmlEscape: function (e) {
                return e.replace(/[<>"&]/g, function (n, t, l) {
                    switch (console.log(n, t, l),
                    n) {
                        case "<":
                            return "&lt";
                        case ">":
                            return "&gt";
                        case "&":
                            return "&amp";
                        case '"':
                            return "&quot;"
                    }
                })
            }
        },
            Ve = rp
    }
    );

export { Ve, jr };
