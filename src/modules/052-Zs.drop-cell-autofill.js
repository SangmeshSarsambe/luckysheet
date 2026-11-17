import { lazyInit, Ml } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Mt } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { Kt, lsDeepCopyArray, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { Qt, Rt, Xl } from "./032-Xl.js";
import { yn } from "./035-yn.js";
import { Al, generateCellValue, mt } from "./038-Al.js";
import { Ma, wl } from "./040-Ma.js";
import { Ks, Ur, za } from "./051-za.js";
import { _l, gr } from "./055-_l.js";
import { Gt, refreshGrid } from "./063-Gt.refresh-undo.js";
import { $e, mr } from "./067-mr.condition-format.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Xt, showSelectionHighlight } from "./093-Xt.js";
import { typeOf, ht, xe } from "./099-ht.js";

    var Ae, np, dropCell, Zs = lazyInit(() => {
        Xl();
        Ma();
        za();
        Mt();
        Al();
        Gt();
        Kt();
        Ht();
        mr();
        _l();
        Xt();
        Et();
        ht();
        Ze();
        vt();
        Ae = Ml(yn()),
            np = {
                iconHtml: '<div id="luckysheet-dropCell-icon" style="position: absolute;padding: 2px;background-color: #f1f1f1;z-index: 990;cursor: pointer;"><div id="icon_dropCell"></div></div>',
                typeListHtml: '<div id="luckysheet-dropCell-typeList" class="luckysheet-cols-menu luckysheet-rightgclick-menu luckysheet-mousedown-cancel"><div class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" data-type="0"><div class="luckysheet-cols-menuitem-content luckysheet-mousedown-cancel" style="padding: 3px 2px;"><span style="margin-right:5px;width:13px;display:inline-block;" class="icon luckysheet-mousedown-cancel"></span>${copyCell}</div></div><div class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" data-type="1"><div class="luckysheet-cols-menuitem-content luckysheet-mousedown-cancel" style="padding: 3px 2px;"><span style="margin-right:5px;width:13px;display:inline-block;" class="icon luckysheet-mousedown-cancel"></span>${sequence}</div></div><div class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" data-type="2"><div class="luckysheet-cols-menuitem-content luckysheet-mousedown-cancel" style="padding: 3px 2px;"><span style="margin-right:5px;width:13px;display:inline-block;" class="icon luckysheet-mousedown-cancel"></span>${onlyFormat}</div></div><div class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" data-type="3"><div class="luckysheet-cols-menuitem-content luckysheet-mousedown-cancel" style="padding: 3px 2px;"><span style="margin-right:5px;width:13px;display:inline-block;" class="icon luckysheet-mousedown-cancel"></span>${noFormat}</div></div><div class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" data-type="4"><div class="luckysheet-cols-menuitem-content luckysheet-mousedown-cancel" style="padding: 3px 2px;"><span style="margin-right:5px;width:13px;display:inline-block;" class="icon luckysheet-mousedown-cancel"></span>${day}</div></div><div class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" data-type="5"><div class="luckysheet-cols-menuitem-content luckysheet-mousedown-cancel" style="padding: 3px 2px;"><span style="margin-right:5px;width:13px;display:inline-block;" class="icon luckysheet-mousedown-cancel"></span>${workDay}</div></div><div class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" data-type="6"><div class="luckysheet-cols-menuitem-content luckysheet-mousedown-cancel" style="padding: 3px 2px;"><span style="margin-right:5px;width:13px;display:inline-block;" class="icon luckysheet-mousedown-cancel"></span>${month}</div></div><div class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" data-type="7"><div class="luckysheet-cols-menuitem-content luckysheet-mousedown-cancel" style="padding: 3px 2px;"><span style="margin-right:5px;width:13px;display:inline-block;" class="icon luckysheet-mousedown-cancel"></span>${year}</div></div><div class="luckysheet-cols-menuitem luckysheet-mousedown-cancel" data-type="8"><div class="luckysheet-cols-menuitem-content luckysheet-mousedown-cancel" style="padding: 3px 2px;"><span style="margin-right:5px;width:13px;display:inline-block;" class="icon luckysheet-mousedown-cancel"></span>${chineseNumber}</div></div></div>',
                copyRange: {},
                applyRange: {},
                applyType: null,
                direction: null,
                chnNumChar: {
                    \u96F6: 0,
                    \u4E00: 1,
                    \u4E8C: 2,
                    \u4E09: 3,
                    \u56DB: 4,
                    \u4E94: 5,
                    \u516D: 6,
                    \u4E03: 7,
                    \u516B: 8,
                    \u4E5D: 9
                },
                chnNameValue: {
                    \u5341: {
                        value: 10,
                        secUnit: !1
                    },
                    \u767E: {
                        value: 100,
                        secUnit: !1
                    },
                    \u5343: {
                        value: 1e3,
                        secUnit: !1
                    },
                    \u4E07: {
                        value: 1e4,
                        secUnit: !0
                    },
                    \u4EBF: {
                        value: 1e8,
                        secUnit: !0
                    }
                },
                ChineseToNumber: function (e) {
                    let n = this
                        , t = 0
                        , l = 0
                        , a = 0
                        , o = !1
                        , s = e.split("");
                    for (let u = 0; u < s.length; u++) {
                        let d = n.chnNumChar[s[u]];
                        if (typeof d != "undefined")
                            a = d,
                                u == s.length - 1 && (l += a);
                        else {
                            let f = n.chnNameValue[s[u]].value;
                            o = n.chnNameValue[s[u]].secUnit,
                                o ? (l = (l + a) * f,
                                    t += l,
                                    l = 0) : l += a * f,
                                a = 0
                        }
                    }
                    return t + l
                },
                chnNumChar2: ["\u96F6", "\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u4E03", "\u516B", "\u4E5D"],
                chnUnitSection: ["", "\u4E07", "\u4EBF", "\u4E07\u4EBF", "\u4EBF\u4EBF"],
                chnUnitChar: ["", "\u5341", "\u767E", "\u5343"],
                SectionToChinese: function (e) {
                    let n = this
                        , t = ""
                        , l = ""
                        , a = 0
                        , o = !0;
                    for (; e > 0;) {
                        let s = e % 10;
                        s == 0 ? o || (o = !0,
                            l = n.chnNumChar2[s] + l) : (o = !1,
                                t = n.chnNumChar2[s],
                                t += n.chnUnitChar[a],
                                l = t + l),
                            a++,
                            e = Math.floor(e / 10)
                    }
                    return l
                },
                NumberToChinese: function (e) {
                    let n = this
                        , t = 0
                        , l = ""
                        , a = ""
                        , o = !1;
                    if (e == 0)
                        return n.chnNumChar2[0];
                    for (; e > 0;) {
                        let s = e % 1e4;
                        o && (a = n.chnNumChar2[0] + a),
                            l = n.SectionToChinese(s),
                            l += s != 0 ? n.chnUnitSection[t] : n.chnUnitSection[0],
                            a = l + a,
                            o = s < 1e3 && s > 0,
                            e = Math.floor(e / 1e4),
                            t++
                    }
                    return a
                },
                isChnNumber: function (e) {
                    let n = this
                        , t = !0;
                    if (e)
                        if (e.length == 1)
                            e == "\u65E5" || e in n.chnNumChar ? t = !0 : t = !1;
                        else {
                            let l = e.split("");
                            for (let a = 0; a < l.length; a++)
                                if (!(l[a] in n.chnNumChar || l[a] in n.chnNameValue)) {
                                    t = !1;
                                    break
                                }
                        }
                    return t
                },
                isExtendNumber: function (e) {
                    let n = /0|([1-9]+[0-9]*)/g
                        , t = n.test(e);
                    if (t) {
                        let l = e.match(n)
                            , a = l[l.length - 1]
                            , o = e.lastIndexOf(a)
                            , s = e.substr(0, o)
                            , u = e.substr(o + a.length);
                        return [t, Number(a), s, u]
                    } else
                        return [t]
                },
                isChnWeek1: function (e) {
                    let n = this, t;
                    return e.length == 1 && (e == "\u65E5" || n.ChineseToNumber(e) < 7) ? t = !0 : t = !1,
                        t
                },
                isChnWeek2: function (e) {
                    let n;
                    return e.length == 2 && (e == "\u5468\u4E00" || e == "\u5468\u4E8C" || e == "\u5468\u4E09" || e == "\u5468\u56DB" || e == "\u5468\u4E94" || e == "\u5468\u516D" || e == "\u5468\u65E5") ? n = !0 : n = !1,
                        n
                },
                isChnWeek3: function (e) {
                    let n;
                    return e.length == 3 && (e == "\u661F\u671F\u4E00" || e == "\u661F\u671F\u4E8C" || e == "\u661F\u671F\u4E09" || e == "\u661F\u671F\u56DB" || e == "\u661F\u671F\u4E94" || e == "\u661F\u671F\u516D" || e == "\u661F\u671F\u65E5") ? n = !0 : n = !1,
                        n
                },
                createIcon: function () {
                    let e = this, n = e.copyRange.row[1], t = e.copyRange.column[1], l = e.applyRange.row[1], a = e.applyRange.column[1], o, s;
                    l >= n && a >= t ? (o = l,
                        s = a) : (o = n,
                            s = t);
                    let u = Qt(o)[1]
                        , d = Qt(o)[0]
                        , f = Rt(s)[1]
                        , m = Rt(s)[0];
                    $("#luckysheet-dropCell-icon").remove(),
                        $("#luckysheet-cell-main").append(e.iconHtml),
                        $("#luckysheet-dropCell-icon").css({
                            left: f,
                            top: u
                        }),
                        $("#luckysheet-dropCell-icon").mouseover(function () {
                            $(this).css("background-color", "#ffe8e8")
                        }).mouseleave(function () {
                            $(this).css("background-color", "#f1f1f1")
                        }).mousedown(function (g) {
                            $("#luckysheet-dropCell-typeList").remove();
                            let v = getLocale().dropCell;
                            $("body").append(xe(e.typeListHtml, {
                                copyCell: v.copyCell,
                                sequence: v.sequence,
                                onlyFormat: v.onlyFormat,
                                noFormat: v.noFormat,
                                day: v.day,
                                workDay: v.workDay,
                                month: v.month,
                                year: v.year,
                                chineseNumber: v.chineseNumber
                            }));
                            let k = e.typeItemHide();
                            !k[0] && !k[1] && !k[2] && !k[3] && !k[4] && !k[5] && !k[6] && ($("#luckysheet-dropCell-typeList .luckysheet-cols-menuitem[data-type=1]").hide(),
                                $("#luckysheet-dropCell-typeList .luckysheet-cols-menuitem[data-type=4]").hide(),
                                $("#luckysheet-dropCell-typeList .luckysheet-cols-menuitem[data-type=5]").hide(),
                                $("#luckysheet-dropCell-typeList .luckysheet-cols-menuitem[data-type=6]").hide(),
                                $("#luckysheet-dropCell-typeList .luckysheet-cols-menuitem[data-type=7]").hide(),
                                $("#luckysheet-dropCell-typeList .luckysheet-cols-menuitem[data-type=8]").hide()),
                                k[2] || ($("#luckysheet-dropCell-typeList .luckysheet-cols-menuitem[data-type=4]").hide(),
                                    $("#luckysheet-dropCell-typeList .luckysheet-cols-menuitem[data-type=5]").hide(),
                                    $("#luckysheet-dropCell-typeList .luckysheet-cols-menuitem[data-type=6]").hide(),
                                    $("#luckysheet-dropCell-typeList .luckysheet-cols-menuitem[data-type=7]").hide()),
                                k[3] || $("#luckysheet-dropCell-typeList .luckysheet-cols-menuitem[data-type=8]").hide();
                            let b = $(this).offset().left
                                , w = $(this).offset().top + 25
                                , x = $(window).height()
                                , C = $(window).width()
                                , S = $("#luckysheet-dropCell-typeList").width()
                                , _ = $("#luckysheet-dropCell-typeList").height();
                            b + S > C && (b = b - S),
                                w + _ > x && (w = w - _ - 38),
                                w < 0 && (w = 0),
                                $("#luckysheet-dropCell-typeList").css({
                                    left: b,
                                    top: w
                                }).show(),
                                $("#luckysheet-dropCell-icon").mouseleave(function () {
                                    $(this).css("backgroundColor", "#ffe8e8")
                                });
                            let T = e.applyType;
                            $("#luckysheet-dropCell-typeList .luckysheet-cols-menuitem[data-type=" + T + "]").find("span").append('<i class="fa fa-check luckysheet-mousedown-cancel"></i>'),
                                g.stopPropagation()
                        }),
                        $(document).off("click.dCtypeList").on("click.dCtypeList", "#luckysheet-dropCell-typeList .luckysheet-cols-menuitem", function () {
                            $("#luckysheet-dropCell-typeList .fa-check").remove(),
                                $(this).find("span").append('<i class="fa fa-check luckysheet-mousedown-cancel"></i>');
                            let g = $(this).attr("data-type");
                            e.applyType = g,
                                e.update(),
                                $("#luckysheet-dropCell-typeList").hide(),
                                $("#luckysheet-dropCell-icon").css("backgroundColor", "#f1f1f1"),
                                $("#luckysheet-dropCell-icon").mouseleave(function () {
                                    $(this).css("backgroundColor", "#f1f1f1")
                                }),
                                wl()
                        })
                },
                typeItemHide: function () {
                    let e = this
                        , n = e.copyRange
                        , t = n.row[0]
                        , l = n.row[1]
                        , a = n.column[0]
                        , o = n.column[1]
                        , s = !1
                        , u = !1
                        , d = !1
                        , f = !1
                        , m = !1
                        , g = !1
                        , y = !1;
                    for (let v = t; v <= l; v++)
                        for (let k = a; k <= o; k++)
                            if (store.flowdata[v][k]) {
                                let b = store.flowdata[v][k];
                                typeOf(b) == "object" && b.v != null && b.f == null && (b.ct != null && b.ct.t == "n" ? s = !0 : b.ct != null && b.ct.t == "d" ? d = !0 : e.isExtendNumber(b.m)[0] ? u = !0 : e.isChnNumber(b.m) && b.m != "\u65E5" ? f = !0 : b.m == "\u65E5" ? m = !0 : e.isChnWeek2(b.m) ? g = !0 : e.isChnWeek3(b.m) && (y = !0))
                            }
                    return [s, u, d, f, m, g, y]
                },

                update_old: async function () {
                    const e = this;
                    if (!gr([e.applyRange], store.currentSheetIndex) || store.allowEdit === false) return;

                    const n = editor.deepCopyFlowData(store.flowdata);
                    const sheet = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
                    const cfg = lsDeepCopyObject(store.config);
                    const borderCache = Ur();
                    const dataVerification = lsDeepCopyObject(sheet.dataVerification || {});
                    cfg.borderInfo = Array.isArray(cfg.borderInfo) ? cfg.borderInfo : [];

                    const { direction: s, copyRange: d, applyRange: b } = e;
                    const [f, m] = d.row, [g, y] = d.column;
                    const [w, x] = b.row, [C, S] = b.column;

                    // k: unit length from source
                    const k = (s === "down" || s === "up") ? Math.max(1, m - f + 1) : Math.max(1, y - g + 1);

                    const v = e.getCopyData(n, f, m, g, y, s);

                    // Collect async tasks here
                    const tasks = [];

                    const key = (r, c) => `${r}_${c}`;
                    const pushBorder = (r, c, bobj) => {
                        cfg.borderInfo.push({
                            rangeType: "cell",
                            value: {
                                row_index: r, col_index: c,
                                l: bobj?.l ?? null, r: bobj?.r ?? null,
                                t: bobj?.t ?? null, b: bobj?.b ?? null
                            }
                        });
                    };

                    const formatValue = (cell) => {
                        try {
                            const isNumber = typeof cell.v === "number" && !Number.isNaN(cell.v);
                            const idRe = /^\d{6}(18|19|20)?\d{2}(0[1-9]|1[12])(0[1-9]|[12]\d|3[01])\d{3}(\d|X)$/i;
                            const looksLikeID = typeof cell.v === "string" && idRe.test(cell.v);

                            if (isNumber && !looksLikeID) {
                                if (cell.v === Infinity || cell.v === -Infinity) {
                                    cell.m = cell.v.toString();
                                } else if (cell.v.toString().includes("e")) {
                                    let len = cell.v.toString().split(".")[1]?.split("e")[0]?.length || 0;
                                    cell.m = cell.v.toExponential(Math.min(len, 5)).toString();
                                } else {
                                    const rounded = Math.round(cell.v * 1e9) / 1e9;
                                    // (custom fix) a cell with its own number/date format keeps it (date
                                    // fills used to show the serial number)
                                    if (cell.ct && cell.ct.fa && cell.ct.fa !== "General" && cell.ct.fa !== "@") {
                                        cell.m = String(mt(cell.ct.fa, rounded));
                                    } else {
                                    const [mOut, ctOut] = generateCellValue(rounded);
                                    cell.m = String(mOut);
                                    cell.ct = cell.ct || ctOut || { fa: "General", t: "n" };
                                    }
                                }
                            } else {
                                const [mOut, ctOut] = generateCellValue(cell.v);
                                cell.m = String(mOut);
                                cell.ct = ctOut;
                            }
                        } catch {
                            cell.m = String(cell.v ?? "");
                            cell.ct = cell.ct || { fa: "General", t: "n" };
                        }
                    };

                    // Directional application, but every formula step is awaited via tasks
                    if (s === "down" || s === "up") {
                        const height = x - w + 1;
                        for (let R = C; R <= S; R++) {
                            const srcCol = v[R - C];
                            const expanded = e.getApplyData(srcCol, k, height);

                            const iter = (s === "down") ? (N) => expanded[N - w] : (N) => expanded[x - N];
                            const sourceRowFromTarget = (N) => (s === "down") ? (f + ((N - w) % k)) : (m - ((x - N) % k));

                            const start = (s === "down") ? w : x;
                            const end = (s === "down") ? x : w;
                            const step = (s === "down") ? 1 : -1;

                            for (let N = start; (step > 0 ? N <= end : N >= end); N += step) {
                                const D = { ...iter(N) };
                                n[N] = n[N] || [];
                                const E = sourceRowFromTarget(N);
                                const P = R;

                                if (D.f != null) {
                                    const rel = (s === "down") ? (N - w + 1) : (x - N + 1);
                                    const z = "=" + formula.functionCopy(D.f, s, rel);

                                    // Assume async APIs return promises:
                                    const task = Promise.resolve()
                                        .then(() => formula.execfunction(z, N, R))   // returns O
                                        .then((O) => {
                                            // In some libs execFunctionGroup may trigger internal paints; prefer a batch or await it
                                            return Promise.resolve(formula.execFunctionGroup(N, R, O[1], undefined, n))
                                                .then(() => {
                                                    D.f = O[2];
                                                    D.v = O[1];
                                                    if (D.spl != null && O[3]?.data) D.spl = O[3].data;
                                                    formatValue(D);
                                                    n[N][R] = D;
                                                    if (formula._dependencyMarkDirty && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled()) formula._dependencyMarkDirty(N, R, store.currentSheetIndex);
                                                });
                                        });

                                    tasks.push(task);
                                } else {
                                    formatValue(D);
                                    n[N][R] = D;
                                }

                                // Borders & validations
                                if (borderCache[key(E, P)]) {
                                    pushBorder(N, R, borderCache[key(E, P)]);
                                } else if (borderCache[key(N, R)]) {
                                    pushBorder(N, R, { l: null, r: null, t: null, b: null });
                                }
                                if (dataVerification[key(E, P)]) {
                                    dataVerification[key(N, R)] = dataVerification[key(E, P)];
                                }
                            }
                        }
                    } else if (s === "right" || s === "left") {
                        const width = S - C + 1;
                        for (let R = w; R <= x; R++) {
                            const srcRow = v[R - w];
                            const expanded = e.getApplyData(srcRow, k, width);

                            const iter = (s === "right") ? (N) => expanded[N - C] : (N) => expanded[S - N];
                            const sourceColFromTarget = (N) => (s === "right") ? (g + ((N - C) % k)) : (y - ((S - N) % k));

                            const start = (s === "right") ? C : S;
                            const end = (s === "right") ? S : C;
                            const step = (s === "right") ? 1 : -1;

                            for (let N = start; (step > 0 ? N <= end : N >= end); N += step) {
                                const D = { ...iter(N) };
                                n[R] = n[R] || [];
                                const E = R;
                                const P = sourceColFromTarget(N);

                                if (D.f != null) {
                                    const rel = (s === "right") ? (N - C + 1) : (S - N + 1);
                                    const z = "=" + formula.functionCopy(D.f, s, rel);

                                    const task = Promise.resolve()
                                        .then(() => formula.execfunction(z, R, N))
                                        .then((O) => Promise
                                            .resolve(formula.execFunctionGroup(R, N, O[1], undefined, n))
                                            .then(() => {
                                                D.f = O[2];
                                                D.v = O[1];
                                                if (D.spl != null && O[3]?.data) D.spl = O[3].data;
                                                formatValue(D);
                                                n[R][N] = D;
                                            }));

                                    tasks.push(task);
                                } else {
                                    formatValue(D);
                                    n[R][N] = D;
                                }

                                // Borders & validations
                                if (borderCache[key(E, P)]) {
                                    pushBorder(R, N, borderCache[key(E, P)]);
                                } else if (borderCache[key(R, N)]) {
                                    pushBorder(R, N, { l: null, r: null, t: null, b: null });
                                }
                                if (dataVerification[key(E, P)]) {
                                    dataVerification[key(R, N)] = dataVerification[key(E, P)];
                                }
                            }
                        }
                    }

                    // Conditional formatting splitting (unchanged)
                    const cf = lsDeepCopyArray(sheet.luckysheet_conditionformat_save || []);
                    if (cf && cf.length > 0) {
                        for (let A = 0; A < cf.length; A++) {
                            const ranges = cf[A].cellrange || [];
                            let overlaps = [];
                            for (let F = 0; F < ranges.length; F++) {
                                const parts = $e.CFSplitRange(
                                    ranges[F],
                                    { row: d.row, column: d.column },
                                    { row: b.row, column: b.column },
                                    "operatePart"
                                );
                                if (parts.length > 0) overlaps = overlaps.concat(parts);
                            }
                            if (overlaps.length > 0) cf[A].cellrange.push(b);
                        }
                    }

                    await Promise.all(tasks);
                    const T = { cfg: cfg, cdformat: cf, dataVerification: dataVerification };
                    refreshGrid(n, store.luckysheet_select_save, T);
                    showSelectionHighlight();
                },


                update: async function () {
                    const e = this;
                    if (!gr([e.applyRange], store.currentSheetIndex) || store.allowEdit === false) return;

                    const n = editor.deepCopyFlowData(store.flowdata);
                    const sheet = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
                    const cfg = lsDeepCopyObject(store.config);
                    // (custom) the border map is only looked up for the copied and the filled
                    // cells, so build it for that block (plus a one-cell margin, because a
                    // border can also come from the neighbouring cell) instead of the whole sheet
                    const _cr = e.copyRange, _ar = e.applyRange;
                    const borderCache = Ks(
                        Math.max(0, Math.min(_cr.row[0], _ar.row[0]) - 1),
                        Math.min(store.flowdata.length, Math.max(_cr.row[1], _ar.row[1]) + 1),
                        Math.max(0, Math.min(_cr.column[0], _ar.column[0]) - 1),
                        Math.min(store.flowdata[0].length, Math.max(_cr.column[1], _ar.column[1]) + 1));
                    const dataVerification = lsDeepCopyObject(sheet.dataVerification || {});
                    cfg.borderInfo = Array.isArray(cfg.borderInfo) ? cfg.borderInfo : [];

                    const { direction: s, copyRange: d, applyRange: b } = e;
                    const [f, m] = d.row, [g, y] = d.column;
                    const [w, x] = b.row, [C, S] = b.column;

                    // k: unit length from source
                    const k = (s === "down" || s === "up") ? Math.max(1, m - f + 1) : Math.max(1, y - g + 1);

                    const v = e.getCopyData(n, f, m, g, y, s);

                    // Collect async tasks here
                    const tasks = [];

                    const key = (r, c) => `${r}_${c}`;
                    const pushBorder = (r, c, bobj) => {
                        cfg.borderInfo.push({
                            rangeType: "cell",
                            value: {
                                row_index: r, col_index: c,
                                l: bobj?.l ?? null, r: bobj?.r ?? null,
                                t: bobj?.t ?? null, b: bobj?.b ?? null
                            }
                        });
                    };

                    const formatValue = (cell) => {
                        try {
                            const isNumber = typeof cell.v === "number" && !Number.isNaN(cell.v);
                            const idRe = /^\d{6}(18|19|20)?\d{2}(0[1-9]|1[12])(0[1-9]|[12]\d|3[01])\d{3}(\d|X)$/i;
                            const looksLikeID = typeof cell.v === "string" && idRe.test(cell.v);

                            if (isNumber && !looksLikeID) {
                                if (cell.v === Infinity || cell.v === -Infinity) {
                                    cell.m = cell.v.toString();
                                } else if (cell.v.toString().includes("e")) {
                                    let len = cell.v.toString().split(".")[1]?.split("e")[0]?.length || 0;
                                    cell.m = cell.v.toExponential(Math.min(len, 5)).toString();
                                } else {
                                    const rounded = Math.round(cell.v * 1e9) / 1e9;
                                    // (custom fix) a cell with its own number/date format keeps it (date
                                    // fills used to show the serial number)
                                    if (cell.ct && cell.ct.fa && cell.ct.fa !== "General" && cell.ct.fa !== "@") {
                                        cell.m = String(mt(cell.ct.fa, rounded));
                                    } else {
                                    const [mOut, ctOut] = generateCellValue(rounded);
                                    cell.m = String(mOut);
                                    cell.ct = cell.ct || ctOut || { fa: "General", t: "n" };
                                    }
                                }
                            } else {
                                const [mOut, ctOut] = generateCellValue(cell.v);
                                cell.m = String(mOut);
                                cell.ct = ctOut;
                            }
                        } catch {
                            cell.m = String(cell.v ?? "");
                            cell.ct = cell.ct || { fa: "General", t: "n" };
                        }
                    };

                    // Directional application, but every formula step is awaited via tasks
                    if (s === "down" || s === "up") {
                        const height = x - w + 1;
                        for (let R = C; R <= S; R++) {
                            const srcCol = v[R - C];
                            const expanded = e.getApplyData(srcCol, k, height);

                            const iter = (s === "down") ? (N) => expanded[N - w] : (N) => expanded[x - N];
                            const sourceRowFromTarget = (N) => (s === "down") ? (f + ((N - w) % k)) : (m - ((x - N) % k));

                            const start = (s === "down") ? w : x;
                            const end = (s === "down") ? x : w;
                            const step = (s === "down") ? 1 : -1;

                            for (let N = start; (step > 0 ? N <= end : N >= end); N += step) {
                                const D = { ...iter(N) };
                                n[N] = n[N] || [];
                                const E = sourceRowFromTarget(N);
                                const P = R;

                                if (D.f != null) {
                                    const rel = (s === "down") ? (N - w + 1) : (x - N + 1);
                                    const z = "=" + formula.functionCopy(D.f, s, rel);
                                    O = formula.execfunction(z, N, R);
                                    D.f = O[2];
                                    D.v = O[1];
                                    if (D.spl != null && O[3]?.data) D.spl = O[3].data;
                                    formatValue(D);
                                    n[N][R] = D;
                                    if (formula._dependencyMarkDirty && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled()) formula._dependencyMarkDirty(N, R, store.currentSheetIndex);

                                } else {
                                    formula.delFunctionGroup(N, R);
                                    formatValue(D);
                                    n[N][R] = D;
                                }

                                // Borders & validations
                                if (borderCache[key(E, P)]) {
                                    pushBorder(N, R, borderCache[key(E, P)]);
                                } else if (borderCache[key(N, R)]) {
                                    pushBorder(N, R, { l: null, r: null, t: null, b: null });
                                }
                                if (dataVerification[key(E, P)]) {
                                    dataVerification[key(N, R)] = dataVerification[key(E, P)];
                                }
                            }
                        }
                    } else if (s === "right" || s === "left") {
                        const width = S - C + 1;
                        for (let R = w; R <= x; R++) {
                            const srcRow = v[R - w];
                            const expanded = e.getApplyData(srcRow, k, width);

                            const iter = (s === "right") ? (N) => expanded[N - C] : (N) => expanded[S - N];
                            const sourceColFromTarget = (N) => (s === "right") ? (g + ((N - C) % k)) : (y - ((S - N) % k));

                            const start = (s === "right") ? C : S;
                            const end = (s === "right") ? S : C;
                            const step = (s === "right") ? 1 : -1;

                            for (let N = start; (step > 0 ? N <= end : N >= end); N += step) {
                                const D = { ...iter(N) };
                                n[R] = n[R] || [];
                                const E = R;
                                const P = sourceColFromTarget(N);

                                if (D.f != null) {
                                    const rel = (s === "right") ? (N - C + 1) : (S - N + 1);
                                    const z = "=" + formula.functionCopy(D.f, s, rel);
                                    O = formula.execfunction(z, R, N);
                                    D.f = O[2];
                                    D.v = O[1];
                                    if (D.spl != null && O[3]?.data) D.spl = O[3].data;
                                    formatValue(D);
                                    n[R][N] = D;
                                    if (formula._dependencyMarkDirty && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled()) formula._dependencyMarkDirty(R, N, store.currentSheetIndex);
                                } else {
                                    formula.delFunctionGroup(R, N);
                                    formatValue(D);
                                    n[R][N] = D;
                                }

                                // Borders & validations
                                if (borderCache[key(E, P)]) {
                                    pushBorder(R, N, borderCache[key(E, P)]);
                                } else if (borderCache[key(R, N)]) {
                                    pushBorder(R, N, { l: null, r: null, t: null, b: null });
                                }
                                if (dataVerification[key(E, P)]) {
                                    dataVerification[key(R, N)] = dataVerification[key(E, P)];
                                }
                            }
                        }
                    }

                    // Conditional formatting splitting (unchanged)
                    const cf = lsDeepCopyArray(sheet.luckysheet_conditionformat_save || []);
                    if (cf && cf.length > 0) {
                        for (let A = 0; A < cf.length; A++) {
                            const ranges = cf[A].cellrange || [];
                            let overlaps = [];
                            for (let F = 0; F < ranges.length; F++) {
                                const parts = $e.CFSplitRange(
                                    ranges[F],
                                    { row: d.row, column: d.column },
                                    { row: b.row, column: b.column },
                                    "operatePart"
                                );
                                if (parts.length > 0) overlaps = overlaps.concat(parts);
                            }
                            if (overlaps.length > 0) cf[A].cellrange.push(b);
                        }
                    }
                    const T = { cfg: cfg, cdformat: cf, dataVerification: dataVerification };
                    refreshGrid(n, store.luckysheet_select_save, T, true, true, false, store.flowdata);
                    showSelectionHighlight();
                },

                getCopyData: function (e, n, t, l, a, o) {
                    let s = this, u = [], d, f, m, g;
                    o == "down" || o == "up" ? (d = l,
                        f = a,
                        m = n,
                        g = t) : (o == "right" || o == "left") && (d = n,
                            f = t,
                            m = l,
                            g = a);
                    for (let y = d; y <= f; y++) {
                        let v = {}
                            , k = []
                            , b = []
                            , w = ""
                            , x = null
                            , C = null
                            , S = !0;
                        for (let _ = m; _ <= g; _++) {
                            let T;
                            o == "down" || o == "up" ? T = e[_][y] : (o == "right" || o == "left") && (T = e[y][_]);
                            let A;
                            if (!!T && !!T.v && T.f == null)
                                if (!!T.ct && T.ct.t == "n")
                                    A = "number",
                                        x = null,
                                        C = null;
                                else if (!!T.ct && T.ct.t == "d")
                                    A = "date",
                                        x = null,
                                        C = null;
                                else if (s.isExtendNumber(T.m)[0]) {
                                    A = "extendNumber";
                                    let R = s.isExtendNumber(T.m);
                                    x == null || C == null ? (S = !0,
                                        x = R[2],
                                        C = R[3]) : R[2] != x || R[3] != C ? (S = !1,
                                            x = R[2],
                                            C = R[3]) : S = !0
                                } else
                                    s.isChnNumber(T.m) ? (A = "chnNumber",
                                        x = null,
                                        C = null) : s.isChnWeek2(T.m) ? (A = "chnWeek2",
                                            x = null,
                                            C = null) : s.isChnWeek3(T.m) ? (A = "chnWeek3",
                                                x = null,
                                                C = null) : (A = "other",
                                                    x = null,
                                                    C = null);
                            else
                                A = "other",
                                    x = null,
                                    C = null;
                            A == "extendNumber" ? _ == m ? m == g ? (w = A,
                                k.push(T),
                                b.push(_ - m + 1),
                                v[w] = [],
                                v[w].push({
                                    data: k,
                                    index: b
                                })) : (w = A,
                                    k.push(T),
                                    b.push(_ - m + 1)) : _ == g ? w == A && S ? (k.push(T),
                                        b.push(_ - m + 1),
                                        w in v ? v[w].push({
                                            data: k,
                                            index: b
                                        }) : (v[w] = [],
                                            v[w].push({
                                                data: k,
                                                index: b
                                            }))) : (w in v ? v[w].push({
                                                data: k,
                                                index: b
                                            }) : (v[w] = [],
                                                v[w].push({
                                                    data: k,
                                                    index: b
                                                })),
                                                w = A,
                                                k = [],
                                                k.push(T),
                                                b = [],
                                                b.push(_ - m + 1),
                                                w in v ? v[w].push({
                                                    data: k,
                                                    index: b
                                                }) : (v[w] = [],
                                                    v[w].push({
                                                        data: k,
                                                        index: b
                                                    }))) : w == A && S ? (k.push(T),
                                                        b.push(_ - m + 1)) : (w in v ? v[w].push({
                                                            data: k,
                                                            index: b
                                                        }) : (v[w] = [],
                                                            v[w].push({
                                                                data: k,
                                                                index: b
                                                            })),
                                                            w = A,
                                                            k = [],
                                                            k.push(T),
                                                            b = [],
                                                            b.push(_ - m + 1)) : _ == m ? m == g ? (w = A,
                                                                k.push(T),
                                                                b.push(_ - m + 1),
                                                                v[w] = [],
                                                                v[w].push({
                                                                    data: k,
                                                                    index: b
                                                                })) : (w = A,
                                                                    k.push(T),
                                                                    b.push(_ - m + 1)) : _ == g ? w == A ? (k.push(T),
                                                                        b.push(_ - m + 1),
                                                                        w in v ? v[w].push({
                                                                            data: k,
                                                                            index: b
                                                                        }) : (v[w] = [],
                                                                            v[w].push({
                                                                                data: k,
                                                                                index: b
                                                                            }))) : (w in v ? v[w].push({
                                                                                data: k,
                                                                                index: b
                                                                            }) : (v[w] = [],
                                                                                v[w].push({
                                                                                    data: k,
                                                                                    index: b
                                                                                })),
                                                                                w = A,
                                                                                k = [],
                                                                                k.push(T),
                                                                                b = [],
                                                                                b.push(_ - m + 1),
                                                                                w in v ? v[w].push({
                                                                                    data: k,
                                                                                    index: b
                                                                                }) : (v[w] = [],
                                                                                    v[w].push({
                                                                                        data: k,
                                                                                        index: b
                                                                                    }))) : w == A ? (k.push(T),
                                                                                        b.push(_ - m + 1)) : (w in v ? v[w].push({
                                                                                            data: k,
                                                                                            index: b
                                                                                        }) : (v[w] = [],
                                                                                            v[w].push({
                                                                                                data: k,
                                                                                                index: b
                                                                                            })),
                                                                                            w = A,
                                                                                            k = [],
                                                                                            k.push(T),
                                                                                            b = [],
                                                                                            b.push(_ - m + 1))
                        }
                        u.push(v)
                    }
                    return u
                },
                getApplyData: function (e, n, t) {
                    let l = this
                        , a = []
                        , o = l.direction
                        , s = l.applyType
                        , u = Math.floor(t / n)
                        , d = t % n
                        , f = e.number
                        , m = [];
                    if (f)
                        for (let R = 0; R < f.length; R++) {
                            let I = l.getLenS(f[R].index, d), F = f[R].index.length * u + I, N;
                            s == "1" || s == "3" ? N = l.getDataByType(f[R].data, F, o, s, "number") : s == "2" ? N = l.getDataByType(f[R].data, F, o, s) : N = l.getDataByType(f[R].data, F, o, "0");
                            let D = l.getDataIndex(n, t, f[R].index);
                            m.push({
                                data: N,
                                index: D
                            })
                        }
                    let g = e.extendNumber
                        , y = [];
                    if (g)
                        for (let R = 0; R < g.length; R++) {
                            let I = l.getLenS(g[R].index, d), F = g[R].index.length * u + I, N;
                            s == "1" || s == "3" ? N = l.getDataByType(g[R].data, F, o, s, "extendNumber") : s == "2" ? N = l.getDataByType(g[R].data, F, o, s) : N = l.getDataByType(g[R].data, F, o, "0");
                            let D = l.getDataIndex(n, t, g[R].index);
                            y.push({
                                data: N,
                                index: D
                            })
                        }
                    let v = e.date
                        , k = [];
                    if (v)
                        for (let R = 0; R < v.length; R++) {
                            let I = l.getLenS(v[R].index, d), F = v[R].index.length * u + I, N;
                            s == "1" || s == "3" ? N = l.getDataByType(v[R].data, F, o, s, "date") : s == "8" ? N = l.getDataByType(v[R].data, F, o, "0") : N = l.getDataByType(v[R].data, F, o, s);
                            let D = l.getDataIndex(n, t, v[R].index);
                            k.push({
                                data: N,
                                index: D
                            })
                        }
                    let b = e.chnNumber
                        , w = [];
                    if (b)
                        for (let R = 0; R < b.length; R++) {
                            let I = l.getLenS(b[R].index, d), F = b[R].index.length * u + I, N;
                            s == "1" || s == "3" ? N = l.getDataByType(b[R].data, F, o, s, "chnNumber") : s == "2" || s == "8" ? N = l.getDataByType(b[R].data, F, o, s) : N = l.getDataByType(b[R].data, F, o, "0");
                            let D = l.getDataIndex(n, t, b[R].index);
                            w.push({
                                data: N,
                                index: D
                            })
                        }
                    let x = e.chnWeek2
                        , C = [];
                    if (x)
                        for (let R = 0; R < x.length; R++) {
                            let I = l.getLenS(x[R].index, d), F = x[R].index.length * u + I, N;
                            s == "1" || s == "3" ? N = l.getDataByType(x[R].data, F, o, s, "chnWeek2") : s == "2" ? N = l.getDataByType(x[R].data, F, o, s) : N = l.getDataByType(x[R].data, F, o, "0");
                            let D = l.getDataIndex(n, t, x[R].index);
                            C.push({
                                data: N,
                                index: D
                            })
                        }
                    let S = e.chnWeek3
                        , _ = [];
                    if (S)
                        for (let R = 0; R < S.length; R++) {
                            let I = l.getLenS(S[R].index, d), F = S[R].index.length * u + I, N;
                            s == "1" || s == "3" ? N = l.getDataByType(S[R].data, F, o, s, "chnWeek3") : s == "2" ? N = l.getDataByType(S[R].data, F, o, s) : N = l.getDataByType(S[R].data, F, o, "0");
                            let D = l.getDataIndex(n, t, S[R].index);
                            _.push({
                                data: N,
                                index: D
                            })
                        }
                    let T = e.other
                        , A = [];
                    if (T)
                        for (let R = 0; R < T.length; R++) {
                            let I = l.getLenS(T[R].index, d), F = T[R].index.length * u + I, N;
                            s == "2" || s == "3" ? N = l.getDataByType(T[R].data, F, o, s) : N = l.getDataByType(T[R].data, F, o, "0");
                            let D = l.getDataIndex(n, t, T[R].index);
                            A.push({
                                data: N,
                                index: D
                            })
                        }
                    for (let R = 1; R <= t; R++) {
                        if (m.length > 0)
                            for (let I = 0; I < m.length; I++)
                                R in m[I].index && a.push(m[I].data[m[I].index[R]]);
                        if (y.length > 0)
                            for (let I = 0; I < y.length; I++)
                                R in y[I].index && a.push(y[I].data[y[I].index[R]]);
                        if (k.length > 0)
                            for (let I = 0; I < k.length; I++)
                                R in k[I].index && a.push(k[I].data[k[I].index[R]]);
                        if (w.length > 0)
                            for (let I = 0; I < w.length; I++)
                                R in w[I].index && a.push(w[I].data[w[I].index[R]]);
                        if (C.length > 0)
                            for (let I = 0; I < C.length; I++)
                                R in C[I].index && a.push(C[I].data[C[I].index[R]]);
                        if (_.length > 0)
                            for (let I = 0; I < _.length; I++)
                                R in _[I].index && a.push(_[I].data[_[I].index[R]]);
                        if (A.length > 0)
                            for (let I = 0; I < A.length; I++)
                                R in A[I].index && a.push(A[I].data[A[I].index[R]])
                    }
                    return a
                },
                getLenS: function (e, n) {
                    let t = 0;
                    for (let l = 0; l < e.length && e[l] <= n; l++)
                        t++;
                    return t
                },
                getDataIndex: function (e, n, t) {
                    let l = {}
                        , a = Math.floor(n / e)
                        , o = n % e
                        , s = 0;
                    if (a > 0) {
                        for (let u = 1; u <= a; u++)
                            for (let d = 0; d < t.length; d++)
                                l[t[d] + (u - 1) * e] = s,
                                    s++;
                        for (let u = 0; u < t.length && t[u] <= o; u++)
                            l[t[u] + e * a] = s,
                                s++
                    } else
                        for (let u = 0; u < t.length && t[u] <= o; u++)
                            l[t[u]] = s,
                                s++;
                    return l
                },
                getDataByType: function (e, n, t, l, a) {
                    let o = this
                        , s = [];
                    if (l == "0")
                        (t == "up" || t == "left") && e.reverse(),
                            s = o.FillCopy(e, n);
                    else if (l == "1")
                        if (a == "number")
                            s = o.FillSeries(e, n, t);
                        else if (a == "extendNumber")
                            if (e.length == 1) {
                                let u;
                                t == "down" || t == "right" ? u = 1 : (t == "up" || t == "left") && (u = -1),
                                    s = o.FillExtendNumber(e, n, u)
                            } else {
                                let u = [];
                                for (let d = 0; d < e.length; d++) {
                                    let f = e[d].m;
                                    u.push(Number(o.isExtendNumber(f)[1]))
                                }
                                if ((t == "up" || t == "left") && (e.reverse(),
                                    u.reverse()),
                                    o.isEqualDiff(u)) {
                                    let d = u[1] - u[0];
                                    s = o.FillExtendNumber(e, n, d)
                                } else
                                    s = o.FillCopy(e, n)
                            }
                        else if (a == "date")
                            if (e.length == 1) {
                                let u;
                                t == "down" || t == "right" ? u = 1 : (t == "up" || t == "left") && (u = -1),
                                    s = o.FillDays(e, n, u)
                            } else {
                                (t == "up" || t == "left") && e.reverse();
                                let u = o.judgeDate(e);
                                if (u[0] && u[3]) {
                                    let d = (0,
                                        Ae.default)(e[1].m).diff((0,
                                            Ae.default)(e[0].m), "months");
                                    s = o.FillMonths(e, n, d)
                                } else if (!u[0] && u[2]) {
                                    let d = (0,
                                        Ae.default)(e[1].m).diff((0,
                                            Ae.default)(e[0].m), "days");
                                    s = o.FillDays(e, n, d)
                                } else
                                    s = o.FillCopy(e, n)
                            }
                        else if (a == "chnNumber")
                            if (e.length == 1)
                                if (e[0].m == "\u65E5" || o.ChineseToNumber(e[0].m) < 7) {
                                    let u;
                                    t == "down" || t == "right" ? u = 1 : (t == "up" || t == "left") && (u = -1),
                                        s = o.FillChnWeek(e, n, u)
                                } else {
                                    let u;
                                    t == "down" || t == "right" ? u = 1 : (t == "up" || t == "left") && (u = -1),
                                        s = o.FillChnNumber(e, n, u)
                                }
                            else {
                                let u = !1;
                                for (let m = 0; m < e.length; m++)
                                    if (e[m].m == "\u65E5") {
                                        u = !0;
                                        break
                                    }
                                let d = []
                                    , f = 0;
                                for (let m = 0; m < e.length; m++)
                                    e[m].m == "\u65E5" ? m == 0 ? d.push(0) : (f++,
                                        d.push(f * 7)) : u && o.ChineseToNumber(e[m].m) > 0 && o.ChineseToNumber(e[m].m) < 7 ? d.push(o.ChineseToNumber(e[m].m) + f * 7) : d.push(o.ChineseToNumber(e[m].m));
                                if ((t == "up" || t == "left") && (e.reverse(),
                                    d.reverse()),
                                    o.isEqualDiff(d))
                                    if (u || d[d.length - 1] < 6 && d[0] > 0 || d[0] < 6 && d[d.length - 1] > 0) {
                                        let m = d[1] - d[0];
                                        s = o.FillChnWeek(e, n, m)
                                    } else {
                                        let m = d[1] - d[0];
                                        s = o.FillChnNumber(e, n, m)
                                    }
                                else
                                    s = o.FillCopy(e, n)
                            }
                        else if (a == "chnWeek2")
                            if (e.length == 1) {
                                let u;
                                t == "down" || t == "right" ? u = 1 : (t == "up" || t == "left") && (u = -1),
                                    s = o.FillChnWeek2(e, n, u)
                            } else {
                                let u = []
                                    , d = 0;
                                for (let f = 0; f < e.length; f++) {
                                    let m = e[f].m.substr(e[f].m.length - 1, 1);
                                    e[f].m == "\u5468\u65E5" ? f == 0 ? u.push(0) : (d++,
                                        u.push(d * 7)) : u.push(o.ChineseToNumber(m) + d * 7)
                                }
                                if ((t == "up" || t == "left") && (e.reverse(),
                                    u.reverse()),
                                    o.isEqualDiff(u)) {
                                    let f = u[1] - u[0];
                                    s = o.FillChnWeek2(e, n, f)
                                } else
                                    s = o.FillCopy(e, n)
                            }
                        else if (a == "chnWeek3")
                            if (e.length == 1) {
                                let u;
                                t == "down" || t == "right" ? u = 1 : (t == "up" || t == "left") && (u = -1),
                                    s = o.FillChnWeek3(e, n, u)
                            } else {
                                let u = []
                                    , d = 0;
                                for (let f = 0; f < e.length; f++) {
                                    let m = e[f].m.substr(e[f].m.length - 1, 1);
                                    e[f].m == "\u661F\u671F\u65E5" ? f == 0 ? u.push(0) : (d++,
                                        u.push(d * 7)) : u.push(o.ChineseToNumber(m) + d * 7)
                                }
                                if ((t == "up" || t == "left") && (e.reverse(),
                                    u.reverse()),
                                    o.isEqualDiff(u)) {
                                    let f = u[1] - u[0];
                                    s = o.FillChnWeek3(e, n, f)
                                } else
                                    s = o.FillCopy(e, n)
                            }
                        else
                            (t == "up" || t == "left") && e.reverse(),
                                s = o.FillCopy(e, n);
                    else if (l == "2")
                        (t == "up" || t == "left") && e.reverse(),
                            s = o.FillOnlyFormat(e, n);
                    else if (l == "3") {
                        let u = o.getDataByType(e, n, t, "1", a);
                        s = o.FillWithoutFormat(u)
                    } else if (l == "4")
                        if (e.length == 1) {
                            let u;
                            t == "down" || t == "right" ? u = 1 : (t == "up" || t == "left") && (u = -1),
                                s = o.FillDays(e, n, u)
                        } else if (e.length == 2) {
                            (t == "up" || t == "left") && e.reverse();
                            let u = (0,
                                Ae.default)(e[1].m).diff((0,
                                    Ae.default)(e[0].m), "days");
                            s = o.FillDays(e, n, u)
                        } else {
                            (t == "up" || t == "left") && e.reverse();
                            let u = o.judgeDate(e);
                            if (u[0] && u[3]) {
                                let d = (0,
                                    Ae.default)(e[1].m).diff((0,
                                        Ae.default)(e[0].m), "months");
                                s = o.FillMonths(e, n, d)
                            } else if (!u[0] && u[2]) {
                                let d = (0,
                                    Ae.default)(e[1].m).diff((0,
                                        Ae.default)(e[0].m), "days");
                                s = o.FillDays(e, n, d)
                            } else
                                s = o.FillCopy(e, n)
                        }
                    else if (l == "5")
                        if (e.length == 1) {
                            let u;
                            t == "down" || t == "right" ? u = 1 : (t == "up" || t == "left") && (u = -1);
                            let d = Math.round(n * 1.5);
                            for (let f = 1; f <= d; f++) {
                                let m = lsDeepCopyObject(e[0])
                                    , g = (0,
                                        Ae.default)(m.m).add(f, "days").day();
                                if (g == 0 || g == 6)
                                    continue;
                                let y = (0,
                                    Ae.default)(m.m).add(u * f, "days").format("YYYY-MM-DD");
                                if (m.m = y,
                                    m.v = generateCellValue(y)[2],
                                    s.push(m),
                                    s.length == n)
                                    break
                            }
                        } else if (e.length == 2)
                            if ((0,
                                Ae.default)(e[1].m).date() == (0,
                                    Ae.default)(e[0].m).date() && (0,
                                        Ae.default)(e[1].m).diff((0,
                                            Ae.default)(e[0].m), "months") != 0) {
                                (t == "up" || t == "left") && e.reverse();
                                let u = (0,
                                    Ae.default)(e[1].m).diff((0,
                                        Ae.default)(e[0].m), "months");
                                for (let d = 1; d <= n; d++) {
                                    let f = (d - 1) % e.length, m = lsDeepCopyObject(e[f]), g = (0,
                                        Ae.default)(e[e.length - 1]).add(u * d, "months").day(), y;
                                    g == 0 ? y = (0,
                                        Ae.default)(e[e.length - 1]).add(u * d, "months").subtract(2, "days").format("YYYY-MM-DD") : g == 6 ? y = (0,
                                            Ae.default)(e[e.length - 1]).add(u * d, "months").subtract(1, "days").format("YYYY-MM-DD") : y = (0,
                                                Ae.default)(e[e.length - 1]).add(u * d, "months").format("YYYY-MM-DD"),
                                        m.m = y,
                                        m.v = generateCellValue(y)[2],
                                        s.push(m)
                                }
                            } else if (Math.abs((0,
                                Ae.default)(e[1].m).diff((0,
                                    Ae.default)(e[0].m))) > 7) {
                                let u;
                                t == "down" || t == "right" ? u = 1 : (t == "up" || t == "left") && (u = -1,
                                    e.reverse());
                                let d;
                                for (let f = 1; f <= n; f++) {
                                    let m = (f - 1) % e.length
                                        , g = lsDeepCopyObject(e[m])
                                        , y = Math.ceil(f / e.length);
                                    m == 0 && (d = (0,
                                        Ae.default)(g.m).add(u * y, "months").diff((0,
                                            Ae.default)(g.m), "days"));
                                    let v = (0,
                                        Ae.default)(g.m).add(d, "days").day(), k;
                                    v == 0 ? k = (0,
                                        Ae.default)(g.m).add(d, "days").subtract(2, "days").format("YYYY-MM-DD") : v == 6 ? k = (0,
                                            Ae.default)(g.m).add(d, "days").subtract(1, "days").format("YYYY-MM-DD") : k = (0,
                                                Ae.default)(g.m).add(d, "days").format("YYYY-MM-DD"),
                                        g.m = k,
                                        g.v = generateCellValue(k)[2],
                                        s.push(g)
                                }
                            } else {
                                let u;
                                t == "down" || t == "right" ? u = 7 : (t == "up" || t == "left") && (u = -7,
                                    e.reverse());
                                let d;
                                for (let f = 1; f <= n; f++) {
                                    let m = (f - 1) % e.length
                                        , g = lsDeepCopyObject(e[m])
                                        , y = Math.ceil(f / e.length);
                                    m == 0 && (d = (0,
                                        Ae.default)(g.m).add(u * y, "days").diff((0,
                                            Ae.default)(g.m), "days"));
                                    let v = (0,
                                        Ae.default)(g.m).add(d, "days").day(), k;
                                    v == 0 ? k = (0,
                                        Ae.default)(g.m).add(d, "days").subtract(2, "days").format("YYYY-MM-DD") : v == 6 ? k = (0,
                                            Ae.default)(g.m).add(d, "days").subtract(1, "days").format("YYYY-MM-DD") : k = (0,
                                                Ae.default)(g.m).add(d, "days").format("YYYY-MM-DD"),
                                        g.m = k,
                                        g.v = generateCellValue(k)[2],
                                        s.push(g)
                                }
                            }
                        else {
                            let u = o.judgeDate(e);
                            if (u[0] && u[3]) {
                                (t == "up" || t == "left") && e.reverse();
                                let d = (0,
                                    Ae.default)(e[1].m).diff((0,
                                        Ae.default)(e[0].m), "months");
                                for (let f = 1; f <= n; f++) {
                                    let m = (f - 1) % e.length, g = lsDeepCopyObject(e[m]), y = (0,
                                        Ae.default)(e[e.length - 1].m).add(d * f, "months").day(), v;
                                    y == 0 ? v = (0,
                                        Ae.default)(e[e.length - 1].m).add(d * f, "months").subtract(2, "days").format("YYYY-MM-DD") : y == 6 ? v = (0,
                                            Ae.default)(e[e.length - 1].m).add(d * f, "months").subtract(1, "days").format("YYYY-MM-DD") : v = (0,
                                                Ae.default)(e[e.length - 1].m).add(d * f, "months").format("YYYY-MM-DD"),
                                        g.m = v,
                                        g.v = generateCellValue(v)[2],
                                        s.push(g)
                                }
                            } else if (!u[0] && u[2])
                                if (Math.abs((0,
                                    Ae.default)(e[1].m).diff((0,
                                        Ae.default)(e[0].m))) > 7) {
                                    let d;
                                    t == "down" || t == "right" ? d = 1 : (t == "up" || t == "left") && (d = -1,
                                        e.reverse());
                                    let f;
                                    for (let m = 1; m <= n; m++) {
                                        let g = (m - 1) % e.length
                                            , y = lsDeepCopyObject(e[g])
                                            , v = Math.ceil(m / e.length);
                                        g == 0 && (f = (0,
                                            Ae.default)(y.m).add(d * v, "months").diff((0,
                                                Ae.default)(y.m), "days"));
                                        let k = (0,
                                            Ae.default)(y.m).add(f, "days").day(), b;
                                        k == 0 ? b = (0,
                                            Ae.default)(y.m).add(f, "days").subtract(2, "days").format("YYYY-MM-DD") : k == 6 ? b = (0,
                                                Ae.default)(y.m).add(f, "days").subtract(1, "days").format("YYYY-MM-DD") : b = (0,
                                                    Ae.default)(y.m).add(f, "days").format("YYYY-MM-DD"),
                                            y.m = b,
                                            y.v = generateCellValue(b)[2],
                                            s.push(y)
                                    }
                                } else {
                                    let d;
                                    t == "down" || t == "right" ? d = 7 : (t == "up" || t == "left") && (d = -7,
                                        e.reverse());
                                    let f;
                                    for (let m = 1; m <= n; m++) {
                                        let g = (m - 1) % e.length
                                            , y = lsDeepCopyObject(e[g])
                                            , v = Math.ceil(m / e.length);
                                        g == 0 && (f = (0,
                                            Ae.default)(y.m).add(d * v, "days").diff((0,
                                                Ae.default)(y.m), "days"));
                                        let k = (0,
                                            Ae.default)(y.m).add(f, "days").day(), b;
                                        k == 0 ? b = (0,
                                            Ae.default)(y.m).add(f, "days").subtract(2, "days").format("YYYY-MM-DD") : k == 6 ? b = (0,
                                                Ae.default)(y.m).add(f, "days").subtract(1, "days").format("YYYY-MM-DD") : b = (0,
                                                    Ae.default)(y.m).add(f, "days").format("YYYY-MM-DD"),
                                            y.m = b,
                                            y.v = generateCellValue(b)[2],
                                            s.push(y)
                                    }
                                }
                            else
                                (t == "up" || t == "left") && e.reverse(),
                                    s = o.FillCopy(e, n)
                        }
                    else if (l == "6")
                        if (e.length == 1) {
                            let u;
                            t == "down" || t == "right" ? u = 1 : (t == "up" || t == "left") && (u = -1),
                                s = o.FillMonths(e, n, u)
                        } else if (e.length == 2)
                            if ((0,
                                Ae.default)(e[1].m).date() == (0,
                                    Ae.default)(e[0].m).date() && (0,
                                        Ae.default)(e[1].m).diff((0,
                                            Ae.default)(e[0].m), "months") != 0) {
                                (t == "up" || t == "left") && e.reverse();
                                let u = (0,
                                    Ae.default)(e[1].m).diff((0,
                                        Ae.default)(e[0].m), "months");
                                s = o.FillMonths(e, n, u)
                            } else {
                                let u;
                                t == "down" || t == "right" ? u = 1 : (t == "up" || t == "left") && (u = -1,
                                    e.reverse());
                                let d;
                                for (let f = 1; f <= n; f++) {
                                    let m = (f - 1) % e.length
                                        , g = lsDeepCopyObject(e[m])
                                        , y = Math.ceil(f / e.length);
                                    m == 0 && (d = (0,
                                        Ae.default)(g.m).add(u * y, "months").diff((0,
                                            Ae.default)(g.m), "days"));
                                    let v = (0,
                                        Ae.default)(g.m).add(d, "days").format("YYYY-MM-DD");
                                    g.m = v,
                                        g.v = generateCellValue(v)[2],
                                        s.push(g)
                                }
                            }
                        else {
                            let u = o.judgeDate(e);
                            if (u[0] && u[3]) {
                                (t == "up" || t == "left") && e.reverse();
                                let d = (0,
                                    Ae.default)(e[1].m).diff((0,
                                        Ae.default)(e[0].m), "months");
                                s = o.FillMonths(e, n, d)
                            } else if (!u[0] && u[2]) {
                                let d;
                                t == "down" || t == "right" ? d = 1 : (t == "up" || t == "left") && (d = -1,
                                    e.reverse());
                                let f;
                                for (let m = 1; m <= n; m++) {
                                    let g = (m - 1) % e.length
                                        , y = lsDeepCopyObject(e[g])
                                        , v = Math.ceil(m / e.length);
                                    g == 0 && (f = (0,
                                        Ae.default)(y.m).add(d * v, "months").diff((0,
                                            Ae.default)(y.m), "days"));
                                    let k = (0,
                                        Ae.default)(y.m).add(f, "days").format("YYYY-MM-DD");
                                    y.m = k,
                                        y.v = generateCellValue(k)[2],
                                        s.push(y)
                                }
                            } else
                                (t == "up" || t == "left") && e.reverse(),
                                    s = o.FillCopy(e, n)
                        }
                    else if (l == "7")
                        if (e.length == 1) {
                            let u;
                            t == "down" || t == "right" ? u = 1 : (t == "up" || t == "left") && (u = -1),
                                s = o.FillYears(e, n, u)
                        } else if (e.length == 2)
                            if ((0,
                                Ae.default)(e[1].m).date() == (0,
                                    Ae.default)(e[0].m).date() && (0,
                                        Ae.default)(e[1].m).month() == (0,
                                            Ae.default)(e[0].m).month() && (0,
                                                Ae.default)(e[1].m).diff((0,
                                                    Ae.default)(e[0].m), "years") != 0) {
                                (t == "up" || t == "left") && e.reverse();
                                let u = (0,
                                    Ae.default)(e[1].m).diff((0,
                                        Ae.default)(e[0].m), "years");
                                s = o.FillYears(e, n, u)
                            } else {
                                let u;
                                t == "down" || t == "right" ? u = 1 : (t == "up" || t == "left") && (u = -1,
                                    e.reverse());
                                let d;
                                for (let f = 1; f <= n; f++) {
                                    let m = (f - 1) % e.length
                                        , g = lsDeepCopyObject(e[m])
                                        , y = Math.ceil(f / e.length);
                                    m == 0 && (d = (0,
                                        Ae.default)(g.m).add(u * y, "years").diff((0,
                                            Ae.default)(g.m), "days"));
                                    let v = (0,
                                        Ae.default)(g.m).add(d, "days").format("YYYY-MM-DD");
                                    g.m = v,
                                        g.v = generateCellValue(v)[2],
                                        s.push(g)
                                }
                            }
                        else {
                            let u = o.judgeDate(e);
                            if (u[0] && u[1] && u[4]) {
                                (t == "up" || t == "left") && e.reverse();
                                let d = (0,
                                    Ae.default)(e[1].m).diff((0,
                                        Ae.default)(e[0].m), "years");
                                s = o.FillYears(e, n, d)
                            } else if (u[0] && u[3] || u[2]) {
                                let d;
                                t == "down" || t == "right" ? d = 1 : (t == "up" || t == "left") && (d = -1,
                                    e.reverse());
                                let f;
                                for (let m = 1; m <= n; m++) {
                                    let g = (m - 1) % e.length
                                        , y = lsDeepCopyObject(e[g])
                                        , v = Math.ceil(m / e.length);
                                    g == 0 && (f = (0,
                                        Ae.default)(y.m).add(d * v, "years").diff((0,
                                            Ae.default)(y.m), "days"));
                                    let k = (0,
                                        Ae.default)(y.m).add(f, "days").format("YYYY-MM-DD");
                                    y.m = k,
                                        y.v = generateCellValue(k)[2],
                                        s.push(y)
                                }
                            } else
                                (t == "up" || t == "left") && e.reverse(),
                                    s = o.FillCopy(e, n)
                        }
                    else if (l == "8")
                        if (e.length == 1) {
                            let u;
                            t == "down" || t == "right" ? u = 1 : (t == "up" || t == "left") && (u = -1),
                                s = o.FillChnNumber(e, n, u)
                        } else {
                            let u = [];
                            for (let d = 0; d < e.length; d++)
                                u.push(o.ChineseToNumber(e[d].m));
                            if ((t == "up" || t == "left") && (e.reverse(),
                                u.reverse()),
                                o.isEqualDiff(u)) {
                                let d = u[1] - u[0];
                                s = o.FillChnNumber(e, n, d)
                            } else
                                s = o.FillCopy(e, n)
                        }
                    return s
                },
                FillCopy: function (e, n) {
                    let t = [];
                    for (let l = 1; l <= n; l++) {
                        let a = (l - 1) % e.length
                            , o = lsDeepCopyObject(e[a]);
                        t.push(o)
                    }
                    return t
                },
                FillSeries: function (e, n, t) {
                    let l = this
                        , a = []
                        , o = [];
                    for (let s = 0; s < e.length; s++)
                        o.push(Number(e[s].v));
                    if (e.length > 2 && l.isEqualRatio(o))
                        for (let s = 1; s <= n; s++) {
                            let u = (s - 1) % e.length, d = lsDeepCopyObject(e[u]), f;
                            t == "down" || t == "right" ? f = Number(e[e.length - 1].v) * Math.pow(Number(e[1].v) / Number(e[0].v), s) : (t == "up" || t == "left") && (f = Number(e[0].v) / Math.pow(Number(e[1].v) / Number(e[0].v), s)),
                                d.v = f,
                                d.m = mt(d.ct.fa, f),
                                a.push(d)
                        }
                    else {
                        let s = l.getXArr(e.length);
                        for (let u = 1; u <= n; u++) {
                            let d = (u - 1) % e.length, f = lsDeepCopyObject(e[d]), m;
                            t == "down" || t == "right" ? m = l.forecast(e.length + u, o, s) : (t == "up" || t == "left") && (m = l.forecast(1 - u, o, s)),
                                f.v = m,
                                f.m = mt(f.ct.fa, m),
                                a.push(f)
                        }
                    }
                    return a
                },
                FillExtendNumber: function (e, n, t) {
                    let l = this
                        , a = []
                        , o = /0|([1-9]+[0-9]*)/g;
                    for (let s = 1; s <= n; s++) {
                        let u = (s - 1) % e.length
                            , d = lsDeepCopyObject(e[u])
                            , f = e[e.length - 1].m
                            , m = f.match(o)
                            , g = m[m.length - 1]
                            , y = Math.abs(Number(g) + t * s)
                            , v = f.lastIndexOf(g)
                            , k = f.substr(0, v) + y.toString() + f.substr(v + g.length);
                        d.v = k,
                            d.m = k,
                            a.push(d)
                    }
                    return a
                },
                FillOnlyFormat: function (e, n) {
                    let t = [];
                    for (let l = 1; l <= n; l++) {
                        let a = (l - 1) % e.length
                            , o = lsDeepCopyObject(e[a]);
                        delete o.f,
                            delete o.m,
                            delete o.v,
                            t.push(o)
                    }
                    return t
                },
                FillWithoutFormat: function (e) {
                    let n = [];
                    for (let t = 0; t < e.length; t++) {
                        let l = lsDeepCopyObject(e[t]), a;
                        l.f == null ? a = {
                            m: l.v.toString(),
                            v: l.v
                        } : a = {
                            f: l.f,
                            m: l.v.toString(),
                            v: l.v
                        },
                            n.push(a)
                    }
                    return n
                },
                FillDays: function (e, n, t) {
                    let l = [];
                    for (let a = 1; a <= n; a++) {
                        let o = (a - 1) % e.length
                            , s = lsDeepCopyObject(e[o])
                            , u = mt("yyyy-MM-dd", s.v);
                        u = (0,
                            Ae.default)(u).add(t * a, "days").format("YYYY-MM-DD"),
                            s.v = generateCellValue(u)[2],
                            s.m = mt(s.ct.fa, s.v),
                            l.push(s)
                    }
                    return l
                },
                FillMonths: function (e, n, t) {
                    let l = [];
                    for (let a = 1; a <= n; a++) {
                        let o = (a - 1) % e.length
                            , s = lsDeepCopyObject(e[o])
                            , u = mt("yyyy-MM-dd", s.v);
                        u = (0,
                            Ae.default)(u).add(t * a, "months").format("YYYY-MM-DD"),
                            s.v = generateCellValue(u)[2],
                            s.m = mt(s.ct.fa, s.v),
                            l.push(s)
                    }
                    return l
                },
                FillYears: function (e, n, t) {
                    let l = [];
                    for (let a = 1; a <= n; a++) {
                        let o = (a - 1) % e.length
                            , s = lsDeepCopyObject(e[o])
                            , u = mt("yyyy-MM-dd", s.v);
                        u = (0,
                            Ae.default)(u).add(t * a, "years").format("YYYY-MM-DD"),
                            s.v = generateCellValue(u)[2],
                            s.m = mt(s.ct.fa, s.v),
                            l.push(s)
                    }
                    return l
                },
                FillChnWeek: function (e, n, t) {
                    let l = this
                        , a = [];
                    for (let o = 1; o <= n; o++) {
                        let s = (o - 1) % e.length, u = lsDeepCopyObject(e[s]), d;
                        e[e.length - 1].m == "\u65E5" ? d = 7 + t * o : d = l.ChineseToNumber(e[e.length - 1].m) + t * o,
                            d < 0 && (d = Math.ceil(Math.abs(d) / 7) * 7 + d);
                        let f = d % 7;
                        f == 0 ? (u.m = "\u65E5",
                            u.v = "\u65E5") : f == 1 ? (u.m = "\u4E00",
                                u.v = "\u4E00") : f == 2 ? (u.m = "\u4E8C",
                                    u.v = "\u4E8C") : f == 3 ? (u.m = "\u4E09",
                                        u.v = "\u4E09") : f == 4 ? (u.m = "\u56DB",
                                            u.v = "\u56DB") : f == 5 ? (u.m = "\u4E94",
                                                u.v = "\u4E94") : f == 6 && (u.m = "\u516D",
                                                    u.v = "\u516D"),
                            a.push(u)
                    }
                    return a
                },
                FillChnWeek2: function (e, n, t) {
                    let l = this
                        , a = [];
                    for (let o = 1; o <= n; o++) {
                        let s = (o - 1) % e.length, u = lsDeepCopyObject(e[s]), d;
                        if (e[e.length - 1].m == "\u5468\u65E5")
                            d = 7 + t * o;
                        else {
                            let m = e[e.length - 1].m
                                , g = m.substr(m.length - 1, 1);
                            d = l.ChineseToNumber(g) + t * o
                        }
                        d < 0 && (d = Math.ceil(Math.abs(d) / 7) * 7 + d);
                        let f = d % 7;
                        f == 0 ? (u.m = "\u5468\u65E5",
                            u.v = "\u5468\u65E5") : f == 1 ? (u.m = "\u5468\u4E00",
                                u.v = "\u5468\u4E00") : f == 2 ? (u.m = "\u5468\u4E8C",
                                    u.v = "\u5468\u4E8C") : f == 3 ? (u.m = "\u5468\u4E09",
                                        u.v = "\u5468\u4E09") : f == 4 ? (u.m = "\u5468\u56DB",
                                            u.v = "\u5468\u56DB") : f == 5 ? (u.m = "\u5468\u4E94",
                                                u.v = "\u5468\u4E94") : f == 6 && (u.m = "\u5468\u516D",
                                                    u.v = "\u5468\u516D"),
                            a.push(u)
                    }
                    return a
                },
                FillChnWeek3: function (e, n, t) {
                    let l = this
                        , a = [];
                    for (let o = 1; o <= n; o++) {
                        let s = (o - 1) % e.length, u = lsDeepCopyObject(e[s]), d;
                        if (e[e.length - 1].m == "\u661F\u671F\u65E5")
                            d = 7 + t * o;
                        else {
                            let m = e[e.length - 1].m
                                , g = m.substr(m.length - 1, 1);
                            d = l.ChineseToNumber(g) + t * o
                        }
                        d < 0 && (d = Math.ceil(Math.abs(d) / 7) * 7 + d);
                        let f = d % 7;
                        f == 0 ? (u.m = "\u661F\u671F\u65E5",
                            u.v = "\u661F\u671F\u65E5") : f == 1 ? (u.m = "\u661F\u671F\u4E00",
                                u.v = "\u661F\u671F\u4E00") : f == 2 ? (u.m = "\u661F\u671F\u4E8C",
                                    u.v = "\u661F\u671F\u4E8C") : f == 3 ? (u.m = "\u661F\u671F\u4E09",
                                        u.v = "\u661F\u671F\u4E09") : f == 4 ? (u.m = "\u661F\u671F\u56DB",
                                            u.v = "\u661F\u671F\u56DB") : f == 5 ? (u.m = "\u661F\u671F\u4E94",
                                                u.v = "\u661F\u671F\u4E94") : f == 6 && (u.m = "\u661F\u671F\u516D",
                                                    u.v = "\u661F\u671F\u516D"),
                            a.push(u)
                    }
                    return a
                },
                FillChnNumber: function (e, n, t) {
                    let l = this
                        , a = [];
                    for (let o = 1; o <= n; o++) {
                        let s = (o - 1) % e.length, u = lsDeepCopyObject(e[s]), d = l.ChineseToNumber(e[e.length - 1].m) + t * o, f;
                        d <= 0 ? f = "\u96F6" : f = l.NumberToChinese(d),
                            u.v = f,
                            u.m = f.toString(),
                            a.push(u)
                    }
                    return a
                },
                isEqualDiff: function (e) {
                    let n = !0
                        , t = e[1] - e[0];
                    for (let l = 1; l < e.length; l++)
                        if (e[l] - e[l - 1] != t) {
                            n = !1;
                            break
                        }
                    return n
                },
                isEqualRatio: function (e) {
                    let n = !0
                        , t = e[1] / e[0];
                    for (let l = 1; l < e.length; l++)
                        if (e[l] / e[l - 1] != t) {
                            n = !1;
                            break
                        }
                    return n
                },
                getXArr: function (e) {
                    let n = [];
                    for (let t = 1; t <= e; t++)
                        n.push(t);
                    return n
                },
                forecast: function (e, n, t) {
                    function l(m) {
                        let g = 0;
                        for (let y = 0; y < m.length; y++)
                            g += m[y];
                        return g / m.length
                    }
                    let a = l(t)
                        , o = l(n)
                        , s = 0
                        , u = 0;
                    for (let m = 0; m < t.length; m++)
                        s += (t[m] - a) * (n[m] - o),
                            u += (t[m] - a) * (t[m] - a);
                    let d;
                    u == 0 ? d = 1 : d = s / u;
                    let f = o - d * a;
                    return Math.round((f + d * e) * 1e5) / 1e5
                },
                judgeDate: function (e) {
                    let n = !0
                        , t = !0
                        , l = !0
                        , a = !0
                        , o = !0
                        , s = (0,
                            Ae.default)(e[0].m).date()
                        , u = (0,
                            Ae.default)(e[0].m).month()
                        , d = (0,
                            Ae.default)(e[1].m).diff((0,
                                Ae.default)(e[0].m), "days")
                        , f = (0,
                            Ae.default)(e[1].m).diff((0,
                                Ae.default)(e[0].m), "months")
                        , m = (0,
                            Ae.default)(e[1].m).diff((0,
                                Ae.default)(e[0].m), "years");
                    for (let g = 1; g < e.length; g++)
                        (0,
                            Ae.default)(e[g].m).date() != s && (n = !1),
                            (0,
                                Ae.default)(e[g].m).month() != u && (t = !1),
                            (0,
                                Ae.default)(e[g].m).diff((0,
                                    Ae.default)(e[g - 1].m), "days") != d && (l = !1),
                            (0,
                                Ae.default)(e[g].m).diff((0,
                                    Ae.default)(e[g - 1].m), "months") != f && (a = !1),
                            (0,
                                Ae.default)(e[g].m).diff((0,
                                    Ae.default)(e[g - 1].m), "years") != m && (o = !1);
                    return d == 0 && (l = !1),
                        f == 0 && (a = !1),
                        m == 0 && (o = !1),
                        [n, t, l, a, o]
                }
            },
            dropCell = np
    }
    );

export { Zs, dropCell };
