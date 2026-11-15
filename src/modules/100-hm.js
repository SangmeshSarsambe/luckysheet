import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { lsDeepCopyObject } from "./026-Kt.flowdata-control.js";
import { Xl, kt, nt, wt } from "./032-Xl.js";
import { Hl, freeze } from "./053-Hl.freeze.js";
import { Xt, showSelectionHighlight } from "./093-Xt.js";
import { be, nl } from "./098-nl.menu-button.js";

    function Qc() {
        store.cellMainSrollBarSize = 0;
        let e = !1
            , n = {}
            , t = !1
            , l = null;
        $(document).on("touchstart", "#luckysheet-grid-window-1", function (a) {
            clearInterval(l),
                e = !0;
            let o = a.originalEvent.targetTouches[0];
            n = {
                x: o.pageX,
                y: o.pageY,
                vy: 0,
                moveType: "y"
            }
        }),
            $(document).on("touchmove", "#luckysheet-grid-window-1", function (a) {
                if (a.originalEvent.targetTouches.length > 1 || a.scale && a.scale !== 1)
                    return;
                let o = a.originalEvent.targetTouches[0];
                if (e) {
                    let s = o.pageX - n.x
                        , u = o.pageY - n.y;
                    n.x = o.pageX,
                        n.y = o.pageY;
                    let d = $("#luckysheet-scrollbar-x").scrollLeft()
                        , f = $("#luckysheet-scrollbar-y").scrollTop();
                    d -= s,
                        f -= u,
                        d < 0 && (d = 0),
                        f < 0 && (f = 0),
                        $("#luckysheet-scrollbar-y").scrollTop(f),
                        n.vy_y = u,
                        n.scrollTop = f,
                        $("#luckysheet-scrollbar-x").scrollLeft(d),
                        n.vy_x = s,
                        n.scrollLeft = d
                } else if (t) {
                    let s = nt(o.pageX, o.pageY)
                        , u = s[0] + $("#luckysheet-cell-main").scrollLeft()
                        , d = s[1] + $("#luckysheet-cell-main").scrollTop()
                        , f = wt(d)
                        , m = f[1]
                        , g = f[0]
                        , y = f[2]
                        , v = kt(u)
                        , k = v[1]
                        , b = v[0]
                        , w = v[2]
                        , x = lsDeepCopyObject(store.luckysheet_select_save[store.luckysheet_select_save.length - 1])
                        , C = 0
                        , S = 0
                        , _ = [];
                    x.top > g ? (C = g,
                        S = x.top + x.height - g,
                        x.row[1] > x.row_focus && (x.row[1] = x.row_focus),
                        _ = [y, x.row[1]]) : x.top == g ? (C = g,
                            S = x.top + x.height - g,
                            _ = [y, x.row[0]]) : (C = x.top,
                                S = m - x.top - 1,
                                x.row[0] < x.row_focus && (x.row[0] = x.row_focus),
                                _ = [x.row[0], y]);
                    let T = 0
                        , A = 0
                        , R = [];
                    x.left > b ? (T = b,
                        A = x.left + x.width - b,
                        x.column[1] > x.column_focus && (x.column[1] = x.column_focus),
                        R = [w, x.column[1]]) : x.left == b ? (T = b,
                            A = x.left + x.width - b,
                            R = [w, x.column[0]]) : (T = x.left,
                                A = k - x.left - 1,
                                x.column[0] < x.column_focus && (x.column[0] = x.column_focus),
                                R = [x.column[0], w]);
                    let I = be.mergeMoveMain(R, _, x, C, S, T, A);
                    I != null && (R = I[0],
                        _ = I[1],
                        C = I[2],
                        S = I[3],
                        T = I[4],
                        A = I[5]),
                        x.row = _,
                        x.column = R,
                        x.left_move = T,
                        x.width_move = A,
                        x.top_move = C,
                        x.height_move = S,
                        store.luckysheet_select_save[store.luckysheet_select_save.length - 1] = x,
                        showSelectionHighlight(),
                        freeze.scrollFreezen()
                }
                a.stopPropagation()
            }),
            $(document).on("touchend", function (a) {
                if (e) {
                    let o = Math.abs(n.vy_x)
                        , s = ((o >> 31) * 2 + 1) * .25
                        , u = Math.abs(n.vy_y)
                        , d = ((u >> 31) * 2 + 1) * .25;
                    (o > 0 || u > 0) && (l = setInterval(function () {
                        o -= s,
                            u -= d,
                            o <= 0 && (o = 0),
                            u <= 0 && (u = 0),
                            n.vy_y > 0 ? n.scrollTop -= u : n.scrollTop += u,
                            $("#luckysheet-scrollbar-y").scrollTop(n.scrollTop),
                            n.vy_x > 0 ? n.scrollLeft -= o : n.scrollLeft += o,
                            $("#luckysheet-scrollbar-x").scrollLeft(n.scrollLeft),
                            o <= 0 && u <= 0 && clearInterval(l)
                    }, 20))
                }
                e = !1,
                    t = !1
            }),
            $(document).on("touchstart", ".luckysheet-cs-touchhandle", function (a) {
                t = !0,
                    e = !1,
                    a.stopPropagation()
            }),
            document.addEventListener("touchmove", function (a) {
                a.preventDefault()
            }, {
                passive: !1
            })
    }
    var hm = lazyInit(() => {
        Xl();
        Xt();
        nl();
        Hl();
        Ze()
    }
    );

export { Qc, hm };
