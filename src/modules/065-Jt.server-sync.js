import { lazyInit, Ml } from "./000-runtime-header.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Jl, Ul, jt } from "./012-jt.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { Ad } from "./024-Ad.vendor-pako-9.js";
import { Bs, Ra, wi } from "./025-Bs.js";
import { Kt, lsDeepCopyArray, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { yn } from "./035-yn.js";
import { Pa } from "./043-Pa.js";
import { Dl, kn } from "./044-kn.js";
import { Re, Vr } from "./045-Vr.image-ctrl.js";
import { dataVerificationCtrl, pr } from "./046-pr.data-verification.js";
import { methods, Pl } from "./049-Pl.js";
import { Ve, jr } from "./050-jr.postil.js";
import { Hl, freeze } from "./053-Hl.freeze.js";
import { Cl, Ha } from "./062-Ha.hyperlink.js";
import { Ct, Gt, redrawGrid } from "./063-Gt.refresh-undo.js";
import { Cf, Tf } from "./064-Tf.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { Vn, Xt } from "./093-Xt.js";
import { be, nl } from "./098-nl.menu-button.js";
import { typeOf, fa, ht, xe } from "./099-ht.js";

    var yc, Ei, da, server, Jt = lazyInit(() => {
        yc = Ml(Ad());
        Bs();
        Gt();
        Kt();
        jt();
        gl();
        nl();
        kn();
        Hl();
        jr();
        Vr();
        pr();
        Ha();
        ht();
        Et();
        Ze();
        Xt();
        vt();
        Ei = Ml(yn());
        Pa();
        Sl();
        Tf();
        Pl();
        da = {
            gridKey: null,
            loadUrl: null,
            updateUrl: null,
            updateImageUrl: null,
            title: null,
            loadSheetUrl: null,
            retryTimer: null,
            allowUpdate: !1,
            historyParam: function (e, n, t) {
                let l = this
                    , a = t.row[0]
                    , o = t.row[1]
                    , s = t.column[0]
                    , u = t.column[1];
                if (a == o && s == u) {
                    let d = e[a][s];
                    l.saveParam("v", n, d, {
                        r: a,
                        c: s
                    })
                } else {
                    let d = o - a + 1
                        , f = u - s + 1
                        , m = Math.floor(1e3 / f)
                        , g = Math.ceil(d / m);
                    for (let y = 0; y < g; y++) {
                        let v = a + m * y, k;
                        y == g - 1 ? k = o : k = a + m * (y + 1) - 1;
                        let b = [];
                        for (let w = v; w <= k; w++) {
                            let x = [];
                            for (let C = s; C <= u; C++)
                                e[w] == null ? x.push(null) : x.push(e[w][C]);
                            b.push(x)
                        }
                        l.saveParam("rv", n, b, {
                            range: {
                                row: [v, k],
                                column: [s, u]
                            }
                        }),
                            y == g - 1 && l.saveParam("rv_end", n, null)
                    }
                }
            },
            saveParam: function (e, n, t, l) {
                let a = this;
                if (!a.allowUpdate)
                    return;
                t == null && (t = null);
                let o = {};
                if (o.t = e,
                    o.i = n,
                    o.v = t,
                    e === "shs")
                    return;
                e == "rv" ? o.range = l.range : e == "v" || e == "fu" || e == "fm" ? (o.r = l.r,
                    o.c = l.c) : e == "fc" ? (o.op = l.op,
                        o.pos = l.pos) : e == "drc" || e == "arc" || e == "h" || e == "wh" ? o.rc = l.rc : e == "c" ? (o.cid = l.cid,
                            o.op = l.op) : e == "f" ? (o.op = l.op,
                                o.pos = l.pos) : e == "s" || (e == "sh" ? (o.op = l.op,
                                    l.cur != null && (o.cur = l.cur)) : (e == "cg" || e == "all") && (o.k = l.k));
                let s = settings.imageUpdateMethodConfig;
                if (JSON.stringify(s) !== "{}")
                    if (o.k != "images") {
                        let u = yc.default.gzip(encodeURIComponent(JSON.stringify(o)), {
                            to: "string"
                        });
                        a.websocket != null && a.websocket.send(u)
                    } else
                        Cf(s.method, s.url, o).then(u => {
                            console.log(u)
                        }
                        ).catch(u => {
                            console.log(u)
                        }
                        );
                else {
                    let u = yc.default.gzip(encodeURIComponent(JSON.stringify(o)), {
                        to: "string"
                    });
                    a.websocket != null && a.websocket.send(u)
                }
            },
            websocket: null,
            wxErrorCount: 0,
            openWebSocket: function () {
                let e = this;
                if ("WebSocket" in window) {
                    let n = e.updateUrl + "?t=111&g=" + encodeURIComponent(e.gridKey);
                    e.updateUrl.indexOf("?") > -1 && (n = e.updateUrl + "&t=111&g=" + encodeURIComponent(e.gridKey)),
                        e.websocket = new WebSocket(n),
                        e.websocket.onopen = function () {
                            console.info(getLocale().websocket.success),
                                wi(),
                                e.wxErrorCount = 0,
                                e.retryTimer = setInterval(function () {
                                    e.websocket.send("rub")
                                }, 6e4)
                        }
                        ,
                        e.websocket.onmessage = function (t) {
                            store.result = t;
                            let l = new Function("return " + t.data)();
                            methods.createHookFunction("cooperativeMessage", l),
                                console.info(l);
                            let a = l.type
                                , { message: o, id: s } = l;
                            if (o === "\u7528\u6237\u9000\u51FA" && ($("#luckysheet-multipleRange-show-" + s).hide(),
                                store.cooperativeEdit.changeCollaborationSize = store.cooperativeEdit.changeCollaborationSize.filter(u => u.id != s),
                                store.cooperativeEdit.checkoutData = store.cooperativeEdit.checkoutData.filter(u => u.id != s)),
                                a == 1) {
                                let u = l.data.v.index
                                    , d = store.luckysheetfile.filter(f => f.index === u)[0];
                                d !== null && setTimeout(() => {
                                    let f = l.data.i;
                                    d.index = f,
                                        store.currentSheetIndex = f,
                                        $(`#luckysheet-sheets-item${u}`).attr("data-index", f),
                                        $(`#luckysheet-sheets-item${u}`).prop("id", `luckysheet-sheets-item${f}`),
                                        $(`#luckysheet-datavisual-selection-set-${u}`).prop("id", `luckysheet-datavisual-selection-set-${f}`)
                                }
                                    , 1)
                            } else if (a == 2) {
                                let u = JSON.parse(l.data);
                                e.wsUpdateMsg(u);
                                let d = JSON.parse(l.data);
                                d.k == "columnlen" ? Vn(d.v, null) : d.k == "rowlen" && Vn(null, d.v)
                            } else if (a == 3) {
                                let u = l.id
                                    , d = l.username
                                    , f = JSON.parse(l.data)
                                    , m = f.t
                                    , g = f.i
                                    , y = f.v;
                                store.cooperativeEdit.changeCollaborationSize.length === 0 && store.cooperativeEdit.changeCollaborationSize.push({
                                    id: u,
                                    v: f.v[0],
                                    i: g
                                }),
                                    store.cooperativeEdit.changeCollaborationSize.some(x => x.id == u) ? store.cooperativeEdit.changeCollaborationSize.forEach(x => {
                                        x.id == u && (x.v = f.v[0] || f.range[0],
                                            x.i = g)
                                    }
                                    ) : store.cooperativeEdit.changeCollaborationSize.push({
                                        id: u,
                                        v: f.v[0],
                                        i: g
                                    }),
                                    typeOf(y) != "array" && typeOf(y) !== "object" && (y = JSON.parse(y));
                                let k = 0
                                    , b = 0;
                                if (g == store.currentSheetIndex ? typeOf(y) === "object" && y.op === "enterEdit" ? (k = y.range[y.range.length - 1].row[0],
                                    b = y.range[y.range.length - 1].column[0],
                                    e.multipleRangeShow(u, d, k, b, y.op)) : (k = y[y.length - 1].row[0],
                                        b = y[y.length - 1].column[0],
                                        e.multipleRangeShow(u, d, k, b)) : typeOf(y) === "object" && y.op === "enterEdit" ? (k = y.range[y.range.length - 1].row[0],
                                            b = y.range[y.range.length - 1].column[0]) : (k = y[y.length - 1].row[0],
                                                b = y[y.length - 1].column[0]),
                                    store.cooperativeEdit.checkoutData.length === 0 && (y.op ? store.cooperativeEdit.checkoutData.push({
                                        id: u,
                                        username: d,
                                        r: k,
                                        c: b,
                                        op: y.op,
                                        index: g
                                    }) : store.cooperativeEdit.checkoutData.push({
                                        id: u,
                                        username: d,
                                        r: k,
                                        c: b,
                                        index: g
                                    })),
                                    store.cooperativeEdit.checkoutData.some(x => x.id == u) ? store.cooperativeEdit.checkoutData.forEach(x => {
                                        x.id == u && (x.username = d,
                                            x.r = k,
                                            x.c = b,
                                            x.index = g,
                                            y.op === "enterEdit" && (x.op = y.op))
                                    }
                                    ) : y.op === "enterEdit" ? store.cooperativeEdit.checkoutData.push({
                                        id: u,
                                        username: d,
                                        r: k,
                                        c: b,
                                        op: y.op,
                                        index: g
                                    }) : store.cooperativeEdit.checkoutData.push({
                                        id: u,
                                        username: d,
                                        r: k,
                                        c: b,
                                        index: g
                                    }),
                                    store.cooperativeEdit.checkoutData.forEach(x => {
                                        x.index != store.currentSheetIndex && ($("#luckysheet-multipleRange-show-" + x.id).hide(),
                                            x.op == "")
                                    }
                                    ),
                                    $("#luckysheet-multipleRange-show-" + u)[0]) {
                                    let x = $("#luckysheet-multipleRange-show-" + u)[0].offsetHeight - 1;
                                    $("#luckysheet-multipleRange-show-" + u + ">.username").css({
                                        bottom: x + "px"
                                    })
                                }
                            } else if (a == 4) {
                                let u = l.data === "" ? l.data : JSON.parse(l.data);
                                for (let d = 0; d < u.length; d++)
                                    e.wsUpdateMsg(item[d])
                            } else
                                a == 5 ? Ra(l.data) : a == 6 && wi()
                        }
                        ,
                        e.websocket.onerror = function () {
                            e.wxErrorCount++,
                                e.wxErrorCount > 3 ? Ra(getLocale().websocket.refresh) : (Ra(getLocale().websocket.wait),
                                    e.openWebSocket())
                        }
                        ,
                        e.websocket.onclose = function (t) {
                            console.info(getLocale().websocket.close),
                                t.code === 1e3 ? (clearInterval(e.retryTimer),
                                    e.retryTimer = null) : alert(getLocale().websocket.contact)
                        }
                } else
                    alert(getLocale().websocket.support)
            },
            wsUpdateMsg: function (e) {
                let n = e.t
                    , t = e.i
                    , l = e.v
                    , a = store.luckysheetfile[sheetPosition(t)];
                if (!(["v", "rv", "cg", "all", "fc", "drc", "arc", "f", "fsc", "fsr", "sh", "c"].includes(n) && a == null))
                    if (n == "v") {
                        if (a.data == null || a.data.length == 0)
                            return;
                        let o = e.r
                            , s = e.c;
                        a.data[o][s] = l,
                            t == store.currentSheetIndex && (store.flowdata = a.data,
                                editor.webWorkerFlowDataCache(store.flowdata),
                                l != null && l.ps != null ? Ve.buildPs(o, s, l.ps) : Ve.buildPs(o, s, null),
                                setTimeout(function () {
                                    redrawGrid()
                                }, 1))
                    } else if (n == "rv") {
                        if (Object.keys(e.range).length > 0 && (store.cooperativeEdit.merge_range = e.range,
                            store.cooperativeEdit.merge_range.v = e.v,
                            Vn()),
                            a.data == null || a.data.length == 0)
                            return;
                        let o = e.range.row[0]
                            , s = e.range.row[1]
                            , u = e.range.column[0]
                            , d = e.range.column[1];
                        for (let f = o; f <= s; f++)
                            for (let m = u; m <= d; m++)
                                a.data[f][m] = l[f - o][m - u];
                        if (t == store.currentSheetIndex) {
                            store.flowdata = a.data,
                                editor.webWorkerFlowDataCache(store.flowdata);
                            for (let f = o; f <= s; f++)
                                for (let m = u; m <= d; m++)
                                    l[f - o][m - u] != null && l[f - o][m - u].ps != null ? Ve.buildPs(f, m, l[f - o][m - u].ps) : Ve.buildPs(f, m, null);
                            setTimeout(function () {
                                redrawGrid()
                            }, 1)
                        }
                    } else if (n == "cg") {
                        let o = e.k;
                        o == "borderInfo" ? a.config.borderInfo = l : (o in a.config || (a.config[o] = {}),
                            l && typeof l == "object" && (a.config[o] = l)),
                            t == store.currentSheetIndex && (store.config = a.config,
                                (o == "rowlen" || o == "columnlen" || o == "rowhidden") && Ct(store.flowdata.length, store.flowdata[0].length),
                                setTimeout(function () {
                                    redrawGrid()
                                }, 1))
                    } else if (n == "all") {
                        let o = e.k;
                        if (a[o] = l,
                            o == "name")
                            $("#luckysheet-sheet-container-c #luckysheet-sheets-item" + t).find("span.luckysheet-sheets-item-name").html(l);
                        else if (o == "color") {
                            let s = $("#luckysheet-sheet-container-c #luckysheet-sheets-item" + t);
                            s.find(".luckysheet-sheets-item-color").remove(),
                                (l != null || l != "") && s.append('<div class="luckysheet-sheets-item-color" style=" position: absolute; width: 100%; height: 3px; bottom: 0px; left: 0px; background-color: ' + l + ';"></div>')
                        } else if (o != "pivotTable")
                            if (o == "frozen") {
                                if (freeze.frozenTofreezen(),
                                    t == store.currentSheetIndex) {
                                    let u = getLocale().freezen;
                                    a.freezen.horizontal == null ? ($("#luckysheet-freezen-btn-horizontal").html('<i class="fa fa-list-alt"></i> ' + u.freezenRow),
                                        freeze.freezenhorizontaldata = null,
                                        $("#luckysheet-freezebar-horizontal").hide()) : freeze.createFreezenHorizontal(a.freezen.horizontal.freezenhorizontaldata, a.freezen.horizontal.top),
                                        a.freezen.vertical == null ? ($("#luckysheet-freezen-btn-vertical").html('<i class="fa fa-indent"></i> ' + u.freezenColumn),
                                            freeze.freezenverticaldata = null,
                                            $("#luckysheet-freezebar-vertical").hide()) : freeze.createFreezenVertical(a.freezen.vertical.freezenverticaldata, a.freezen.vertical.left),
                                        freeze.createAssistCanvas(),
                                        setTimeout(function () {
                                            redrawGrid()
                                        }, 1)
                                }
                            } else
                                o == "filter_select" ? t == store.currentSheetIndex && Dl(l) : o == "filter" ? t == store.currentSheetIndex && Dl(a.filter_select, l) : o == "luckysheet_conditionformat_save" ? t == store.currentSheetIndex && setTimeout(function () {
                                    redrawGrid()
                                }, 1) : o == "luckysheet_alternateformat_save" ? t == store.currentSheetIndex && setTimeout(function () {
                                    redrawGrid()
                                }, 1) : o == "config" ? t == store.currentSheetIndex && (store.config = l,
                                    Ct(store.flowdata.length, store.flowdata[0].length)) : o == "dynamicArray" ? t == store.currentSheetIndex && setTimeout(function () {
                                        redrawGrid()
                                    }, 1) : o == "images" ? t == store.currentSheetIndex && (Re.images = l,
                                        Re.allImagesShow(),
                                        Re.init()) : o == "dataVerification" ? t == store.currentSheetIndex && (dataVerificationCtrl.dataVerification = l,
                                            dataVerificationCtrl.init()) : o == "hyperlink" && t == store.currentSheetIndex && (Cl.hyperlink = l,
                                                Cl.init())
                    } else if (n == "fc") {
                        let o = e.op
                            , s = e.pos;
                        typeOf(l) != "object" && (l = new Function("return " + l)());
                        let u = l.r
                            , d = l.c
                            , f = a.calcChain == null ? [] : a.calcChain;
                        if (o == "add")
                            f.push(l);
                        else if (o == "del")
                            for (let m = 0; m < f.length; m++)
                                u == f[m].r && d == f[m].c && t == f[m].index && f.splice(m, 1);
                        setTimeout(function () {
                            redrawGrid()
                        }, 1)
                    } else if (n == "drc") {
                        if (a.data == null || a.data.length == 0)
                            return;
                        let o = e.rc
                            , s = l.index
                            , u = l.len
                            , d = l.mc
                            , f = l.borderInfo
                            , m = a.data;
                        if (o == "r") {
                            a.row -= u,
                                m.splice(s, u);
                            let g = [];
                            for (let y = 0; y < m[0].length; y++)
                                g.push(null);
                            for (let y = 0; y < u; y++)
                                m.push(g)
                        } else {
                            a.column -= u;
                            let g = [];
                            for (let y = 0; y < u; y++)
                                g.push(null);
                            for (let y = 0; y < m.length; y++)
                                m[y].splice(s, u),
                                    m[y] = m[y].concat(g)
                        }
                        for (let g in d) {
                            let y = d[g].r
                                , v = d[g].c;
                            m[y][v].mc = d[g]
                        }
                        a.config.merge = d,
                            a.config.borderInfo = f,
                            t == store.currentSheetIndex && (store.flowdata = m,
                                editor.webWorkerFlowDataCache(store.flowdata),
                                store.config.merge = d,
                                store.config.borderInfo = f,
                                setTimeout(function () {
                                    redrawGrid()
                                }, 1))
                    } else if (n == "arc") {
                        if (a.data == null || a.data.length == 0)
                            return;
                        let o = e.rc
                            , s = l.index
                            , u = l.len
                            , d = l.data
                            , f = l.direction
                            , m = l.mc
                            , g = l.borderInfo
                            , y = lsDeepCopyArray(a.data);
                        if (o == "r") {
                            a.row += u;
                            let v = [];
                            for (let b = 0; b < y[0].length; b++)
                                v.push(null);
                            let k = [];
                            for (let b = 0; b < u; b++)
                                d[b] == null ? k.push(JSON.stringify(v)) : k.push(JSON.stringify(d[b]));
                            f == "lefttop" ? s == 0 ? new Function("data", "return data.unshift(" + k.join(",") + ")")(y) : new Function("data", "return data.splice(" + s + ", 0, " + k.join(",") + ")")(y) : new Function("data", "return data.splice(" + (s + 1) + ", 0, " + k.join(",") + ")")(y)
                        } else {
                            a.column += u;
                            for (let v = 0; v < y.length; v++)
                                for (let k = 0; k < u; k++)
                                    f == "lefttop" ? y[v].splice(s, 0, d[k]) : y[v].splice(s + 1, 0, d[k])
                        }
                        for (let v in m) {
                            let k = m[v].r
                                , b = m[v].c;
                            y[k][b].mc = m[v]
                        }
                        a.data = y,
                            a.config.merge = m,
                            a.config.borderInfo = g,
                            t == store.currentSheetIndex && (store.flowdata = y,
                                editor.webWorkerFlowDataCache(store.flowdata),
                                store.config.merge = m,
                                store.config.borderInfo = g,
                                setTimeout(function () {
                                    redrawGrid()
                                }, 1))
                    } else if (n == "f") {
                        let o = e.op
                            , s = e.pos
                            , u = a.filter;
                        u == null && (u = {}),
                            o == "upOrAdd" ? u[s] = l : o == "del" && delete u[s],
                            t == store.currentSheetIndex && Dl(a.filter_select, u)
                    } else if (n == "fsc")
                        a.filter = null,
                            a.filter_select = null,
                            t == store.currentSheetIndex && ($("#luckysheet-filter-selected-sheet" + store.currentSheetIndex + ", #luckysheet-filter-options-sheet" + store.currentSheetIndex).remove(),
                                $("#luckysheet-filter-menu, #luckysheet-filter-submenu").hide());
                    else if (n == "fsr")
                        a.filter = l.filter,
                            a.filter_select = l.filter_select,
                            t == store.currentSheetIndex && Dl(a.filter_select, a.filter);
                    else if (n == "sha") {
                        store.luckysheetfile.push(l);
                        let o = "";
                        l.color != null && (o = '<div class="luckysheet-sheets-item-color" style=" position: absolute; width: 100%; height: 3px; bottom: 0px; left: 0px; background-color: ' + l.color + ';"></div>'),
                            $("#luckysheet-sheet-container-c").append(xe(Jl, {
                                index: l.index,
                                active: "",
                                name: l.name,
                                style: "",
                                colorset: o
                            })),
                            $("#luckysheet-cell-main").append('<div id="luckysheet-datavisual-selection-set-' + l.index + '" class="luckysheet-datavisual-selection-set"></div>'),
                            sheetManage.locationSheet()
                    } else if (n == "shc") {
                        let o = l.copyindex
                            , s = l.name
                            , u = sheetPosition(o)
                            , d = lsDeepCopyObject(store.luckysheetfile[u]);
                        d.index = t,
                            d.name = s,
                            store.luckysheetfile.splice(u + 1, 0, d);
                        let f = $("#luckysheet-sheets-item" + o);
                        $("#luckysheet-sheet-container-c").append(xe(Jl, {
                            index: d.index,
                            active: "",
                            name: d.name,
                            style: "",
                            colorset: ""
                        })),
                            $("#luckysheet-sheets-item" + d.index).insertAfter(f),
                            $("#luckysheet-cell-main").append('<div id="luckysheet-datavisual-selection-set-' + d.index + '" class="luckysheet-datavisual-selection-set"></div>')
                    } else if (n == "shd") {
                        for (let o = 0; o < store.luckysheetfile.length; o++)
                            if (store.luckysheetfile[o].index == l.deleIndex) {
                                if (store.currentSheetIndex === l.deleIndex) {
                                    let s = l.deleIndex;
                                    store.luckysheetfile[sheetManage.getSheetIndex(s)].hide = 1;
                                    let u = $("#luckysheet-sheets-item" + s);
                                    u.hide(),
                                        $("#luckysheet-sheet-area div.luckysheet-sheets-item").removeClass("luckysheet-sheets-item-active");
                                    let d = u.nextAll(":visible");
                                    u.nextAll(":visible").length > 0 ? d = d.eq(0).data("index") : d = u.prevAll(":visible").eq(0).data("index"),
                                        $("#luckysheet-sheets-item" + d).addClass("luckysheet-sheets-item-active"),
                                        sheetManage.changeSheetExec(d)
                                }
                                da.sheetDeleSave.push(store.luckysheetfile[o]),
                                    store.luckysheetfile.splice(o, 1);
                                break
                            }
                        $("#luckysheet-sheets-item" + l.deleIndex).remove(),
                            $("#luckysheet-datavisual-selection-set-" + l.deleIndex).remove(),
                            sheetManage.locationSheet()
                    } else if (n == "shr")
                        for (let o in l)
                            store.luckysheetfile[sheetPosition(o)].order = l[o];
                    else if (n == "shre") {
                        for (let o = 0; o < da.sheetDeleSave.length; o++)
                            if (da.sheetDeleSave[o].index == l.reIndex) {
                                let s = da.sheetDeleSave[o];
                                store.luckysheetfile.push(s);
                                let u = "";
                                l.color != null && (u = '<div class="luckysheet-sheets-item-color" style=" position: absolute; width: 100%; height: 3px; bottom: 0px; left: 0px; background-color: ' + s.color + ';"></div>'),
                                    $("#luckysheet-sheet-container-c").append(xe(Jl, {
                                        index: s.index,
                                        active: "",
                                        name: s.name,
                                        style: "",
                                        colorset: u
                                    })),
                                    $("#luckysheet-cell-main").append('<div id="luckysheet-datavisual-selection-set-' + s.index + '" class="luckysheet-datavisual-selection-set"></div>');
                                break
                            }
                    } else if (n == "sh") {
                        let o = e.op
                            , s = e.cur;
                        o == "hide" ? (a.hide = 1,
                            $("#luckysheet-sheets-item" + t).hide(),
                            t == store.currentSheetIndex && ($("#luckysheet-sheets-item" + s).addClass("luckysheet-sheets-item-active"),
                                sheetManage.changeSheetExec(s))) : o == "show" && (a.hide = 0,
                                    $("#luckysheet-sheets-item" + t).show()),
                            sheetManage.locationSheet()
                    } else if (n == "c") {
                        let o = e.op
                            , s = e.cid;
                        if (o == "add")
                            a.chart.push(l),
                                luckysheet.insertChartTosheet(l.sheetIndex, l.dataSheetIndex, l.option, l.chartType, l.selfOption, l.defaultOption, l.row, l.column, l.chart_selection_color, l.chart_id, l.chart_selection_id, l.chartStyle, l.rangeConfigCheck, l.rangeRowCheck, l.rangeColCheck, l.chartMarkConfig, l.chartTitleConfig, l.winWidth, l.winHeight, l.scrollLeft1, l.scrollTop1, l.chartTheme, l.myWidth, l.myHeight, l.myLeft, l.myTop, l.myindexrank1, !0);
                        else if (o == "xy" || o == "wh" || o == "update")
                            for (let u = 0; u < a.chart.length; u++) {
                                let d = a.chart[u];
                                if (d.chart_id == s) {
                                    for (let f in d)
                                        for (let m in l)
                                            f == m && (d[f] = l[m]);
                                    sheetManage.saveChart(d);
                                    return
                                }
                            }
                        else if (o == "del") {
                            for (let u = 0; u < a.chart.length; u++)
                                if (a.chart[u].chart_id == s) {
                                    a.chart.splice(u, 1),
                                        $("#" + s).remove(),
                                        sheetManage.delChart($("#" + s).attr("chart_id"), $("#" + s).attr("sheetIndex"));
                                    return
                                }
                        }
                    } else
                        n == "na" && $("#luckysheet_info_detail_input").val(l).css("width", fa(l) * 10)
            },
            multipleIndex: 0,
            multipleRangeShow: function (e, n, t, l, a) {
                let o = this
                    , s = n
                    , u = store.visibledatarow[t]
                    , d = t - 1 == -1 ? 0 : store.visibledatarow[t - 1]
                    , f = store.visibledatacolumn[l]
                    , m = l - 1 == -1 ? 0 : store.visibledatacolumn[l - 1]
                    , g = be.mergeborer(store.flowdata, t, l);
                if (g && (u = g.row[1],
                    d = g.row[0],
                    f = g.column[1],
                    m = g.column[0]),
                    m <= 0 && (m += 1),
                    d <= 0 && (d += 1),
                    fa(n) > 16 && (n = fa(n, 16) + "..."),
                    a === "enterEdit" && (n += " " + getLocale().edit.typing),
                    $("#luckysheet-multipleRange-show-" + e).length > 0)
                    $("#luckysheet-multipleRange-show-" + e).css({
                        position: "absolute",
                        left: m - 1,
                        width: f - m - 1,
                        top: d - 1,
                        height: u - d - 1
                    }),
                        $("#luckysheet-multipleRange-show-" + e + " .username").text(n),
                        $("#luckysheet-multipleRange-show-" + e + " .username").show(),
                        store.cooperativeEdit.usernameTimeout["user" + e] != null && clearTimeout(store.cooperativeEdit.usernameTimeout["user" + e]),
                        store.cooperativeEdit.usernameTimeout["user" + e] = setTimeout(() => {
                            clearTimeout(store.cooperativeEdit.usernameTimeout["user" + e]),
                                store.cooperativeEdit.usernameTimeout["user" + e] = null
                        }
                            , 10 * 1e3);
                else {
                    let y = `<div
								id="luckysheet-multipleRange-show-${e}"
								class="luckysheet-multipleRange-show"
								data-color="${Ul[o.multipleIndex]}"
								title="${s}"
								style="position: absolute;left: ${m - 1}px;width: ${f - m - 1}px;top: ${d - 1}px;height: ${u - d - 1}px;border: 1px solid ${Ul[o.multipleIndex]};z-index: 15;">

								<div class="username" style="height: 19px;line-height:19px;width: max-content;position: absolute;bottom: ${u - d - 1}px;right: 0;background-color: ${Ul[o.multipleIndex]};color:#ffffff;padding:0 10px;">
								${n}
								</div>

								<div style="width: 100%;height: 100%;position: absolute;top: 0;right: 0;bottom: 0;left: 0;opacity: 0.03;background-color: ${Ul[o.multipleIndex]}">
								</div>

							</div>`;
                    $(y).appendTo($("#luckysheet-cell-main #luckysheet-multipleRange-show")),
                        o.multipleIndex++,
                        store.cooperativeEdit.usernameTimeout["user" + e] != null && clearTimeout(store.cooperativeEdit.usernameTimeout["user" + e]),
                        store.cooperativeEdit.usernameTimeout["user" + e] = setTimeout(() => {
                            clearTimeout(store.cooperativeEdit.usernameTimeout["user" + e]),
                                store.cooperativeEdit.usernameTimeout["user" + e] = null
                        }
                            , 10 * 1e3)
                }
            },
            sheetDeleSave: [],
            submitInterval: 1e3,
            imagesubmitInterval: 5e3,
            submitdatalimit: 50,
            submitcompresslimit: 1e3,
            checksubmit: function (e) {
                let n = this;
                n.submitTimeout(),
                    clearTimeout(n.imageRequestTimeout),
                    n.imageRequestTimeout = setTimeout(function () {
                        n.imageRequest()
                    }, n.imagesubmitInterval)
            },
            submitTimeout: function () {
                let e = this;
                clearTimeout(e.requestTimeOut),
                    !e.requestLock && e.requestlast != null && e.requestlast.clone().add(1, "seconds").isBefore((0,
                        Ei.default)()) && e.request(),
                    e.requestTimeOut = setTimeout(function () {
                        e.submitTimeout()
                    }, e.submitInterval)
            },
            requestLock: !1,
            requestlast: null,
            firstchange: !0,
            requestTimeOut: null,
            request: function () {
                let e = this
                    , t = this.gridKey + "__qkcache";
                e.cachelocaldata(function (l, a) {
                    if (a.length == 0)
                        return;
                    a = encodeURIComponent(JSON.stringify(a));
                    let o = a.length
                        , s = !1;
                    e.requestLock = !0,
                        e.updateUrl != "" && $.post(e.updateUrl, {
                            compress: s,
                            gridKey: e.gridKey,
                            data: a
                        }, function (u) {
                            new Function("return " + u)().status ? ($("#luckysheet_info_detail_update").html("\u6700\u8FD1\u5B58\u6863\u65F6\u95F4:" + (0,
                                Ei.default)().format("M-D H:m:s")),
                                $("#luckysheet_info_detail_save").html("\u540C\u6B65\u6210\u529F"),
                                e.clearcachelocaldata()) : ($("#luckysheet_info_detail_save").html("<span style='color:#ff2121'>\u540C\u6B65\u5931\u8D25</span>"),
                                    e.restorecachelocaldata()),
                                e.requestlast = (0,
                                    Ei.default)(),
                                e.requestLock = !1
                        })
                })
            },
            imageRequestLast: null,
            imageRequestLock: !1,
            imageRequestTimeout: null,
            imageRequest: function () {
                let e = this;
                html2canvas($("#" + container).find(".luckysheet-grid-window").get(0), {
                    onrendered: function (n) {
                        let t = $(n).appendTo("body");
                        t.hide();
                        let l = t.width()
                            , a = t.height()
                            , o = t.get(0).getContext("2d").getImageData(0, 0, l, a)
                            , s = l
                            , u = a;
                        s * .54 > u ? s = u / .54 : u = s * .54;
                        let d = $("<canvas>").attr("width", s).attr("height", u)[0];
                        d.getContext("2d").putImageData(o, 0, 0),
                            t.attr("width", 350),
                            t.attr("height", 189),
                            t.get(0).getContext("2d").drawImage(d, 0, 0, 350, 189);
                        let f = t.get(0).toDataURL("image/jpeg", .9)
                            , m = luckysheet.sheetmanage.getCurSheetnoset();
                        e.imageRequestLock = !0;
                        let g = encodeURIComponent(JSON.stringify({
                            t: "thumb",
                            img: f,
                            curindex: m
                        }));
                        t.remove(),
                            e.updateImageUrl != "" && $.post(e.updateImageUrl, {
                                compress: !1,
                                gridKey: e.gridKey,
                                data: g
                            }, function (y) {
                                new Function("return " + y)().status ? imageRequestLast = (0,
                                    Ei.default)() : $("#luckysheet_info_detail_save").html("<span style='color:#ff2121'>\u7F51\u7EDC\u4E0D\u7A33\u5B9A</span>"),
                                    e.imageRequestLock = !0
                            })
                    }
                })
            },
            localdata: [],
            matchOpt: function (e, n) {
                for (let t in e) {
                    if (t == "t" && e.t in {
                        drc: 1,
                        arc: 1,
                        sha: 1,
                        shc: 1,
                        shd: 1
                    })
                        return !1;
                    if (t != "v" && (!(t in n) || n[t] != e[t]))
                        return !1
                }
                return !0
            },
            deleteRepeatOpt: function (e, n) {
                let t = e
                    , l = this;
                if (n instanceof Array)
                    for (let o = 0; o < n.length; o++) {
                        let s = n[o];
                        for (let u = 0; u < t.length; u++) {
                            let d = e[o];
                            l.matchOpt(s, d) && delete t[u]
                        }
                    }
                else
                    for (let o = 0; o < t.length; o++) {
                        let s = t[o];
                        l.matchOpt(n, s) && delete t[o]
                    }
                let a = [];
                for (let o = 0; o < t.length; o++)
                    t[o] != null && a.push(t[o]);
                return a
            },
            setlocaldata: function (e, n) {
                let t = this.gridKey
                    , l = this;
                l.getlocaldata(function (a) {
                    a == null && (a = []),
                        e instanceof Array ? a = a.concat(e) : a.push(e),
                        l.localdata = a,
                        n(l.localdata)
                })
            },
            getlocaldata: function (e) {
                let n = this.gridKey;
                e(this.localdata)
            },
            clearlocaldata: function (e) {
                let n = this.gridKey;
                this.localdata = [],
                    e()
            },
            cachelocaldata: function (e) {
                let n = this.gridKey
                    , t = this
                    , l = n + "__qkcache"
                    , a = t.localdata
                    , o = a.length;
                if (o > 1) {
                    let s = [];
                    s[0] = a[0];
                    for (let u = 1; u < o; u++) {
                        let d = a[u]
                            , f = !0;
                        for (let m = 0; m < s.length; m++) {
                            let g = s[m];
                            if (t.matchOpt(d, g)) {
                                s.splice(m, 1, d),
                                    f = !1;
                                break
                            }
                        }
                        f && (s = s.concat(d))
                    }
                    a = s
                }
                a == null || a.length == 0 || t.clearlocaldata(function () {
                    localforage.setItem(l, a).then(function () {
                        e(l, a)
                    })
                })
            },
            clearcachelocaldata: function (e) {
                let t = this.gridKey + "__qkcache";
                localforage.removeItem(t, function (l, a) {
                    e && typeof e == "function" && e()
                })
            },
            restorecachelocaldata: function (e) {
                let t = this.gridKey + "__qkcache"
                    , l = this;
                localforage.getItem(t).then(function (a) {
                    let o = a;
                    l.getlocaldata(function (s) {
                        s == null && (s = []);
                        let u = o.concat(s);
                        l.localdata = u,
                            e instanceof Function && e(l.localdata)
                    })
                })
            },
            keepHighLightBox: function () {
                store.cooperativeEdit.checkoutData.forEach(e => {
                    e.index == store.currentSheetIndex && (e.op === "enterEdit" ? da.multipleRangeShow(e.id, e.username, e.r, e.c, e.op) : da.multipleRangeShow(e.id, e.username, e.r, e.c))
                }
                )
            }
        },
            server = da
    }
    );

export { Jt, server };
