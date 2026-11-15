import { Ie } from "./000-runtime-header.js";
import { lsState } from "../engine/state.js";
import { Ze, h } from "./002-Ze.store.js";
import { Et, K } from "./013-Et.store-getters.js";
import { Kt, lsDeepCopyArray, lsDeepCopyObject, we } from "./026-Kt.flowdata-control.js";
import { Yt, zl } from "./030-Yt.js";
import { dr, yo } from "./033-dr.js";
import { Ti, gn } from "./034-Ti.js";
import { At, fr } from "./039-fr.js";
import { Dl, kn } from "./044-kn.js";
import { Xe, pr } from "./046-pr.data-verification.js";
import { Ve, jr } from "./050-jr.postil.js";
import { Hl, W } from "./053-Hl.freeze.js";
import { Fi, Vl, ha, ua } from "./061-Fi.js";
import { Cl, Ha } from "./062-Ha.hyperlink.js";
import { Jt, ne } from "./065-Jt.server-sync.js";
import { Cc, Tc, Ua, _c, _t, ja, nr, qn, wc, xc } from "./074-Li.formula-runtime-helpers.js";
import { gl, ve } from "./077-gl.sheet-manage.js";
import { Ht, p } from "./078-Ht.formula-engine.js";
import { Lt, Vn, Xt, tt } from "./093-Xt.js";

    function gc(e, n, t, oldData = undefined) {
        p.execFunctionExist = [];
        for (let l = 0; l < e.length; l++)
            for (let a = e[l].row[0]; a <= e[l].row[1]; a++)
                for (let o = e[l].column[0]; o <= e[l].column[1]; o++)
                    p.execFunctionExist.push({
                        r: a,
                        c: o,
                        i: n
                    });
        p.execFunctionExist.reverse(),
            p.execFunctionGroup(null, null, null, null, t, false, oldData),
            p.execFunctionGlobalData = null,
            p._compiledCacheTrim()
    }

    function Ye(
        e,
        n,
        t,
        l = !0,
        a = !0,
        bulkupdate = false,
        oldData = undefined,
 	prevData = undefined
    ) {
        /* -------------------------------------------------------------
         * PARAM NORMALIZATION (matches original Ye behavior)
         * ------------------------------------------------------------- */
        e == null && (e = h.flowdata);
        n == null && (n = h.luckysheet_select_save || []);
        t == null && (t = {});

        const _prevFlowdata = h.flowdata; // capture pre-change flowdata for undo snapshot
        if (Array.isArray(e)) h.flowdata = e; // sync global flowdata to the authoritative data array (only full-array calls; undo/redo pass sparse range objects)

        n = JSON.parse(JSON.stringify(n)); // defensive deep copy
        clearTimeout(Rr);

        const {
            cfg,
            calc,
            RowlChange,
            cdformat,
            dataVerification,
            dynamicArray,
            hyperlink
        } = t;

        const sheet = h.luckysheetfile[K(h.currentSheetIndex)];
        /* -------------------------------------------------------------
         * HELPERS (range-based clone/apply)
         * ------------------------------------------------------------- */
        const cloneCell = (v) => {
            if (v == null || typeof v !== "object") return v;
            if (typeof structuredClone === "function") return structuredClone(v);
            return JSON.parse(JSON.stringify(v));
        };

        function extractRangeData(flowdata, ranges) {
            const out = {};
            ranges.forEach(r => {
                for (let i = r.row[0]; i <= r.row[1]; i++) {
                    for (let j = r.column[0]; j <= r.column[1]; j++) {
                        if (!out[i]) out[i] = {};
                        out[i][j] = cloneCell(flowdata[i]?.[j] ?? null);
                    }
                }
            });
            return out;
        }

        function applyRangeData(flowdata, data, ranges) {
            ranges.forEach(r => {
                for (let i = r.row[0]; i <= r.row[1]; i++) {
                    for (let j = r.column[0]; j <= r.column[1]; j++) {
                        if (!flowdata[i]) flowdata[i] = [];
                        flowdata[i][j] = cloneCell(data?.[i]?.[j] ?? null);
                    }
                }
            });
        }

        /* -------------------------------------------------------------
         * UNDO / REDO (delta-based, original Ye compatible)
         * ------------------------------------------------------------- */
        if (h.clearjfundo && !bulkupdate && n.length) {
            h.jfundo.length = 0;
            let undoRangeData = extractRangeData(prevData ? prevData: _prevFlowdata, n);
            if (
                undoRangeData &&
                h.jfredo.length > 0 &&
                n.length === 1
            ) {
                const last = h.jfredo[h.jfredo.length - 1];
                const r = n[0];
                const row = r.row[0];
                const col = r.column[0];
                const fromOld = undoRangeData?.[row]?.[col];
                const fromRedo = last?.curdata?.[row]?.[col];
                if (!fromOld?.f && fromRedo?.f) {
                    undoRangeData[row][col].f = fromRedo.f;
                    if (fromRedo.v != null && undoRangeData[row][col].v == null) {
                        undoRangeData[row][col].v = fromRedo.v;
                    }
                }
            }
            const redoRangeData = extractRangeData(e, n);
            h.jfredo.push({
                type: "datachange",
                sheetIndex: h.currentSheetIndex,
                range: n,
                dataRange: n,
                data: undoRangeData,
                curdata: redoRangeData,
                ...(cfg ? {
                    config: JSON.parse(JSON.stringify(h.config)),
                    curConfig: JSON.parse(JSON.stringify(cfg))
                } : {}),

                ...(calc ? {
                    calc: sheet.calcChain?.slice() || [],
                    curCalc: calc
                } : {}),

                ...(cdformat ? {
                    cdformat: sheet.luckysheet_conditionformat_save?.slice() || [],
                    curCdformat: cdformat
                } : {}),
                ...(dataVerification ? {
                    dataVerification: JSON.parse(JSON.stringify(sheet.dataVerification || {})),
                    curDataVerification: JSON.parse(JSON.stringify(dataVerification))
                } : {}),
                ...(dynamicArray ? {
                    dynamicArray: sheet.dynamicArray?.slice() || [],
                    curDynamicArray: dynamicArray
                } : {}),
                ...(hyperlink ? {
                    hyperlink: JSON.parse(JSON.stringify(sheet.hyperlink)),
                    curHyperlink: JSON.parse(JSON.stringify(hyperlink))
                } : {})
            });
            const UNDO_LIMIT = 1200;
            if (h.jfredo.length > UNDO_LIMIT) {
                const removed = h.jfredo.shift();
                for (const k in removed) removed[k] = null;
            }
            if (h.jfundo.length > UNDO_LIMIT) {
                const removedUndo = h.jfundo.shift();
                for (const ku in removedUndo) removedUndo[ku] = null;
            }
        }

        /* -------------------------------------------------------------
         * APPLY DATA (partial update, Ye-compatible)
         * ------------------------------------------------------------- */
        const prevAllowUpdate = ne.allowUpdate;
        ne.allowUpdate = false;

        if (Array.isArray(h.flowdata)) h.flowdata = h.flowdata.slice(); // preserve outer reference (full-array calls only)
        sheet.data = h.flowdata;

        applyRangeData(
            h.flowdata,
            extractRangeData(e, n),
            n
        );
        we.webWorkerFlowDataCache(h.flowdata);

        /* -------------------------------------------------------------
         * APPLY META STATE (same semantics as Ye)
         * ------------------------------------------------------------- */
        if (cfg != null) {
            h.config = cfg;
            sheet.config = cfg;
            ne.saveParam("all", h.currentSheetIndex, cfg, { k: "config" });
            RowlChange && Ct(h.flowdata.length, h.flowdata[0].length);
        }

        if (calc != null) {
            sheet.calcChain = calc;
            ne.saveParam("all", h.currentSheetIndex, calc, { k: "calcChain" });
        }

        if (cdformat != null) {
            sheet.luckysheet_conditionformat_save = cdformat;
            ne.saveParam("all", h.currentSheetIndex, cdformat, {
                k: "luckysheet_conditionformat_save"
            });
        }

        if (dataVerification != null) {
            Xe.dataVerification = dataVerification;
            sheet.dataVerification = dataVerification;
            ne.saveParam("all", h.currentSheetIndex, dataVerification, {
                k: "dataVerification"
            });
        }

        if (dynamicArray != null) {
            sheet.dynamicArray = dynamicArray;
            ne.saveParam("all", h.currentSheetIndex, dynamicArray, {
                k: "dynamicArray"
            });
        }

        if (hyperlink != null) {
            sheet.hyperlink = hyperlink;
            Cl.hyperlink = hyperlink;
            ne.saveParam("all", h.currentSheetIndex, hyperlink, {
                k: "hyperlink"
            });
        }

        /* -------------------------------------------------------------
         * FORMULAS + RENDER (unchanged from Ye)
         * ------------------------------------------------------------- */
        n.forEach(r => {
            for (let i = r.row[0]; i <= r.row[1]; i++) {
                for (let j = r.column[0]; j <= r.column[1]; j++) {
                    const cell = h.flowdata[i]?.[j];
                    if (cell?.spl != null) {
                        window.luckysheetCurrentRow = i;
                        window.luckysheetCurrentColumn = j;
                        window.luckysheetCurrentFunction = cell.f;
                        const fn = $.trim(p.functionParserExe(cell.f));
                        cell.spl = new Function("return " + fn)();
                    }
                }
            }

            ne.allowUpdate &&
                ne.historyParam(h.flowdata, h.currentSheetIndex, r);

            typeof h.chartparam.jfrefreshchartall === "function" && h.chartparam.jfrefreshchartall(
                h.flowdata,
                r.row[0], r.row[1],
                r.column[0], r.column[1]
            );
        });

        l && gc(n, h.currentSheetIndex, h.flowdata, oldData);
        a && (Rr = setTimeout(() => He(), 1));

        tt();
        lsState.cellDataCache = null;
        ne.allowUpdate = prevAllowUpdate;
        window.markConditionalFormatDirty();
    }


    function Yl(e, n, t, l, a, o, s, u, d = !0) {
        let f = {}
            , m = !1;
        p._rangeTextCacheClear && p._rangeTextCacheClear();
        p._dependencyInvalidate && p._dependencyIndexEnabled && p._dependencyIndexEnabled() && p._dependencyInvalidate("rowcol-resize-shift");
        lsState.dependentSheets = null;
        if (clearTimeout(Rr),
            o == "cellRowChange") {
            f.type = "cellRowChange",
                f.config = lsDeepCopyObject(h.config),
                f.curconfig = lsDeepCopyObject(l),
                f.range = lsDeepCopyArray(h.luckysheet_select_save),
                f.currange = a,
                f.ctrlType = o,
                f.ctrlValue = s;
            let g = l.rowlen;
            g == null && (g = {}),
                ne.saveParam("cg", h.currentSheetIndex, g, {
                    k: "rowlen"
                })
        } else if (o == "resizeC") {
            f.type = "resize",
                f.config = lsDeepCopyObject(h.config),
                f.curconfig = lsDeepCopyObject(l),
                f.range = lsDeepCopyArray(h.luckysheet_select_save),
                f.currange = a,
                f.ctrlType = o,
                f.ctrlValue = s;
            let g = l.columnlen;
            g == null && (g = {}),
                ne.saveParam("cg", h.currentSheetIndex, g, {
                    k: "columnlen"
                })
        } else if (o.indexOf("extend") > -1)
            f.type = "extend",
                f.config = lsDeepCopyObject(h.config),
                f.curconfig = lsDeepCopyObject(l),
                f.range = lsDeepCopyArray(h.luckysheet_select_save),
                f.currange = a,
                f.ctrlType = o,
                f.ctrlValue = s,
                ne.saveParam("arc", h.currentSheetIndex, {
                    index: s.index,
                    len: s.len,
                    direction: s.direction,
                    mc: l.merge
                }, {
                    rc: s.type
                });
        else if (o.indexOf("dele") > -1)
            f.type = "dele",
                f.config = lsDeepCopyObject(h.config),
                f.curconfig = lsDeepCopyObject(l),
                f.range = lsDeepCopyArray(h.luckysheet_select_save),
                f.currange = a,
                f.ctrlType = o,
                f.ctrlValue = s,
                ne.saveParam("drc", h.currentSheetIndex, {
                    index: s.index,
                    len: s.len,
                    mc: l.merge,
                    borderInfo: l.borderInfo
                }, {
                    rc: s.type
                });
        else {
            f.type = "datachangeAll",
                f.range = lsDeepCopyArray(h.luckysheet_select_save),
                f.currange = a,
                f.ctrlType = o,
                f.ctrlValue = s,
                m = !0;
            for (let g = 0; g < a.length; g++)
                ne.historyParam(t, h.currentSheetIndex, a[g])
        }
        h.clearjfundo && (h.jfundo.length = 0,
            f.data = h.flowdata,
            f.curdata = t,
            f.sheetIndex = h.currentSheetIndex,
            f.cdformat = lsDeepCopyArray(h.luckysheetfile[K(h.currentSheetIndex)].luckysheet_conditionformat_save),
            f.curCdformat = u,
            h.jfredo.push(f)),
            h.flowdata = t,
            we.webWorkerFlowDataCache(t),
            h.luckysheetfile[K(h.currentSheetIndex)].data = h.flowdata,
            l != null && (h.config = l,
                h.luckysheetfile[K(h.currentSheetIndex)].config = h.config,
                ne.saveParam("all", h.currentSheetIndex, l, {
                    k: "config"
                })),
            u != null && (h.luckysheetfile[K(h.currentSheetIndex)].luckysheet_conditionformat_save = u,
                ne.saveParam("all", h.currentSheetIndex, u, {
                    k: "luckysheet_conditionformat_save"
                })),
            h.luckysheet_select_save = lsDeepCopyArray(a),
            h.luckysheet_select_save.length > 0 && tt(),
            m && gc(a, h.currentSheetIndex, t),
            Ct(n, e),
            d && (Rr = setTimeout(function () {
                He()
            }, 1)),
            ve.storeSheetParamALL(),
            lsState.cellDataCache = null
    }
    function Aa(e, n, t) {
        clearTimeout(Rr),
            h.clearjfundo && (h.jfundo.length = 0,
                h.jfredo.push({
                    type: "rangechange",
                    data: h.flowdata,
                    curdata: e,
                    range: n,
                    sheetIndex: h.currentSheetIndex,
                    cdformat: lsDeepCopyArray(h.luckysheetfile[K(h.currentSheetIndex)].luckysheet_conditionformat_save),
                    curCdformat: t
                })),
            h.flowdata = e,
            we.webWorkerFlowDataCache(h.flowdata),
            h.luckysheetfile[K(h.currentSheetIndex)].data = h.flowdata,
            t != null && (h.luckysheetfile[K(h.currentSheetIndex)].luckysheet_conditionformat_save = t),
            gc(n, h.currentSheetIndex, e),
            Rr = setTimeout(function () {
                He()
            }, 1);
        for (let l = 0; l < n.length; l++)
            ne.historyParam(h.flowdata, h.currentSheetIndex, n[l])
    }
    function Bn(e, n, t, l, a, o, s, u, d, f, m) {
        p._rangeTextCacheClear && p._rangeTextCacheClear();
        let g = h.luckysheetfile[K(h.currentSheetIndex)];
        p._dependencyInvalidate && p._dependencyIndexEnabled && p._dependencyIndexEnabled() && p._dependencyInvalidate("rowcol-insert-delete");
        lsState.dependentSheets = null;
        Vn();
        let y = [];
        for (let x in n.merge) {
            let C = n.merge[x];
            for (let S = C.r; S <= C.r + C.rs - 1; S++)
                for (let _ = C.c; _ <= C.c + C.cs - 1; _++)
                    e[S][_] == null && (e[S][_] = {}),
                        S == C.r && _ == C.c ? e[S][_].mc = C : e[S][_].mc = {
                            r: C.r,
                            c: C.c
                        },
                        y.push({
                            r: S,
                            c: _
                        })
        }
        let v = [];
        h.clearjfundo && (h.jfundo.length = 0,
            h.jfredo.push({
                type: t,
                sheetIndex: h.currentSheetIndex,
                data: h.flowdata,
                curData: e,
                config: lsDeepCopyObject(h.config),
                curConfig: n,
                ctrlValue: l,
                mcData: y,
                calc: lsDeepCopyArray(g.calcChain),
                curCalc: a,
                funcData: v,
                filterObj: {
                    filter_select: lsDeepCopyObject(g.filter_select),
                    filter: lsDeepCopyObject(g.filter)
                },
                curFilterObj: o,
                cf: lsDeepCopyArray(g.luckysheet_conditionformat_save),
                curCf: s,
                af: lsDeepCopyArray(g.luckysheet_alternateformat_save),
                curAf: u,
                freezen: {
                    freezenhorizontaldata: W.freezenhorizontaldata,
                    freezenverticaldata: W.freezenverticaldata
                },
                curFreezen: d,
                dataVerification: lsDeepCopyObject(g.dataVerification),
                curDataVerification: f,
                hyperlink: lsDeepCopyObject(g.hyperlink),
                curHyperlink: m,
                range: g.luckysheet_select_save,
                dataRange: [...g.luckysheet_select_save]
            }));
        let k = l.index
            , b = l.len
            , w = l.rc;
        if (t == "addRC") {
            let x = l.direction
                , C = l.restore
                , S = [];
            if (C) {
                if (w == "r") {
                    let _;
                    x == "lefttop" ? _ = k : x == "rightbottom" && (_ = k + 1);
                    let T = _ + b - 1;
                    for (let A = _; A <= T; A++) {
                        let R = [];
                        for (let I = 0; I < e[0].length; I++) {
                            let F = e[A][I];
                            R.push(F)
                        }
                        S.push(R)
                    }
                } else if (w == "c") {
                    let _;
                    x == "lefttop" ? _ = k : x == "rightbottom" && (_ = k + 1);
                    let T = _ + b - 1;
                    for (let A = 0; A < e.length; A++) {
                        let R = [];
                        for (let I = _; I <= T; I++) {
                            let F = e[A][I];
                            R.push(F)
                        }
                        S.push(R)
                    }
                }
            }
            ne.saveParam("arc", h.currentSheetIndex, {
                index: k,
                len: b,
                direction: x,
                data: S
            }, {
                rc: w
            })
        } else
            t == "delRC" && ne.saveParam("drc", h.currentSheetIndex, {
                index: k,
                len: b
            }, {
                rc: w
            });
        h.flowdata = e,
            we.webWorkerFlowDataCache(h.flowdata),
            g.data = e,
            h.config = n,
            g.config = h.config,
            ne.saveParam("all", h.currentSheetIndex, n, {
                k: "config"
            });
        for (let x = 0; x < y.length; x++) {
            let C = y[x].r
                , S = y[x].c;
            ne.saveParam("v", h.currentSheetIndex, h.flowdata[C][S], {
                r: C,
                c: S
            })
        }
        if (!window.luckysheet_compareWith) {
            window.luckysheet_compareWith = ja;
            window.luckysheet_getarraydata = wc;
            window.luckysheet_getcelldata = nr;
            window.luckysheet_parseData = Ua;
            window.luckysheet_getValue = qn;
            window.luckysheet_indirect_check = xc;
            window.luckysheet_indirect_check_return = _c;
            window.luckysheet_offset_check = Cc;
            window.luckysheet_calcADPMM = _t;
            window.luckysheet_getSpecialReference = Tc;
        }
        if (a.length > 0) {
            // (custom) same per-pass range cache as a normal recalculation: ranges are read
            // once for the whole loop and kept in sync as each result is written to the grid.
            p._passRangeCacheBegin();
            try {
                for (let x = 0; x < a.length; x++) {
                    let C = a[x]
                        , S = C.r
                        , _ = C.c
                        , T = C.index
                        , A = zl(S, _, T, e);
                    // (custom fix) stale calcChain entries (no formula at that cell) used to
                    // crash undo here: execfunction(undefined)
                    if (typeof A != "string" || e[S] == null || e[S][_] == null)
                        continue;
                    lsState.cellDataCache = null;
                    lsState.vlookupCache = {};
                    lsState.xlookupCache = {};
                    let R = p.execfunction(A, S, _, T, null, !0);
                    C.func = R;
                    if (e[S][_].f == A) {
                        let _ov = e[S][_].v;
                        At(S, _, e, R[1]);
                        let _nc = e[S][_];
                        p._passRangeCachePatch(S, _, T, _nc, _nc == null || _nc.v !== _ov)
                    }
                }
            } finally {
                p._passRangeCacheEnd()
            }
        }
        g.calcChain = a,
            ne.saveParam("all", h.currentSheetIndex, a, {
                k: "calcChain"
            });
        for (let x = 0; x < v.length; x++) {
            let C = v[x].r
                , S = v[x].c;
            ne.saveParam("v", h.currentSheetIndex, h.flowdata[C][S], {
                r: C,
                c: S
            })
        }
        o != null ? (g.filter_select = o.filter_select,
            g.filter = o.filter) : (g.filter_select = null,
                g.filter = null),
            Dl(g.filter_select, g.filter),
            ne.saveParam("all", h.currentSheetIndex, g.filter_select, {
                k: "filter_select"
            }),
            ne.saveParam("all", h.currentSheetIndex, g.filter, {
                k: "filter"
            }),
            g.luckysheet_conditionformat_save = s,
            ne.saveParam("all", h.currentSheetIndex, g.luckysheet_conditionformat_save, {
                k: "luckysheet_conditionformat_save"
            }),
            g.luckysheet_alternateformat_save = u,
            ne.saveParam("all", h.currentSheetIndex, g.luckysheet_alternateformat_save, {
                k: "luckysheet_alternateformat_save"
            }),
            d != null ? (W.freezenhorizontaldata = d.freezenhorizontaldata,
                W.freezenverticaldata = d.freezenverticaldata) : (W.freezenhorizontaldata = null,
                    W.freezenverticaldata = null),
            Xe.dataVerification = f,
            g.dataVerification = f,
            ne.saveParam("all", h.currentSheetIndex, g.dataVerification, {
                k: "dataVerification"
            }),
            Cl.hyperlink = m,
            g.hyperlink = m,
            ne.saveParam("all", h.currentSheetIndex, g.hyperlink, {
                k: "hyperlink"
            }),
            Ct(h.flowdata.length, h.flowdata[0].length)
    }
    function $i(e, n, t, l, a, o, s, u) {
        let d = h.luckysheetfile[K(h.currentSheetIndex)];
        p._dependencyInvalidate && p._dependencyIndexEnabled && p._dependencyIndexEnabled() && p._dependencyInvalidate("delete-cell");
        lsState.dependentSheets = null;
        window.markConditionalFormatDirty && window.markConditionalFormatDirty();
        clearTimeout(Rr),
            Vn();
        let f = [];
        if (JSON.stringify(n.merge) == "{}")
            for (let g = 0; g < e.length; g++)
                for (let y = 0; y < e[0].length; y++) {
                    let v = e[g][y];
                    v != null && v.mc != null && (delete v.mc,
                        f.push({
                            r: g,
                            c: y
                        }))
                }
        else
            for (let g in n.merge) {
                let y = n.merge[g];
                for (let v = y.r; v <= y.r + y.rs - 1; v++)
                    for (let k = y.c; k <= y.c + y.cs - 1; k++)
                        if (e[v][k] == null && (e[v][k] = {}),
                            v == y.r && k == y.c)
                            JSON.stringify(e[v][k].mc) != JSON.stringify(y) && (e[v][k].mc = y,
                                f.push({
                                    r: v,
                                    c: k
                                }));
                        else {
                            let b = {
                                r: y.r,
                                c: y.c
                            };
                            JSON.stringify(e[v][k].mc) != JSON.stringify(b) && (e[v][k].mc = b,
                                f.push({
                                    r: v,
                                    c: k
                                }))
                        }
            }
        let m = [];
        if (h.clearjfundo && (h.jfundo.length = 0,
            h.jfredo.push({
                type: "deleteCell",
                sheetIndex: h.currentSheetIndex,
                ctrl: t,
                data: h.flowdata,
                curData: e,
                config: lsDeepCopyObject(h.config),
                curConfig: n,
                mcData: f,
                calc: lsDeepCopyArray(d.calcChain),
                curCalc: l,
                funcData: m,
                filterObj: {
                    filter_select: lsDeepCopyObject(d.filter_select),
                    filter: lsDeepCopyObject(d.filter)
                },
                curFilterObj: a,
                cf: lsDeepCopyArray(d.luckysheet_conditionformat_save),
                curCf: o,
                dataVerification: lsDeepCopyObject(d.dataVerification),
                curDataVerification: s,
                hyperlink: lsDeepCopyObject(d.hyperlink),
                curHyperlink: u,
                range: d.luckysheet_select_save,
                dataRange: [...d.luckysheet_select_save]
            })),
            h.flowdata = e,
            we.webWorkerFlowDataCache(h.flowdata),
            d.data = e,
            ne.allowUpdate) {
            let g = t.type, y = t.str, v = t.edr, k = t.stc, b = t.edc, w;
            g == "moveUp" ? w = {
                row: [y, e.length - 1],
                column: [k, b]
            } : g == "moveLeft" && (w = {
                row: [y, v],
                column: [k, e[0].length - 1]
            }),
                ne.historyParam(h.flowdata, h.currentSheetIndex, w)
        }
        h.config = n,
            d.config = h.config,
            ne.saveParam("all", h.currentSheetIndex, n, {
                k: "config"
            });
        for (let g = 0; g < f.length; g++) {
            let y = f[g].r
                , v = f[g].c;
            ne.saveParam("v", h.currentSheetIndex, h.flowdata[y][v], {
                r: y,
                c: v
            })
        }
        if (l.length > 0)
            for (let g = 0; g < l.length; g++) {
                let y = l[g]
                    , v = y.r
                    , k = y.c
                    , b = y.index
                    , w = zl(v, k, b, e);
                // (custom fix) skip calcChain entries that have no formula behind them
                if (typeof w != "string" || e[v] == null || e[v][k] == null)
                    continue;
                let x = p.execfunction(w, v, k, b, null, !0);
                y.func = x,
                    e[v][k].f == w && At(v, k, e, x[1])
            }
        d.calcChain = l,
            ne.saveParam("all", h.currentSheetIndex, l, {
                k: "calcChain"
            });
        for (let g = 0; g < m.length; g++) {
            let y = m[g].r
                , v = m[g].c;
            ne.saveParam("v", h.currentSheetIndex, h.flowdata[y][v], {
                r: y,
                c: v
            })
        }
        a != null ? (d.filter_select = a.filter_select,
            d.filter = a.filter) : (d.filter_select = null,
                d.filter = null),
            Dl(d.filter_select, d.filter),
            ne.saveParam("all", h.currentSheetIndex, d.filter_select, {
                k: "filter_select"
            }),
            ne.saveParam("all", h.currentSheetIndex, d.filter, {
                k: "filter"
            }),
            d.luckysheet_conditionformat_save = o,
            ne.saveParam("all", h.currentSheetIndex, d.luckysheet_conditionformat_save, {
                k: "luckysheet_conditionformat_save"
            }),
            Xe.dataVerification = s,
            d.dataVerification = s,
            ne.saveParam("all", h.currentSheetIndex, d.dataVerification, {
                k: "dataVerification"
            }),
            Cl.hyperlink = u,
            d.hyperlink = u,
            ne.saveParam("all", h.currentSheetIndex, d.hyperlink, {
                k: "hyperlink"
            }),
            Rr = setTimeout(function () {
                He()
            }, 1)
    }
    function Va(e, n, t) {
        let l = {};
        p.execFunctionExist = [],
            clearTimeout(Rr);
        for (let u = e.range.row[0]; u <= e.range.row[1]; u++)
            for (let d = e.range.column[0]; d <= e.range.column[1]; d++)
                u + "_" + d + "_" + e.sheetIndex in l || (l[u + "_" + d + "_" + e.sheetIndex] = 0,
                    p.execFunctionExist.push({
                        r: u,
                        c: d,
                        i: e.sheetIndex
                    }));
        for (let u = n.range.row[0]; u <= n.range.row[1]; u++)
            for (let d = n.range.column[0]; d <= n.range.column[1]; d++)
                u + "_" + d + "_" + n.sheetIndex in l || (l[u + "_" + d + "_" + n.sheetIndex] = 0,
                    p.execFunctionExist.push({
                        r: u,
                        c: d,
                        i: n.sheetIndex
                    }));
        h.clearjfundo && (h.jfundo.length = 0,
            h.jfredo.push({
                type: "pasteCut",
                source: e,
                target: n,
                RowlChange: t
            }));
        let a;
        if (h.currentSheetIndex == e.sheetIndex ? (h.config = e.curConfig,
            a = e.curData.length,
            h.luckysheetfile[K(n.sheetIndex)].config = n.curConfig) : h.currentSheetIndex == n.sheetIndex && (h.config = n.curConfig,
                a = n.curData.length,
                h.luckysheetfile[K(e.sheetIndex)].config = e.curConfig),
            t) {
            h.visibledatarow = [],
                h.rh_height = 0;
            for (let u = 0; u < a; u++) {
                let d = h.defaultrowlen;
                if (h.config.rowlen != null && h.config.rowlen[u] != null && (d = h.config.rowlen[u]),
                    h.config.rowhidden != null && h.config.rowhidden[u] != null) {
                    d = h.config.rowhidden[u],
                        h.visibledatarow.push(h.rh_height);
                    continue
                } else
                    h.rh_height += d + 1;
                h.visibledatarow.push(h.rh_height)
            }
            if (h.rh_height += 80,
                h.currentSheetIndex == e.sheetIndex) {
                let u = yo(n.curData.length, n.curConfig);
                h.luckysheetfile[K(n.sheetIndex)].visibledatarow = u
            } else if (h.currentSheetIndex == n.sheetIndex) {
                let u = yo(e.curData.length, e.curConfig);
                h.luckysheetfile[K(e.sheetIndex)].visibledatarow = u
            }
        }
        h.currentSheetIndex == e.sheetIndex ? (h.flowdata = e.curData,
            h.luckysheetfile[K(n.sheetIndex)].data = n.curData) : h.currentSheetIndex == n.sheetIndex && (h.flowdata = n.curData,
                h.luckysheetfile[K(e.sheetIndex)].data = e.curData),
            we.webWorkerFlowDataCache(h.flowdata),
            h.luckysheetfile[K(h.currentSheetIndex)].data = h.flowdata,
            h.currentSheetIndex == n.sheetIndex ? h.luckysheet_select_save = [{
                row: n.range.row,
                column: n.range.column
            }] : h.luckysheet_select_save = [{
                row: e.range.row,
                column: e.range.column
            }],
            h.luckysheet_select_save.length > 0 && tt(),
            h.luckysheetfile[K(e.sheetIndex)].luckysheet_conditionformat_save = e.curCdformat,
            h.luckysheetfile[K(n.sheetIndex)].luckysheet_conditionformat_save = n.curCdformat,
            h.currentSheetIndex == e.sheetIndex ? Xe.dataVerification = e.curDataVerification : h.currentSheetIndex == n.sheetIndex && (Xe.dataVerification = n.curDataVerification),
            h.luckysheetfile[K(e.sheetIndex)].dataVerification = e.curDataVerification,
            h.luckysheetfile[K(n.sheetIndex)].dataVerification = n.curDataVerification,
            p.execFunctionExist.reverse(),
            p.execFunctionGroup(null, null, null, null, n.curData),
            p.execFunctionGlobalData = null;
            lsState.compiledFormulas && lsState.compiledFormulas.clear();
        let o = K(h.currentSheetIndex)
            , s = h.luckysheetfile[o];
        s.scrollTop = $("#luckysheet-cell-main").scrollTop(),
            s.scrollLeft = $("#luckysheet-cell-main").scrollLeft(),
            ve.showSheet(),
            Rr = setTimeout(function () {
                He()
            }, 1),
            ve.storeSheetParamALL(),
            ne.saveParam("all", e.sheetIndex, e.curConfig, {
                k: "config"
            }),
            ne.saveParam("all", n.sheetIndex, n.curConfig, {
                k: "config"
            }),
            ne.historyParam(e.curData, e.sheetIndex, {
                row: e.range.row,
                column: e.range.column
            }),
            ne.historyParam(n.curData, n.sheetIndex, {
                row: n.range.row,
                column: n.range.column
            }),
            ne.saveParam("all", e.sheetIndex, e.curCdformat, {
                k: "luckysheet_conditionformat_save"
            }),
            ne.saveParam("all", n.sheetIndex, n.curCdformat, {
                k: "luckysheet_conditionformat_save"
            }),
            ne.saveParam("all", e.sheetIndex, e.curDataVerification, {
                k: "dataVerification"
            }),
            ne.saveParam("all", n.sheetIndex, n.curDataVerification, {
                k: "dataVerification"
            })
    }
    function Ct(e, n, t = !0) {
        gn(e, n),
            clearTimeout(Rr),
            ve.storeSheetParam();
        let l = h.luckysheetfile[K(h.currentSheetIndex)].calcChain;
        if (l != null && l.length > 0) {
            h.config.rowlen == null && (h.config.rowlen = {}),
                h.config.columnlen == null && (h.config.columnlen = {});
            for (let a = 0; a < l.length; a++) {
                let o = l[a].r
                    , s = l[a].c;
                if (l[a].index == h.currentSheetIndex && h.flowdata[o][s] != null && h.flowdata[o][s].spl != null && (o in h.config.rowlen || s in h.config.columnlen)) {
                    window.luckysheetCurrentRow = o,
                        window.luckysheetCurrentColumn = s,
                        window.luckysheetCurrentFunction = h.flowdata[o][s].f;
                    let d = $.trim(p.functionParserExe(h.flowdata[o][s].f))
                        , f = new Function("return " + d)();
                    h.flowdata[o][s].spl = f,
                        ne.saveParam("v", h.currentSheetIndex, h.flowdata[o][s], {
                            r: o,
                            c: s
                        })
                }
            }
            h.luckysheetfile[K(h.currentSheetIndex)].data = h.flowdata
        }
        if (Ve.positionSync(),
            tt(),
            Vn(),
            $(".luckysheet-selection-copy").is(":visible") && Lt(),
            $("#luckysheet-dropCell-icon").is(":visible") && $("#luckysheet-dropCell-icon").remove(),
            W.freezenhorizontaldata != null && W.freezenverticaldata != null) {
            let a = W.freezenhorizontaldata[1] - 1
                , o = W.freezenverticaldata[1] - 1
                , s = W.freezenhorizontaldata[2]
                , u = W.freezenverticaldata[2]
                , d = h.visibledatarow[a] - 2 - s + h.columnHeaderHeight
                , f = [h.visibledatarow[a], a + 1, s, W.cutVolumn(h.visibledatarow, a + 1), d]
                , m = h.visibledatacolumn[o] - 2 - u + h.rowHeaderWidth
                , g = [h.visibledatacolumn[o], o + 1, u, W.cutVolumn(h.visibledatacolumn, o + 1), m];
            W.saveFreezen(f, d, g, m),
                W.createFreezenHorizontal(f, d),
                W.createFreezenVertical(g, m),
                W.createAssistCanvas()
        } else if (W.freezenhorizontaldata != null) {
            let a = W.freezenhorizontaldata[1] - 1
                , o = W.freezenhorizontaldata[2]
                , s = h.visibledatarow[a] - 2 - o + h.columnHeaderHeight
                , u = [h.visibledatarow[a], a + 1, o, W.cutVolumn(h.visibledatarow, a + 1), s];
            W.saveFreezen(u, s, null, null),
                W.createFreezenHorizontal(u, s),
                W.createAssistCanvas()
        } else if (W.freezenverticaldata != null) {
            let a = W.freezenverticaldata[1] - 1
                , o = W.freezenverticaldata[2]
                , s = h.visibledatacolumn[a] - 2 - o + h.rowHeaderWidth
                , u = [h.visibledatacolumn[a], a + 1, o, W.cutVolumn(h.visibledatacolumn, a + 1), s];
            W.saveFreezen(null, null, u, s),
                W.createFreezenVertical(u, s),
                W.createAssistCanvas()
        } else
            $("#luckysheet-filter-options-sheet" + h.currentSheetIndex + " .luckysheet-filter-options").length > 0 && $("#luckysheet-filter-options-sheet" + h.currentSheetIndex + " .luckysheet-filter-options").each(function (a, o) {
                let s = $(o).data("str")
                    , u = $(o).data("cindex")
                    , d = h.visibledatacolumn[u] - 20
                    , f = s - 1 == -1 ? 0 : h.visibledatarow[s - 1];
                $(o).css({
                    left: d,
                    top: f
                })
            });
        if ($("#luckysheet-filter-selected-sheet" + h.currentSheetIndex).length > 0) {
            let a = h.luckysheetfile[K(h.currentSheetIndex)].filter_select
                , o = a.row[0]
                , s = a.row[1]
                , u = a.column[0]
                , d = a.column[1]
                , f = h.visibledatarow[s]
                , m = o - 1 == -1 ? 0 : h.visibledatarow[o - 1]
                , g = h.visibledatacolumn[d]
                , y = u - 1 == -1 ? 0 : h.visibledatacolumn[u - 1];
            $("#luckysheet-filter-selected-sheet" + h.currentSheetIndex).css({
                left: y,
                width: g - y - 1,
                top: m,
                height: f - m - 1
            })
        }
        ve.showSheet(),
            t && (Rr = setTimeout(function () {
                He()
            }, 1))
    }
    function He(e, n) {
        if (p.groupValuesRefresh(),
            e == null && (e = $("#luckysheet-cell-main").scrollLeft()),
            n == null && (n = $("#luckysheet-cell-main").scrollTop()),
            W.freezenverticaldata != null || W.freezenhorizontaldata != null) {
            let t, l, a, o, s, u, d = h.luckysheetTableContentHW[0], f = h.luckysheetTableContentHW[1];
            W.freezenverticaldata != null && W.freezenhorizontaldata != null ? (t = W.freezenhorizontaldata[0],
                l = W.freezenhorizontaldata[1],
                a = W.freezenhorizontaldata[2],
                o = W.freezenverticaldata[0],
                s = W.freezenverticaldata[1],
                u = W.freezenverticaldata[2],
                Vl(u, a, o, t, 1, 1, null, null, "freezen_3"),
                Vl(e + o - u, a, d - o + u, t, 1, 1, null, null, "freezen_4"),
                Vl(u, n + t - a, o, f - t + a, 1, 1, null, null, "freezen_7"),
                Vl(e + o - u, n + t - a, d - o + u, f - t + a, o - u + h.rowHeaderWidth, t - a + h.columnHeaderHeight),
                ha(u, o, h.rowHeaderWidth),
                ha(e + o - u, d - o + u, o - u + h.rowHeaderWidth),
                ua(a, t, h.columnHeaderHeight),
                ua(n + t - a, f - t + a, t - a + h.columnHeaderHeight)) : W.freezenhorizontaldata != null ? (t = W.freezenhorizontaldata[0],
                    l = W.freezenhorizontaldata[1],
                    a = W.freezenhorizontaldata[2],
                    Vl(e, a, d, t, 1, 1, null, null, "freezen_h"),
                    Vl(e, n + t - a, d, f - t + a, null, t - a + h.columnHeaderHeight),
                    ha(e, d, null),
                    ua(a, t, h.columnHeaderHeight),
                    ua(n + t - a, f - t + a, t - a + h.columnHeaderHeight)) : W.freezenverticaldata != null && (o = W.freezenverticaldata[0],
                        s = W.freezenverticaldata[1],
                        u = W.freezenverticaldata[2],
                        Vl(u, n, o, f, 1, 1, null, null, "freezen_v"),
                        Vl(e + o - u, n, d - o + u, f, o - u + h.rowHeaderWidth, null),
                        ua(n, f, null),
                        ha(u, o, h.rowHeaderWidth),
                        ha(e + o - u, d - o + u, o - u + h.rowHeaderWidth))
        } else {
            if ($("#luckysheetTableContent").length == 0)
                return;
            let t = $("#luckysheetTableContent").get(0).getContext("2d");
            Vl(e, n),
                ha(e),
                ua(n),
                t.clearRect(0, 0, h.rowHeaderWidth * h.devicePixelRatio - 1, h.columnHeaderHeight * h.devicePixelRatio - 1)
        }
    }
    var Rr, Gt = Ie(() => {
        Ti();
        Ht();
        Kt();
        fr();
        Yt();
        dr();
        Fi();
        Hl();
        Jt();
        gl();
        jr();
        pr();
        Ha();
        Xt();
        kn();
        Et();
        Ze();
        Rr = null
    }
    );

export { $i, Aa, Bn, Ct, Gt, He, Va, Ye, Yl };
