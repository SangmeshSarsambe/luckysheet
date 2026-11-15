import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { vt } from "./010-vt.locale-index.js";
import { Re, Vr } from "./045-Vr.image-ctrl.js";
import { Ve, jr } from "./050-jr.postil.js";
import { Qs, rr } from "./054-rr.js";
import { Ct, Gt } from "./063-Gt.refresh-undo.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { ht } from "./099-ht.js";

    function ma(e) {
        store.flowdata == null || store.flowdata.length == 0 || (clearTimeout(zf),
            zf = setTimeout(() => {
                store.clearjfundo && store.jfredo.push({
                    type: "zoomChange",
                    zoomRatio: store.zoomRatio,
                    curZoomRatio: e,
                    sheetIndex: store.currentSheetIndex
                }),
                    Wr = null,
                    store.zoomRatio = e;
                let n = sheetManage.getSheetByIndex();
                Ve.buildAllPs(n.data),
                    Re.images = n.images,
                    Re.allImagesShow(),
                    Re.init(),
                    n.config == null && (n.config = {}),
                    n.config.sheetViewZoom == null && (n.config.sheetViewZoom = {});
                let t = n.config.curentsheetView;
                t == null && (t = "viewNormal"),
                    n.config.sheetViewZoom[t + "ZoomScale"] = e,
                    server.saveParam("all", store.currentSheetIndex, store.zoomRatio, {
                        k: "zoomRatio"
                    }),
                    server.saveParam("cg", store.currentSheetIndex, n.config.sheetViewZoom, {
                        k: "sheetViewZoom"
                    }),
                    Wa()
            }
                , 100))
    }
    function Wa() {
        Ct(store.flowdata.length, store.flowdata[0].length),
            Qs()
    }
    function Of() {
        let e = .02
            , n = .1
            , t = 4
            , l = .1;
        $("#luckysheet-zoom-minus").click(function () {
            let a;
            store.zoomRatio == null ? a = store.zoomRatio = 1 : a = Math.ceil(store.zoomRatio * 10) / 10,
                a = a - n,
                a == store.zoomRatio && (a = a - n),
                a <= l && (a = l),
                ma(a),
                ar(a)
        }),
            $("#luckysheet-zoom-plus").click(function () {
                let a;
                store.zoomRatio == null ? a = store.zoomRatio = 1 : a = Math.floor(store.zoomRatio * 10) / 10,
                    a = a + n,
                    a == store.zoomRatio && (a = a + n),
                    a >= t && (a = t),
                    ma(a),
                    ar(a)
            }),
            $("#luckysheet-zoom-slider").mousedown(function (a) {
                let o = $(this).offset().left
                    , s = a.pageX
                    , u = Bf(s - o);
                ma(u),
                    ar(u)
            }),
            $("#luckysheet-zoom-cursor").mousedown(function (a) {
                let o = a.pageX
                    , s = parseFloat($("#luckysheet-zoom-cursor").css("left"));
                $("#luckysheet-zoom-cursor").css("transition", "none"),
                    $(document).off("mousemove.zoomCursor").on("mousemove.zoomCursor", function (u) {
                        let f = u.pageX - o
                            , m = s + f
                            , g = Bf(m);
                        g > t && (g = t,
                            m = 100),
                            g < l && (g = l,
                                m = 0),
                            ma(g);
                        let y = Math.round(g * 100) + "%";
                        $("#luckysheet-zoom-ratioText").html(y),
                            $("#luckysheet-zoom-cursor").css("left", m - 4)
                    }),
                    $(document).off("mouseup.zoomCursor").on("mouseup.zoomCursor", function (u) {
                        $(document).off(".zoomCursor"),
                            $("#luckysheet-zoom-cursor").css("transition", "all 0.3s")
                    }),
                    a.stopPropagation()
            }).click(function (a) {
                a.stopPropagation()
            }),
            $("#luckysheet-zoom-ratioText").click(function () {
                ma(1),
                    ar(1)
            }),
            ar(store.zoomRatio),
            Wr = null,
            document.addEventListener("wheel", function (a) {
                !a.ctrlKey || !a.deltaY || (Wr === null && (Wr = store.zoomRatio || 1),
                    Wr += a.deltaY < 0 ? e : -e,
                    Wr >= t ? Wr = t : Wr < l && (Wr = l),
                    ma(Wr),
                    ar(Wr),
                    a.preventDefault(),
                    a.stopPropagation())
            }, {
                capture: !0,
                passive: !1
            }),
            document.addEventListener("keydown", function (a) {
                if (!a.ctrlKey)
                    return;
                let o = !1
                    , s = store.zoomRatio || 1;
                a.key === "-" || a.which === 189 ? (s -= n,
                    o = !0) : a.key === "+" || a.which === 187 ? (s += n,
                        o = !0) : (a.key === "0" || a.which === 48) && (s = 1,
                            o = !0),
                    o && (a.preventDefault(),
                        s >= t ? s = t : s < l && (s = l),
                        ma(s),
                        ar(s))
            }, {
                capture: !0
            }),
            $(document).on('keydown', function (e) {
                if (e.ctrlKey && e.shiftKey) {
                    if (e.which === 33) {
                        e.preventDefault();
                        function getActiveSheetOrder(sheets) {
                            const active = sheets.find(s => Number(s.status) === 1);
                            return active ? active.order : 0;
                        }
                        const sheets = luckysheet.getluckysheetfile();
                        if (!sheets || sheets.length <= 1) return;

                        const currentOrder = getActiveSheetOrder(sheets);
                        const prevOrder = currentOrder - 1;

                        if (prevOrder >= 0) {
                            luckysheet.setSheetActive(prevOrder);
                        }
                        $("#luckysheet-sheets-leftscroll").click();
                    }
                    if (e.which === 34) {
                        e.preventDefault();
                        function getActiveSheetOrder(sheets) {
                            const active = sheets.find(s => Number(s.status) === 1);
                            return active ? active.order : 0;
                        }
                        const sheets = luckysheet.getluckysheetfile();
                        if (!sheets || sheets.length <= 1) return;

                        const currentOrder = getActiveSheetOrder(sheets);
                        const nextOrder = currentOrder + 1;

                        if (nextOrder < sheets.length) {
                            luckysheet.setSheetActive(nextOrder);
                        }
                        $("#luckysheet-sheets-rightscroll").click();

                    }
                }
            })
    }
    function Bf(e) {
        let n = 1;
        return e < 50 ? n = Math.round((e * 1.8 / 100 + .1) * 100) / 100 : e > 50 && (n = Math.round(((e - 50) * 6 / 100 + 1) * 100) / 100),
            n
    }
    function Ap(e) {
        let n = 50;
        e < 1 ? n = Math.round((e - .1) * 100 / .18) / 10 : e > 1 && (n = Math.round((e - 1) * 100 / .6) / 10 + 50),
            $("#luckysheet-zoom-cursor").css("left", n - 4)
    }
    function ar(e) {
        let n = Math.round(e * 100) + "%";
        $("#luckysheet-zoom-ratioText").html(n),
            Ap(e)
    }
    var zf, Wr, zi = lazyInit(() => {
        Ze();
        vt();
        ht();
        gl();
        rr();
        Gt();
        Jt();
        jr();
        Vr();
        zf = null;
        Wr = null
    }
    );

export { Of, Wa, ar, zi };
