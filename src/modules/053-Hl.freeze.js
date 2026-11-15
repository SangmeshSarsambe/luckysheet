import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { lsDeepCopyObject } from "./026-Kt.flowdata-control.js";
import { Pr, ot } from "./031-Pr.js";
import { Qt, Rt, Xl } from "./032-Xl.js";
import { Dl, kn } from "./044-kn.js";
import { Ve, jr } from "./050-jr.postil.js";
import { Zs, dropCell } from "./052-Zs.drop-cell-autofill.js";
import { Gt, redrawGrid } from "./063-Gt.refresh-undo.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { Xt, showSelectionHighlight } from "./093-Xt.js";
import { be, nl } from "./098-nl.menu-button.js";

    var cn, freeze, Hl = lazyInit(() => {
        Et();
        Pr();
        Xt();
        kn();
        Jt();
        nl();
        jr();
        Zs();
        Xl();
        Ze();
        vt();
        Gt();
        cn = {
            freezenHorizontalHTML: '<div id="luckysheet-freezebar-horizontal" class="luckysheet-freezebar" tabindex="0"><div class="luckysheet-freezebar-handle luckysheet-freezebar-horizontal-handle" ><div class="luckysheet-freezebar-handle-bar luckysheet-freezebar-horizontal-handle-title" ></div><div class="luckysheet-freezebar-handle-bar luckysheet-freezebar-horizontal-handle-bar" ></div></div><div class="luckysheet-freezebar-drop luckysheet-freezebar-horizontal-drop" ><div class="luckysheet-freezebar-drop-bar luckysheet-freezebar-horizontal-drop-title" ></div><div class="luckysheet-freezebar-drop-bar luckysheet-freezebar-horizontal-drop-bar" >&nbsp;</div></div></div>',
            freezenVerticalHTML: '<div id="luckysheet-freezebar-vertical" class="luckysheet-freezebar" tabindex="0"><div class="luckysheet-freezebar-handle luckysheet-freezebar-vertical-handle" ><div class="luckysheet-freezebar-handle-bar luckysheet-freezebar-vertical-handle-title" ></div><div class="luckysheet-freezebar-handle-bar luckysheet-freezebar-vertical-handle-bar" ></div></div><div class="luckysheet-freezebar-drop luckysheet-freezebar-vertical-drop" ><div class="luckysheet-freezebar-drop-bar luckysheet-freezebar-vertical-drop-title" ></div><div class="luckysheet-freezebar-drop-bar luckysheet-freezebar-vertical-drop-bar" >&nbsp;</div></div></div>',
            initialHorizontal: !0,
            initialVertical: !0,
            horizontalmovestate: !1,
            horizontalmoveposition: null,
            verticalmovestate: !1,
            verticalmoveposition: null,
            windowHeight: null,
            windowWidth: null,
            freezenhorizontaldata: null,
            freezenverticaldata: null,
            freezenRealFirstRowColumn: !0,
            cutVolumn: function (e, n) {
                if (n <= 0)
                    return e;
                let t = e.slice(0, n)
                    , l = t[t.length - 1];
                return e.slice(n)
            },
            cancelFreezenVertical: function (e) {
                let n = this
                    , l = getLocale().freezen
                    , a = `
            <div class="luckysheet-toolbar-button-outer-box luckysheet-inline-block"
            style="user-select: none;">
                <div class="luckysheet-toolbar-button-inner-box luckysheet-inline-block"
                style="user-select: none;">
                    <div class="luckysheet-icon luckysheet-inline-block " style="user-select: none;">
                        <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-function iconfont luckysheet-iconfont-dongjie1"
                        style="user-select: none;">
                        </div>
                    </div>
                    <div class="luckysheet-toolbar-menu-button-caption luckysheet-inline-block"
                    style="user-select: none;">
                        ${l.default}
                    </div>
                </div>
            </div>
        `;
                $("#luckysheet-freezen-btn-horizontal").html(a),
                    $("#luckysheet-freezen-btn-vertical").html('<i class="fa fa-indent"></i> ' + l.freezenColumn),
                    n.freezenverticaldata = null;
                let o = $("#luckysheet-freezebar-vertical").is(":visible");
                $("#luckysheet-freezebar-vertical").hide(),
                    e == null && (e = store.currentSheetIndex);
                let s = store.luckysheetfile[sheetPosition(e)];
                s.freezen != null && (s.freezen.vertical = null),
                    s.frozen != null && o && server.saveParam("all", e, s.frozen, {
                        k: "frozen"
                    })
            },
            createFreezenVertical: function (e, n) {
                let t = this;
                if (t.initialVertical) {
                    t.initialVertical = !1,
                        $("#luckysheet-grid-window-1").append(t.freezenVerticalHTML),
                        $("#luckysheet-freezebar-vertical").find(".luckysheet-freezebar-vertical-drop").hover(function () {
                            $(this).parent().addClass("luckysheet-freezebar-hover")
                        }, function () {
                            $(this).parent().removeClass("luckysheet-freezebar-hover")
                        }),
                        $("#luckysheet-freezebar-vertical").find(".luckysheet-freezebar-vertical-drop").mousedown(function () {
                            t.verticalmovestate = !0,
                                t.verticalmoveposition = $(this).position().left,
                                t.windowWidth = $("#luckysheet-grid-window-1").width(),
                                $(this).parent().addClass("luckysheet-freezebar-active"),
                                $("#luckysheet-freezebar-vertical").find(".luckysheet-freezebar-vertical-handle").css("cursor", "-webkit-grabbing")
                        });
                    let a = $("#luckysheet-grid-window-1").height();
                    $("#luckysheet-freezebar-vertical").find(".luckysheet-freezebar-vertical-handle").css({
                        height: a - 10,
                        width: "4px",
                        cursor: "-webkit-grab",
                        top: "0px"
                    }).end().find(".luckysheet-freezebar-vertical-drop").css({
                        height: a - 10,
                        width: "4px",
                        top: "0px",
                        cursor: "-webkit-grab"
                    })
                }
                if (e == null) {
                    if (t.freezenRealFirstRowColumn) {
                        let a = 0;
                        n = store.visibledatacolumn[a] - 2 + store.rowHeaderWidth,
                            e = [store.visibledatacolumn[a], a + 1, 0, t.cutVolumn(store.visibledatacolumn, a + 1), n]
                    } else {
                        let a = $("#luckysheet-cell-main").scrollLeft()
                            , o = ot(store.visibledatacolumn, a);
                        o == -1 && (o = 0),
                            n = store.visibledatacolumn[o] - 2 - a + store.rowHeaderWidth,
                            e = [store.visibledatacolumn[o], o + 1, a, t.cutVolumn(store.visibledatacolumn, o + 1), n]
                    }
                    t.saveFreezen(null, null, e, n)
                }
                t.freezenverticaldata = e;
                let l = `
            <div class="luckysheet-toolbar-button-outer-box luckysheet-inline-block"
            style="user-select: none;">
                <div class="luckysheet-toolbar-button-inner-box luckysheet-inline-block"
                style="user-select: none;">
                    <div class="luckysheet-icon luckysheet-inline-block " style="user-select: none;">
                        <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-function iconfont luckysheet-iconfont-dongjie1"
                        style="user-select: none;">
                        </div>
                    </div>
                    <div class="luckysheet-toolbar-menu-button-caption luckysheet-inline-block"
                    style="user-select: none;">
                        ${getLocale().freezen.freezenCancel}
                    </div>
                </div>
            </div>
        `;
                $("#luckysheet-freezen-btn-horizontal").html(l),
                    $("#luckysheet-freezebar-vertical").show().find(".luckysheet-freezebar-vertical-handle").css({
                        left: n
                    }).end().find(".luckysheet-freezebar-vertical-drop").css({
                        left: n
                    })
            },
            saveFreezen: function (e, n, t, l) {
                let a = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
                a.freezen == null && (a.freezen = {}),
                    e != null && (a.freezen.horizontal == null && (a.freezen.horizontal = {}),
                        a.freezen.horizontal.freezenhorizontaldata = e,
                        a.freezen.horizontal.top = n),
                    t != null && (a.freezen.vertical == null && (a.freezen.vertical = {}),
                        a.freezen.vertical.freezenverticaldata = t,
                        a.freezen.vertical.left = l),
                    a.frozen != null && server.saveParam("all", store.currentSheetIndex, a.frozen, {
                        k: "frozen"
                    })
            },
            initialFreezen: function (e) {
                let n = this;
                n.frozenTofreezen();
                let t = store.luckysheetfile[sheetPosition(e)];
                t.freezen != null && t.freezen.horizontal != null && t.freezen.horizontal.freezenhorizontaldata != null ? n.createFreezenHorizontal(t.freezen.horizontal.freezenhorizontaldata, t.freezen.horizontal.top) : n.cancelFreezenHorizontal(e),
                    t.freezen != null && t.freezen.vertical != null && t.freezen.vertical.freezenverticaldata != null ? n.createFreezenVertical(t.freezen.vertical.freezenverticaldata, t.freezen.vertical.left) : n.cancelFreezenVertical(e),
                    n.createAssistCanvas()
            },
            changeFreezenIndex: function (e, n) {
                let t = this;
                if (n == "v" && t.freezenverticaldata != null) {
                    let l = t.freezenverticaldata[1]
                        , a = ot(store.visibledatacolumn, $("#luckysheet-cell-main").scrollLeft());
                    e - a < l && (e = e - a)
                } else if (n == "h" && t.freezenhorizontaldata != null) {
                    let l = t.freezenhorizontaldata[1]
                        , a = ot(store.visibledatarow, $("#luckysheet-cell-main").scrollTop());
                    e - a < l && (e = e - a)
                }
                return e
            },
            scrollFreezen: function () {
                let e = this, n, t = store.luckysheet_select_save[0].row_focus;
                t == store.luckysheet_select_save[0].row[0] ? n = store.luckysheet_select_save[0].row[1] : t == store.luckysheet_select_save[0].row[1] && (n = store.luckysheet_select_save[0].row[0]);
                let l, a = store.luckysheet_select_save[0].column_focus;
                if (a == store.luckysheet_select_save[0].column[0] ? l = store.luckysheet_select_save[0].column[1] : a == store.luckysheet_select_save[0].column[1] && (l = store.luckysheet_select_save[0].column[0]),
                    e.freezenverticaldata != null) {
                    let o = e.freezenverticaldata[1]
                        , s = ot(e.freezenverticaldata[3], $("#luckysheet-cell-main").scrollLeft())
                        , u = e.freezenverticaldata[4];
                    o += s,
                        l >= store.visibledatacolumn.length && (l = store.visibledatacolumn.length - 1),
                        o >= store.visibledatacolumn.length && (o = store.visibledatacolumn.length - 1);
                    let d = store.visibledatacolumn[l]
                        , f = store.visibledatacolumn[o];
                    d <= f + u && setTimeout(function () {
                        $("#luckysheet-scrollbar-x").scrollLeft(0)
                    }, 100)
                }
                if (e.freezenhorizontaldata != null) {
                    let o = e.freezenhorizontaldata[1]
                        , s = ot(e.freezenhorizontaldata[3], $("#luckysheet-cell-main").scrollTop())
                        , u = e.freezenhorizontaldata[4];
                    o += s,
                        n >= store.visibledatarow.length && (n = store.visibledatarow.length - 1),
                        o >= store.visibledatarow.length && (o = store.visibledatarow.length - 1);
                    let d = store.visibledatarow[n]
                        , f = store.visibledatarow[o];
                    d <= f + u && setTimeout(function () {
                        $("#luckysheet-scrollbar-y").scrollTop(0)
                    }, 100)
                }
            },
            cancelFreezenHorizontal: function (e) {
                let n = this
                    , t = `
            <div class="luckysheet-toolbar-button-outer-box luckysheet-inline-block"
            style="user-select: none;">
                <div class="luckysheet-toolbar-button-inner-box luckysheet-inline-block"
                style="user-select: none;">
                    <div class="luckysheet-icon luckysheet-inline-block " style="user-select: none;">
                        <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-function iconfont luckysheet-iconfont-dongjie1"
                        style="user-select: none;">
                        </div>
                    </div>
                    <div class="luckysheet-toolbar-menu-button-caption luckysheet-inline-block"
                    style="user-select: none;">
                        ${getLocale().freezen.default}
                    </div>
                </div>
            </div>
        `;
                $("#luckysheet-freezen-btn-horizontal").html(t),
                    n.freezenhorizontaldata = null;
                let l = $("#luckysheet-freezebar-horizontal").is(":visible");
                $("#luckysheet-freezebar-horizontal").hide(),
                    e == null && (e = store.currentSheetIndex);
                let a = store.luckysheetfile[sheetPosition(e)];
                a.freezen != null && (a.freezen.horizontal = null),
                    a.frozen != null && l && server.saveParam("all", e, a.frozen, {
                        k: "frozen"
                    })
            },
            createFreezenHorizontal: function (e, n) {
                let t = this;
                if (t.initialHorizontal) {
                    t.initialHorizontal = !1,
                        $("#luckysheet-grid-window-1").append(t.freezenHorizontalHTML),
                        $("#luckysheet-freezebar-horizontal").find(".luckysheet-freezebar-horizontal-drop").hover(function () {
                            $(this).parent().addClass("luckysheet-freezebar-hover")
                        }, function () {
                            $(this).parent().removeClass("luckysheet-freezebar-hover")
                        }),
                        $("#luckysheet-freezebar-horizontal").find(".luckysheet-freezebar-horizontal-drop").mousedown(function () {
                            t.horizontalmovestate = !0,
                                t.horizontalmoveposition = $(this).position().top,
                                t.windowHeight = $("#luckysheet-grid-window-1").height(),
                                $(this).parent().addClass("luckysheet-freezebar-active"),
                                $("#luckysheet-freezebar-horizontal").find(".luckysheet-freezebar-horizontal-handle").css("cursor", "-webkit-grabbing")
                        });
                    let a = $("#luckysheet-grid-window-1").width();
                    $("#luckysheet-freezebar-horizontal").find(".luckysheet-freezebar-horizontal-handle").css({
                        width: a - 10,
                        height: "4px",
                        cursor: "-webkit-grab",
                        left: "0px"
                    }).end().find(".luckysheet-freezebar-horizontal-drop").css({
                        width: a - 10,
                        height: "4px",
                        left: "0px",
                        cursor: "-webkit-grab"
                    })
                }
                if (e == null) {
                    let a;
                    if (t.freezenRealFirstRowColumn)
                        a = 0,
                            n = store.visibledatarow[a] - 2 + store.columnHeaderHeight,
                            e = [store.visibledatarow[a], a + 1, 0, t.cutVolumn(store.visibledatarow, a + 1), n],
                            t.saveFreezen(e, n, null, null),
                            setTimeout(() => {
                                cn.createAssistCanvas(),
                                    redrawGrid()
                            }
                            );
                    else {
                        let o = $("#luckysheet-cell-main").scrollTop();
                        a = ot(store.visibledatarow, o),
                            a == -1 && (a = 0),
                            n = store.visibledatarow[a] - 2 - o + store.columnHeaderHeight,
                            e = [store.visibledatarow[a], a + 1, o, t.cutVolumn(store.visibledatarow, a + 1), n],
                            t.saveFreezen(e, n, null, null)
                    }
                }
                t.freezenhorizontaldata = e;
                let l = `
            <div class="luckysheet-toolbar-button-outer-box luckysheet-inline-block"
            style="user-select: none;">
                <div class="luckysheet-toolbar-button-inner-box luckysheet-inline-block"
                style="user-select: none;">
                    <div class="luckysheet-icon luckysheet-inline-block " style="user-select: none;">
                        <div aria-hidden="true" class="luckysheet-icon-img-container luckysheet-icon-img luckysheet-icon-function iconfont luckysheet-iconfont-dongjie1"
                        style="user-select: none;">
                        </div>
                    </div>
                    <div class="luckysheet-toolbar-menu-button-caption luckysheet-inline-block"
                    style="user-select: none;">
                        ${getLocale().freezen.freezenCancel}
                    </div>
                </div>
            </div>
        `;
                $("#luckysheet-freezen-btn-horizontal").html(l),
                    $("#luckysheet-freezebar-horizontal").show().find(".luckysheet-freezebar-horizontal-handle").css({
                        top: n
                    }).end().find(".luckysheet-freezebar-horizontal-drop").css({
                        top: n
                    })
            },
            createAssistCanvas: function () {
                let e = this;
                if (e.removeAssistCanvas(),
                    e.freezenverticaldata != null || e.freezenhorizontaldata != null) {
                    let n, t, l, a, o, s, u = store.luckysheetTableContentHW[0], d = store.luckysheetTableContentHW[1];
                    e.freezenverticaldata != null && e.freezenhorizontaldata != null ? (n = e.freezenhorizontaldata[0],
                        t = e.freezenhorizontaldata[1],
                        l = e.freezenhorizontaldata[2],
                        a = e.freezenverticaldata[0],
                        o = e.freezenverticaldata[1],
                        s = e.freezenverticaldata[2],
                        e.createCanvas("freezen_3", a - s, n - l + 1, store.rowHeaderWidth - 1, store.columnHeaderHeight - 1),
                        e.createCanvas("freezen_4", u - a + s, n - l + 1, a - s + store.rowHeaderWidth - 1, store.columnHeaderHeight - 1),
                        e.createCanvas("freezen_7", a - s, d - n + l - store.columnHeaderHeight, store.rowHeaderWidth - 1, n - l + store.columnHeaderHeight - 1)) : e.freezenhorizontaldata != null ? (n = e.freezenhorizontaldata[0],
                            t = e.freezenhorizontaldata[1],
                            l = e.freezenhorizontaldata[2],
                            e.createCanvas("freezen_h", u, n - l + 1, store.rowHeaderWidth - 1, store.columnHeaderHeight - 1)) : e.freezenverticaldata != null && (a = e.freezenverticaldata[0],
                                o = e.freezenverticaldata[1],
                                s = e.freezenverticaldata[2],
                                e.createCanvas("freezen_v", a - s, d, store.rowHeaderWidth - 1, store.columnHeaderHeight - 1)),
                        e.scrollAdapt()
                }
            },
            createCanvas: function (e, n, t, l, a) {
                let o = $("<canvas/>").appendTo("#luckysheet-grid-window-1").attr({
                    id: e,
                    width: Math.ceil(n * store.devicePixelRatio),
                    height: Math.ceil(t * store.devicePixelRatio)
                }).css({
                    "user-select": "none",
                    postion: "absolute",
                    left: l,
                    top: a,
                    width: n,
                    height: t,
                    "z-index": 10,
                    "pointer-events": "none"
                })
            },
            removeAssistCanvas: function () {
                $("#luckysheet-grid-window-1 > canvas").not($("#luckysheetTableContent")).remove(),
                    $("#luckysheet-cell-selected").css("z-index", 15)
            },
            scrollAdapt: function () {
                let e = this;
                if (store.luckysheet_select_save != null && store.luckysheet_select_save.length > 0 && e.scrollAdaptOfselect(),
                    $(".luckysheet-modal-dialog-image").length > 0 && typeof imageCtrl !== 'undefined' && imageCtrl && imageCtrl.images != null && e.scrollAdaptOfImage(),
                    $("#luckysheet-cell-main .luckysheet-data-visualization-chart").length > 0) {
                    let n = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].chart;
                    n != null && n.length > 0 && e.scrollAdaptOfchart()
                }
                $("#luckysheet-postil-showBoxs .luckysheet-postil-show").length > 0 && e.scrollAdaptOfpostil(),
                    $("#luckysheet-dropCell-icon").length > 0 && e.scrollAdaptOfdpicon(),
                    $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").length > 0 && e.scrollAdaptOffilteroptions()
            },
            scrollAdaptOfselect: function () {
                let e = this;
                $("#luckysheet-row-count-show").is(":visible") && $("#luckysheet-row-count-show").hide(),
                    $("#luckysheet-column-count-show").is(":visible") && $("#luckysheet-column-count-show").hide(),
                    $("#luckysheet-rows-h-selected").empty(),
                    $("#luckysheet-cols-h-selected").empty();
                let n = $("#luckysheet-cell-main").scrollTop()
                    , t = $("#luckysheet-cell-main").scrollLeft();
                if (e.freezenhorizontaldata != null && e.freezenverticaldata != null) {
                    let l = e.freezenhorizontaldata[0]
                        , a = e.freezenhorizontaldata[1]
                        , o = n - e.freezenhorizontaldata[2]
                        , s = e.freezenverticaldata[0]
                        , u = e.freezenverticaldata[1]
                        , d = t - e.freezenverticaldata[2];
                    for (let f = 0; f < store.luckysheet_select_save.length; f++) {
                        let m = lsDeepCopyObject(store.luckysheet_select_save[f])
                            , g = m.row[0]
                            , y = m.row[1]
                            , v = store.visibledatarow[y]
                            , k = g - 1 == -1 ? 0 : store.visibledatarow[g - 1]
                            , b = k
                            , w = v - k - 1
                            , x = !0;
                        g >= a ? b + w < l + o ? x = !1 : b < l + o ? $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(f).show().css({
                            top: l + o,
                            height: w - (l + o - b)
                        }) : $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(f).show().css({
                            top: b,
                            height: w
                        }) : y >= a ? b + w < l + o ? $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(f).show().css({
                            top: b + o,
                            height: l - b
                        }) : $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(f).show().css({
                            top: b + o,
                            height: w - o
                        }) : $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(f).show().css("top", b + o);
                        let C = m.column[0]
                            , S = m.column[1]
                            , _ = store.visibledatacolumn[S]
                            , T = C - 1 == -1 ? 0 : store.visibledatacolumn[C - 1]
                            , A = T
                            , R = _ - T - 1;
                        if (C >= u ? A + R < s + d ? x = !1 : A < s + d ? $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(f).show().css({
                            left: s + d,
                            width: R - (s + d - A)
                        }) : $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(f).show().css({
                            left: A,
                            width: R
                        }) : S >= u ? A + R < s + d ? $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(f).show().css({
                            left: A + d,
                            width: s - A
                        }) : $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(f).show().css({
                            left: A + d,
                            width: R - d
                        }) : $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(f).show().css("left", A + d),
                            x || $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(f).hide(),
                            f == store.luckysheet_select_save.length - 1) {
                            let I = m.row_focus == null ? g : m.row_focus
                                , F = m.column_focus == null ? C : m.column_focus
                                , N = store.visibledatarow[I]
                                , D = I - 1 == -1 ? 0 : store.visibledatarow[I - 1]
                                , E = store.visibledatacolumn[F]
                                , P = F - 1 == -1 ? 0 : store.visibledatacolumn[F - 1]
                                , z = be.mergeborer(store.flowdata, I, F);
                            z && (N = z.row[1],
                                D = z.row[0],
                                E = z.column[1],
                                P = z.column[0]);
                            let O = D
                                , V = N - D - 1
                                , q = P
                                , Y = E - P - 1
                                , X = !0;
                            O >= l ? O + V < l + o ? X = !1 : O < l + o ? $("#luckysheet-cell-selected-focus").show().css({
                                top: l + o,
                                height: V - (l + o - O)
                            }) : $("#luckysheet-cell-selected-focus").show().css({
                                top: O,
                                height: V
                            }) : O + V >= l ? O + V < l + o ? $("#luckysheet-cell-selected-focus").show().css({
                                top: O + o,
                                height: l - O
                            }) : $("#luckysheet-cell-selected-focus").show().css({
                                top: O + o,
                                height: V - o
                            }) : $("#luckysheet-cell-selected-focus").show().css("top", O + o),
                                q >= s ? q + Y < s + d ? X = !1 : q < s + d ? $("#luckysheet-cell-selected-focus").show().css({
                                    left: s + d,
                                    width: Y - (s + d - q)
                                }) : $("#luckysheet-cell-selected-focus").show().css({
                                    left: q,
                                    width: Y
                                }) : q + Y >= s ? q + Y < s + d ? $("#luckysheet-cell-selected-focus").show().css({
                                    left: q + d,
                                    width: s - q
                                }) : $("#luckysheet-cell-selected-focus").show().css({
                                    left: q + d,
                                    width: Y - d
                                }) : $("#luckysheet-cell-selected-focus").show().css("left", q + d),
                                X || $("#luckysheet-cell-selected-focus").hide()
                        }
                    }
                } else if (e.freezenhorizontaldata != null) {
                    let l = e.freezenhorizontaldata[0]
                        , a = e.freezenhorizontaldata[1]
                        , o = n - e.freezenhorizontaldata[2];
                    for (let s = 0; s < store.luckysheet_select_save.length; s++) {
                        let u = lsDeepCopyObject(store.luckysheet_select_save[s])
                            , d = u.row[0]
                            , f = u.row[1]
                            , m = store.visibledatarow[f]
                            , g = d - 1 == -1 ? 0 : store.visibledatarow[d - 1]
                            , y = g
                            , v = m - g - 1;
                        if (d >= a ? y + v < l + o ? $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(s).hide() : y < l + o ? $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(s).show().css({
                            top: l + o,
                            height: v - (l + o - y)
                        }) : $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(s).show().css({
                            top: y,
                            height: v
                        }) : f >= a ? y + v < l + o ? $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(s).show().css({
                            top: y + o,
                            height: l - y
                        }) : $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(s).show().css({
                            top: y + o,
                            height: v - o
                        }) : $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(s).show().css("top", y + o),
                            s == store.luckysheet_select_save.length - 1) {
                            let k = u.row_focus == null ? d : u.row_focus
                                , b = u.column_focus == null ? u.column[0] : u.column_focus
                                , w = store.visibledatarow[k]
                                , x = k - 1 == -1 ? 0 : store.visibledatarow[k - 1]
                                , C = be.mergeborer(store.flowdata, k, b);
                            C && (w = C.row[1],
                                x = C.row[0]);
                            let S = x
                                , _ = w - x - 1;
                            S >= l ? S + _ < l + o ? $("#luckysheet-cell-selected-focus").hide() : S < l + o ? $("#luckysheet-cell-selected-focus").show().css({
                                top: l + o,
                                height: _ - (l + o - S)
                            }) : $("#luckysheet-cell-selected-focus").show().css({
                                top: S,
                                height: _
                            }) : S + _ >= l ? S + _ < l + o ? $("#luckysheet-cell-selected-focus").show().css({
                                top: S + o,
                                height: l - S
                            }) : $("#luckysheet-cell-selected-focus").show().css({
                                top: S + o,
                                height: _ - o
                            }) : $("#luckysheet-cell-selected-focus").show().css("top", S + o)
                        }
                    }
                } else if (e.freezenverticaldata != null) {
                    let l = e.freezenverticaldata[0]
                        , a = e.freezenverticaldata[1]
                        , o = t - e.freezenverticaldata[2];
                    for (let s = 0; s < store.luckysheet_select_save.length; s++) {
                        let u = lsDeepCopyObject(store.luckysheet_select_save[s])
                            , d = u.column[0]
                            , f = u.column[1]
                            , m = store.visibledatacolumn[f]
                            , g = d - 1 == -1 ? 0 : store.visibledatacolumn[d - 1]
                            , y = g
                            , v = m - g - 1;
                        if (d >= a ? y + v < l + o ? $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(s).hide() : y < l + o ? $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(s).show().css({
                            left: l + o,
                            width: v - (l + o - y)
                        }) : $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(s).show().css({
                            left: y,
                            width: v
                        }) : f >= a ? y + v < l + o ? $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(s).show().css({
                            left: y + o,
                            width: l - y
                        }) : $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(s).show().css({
                            left: y + o,
                            width: v - o
                        }) : $("#luckysheet-cell-selected-boxs").find(".luckysheet-cell-selected").eq(s).show().css("left", y + o),
                            s == store.luckysheet_select_save.length - 1) {
                            let k = u.row_focus == null ? u.row[0] : u.row_focus
                                , b = u.column_focus == null ? d : u.column_focus
                                , w = store.visibledatacolumn[b]
                                , x = b - 1 == -1 ? 0 : store.visibledatacolumn[b - 1]
                                , C = be.mergeborer(store.flowdata, k, b);
                            C && (w = C.column[1],
                                x = C.column[0]);
                            let S = x
                                , _ = w - x - 1;
                            S >= l ? S + _ < l + o ? $("#luckysheet-cell-selected-focus").hide() : S < l + o ? $("#luckysheet-cell-selected-focus").show().css({
                                left: l + o,
                                width: _ - (l + o - S)
                            }) : $("#luckysheet-cell-selected-focus").show().css({
                                left: S,
                                width: _
                            }) : S + _ >= l ? S + _ < l + o ? $("#luckysheet-cell-selected-focus").show().css({
                                left: S + o,
                                width: l - S
                            }) : $("#luckysheet-cell-selected-focus").show().css({
                                left: S + o,
                                width: _ - o
                            }) : $("#luckysheet-cell-selected-focus").show().css("left", S + o)
                        }
                    }
                } else
                    showSelectionHighlight()
            },
            scrollAdaptOfImage: function () {
                let e = this;
                var n = imageCtrl.images;
                let t = $("#luckysheet-cell-main").scrollTop()
                    , l = $("#luckysheet-cell-main").scrollLeft()
                    , a = e.freezenhorizontaldata != null ? e.freezenhorizontaldata[0] - e.freezenhorizontaldata[2] : -1
                    , o = e.freezenverticaldata != null ? e.freezenverticaldata[0] - e.freezenverticaldata[2] : -1
                    , s = store.zoomRatio;
                $.each(n, function (u) {
                    let d = n[u]
                        , f = $("#" + u)
                        , m = f.position()
                        , g = f.width()
                        , y = f.height()
                        , v = d.default.top * s
                        , k = d.default.left * s
                        , b = !1;
                    v >= a ? m.top < a ? (f.css("visibility", "hidden"),
                        b = !0) : f.css({
                            visibility: "visible"
                        }) : f.css({
                            top: v + t,
                            height: y,
                            visibility: "visible"
                        }),
                        b || (k >= o ? m.left < o ? f.css("visibility", "hidden") : f.css({
                            visibility: "visible"
                        }) : f.css({
                            left: k + l,
                            width: g,
                            visibility: "visible"
                        }))
                })
            },
            scrollAdaptOfchart: function () {
                let e = this
                    , n = $("#luckysheet-cell-main").scrollTop()
                    , t = $("#luckysheet-cell-main").scrollLeft();
                if (e.freezenhorizontaldata != null && e.freezenverticaldata != null) {
                    let l = e.freezenhorizontaldata[0] - e.freezenhorizontaldata[2]
                        , a = e.freezenverticaldata[0] - e.freezenverticaldata[2];
                    $("#luckysheet-cell-main .luckysheet-data-visualization-chart").each(function (o, s) {
                        let u = $(s).position()
                            , d = $(s).width()
                            , f = $(s).height()
                            , m = $(s).find("canvas").width()
                            , g = $(s).find("canvas").height()
                            , y = g - f
                            , v = m - d;
                        if (u.top - y < l) {
                            let k = l - (u.top - y);
                            k > g + 40 + 2 ? $(s).css("visibility", "hidden") : ($(s).css({
                                top: l + n,
                                height: g - k,
                                visibility: "visible"
                            }),
                                $(s).find("canvas").css("top", -k))
                        } else
                            $(s).css({
                                top: u.top - y + n,
                                height: g,
                                visibility: "visible"
                            }),
                                $(s).find("canvas").css("top", 0);
                        if (u.left - v < a) {
                            let k = a - (u.left - v);
                            k > m + 20 + 2 ? $(s).css("visibility", "hidden") : ($(s).css({
                                left: a + t,
                                width: m - k,
                                visibility: "visible"
                            }),
                                $(s).find("canvas").css("left", -k))
                        } else
                            $(s).css({
                                left: u.left - v + t,
                                width: m,
                                visibility: "visible"
                            }),
                                $(s).find("canvas").css("left", 0)
                    })
                } else if (e.freezenhorizontaldata != null) {
                    let l = e.freezenhorizontaldata[0] - e.freezenhorizontaldata[2];
                    $("#luckysheet-cell-main .luckysheet-data-visualization-chart").each(function (a, o) {
                        let s = $(o).position()
                            , u = $(o).height()
                            , d = $(o).find("canvas").height()
                            , f = d - u;
                        if (s.top - f < l) {
                            let m = l - (s.top - f);
                            m > d + 40 + 2 ? $(o).css("visibility", "hidden") : ($(o).css({
                                top: l + n,
                                height: d - m,
                                visibility: "visible"
                            }),
                                $(o).find("canvas").css("top", -m))
                        } else
                            $(o).css({
                                top: s.top - f + n,
                                height: d,
                                visibility: "visible"
                            }),
                                $(o).find("canvas").css("top", 0)
                    })
                } else if (e.freezenverticaldata != null) {
                    let l = e.freezenverticaldata[0] - e.freezenverticaldata[2];
                    $("#luckysheet-cell-main .luckysheet-data-visualization-chart").each(function (a, o) {
                        let s = $(o).position()
                            , u = $(o).width()
                            , d = $(o).find("canvas").width()
                            , f = d - u;
                        if (s.left - f < l) {
                            let m = l - (s.left - f);
                            m > d + 20 + 2 ? $(o).css("visibility", "hidden") : ($(o).css({
                                left: l + t,
                                width: d - m,
                                visibility: "visible"
                            }),
                                $(o).find("canvas").css("left", -m))
                        } else
                            $(o).css({
                                left: s.left - f + t,
                                width: d,
                                visibility: "visible"
                            }),
                                $(o).find("canvas").css("left", 0)
                    })
                } else
                    $("#luckysheet-cell-main .luckysheet-data-visualization-chart").each(function (l, a) {
                        let o = $(a).position()
                            , s = $(a).width()
                            , u = $(a).height()
                            , d = $(a).find("canvas").width()
                            , f = $(a).find("canvas").height()
                            , m = f - u
                            , g = d - s;
                        $(a).css({
                            top: o.top - m + n,
                            height: f,
                            left: o.left - g + t,
                            width: d,
                            visibility: "visible"
                        }),
                            $(a).find("canvas").css({
                                top: 0,
                                left: 0
                            })
                    })
            },
            scrollAdaptOfpostil: function () {
                let e = this
                    , n = $("#luckysheet-cell-main").scrollTop()
                    , t = $("#luckysheet-cell-main").scrollLeft();
                if (e.freezenhorizontaldata != null && e.freezenverticaldata != null) {
                    let l = e.freezenhorizontaldata[0]
                        , a = e.freezenverticaldata[0]
                        , o = n - e.freezenhorizontaldata[2]
                        , s = t - e.freezenverticaldata[2];
                    $("#luckysheet-postil-showBoxs .luckysheet-postil-show").each(function (u, d) {
                        let f = $(d).attr("id")
                            , m = f.split("luckysheet-postil-show_")[1].split("_")[0]
                            , g = f.split("luckysheet-postil-show_")[1].split("_")[1]
                            , y = store.flowdata[m][g].ps
                            , v = store.visibledatarow[m]
                            , k = m - 1 == -1 ? 0 : store.visibledatarow[m - 1]
                            , b = store.visibledatacolumn[g]
                            , w = g - 1 == -1 ? 0 : store.visibledatacolumn[g - 1]
                            , x = be.mergeborer(store.flowdata, m, g);
                        x && (v = x.row[1],
                            k = x.row[0],
                            b = x.column[1],
                            w = x.column[0]);
                        let C = b
                            , S = k
                            , _ = y.left == null ? C + 18 : y.left
                            , T = y.top == null ? S - 18 : y.top
                            , A = y.width == null ? Ve.defaultWidth : y.width
                            , R = y.height == null ? Ve.defaultHeight : y.height;
                        T < 0 && (T = 2);
                        let I = Ve.getArrowCanvasSize(_, T, C, S)
                            , F = !0
                            , N = !0;
                        m >= e.freezenhorizontaldata[1] ? T + R < l ? ($(d).show().find(".luckysheet-postil-show-main").css("top", T + o),
                            $(d).show().find(".arrowCanvas").css("top", I[1] + o)) : T < l + o ? T + R <= l + o ? F = !1 : ($(d).show().find(".luckysheet-postil-show-main").css({
                                top: l + o,
                                height: R - (l + o - T)
                            }),
                                $(d).show().find(".formulaInputFocus").css("margin-top", -(l + o - T)),
                                $(d).show().find(".arrowCanvas").hide(),
                                N = !1) : ($(d).show().find(".luckysheet-postil-show-main").css({
                                    top: T,
                                    height: R
                                }),
                                    $(d).show().find(".formulaInputFocus").css("margin-top", 0),
                                    $(d).show().find(".arrowCanvas").css("top", I[1])) : ($(d).show().find(".luckysheet-postil-show-main").css("top", T + o),
                                        $(d).show().find(".arrowCanvas").css("top", I[1] + o)),
                            g >= e.freezenverticaldata[1] ? _ + A < a ? ($(d).show().find(".luckysheet-postil-show-main").css("left", _ + s),
                                $(d).show().find(".arrowCanvas").css("left", I[0] + s)) : _ < a + s ? _ + A <= a + s ? F = !1 : ($(d).show().find(".luckysheet-postil-show-main").css({
                                    left: a + s,
                                    width: A - (a + s - _)
                                }),
                                    $(d).show().find(".formulaInputFocus").css("margin-left", -(a + s - _)),
                                    $(d).show().find(".arrowCanvas").hide(),
                                    N = !1) : ($(d).show().find(".luckysheet-postil-show-main").css({
                                        left: _,
                                        width: A
                                    }),
                                        $(d).show().find(".formulaInputFocus").css("margin-left", 0),
                                        $(d).show().find(".arrowCanvas").css("left", I[0])) : ($(d).show().find(".luckysheet-postil-show-main").css("left", _ + s),
                                            $(d).show().find(".arrowCanvas").css("left", I[0] + s)),
                            F || $(d).hide(),
                            F && N && $(d).show().find(".arrowCanvas").show()
                    })
                } else if (e.freezenhorizontaldata != null) {
                    let l = e.freezenhorizontaldata[0]
                        , a = n - e.freezenhorizontaldata[2];
                    $("#luckysheet-postil-showBoxs .luckysheet-postil-show").each(function (o, s) {
                        let u = $(s).attr("id")
                            , d = u.split("luckysheet-postil-show_")[1].split("_")[0]
                            , f = u.split("luckysheet-postil-show_")[1].split("_")[1]
                            , m = store.flowdata[d][f].ps
                            , g = store.visibledatarow[d]
                            , y = d - 1 == -1 ? 0 : store.visibledatarow[d - 1]
                            , v = store.visibledatacolumn[f]
                            , k = f - 1 == -1 ? 0 : store.visibledatacolumn[f - 1]
                            , b = be.mergeborer(store.flowdata, d, f);
                        b && (g = b.row[1],
                            y = b.row[0],
                            v = b.column[1],
                            k = b.column[0]);
                        let w = v
                            , x = y
                            , C = m.left == null ? w + 18 : m.left
                            , S = m.top == null ? x - 18 : m.top
                            , _ = m.width == null ? Ve.defaultWidth : m.width
                            , T = m.height == null ? Ve.defaultHeight : m.height;
                        S < 0 && (S = 2);
                        let A = Ve.getArrowCanvasSize(C, S, w, x);
                        d >= e.freezenhorizontaldata[1] ? S + T < l ? ($(s).show().find(".luckysheet-postil-show-main").css("top", S + a),
                            $(s).show().find(".arrowCanvas").css("top", A[1] + a)) : S < l + a ? S + T <= l + a ? $(s).hide() : ($(s).show().find(".luckysheet-postil-show-main").css({
                                top: l + a,
                                height: T - (l + a - S)
                            }),
                                $(s).show().find(".formulaInputFocus").css("margin-top", -(l + a - S)),
                                $(s).show().find(".arrowCanvas").hide()) : Ve.buildPs(d, f, m) : ($(s).show().find(".luckysheet-postil-show-main").css("top", S + a),
                                    $(s).show().find(".arrowCanvas").css("top", A[1] + a))
                    })
                } else if (e.freezenverticaldata != null) {
                    let l = e.freezenverticaldata[0]
                        , a = t - e.freezenverticaldata[2];
                    $("#luckysheet-postil-showBoxs .luckysheet-postil-show").each(function (o, s) {
                        let u = $(s).attr("id")
                            , d = u.split("luckysheet-postil-show_")[1].split("_")[0]
                            , f = u.split("luckysheet-postil-show_")[1].split("_")[1]
                            , m = store.flowdata[d][f].ps
                            , g = store.visibledatarow[d]
                            , y = d - 1 == -1 ? 0 : store.visibledatarow[d - 1]
                            , v = store.visibledatacolumn[f]
                            , k = f - 1 == -1 ? 0 : store.visibledatacolumn[f - 1]
                            , b = be.mergeborer(store.flowdata, d, f);
                        b && (g = b.row[1],
                            y = b.row[0],
                            v = b.column[1],
                            k = b.column[0]);
                        let w = v
                            , x = y
                            , C = m.left == null ? w + 18 : m.left
                            , S = m.top == null ? x - 18 : m.top
                            , _ = m.width == null ? Ve.defaultWidth : m.width
                            , T = m.height == null ? Ve.defaultHeight : m.height;
                        S < 0 && (S = 2);
                        let A = Ve.getArrowCanvasSize(C, S, w, x);
                        f >= e.freezenverticaldata[1] ? C + _ < l ? ($(s).show().find(".luckysheet-postil-show-main").css("left", C + a),
                            $(s).show().find(".arrowCanvas").css("left", A[0] + a)) : C < l + a ? C + _ <= l + a ? $(s).hide() : ($(s).show().find(".luckysheet-postil-show-main").css({
                                left: l + a,
                                width: _ - (l + a - C)
                            }),
                                $(s).show().find(".formulaInputFocus").css("margin-left", -(l + a - C)),
                                $(s).show().find(".arrowCanvas").hide()) : Ve.buildPs(d, f, m) : ($(s).show().find(".luckysheet-postil-show-main").css("left", C + a),
                                    $(s).show().find(".arrowCanvas").css("left", A[0] + a))
                    })
                } else
                    $("#luckysheet-postil-showBoxs .luckysheet-postil-show").each(function (l, a) {
                        let o = $(a).attr("id")
                            , s = o.split("luckysheet-postil-show_")[1].split("_")[0]
                            , u = o.split("luckysheet-postil-show_")[1].split("_")[1]
                            , d = store.flowdata[s][u].ps;
                        Ve.buildPs(s, u, d)
                    })
            },
            scrollAdaptOfdpicon: function () {
                let e = this, n = dropCell.copyRange.row[1], t = dropCell.copyRange.column[1], l = dropCell.applyRange.row[1], a = dropCell.applyRange.column[1], o, s;
                if (l >= n && a >= t ? (o = l,
                    s = a) : (o = n,
                        s = t),
                    e.freezenhorizontaldata != null && e.freezenverticaldata != null) {
                    let u = e.freezenhorizontaldata[1]
                        , d = ot(e.freezenhorizontaldata[3], $("#luckysheet-cell-main").scrollTop() - e.freezenhorizontaldata[2])
                        , f = e.freezenverticaldata[1]
                        , m = ot(e.freezenverticaldata[3], $("#luckysheet-cell-main").scrollLeft() - e.freezenverticaldata[2]);
                    if (o >= u && s >= f)
                        o < u + d - 1 || s < f + m - 1 ? $("#luckysheet-dropCell-icon").hide() : $("#luckysheet-dropCell-icon").show();
                    else if (o >= u)
                        if (o < u + d - 1)
                            $("#luckysheet-dropCell-icon").hide();
                        else {
                            let g = Rt(s + m)[1];
                            $("#luckysheet-dropCell-icon").show().css("left", g)
                        }
                    else if (s >= f)
                        if (s < f + m - 1)
                            $("#luckysheet-dropCell-icon").hide();
                        else {
                            let g = Qt(o + d)[1];
                            $("#luckysheet-dropCell-icon").show().css("top", g)
                        }
                    else {
                        let g = Qt(o + d)[1]
                            , y = Rt(s + m)[1];
                        $("#luckysheet-dropCell-icon").show().css({
                            left: y,
                            top: g
                        })
                    }
                } else if (e.freezenhorizontaldata != null) {
                    let u = e.freezenhorizontaldata[1]
                        , d = ot(e.freezenhorizontaldata[3], $("#luckysheet-cell-main").scrollTop() - e.freezenhorizontaldata[2]);
                    if (o >= u)
                        o < u + d - 1 ? $("#luckysheet-dropCell-icon").hide() : $("#luckysheet-dropCell-icon").show();
                    else {
                        let f = Qt(o + d)[1];
                        $("#luckysheet-dropCell-icon").show().css("top", f)
                    }
                } else if (e.freezenverticaldata != null) {
                    let u = e.freezenverticaldata[1]
                        , d = ot(e.freezenverticaldata[3], $("#luckysheet-cell-main").scrollLeft() - e.freezenverticaldata[2]);
                    if (s >= u)
                        s < u + d - 1 ? $("#luckysheet-dropCell-icon").hide() : $("#luckysheet-dropCell-icon").show();
                    else {
                        let f = Rt(s + d)[1];
                        $("#luckysheet-dropCell-icon").show().css("left", f)
                    }
                } else {
                    let u = Qt(o)[1]
                        , d = Rt(s)[1];
                    $("#luckysheet-dropCell-icon").show().css({
                        left: d,
                        top: u
                    })
                }
            },
            scrollAdaptOffilteroptions: function () {
                let e = this;
                if (e.freezenhorizontaldata != null && e.freezenverticaldata != null) {
                    let n = e.freezenhorizontaldata[1]
                        , t = e.freezenhorizontaldata[0] + $("#luckysheet-cell-main").scrollTop()
                        , l = e.freezenverticaldata[1]
                        , a = ot(e.freezenverticaldata[3], $("#luckysheet-cell-main").scrollLeft() - e.freezenverticaldata[2]);
                    $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").each(function (o, s) {
                        let u = $(s).data("str")
                            , d = u - 1 == -1 ? 0 : store.visibledatarow[u - 1]
                            , f = $(s).data("cindex");
                        if (u >= n && f >= l)
                            d < t || f < l + a ? $(s).hide() : $(s).show();
                        else if (u >= n)
                            if (d < t)
                                $(s).hide();
                            else {
                                let m = store.visibledatacolumn[f + a] - 20;
                                $(s).show().css("left", m)
                            }
                        else if (f >= l)
                            f < l + a ? $(s).hide() : $(s).show().css("top", d + $("#luckysheet-cell-main").scrollTop());
                        else {
                            let m = store.visibledatacolumn[f + a] - 20;
                            $(s).show().css({
                                left: m,
                                top: d + $("#luckysheet-cell-main").scrollTop()
                            })
                        }
                    })
                } else if (e.freezenhorizontaldata != null) {
                    let n = e.freezenhorizontaldata[1]
                        , t = e.freezenhorizontaldata[0] + $("#luckysheet-cell-main").scrollTop();
                    $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").each(function (l, a) {
                        let o = $(a).data("str")
                            , s = o - 1 == -1 ? 0 : store.visibledatarow[o - 1];
                        o >= n ? s < t ? $(a).hide() : $(a).show() : $(a).show().css("top", s + $("#luckysheet-cell-main").scrollTop())
                    })
                } else if (e.freezenverticaldata != null) {
                    let n = e.freezenverticaldata[1]
                        , t = ot(e.freezenverticaldata[3], $("#luckysheet-cell-main").scrollLeft() - e.freezenverticaldata[2]);
                    $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").each(function (l, a) {
                        let o = $(a).data("cindex");
                        if (o >= n)
                            o < n + t ? $(a).hide() : $(a).show();
                        else {
                            let s = store.visibledatacolumn[o + t] - 20;
                            $(a).show().css("left", s)
                        }
                    })
                } else
                    $("#luckysheet-filter-options-sheet" + store.currentSheetIndex).empty(),
                        Dl(store.luckysheetfile[sheetPosition(store.currentSheetIndex)].filter_select)
            },
            saveFrozen: function (e, n, t = {}) {
                n == null && (n = sheetPosition(store.currentSheetIndex));
                let l = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                    , a = l.row_focus == null ? l.row[0] : l.row_focus
                    , o = l.column_focus == null ? l.column[0] : l.column_focus
                    , s = {
                        row_focus: t.row_focus || a,
                        column_focus: t.column_focus || o
                    }
                    , u = {
                        freezenRow: {
                            type: "row"
                        },
                        freezenColumn: {
                            type: "column"
                        },
                        freezenRC: {
                            type: "both"
                        },
                        freezenRowRange: {
                            type: "rangeRow",
                            range: s
                        },
                        freezenColumnRange: {
                            type: "rangeColumn",
                            range: s
                        },
                        freezenRCRange: {
                            type: "rangeBoth",
                            range: s
                        },
                        freezenCancel: {
                            type: "cancel"
                        }
                    };
                store.luckysheetfile[n].frozen = u[e]
            },
            frozenTofreezen: function () {
                let e = store.luckysheetfile[sheetPosition(store.currentSheetIndex)]
                    , n = e.frozen;
                if (n == null)
                    return;
                let t = null;
                if (n.type === "row") {
                    let l = 0
                        , a = ot(store.visibledatarow, l);
                    a == -1 && (a = 0);
                    let o = store.visibledatarow[a] - 2 - l + store.columnHeaderHeight;
                    t = {
                        horizontal: {
                            freezenhorizontaldata: [store.visibledatarow[a], a + 1, l, cn.cutVolumn(store.visibledatarow, a + 1), o],
                            top: o
                        }
                    }
                } else if (n.type === "column") {
                    let l = 0
                        , a = ot(store.visibledatacolumn, l);
                    a == -1 && (a = 0);
                    let o = store.visibledatacolumn[a] - 2 - l + store.rowHeaderWidth;
                    t = {
                        vertical: {
                            freezenverticaldata: [store.visibledatacolumn[a], a + 1, l, cn.cutVolumn(store.visibledatacolumn, a + 1), o],
                            left: o
                        }
                    }
                } else if (n.type === "both") {
                    let l = 0
                        , a = ot(store.visibledatarow, l);
                    a == -1 && (a = 0);
                    let o = store.visibledatarow[a] - 2 - l + store.columnHeaderHeight
                        , s = [store.visibledatarow[a], a + 1, l, cn.cutVolumn(store.visibledatarow, a + 1), o]
                        , u = 0
                        , d = ot(store.visibledatacolumn, u);
                    d == -1 && (d = 0);
                    let f = store.visibledatacolumn[d] - 2 - u + store.rowHeaderWidth
                        , m = [store.visibledatacolumn[d], d + 1, u, cn.cutVolumn(store.visibledatacolumn, d + 1), f];
                    t = {
                        horizontal: {
                            freezenhorizontaldata: s,
                            top: o
                        },
                        vertical: {
                            freezenverticaldata: m,
                            left: f
                        }
                    }
                } else if (n.type === "rangeRow") {
                    let l = 0
                        , a = ot(store.visibledatarow, l)
                        , o = n.range.row_focus;
                    o > a && (a = o),
                        a == -1 && (a = 0);
                    let s = store.visibledatarow[a] - 2 - l + store.columnHeaderHeight;
                    t = {
                        horizontal: {
                            freezenhorizontaldata: [store.visibledatarow[a], a + 1, l, cn.cutVolumn(store.visibledatarow, a + 1), s],
                            top: s
                        }
                    }
                } else if (n.type === "rangeColumn") {
                    let l = 0
                        , a = ot(store.visibledatacolumn, l)
                        , o = n.range.column_focus;
                    o > a && (a = o),
                        a == -1 && (a = 0);
                    let s = store.visibledatacolumn[a] - 2 - l + store.rowHeaderWidth;
                    t = {
                        vertical: {
                            freezenverticaldata: [store.visibledatacolumn[a], a + 1, l, cn.cutVolumn(store.visibledatacolumn, a + 1), s],
                            left: s
                        }
                    }
                } else if (n.type === "rangeBoth") {
                    let l = 0
                        , a = ot(store.visibledatarow, l)
                        , o = n.range.row_focus;
                    o > a && (a = o),
                        a == -1 && (a = 0);
                    let s = store.visibledatarow[a] - 2 - l + store.columnHeaderHeight
                        , u = [store.visibledatarow[a], a + 1, l, cn.cutVolumn(store.visibledatarow, a + 1), s]
                        , d = 0
                        , f = ot(store.visibledatacolumn, d)
                        , m = n.range.column_focus;
                    m > f && (f = m),
                        f == -1 && (f = 0);
                    let g = store.visibledatacolumn[f] - 2 - d + store.rowHeaderWidth
                        , y = [store.visibledatacolumn[f], f + 1, d, cn.cutVolumn(store.visibledatacolumn, f + 1), g];
                    t = {
                        horizontal: {
                            freezenhorizontaldata: u,
                            top: s
                        },
                        vertical: {
                            freezenverticaldata: y,
                            left: g
                        }
                    }
                } else
                    n.type === "cancel" && (t = {
                        horizontal: null,
                        vertical: null
                    });
                e.freezen = t
            }
        },
            freeze = cn
    }
    );

export { Hl, freeze };
