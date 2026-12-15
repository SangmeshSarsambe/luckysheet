import { settings } from "./001-Sl.config.js";
import { compactConditionalFormats } from "../engine/cf-compact.js";
import { trimUndoHistory } from "../engine/undo-limit.js";
import { lazyInit } from "./000-runtime-header.js";
import { lsState } from "../engine/state.js";
import { chartHooks } from "../engine/chart-hooks.js";
import { Ze, store } from "./002-Ze.store.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { Kt, lsDeepCopyArray, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { Yt, getCellFormula } from "./030-Yt.js";
import { dr, yo } from "./033-dr.js";
import { Ti, gn } from "./034-Ti.js";
import { setCellValue, fr } from "./039-fr.js";
import { Dl, kn } from "./044-kn.js";
import { dataVerificationCtrl, pr } from "./046-pr.data-verification.js";
import { Ve, jr } from "./050-jr.postil.js";
import { Hl, freeze } from "./053-Hl.freeze.js";
import { Fi, Vl, ha, ua } from "./061-Fi.js";
import { Cl, Ha } from "./062-Ha.hyperlink.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { offsetCheck, getSpecialReference, parseData, indirectCheckReturn, preciseCalc, compareWith, getCellData, getValues, getArrayData, indirectCheck } from "./074-Li.formula-runtime-helpers.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Lt, Vn, Xt, showSelectionHighlight } from "./093-Xt.js";

    function recalcChangedRanges(e, n, t, oldData = undefined) {
        formula.execFunctionExist = [];
        for (let l = 0; l < e.length; l++)
            for (let a = e[l].row[0]; a <= e[l].row[1]; a++)
                for (let o = e[l].column[0]; o <= e[l].column[1]; o++)
                    formula.execFunctionExist.push({
                        r: a,
                        c: o,
                        i: n
                    });
        formula.execFunctionExist.reverse(),
            formula.execFunctionGroup(null, null, null, null, t, false, oldData),
            formula.execFunctionGlobalData = null,
            formula._compiledCacheTrim()
    }

    function refreshGrid(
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
        e == null && (e = store.flowdata);
        n == null && (n = store.luckysheet_select_save || []);
        t == null && (t = {});

        const _prevFlowdata = store.flowdata; // capture pre-change flowdata for undo snapshot
        if (Array.isArray(e)) store.flowdata = e; // sync global flowdata to the authoritative data array (only full-array calls; undo/redo pass sparse range objects)

        n = JSON.parse(JSON.stringify(n)); // defensive deep copy
        clearTimeout(Rr);

        const {
            cfg,
            calc,
            RowlChange,
            cdformat: cdformatIn,
            dataVerification,
            dynamicArray,
            hyperlink
        } = t;

        // paste and fill-drag add copies of the same conditional formatting rules: merge them
        // (same colours on every cell; see engine/cf-compact.js)
        const cdformat = cdformatIn && (compactConditionalFormats(cdformatIn) || cdformatIn);

        const sheet = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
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
        if (store.clearjfundo && !bulkupdate && n.length) {
            store.jfundo.length = 0;
            let undoRangeData = extractRangeData(prevData ? prevData: _prevFlowdata, n);
            if (
                undoRangeData &&
                store.jfredo.length > 0 &&
                n.length === 1
            ) {
                const last = store.jfredo[store.jfredo.length - 1];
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
            store.jfredo.push({
                type: "datachange",
                sheetIndex: store.currentSheetIndex,
                range: n,
                dataRange: n,
                data: undoRangeData,
                curdata: redoRangeData,
                ...(cfg ? {
                    // (custom) the old config object is replaced below, never modified, so it is
                    // kept as the "before" state without copying; a caller that changed the
                    // live config in place and passes it back still gets a copy
                    config: cfg === store.config ? JSON.parse(JSON.stringify(store.config)) : store.config,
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
            if (store.jfredo.length > UNDO_LIMIT) {
                const removed = store.jfredo.shift();
                for (const k in removed) removed[k] = null;
            }
            if (store.jfundo.length > UNDO_LIMIT) {
                const removedUndo = store.jfundo.shift();
                for (const ku in removedUndo) removedUndo[ku] = null;
            }
        }

        /* -------------------------------------------------------------
         * APPLY DATA (partial update, Ye-compatible)
         * ------------------------------------------------------------- */
        const prevAllowUpdate = server.allowUpdate;
        server.allowUpdate = false;

        if (Array.isArray(store.flowdata)) store.flowdata = store.flowdata.slice(); // preserve outer reference (full-array calls only)
        sheet.data = store.flowdata;

        applyRangeData(
            store.flowdata,
            extractRangeData(e, n),
            n
        );
        editor.webWorkerFlowDataCache(store.flowdata);

        /* -------------------------------------------------------------
         * APPLY META STATE (same semantics as Ye)
         * ------------------------------------------------------------- */
        if (cfg != null) {
            store.config = cfg;
            sheet.config = cfg;
            server.saveParam("all", store.currentSheetIndex, cfg, { k: "config" });
            RowlChange && Ct(store.flowdata.length, store.flowdata[0].length);
        }

        if (calc != null) {
            sheet.calcChain = calc;
            server.saveParam("all", store.currentSheetIndex, calc, { k: "calcChain" });
        }

        if (cdformat != null) {
            sheet.luckysheet_conditionformat_save = cdformat;
            server.saveParam("all", store.currentSheetIndex, cdformat, {
                k: "luckysheet_conditionformat_save"
            });
        }

        if (dataVerification != null) {
            dataVerificationCtrl.dataVerification = dataVerification;
            sheet.dataVerification = dataVerification;
            server.saveParam("all", store.currentSheetIndex, dataVerification, {
                k: "dataVerification"
            });
        }

        if (dynamicArray != null) {
            sheet.dynamicArray = dynamicArray;
            server.saveParam("all", store.currentSheetIndex, dynamicArray, {
                k: "dynamicArray"
            });
        }

        if (hyperlink != null) {
            sheet.hyperlink = hyperlink;
            Cl.hyperlink = hyperlink;
            server.saveParam("all", store.currentSheetIndex, hyperlink, {
                k: "hyperlink"
            });
        }

        /* -------------------------------------------------------------
         * FORMULAS + RENDER (unchanged from Ye)
         * ------------------------------------------------------------- */
        n.forEach(r => {
            for (let i = r.row[0]; i <= r.row[1]; i++) {
                for (let j = r.column[0]; j <= r.column[1]; j++) {
                    const cell = store.flowdata[i]?.[j];
                    if (cell?.spl != null) {
                        window.luckysheetCurrentRow = i;
                        window.luckysheetCurrentColumn = j;
                        window.luckysheetCurrentFunction = cell.f;
                        const fn = $.trim(formula.functionParserExe(cell.f));
                        cell.spl = new Function("return " + fn)();
                    }
                }
            }

            server.allowUpdate &&
                server.historyParam(store.flowdata, store.currentSheetIndex, r);

        });

        l && recalcChangedRanges(n, store.currentSheetIndex, store.flowdata, oldData);
        a && (Rr = setTimeout(() => redrawGrid(), 1));

        showSelectionHighlight();
        lsState.cellDataCache = null;
        server.allowUpdate = prevAllowUpdate;
        window.markConditionalFormatDirty();
    }


    // (custom) see lsState.noPrune
    function refreshGridAll() {
        lsState.noPrune++;
        try {
            return lsRefreshGridAllImpl.apply(this, arguments)
        } finally {
            lsState.noPrune--
        }
    }
    function refreshRange() {
        lsState.noPrune++;
        try {
            return lsRefreshRangeImpl.apply(this, arguments)
        } finally {
            lsState.noPrune--
        }
    }
    function lsRefreshGridAllImpl(e, n, t, l, a, o, s, u, d = !0) {
        let f = {}
            , m = !1;
        formula._rangeTextCacheClear && formula._rangeTextCacheClear();
        formula._dependencyInvalidate && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled() && formula._dependencyInvalidate("rowcol-resize-shift");
        lsState.dependentSheets = null;
        if (clearTimeout(Rr),
            o == "cellRowChange") {
            f.type = "cellRowChange",
                f.config = lsDeepCopyObject(store.config),
                f.curconfig = lsDeepCopyObject(l),
                f.range = lsDeepCopyArray(store.luckysheet_select_save),
                f.currange = a,
                f.ctrlType = o,
                f.ctrlValue = s;
            let g = l.rowlen;
            g == null && (g = {}),
                server.saveParam("cg", store.currentSheetIndex, g, {
                    k: "rowlen"
                })
        } else if (o == "resizeC") {
            f.type = "resize",
                f.config = lsDeepCopyObject(store.config),
                f.curconfig = lsDeepCopyObject(l),
                f.range = lsDeepCopyArray(store.luckysheet_select_save),
                f.currange = a,
                f.ctrlType = o,
                f.ctrlValue = s;
            let g = l.columnlen;
            g == null && (g = {}),
                server.saveParam("cg", store.currentSheetIndex, g, {
                    k: "columnlen"
                })
        } else if (o.indexOf("extend") > -1)
            f.type = "extend",
                f.config = lsDeepCopyObject(store.config),
                f.curconfig = lsDeepCopyObject(l),
                f.range = lsDeepCopyArray(store.luckysheet_select_save),
                f.currange = a,
                f.ctrlType = o,
                f.ctrlValue = s,
                server.saveParam("arc", store.currentSheetIndex, {
                    index: s.index,
                    len: s.len,
                    direction: s.direction,
                    mc: l.merge
                }, {
                    rc: s.type
                });
        else if (o.indexOf("dele") > -1)
            f.type = "dele",
                f.config = lsDeepCopyObject(store.config),
                f.curconfig = lsDeepCopyObject(l),
                f.range = lsDeepCopyArray(store.luckysheet_select_save),
                f.currange = a,
                f.ctrlType = o,
                f.ctrlValue = s,
                server.saveParam("drc", store.currentSheetIndex, {
                    index: s.index,
                    len: s.len,
                    mc: l.merge,
                    borderInfo: l.borderInfo
                }, {
                    rc: s.type
                });
        else {
            f.type = "datachangeAll",
                f.range = lsDeepCopyArray(store.luckysheet_select_save),
                f.currange = a,
                f.ctrlType = o,
                f.ctrlValue = s,
                m = !0;
            for (let g = 0; g < a.length; g++)
                server.historyParam(t, store.currentSheetIndex, a[g])
        }
        store.clearjfundo && (store.jfundo.length = 0,
            f.data = store.flowdata,
            f.curdata = t,
            f.sheetIndex = store.currentSheetIndex,
            f.cdformat = lsDeepCopyArray(store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save),
            f.curCdformat = u,
            store.jfredo.push(f)),
            store.flowdata = t,
            editor.webWorkerFlowDataCache(t),
            store.luckysheetfile[sheetPosition(store.currentSheetIndex)].data = store.flowdata,
            l != null && (store.config = l,
                store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                server.saveParam("all", store.currentSheetIndex, l, {
                    k: "config"
                })),
            u != null && (store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save = u,
                server.saveParam("all", store.currentSheetIndex, u, {
                    k: "luckysheet_conditionformat_save"
                })),
            store.luckysheet_select_save = lsDeepCopyArray(a),
            store.luckysheet_select_save.length > 0 && showSelectionHighlight(),
            m && recalcChangedRanges(a, store.currentSheetIndex, t),
            Ct(n, e),
            d && (Rr = setTimeout(function () {
                redrawGrid()
            }, 1)),
            sheetManage.storeSheetParamALL(),
            lsState.cellDataCache = null
    }
    function lsRefreshRangeImpl(e, n, t) {
        clearTimeout(Rr),
            store.clearjfundo && (store.jfundo.length = 0,
                store.jfredo.push({
                    type: "rangechange",
                    data: store.flowdata,
                    curdata: e,
                    range: n,
                    sheetIndex: store.currentSheetIndex,
                    cdformat: lsDeepCopyArray(store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save),
                    curCdformat: t
                })),
            store.flowdata = e,
            editor.webWorkerFlowDataCache(store.flowdata),
            store.luckysheetfile[sheetPosition(store.currentSheetIndex)].data = store.flowdata,
            t != null && (store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save = t),
            recalcChangedRanges(n, store.currentSheetIndex, e),
            Rr = setTimeout(function () {
                redrawGrid()
            }, 1);
        for (let l = 0; l < n.length; l++)
            server.historyParam(store.flowdata, store.currentSheetIndex, n[l])
    }
    // Returns the calcChain entries of `chain` in an order where every formula comes after
    // the formulas it reads (per the dependency index). Falls back to `chain` unchanged
    // when the index is off or cannot be built. Cycles are broken, never looped on.
    function orderCalcChainByDependencies(chain, data) {
        try {
            if (!(formula._dependencyIndexEnabled && formula._dependencyIndexEnabled() && formula._dependencyTryBuildGraph))
                return chain;
            const keyOf = C => "r" + C.r + "c" + C.c + "i" + C.index;
            const execSet = {}, keyToCell = {};
            for (const C of chain) {
                if (C == null || data[C.r] == null || data[C.r][C.c] == null) continue;
                if (typeof getCellFormula(C.r, C.c, C.index, data) != "string") continue;
                const k = keyOf(C);
                execSet[k] = 1;
                keyToCell[k] || (keyToCell[k] = C);
            }
            if (Object.keys(execSet).length < 2) return chain;
            const graph = formula._dependencyTryBuildGraph(execSet, { recomputeAllOnEmpty: false, lean: true });
            if (!graph || !graph.nodes || !graph.impacted || !graph.parentKeysOf || graph.impacted.size === 0)
                return chain;
            const ordered = [], done = {}, onStack = {};
            const visit = root => {
                if (done[root] || onStack[root] || !graph.nodes[root]) return;
                onStack[root] = 1;
                const stack = [{ k: root, parents: graph.parentKeysOf(root), i: 0 }];
                while (stack.length > 0) {
                    const fr = stack[stack.length - 1];
                    if (fr.i < fr.parents.length) {
                        const pk = fr.parents[fr.i++];
                        if (done[pk] || onStack[pk] || !graph.nodes[pk]) continue;
                        onStack[pk] = 1;
                        stack.push({ k: pk, parents: graph.parentKeysOf(pk), i: 0 });
                    } else {
                        done[fr.k] = 1;
                        delete onStack[fr.k];
                        keyToCell[fr.k] && ordered.push(keyToCell[fr.k]);
                        stack.pop();
                    }
                }
            };
            // visit in chain order so independent formulas keep their saved order
            for (const C of chain) C != null && visit(keyOf(C));
            for (const C of chain)
                if (C != null && !done[keyOf(C)]) ordered.push(C);
            return ordered;
        } catch (err) {
            return chain;
        }
    }
    function refreshAfterRowColChange(e, n, t, l, a, o, s, u, d, f, m) {
        formula._rangeTextCacheClear && formula._rangeTextCacheClear();
        let g = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
        formula._dependencyInvalidate && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled() && formula._dependencyInvalidate("rowcol-insert-delete");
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
        store.clearjfundo && (store.jfundo.length = 0,
            store.jfredo.push({
                type: t,
                sheetIndex: store.currentSheetIndex,
                data: store.flowdata,
                curData: e,
                config: lsDeepCopyObject(store.config),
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
                    freezenhorizontaldata: freeze.freezenhorizontaldata,
                    freezenverticaldata: freeze.freezenverticaldata
                },
                curFreezen: d,
                dataVerification: lsDeepCopyObject(g.dataVerification),
                curDataVerification: f,
                hyperlink: lsDeepCopyObject(g.hyperlink),
                curHyperlink: m,
                range: g.luckysheet_select_save,
                dataRange: [...g.luckysheet_select_save]
            }),
            lsState.aiBatchDepth || trimUndoHistory(store.jfredo)); // an AI turn trims once, at its end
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
            server.saveParam("arc", store.currentSheetIndex, {
                index: k,
                len: b,
                direction: x,
                data: S
            }, {
                rc: w
            })
        } else
            t == "delRC" && server.saveParam("drc", store.currentSheetIndex, {
                index: k,
                len: b
            }, {
                rc: w
            });
        store.flowdata = e,
            editor.webWorkerFlowDataCache(store.flowdata),
            g.data = e,
            store.config = n,
            g.config = store.config,
            server.saveParam("all", store.currentSheetIndex, n, {
                k: "config"
            });
        for (let x = 0; x < y.length; x++) {
            let C = y[x].r
                , S = y[x].c;
            server.saveParam("v", store.currentSheetIndex, store.flowdata[C][S], {
                r: C,
                c: S
            })
        }
        if (!window.luckysheet_compareWith) {
            window.luckysheet_compareWith = compareWith;
            window.luckysheet_getarraydata = getArrayData;
            window.luckysheet_getcelldata = getCellData;
            window.luckysheet_parseData = parseData;
            window.luckysheet_getValue = getValues;
            window.luckysheet_indirect_check = indirectCheck;
            window.luckysheet_indirect_check_return = indirectCheckReturn;
            window.luckysheet_offset_check = offsetCheck;
            window.luckysheet_calcADPMM = preciseCalc;
            window.luckysheet_getSpecialReference = getSpecialReference;
        }
        // (custom fix) before recalculating: with the old chain still in place every moved formula
        // looked new, so it was searched for and added again, and the index was built from old positions
        g.calcChain = a;
        // (custom fix) results of the last calculation are kept by cell position; after the shift they
        // belong to other cells, and formulas read them instead of the grid
        formula.execFunctionGlobalData = null;
        if (a.length > 0) {
            // (custom) same per-pass range cache as a normal recalculation: ranges are read
            // once for the whole loop and kept in sync as each result is written to the grid.
            // (custom fix) a single pass in saved calcChain order can evaluate a formula
            // before a formula it reads (whose value the insert/delete just changed, e.g.
            // ROWS/COUNTBLANK over a range that grew), leaving it stale until the next edit.
            // Evaluate precedents first; cells the graph does not cover keep chain order.
            const evalList = orderCalcChainByDependencies(a, e);
            formula._passRangeCacheBegin();
            try {
                for (let x = 0; x < evalList.length; x++) {
                    let C = evalList[x]
                        , S = C.r
                        , _ = C.c
                        , T = C.index
                        , A = getCellFormula(S, _, T, e);
                    // (custom fix) stale calcChain entries (no formula at that cell) used to
                    // crash undo here: execfunction(undefined)
                    if (typeof A != "string" || e[S] == null || e[S][_] == null)
                        continue;
                    lsState.cellDataCache = null;
                    lsState.vlookupCache = {};
                    lsState.xlookupCache = {};
                    let R = formula.execfunction(A, S, _, T, null, !0);
                    C.func = R;
                    if (e[S][_].f == A) {
                        let _ov = e[S][_].v;
                        setCellValue(S, _, e, R[1]);
                        let _nc = e[S][_];
                        formula._passRangeCachePatch(S, _, T, _nc, _nc == null || _nc.v !== _ov)
                    }
                }
            } finally {
                formula._passRangeCacheEnd()
            }
        }
        server.saveParam("all", store.currentSheetIndex, a, {
            k: "calcChain"
        });
        for (let x = 0; x < v.length; x++) {
            let C = v[x].r
                , S = v[x].c;
            server.saveParam("v", store.currentSheetIndex, store.flowdata[C][S], {
                r: C,
                c: S
            })
        }
        o != null ? (g.filter_select = o.filter_select,
            g.filter = o.filter) : (g.filter_select = null,
                g.filter = null),
            Dl(g.filter_select, g.filter),
            server.saveParam("all", store.currentSheetIndex, g.filter_select, {
                k: "filter_select"
            }),
            server.saveParam("all", store.currentSheetIndex, g.filter, {
                k: "filter"
            }),
            g.luckysheet_conditionformat_save = s,
            server.saveParam("all", store.currentSheetIndex, g.luckysheet_conditionformat_save, {
                k: "luckysheet_conditionformat_save"
            }),
            g.luckysheet_alternateformat_save = u,
            server.saveParam("all", store.currentSheetIndex, g.luckysheet_alternateformat_save, {
                k: "luckysheet_alternateformat_save"
            }),
            d != null ? (freeze.freezenhorizontaldata = d.freezenhorizontaldata,
                freeze.freezenverticaldata = d.freezenverticaldata) : (freeze.freezenhorizontaldata = null,
                    freeze.freezenverticaldata = null),
            dataVerificationCtrl.dataVerification = f,
            g.dataVerification = f,
            server.saveParam("all", store.currentSheetIndex, g.dataVerification, {
                k: "dataVerification"
            }),
            Cl.hyperlink = m,
            g.hyperlink = m,
            server.saveParam("all", store.currentSheetIndex, g.hyperlink, {
                k: "hyperlink"
            }),
            Ct(store.flowdata.length, store.flowdata[0].length)
    }
    function $i(e, n, t, l, a, o, s, u) {
        let d = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
        formula._dependencyInvalidate && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled() && formula._dependencyInvalidate("delete-cell");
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
        if (store.clearjfundo && (store.jfundo.length = 0,
            store.jfredo.push({
                type: "deleteCell",
                sheetIndex: store.currentSheetIndex,
                ctrl: t,
                data: store.flowdata,
                curData: e,
                config: lsDeepCopyObject(store.config),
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
            }),
            lsState.aiBatchDepth || trimUndoHistory(store.jfredo)),
            store.flowdata = e,
            editor.webWorkerFlowDataCache(store.flowdata),
            d.data = e,
            server.allowUpdate) {
            let g = t.type, y = t.str, v = t.edr, k = t.stc, b = t.edc, w;
            g == "moveUp" ? w = {
                row: [y, e.length - 1],
                column: [k, b]
            } : g == "moveLeft" && (w = {
                row: [y, v],
                column: [k, e[0].length - 1]
            }),
                server.historyParam(store.flowdata, store.currentSheetIndex, w)
        }
        store.config = n,
            d.config = store.config,
            server.saveParam("all", store.currentSheetIndex, n, {
                k: "config"
            });
        for (let g = 0; g < f.length; g++) {
            let y = f[g].r
                , v = f[g].c;
            server.saveParam("v", store.currentSheetIndex, store.flowdata[y][v], {
                r: y,
                c: v
            })
        }
        d.calcChain = l;
        formula.execFunctionGlobalData = null; // (custom fix) before recalculating, as in refreshAfterRowColChange
        if (l.length > 0)
            for (let g = 0; g < l.length; g++) {
                let y = l[g]
                    , v = y.r
                    , k = y.c
                    , b = y.index
                    , w = getCellFormula(v, k, b, e);
                // (custom fix) skip calcChain entries that have no formula behind them
                if (typeof w != "string" || e[v] == null || e[v][k] == null)
                    continue;
                let x = formula.execfunction(w, v, k, b, null, !0);
                y.func = x,
                    e[v][k].f == w && setCellValue(v, k, e, x[1])
            }
        server.saveParam("all", store.currentSheetIndex, l, {
            k: "calcChain"
        });
        for (let g = 0; g < m.length; g++) {
            let y = m[g].r
                , v = m[g].c;
            server.saveParam("v", store.currentSheetIndex, store.flowdata[y][v], {
                r: y,
                c: v
            })
        }
        a != null ? (d.filter_select = a.filter_select,
            d.filter = a.filter) : (d.filter_select = null,
                d.filter = null),
            Dl(d.filter_select, d.filter),
            server.saveParam("all", store.currentSheetIndex, d.filter_select, {
                k: "filter_select"
            }),
            server.saveParam("all", store.currentSheetIndex, d.filter, {
                k: "filter"
            }),
            d.luckysheet_conditionformat_save = o,
            server.saveParam("all", store.currentSheetIndex, d.luckysheet_conditionformat_save, {
                k: "luckysheet_conditionformat_save"
            }),
            dataVerificationCtrl.dataVerification = s,
            d.dataVerification = s,
            server.saveParam("all", store.currentSheetIndex, d.dataVerification, {
                k: "dataVerification"
            }),
            Cl.hyperlink = u,
            d.hyperlink = u,
            server.saveParam("all", store.currentSheetIndex, d.hyperlink, {
                k: "hyperlink"
            }),
            Rr = setTimeout(function () {
                redrawGrid()
        // (custom fix) recalculate in dependency order everything the shift can affect: the
        // moved strip, formulas whose text changed, and formulas on other sheets that point
        // here (the loop above goes in calc-chain order and stops at this sheet)
        try {
            let _ctl = t || {}, _seeds = [], _rows = e.length, _cols = e[0] ? e[0].length : 0;
            let _r0 = _ctl.str, _r1 = _ctl.type == "moveUp" ? _rows - 1 : _ctl.edr, _c0 = _ctl.stc, _c1 = _ctl.type == "moveUp" ? _ctl.edc : _cols - 1;
            if (_r0 != null && _c0 != null && (_r1 - _r0 + 1) * (_c1 - _c0 + 1) <= 500000)
                for (let _r = _r0; _r <= _r1; _r++)
                    for (let _c = _c0; _c <= _c1; _c++)
                        _seeds.push({ r: _r, c: _c, i: store.currentSheetIndex });
            (_ctl.changed || []).forEach(x => _seeds.push(x));
            (_ctl.cross || []).forEach(x => _seeds.push({ r: x.r, c: x.c, i: x.sheetIndex }));
            if (_seeds.length) {
                let _prev = settings.skipUnchangedDependents;
                settings.skipUnchangedDependents = !1;
                try {
                    formula.execFunctionExist = _seeds;
                    formula.execFunctionGroup(null, null, null, null);
                } finally {
                    settings.skipUnchangedDependents = _prev;
                    formula.execFunctionExist = null
                }
                formula.groupValuesRefresh();
                formula.execFunctionGlobalData = null
            }
        } catch (_err) { console.warn("[delete cells] recalculation failed", _err) }
            }, 1)
    }
    function Va(e, n, t) {
        let l = {};
        formula.execFunctionExist = [],
            clearTimeout(Rr);
        for (let u = e.range.row[0]; u <= e.range.row[1]; u++)
            for (let d = e.range.column[0]; d <= e.range.column[1]; d++)
                u + "_" + d + "_" + e.sheetIndex in l || (l[u + "_" + d + "_" + e.sheetIndex] = 0,
                    formula.execFunctionExist.push({
                        r: u,
                        c: d,
                        i: e.sheetIndex
                    }));
        for (let u = n.range.row[0]; u <= n.range.row[1]; u++)
            for (let d = n.range.column[0]; d <= n.range.column[1]; d++)
                u + "_" + d + "_" + n.sheetIndex in l || (l[u + "_" + d + "_" + n.sheetIndex] = 0,
                    formula.execFunctionExist.push({
                        r: u,
                        c: d,
                        i: n.sheetIndex
                    }));
        store.clearjfundo && (store.jfundo.length = 0,
            store.jfredo.push({
                type: "pasteCut",
                source: e,
                target: n,
                RowlChange: t
            }));
        let a;
        if (store.currentSheetIndex == e.sheetIndex ? (store.config = e.curConfig,
            a = e.curData.length,
            store.luckysheetfile[sheetPosition(n.sheetIndex)].config = n.curConfig) : store.currentSheetIndex == n.sheetIndex && (store.config = n.curConfig,
                a = n.curData.length,
                store.luckysheetfile[sheetPosition(e.sheetIndex)].config = e.curConfig),
            t) {
            store.visibledatarow = [],
                store.rh_height = 0;
            for (let u = 0; u < a; u++) {
                let d = store.defaultrowlen;
                if (store.config.rowlen != null && store.config.rowlen[u] != null && (d = store.config.rowlen[u]),
                    store.config.rowhidden != null && store.config.rowhidden[u] != null) {
                    d = store.config.rowhidden[u],
                        store.visibledatarow.push(store.rh_height);
                    continue
                } else
                    store.rh_height += d + 1;
                store.visibledatarow.push(store.rh_height)
            }
            if (store.rh_height += 80,
                store.currentSheetIndex == e.sheetIndex) {
                let u = yo(n.curData.length, n.curConfig);
                store.luckysheetfile[sheetPosition(n.sheetIndex)].visibledatarow = u
            } else if (store.currentSheetIndex == n.sheetIndex) {
                let u = yo(e.curData.length, e.curConfig);
                store.luckysheetfile[sheetPosition(e.sheetIndex)].visibledatarow = u
            }
        }
        store.currentSheetIndex == e.sheetIndex ? (store.flowdata = e.curData,
            store.luckysheetfile[sheetPosition(n.sheetIndex)].data = n.curData) : store.currentSheetIndex == n.sheetIndex && (store.flowdata = n.curData,
                store.luckysheetfile[sheetPosition(e.sheetIndex)].data = e.curData),
            editor.webWorkerFlowDataCache(store.flowdata),
            store.luckysheetfile[sheetPosition(store.currentSheetIndex)].data = store.flowdata,
            store.currentSheetIndex == n.sheetIndex ? store.luckysheet_select_save = [{
                row: n.range.row,
                column: n.range.column
            }] : store.luckysheet_select_save = [{
                row: e.range.row,
                column: e.range.column
            }],
            store.luckysheet_select_save.length > 0 && showSelectionHighlight(),
            store.luckysheetfile[sheetPosition(e.sheetIndex)].luckysheet_conditionformat_save = e.curCdformat,
            store.luckysheetfile[sheetPosition(n.sheetIndex)].luckysheet_conditionformat_save = n.curCdformat,
            store.currentSheetIndex == e.sheetIndex ? dataVerificationCtrl.dataVerification = e.curDataVerification : store.currentSheetIndex == n.sheetIndex && (dataVerificationCtrl.dataVerification = n.curDataVerification),
            store.luckysheetfile[sheetPosition(e.sheetIndex)].dataVerification = e.curDataVerification,
            store.luckysheetfile[sheetPosition(n.sheetIndex)].dataVerification = n.curDataVerification,
            formula.execFunctionExist.reverse(),
            formula.execFunctionGroup(null, null, null, null, n.curData),
            formula.execFunctionGlobalData = null;
            lsState.compiledFormulas && lsState.compiledFormulas.clear();
        let o = sheetPosition(store.currentSheetIndex)
            , s = store.luckysheetfile[o];
        s.scrollTop = $("#luckysheet-cell-main").scrollTop(),
            s.scrollLeft = $("#luckysheet-cell-main").scrollLeft(),
            sheetManage.showSheet(),
            Rr = setTimeout(function () {
                redrawGrid()
            }, 1),
            sheetManage.storeSheetParamALL(),
            server.saveParam("all", e.sheetIndex, e.curConfig, {
                k: "config"
            }),
            server.saveParam("all", n.sheetIndex, n.curConfig, {
                k: "config"
            }),
            server.historyParam(e.curData, e.sheetIndex, {
                row: e.range.row,
                column: e.range.column
            }),
            server.historyParam(n.curData, n.sheetIndex, {
                row: n.range.row,
                column: n.range.column
            }),
            server.saveParam("all", e.sheetIndex, e.curCdformat, {
                k: "luckysheet_conditionformat_save"
            }),
            server.saveParam("all", n.sheetIndex, n.curCdformat, {
                k: "luckysheet_conditionformat_save"
            }),
            server.saveParam("all", e.sheetIndex, e.curDataVerification, {
                k: "dataVerification"
            }),
            server.saveParam("all", n.sheetIndex, n.curDataVerification, {
                k: "dataVerification"
            })
    }
    function Ct(e, n, t = !0) {
        gn(e, n),
            clearTimeout(Rr),
            sheetManage.storeSheetParam();
        let l = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].calcChain;
        if (l != null && l.length > 0) {
            store.config.rowlen == null && (store.config.rowlen = {}),
                store.config.columnlen == null && (store.config.columnlen = {});
            for (let a = 0; a < l.length; a++) {
                let o = l[a].r
                    , s = l[a].c;
                if (l[a].index == store.currentSheetIndex && store.flowdata[o][s] != null && store.flowdata[o][s].spl != null && (o in store.config.rowlen || s in store.config.columnlen)) {
                    window.luckysheetCurrentRow = o,
                        window.luckysheetCurrentColumn = s,
                        window.luckysheetCurrentFunction = store.flowdata[o][s].f;
                    let d = $.trim(formula.functionParserExe(store.flowdata[o][s].f))
                        , f = new Function("return " + d)();
                    store.flowdata[o][s].spl = f,
                        server.saveParam("v", store.currentSheetIndex, store.flowdata[o][s], {
                            r: o,
                            c: s
                        })
                }
            }
            store.luckysheetfile[sheetPosition(store.currentSheetIndex)].data = store.flowdata
        }
        if (Ve.positionSync(),
            showSelectionHighlight(),
            Vn(),
            $(".luckysheet-selection-copy").is(":visible") && Lt(),
            $("#luckysheet-dropCell-icon").is(":visible") && $("#luckysheet-dropCell-icon").remove(),
            freeze.freezenhorizontaldata != null && freeze.freezenverticaldata != null) {
            let a = freeze.freezenhorizontaldata[1] - 1
                , o = freeze.freezenverticaldata[1] - 1
                , s = freeze.freezenhorizontaldata[2]
                , u = freeze.freezenverticaldata[2]
                , d = store.visibledatarow[a] - 2 - s + store.columnHeaderHeight
                , f = [store.visibledatarow[a], a + 1, s, freeze.cutVolumn(store.visibledatarow, a + 1), d]
                , m = store.visibledatacolumn[o] - 2 - u + store.rowHeaderWidth
                , g = [store.visibledatacolumn[o], o + 1, u, freeze.cutVolumn(store.visibledatacolumn, o + 1), m];
            freeze.saveFreezen(f, d, g, m),
                freeze.createFreezenHorizontal(f, d),
                freeze.createFreezenVertical(g, m),
                freeze.createAssistCanvas()
        } else if (freeze.freezenhorizontaldata != null) {
            let a = freeze.freezenhorizontaldata[1] - 1
                , o = freeze.freezenhorizontaldata[2]
                , s = store.visibledatarow[a] - 2 - o + store.columnHeaderHeight
                , u = [store.visibledatarow[a], a + 1, o, freeze.cutVolumn(store.visibledatarow, a + 1), s];
            freeze.saveFreezen(u, s, null, null),
                freeze.createFreezenHorizontal(u, s),
                freeze.createAssistCanvas()
        } else if (freeze.freezenverticaldata != null) {
            let a = freeze.freezenverticaldata[1] - 1
                , o = freeze.freezenverticaldata[2]
                , s = store.visibledatacolumn[a] - 2 - o + store.rowHeaderWidth
                , u = [store.visibledatacolumn[a], a + 1, o, freeze.cutVolumn(store.visibledatacolumn, a + 1), s];
            freeze.saveFreezen(null, null, u, s),
                freeze.createFreezenVertical(u, s),
                freeze.createAssistCanvas()
        } else
            $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").length > 0 && $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").each(function (a, o) {
                let s = $(o).data("str")
                    , u = $(o).data("cindex")
                    , d = store.visibledatacolumn[u] - 20
                    , f = s - 1 == -1 ? 0 : store.visibledatarow[s - 1];
                $(o).css({
                    left: d,
                    top: f
                })
            });
        if ($("#luckysheet-filter-selected-sheet" + store.currentSheetIndex).length > 0) {
            let a = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].filter_select
                , o = a.row[0]
                , s = a.row[1]
                , u = a.column[0]
                , d = a.column[1]
                , f = store.visibledatarow[s]
                , m = o - 1 == -1 ? 0 : store.visibledatarow[o - 1]
                , g = store.visibledatacolumn[d]
                , y = u - 1 == -1 ? 0 : store.visibledatacolumn[u - 1];
            $("#luckysheet-filter-selected-sheet" + store.currentSheetIndex).css({
                left: y,
                width: g - y - 1,
                top: m,
                height: f - m - 1
            })
        }
        sheetManage.showSheet(),
            chartHooks.relayout(),
            t && (Rr = setTimeout(function () {
                redrawGrid()
            }, 1))
    }
    function redrawGrid(e, n) {
        // (custom) charts re-read their data shortly after a redraw (only when it changed)
        chartHooks.redraw();
        if (formula.groupValuesRefresh(),
            e == null && (e = $("#luckysheet-cell-main").scrollLeft()),
            n == null && (n = $("#luckysheet-cell-main").scrollTop()),
            freeze.freezenverticaldata != null || freeze.freezenhorizontaldata != null) {
            let t, l, a, o, s, u, d = store.luckysheetTableContentHW[0], f = store.luckysheetTableContentHW[1];
            freeze.freezenverticaldata != null && freeze.freezenhorizontaldata != null ? (t = freeze.freezenhorizontaldata[0],
                l = freeze.freezenhorizontaldata[1],
                a = freeze.freezenhorizontaldata[2],
                o = freeze.freezenverticaldata[0],
                s = freeze.freezenverticaldata[1],
                u = freeze.freezenverticaldata[2],
                Vl(u, a, o, t, 1, 1, null, null, "freezen_3"),
                Vl(e + o - u, a, d - o + u, t, 1, 1, null, null, "freezen_4"),
                Vl(u, n + t - a, o, f - t + a, 1, 1, null, null, "freezen_7"),
                Vl(e + o - u, n + t - a, d - o + u, f - t + a, o - u + store.rowHeaderWidth, t - a + store.columnHeaderHeight),
                ha(u, o, store.rowHeaderWidth),
                ha(e + o - u, d - o + u, o - u + store.rowHeaderWidth),
                ua(a, t, store.columnHeaderHeight),
                ua(n + t - a, f - t + a, t - a + store.columnHeaderHeight)) : freeze.freezenhorizontaldata != null ? (t = freeze.freezenhorizontaldata[0],
                    l = freeze.freezenhorizontaldata[1],
                    a = freeze.freezenhorizontaldata[2],
                    Vl(e, a, d, t, 1, 1, null, null, "freezen_h"),
                    Vl(e, n + t - a, d, f - t + a, null, t - a + store.columnHeaderHeight),
                    ha(e, d, null),
                    ua(a, t, store.columnHeaderHeight),
                    ua(n + t - a, f - t + a, t - a + store.columnHeaderHeight)) : freeze.freezenverticaldata != null && (o = freeze.freezenverticaldata[0],
                        s = freeze.freezenverticaldata[1],
                        u = freeze.freezenverticaldata[2],
                        Vl(u, n, o, f, 1, 1, null, null, "freezen_v"),
                        Vl(e + o - u, n, d - o + u, f, o - u + store.rowHeaderWidth, null),
                        ua(n, f, null),
                        ha(u, o, store.rowHeaderWidth),
                        ha(e + o - u, d - o + u, o - u + store.rowHeaderWidth))
        } else {
            if ($("#luckysheetTableContent").length == 0)
                return;
            let t = $("#luckysheetTableContent").get(0).getContext("2d");
            Vl(e, n),
                ha(e),
                ua(n),
                t.clearRect(0, 0, store.rowHeaderWidth * store.devicePixelRatio - 1, store.columnHeaderHeight * store.devicePixelRatio - 1)
        }
    }
    var Rr, Gt = lazyInit(() => {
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

export { $i, refreshRange, refreshAfterRowColChange, Ct, Gt, redrawGrid, Va, refreshGrid, refreshGridAll, recalcChangedRanges };
