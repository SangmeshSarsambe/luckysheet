import { A1, Ie, Ml, je } from "./000-runtime-header.js";
import { lsState } from "../engine/state.js";
import { Sl, me } from "./001-Sl.config.js";
import { Ze, h } from "./002-Ze.store.js";
import { B, Dt, Mt, de, fe } from "./003-Mt.js";
import { Q, vt } from "./010-vt.locale-index.js";
import { Jl, jt, pl } from "./012-jt.js";
import { Et, Ft, K, bt } from "./013-Et.store-getters.js";
import { Kt, lsDeepCopyArray, lsDeepCopyObject, we } from "./026-Kt.flowdata-control.js";
import { xl } from "./029-pn.js";
import { Nt, Oe, Yt } from "./030-Yt.js";
import { Pr, ot } from "./031-Pr.js";
import { Rt } from "./032-Xl.js";
import { Tr, dr, yl } from "./033-dr.js";
import { yn } from "./035-yn.js";
import { Pt, sl, zr } from "./036-zr.js";
import { Al } from "./038-Al.js";
import { At, fr } from "./039-fr.js";
import { Pa } from "./043-Pa.js";
import { Dl, kn } from "./044-kn.js";
import { Re, Vr } from "./045-Vr.image-ctrl.js";
import { Xe, pr } from "./046-pr.data-verification.js";
import { On, Sr, oa, sa } from "./047-sa.js";
import { Je, Pl } from "./049-Pl.js";
import { Ur, za } from "./051-za.js";
import { Hl, W } from "./053-Hl.freeze.js";
import { $t, rr } from "./054-rr.js";
import { Br, ia } from "./056-ia.js";
import { Be, on } from "./059-on.pivot-table.js";
import { Fi, Vl } from "./061-Fi.js";
import { Ct, Gt, He, Ye } from "./063-Gt.refresh-undo.js";
import { Jt, ne } from "./065-Jt.server-sync.js";
import { U, el } from "./066-el.dialogs.js";
import { $e, mr } from "./067-mr.condition-format.js";
import { qa, xt } from "./068-qa.selection-copy-paste.js";
import { Hr, tl } from "./069-Hr.js";
import { M, Ni } from "./072-Ni.js";
import { Cc, Tc, Ua, _c, _t, ja, nr, qn, wc, xc } from "./074-Li.formula-runtime-helpers.js";
import { Wa, ar, zi } from "./076-zi.js";
import { gl, ve } from "./077-gl.sheet-manage.js";
import { Ht, p } from "./078-Ht.formula-engine.js";
import { Fo, _n } from "./079-Fo.js";
import { Rl, ga } from "./089-ga.js";
import { Ar, Vo } from "./091-Vo.search-replace.js";
import { Xt, Yr, tt } from "./093-Xt.js";
import { be, nl } from "./098-nl.menu-button.js";
import { Dr, L, _shiftCrossSheetReference, ht, lt, xe } from "./099-ht.js";
import { Ky, Zy } from "./121-c1.js";

    var Wc = {};
    A1(Wc, {
        cancelFrozen: () => Uo,
        cancelRangeMerge: () => am,
        changLang: () => fy,
        checkTheStatusOfTheSelectedCells: () => Za,
        clearCell: () => Vp,
        clearRange: () => Ag,
        closeWebsocket: () => my,
        deleteCell: () => qp,
        deleteColumn: () => tg,
        deleteDataVerification: () => oy,
        deleteImage: () => cy,
        deleteRange: () => Dg,
        deleteRangeConditionalFormat: () => Rg,
        deleteRow: () => eg,
        deleteRowOrColumn: () => Hc,
        enterEditMode: () => Gp,
        exitEditMode: () => Up,
        find: () => em,
        frozenColumnRange: () => lm,
        frozenFirstColumn: () => jo,
        frozenFirstRow: () => qo,
        frozenRowRange: () => tm,
        getAllSheets: () => im,
        getCellValue: () => Hp,
        getColumnWidth: () => cg,
        getConfig: () => ry,
        getDefaultColWidth: () => hg,
        getDefaultRowHeight: () => ug,
        getImageOption: () => uy,
        getLuckysheetfile: () => ay,
        getRange: () => rm,
        getRangeArray: () => gg,
        getRangeAxis: () => fg,
        getRangeBoolean: () => kg,
        getRangeByTxt: () => py,
        getRangeDiagonal: () => vg,
        getRangeHtml: () => pg,
        getRangeJson: () => yg,
        getRangeValue: () => mg,
        getRangeValuesWithFlatte: () => dg,
        getRangeWithFlatten: () => jc,
        getRowHeight: () => sg,
        getScreenshot: () => Kg,
        getSheet: () => ty,
        getSheetData: () => ly,
        getTxtByRange: () => gy,
        getWorkbookName: () => Jg,
        hideColumn: () => ng,
        hideGridLines: () => Gg,
        hideRow: () => lg,
        hideRowOrColumn: () => Vc,
        insertColumn: () => Jp,
        insertColumnRight: () => Qp,
        insertImage: () => sy,
        insertRow: () => Kp,
        insertRowBottom: () => Zp,
        insertRowBottomOrColumnRight: () => Bc,
        insertRowOrColumn: () => Oc,
        matrixCalculation: () => Fg,
        matrixOperation: () => Mg,
        openSearchDialog: () => ky,
        pagerInit: () => Uc,
        redo: () => ey,
        refresh: () => Wg,
        refreshFormula: () => yy,
        refreshMenuButtonFocus: () => Gc,
        replace: () => jp,
        resize: () => Xg,
        scroll: () => Yg,
        setBothFrozen: () => Xp,
        setCellFormat: () => zc,
        setCellValue: () => Ka,
        updateCellValue: () => Ucv,
        refreshAll: () => rfa,
        pasteSpecialValuesSameColumn: (rowStartIndex, startColumnIndex, endColumnIndex, sheetName) => Psv,
        deleteBulkColumns: (startColumnIndex, endColumnIndex, sheetName) => Dcv,
        extendLastColumnUsingNativeLogic:(sheetName, extendCount = 5) => Ecv,
        clearUsedMemory: () => cum,
        validateCellValue: () => Vcv,
        findCirculareReference: () => Fcr,
        setColumnWidth: () => og,
        setConfig: () => ny,
        setDataVerification: () => iy,
        setHorizontalFrozen: () => Wp,
        setRangeConditionalFormat: () => Ig,
        setRangeConditionalFormatDefault: () => $g,
        setRangeFilter: () => _g,
        setRangeFormat: () => xg,
        setRangeMerge: () => Cg,
        setRangeShow: () => bg,
        setRangeSort: () => Tg,
        setRangeSortMulti: () => Sg,
        setRangeValue: () => wg,
        setRowHeight: () => ig,
        setSheetActive: () => Og,
        setSheetAdd: () => Eg,
        setSheetColor: () => Hg,
        setSheetCopy: () => Pg,
        setSheetDelete: () => Ng,
        setSheetHide: () => Lg,
        setSheetMove: () => Vg,
        setSheetName: () => Bg,
        setSheetOrder: () => qg,
        setSheetShow: () => zg,
        setSheetZoom: () => jg,
        setSingleRangeFormat: () => nm,
        setVerticalFrozen: () => Yp,
        setWorkbookName: () => Zg,
        showColumn: () => ag,
        showGridLines: () => Ug,
        showRow: () => rg,
        showRowOrColumn: () => qc,
        toJson: () => Go,
        transToCellData: () => hy,
        transToData: () => dy,
        undo: () => Qg,
        updataSheet: () => vy
    });
    function Hp(e, n, t = {}) {
        if (!B(e) || !B(n))
            return U.info("Arguments row or column cannot be null or undefined.", "");
        let l = K(h.currentSheetIndex), { type: a = "v", order: o = l } = je({}, t), u = h.luckysheetfile[o].data[e][n], d;
        if (L(u) == "object") {
            if (d = u[a],
                a == "f" && d != null)
                d = p.functionHTMLGenerate(d);
            else if (a == "f")
                d = u.v;
            else if (u && u.ct) {
                if (u.ct.fa == "yyyy-MM-dd")
                    d = u.m;
                else if (u.ct.hasOwnProperty("t") && u.ct.t === "inlineStr") {
                    let f = u.ct.s;
                    f && (d = f.map(m => m.v).join(""))
                }
            }
        }
        return d == null && (d = null),
            d
    }
    function Ka(e, n, t, l = {}) {
        if (!B(e) || !B(n))
            return U.info("The row or column parameter is invalid.", "");
        let { order: a = K(h.currentSheetIndex), isRefresh: o = !0, triggerBeforeUpdate: s = !0, triggerUpdated: u = !0, success: d } = je({}, l)
            , f = h.luckysheetfile[a];
        if (f == null)
            return U.info("The order parameter is invalid.", "");
        if (s && !Je.createHookFunction("cellUpdateBefore", e, n, t, o))
            return;
        let m = f.data;
        o && (m = lsDeepCopyArray(f.data)),
            m.length == 0 && (m = ve.buildGridData(f));
        let g;
        h.flowdata[e] && h.flowdata[e][n] && (g = JSON.stringify(h.flowdata[e][n]));
        let y = {
            bg: 1,
            ff: 1,
            fc: 1,
            bl: 1,
            it: 1,
            fs: 1,
            cl: 1,
            un: 1,
            vt: 1,
            ht: 1,
            mc: 1,
            tr: 1,
            tb: 1,
            rt: 1,
            qp: 1
        };
        if (t == null || t.toString().length == 0)
            p.delFunctionGroup(e, n),
                At(e, n, m, t);
        else if (t instanceof Object) {
            let v = {};
            fe(m[e]) && (m[e] = {}),
                fe(m[e][n]) && (m[e][n] = {});
            let k = m[e][n];
            t.f != null && t.v == null ? (v.f = t.f,
                t.ct != null && (v.ct = t.ct),
                m = p.updatecell(e, n, v, !1).data) : (t.ct != null && (v.ct = t.ct),
                    t.f != null && (v.f = t.f),
                    t.v != null ? v.v = t.v : v.v = k.v,
                    t.m != null && (v.m = t.m),
                    p.delFunctionGroup(e, n),
                    At(e, n, m, v));
            for (let b in t) {
                let w = t[b];
                b in y ? be.updateFormatCell(m, b, w, e, e, n, n) : k[b] = w
            }
            m[e][n] = k
        } else
            t.toString().substr(0, 1) == "=" || t.toString().substr(0, 5) == "<span" ? m = p.updatecell(e, n, t, !1).data : (p.delFunctionGroup(e, n),
                At(e, n, m, t));
        setTimeout(() => {
            let v;
            g && (v = JSON.parse(g)),
                u && Je.createHookFunction("cellUpdated", e, n, v, h.flowdata[e][n], o)
        }
            , 0),
            f.index == h.currentSheetIndex && o ? Ye(m, [{
                row: [e, e],
                column: [n, n]
            }]) : f.data = m,
            d && typeof d == "function" && d(m)
    }
    function Vcv(sheetObj, row, col, value, triggerUpdate = true, applyformat = false) {
        return p.execfunction(value, row, col, sheetObj.index);
    }
    function Fcr() {
        return p.circulareReferences(undefined, undefined, undefined, undefined, undefined, 0);
    }

    function Ucv(sheetObj, row, col, value, triggerUpdate = true, applyformat = false, bulkUpdate = false) {

        if (!sheetObj || !sheetObj.data) return;

        const flowdata = sheetObj.data;
        const a = p;   // formula engine

        let cell = flowdata[row][col] || {};
        let oldCell = JSON.parse(JSON.stringify(cell));  // clone ONLY this cell (light)

        let isFormula = false;
        let isPlainValue = false;
        let dynamicArrayPayload = null;
        let textValue = value;
        let needsRecalc = true;

        // -----------------------------------------------------------
        // 1. BASIC NORMALIZATION (same behavior as LuckySheet)
        // -----------------------------------------------------------
        if (!textValue && xl(cell)) {
            if (cell.ct) delete cell.ct.s;
            if (cell.ct) {
                cell.ct.t = "g";
                cell.ct.fa = "General";
            }
            textValue = "";
        }

        // -----------------------------------------------------------
        // 2. PRE-EVENT HOOK
        // -----------------------------------------------------------
        if (!Je.createHookFunction("cellUpdateBefore", row, col, textValue, triggerUpdate)) {
            a.cancelNormalSelected();
            return;
        }

        // -----------------------------------------------------------
        // 3. HANDLE FORMULA OR VALUE
        // -----------------------------------------------------------
        if (typeof textValue === "string" && textValue.startsWith("=") && textValue.length > 1) {

            // ✔ The cell is a formula → evaluate it
            const evalResult = a.execfunction(textValue, row, col, undefined, true);
            isFormula = true;
            if (applyformat)
                cell = { ...oldCell, "v": evalResult[1], "f": evalResult[2], "m": evalResult[1] };
            else
                cell = { "v": evalResult[1], "f": evalResult[2], "ct": { "fa": "General", "t": "n" }, "m": evalResult[1] };


            // handle sparklines / dynamic arrays
            if (evalResult.length === 4) {
                const meta = evalResult[3];

                if (meta.type === "sparklines") {
                    const sparkData = meta.data;
                    if (Array.isArray(sparkData) && typeof sparkData[0] !== "object") {
                        cell.v = sparkData[0];
                    } else {
                        cell.spl = sparkData;
                    }
                }

                if (meta.type === "dynamicArrayItem") {
                    dynamicArrayPayload = meta.data;
                }
            }

            needsRecalc = false;

        } else if (typeof textValue === "object") {

            // ✔ Input object may contain .f (formula)
            if (textValue.f && textValue.f.startsWith("=")) {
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
                const evalResult = a.execfunction(textValue.f, row, col, undefined, true);

                isFormula = true;
                textValue.v = evalResult[1];
                textValue.f = evalResult[2];

                if (evalResult.length === 4) {
                    const meta = evalResult[3];
                    if (meta.type === "sparklines") {
                        const sparkData = meta.data;
                        if (Array.isArray(sparkData) && typeof sparkData[0] !== "object") {
                            textValue.v = sparkData[0];
                        } else {
                            textValue.spl = sparkData;
                        }
                    }
                    if (meta.type === "dynamicArrayItem") {
                        dynamicArrayPayload = meta.data;
                    }
                }

                cell = textValue;
                needsRecalc = false;

            } else {
                // Normal raw object value (keep behavior)
                cell = { ...cell, ...textValue };
            }

        } else {
            // ✔ Plain value (not formula)
            isPlainValue = true;

            a.delFunctionGroup(row, col);

            if (textValue != null && textValue !== "") {
                // Non-null value: use At() for proper ct (cell-type) detection
                var _tmp = [[{ v: null }]];
                At(0, 0, _tmp, textValue);
                cell = { ...cell, ..._tmp[0][0] };
                needsRecalc = false;
            } else {
                // Deletion (null/empty value): clear the cell.
                // Use dependency-graph BFS via execFunctionGroup(row,col,null) to
                // efficiently recalc only impacted formulas (including cross-sheet).
                // Then write results to flowdata via groupValuesRefresh() and skip
                // the brute-force gc() fallback (which scans ALL formulas).
                cell = { ...cell, v: null, m: null };
                needsRecalc = false;
            }

            delete cell.f;
            delete cell.spl;

            if (cell.qp === 1 && ("" + textValue)[0] !== "'") {
                cell.qp = 0;
                if (cell.ct) {
                    cell.ct.fa = "General";
                    cell.ct.t = "n";
                }
            }
        }

        // -----------------------------------------------------------
        // 4. APPLY UPDATE (NO SHEET DEEP COPY)
        // -----------------------------------------------------------
        flowdata[row][col] = cell;

        if (isPlainValue) {
            if (textValue != null && textValue !== "") {
                a.execFunctionGroup(row, col, textValue);
            } else {
                // Deletion: trigger dependency-graph BFS for only impacted formulas.
                // execFunctionGroup(row,col,null) uses the dep-graph index (line 66786)
                // to find cross-sheet dependents via BFS, not brute-force full scan.
                // Must reset execFunctionExist to null so line 66768 builds execSet
                // from the (row,col,sheet) params instead of the stale [] from gc().
                a.execFunctionExist = null;
                a.execFunctionGroup(row, col, null);
                a.groupValuesRefresh();
            }
        }

        a.cancelNormalSelected();
        // -----------------------------------------------------------
        // 5. ROW HEIGHT CALC (cheap)
        // -----------------------------------------------------------
        let cfg = sheetObj.config || {};
        let rowChanged = false;

        if (!cfg.rowlen) cfg.rowlen = {};

        const cCell = flowdata[row][col];
        if ((cCell.tb === "2" && cCell.v != null) || (xl(cCell) && !cCell.mc)) {

            const defaultHeight = h.defaultrowlen;
            const canvas = document.getElementById("luckysheetTableContent").getContext("2d");

            if (!(cfg.customHeight && cfg.customHeight[row] === 1)) {
                const width = Rt(col)[1] - Rt(col)[0] - 2;
                const sizeInfo = Tr(cCell, canvas, { r: row, c: col, cellWidth: width });

                const newHeight = sizeInfo ? sizeInfo.textHeightAll + 2 : defaultHeight;

                if (newHeight > defaultHeight) {
                    cfg.rowlen[row] = newHeight;
                    rowChanged = true;
                }
            }
        }

        // -----------------------------------------------------------
        // 6. HANDLE DYNAMIC ARRAY
        // -----------------------------------------------------------
        let dynArray = null;
        if (dynamicArrayPayload) {
            dynArray = a.insertUpdateDynamicArray(dynamicArrayPayload);
        }

        const param = {
            dynamicArray: dynArray ? JSON.parse(JSON.stringify(dynArray)) : null,
            cfg: rowChanged ? cfg : undefined,
            RowlChange: rowChanged ? true : undefined
        };

        // -----------------------------------------------------------
        // 7. FIRE HOOK (ASYNC)
        // -----------------------------------------------------------
        setTimeout(() => {
            Je.createHookFunction("cellUpdated", row, col, oldCell, cell, triggerUpdate);
        }, 0);

        // -----------------------------------------------------------
        // 8. GLOBAL UPDATE (NO heavy deep-copy)
        // -----------------------------------------------------------
        if (triggerUpdate) {
            Ye(flowdata, [{ row: [row, row], column: [col, col] }], param, needsRecalc, !0, bulkUpdate);
            a.execFunctionGlobalData = null;
            lsState.compiledFormulas && lsState.compiledFormulas.clear();
        } else {
            return { data: flowdata, allParam: param };
        }
    }

    function rfa() {
        p.execFunctionGroup(void 0, void 0, void 0, void 0, void 0, false, undefined, true);
    }


       async function Psv(
        rowStartIndex,
        startColumnIndex,
        endColumnIndex,
        sheetName
    ) {


        const file = h.luckysheetfile.find(x => x.name === sheetName);
        if (!file) return;

        let flow = we.deepCopyFlowData(file.data);

        const totalRows = flow.length;
        const totalCols = flow[0].length;

        // -------------------------------
        // ✅ Validation
        // -------------------------------
        rowStartIndex =
            Number.isInteger(rowStartIndex) && rowStartIndex >= 0 && rowStartIndex < totalRows
                ? rowStartIndex
                : 0;

        startColumnIndex =
            Number.isInteger(startColumnIndex) && startColumnIndex >= 0 && startColumnIndex < totalCols
                ? startColumnIndex
                : 0;

        endColumnIndex =
            Number.isInteger(endColumnIndex) &&
                endColumnIndex >= startColumnIndex &&
                endColumnIndex < totalCols
                ? endColumnIndex
                : totalCols - 1;

        // -------------------------------
        // ✅ Build celldata quick map
        // -------------------------------
        const cellDataMap = new Map();
        if (Array.isArray(file.celldata)) {
            for (const cd of file.celldata) {
                cellDataMap.set(cd.r + ":" + cd.c, cd);
            }
        }

        // -------------------------------
        // ✅ Track calcChain removals
        // -------------------------------
        const removeSet = new Set();

        // -------------------------------
        // ✅ Core logic (FAST)
        // -------------------------------
        for (let c = startColumnIndex; c <= endColumnIndex; c++) {

            // Build source values for THIS column
            const sourceValues = [];

            for (let r = rowStartIndex; r < totalRows; r++) {
                const cell = flow[r][c];

                if (cell && typeof cell === "object") {

                    if (
                        typeof cell?.v === 'number' &&
                        cell.v > 0 && cell.v < 80000 &&
                        /(y|M|d|h|m|s|AM\/PM)/.test(cell?.ct?.fa)
                    ) {
                        cell.ct ??= {};
                        cell.ct.t = 'd';
                    }


                    const { f, spl, mc, ...clean } = cell;
                    sourceValues.push(clean);
                } else {
                    sourceValues.push(cell ?? null);
                }
            }

            // Paste back into SAME column
            for (let i = 0; i < sourceValues.length; i++) {
                const r = rowStartIndex + i;
                const key = r + ":" + c;

                // Remove formula from celldata
                const cd = cellDataMap.get(key);
                if (cd?.v?.f) {
                    delete cd.v.f;
                    delete cd.v.spl;
                }

                // Mark calcChain entry
                if (flow[r][c]?.f) {
                    removeSet.add(key);
                }

                // Assign value-only cell
                flow[r][c] = sourceValues[i]
                    ? { ...sourceValues[i] }
                    : null;
            }
        }

        // -------------------------------
        // ✅ Remove calcChain entries ONCE
        // -------------------------------
        if (Array.isArray(file.calcChain) && removeSet.size) {
            file.calcChain = file.calcChain.filter(
                item => !removeSet.has(item.r + ":" + item.c)
            );
        }
        if (p && p._dependencyInvalidate && p._dependencyIndexEnabled && p._dependencyIndexEnabled()) {
            p._dependencyInvalidate("paste-special-values");
        }

        // -------------------------------
        // ✅ Apply via standard pipeline (undo history + saveParam + indexed recalc + render)
        // -------------------------------
        const selectionRange = [{
            row: [rowStartIndex, totalRows - 1],
            column: [startColumnIndex, endColumnIndex]
        }];

        if (file.index === h.currentSheetIndex) {
            Ye(flow, selectionRange, { cfg: file.config }, true, true, false, file.data);
        } else {
            file.data = flow;
        }
        flow = null;
    }
    function Dcv(
        startCol,
        endCol,
        sheetName
    ) {
        const file = h.luckysheetfile.find(x => x.name === sheetName);
        if (!file) return;

        // Switch to target sheet
        h.currentSheetIndex = file.index;

        // Indicate column header delete
        h.luckysheetRightHeadClickIs = "column";

        // Build selection exactly how Luckysheet expects
        h.luckysheet_select_save = [{
            row: [0, file.data.length - 1],
            column: [startCol, endCol]
        }];

        // ✅ Trigger the SAME delete logic used by UI
        $("#luckysheet-del-selected").trigger("click");
    }   
    function Ecv(sheetName, extendCount = 5, lastUsedColumn=0) {
        function getLastUsedColumn(file) {
            const rows = file.data.length;
            const cols = file.data[0].length;

            for (let c = cols - 1; c >= 0; c--) {
                for (let r = 0; r < rows; r++) {
                    const cell = file.data[r][c];
                    if (cell != null && cell !== "") {
                        return c;
                    }
                }
            }
            return -1; // no data in sheet
        }
        

       



        const file = h.luckysheetfile.find(x => x.name === sheetName);
        if (!file) return;

        h.currentSheetIndex = file.index;

        const rowCount = file.data.length;
        const sourceCol = lastUsedColumn == 0 ? getLastUsedColumn(file) : lastUsedColumn;
        if (sourceCol === -1) return;

        // --------------------------------------------------
        // ✅ Ensure clipboardData exists (Luckysheet requires this)
        // --------------------------------------------------
        if (!window.clipboardData) {
            window.clipboardData = {
                _data: {},
                setData(type, value) {
                    this._data[type] = value;
                },
                getData(type) {
                    return this._data[type];
                }
            };
        }

        // --------------------------------------------------
        // 1️⃣ COPY: select last column
        // --------------------------------------------------
        h.luckysheetRightHeadClickIs = "column";
        h.luckysheet_select_save = [{
            row: [0, rowCount - 1],
            column: [sourceCol, sourceCol]
        }];

        // ✅ Copy using internal handler
        xt.copy(h.luckysheet_select_save);

        // --------------------------------------------------
        // 2️⃣ PASTE: extend to next `extendCount` columns
        // --------------------------------------------------
        h.luckysheet_select_save = [{
            row: [0, rowCount - 1],
            column: [sourceCol + 1, sourceCol + extendCount]
        }];

        // ✅ Paste using internal handler
        xt.pasteHandlerOfCopyPaste(h.luckysheet_copy_save);
    }    

    function cum() {
        // Ensure stacks exist as arrays (don’t leave them null)
        if (!Array.isArray(h.jfundo)) h.jfundo = [];
        if (!Array.isArray(h.jfredo)) h.jfredo = [];

        // Clear in place to keep observers/proxies bound
        h.jfundo.length = 0;
        h.jfredo.length = 0;

        // Update toolbar via your standard helpers (preferred)
        if (typeof Zy === 'function') Zy(0);           // Undo
        if (typeof Ky === 'function') Ky(0);           // Redo

        // Fallback: toggle classes if helpers aren’t available
        const $undo = $("#luckysheet-icon-undo");
        const $redo = $("#luckysheet-icon-redo");
        if ($undo.length) $undo.toggleClass("disabled", true);
        if ($redo.length) $redo.toggleClass("disabled", true);
    }
    function Vp(e, n, t = {}) {
        if (!B(e) || !B(n))
            return U.info("Arguments row and column cannot be null or undefined.", "");
        let l = K(h.currentSheetIndex)
            , { order: a = l, success: o } = je({}, t)
            , s = lsDeepCopyArray(h.luckysheetfile[a].data)
            , u = s[e][n];
        L(u) == "object" ? (delete u.m,
            delete u.v,
            u.f != null && (delete u.f,
                p.delFunctionGroup(e, n, a),
                delete u.spl)) : u = null,
            a === l ? (Ye(s, [{
                row: [e, e],
                column: [n, n]
            }], void 0, !1), p.execFunctionGroup(e, n, null, l)) : h.luckysheetfile[a].data = s,
            o && typeof o == "function" && o(u)
    }
    function qp(e, n, t, l = {}) {
        if (!e || ["left", "up"].indexOf(e) < 0)
            return U.info("Arguments move cannot be null or undefined and its value must be 'left' or 'up'", "");
        if (!B(n) || !B(t))
            return U.info("Arguments row and column cannot be null or undefined.", "");
        let o = K(h.currentSheetIndex), { order: s = o, success: u } = je({}, l), d = "move" + e.replace(e[0], e[0].toUpperCase()), f;
        s && h.luckysheetfile[s] && (f = h.luckysheetfile[s].index),
            oa(d, n, n, t, t, f),
            u && typeof u == "function" && u()
    }
    function zc(e, n, t, l, a = {}) {
        if (!B(e) || !B(n))
            return U.info("Arguments row or column cannot be null or undefined.", "");
        if (!t)
            return U.info("Arguments attr cannot be null or undefined.", "");
        let o = K(h.currentSheetIndex)
            , { order: s = o, success: u } = je({}, a)
            , d = h.luckysheetfile[s];
        if (d == null)
            return U.info("The order parameter is invalid.", "");
        let f = lsDeepCopyArray(d.data);
        f.length == 0 && (f = ve.buildGridData(d));
        let m = f[e][n] || {}
            , g = lsDeepCopyObject(d.config);
        if (t == "ct" && (!l || !l.hasOwnProperty("fa") || !l.hasOwnProperty("t")))
            return new TypeError("While set attribute 'ct' to cell, the value must have property 'fa' and 't'");
        if (t == "bd") {
            g.borderInfo == null && (g.borderInfo = []);
            let y = je({
                rangeType: "range",
                borderType: "border-all",
                color: "#000",
                style: "1",
                range: [{
                    column: [n, n],
                    row: [e, e]
                }]
            }, l);
            g.borderInfo.push(y)
        } else
            m[t] = l;
        f[e][n] = m,
            d.index == h.currentSheetIndex ? (d.config = g,
                h.config = g,
                Ye(f, [{
                    row: [e, e],
                    column: [n, n]
                }])) : (d.config = g,
                    d.data = f),
            u && typeof u == "function" && u(m)
    }
    function em(e, n = {}) {
        if (!e && e != 0)
            return U.info("Search content cannot be null or empty", "");
        let t = K(h.currentSheetIndex)
            , { isRegularExpression: l = !1, isWholeWord: a = !1, isCaseSensitive: o = !1, order: s = t, type: u = "m" } = je({}, n)
            , d = h.luckysheetfile[s].data
            , f = [];
        for (let m = 0; m < d.length; m++) {
            let g = d[m];
            for (let y = 0; y < g.length; y++) {
                let v = g[y];
                if (!!v)
                    if (v.row = m,
                        v.column = y,
                        a)
                        o ? e.toString() == v[u] && f.push(v) : v[u] && e.toString().toLowerCase() == v[u].toLowerCase() && f.push(v);
                    else if (l) {
                        let k;
                        o ? k = new RegExp(M.getRegExpStr(e), "g") : k = new RegExp(M.getRegExpStr(e), "ig"),
                            k.test(v[u]) && f.push(v)
                    } else
                        o ? new RegExp(M.getRegExpStr(e), "g").test(v[u]) && f.push(v) : new RegExp(M.getRegExpStr(e), "ig").test(v[u]) && f.push(v)
            }
        }
        return f
    }
    function jp(e, n, t = {}) {
        let l = em(e, t)
            , a = K(h.currentSheetIndex)
            , { order: o = a } = je({}, t)
            , s = h.luckysheetfile[o];
        if (s == null)
            return U.info("The order parameter is invalid.", "");
        let u = lsDeepCopyArray(s.data);
        l.forEach(f => {
            f.m = n,
                Ka(f.row, f.column, n, {
                    order: o,
                    isRefresh: !1
                })
        }
        );
        let d = lsDeepCopyArray(s.data);
        return s.data.length = 0,
            s.data.push(...u),
            s.index == h.currentSheetIndex && Ye(d, void 0, void 0, !0, !1),
            He(),
            t.success && typeof t.success == "function" && t.success(l),
            l
    }
    function Up(e = {}) {
        parseInt($("#luckysheet-input-box").css("top")) > 0 && ($("#luckysheet-formula-search-c").is(":visible") && p.searchFunctionCell != null ? p.searchFunctionEnter($("#luckysheet-formula-search-c").find(".luckysheet-formula-search-item-active")) : (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
            h.luckysheet_select_save = [{
                row: [h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[0]],
                column: [h.luckysheetCellUpdate[1], h.luckysheetCellUpdate[1]],
                row_focus: h.luckysheetCellUpdate[0],
                column_focus: h.luckysheetCellUpdate[1]
            }]),
            $("#luckysheet-search-formula-parm").is(":visible") && $("#luckysheet-search-formula-parm").hide(),
            $("#luckysheet-search-formula-parm-select").is(":visible") && $("#luckysheet-search-formula-parm-select").hide()),
            e.success && typeof e.success == "function" && e.success()
    }
    function Gp(e = {}) {
        if (!$("#luckysheet-conditionformat-dialog").is(":visible")) {
            if ($("#luckysheet-cell-selected").is(":visible")) {
                let n = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
                    , t = n.row_focus
                    , l = n.column_focus;
                Rl(t, l, h.flowdata)
            }
            e.success && typeof e.success == "function" && e.success()
        }
    }
    function qo(e) {
        if (W.saveFrozen("freezenRow", e),
            !e || e == K(h.currentSheetIndex)) {
            let n, t, l;
            if (W.freezenRealFirstRowColumn) {
                let a = 0;
                l = h.visibledatarow[a] - 2 + h.columnHeaderHeight,
                    n = [h.visibledatarow[a], a + 1, 0, W.cutVolumn(h.visibledatarow, a + 1), l]
            } else {
                let a = $("#luckysheet-cell-main").scrollTop();
                t = ot(h.visibledatarow, a),
                    t == -1 && (t = 0),
                    l = h.visibledatarow[t] - 2 - a + h.columnHeaderHeight,
                    n = [h.visibledatarow[t], t + 1, a, W.cutVolumn(h.visibledatarow, t + 1), l]
            }
            W.saveFreezen(n, l, null, null),
                W.freezenverticaldata != null && (W.cancelFreezenVertical(),
                    W.createAssistCanvas(),
                    He()),
                W.createFreezenHorizontal(n, l),
                W.createAssistCanvas(),
                He()
        }
    }
    function jo(e) {
        if (W.saveFrozen("freezenColumn", e),
            !e || e == K(h.currentSheetIndex)) {
            let n, t, l;
            if (W.freezenRealFirstRowColumn)
                t = 0,
                    l = h.visibledatacolumn[t] - 2 + h.rowHeaderWidth,
                    n = [h.visibledatacolumn[t], t + 1, 0, W.cutVolumn(h.visibledatacolumn, t + 1), l];
            else {
                let a = $("#luckysheet-cell-main").scrollLeft();
                t = ot(h.visibledatacolumn, a),
                    t == -1 && (t = 0),
                    l = h.visibledatacolumn[t] - 2 - a + h.rowHeaderWidth,
                    n = [h.visibledatacolumn[t], t + 1, a, W.cutVolumn(h.visibledatacolumn, t + 1), l]
            }
            W.saveFreezen(null, null, n, l),
                W.freezenhorizontaldata != null && (W.cancelFreezenHorizontal(),
                    W.createAssistCanvas(),
                    He()),
                W.createFreezenVertical(n, l),
                W.createAssistCanvas(),
                He()
        }
    }
    function tm(e, n) {
        let t = Q().freezen;
        if (!e || !e.hasOwnProperty("row_focus") && !p.iscelldata(e)) {
            de() ? alert(t.noSeletionError) : U.info(t.noSeletionError, "");
            return
        }
        if (typeof e == "string" && p.iscelldata(e) && (e = p.getcellrange(e),
            e = {
                row_focus: e.row[0],
                column_focus: e.column[0]
            }),
            W.saveFrozen("freezenRowRange", n, e),
            !n || n == K(h.currentSheetIndex)) {
            let l = $("#luckysheet-cell-main").scrollTop()
                , a = ot(h.visibledatarow, l)
                , o = e.row_focus;
            o > a && (a = o),
                a == -1 && (a = 0);
            let s = h.visibledatarow[a] - 2 - l + h.columnHeaderHeight
                , u = [h.visibledatarow[a], a + 1, l, W.cutVolumn(h.visibledatarow, a + 1), s];
            W.saveFreezen(u, s, null, null),
                W.freezenverticaldata != null && (W.cancelFreezenVertical(),
                    W.createAssistCanvas(),
                    He()),
                W.createFreezenHorizontal(u, s),
                W.createAssistCanvas(),
                He()
        }
    }
    function lm(e, n) {
        let t = Q().freezen
            , l = typeof e == "string" && p.iscelldata(e);
        if (!e || !e.hasOwnProperty("column_focus") && !l) {
            de() ? alert(t.noSeletionError) : U.info(t.noSeletionError, "");
            return
        }
        if (l && (e = p.getcellrange(e),
            e = {
                row_focus: e.row[0],
                column_focus: e.column[0]
            }),
            W.saveFrozen("freezenColumnRange", n, e),
            !n || n == K(h.currentSheetIndex)) {
            let a = $("#luckysheet-cell-main").scrollLeft()
                , o = ot(h.visibledatacolumn, a)
                , s = e.column_focus;
            s > o && (o = s),
                o == -1 && (o = 0);
            let u = h.visibledatacolumn[o] - 2 - a + h.rowHeaderWidth
                , d = [h.visibledatacolumn[o], o + 1, a, W.cutVolumn(h.visibledatacolumn, o + 1), u];
            W.saveFreezen(null, null, d, u),
                W.freezenhorizontaldata != null && (W.cancelFreezenHorizontal(),
                    W.createAssistCanvas(),
                    He()),
                W.createFreezenVertical(d, u),
                W.createAssistCanvas(),
                He()
        }
    }
    function Uo(e) {
        W.saveFrozen("freezenCancel", e),
            (!e || e == K(h.currentSheetIndex)) && (W.freezenverticaldata != null && W.cancelFreezenVertical(),
                W.freezenhorizontaldata != null && W.cancelFreezenHorizontal(),
                W.createAssistCanvas(),
                He())
    }
    function Wp(e, n = {}) {
        let t = K(h.currentSheetIndex)
            , { range: l, order: a = t, success: o } = je({}, n);
        Uo(a),
            e ? tm(l, a) : qo(a),
            o && typeof o == "function" && o()
    }
    function Yp(e, n = {}) {
        let t = K(h.currentSheetIndex)
            , { range: l, order: a = t, success: o } = je({}, n);
        Uo(a),
            e ? lm(l, a) : jo(a),
            o && typeof o == "function" && o()
    }
    function Xp(e, n = {}) {
        let t = K(h.currentSheetIndex)
            , { range: l, order: a = t, success: o } = je({}, n)
            , s = !a || a == K(h.currentSheetIndex)
            , u = Q().freezen;
        if (Uo(a),
            e) {
            W.saveFrozen("freezenRCRange", a, l);
            let d = typeof l == "string" && p.iscelldata(l);
            if (s) {
                if ((!l || !(l.hasOwnProperty("column_focus") && l.hasOwnProperty("row_focus"))) && !d) {
                    de() ? alert(u.noSeletionError) : U.info(u.noSeletionError, "");
                    return
                }
                d && (l = p.getcellrange(l),
                    l = {
                        row_focus: l.row[0],
                        column_focus: l.column[0]
                    });
                let f = $("#luckysheet-cell-main").scrollTop()
                    , m = ot(h.visibledatarow, f)
                    , g = l.row_focus;
                g > m && (m = g),
                    m == -1 && (m = 0);
                let y = h.visibledatarow[m] - 2 - f + h.columnHeaderHeight
                    , v = [h.visibledatarow[m], m + 1, f, W.cutVolumn(h.visibledatarow, m + 1), y];
                W.saveFreezen(v, y, null, null),
                    W.createFreezenHorizontal(v, y);
                let k = $("#luckysheet-cell-main").scrollLeft()
                    , b = ot(h.visibledatacolumn, k)
                    , w = l.column_focus;
                w > b && (b = w),
                    b == -1 && (b = 0);
                let x = h.visibledatacolumn[b] - 2 - k + h.rowHeaderWidth
                    , C = [h.visibledatacolumn[b], b + 1, k, W.cutVolumn(h.visibledatacolumn, b + 1), x];
                W.saveFreezen(null, null, C, x),
                    W.createFreezenVertical(C, x),
                    W.createAssistCanvas(),
                    He()
            }
        } else if (W.saveFrozen("freezenRC", a),
            s) {
            let d = $("#luckysheet-cell-main").scrollTop()
                , f = ot(h.visibledatarow, d);
            f == -1 && (f = 0);
            let m = h.visibledatarow[f] - 2 - d + h.columnHeaderHeight
                , g = [h.visibledatarow[f], f + 1, d, W.cutVolumn(h.visibledatarow, f + 1), m];
            W.saveFreezen(g, m, null, null),
                W.createFreezenHorizontal(g, m);
            let y = $("#luckysheet-cell-main").scrollLeft()
                , v = ot(h.visibledatacolumn, y);
            v == -1 && (v = 0);
            let k = h.visibledatacolumn[v] - 2 - y + h.rowHeaderWidth
                , b = [h.visibledatacolumn[v], v + 1, y, W.cutVolumn(h.visibledatacolumn, v + 1), k];
            W.saveFreezen(null, null, b, k),
                W.createFreezenVertical(b, k),
                W.createAssistCanvas(),
                He()
        }
    }
    function Oc(e, n = 0, t = {}) {
        if (!B(n))
            return U.info("The index parameter is invalid.", "");
        let l = K(h.currentSheetIndex)
            , { number: a = 1, order: o = l, success: s } = je({}, t)
            , d = Q().info;
        if (!B(a)) {
            de() ? alert(d.tipInputNumber) : U.info(d.tipInputNumber, "");
            return
        }
        if (a = parseInt(a),
            a < 1 || a > 100) {
            de() ? alert(d.tipInputNumberLimit) : U.info(d.tipInputNumberLimit, "");
            return
        }
        let f;
        isNaN(o) || h.luckysheetfile[o] && (f = h.luckysheetfile[o].index),
            Sr(e, n, a, "lefttop", f),
            (f == null || f == h.currentSheetIndex) && typeof _shiftCrossSheetReference === "function" && _shiftCrossSheetReference({
                type: e === "row" ? "insertRow" : "insertCol",
                sheetIndex: h.currentSheetIndex,
                rowIndex: e === "row" ? n : void 0,
                colIndex: e === "column" ? n : void 0,
                rowCount: e === "row" ? a : void 0,
                colCount: e === "column" ? a : void 0
            }),
            s && typeof s == "function" && s()
    }
    function Bc(e, n = 0, t = {}) {
        if (!B(n))
            return U.info("The index parameter is invalid.", "");
        let l = K(h.currentSheetIndex)
            , { number: a = 1, order: o = l, success: s } = je({}, t)
            , d = Q().info;
        if (!B(a)) {
            de() ? alert(d.tipInputNumber) : U.info(d.tipInputNumber, "");
            return
        }
        if (a = parseInt(a),
            a < 1 || a > 100) {
            de() ? alert(d.tipInputNumberLimit) : U.info(d.tipInputNumberLimit, "");
            return
        }
        let f;
        o && h.luckysheetfile[o] && (f = h.luckysheetfile[o].index),
            Sr(e, n, a, "rightbottom", f),
            (f == null || f == h.currentSheetIndex) && typeof _shiftCrossSheetReference === "function" && _shiftCrossSheetReference({
                type: e === "row" ? "insertRow" : "insertCol",
                sheetIndex: h.currentSheetIndex,
                rowIndex: e === "row" ? n + 1 : void 0,
                colIndex: e === "column" ? n + 1 : void 0,
                rowCount: e === "row" ? a : void 0,
                colCount: e === "column" ? a : void 0
            }),
            s && typeof s == "function" && s()
    }
    function Kp(e = 0, n = {}) {
        Oc("row", e, n)
    }
    function Zp(e = 0, n = {}) {
        Bc("row", e, n)
    }
    function Jp(e = 0, n = {}) {
        Oc("column", e, n)
    }
    function Qp(e = 0, n = {}) {
        Bc("column", e, n)
    }
    function Hc(e, n, t, l = {}) {
        if (!B(n) || !B(t))
            return U.info("Please enter the index for deleting rows or columns correctly.", "");
        let a = K(h.currentSheetIndex), { order: o = a, success: s } = je({}, l), u;
        o && h.luckysheetfile[o] && (u = h.luckysheetfile[o].index),
            On(e, n, t, u),
            (u == null || u == h.currentSheetIndex) && typeof _shiftCrossSheetReference === "function" && _shiftCrossSheetReference({
                type: e === "row" ? "deleteRow" : "deleteCol",
                sheetIndex: h.currentSheetIndex,
                rowIndex: e === "row" ? n : void 0,
                colIndex: e === "column" ? n : void 0,
                rowCount: e === "row" ? t - n + 1 : void 0,
                colCount: e === "column" ? t - n + 1 : void 0
            }),
            s && typeof s == "function" && s()
    }
    function eg(e, n, t = {}) {
        Hc("row", e, n, t)
    }
    function tg(e, n, t = {}) {
        Hc("column", e, n, t)
    }
    function Vc(e, n, t, l = {}) {
        if (!B(n) || !B(t))
            return U.info("Please enter the index for deleting rows or columns correctly.", "");
        let a = K(h.currentSheetIndex)
            , { order: o = a, saveParam: s = !0, success: u } = je({}, l)
            , d = h.luckysheetfile[o]
            , f = e === "row" ? "rowhidden" : "colhidden"
            , m = lsDeepCopyObject(d.config);
        m[f] == null && (m[f] = {});
        for (let g = n; g <= t; g++)
            m[f][g] = 0;
        if (h.clearjfundo) {
            let g = {};
            g.type = e === "row" ? "showHidRows" : "showHidCols",
                g.sheetIndex = d.index,
                g.config = lsDeepCopyObject(d.config),
                g.curconfig = m,
                h.jfundo.length = 0,
                h.jfredo.push(g)
        }
        h.luckysheetfile[o].config = m,
            s && ne.saveParam("cg", d.index, m[f], {
                k: f
            }),
            o == a && (h.config = m,
                Ct(h.flowdata.length, h.flowdata[0].length)),
            u && typeof u == "function" && u()
    }
    function qc(e, n, t, l = {}) {
        if (!B(n) || !B(t))
            return U.info("Please enter the index for deleting rows or columns correctly.", "");
        let a = K(h.currentSheetIndex)
            , { order: o = a, saveParam: s = !0, success: u } = je({}, l)
            , d = h.luckysheetfile[o]
            , f = e === "row" ? "rowhidden" : "colhidden"
            , m = lsDeepCopyObject(d.config);
        if (m[f] != null) {
            for (let g = n; g <= t; g++)
                delete m[f][g];
            if (h.clearjfundo) {
                let g = {};
                g.type = e === "row" ? "showHidRows" : "showHidCols",
                    g.sheetIndex = d.index,
                    g.config = lsDeepCopyObject(d.config),
                    g.curconfig = m,
                    h.jfundo.length = 0,
                    h.jfredo.push(g)
            }
            h.luckysheetfile[o].config = h.config,
                s && ne.saveParam("cg", d.index, m[f], {
                    k: f
                }),
                o === a && (h.config = m,
                    Ct(h.flowdata.length, h.flowdata[0].length)),
                u && typeof u == "function" && u()
        }
    }
    function lg(e, n, t = {}) {
        Vc("row", e, n, t)
    }
    function rg(e, n, t = {}) {
        qc("row", e, n, t)
    }
    function ng(e, n, t = {}) {
        Vc("column", e, n, t)
    }
    function ag(e, n, t = {}) {
        qc("column", e, n, t)
    }
    function ig(e, n = {}) {
        if (L(e) != "object")
            return U.info("The rowInfo parameter is invalid.", "");
        let { order: t = K(h.currentSheetIndex), success: l } = je({}, n)
            , a = h.luckysheetfile[t];
        if (a == null)
            return U.info("The order parameter is invalid.", "");
        let o = lsDeepCopyObject(a.config);
        o.rowlen == null && (o.rowlen = {});
        for (let s in e)
            if (parseInt(s) >= 0) {
                let u = e[s];
                u === "auto" ? o.rowlen[parseInt(s)] = u : Number(u) >= 0 && (o.rowlen[parseInt(s)] = Number(u))
            }
        a.config = o,
            ne.saveParam("cg", a.index, o.rowlen, {
                k: "rowlen"
            }),
            a.index == h.currentSheetIndex && (h.config = o,
                Ct(h.flowdata.length, h.flowdata[0].length)),
            l && typeof l == "function" && l()
    }
    function og(e, n = {}) {
        if (L(e) != "object")
            return U.info("The columnInfo parameter is invalid.", "");
        let { order: t = K(h.currentSheetIndex), success: l } = je({}, n)
            , a = h.luckysheetfile[t];
        if (a == null)
            return U.info("The order parameter is invalid.", "");
        let o = lsDeepCopyObject(a.config);
        o.columnlen == null && (o.columnlen = {});
        for (let s in e)
            if (parseInt(s) >= 0) {
                let u = e[s];
                u === "auto" ? o.columnlen[parseInt(s)] = u : Number(u) >= 0 && (o.columnlen[parseInt(s)] = Number(u))
            }
        a.config = o,
            ne.saveParam("cg", a.index, o.columnlen, {
                k: "columnlen"
            }),
            a.index == h.currentSheetIndex && (h.config = o,
                Ct(h.flowdata.length, h.flowdata[0].length)),
            l && typeof l == "function" && l()
    }
    function sg(e, n = {}) {
        if (L(e) != "array" || e.length == 0)
            return U.info("The rowInfo parameter is invalid.", "");
        let { order: t = K(h.currentSheetIndex), success: l } = je({}, n)
            , a = h.luckysheetfile[t];
        if (a == null)
            return U.info("The order parameter is invalid.", "");
        let s = lsDeepCopyObject(a.config).rowlen || {}
            , u = {};
        return e.forEach(d => {
            if (parseInt(d) >= 0) {
                let f = s[parseInt(d)] || h.defaultrowlen;
                u[parseInt(d)] = f
            }
        }
        ),
            setTimeout(() => {
                l && typeof l == "function" && l()
            }
                , 1),
            u
    }
    function cg(e, n = {}) {
        if (L(e) != "array" || e.length == 0)
            return U.info("The columnInfo parameter is invalid.", "");
        let { order: t = K(h.currentSheetIndex), success: l } = je({}, n)
            , a = h.luckysheetfile[t];
        if (a == null)
            return U.info("The order parameter is invalid.", "");
        let s = lsDeepCopyObject(a.config).columnlen || {}
            , u = {};
        return e.forEach(d => {
            if (parseInt(d) >= 0) {
                let f = s[parseInt(d)] || h.defaultcollen;
                u[parseInt(d)] = f
            }
        }
        ),
            setTimeout(() => {
                l && typeof l == "function" && l()
            }
                , 1),
            u
    }
    function ug(e = {}) {
        let { order: n = K(h.currentSheetIndex), success: t } = je({}, e);
        return setTimeout(() => {
            t && typeof t == "function" && t()
        }
            , 1),
            h.luckysheetfile[n].defaultRowHeight || h.defaultrowlen
    }
    function hg(e = {}) {
        let { order: n = K(h.currentSheetIndex), success: t } = je({}, e);
        return setTimeout(() => {
            t && typeof t == "function" && t()
        }
            , 1),
            h.luckysheetfile[n].defaultColWidth || h.defaultcollen
    }
    function rm() {
        let e = JSON.parse(JSON.stringify(h.luckysheet_select_save))
            , n = [];
        for (let t = 0; t < e.length; t++) {
            let l = e[t]
                , a = {
                    row: l.row,
                    column: l.column
                };
            n.push(a)
        }
        return n
    }
    function jc(e) {
        e = e || rm();
        let n = [];
        return e.forEach(t => {
            let l = t.row
                , a = t.column;
            for (let o = l[0]; o <= l[1]; o++)
                for (let s = a[0]; s <= a[1]; s++)
                    n.push({
                        r: o,
                        c: s
                    })
        }
        ),
            n
    }
    function dg(e) {
        e = e || jc();
        let n = [];
        return e.forEach(t => {
            n.push(h.flowdata[t.r][t.c])
        }
        ),
            n
    }
    function fg() {
        let e = []
            , n = JSON.parse(JSON.stringify(h.luckysheet_select_save))
            , t = h.currentSheetIndex;
        return n.forEach(l => {
            let a = bt(t, {
                column: l.column,
                row: l.row
            });
            e.push(a)
        }
        ),
            e
    }
    function mg(e = {}) {
        let n = K(h.currentSheetIndex)
            , { range: t, order: l = n } = je({}, e)
            , a = h.luckysheetfile[l];
        if (!t || typeof t == "object")
            return Nt(t, a.index);
        if (typeof t == "string") {
            if (p.iscelldata(t))
                return Nt(p.getcellrange(t), a.index);
            U.info("The range is invalid, please check range parameter.", "")
        }
    }
    function pg(e = {}) {
        let { range: n = h.luckysheet_select_save, order: t = K(h.currentSheetIndex), success: l } = je({}, e);
        if (n = JSON.parse(JSON.stringify(n)),
            L(n) == "string") {
            if (!p.iscelldata(n))
                return U.info("The range parameter is invalid.", "");
            let v = p.getcellrange(n);
            n = [{
                row: v.row,
                column: v.column
            }]
        } else if (L(n) == "object") {
            if (n.row == null || n.column == null)
                return U.info("The range parameter is invalid.", "");
            n = [{
                row: n.row,
                column: n.column
            }]
        }
        if (L(n) != "array")
            return U.info("The range parameter is invalid.", "");
        let a = h.luckysheetfile[t];
        if (a == null)
            return U.info("The order parameter is invalid.", "");
        let o = lsDeepCopyObject(a.config);
        if (o.merge != null) {
            let v = !1;
            for (let k = 0; k < n.length; k++) {
                let b = n[k].row[0]
                    , w = n[k].row[1]
                    , x = n[k].column[0]
                    , C = n[k].column[1];
                if (v = Dt(o, b, w, x, C),
                    v)
                    break
            }
            if (v)
                return U.info("Cannot perform this operation on partially merged cells", "")
        }
        let s = lsDeepCopyArray(a.luckysheet_conditionformat_save);
        if (n.length > 1 && s.length > 0) {
            let v = !1
                , k = $e.getComputeMap(a.index);
            for (let b = 0; b < n.length; b++) {
                let w = n[b].row[0]
                    , x = n[b].row[1]
                    , C = n[b].column[0]
                    , S = n[b].column[1];
                for (let _ = w; _ <= x; _++) {
                    for (let T = C; T <= S; T++)
                        if ($e.checksCF(_, T, k) != null) {
                            v = !0;
                            break
                        }
                    if (v)
                        break
                }
                if (v)
                    break
            }
            if (v)
                return U.info("Cannot perform this operation on multiple selection areas, please select a single area", "")
        }
        if (n.length > 1) {
            let v = !0
                , k = n[0].row[0]
                , b = n[0].row[1]
                , w = !0
                , x = n[0].column[0]
                , C = n[0].column[1];
            for (let S = 1; S < n.length; S++)
                (n[S].row[0] != k || n[S].row[1] != b) && (v = !1),
                    (n[S].column[0] != x || n[S].column[1] != C) && (w = !1);
            if (!v && !w || Yr(n))
                return U.info("Cannot perform this operation on multiple selection areas, please select a single area", "")
        }
        let u = []
            , d = [];
        for (let v = 0; v < n.length; v++) {
            let k = n[v].row[0]
                , b = n[v].row[1]
                , w = n[v].column[0]
                , x = n[v].column[1];
            for (let C = k; C <= b; C++)
                if (!(o.rowhidden != null && o.rowhidden[C] != null)) {
                    u.includes(C) || u.push(C);
                    for (let S = w; S <= x; S++)
                        o.colhidden != null && o.colhidden[S] != null || d.includes(S) || d.push(S)
                }
        }
        let f;
        o.borderInfo && o.borderInfo.length > 0 && (f = Ur(a.index));
        let m = a.data;
        (m == null || m.length == 0) && (m = ve.buildGridData(a));
        let g = ""
            , y = "";
        u = u.sort((v, k) => v - k),
            d = d.sort((v, k) => v - k);
        for (let v = 0; v < u.length; v++) {
            let k = u[v];
            if (!(o.rowhidden != null && o.rowhidden[k] != null)) {
                g += "<tr>";
                for (let b = 0; b < d.length; b++) {
                    let w = d[b];
                    if (o.colhidden != null && o.colhidden[w] != null)
                        continue;
                    let x = '<td ${span} style="${style}">';
                    if (m[k] != null && m[k][w] != null) {
                        let C = ""
                            , S = "";
                        k == u[0] && (o.columnlen == null || o.columnlen[w.toString()] == null ? y += '<colgroup width="72px"></colgroup>' : y += '<colgroup width="' + o.columnlen[w.toString()] + 'px"></colgroup>'),
                            w == d[0] && (o.rowlen == null || o.rowlen[k.toString()] == null ? C += "height:19px;" : C += "height:" + o.rowlen[k.toString()] + "px;");
                        let _ = /^(w|W)((0?)|(0\.0+))$/, T;
                        if (m[k][w].ct != null && m[k][w].ct.fa != null && m[k][w].ct.fa.match(_) ? T = Oe(k, w, m) : T = Oe(k, w, m, "m"),
                            C += be.getStyleByCell(m, k, w),
                            L(m[k][w]) == "object" && "mc" in m[k][w])
                            if ("rs" in m[k][w].mc) {
                                if (S = 'rowspan="' + m[k][w].mc.rs + '" colspan="' + m[k][w].mc.cs + '"',
                                    f && f[k + "_" + w]) {
                                    let A = {
                                        color: {},
                                        style: {}
                                    }
                                        , R = {
                                            color: {},
                                            style: {}
                                        }
                                        , I = {
                                            color: {},
                                            style: {}
                                        }
                                        , F = {
                                            color: {},
                                            style: {}
                                        };
                                    for (let E = k; E < k + m[k][w].mc.rs; E++)
                                        for (let P = w; P < w + m[k][w].mc.cs; P++) {
                                            if (E == k && f[E + "_" + P] && f[E + "_" + P].t) {
                                                let z = f[E + "_" + P].t.style
                                                    , O = f[E + "_" + P].t.color;
                                                I.style[z] == null ? I.style[z] = 1 : I.style[z] = I.style[z] + 1,
                                                    I.color[O] == null ? I.color[O] = 1 : I.color[O] = I.color[O] + 1
                                            }
                                            if (E == k + m[k][w].mc.rs - 1 && f[E + "_" + P] && f[E + "_" + P].b) {
                                                let z = f[E + "_" + P].b.style
                                                    , O = f[E + "_" + P].b.color;
                                                F.style[z] == null ? F.style[z] = 1 : F.style[z] = F.style[z] + 1,
                                                    F.color[O] == null ? F.color[O] = 1 : F.color[O] = F.color[O] + 1
                                            }
                                            if (P == w && f[E + "_" + P] && f[E + "_" + P].l) {
                                                let z = f[k + "_" + w].l.style
                                                    , O = f[E + "_" + P].l.color;
                                                A.style[z] == null ? A.style[z] = 1 : A.style[z] = A.style[z] + 1,
                                                    A.color[O] == null ? A.color[O] = 1 : A.color[O] = A.color[O] + 1
                                            }
                                            if (P == w + m[k][w].mc.cs - 1 && f[E + "_" + P] && f[E + "_" + P].r) {
                                                let z = f[E + "_" + P].r.style
                                                    , O = f[E + "_" + P].r.color;
                                                R.style[z] == null ? R.style[z] = 1 : R.style[z] = R.style[z] + 1,
                                                    R.color[O] == null ? R.color[O] = 1 : R.color[O] = R.color[O] + 1
                                            }
                                        }
                                    let N = m[k][w].mc.rs
                                        , D = m[k][w].mc.cs;
                                    if (JSON.stringify(A).length > 23) {
                                        let E = null
                                            , P = null;
                                        for (let z in A.color)
                                            A.color[z] >= N / 2 && (E = z);
                                        for (let z in A.style)
                                            A.style[z] >= N / 2 && (P = z);
                                        E != null && P != null && (C += "border-left:" + xt.getHtmlBorderStyle(P, E))
                                    }
                                    if (JSON.stringify(R).length > 23) {
                                        let E = null
                                            , P = null;
                                        for (let z in R.color)
                                            R.color[z] >= N / 2 && (E = z);
                                        for (let z in R.style)
                                            R.style[z] >= N / 2 && (P = z);
                                        E != null && P != null && (C += "border-right:" + xt.getHtmlBorderStyle(P, E))
                                    }
                                    if (JSON.stringify(I).length > 23) {
                                        let E = null
                                            , P = null;
                                        for (let z in I.color)
                                            I.color[z] >= D / 2 && (E = z);
                                        for (let z in I.style)
                                            I.style[z] >= D / 2 && (P = z);
                                        E != null && P != null && (C += "border-top:" + xt.getHtmlBorderStyle(P, E))
                                    }
                                    if (JSON.stringify(F).length > 23) {
                                        let E = null
                                            , P = null;
                                        for (let z in F.color)
                                            F.color[z] >= D / 2 && (E = z);
                                        for (let z in F.style)
                                            F.style[z] >= D / 2 && (P = z);
                                        E != null && P != null && (C += "border-bottom:" + xt.getHtmlBorderStyle(P, E))
                                    }
                                }
                            } else
                                continue;
                        else if (f && f[k + "_" + w]) {
                            if (f[k + "_" + w].l) {
                                let A = f[k + "_" + w].l.style
                                    , R = f[k + "_" + w].l.color;
                                C += "border-left:" + xt.getHtmlBorderStyle(A, R)
                            }
                            if (f[k + "_" + w].r) {
                                let A = f[k + "_" + w].r.style
                                    , R = f[k + "_" + w].r.color;
                                C += "border-right:" + xt.getHtmlBorderStyle(A, R)
                            }
                            if (f[k + "_" + w].b) {
                                let A = f[k + "_" + w].b.style
                                    , R = f[k + "_" + w].b.color;
                                C += "border-bottom:" + xt.getHtmlBorderStyle(A, R)
                            }
                            if (f[k + "_" + w].t) {
                                let A = f[k + "_" + w].t.style
                                    , R = f[k + "_" + w].t.color;
                                C += "border-top:" + xt.getHtmlBorderStyle(A, R)
                            }
                        }
                        x = xe(x, {
                            style: C,
                            span: S
                        }),
                            T == null && (T = Oe(k, w, m)),
                            T == null && (T = " "),
                            x += T
                    } else {
                        let C = "";
                        if (f && f[k + "_" + w]) {
                            if (f[k + "_" + w].l) {
                                let S = f[k + "_" + w].l.style
                                    , _ = f[k + "_" + w].l.color;
                                C += "border-left:" + xt.getHtmlBorderStyle(S, _)
                            }
                            if (f[k + "_" + w].r) {
                                let S = f[k + "_" + w].r.style
                                    , _ = f[k + "_" + w].r.color;
                                C += "border-right:" + xt.getHtmlBorderStyle(S, _)
                            }
                            if (f[k + "_" + w].b) {
                                let S = f[k + "_" + w].b.style
                                    , _ = f[k + "_" + w].b.color;
                                C += "border-bottom:" + xt.getHtmlBorderStyle(S, _)
                            }
                            if (f[k + "_" + w].t) {
                                let S = f[k + "_" + w].t.style
                                    , _ = f[k + "_" + w].t.color;
                                C += "border-top:" + xt.getHtmlBorderStyle(S, _)
                            }
                        }
                        x += "",
                            k == u[0] && (o.columnlen == null || o.columnlen[w.toString()] == null ? y += '<colgroup width="72px"></colgroup>' : y += '<colgroup width="' + o.columnlen[w.toString()] + 'px"></colgroup>'),
                            w == d[0] && (o.rowlen == null || o.rowlen[k.toString()] == null ? C += "height:19px;" : C += "height:" + o.rowlen[k.toString()] + "px;"),
                            x = xe(x, {
                                style: C,
                                span: ""
                            }),
                            x += " "
                    }
                    x += "</td>",
                        g += x
                }
                g += "</tr>"
            }
        }
        return g = '<table data-type="luckysheet_copy_action_table">' + y + g + "</table>",
            g
    }
    function gg(e, n = {}) {
        if (!["oneDimensional", "twoDimensional"].includes(e))
            return U.info("The dimensional parameter is invalid.", "");
        let { range: l = h.luckysheet_select_save[h.luckysheet_select_save.length - 1], order: a = K(h.currentSheetIndex) } = je({}, n)
            , o = h.luckysheetfile[a];
        if (o == null)
            return U.info("The order parameter is invalid.", "");
        if (L(l) == "string") {
            if (!p.iscelldata(l))
                return U.info("The range parameter is invalid.", "");
            l = p.getcellrange(l)
        }
        if (L(l) != "object" || l.row == null || l.column == null)
            return U.info("The range parameter is invalid.", "");
        let s = l.row[0]
            , u = l.row[1]
            , d = l.column[0]
            , f = l.column[1]
            , m = lsDeepCopyObject(o.config);
        if (m.merge != null && Dt(m, s, u, d, f))
            return U.info("Cannot perform this operation on partially merged cells", "");
        let g = o.data;
        (g == null || g.length == 0) && (g = ve.buildGridData(o));
        let y = [];
        if (e == "oneDimensional")
            for (let v = s; v <= u; v++)
                for (let k = d; k <= f; k++) {
                    let b = g[v][k];
                    b == null || b.v == null ? y.push(null) : y.push(b.v)
                }
        else if (e == "twoDimensional")
            for (let v = s; v <= u; v++) {
                let k = [];
                for (let b = d; b <= f; b++) {
                    let w = g[v][b];
                    w == null || w.v == null ? k.push(null) : k.push(w.v)
                }
                y.push(k)
            }
        return y
    }
    function yg(e, n = {}) {
        let t = h.luckysheet_select_save[0]
            , l = K(h.currentSheetIndex)
            , { range: a = t, order: o = l } = je({}, n)
            , s = h.luckysheetfile[o]
            , u = s.config;
        if (a && typeof a == "string" && p.iscelldata(a) && (a = p.getcellrange(a)),
            !a || a.length > 1) {
            de() ? alert(locale_drag.noMulti) : U.info(locale_drag.noMulti, "");
            return
        }
        if (u.merge != null) {
            let m = !1
                , g = a.row[0]
                , y = a.row[1]
                , v = a.column[0]
                , k = a.column[1];
            if (m = Dt(u, g, y, v, k),
                m) {
                de() ? alert(Q().drag.noPartMerge) : U.info(Q().drag.noPartMerge, "");
                return
            }
        }
        let d = Nt(a, s.index)
            , f = [];
        if (d.length !== 0) {
            if (e)
                if (d.length === 1) {
                    let m = {};
                    for (let g = 0; g < d[0].length; g++)
                        m[Oe(0, g, d)] = "";
                    f.push(m)
                } else
                    for (let m = 1; m < d.length; m++) {
                        let g = {};
                        for (let y = 0; y < d[0].length; y++)
                            Oe(0, y, d) == null ? g[""] = Oe(m, y, d) : g[Oe(0, y, d)] = Oe(m, y, d);
                        f.push(g)
                    }
            else {
                let m = a.column[0];
                for (let g = 0; g < d.length; g++) {
                    let y = {};
                    for (let v = 0; v < d[0].length; v++)
                        y[lt(v + m)] = Oe(g, v, d);
                    f.push(y)
                }
            }
            return f
        }
    }
    function vg(e, n = {}) {
        if (["normal", "anti", "offset"].indexOf(e) < 0)
            return U.info("The type parameter must be included in ['normal', 'anti', 'offset']", "");
        let l = K(h.currentSheetIndex)
            , a = JSON.parse(JSON.stringify(h.luckysheet_select_save))
            , { column: o = 1, range: s = a, order: u = l } = je({}, n)
            , f = h.luckysheetfile[u].config;
        if (s && typeof s == "string" && p.iscelldata(s) && (s = p.getcellrange(s)),
            !s || s.length > 1) {
            de() ? alert(Q().drag.noMulti) : U.info(Q().drag.noMulti, "");
            return
        }
        if (f.merge != null) {
            let v = !1
                , k = s[0].row[0]
                , b = s[0].row[1]
                , w = s[0].column[0]
                , x = s[0].column[1];
            if (v = Dt(f, k, b, w, x),
                v) {
                de() ? alert(Q().drag.noPartMerge) : U.info(Q().drag.noPartMerge, "");
                return
            }
        }
        let m = Nt(s, u)
            , g = [];
        if (m.length === 0)
            return;
        let y = m[0].length;
        switch (e) {
            case "normal":
                for (let v = 0; v < m.length && !(v >= y); v++)
                    g.push(m[v][v]);
                break;
            case "anti":
                for (let v = 0; v < m.length && !(v >= y); v++)
                    g.push(m[v][y - v - 1]);
                break;
            case "offset":
                if (o.toString() == "NaN") {
                    de() ? alert(Q().drag.inputCorrect) : U.info(Q().drag.inputCorrect, "");
                    return
                }
                if (o < 0) {
                    de() ? alert(Q().drag.offsetColumnLessZero) : U.info(Q().drag.offsetColumnLessZero, "");
                    return
                }
                for (let v = 0; v < m.length && !(v + o >= y); v++)
                    g.push(m[v][v + o]);
                break
        }
        xt.copybyformat(new Event, JSON.stringify(g))
    }
    function kg(e = {}) {
        let n = K(h.currentSheetIndex)
            , t = JSON.parse(JSON.stringify(h.luckysheet_select_save))
            , { range: l = t, order: a = n } = je({}, e)
            , s = h.luckysheetfile[a].config;
        if (l && typeof l == "string" && p.iscelldata(l) && (l = p.getcellrange(l)),
            !l || l.length > 1) {
            de() ? alert(Q().drag.noMulti) : U.info(Q().drag.noMulti, "");
            return
        }
        if (s.merge != null) {
            let f = !1
                , m = l[0].row[0]
                , g = l[0].row[1]
                , y = l[0].column[0]
                , v = l[0].column[1];
            if (f = Dt(s, m, g, y, v),
                f) {
                de() ? alert(Q().drag.noPartMerge) : U.info(Q().drag.noPartMerge, "");
                return
            }
        }
        let u = Nt(l, a)
            , d = [];
        if (u.length !== 0) {
            for (let f = 0; f < u.length; f++) {
                let m = [];
                for (let g = 0; g < u[0].length; g++) {
                    let y = !1, v;
                    L(u[f][g]) == "object" ? v = u[f][g].v : v = u[f][g],
                        v == null || v == "" ? y = !1 : (v = parseInt(v),
                            v == null || v > 0 ? y = !0 : y = !1),
                        m.push(y)
                }
                d.push(m)
            }
            xt.copybyformat(event, JSON.stringify(d))
        }
    }
    function bg(e, n = {}) {
        if (L(e) == "string") {
            if (!p.iscelldata(e))
                return U.info("The range parameter is invalid.", "");
            let s = p.getcellrange(e);
            e = [{
                row: s.row,
                column: s.column
            }]
        } else if (L(e) == "object") {
            if (e.row == null || e.column == null)
                return U.info("The range parameter is invalid.", "");
            e = [{
                row: e.row,
                column: e.column
            }]
        }
        if (L(e) == "array") {
            for (let s = 0; s < e.length; s++)
                if (L(e[s]) === "string") {
                    if (!p.iscelldata(e[s]))
                        return U.info("The range parameter is invalid.", "");
                    let u = p.getcellrange(e[s]);
                    e[s] = {
                        row: u.row,
                        column: u.column
                    }
                } else if (L(e) == "object") {
                    if (e.row == null || e.column == null)
                        return U.info("The range parameter is invalid.", "");
                    e = {
                        row: e.row,
                        column: e.column
                    }
                }
        }
        if (L(e) != "array")
            return U.info("The range parameter is invalid.", "");
        let { show: t = !0, order: l = K(h.currentSheetIndex), success: a } = je({}, n)
            , o = h.luckysheetfile[l];
        if (o == null)
            return U.info("The order parameter is invalid.", "");
        for (let s = 0; s < e.length; s++) {
            let u = be.mergeMoveMain(e[s].column, e[s].row, e[s]);
            u && (e[s] = {
                row: u[1],
                column: u[0]
            })
        }
        o.luckysheet_select_save = e,
            o.index == h.currentSheetIndex && (h.luckysheet_select_save = e,
                tt(),
                t || ($("#luckysheet-cell-selected-boxs").hide(),
                    $("#luckysheet-cell-selected-focus").hide(),
                    $("#luckysheet-row-count-show").hide(),
                    $("#luckysheet-column-count-show").hide(),
                    $("#luckysheet-rows-h-selected").empty(),
                    $("#luckysheet-cols-h-selected").empty())),
            a && typeof a == "function" && a()
    }
    function wg(e, n = {}) {
        let t = K(h.currentSheetIndex)
            , l = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
            , { range: a = l, isRefresh: o = !0, order: s = t, success: u } = je({}, n);
        if (e == null)
            return U.info("The data which will be set to range cannot be null.", "");
        if (a instanceof Array)
            return U.info("setRangeValue only supports a single selection.", "");
        typeof a == "string" && p.iscelldata(a) && (a = p.getcellrange(a));
        let d = a.row[1] - a.row[0] + 1
            , f = a.column[1] - a.column[0] + 1;
        if (e.length !== d || e[0].length !== f)
            return U.info("The data to be set does not match the selection.", "");
        let m = h.luckysheetfile[s];
        if (m == null)
            return U.info("The order parameter is invalid.", "");
        let g = lsDeepCopyArray(m.data);
        for (let v = 0; v < d; v++)
            for (let k = 0; k < f; k++) {
                let b = a.row[0] + v
                    , w = a.column[0] + k;
                Ka(b, w, e[v][k], {
                    order: s,
                    isRefresh: !1
                })
            }
        let y = lsDeepCopyArray(m.data);
        m.data.length = 0,
            m.data.push(...g),
            m.index == h.currentSheetIndex && Ye(y, [{
                row: a.row,
                column: a.column
            }], void 0, !0, !1),
            o && He(),
            u && typeof u == "function" && u()
    }
    function nm(e, n, t = {}) {
        let l = K(h.currentSheetIndex)
            , a = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
            , { range: o = a, order: s = l } = je({}, t);
        if (!e)
            return U.info("Arguments attr cannot be null or undefined.", ""),
                "error";
        if (o instanceof Array)
            return U.info("setRangeValue only supports a single selection.", ""),
                "error";
        if (L(o) == "string") {
            if (!p.iscelldata(o))
                return U.info("The range parameter is invalid.", ""),
                    "error";
            o = p.getcellrange(o)
        }
        if (L(o) != "object" || o.row == null || o.column == null)
            return U.info("The range parameter is invalid.", ""),
                "error";
        for (let u = o.row[0]; u <= o.row[1]; u++)
            for (let d = o.column[0]; d <= o.column[1]; d++)
                console.log("r", u),
                    console.log("c", d),
                    Ka(u, d, {
                        [e]: n
                    }, {
                        order: s,
                        isRefresh: !1
                    })
    }
    function xg(e, n, t = {}) {
        let l = K(h.currentSheetIndex)
            , a = JSON.parse(JSON.stringify(h.luckysheet_select_save))
            , { range: o = a, order: s = l, success: u } = je({}, t);
        if (L(o) == "string") {
            if (!p.iscelldata(o))
                return U.info("The range parameter is invalid.", "");
            let g = p.getcellrange(o);
            o = [{
                row: g.row,
                column: g.column
            }]
        } else if (L(o) == "object") {
            if (o.row == null || o.column == null)
                return U.info("The range parameter is invalid.", "");
            o = [{
                row: o.row,
                column: o.column
            }]
        }
        if (L(o) != "array")
            return U.info("The range parameter is invalid.", "");
        let d = h.luckysheetfile[s]
            , f = [];
        for (let g = 0; g < o.length; g++)
            f.push(nm(e, n, {
                range: o[g],
                order: s
            }));
        let m = lsDeepCopyArray(d.data);
        if (f.some(g => g === "error"))
            return d.data.length = 0,
                d.data.push(...m),
                !1;
        d.data.length = 0,
            d.data.push(...m),
            d.index == h.currentSheetIndex && Ye(m, void 0, void 0, !0, !1),
            He(),
            u && typeof u == "function"
    }
    function _g(e, n = {}) {
        if (!["open", "close"].includes(e))
            return U.info("The type parameter is invalid.", "");
        let { range: l = h.luckysheet_select_save[h.luckysheet_select_save.length - 1], order: a = K(h.currentSheetIndex), success: o } = je({}, n)
            , s = h.luckysheetfile[a];
        if (s == null)
            return U.info("The order parameter is invalid.", "");
        if (L(l) == "string") {
            if (!p.iscelldata(l))
                return U.info("The range parameter is invalid.", "");
            l = p.getcellrange(l)
        }
        if (L(l) != "object" || l.row == null || l.column == null)
            return U.info("The range parameter is invalid.", "");
        if (setTimeout(() => {
            o && typeof o == "function" && o()
        }
            , 1),
            e == "open")
            return s.filter_select = l,
                s.index == h.currentSheetIndex && Dl(l, s.filter),
            {
                row: l.row,
                column: l.column
            };
        if (e == "close") {
            let u = lsDeepCopyObject(s.filter_select);
            return s.filter_select = null,
                $("#luckysheet-filter-selected-sheet" + s.index).remove(),
                $("#luckysheet-filter-options-sheet" + s.index).remove(),
            {
                row: u.row,
                column: u.column
            }
        }
    }
    function Cg(e, n = {}) {
        if (["all", "horizontal", "vertical"].indexOf(e) < 0)
            return U.info("The type parameter must be included in ['all', 'horizontal', 'vertical']", "");
        let l = K(h.currentSheetIndex)
            , a = JSON.parse(JSON.stringify(h.luckysheet_select_save))
            , { range: o = a, order: s = l, success: u } = je({}, n)
            , d = h.luckysheetfile[s]
            , f = lsDeepCopyObject(d.config)
            , m = lsDeepCopyArray(d.data);
        if (m.length == 0 && (m = lsDeepCopyArray(ve.buildGridData(d))),
            L(o) == "string") {
            if (!p.iscelldata(o))
                return U.info("Incorrect selection format", "");
            let y = p.getcellrange(o);
            o = [{
                row: y.row,
                column: y.column
            }]
        } else if (L(o) == "object") {
            if (!o.hasOwnProperty("row") || !o.hasOwnProperty("column"))
                return U.info("Incorrect selection format", "");
            o = [{
                row: o.row,
                column: o.column
            }]
        }
        if (Yr(o))
            return U.info("Cannot merge overlapping range", "");
        if (f.merge != null) {
            let y = !1;
            for (let v = 0; v < o.length; v++) {
                let k = o[v].row[0]
                    , b = o[v].row[1]
                    , w = o[v].column[0]
                    , x = o[v].column[1];
                if (y = Dt(f, k, b, w, x),
                    y)
                    break
            }
            if (y)
                return U.info("Cannot perform this operation on partially merged cells", "")
        } else
            f.merge = {};
        let g = !1;
        for (let y = 0; y < o.length; y++) {
            let v = o[y].row[0]
                , k = o[y].row[1]
                , b = o[y].column[0]
                , w = o[y].column[1];
            for (let x = v; x <= k; x++) {
                for (let C = b; C <= w; C++) {
                    let S = m[x][C];
                    if (L(S) == "object" && "mc" in S) {
                        g = !0;
                        break
                    }
                }
                if (g)
                    break
            }
        }
        if (g)
            am({
                range: o,
                order: s
            });
        else {
            for (let y = 0; y < o.length; y++) {
                let v = o[y].row[0]
                    , k = o[y].row[1]
                    , b = o[y].column[0]
                    , w = o[y].column[1];
                if (!(v == k && b == w)) {
                    if (e == "all") {
                        let x = {}
                            , C = !1;
                        for (let S = v; S <= k; S++)
                            for (let _ = b; _ <= w; _++) {
                                let T = m[S][_];
                                T != null && (!fe(T.v) || T.f != null) && !C && (x = lsDeepCopyObject(T),
                                    C = !0),
                                    m[S][_] = {
                                        mc: {
                                            r: v,
                                            c: b
                                        }
                                    }
                            }
                        m[v][b] = x,
                            m[v][b].mc = {
                                r: v,
                                c: b,
                                rs: k - v + 1,
                                cs: w - b + 1
                            },
                            f.merge[v + "_" + b] = {
                                r: v,
                                c: b,
                                rs: k - v + 1,
                                cs: w - b + 1
                            }
                    } else if (e == "vertical")
                        for (let x = b; x <= w; x++) {
                            let C = {}
                                , S = !1;
                            for (let _ = v; _ <= k; _++) {
                                let T = m[_][x];
                                T != null && (!fe(T.v) || T.f != null) && !S && (C = lsDeepCopyObject(T),
                                    S = !0),
                                    m[_][x] = {
                                        mc: {
                                            r: v,
                                            c: x
                                        }
                                    }
                            }
                            m[v][x] = C,
                                m[v][x].mc = {
                                    r: v,
                                    c: x,
                                    rs: k - v + 1,
                                    cs: 1
                                },
                                f.merge[v + "_" + x] = {
                                    r: v,
                                    c: x,
                                    rs: k - v + 1,
                                    cs: 1
                                }
                        }
                    else if (e == "horizontal")
                        for (let x = v; x <= k; x++) {
                            let C = {}
                                , S = !1;
                            for (let _ = b; _ <= w; _++) {
                                let T = m[x][_];
                                T != null && (!fe(T.v) || T.f != null) && !S && (C = lsDeepCopyObject(T),
                                    S = !0),
                                    m[x][_] = {
                                        mc: {
                                            r: x,
                                            c: b
                                        }
                                    }
                            }
                            m[x][b] = C,
                                m[x][b].mc = {
                                    r: x,
                                    c: b,
                                    rs: 1,
                                    cs: w - b + 1
                                },
                                f.merge[x + "_" + b] = {
                                    r: x,
                                    c: b,
                                    rs: 1,
                                    cs: w - b + 1
                                }
                        }
                }
            }
            s == l ? (h.clearjfundo && (h.jfundo.length = 0,
                h.jfredo.push({
                    type: "mergeChange",
                    sheetIndex: d.index,
                    data: lsDeepCopyArray(d.data),
                    curData: m,
                    range: o,
                    config: lsDeepCopyObject(d.config),
                    curConfig: f
                })),
                h.clearjfundo = !1,
                Ye(m, o, {
                    cfg: f
                }),
                h.clearjfundo = !0) : (d.data = m,
                    d.config = f)
        }
        u && typeof u == "function" && u()
    }
    function am(e = {}) {
        let n = h.luckysheet_select_save
            , t = K(h.currentSheetIndex)
            , { range: l = n, order: a = t, success: o } = je({}, e)
            , s = h.luckysheetfile[a]
            , u = lsDeepCopyObject(s.config)
            , d = lsDeepCopyArray(s.data);
        if (d.length == 0 && (d = lsDeepCopyArray(ve.buildGridData(s))),
            L(l) == "string") {
            if (!p.iscelldata(l))
                return U.info("Incorrect selection format", "");
            let f = p.getcellrange(l);
            l = [{
                row: f.row,
                column: f.column
            }]
        } else if (L(l) == "object") {
            if (!l.hasOwnProperty("row") || !l.hasOwnProperty("column"))
                return U.info("Incorrect selection format", "");
            l = [{
                row: l.row,
                column: l.column
            }]
        }
        if (Yr(l))
            return U.info("Cannot merge overlapping range", "");
        if (u.merge != null) {
            let f = !1;
            for (let m = 0; m < l.length; m++) {
                let g = l[m].row[0]
                    , y = l[m].row[1]
                    , v = l[m].column[0]
                    , k = l[m].column[1];
                if (f = Dt(u, g, y, v, k),
                    f)
                    break
            }
            if (f)
                return U.info("Cannot perform this operation on partially merged cells", "")
        }
        for (let f = 0; f < l.length; f++) {
            let m = l[f].row[0]
                , g = l[f].row[1]
                , y = l[f].column[0]
                , v = l[f].column[1];
            if (m == g && y == v)
                continue;
            let k = {};
            for (let b = m; b <= g; b++)
                for (let w = y; w <= v; w++) {
                    let x = d[b][w];
                    if (x != null && x.mc != null) {
                        let C = x.mc.r
                            , S = x.mc.c;
                        if ("rs" in x.mc)
                            delete x.mc,
                                delete u.merge[C + "_" + S],
                                k[C + "_" + S] = lsDeepCopyObject(x);
                        else {
                            let _ = JSON.parse(JSON.stringify(k[C + "_" + S]));
                            delete _.v,
                                delete _.m,
                                delete _.ct,
                                delete _.f,
                                delete _.spl,
                                d[b][w] = _
                        }
                    }
                }
        }
        a == t ? (h.clearjfundo && (h.jfundo.length = 0,
            h.jfredo.push({
                type: "mergeChange",
                sheetIndex: s.index,
                data: lsDeepCopyArray(s.data),
                curData: d,
                range: l,
                config: lsDeepCopyObject(s.config),
                curConfig: u
            })),
            h.clearjfundo = !1,
            Ye(d, l, {
                cfg: u
            }),
            h.clearjfundo = !0) : (s.data = d,
                s.config = u)
    }
    function Tg(e, n = {}) {
        if (["asc", "desc"].indexOf(e) < 0)
            return U.info("The type parameter must be included in ['asc', 'desc'", "");
        let l = K(h.currentSheetIndex)
            , a = h.luckysheet_select_save[0]
            , { range: o = a, order: s = l, success: u } = je({}, n)
            , d = h.luckysheetfile[s]
            , f = lsDeepCopyObject(d.config)
            , m = lsDeepCopyArray(d.data);
        if (m.length == 0 && (m = lsDeepCopyArray(ve.buildGridData(d))),
            o instanceof Array && o.length > 1) {
            U.info(Q().sort.noRangeError, "");
            return
        }
        o && typeof o == "string" && p.iscelldata(o) && (o = p.getcellrange(o));
        let g = o.row[0]
            , y = o.row[1]
            , v = o.column[0]
            , k = o.column[1]
            , b = !1
            , w = [];
        for (let C = g; C <= y; C++) {
            let S = [];
            for (let _ = v; _ <= k; _++) {
                if (m[C][_] != null && m[C][_].mc != null) {
                    b = !0;
                    break
                }
                S.push(m[C][_])
            }
            w.push(S)
        }
        if (b) {
            U.info(Q().sort.mergeError, "");
            return
        }
        w = Br([].concat(w), 0, e === "asc");
        for (let C = g; C <= y; C++)
            for (let S = v; S <= k; S++)
                m[C][S] = w[C - g][S - v];
        let x = {};
        f.rowlen != null && (f = yl(m, g, y, f),
            x = {
                cfg: f,
                RowlChange: !0
            }),
            d.index == h.currentSheetIndex ? Ye(m, [{
                row: [g, y],
                column: [v, k]
            }], x) : (d.data = m,
                d.config = f),
            u && typeof u == "function" && u()
    }
    function Sg(e, n, t = {}) {
        if (!n || !(n instanceof Array))
            return U.info("The sort parameter is invalid.", "");
        let l = K(h.currentSheetIndex)
            , a = h.luckysheet_select_save[0]
            , { range: o = a, order: s = l, success: u } = je({}, t)
            , d = h.luckysheetfile[s]
            , f = lsDeepCopyObject(d.config)
            , m = lsDeepCopyArray(d.data);
        if (m.length == 0 && (m = lsDeepCopyArray(ve.buildGridData(d))),
            o instanceof Array && o.length > 1) {
            U.info(Q().sort.noRangeError, "");
            return
        }
        o && typeof o == "string" && p.iscelldata(o) && (o = p.getcellrange(o));
        let g = o.row[0], y = o.row[1], v = o.column[0], k = o.column[1], b;
        e ? b = g + 1 : b = g;
        let w = !1
            , x = [];
        for (let S = b; S <= y; S++) {
            let _ = [];
            for (let T = v; T <= k; T++) {
                if (m[S][T] != null && m[S][T].mc != null) {
                    w = !0;
                    break
                }
                _.push(m[S][T])
            }
            x.push(_)
        }
        if (w) {
            U.info(Q().sort.mergeError, "");
            return
        }
        n.forEach(S => {
            let _ = S.i;
            _ -= v,
                x = Br([].concat(x), _, S.sort === "asc")
        }
        );
        for (let S = b; S <= y; S++)
            for (let _ = v; _ <= k; _++)
                m[S][_] = x[S - b][_ - v];
        let C = {};
        f.rowlen != null && (f = yl(m, b, y, f),
            C = {
                cfg: f,
                RowlChange: !0
            }),
            d.index === h.currentSheetIndex ? Ye(m, [{
                row: [b, y],
                column: [v, k]
            }], C) : (d.data = m,
                d.config = f),
            u && typeof u == "function" && u()
    }
    function $g(e, n, t = {}) {
        if (!e || !["greaterThan", "lessThan", "betweenness", "equal", "textContains", "occurrenceDate", "duplicateValue", "top10", "top10%", "last10", "last10%", "AboveAverage", "SubAverage", "regExp", "sort"].includes(e))
            return U.info("The conditionName parameter is invalid.", "");
        if (L(n) != "array" || n.length == 0)
            return U.info("The conditionValue parameter is invalid.", "");
        let { format: a = {
            textColor: "#000000",
            cellColor: "#ff0000"
        }, cellrange: o = h.luckysheet_select_save, order: s = K(h.currentSheetIndex), success: u } = je({}, t);
        o = JSON.parse(JSON.stringify(o));
        let d = h.luckysheetfile[s]
            , f = d.data;
        if ((f == null || f.length == 0) && (f = ve.buildGridData(d)),
            d == null)
            return U.info("Incorrect worksheet index", "");
        let m = Q().conditionformat
            , g = []
            , y = [];
        if (e == "betweenness") {
            let S = n[0]
                , _ = n[1]
                , T = $e.getRangeByTxt(S);
            if (T.length > 1) {
                $e.infoDialog(m.onlySingleCell, "");
                return
            } else if (T.length == 1) {
                let R = T[0].row[0]
                    , I = T[0].row[1]
                    , F = T[0].column[0]
                    , N = T[0].column[1];
                if (R == I && F == N)
                    S = Oe(R, F, f),
                        g.push({
                            row: T[0].row,
                            column: T[0].column
                        }),
                        y.push(S);
                else {
                    $e.infoDialog(m.onlySingleCell, "");
                    return
                }
            } else if (T.length == 0)
                if (isNaN(S) || S == "") {
                    $e.infoDialog(m.conditionValueCanOnly, "");
                    return
                } else
                    y.push(S);
            let A = $e.getRangeByTxt(_);
            if (A.length > 1) {
                $e.infoDialog(m.onlySingleCell, "");
                return
            } else if (A.length == 1) {
                let R = A[0].row[0]
                    , I = A[0].row[1]
                    , F = A[0].column[0]
                    , N = A[0].column[1];
                if (R == I && F == N)
                    _ = Oe(R, F, f),
                        g.push({
                            row: A[0].row,
                            column: A[0].column
                        }),
                        y.push(_);
                else {
                    $e.infoDialog(m.onlySingleCell, "");
                    return
                }
            } else if (A.length == 0)
                if (isNaN(_) || _ == "") {
                    $e.infoDialog(m.conditionValueCanOnly, "");
                    return
                } else
                    y.push(_)
        } else if (e == "greaterThan" || e == "lessThan" || e == "equal") {
            let S = n[0]
                , _ = $e.getRangeByTxt(S);
            if (_.length > 1) {
                $e.infoDialog(m.onlySingleCell, "");
                return
            } else if (_.length == 1) {
                let T = _[0].row[0]
                    , A = _[0].row[1]
                    , R = _[0].column[0]
                    , I = _[0].column[1];
                if (T == A && R == I)
                    S = Oe(T, R, f),
                        g.push({
                            row: _[0].row,
                            column: _[0].column
                        }),
                        y.push(S);
                else {
                    $e.infoDialog(m.onlySingleCell, "");
                    return
                }
            } else if (_.length == 0)
                if (isNaN(S) || S == "") {
                    $e.infoDialog(m.conditionValueCanOnly, "");
                    return
                } else
                    y.push(S)
        } else if (e == "textContains") {
            let S = n[0]
                , _ = $e.getRangeByTxt(S);
            if (_.length > 1) {
                $e.infoDialog(m.onlySingleCell, "");
                return
            } else if (_.length == 1) {
                let T = _[0].row[0]
                    , A = _[0].row[1]
                    , R = _[0].column[0]
                    , I = _[0].column[1];
                if (T == A && R == I)
                    S = Oe(T, R, f),
                        g.push({
                            row: _[0].row,
                            column: _[0].column
                        }),
                        y.push(S);
                else {
                    $e.infoDialog(m.onlySingleCell, "");
                    return
                }
            } else if (_.length == 0)
                if (S == "") {
                    $e.infoDialog(m.conditionValueCanOnly, "");
                    return
                } else
                    y.push(S)
        } else if (e == "occurrenceDate") {
            let S = n[0]
                , _ = n[1];
            if (!Pt(S) || !Pt(_))
                return U.info("The conditionValue parameter is invalid.", "");
            let T;
            sl(S, _) > 0 ? T = (0,
                ji.default)(_).format("YYYY/MM/DD") + "-" + (0,
                    ji.default)(S).format("YYYY/MM/DD") : T = (0,
                        ji.default)(S).format("YYYY/MM/DD") + "-" + (0,
                            ji.default)(_).format("YYYY/MM/DD"),
                y.push(T)
        } else if (e == "duplicateValue") {
            let S = n[0];
            if (S != "0" || S != "1")
                return U.info("The conditionValue parameter is invalid.", "");
            y.push(S)
        } else if (e == "top10" || e == "top10%" || e == "last10" || e == "last10%") {
            let S = n[0];
            if (parseInt(S) != S || parseInt(S) < 1 || parseInt(S) > 1e3) {
                $e.infoDialog(m.pleaseEnterInteger, "");
                return
            }
            y.push(parseInt(S))
        } else
            e == "AboveAverage" || e == "SubAverage" ? y.push(e) : e == "regExp" ? y.push(...n) : condtionName == "sort" && y.push(...n);
        if (!a.hasOwnProperty("textColor") || !a.hasOwnProperty("cellColor"))
            return U.info("The format parameter is invalid.", "");
        if (L(o) == "string" ? o = $e.getRangeByTxt(o) : L(o) == "object" && (o = [o]),
            L(o) != "array")
            return U.info("The cellrange parameter is invalid.", "");
        let v = {
            type: "default",
            cellrange: o,
            format: a,
            conditionName: e,
            conditionRange: g,
            conditionValue: y
        }
            , k = lsDeepCopyArray(h.luckysheetfile)
            , b = $e.getHistoryRules(k)
            , w = d.luckysheet_conditionformat_save || [];
        w.push(v),
            d.luckysheet_conditionformat_save = w;
        let x = lsDeepCopyArray(h.luckysheetfile)
            , C = $e.getCurrentRules(x);
        $e.ref(b, C),
            ne.allowUpdate && ne.saveParam("all", d.index, w, {
                k: "luckysheet_conditionformat_save"
            }),
            window.markConditionalFormatDirty(d.index),
            u && typeof u == "function" && u()
    }
    function Ig(e, n = {}) {
        if (!e || !["dataBar", "colorGradation", "icons"].includes(e))
            return U.info("The type parameter is invalid.", "");
        let { format: l, cellrange: a = h.luckysheet_select_save, order: o = K(h.currentSheetIndex), success: s } = je({}, n);
        a = JSON.parse(JSON.stringify(a));
        let u = h.luckysheetfile[o];
        if (u == null)
            return U.info("Incorrect worksheet index", "");
        if (e == "dataBar") {
            if (l == null && (l = ["#638ec6", "#ffffff"]),
                L(l) != "array" || l.length < 1 || l.length > 2)
                return U.info("The format parameter is invalid.", "")
        } else if (e == "colorGradation") {
            if (l == null && (l = ["rgb(99, 190, 123)", "rgb(255, 235, 132)", "rgb(248, 105, 107)"]),
                L(l) != "array" || l.length < 2 || l.length > 3)
                return U.info("The format parameter is invalid.", "")
        } else if (e == "icons") {
            l == null && (l = "threeWayArrowMultiColor");
            let k = ["threeWayArrowMultiColor", "threeTriangles", "fourWayArrowMultiColor", "fiveWayArrowMultiColor", "threeWayArrowGrayColor", "fourWayArrowGrayColor", "fiveWayArrowGrayColor", "threeColorTrafficLightRimless", "threeSigns", "greenRedBlackGradient", "threeColorTrafficLightBordered", "fourColorTrafficLight", "threeSymbolsCircled", "tricolorFlag", "threeSymbolsnoCircle", "threeStars", "fiveQuadrantDiagram", "fiveBoxes", "grade4", "grade5"];
            if (L(l) != "string" || !k.includes(l))
                return U.info("The format parameter is invalid.", "");
            switch (l) {
                case "threeWayArrowMultiColor":
                    l = {
                        len: 3,
                        leftMin: 0,
                        top: 0
                    };
                    break;
                case "threeTriangles":
                    l = {
                        len: 3,
                        leftMin: 0,
                        top: 1
                    };
                    break;
                case "fourWayArrowMultiColor":
                    l = {
                        len: 4,
                        leftMin: 0,
                        top: 2
                    };
                    break;
                case "fiveWayArrowMultiColor":
                    l = {
                        len: 5,
                        leftMin: 0,
                        top: 3
                    };
                    break;
                case "threeWayArrowGrayColor":
                    l = {
                        len: 3,
                        leftMin: 5,
                        top: 0
                    };
                    break;
                case "fourWayArrowGrayColor":
                    l = {
                        len: 4,
                        leftMin: 5,
                        top: 1
                    };
                    break;
                case "fiveWayArrowGrayColor":
                    l = {
                        len: 5,
                        leftMin: 5,
                        top: 2
                    };
                    break;
                case "threeColorTrafficLightRimless":
                    l = {
                        len: 3,
                        leftMin: 0,
                        top: 4
                    };
                    break;
                case "threeSigns":
                    l = {
                        len: 3,
                        leftMin: 0,
                        top: 5
                    };
                    break;
                case "greenRedBlackGradient":
                    l = {
                        len: 4,
                        leftMin: 0,
                        top: 6
                    };
                    break;
                case "threeColorTrafficLightBordered":
                    l = {
                        len: 3,
                        leftMin: 5,
                        top: 4
                    };
                    break;
                case "fourColorTrafficLight":
                    l = {
                        len: 4,
                        leftMin: 5,
                        top: 5
                    };
                    break;
                case "threeSymbolsCircled":
                    l = {
                        len: 3,
                        leftMin: 0,
                        top: 7
                    };
                    break;
                case "tricolorFlag":
                    l = {
                        len: 3,
                        leftMin: 0,
                        top: 8
                    };
                    break;
                case "threeSymbolsnoCircle":
                    l = {
                        len: 3,
                        leftMin: 5,
                        top: 7
                    };
                    break;
                case "threeStars":
                    l = {
                        len: 3,
                        leftMin: 0,
                        top: 9
                    };
                    break;
                case "fiveQuadrantDiagram":
                    l = {
                        len: 5,
                        leftMin: 0,
                        top: 10
                    };
                    break;
                case "fiveBoxes":
                    l = {
                        len: 5,
                        leftMin: 0,
                        top: 11
                    };
                    break;
                case "grade4":
                    l = {
                        len: 4,
                        leftMin: 5,
                        top: 9
                    };
                    break;
                case "grade5":
                    l = {
                        len: 5,
                        leftMin: 5,
                        top: 10
                    };
                    break
            }
        }
        if (L(a) == "string" ? a = $e.getRangeByTxt(a) : L(a) == "object" && (a = [a]),
            L(a) != "array")
            return U.info("The cellrange parameter is invalid.", "");
        let d = {
            type: e,
            cellrange: a,
            format: l
        }
            , f = lsDeepCopyArray(h.luckysheetfile)
            , m = $e.getHistoryRules(f)
            , g = u.luckysheet_conditionformat_save || [];
        g.push(d),
            u.luckysheet_conditionformat_save = g;
        let y = lsDeepCopyArray(h.luckysheetfile)
            , v = $e.getCurrentRules(y);
        $e.ref(m, v),
            ne.allowUpdate && ne.saveParam("all", u.index, g, {
                k: "luckysheet_conditionformat_save"
            }),
            window.markConditionalFormatDirty(u.index),
            s && typeof s == "function" && s()
    }
    function Rg(e, n = {}) {
        if (!B(e))
            return U.info("The itemIndex parameter is invalid.", "");
        e = Number(e);
        let { order: t = K(h.currentSheetIndex), success: l } = je({}, n)
            , a = h.luckysheetfile[t];
        if (a == null)
            return U.info("The order parameter is invalid.", "");
        let o = lsDeepCopyArray(a.luckysheet_conditionformat_save);
        if (o.length == 0)
            return U.info("This worksheet has no conditional format to delete", "");
        if (o[e] == null)
            return U.info("The conditional format of the index cannot be found", "");
        let s = o.splice(e, 1)
            , u = lsDeepCopyArray(h.luckysheetfile)
            , d = $e.getHistoryRules(u);
        a.luckysheet_conditionformat_save = o;
        let f = lsDeepCopyArray(h.luckysheetfile)
            , m = $e.getCurrentRules(f);
        return $e.ref(d, m),
            ne.allowUpdate && ne.saveParam("all", a.index, ruleArr, {
                k: "luckysheet_conditionformat_save"
            }),
            window.markConditionalFormatDirty(a.index),
            setTimeout(() => {
                l && typeof l == "function" && l()
            }
                , 1),
            s
    }
    function Ag(e = {}) {
        let { range: n = h.luckysheet_select_save, order: t = K(h.currentSheetIndex), success: l } = je({}, e);
        if (n = JSON.parse(JSON.stringify(n)),
            L(n) == "string") {
            if (!p.iscelldata(n))
                return U.info("The range parameter is invalid.", "");
            let d = p.getcellrange(n);
            n = [{
                row: d.row,
                column: d.column
            }]
        } else if (L(n) == "object") {
            if (n.row == null || n.column == null)
                return U.info("The range parameter is invalid.", "");
            n = [{
                row: n.row,
                column: n.column
            }]
        }
        if (L(n) != "array")
            return U.info("The range parameter is invalid.", "");
        let a = h.luckysheetfile[t];
        if (a == null)
            return U.info("The order parameter is invalid.", "");
        let o = lsDeepCopyObject(a.config)
            , s = !1;
        for (let d = 0; d < n.length; d++) {
            let f = n[d].row[0]
                , m = n[d].row[1]
                , g = n[d].column[0]
                , y = n[d].column[1];
            if (s = Dt(o, f, m, g, y),
                s)
                break
        }
        if (s)
            return U.info("Cannot perform this operation on partially merged cells", "");
        let u = lsDeepCopyArray(a.data);
        u.length == 0 && (u = lsDeepCopyArray(ve.buildGridData(a)));
        for (let d = 0; d < n.length; d++) {
            let f = n[d].row[0]
                , m = n[d].row[1]
                , g = n[d].column[0]
                , y = n[d].column[1];
            for (let v = f; v <= m; v++)
                for (let k = g; k <= y; k++) {
                    let b = u[v][k];
                    L(b) == "object" ? (delete b.m,
                        delete b.v,
                        b.f != null && (delete b.f,
                            p.delFunctionGroup(v, k, a.index),
                            delete b.spl),
                        b.ct != null && b.ct.t == "inlineStr" && delete b.ct) : u[v][k] = null
                }
        }
        if (a.index == h.currentSheetIndex) {
            Ye(u, n, void 0, !1);
            p.execFunctionExist = [];
            for (let _d = 0; _d < n.length; _d++) {
                let _dr = n[_d];
                for (let _r = _dr.row[0]; _r <= _dr.row[1]; _r++)
                    for (let _c = _dr.column[0]; _c <= _dr.column[1]; _c++)
                        p.execFunctionExist.push({ r: _r, c: _c, i: h.currentSheetIndex });
            }
            p.execFunctionExist.reverse();
            p.execFunctionGroup(null, null, null, null);
        } else
            a.data = u;
        l && typeof l == "function" && l()
    }
    function Dg(e, n = {}) {
        if (!["left", "up"].includes(e))
            return U.info("The move parameter is invalid.", "");
        let { range: l = h.luckysheet_select_save[h.luckysheet_select_save.length - 1], order: a = K(h.currentSheetIndex), success: o } = je({}, n);
        if (L(l) == "string") {
            if (!p.iscelldata(l))
                return U.info("The range parameter is invalid.", "");
            let g = p.getcellrange(l);
            l = {
                row: g.row,
                column: g.column
            }
        }
        if (L(l) != "object" || l.row == null || l.column == null)
            return U.info("The range parameter is invalid.", "");
        if (h.luckysheetfile[a] == null)
            return U.info("The order parameter is invalid.", "");
        let u = l.row[0]
            , d = l.row[1]
            , f = l.column[0]
            , m = l.column[1];
        e == "left" ? oa("moveLeft", u, d, f, m, a) : e == "up" && oa("moveUp", u, d, f, m, a),
            o && typeof o == "function" && o()
    }
    function Mg(e, n = {}) {
        if (!e || ["flipUpDown", "flipLeftRight", "flipClockwise", "flipCounterClockwise", "transpose", "deleteZeroByRow", "deleteZeroByColumn", "removeDuplicateByRow", "removeDuplicateByColumn", "newMatrix"].indexOf(e) < 0)
            return U.info("The type parameter is invalid.", "");
        let l = h.luckysheet_select_save[0]
            , { range: a = l, success: o } = je({}, n);
        if (a instanceof Array && a.length > 1) {
            U.info(Q().drag.noMulti, "");
            return
        }
        a && typeof a == "string" && p.iscelldata(a) && (a = p.getcellrange(a));
        let s = Nt(a)
            , u = [];
        if (s.length === 0)
            return;
        let d, f, m;
        switch (e) {
            case "flipUpDown":
                for (let g = s.length - 1; g >= 0; g--) {
                    let y = [];
                    for (let v = 0; v < s[0].length; v++) {
                        let k = "";
                        s[g] != null && s[g][v] != null && (k = s[g][v]),
                            y.push(k)
                    }
                    u.push(y)
                }
                break;
            case "flipLeftRight":
                for (let g = 0; g < s.length; g++) {
                    let y = [];
                    for (let v = s[0].length - 1; v >= 0; v--) {
                        let k = "";
                        s[g] != null && s[g][v] != null && (k = s[g][v]),
                            y.push(k)
                    }
                    u.push(y)
                }
                break;
            case "flipClockwise":
                for (let g = 0; g < s[0].length; g++) {
                    let y = [];
                    for (let v = s.length - 1; v >= 0; v--) {
                        let k = "";
                        s[v] != null && s[v][g] != null && (k = s[v][g]),
                            y.push(k)
                    }
                    u.push(y)
                }
                break;
            case "flipCounterClockwise":
                for (let g = s[0].length - 1; g >= 0; g--) {
                    let y = [];
                    for (let v = 0; v < s.length; v++) {
                        let k = "";
                        s[v] != null && s[v][g] != null && (k = s[v][g]),
                            y.push(k)
                    }
                    u.push(y)
                }
                break;
            case "transpose":
                for (let g = 0; g < s[0].length; g++) {
                    let y = [];
                    for (let v = 0; v < s.length; v++) {
                        let k = "";
                        s[v] != null && s[v][g] != null && (k = s[v][g]),
                            y.push(k)
                    }
                    u.push(y)
                }
                break;
            case "deleteZeroByRow":
                d = s[0].length;
                for (let g = 0; g < s.length; g++) {
                    let y = []
                        , v = !0
                        , k = !0;
                    for (let w = 0; w < d; w++) {
                        let x = "";
                        if (s[g] != null && s[g][w] != null) {
                            if (x = s[g][w],
                                (x.v == "0" || x.v == 0) && v)
                                continue;
                            v = !1
                        }
                        y.push(x)
                    }
                    let b = [];
                    if (y.length == d)
                        b = y;
                    else {
                        for (let x = y.length - 1; x >= 0; x--) {
                            let C = "";
                            if (y[x] != null) {
                                if (C = y[x],
                                    (C.v == "0" || C.v == 0) && k)
                                    continue;
                                k = !1
                            }
                            b.unshift(C)
                        }
                        let w = d - b.length;
                        for (let x = 0; x < w; x++)
                            b.push("")
                    }
                    u.push(b)
                }
                break;
            case "deleteZeroByColumn":
                d = s.length,
                    f = s[0].length;
                for (let g = 0; g < f; g++) {
                    let y = []
                        , v = !0
                        , k = !0;
                    for (let w = 0; w < d; w++) {
                        let x = "";
                        if (s[w] != null && s[w][g] != null) {
                            if (x = s[w][g],
                                (x.v == "0" || x.v == 0) && v)
                                continue;
                            v = !1
                        }
                        y.push(x)
                    }
                    let b = [];
                    if (y.length == d)
                        b = y;
                    else {
                        for (let x = y.length - 1; x >= 0; x--) {
                            let C = "";
                            if (y[x] != null) {
                                if (C = y[x],
                                    (C.v == "0" || C.v == 0) && k)
                                    continue;
                                k = !1
                            }
                            b.unshift(C)
                        }
                        let w = d - b.length;
                        for (let x = 0; x < w; x++)
                            b.push("")
                    }
                    u.push(b)
                }
                m = [];
                for (let g = 0; g < u[0].length; g++) {
                    let y = [];
                    for (let v = 0; v < u.length; v++) {
                        let k = "";
                        u[v] != null && u[v][g] != null && (k = u[v][g]),
                            y.push(k)
                    }
                    m.push(y)
                }
                break;
            case "removeDuplicateByRow":
                d = s[0].length;
                for (let g = 0; g < s.length; g++) {
                    let y = []
                        , v = {};
                    for (let b = 0; b < d; b++) {
                        let w = null;
                        s[g] != null && s[g][b] != null && (w = s[g][b],
                            w.v in v || (v[w.v] = []),
                            v[w.v].push(w))
                    }
                    for (let b = 0; b < d; b++) {
                        let w = null;
                        s[g] != null && s[g][b] != null && (w = s[g][b],
                            v[w.v].length == 1 && y.push(w))
                    }
                    let k = d - y.length;
                    for (let b = 0; b < k; b++)
                        y.push(null);
                    u.push(y)
                }
                break;
            case "removeDuplicateByColumn":
                f = s[0].length,
                    d = s.length;
                for (let g = 0; g < f; g++) {
                    let y = []
                        , v = {};
                    for (let b = 0; b < d; b++) {
                        let w = null;
                        s[b] != null && s[b][g] != null && (w = s[b][g],
                            w.v in v || (v[w.v] = []),
                            v[w.v].push(w))
                    }
                    for (let b = 0; b < d; b++) {
                        let w = null;
                        s[b] != null && s[b][g] != null && (w = s[b][g],
                            v[w.v].length == 1 && y.push(w))
                    }
                    a1 = y;
                    let k = d - a1.length;
                    for (let b = 0; b < k; b++)
                        a1.push(null);
                    u.push(a1)
                }
                m = [];
                for (let g = 0; g < u[0].length; g++) {
                    let y = [];
                    for (let v = 0; v < u.length; v++) {
                        let k = null;
                        u[v] != null && u[v][g] != null && (k = u[v][g]),
                            y.push(k)
                    }
                    m.push(y)
                }
                break;
            case "newMatrix":
                console.log("TODO");
                break
        }
        we.controlHandler(u, a),
            o && typeof o == "function" && o()
    }
    function Fg(e, n, t = {}) {
        if (!e || ["plus", "minus", "multiply", "divided", "power", "root", "log"].indexOf(e) < 0)
            return U.info("The type parameter is invalid.", "");
        if (!B(n))
            return U.info("The number parameter is invalid.", "");
        let a = h.luckysheet_select_save[0]
            , { range: o = a, success: s } = je({}, t);
        if (o instanceof Array && o.length > 1) {
            U.info(Q().drag.noMulti, "");
            return
        }
        o && typeof o == "string" && p.iscelldata(o) && (o = p.getcellrange(o));
        let u = Nt(o);
        if (u.length == 0)
            return;
        let d = [];
        for (let f = 0; f < u.length; f++) {
            let m = [];
            for (let g = 0; g < u[0].length; g++) {
                let y = "";
                u[f] != null && u[f][g] != null && (y = u[f][g],
                    parseInt(y) != null && u[f][g].ct != null && u[f][g].ct.t == "n" && (e == "minus" ? y.v = y.v - n : e == "multiply" ? y.v = y.v * n : e == "divided" ? y.v = numFormat(y.v / n, 4) : e == "power" ? y.v = Math.pow(y.v, n) : e == "root" ? n == 2 ? y.v = numFormat(Math.sqrt(y.v), 4) : n == 3 && Math.cbrt ? y.v = numFormat(Math.cbrt(y.v), 4) : y.v = numFormat(jfnqrt(y.v, n), 4) : e == "log" ? y.v = numFormat(Math.log(y.v) * 1e4 / Math.log(Math.abs(n)), 4) : y.v = y.v + n,
                        y.v == null ? y.m = "" : y.m = y.v.toString())),
                    m.push(y)
            }
            d.push(m)
        }
        we.controlHandler(d, o),
            s && typeof s == "function" && s()
    }
    function Eg(e = {}) {
        let n = h.luckysheetfile.length - 1
            , { sheetObject: t = {}, order: l = n, success: a } = je({}, e);
        if (!B(l))
            return U.info("Parameter is not a table index", "");
        l = Number(l);
        let o = ve.generateRandomSheetIndex();
        t.calcChain && t.calcChain.length > 0 && t.calcChain.forEach(f => {
            f.index = o
        }
        );
        let s = ve.generateRandomSheetName(h.luckysheetfile, !1);
        if (t.name) {
            let f = !1;
            for (let m = 0; m < h.luckysheetfile.length; m++)
                if (h.luckysheetfile[m].name == t.name) {
                    f = !0;
                    break
                }
            f || (s = t.name)
        }
        $("#luckysheet-sheet-container-c").append(xe(Jl, {
            index: o,
            active: "",
            name: s,
            style: "",
            colorset: ""
        }));
        let u = {
            name: "",
            color: "",
            status: "0",
            order: "",
            index: "",
            celldata: [],
            row: h.defaultrowNum,
            column: h.defaultcolumnNum,
            config: {},
            pivotTable: null,
            isPivotTable: !1
        };
        if (u = $.extend(!0, u, t),
            u.index = o,
            u.name = s,
            u.order = l,
            l <= 0) {
            let f = h.luckysheetfile[0].index
                , m = $("#luckysheet-sheets-item" + f);
            $("#luckysheet-sheets-item" + o).insertBefore(m),
                h.luckysheetfile.splice(0, 0, u)
        } else {
            l > h.luckysheetfile.length && (l = h.luckysheetfile.length);
            let f = h.luckysheetfile[l - 1].index
                , m = $("#luckysheet-sheets-item" + f);
            $("#luckysheet-sheets-item" + o).insertAfter(m),
                h.luckysheetfile.splice(l, 0, u)
        }
        let d = {};
        if (h.luckysheetfile.forEach((f, m, g) => {
            g[m].order = m,
                d[f.index.toString()] = m
        }
        ),
            $("#luckysheet-sheet-area div.luckysheet-sheets-item").removeClass("luckysheet-sheets-item-active"),
            $("#luckysheet-sheets-item" + o).addClass("luckysheet-sheets-item-active"),
            $("#luckysheet-cell-main").append('<div id="luckysheet-datavisual-selection-set-' + o + '" class="luckysheet-datavisual-selection-set"></div>'),
            tl(!0),
            ne.saveParam("sha", null, lsDeepCopyObject(u)),
            ne.saveParam("shr", null, d),
            h.clearjfundo) {
            h.jfundo.length = 0;
            let f = {};
            f.type = "addSheet",
                f.sheetconfig = lsDeepCopyObject(u),
                f.index = o,
                f.currentSheetIndex = h.currentSheetIndex,
                h.jfredo.push(f)
        }
        return ve.changeSheetExec(o, !1, !0),
            a && typeof a == "function" && a(),
            u
    }
    function Ng(e = {}) {
        let { order: n = K(h.currentSheetIndex), success: t } = je({}, e)
            , l = h.luckysheetfile[n];
        return l == null ? U.info("The order parameter is invalid.", "") : h.luckysheetfile.length === 1 ? U.info(Q().sheetconfig.noMoreSheet, "") : (ve.deleteSheet(l.index),
            setTimeout(() => {
                t && typeof t == "function" && t()
            }
                , 1),
            l)
    }
    function Pg(e = {}) {
        let { targetOrder: n, order: t = K(h.currentSheetIndex), success: l } = je({}, e)
            , a = h.luckysheetfile[t];
        if (a == null)
            return U.info("The order parameter is invalid.", "");
        if (n == null && (n = t + 1),
            !B(n))
            return U.info("The targetOrder parameter is invalid.", "");
        let o = a.index
            , s = ve.generateRandomSheetIndex()
            , u = lsDeepCopyObject(a);
        u.order = h.luckysheetfile.length,
            u.index = s,
            u.name = ve.generateCopySheetName(h.luckysheetfile, u.name);
        let d = "";
        u.color != null && (d = '<div class="luckysheet-sheets-item-color" style=" position: absolute; width: 100%; height: 3px; bottom: 0px; left: 0px; background-color: ' + u.color + ';"></div>');
        let f = $("#luckysheet-sheets-item" + o);
        if (B(n) && (f = $("#luckysheet-sheets-item" + h.luckysheetfile[n - 1].index)),
            $("#luckysheet-sheet-container-c").append(xe(Jl, {
                index: u.index,
                active: "",
                name: u.name,
                order: u.order,
                style: "",
                colorset: d
            })),
            $("#luckysheet-sheets-item" + u.index).insertAfter(f),
            h.luckysheetfile.splice(n, 0, u),
            $("#luckysheet-sheet-area div.luckysheet-sheets-item").removeClass("luckysheet-sheets-item-active"),
            $("#luckysheet-sheets-item" + s).addClass("luckysheet-sheets-item-active"),
            $("#luckysheet-cell-main").append('<div id="luckysheet-datavisual-selection-set-' + s + '" class="luckysheet-datavisual-selection-set"></div>'),
            tl(!0),
            ne.saveParam("shc", s, {
                copyindex: o,
                name: u.name
            }),
            ve.changeSheetExec(s),
            ve.reOrderAllSheet(),
            h.clearjfundo)
            h.jfredo.push({
                type: "copySheet",
                copyindex: o,
                index: u.index,
                sheetIndex: u.index
            });
        else if (h.jfredo.length > 0) {
            let m = h.jfredo[h.jfredo.length - 1];
            m.type == "copySheet" && (m.index = u.index,
                m.sheetIndex = u.index)
        }
        return setTimeout(() => {
            l && typeof l == "function" && l()
        }
            , 1),
            u
    }
    function Lg(e = {}) {
        let { order: n = K(h.currentSheetIndex), success: t } = je({}, e)
            , l = h.luckysheetfile[n];
        return l == null ? U.info("The order parameter is invalid.", "") : (ve.setSheetHide(l.index),
            setTimeout(() => {
                t && typeof t == "function" && t()
            }
                , 1),
            l)
    }
    function zg(e = {}) {
        let { order: n = K(h.currentSheetIndex), success: t } = je({}, e)
            , l = h.luckysheetfile[n];
        return l == null ? U.info("The order parameter is invalid.", "") : (ve.setSheetShow(l.index),
            setTimeout(() => {
                t && typeof t == "function" && t()
            }
                , 1),
            l)
    }
    function Og(e, n = {}) {
        if (e == null || !B(e) || h.luckysheetfile[e] == null)
            return U.info("The order parameter is invalid.", "");
        let t = h.luckysheetfile[e]
            , { success: l } = je({}, n);
        return $("#luckysheet-sheet-area div.luckysheet-sheets-item").removeClass("luckysheet-sheets-item-active"),
            $("#luckysheet-sheets-item" + t.index).addClass("luckysheet-sheets-item-active"),
            ve.changeSheet(t.index),
            setTimeout(() => {
                l && typeof l == "function" && l()
            }
                , 1),
            ne.multipleRangeShow(),
            t
    }
    function Bg(e, n = {}) {
        if (L(e) != "string" || e.toString().length == 0)
            return U.info("The name parameter is invalid.", "");
        let { order: t = K(h.currentSheetIndex), success: l } = je({}, n)
            , a = h.luckysheetfile[t];
        if (a == null)
            return U.info("The order parameter is invalid.", "");
        let o = a.name;
        if (a.name = e,
            $("#luckysheet-sheets-item" + a.index + " .luckysheet-sheets-item-name").text(e),
            ne.saveParam("all", a.index, e, {
                k: "name"
            }),
            h.clearjfundo) {
            let s = {};
            s.type = "sheetName",
                s.sheetIndex = a.index,
                s.oldtxt = o,
                s.txt = e,
                h.jfundo.length = 0,
                h.jfredo.push(s)
        }
        l && typeof l == "function" && l()
    }
    function Hg(e, n = {}) {
        if (L(e) != "string" || e.toString().length == 0)
            return U.info("The color parameter is invalid.", "");
        let { order: t = K(h.currentSheetIndex), success: l } = je({}, n)
            , a = h.luckysheetfile[t];
        if (a == null)
            return U.info("The order parameter is invalid.", "");
        let o = a.color;
        if (a.color = e,
            $("#luckysheet-sheets-item" + a.index).find(".luckysheet-sheets-item-color").remove(),
            $("#luckysheet-sheets-item" + a.index).append('<div class="luckysheet-sheets-item-color" style=" position: absolute; width: 100%; height: 3px; bottom: 0px; left: 0px; background-color: ' + e + ';"></div>'),
            ne.saveParam("all", a.index, e, {
                k: "color"
            }),
            h.clearjfundo) {
            let s = {};
            s.type = "sheetColor",
                s.sheetIndex = a.index,
                s.oldcolor = o,
                s.color = e,
                h.jfundo.length = 0,
                h.jfredo.push(s)
        }
        l && typeof l == "function" && l()
    }
    function Vg(e, n = {}) {
        if (e != "left" && e != "right" && !B(e))
            return U.info("Type parameter not available", "");
        B(e) && (e = parseInt(e));
        let t = K(h.currentSheetIndex)
            , { order: l = t, success: a } = je({}, n)
            , o = h.luckysheetfile[l];
        if (o == null)
            return U.info("ncorrect worksheet index", "");
        let s = o.index;
        if (e == "left") {
            if (l == 0)
                return;
            let d = h.luckysheetfile[l - 1].index;
            $("#luckysheet-sheets-item" + s).insertBefore($("#luckysheet-sheets-item" + d)),
                h.luckysheetfile.splice(l, 1),
                h.luckysheetfile.splice(l - 1, 0, o)
        } else if (e == "right") {
            if (l == h.luckysheetfile.length - 1)
                return;
            let d = h.luckysheetfile[l + 1].index;
            $("#luckysheet-sheets-item" + s).insertAfter($("#luckysheet-sheets-item" + d)),
                h.luckysheetfile.splice(l, 1),
                h.luckysheetfile.splice(l + 1, 0, o)
        } else {
            if (e < 0 && (e = 0),
                e > h.luckysheetfile.length - 1 && (e = h.luckysheetfile.length - 1),
                e == l)
                return;
            if (e < l) {
                let d = h.luckysheetfile[e].index;
                $("#luckysheet-sheets-item" + s).insertBefore($("#luckysheet-sheets-item" + d))
            } else {
                let d = h.luckysheetfile[e].index;
                $("#luckysheet-sheets-item" + s).insertAfter($("#luckysheet-sheets-item" + d))
            }
            h.luckysheetfile.splice(l, 1),
                h.luckysheetfile.splice(e, 0, o)
        }
        let u = {};
        h.luckysheetfile.forEach((d, f, m) => {
            m[f].order = f,
                u[d.index.toString()] = f
        }
        ),
            ne.saveParam("shr", null, u),
            a && typeof a == "function" && a()
    }
    function qg(e, n = {}) {
        if (e == null || e.length == 0)
            return U.info("Type orderList not available", "");
        let t = {};
        e.forEach(o => {
            t[o.index.toString()] = o.order
        }
        ),
            h.luckysheetfile.sort((o, s) => {
                let u = t[o.index.toString()]
                    , d = t[s.index.toString()];
                return u != null && d != null ? u - d : u != null ? -1 : (d != null,
                    1)
            }
            );
        let l = {};
        h.luckysheetfile.forEach((o, s, u) => {
            if (u[s].order = s,
                l[o.index.toString()] = s,
                s > 0) {
                let d = u[s - 1].index;
                $("#luckysheet-sheets-item" + o.index).insertAfter($("#luckysheet-sheets-item" + d))
            }
        }
        ),
            ne.saveParam("shr", null, l);
        let { success: a } = je({}, n);
        a && typeof a == "function" && a()
    }
    function jg(e, n = {}) {
        if (!B(e) || e < .1 || e > 4)
            return U.info("The zoom parameter is invalid.", "");
        let { order: t = K(h.currentSheetIndex), success: l } = je({}, n)
            , a = h.luckysheetfile[t];
        if (a == null)
            return U.info("The order parameter is invalid.", "");
        if (a.zoomRatio = e,
            ne.saveParam("all", a.index, e, {
                k: "zoomRatio"
            }),
            a.index == h.currentSheetIndex) {
            h.zoomRatio = e;
            let o = ve.getSheetByIndex();
            Re.images = o.images,
                Re.allImagesShow(),
                Re.init(),
                ar(),
                Wa()
        }
        l && typeof l == "function" && l()
    }
    function Ug(e = {}) {
        let { order: n = K(h.currentSheetIndex), success: t } = je({}, e)
            , l = h.luckysheetfile[n];
        return l == null ? U.info("The order parameter is invalid.", "") : (l.showGridLines = !0,
            l.index == h.currentSheetIndex && (h.showGridLines = !0,
                setTimeout(function () {
                    He()
                }, 1)),
            setTimeout(() => {
                t && typeof t == "function" && t()
            }
                , 1),
            l)
    }
    function Gg(e = {}) {
        let { order: n = K(h.currentSheetIndex), success: t } = je({}, e)
            , l = h.luckysheetfile[n];
        return l == null ? U.info("The order parameter is invalid.", "") : (l.showGridLines = !1,
            l.index == h.currentSheetIndex && (h.showGridLines = !1,
                setTimeout(function () {
                    He()
                }, 1)),
            setTimeout(() => {
                t && typeof t == "function" && t()
            }
                , 1),
            l)
    }
    function Wg(e = {}) {
        Ye();
        let { success: n } = je({}, e);
        n && typeof n == "function" && n()
    }
    function Yg(e = {}) {
        let { scrollLeft: n, scrollTop: t, targetRow: l, targetColumn: a, success: o } = je({}, e);
        if (n != null) {
            if (!B(n))
                return U.info("The scrollLeft parameter is invalid.", "");
            $("#luckysheet-scrollbar-x").scrollLeft(n)
        } else if (a != null) {
            if (!B(a))
                return U.info("The targetColumn parameter is invalid.", "");
            let s = h.visibledatacolumn[a]
                , u = a <= 0 ? 0 : h.visibledatacolumn[a - 1];
            $("#luckysheet-scrollbar-x").scrollLeft(u)
        }
        if (t != null) {
            if (!B(t))
                return U.info("The scrollTop parameter is invalid.", "");
            $("#luckysheet-scrollbar-y").scrollTop(t)
        } else if (l != null) {
            if (!B(l))
                return U.info("The targetRow parameter is invalid.", "");
            let s = h.visibledatarow[l]
                , u = l <= 0 ? 0 : h.visibledatarow[l - 1];
            $("#luckysheet-scrollbar-y").scrollTop(u)
        }
        o && typeof o == "function" && o()
    }
    function Xg(e = {}) {
        $t();
        let { success: n } = je({}, e);
        n && typeof n == "function" && n()
    }
    function Kg(e = {}) {
        let { range: n = h.luckysheet_select_save[h.luckysheet_select_save.length - 1] } = je({}, e);
        if (L(n) == "string") {
            if (!p.iscelldata(n))
                return U.info("The range parameter is invalid.", "");
            let w = p.getcellrange(n);
            n = {
                row: w.row,
                column: w.column
            }
        }
        if (L(n) != "object" || n.row == null || n.column == null)
            return U.info("The range parameter is invalid.", "");
        let t = n.row[0]
            , l = n.row[1]
            , a = n.column[0]
            , o = n.column[1];
        if (Dt(h.config, t, l, a, o))
            return U.info("Cannot perform this operation on partially merged cells", "");
        let u = h.visibledatarow, d = h.visibledatacolumn, f, m;
        t - 1 < 0 ? (f = 0,
            m = u[l]) : (f = u[t - 1],
                m = u[l] - u[t - 1]);
        let g, y;
        a - 1 < 0 ? (g = 0,
            y = d[o]) : (g = d[a - 1],
                y = d[o] - d[a - 1]);
        let v = $("<canvas>").attr({
            width: Math.ceil(y * h.devicePixelRatio),
            height: Math.ceil(m * h.devicePixelRatio)
        }).css({
            width: y,
            height: m
        });
        Vl(g, f, y, m, 1, 1, null, null, v);
        let k = v.get(0).getContext("2d");
        return k.beginPath(),
            k.moveTo(0, 0),
            k.lineTo(0, h.devicePixelRatio * m),
            k.lineWidth = h.devicePixelRatio * 2,
            k.strokeStyle = pl.strokeStyle,
            k.stroke(),
            k.closePath(),
            k.beginPath(),
            k.moveTo(0, 0),
            k.lineTo(h.devicePixelRatio * y, 0),
            k.lineWidth = h.devicePixelRatio * 2,
            k.strokeStyle = pl.strokeStyle,
            k.stroke(),
            k.closePath(),
            v.get(0).toDataURL("image/png")
    }
    function Zg(e, n = {}) {
        if (e == null || e.toString().length == 0)
            return U.info("The name parameter is invalid.", "");
        $("#luckysheet_info_detail_input").val(e);
        let { success: t } = je({}, n);
        t && typeof t == "function" && t()
    }
    function Jg(e = {}) {
        let n = ""
            , t = $("#luckysheet_info_detail_input");
        if (t.length == 0)
            return U.info("Failed to get workbook name, label loading failed!"),
                n;
        n = $.trim(t.val());
        let { success: l } = je({}, e);
        return setTimeout(() => {
            l && typeof l == "function" && l()
        }
            , 1),
            n
    }
    function Qg(e = {}) {
        let n = lsDeepCopyObject(h.jfredo[h.jfredo.length - 1]);
        _n.redo(new Event("custom")),
            Dr();
        let { success: t } = je({}, e);
        return setTimeout(() => {
            t && typeof t == "function" && t()
        }
            , 1),
            n
    }
    function ey(e = {}) {
        let n = lsDeepCopyObject(h.jfundo[h.jfundo.length - 1]);
        _n.undo(new Event("custom")),
            Dr();
        let { success: t } = je({}, e);
        return setTimeout(() => {
            t && typeof t == "function" && t()
        }
            , 1),
            n
    }
    function im() {
        let e = lsDeepCopyArray(h.luckysheetfile);
        return e.forEach((n, t, l) => {
            n.data != null && n.data.length > 0 && (n.celldata = ve.getGridData(n.data)),
                delete n.load,
                delete n.freezen
        }
        ),
            e
    }
    function ty(e = {}) {
        let { index: n, order: t, name: l } = je({}, e);
        return n != null ? ve.getSheetByIndex(n) : t != null ? h.luckysheetfile[t] : l != null ? ve.getSheetByName(l) : ve.getSheetByIndex()
    }
    function ly(e = {}) {
        let { order: n = K(h.currentSheetIndex) } = je({}, e)
            , t = h.luckysheetfile[n];
        if (t == null)
            return U.info("The order parameter is invalid.", "");
        let l = lsDeepCopyArray(t.data);
        return (l == null || l.length == 0) && (l = lsDeepCopyArray(ve.buildGridData(t))),
            l
    }
    function ry(e = {}) {
        let { order: n = K(h.currentSheetIndex) } = je({}, e)
            , t = h.luckysheetfile[n];
        return t == null ? U.info("The order parameter is invalid.", "") : lsDeepCopyObject(t.config)
    }
    function ny(e, n = {}) {
        if (L(e) != "object")
            return U.info("The cfg parameter is invalid.", "");
        let { order: t = K(h.currentSheetIndex), success: l } = je({}, n)
            , a = h.luckysheetfile[t];
        if (a == null)
            return U.info("The order parameter is invalid.", "");
        a.config = e,
            a.index == h.currentSheetIndex && (h.config = e,
                ("rowhidden" in e || "colhidden" in e || "rowlen" in e || "columnlen" in e) && Ct(h.flowdata.length, h.flowdata[0].length),
                setTimeout(function () {
                    He()
                }, 1)),
            l && typeof l == "function" && l()
    }
    function ay() {
        return Ft()
    }
    function iy(e, n = {}) {
        if (L(e) != "object")
            return U.info("The optionItem parameter is invalid.", "");
        let { type: t, type2: l = null, value1: a = "", value2: o = "", remote: s = !1, prohibitInput: u = !1, hintShow: d = !1, hintText: f = "", checked: m = !1 } = je({}, e)
            , g = ["dropdown", "checkbox", "number", "number_integer", "number_decimal", "text_content", "text_length", "date", "validity"]
            , y = ["bw", "nb", "eq", "ne", "gt", "lt", "gte", "lte"]
            , v = ["include", "exclude", "equal"]
            , k = ["bw", "nb", "eq", "ne", "bf", "nbf", "af", "naf"]
            , b = ["card", "phone"];
        if (!g.includes(t))
            return U.info("The optionItem.type parameter is invalid.", "");
        let w = Q().dataVerification;
        if (t == "dropdown") {
            if (a.length == 0) {
                U.info('<i class="fa fa-exclamation-triangle"></i>', w.tooltipInfo1);
                return
            }
        } else if (t == "checkbox") {
            if (a.length == 0 || o.length == 0) {
                U.info('<i class="fa fa-exclamation-triangle"></i>', w.tooltipInfo2);
                return
            }
        } else if (t == "number" || t == "number_integer" || t == "number_decimal") {
            if (!y.includes(l))
                return U.info("The optionItem.type2 parameter is invalid.", "");
            if (!B(a)) {
                U.info('<i class="fa fa-exclamation-triangle"></i>', w.tooltipInfo3);
                return
            }
            if (l == "bw" || l == "nb") {
                if (!B(o)) {
                    U.info('<i class="fa fa-exclamation-triangle"></i>', w.tooltipInfo3);
                    return
                }
                if (Number(o) < Number(a)) {
                    U.info('<i class="fa fa-exclamation-triangle"></i>', w.tooltipInfo4);
                    return
                }
            }
        } else if (t == "text_content") {
            if (!v.includes(l))
                return U.info("The optionItem.type2 parameter is invalid.", "");
            if (a.length == 0) {
                U.info('<i class="fa fa-exclamation-triangle"></i>', w.tooltipInfo5);
                return
            }
        } else if (t == "text_length") {
            if (!y.includes(l))
                return U.info("The optionItem.type2 parameter is invalid.", "");
            if (!B(a)) {
                U.info('<i class="fa fa-exclamation-triangle"></i>', w.tooltipInfo3);
                return
            }
            if (l == "bw" || l == "nb") {
                if (!B(o)) {
                    U.info('<i class="fa fa-exclamation-triangle"></i>', w.tooltipInfo3);
                    return
                }
                if (Number(o) < Number(a)) {
                    U.info('<i class="fa fa-exclamation-triangle"></i>', w.tooltipInfo4);
                    return
                }
            }
        } else if (t == "date") {
            if (!k.includes(l))
                return U.info("The optionItem.type2 parameter is invalid.", "");
            if (!Pt(a)) {
                U.info('<i class="fa fa-exclamation-triangle"></i>', w.tooltipInfo6);
                return
            }
            if (l == "bw" || l == "nb") {
                if (!Pt(o)) {
                    U.info('<i class="fa fa-exclamation-triangle"></i>', w.tooltipInfo6);
                    return
                }
                if (sl(a, o) > 0) {
                    U.info('<i class="fa fa-exclamation-triangle"></i>', w.tooltipInfo7);
                    return
                }
            }
        } else if (t == "validity" && !b.includes(l))
            return U.info("The optionItem.type2 parameter is invalid.", "");
        if (L(s) != "boolean")
            return U.info("The optionItem.remote parameter is invalid.", "");
        if (L(u) != "boolean")
            return U.info("The optionItem.prohibitInput parameter is invalid.", "");
        if (L(d) != "boolean")
            return U.info("The optionItem.hintShow parameter is invalid.", "");
        let { range: x = h.luckysheet_select_save[h.luckysheet_select_save.length - 1], order: C = K(h.currentSheetIndex), success: S } = je({}, n);
        if (L(x) == "string") {
            if (!p.iscelldata(x))
                return U.info("The range parameter is invalid.", "");
            let E = p.getcellrange(x);
            x = {
                row: E.row,
                column: E.column
            }
        }
        if (L(x) != "object" || x.row == null || x.column == null)
            return U.info("The range parameter is invalid.", "");
        let _ = h.luckysheetfile[C];
        if (_ == null)
            return U.info("The order parameter is invalid.", "");
        let T = {
            type: t,
            type2: l,
            value1: a,
            value2: o,
            checked: m,
            remote: s,
            prohibitInput: u,
            hintShow: d,
            hintText: f
        }
            , A = lsDeepCopyObject(_.dataVerification)
            , R = lsDeepCopyArray(_.data);
        R.length == 0 && (R = ve.buildGridData(_));
        let I = x.row[0]
            , F = x.row[1]
            , N = x.column[0]
            , D = x.column[1];
        for (let E = I; E <= F; E++)
            for (let P = N; P <= D; P++)
                A[E + "_" + P] = T,
                    t == "checkbox" && (T.checked ? At(E, P, R, T.value1) : At(E, P, R, T.value2));
        if (_.index == h.currentSheetIndex) {
            let E = lsDeepCopyObject(_.dataVerification);
            t == "checkbox" ? Xe.refOfCheckbox(E, A, h.currentSheetIndex, R, x) : Xe.ref(E, A, h.currentSheetIndex)
        } else
            _.dataVerification = A,
                _.data = R;
        S && typeof S == "function" && S()
    }
    function oy(e = {}) {
        let { range: n = h.luckysheet_select_save[h.luckysheet_select_save.length - 1], order: t = K(h.currentSheetIndex), success: l } = je({}, e);
        if (L(n) == "string") {
            if (!p.iscelldata(n))
                return U.info("The range parameter is invalid.", "");
            let m = p.getcellrange(n);
            n = {
                row: m.row,
                column: m.column
            }
        }
        if (L(n) != "object" || n.row == null || n.column == null)
            return U.info("The range parameter is invalid.", "");
        let a = h.luckysheetfile[t];
        if (a == null)
            return U.info("The order parameter is invalid.", "");
        let o = lsDeepCopyObject(a.dataVerification)
            , s = n.row[0]
            , u = n.row[1]
            , d = n.column[0]
            , f = n.column[1];
        for (let m = s; m <= u; m++)
            for (let g = d; g <= f; g++)
                delete o[m + "_" + g];
        if (a.index == h.currentSheetIndex) {
            let m = lsDeepCopyObject(a.dataVerification);
            Xe.ref(m, o, h.currentSheetIndex)
        } else
            a.dataVerification = o;
        l && typeof l == "function" && l()
    }
    function sy(e, n = {}) {
        let { order: t = K(h.currentSheetIndex), rowIndex: l, colIndex: a, success: o } = je({}, n)
            , s = h.luckysheetfile[t];
        if (s == null)
            return U.info("The order parameter is invalid.", "");
        if (s.index == h.currentSheetIndex) {
            let u = h.luckysheet_select_save[h.luckysheet_select_save.length - 1];
            l == null && (l = u.row_focus || 0),
                l < 0 && (l = 0),
                l > h.visibledatarow.length && (l = h.visibledatarow.length),
                a == null && (a = u.column_focus || 0),
                a < 0 && (a = 0),
                a > h.visibledatacolumn.length && (a = h.visibledatacolumn.length);
            let d = a == 0 ? 0 : h.visibledatacolumn[a - 1]
                , f = l == 0 ? 0 : h.visibledatarow[l - 1]
                , m = new Image;
            m.onload = function () {
                let g = m.width
                    , y = m.height
                    , v = {
                        src: e,
                        left: d,
                        top: f,
                        originWidth: g,
                        originHeight: y
                    };
                Re.addImgItem(v),
                    o && typeof o == "function" && o()
            }
                ,
                m.src = e
        } else {
            let u = s.images || {}
                , d = s.config
                , f = s.zoomRatio || 1
                , m = s.row
                , g = s.visibledatarow || [];
            if (g.length === 0) {
                let x = 0;
                for (let C = 0; C < m; C++) {
                    let S = h.defaultrowlen;
                    if (d.rowlen != null && d.rowlen[C] != null && (S = d.rowlen[C]),
                        d.rowhidden != null && d.rowhidden[C] != null) {
                        g.push(x);
                        continue
                    }
                    x += Math.round((S + 1) * f),
                        g.push(x)
                }
            }
            let y = s.column
                , v = s.visibledatacolumn || [];
            if (v.length === 0) {
                let x = 0;
                for (let C = 0; C < y; C++) {
                    let S = h.defaultcollen;
                    if (d.columnlen != null && d.columnlen[C] != null && (S = d.columnlen[C]),
                        d.colhidden != null && d.colhidden[C] != null) {
                        v.push(x);
                        continue
                    }
                    x += Math.round((S + 1) * f),
                        v.push(x)
                }
            }
            l == null && (l = 0),
                l < 0 && (l = 0),
                l > g.length && (l = g.length),
                a == null && (a = 0),
                a < 0 && (a = 0),
                a > v.length && (a = v.length);
            let k = a == 0 ? 0 : v[a - 1]
                , b = l == 0 ? 0 : g[l - 1]
                , w = new Image;
            w.onload = function () {
                let x = {
                    src: e,
                    left: k,
                    top: b,
                    originWidth: w.width,
                    originHeight: w.height
                }, C, S, _ = 400;
                x.originHeight < x.originWidth ? (S = Math.round(x.originHeight * (_ / x.originWidth)),
                    C = _) : (C = Math.round(x.originWidth * (_ / x.originHeight)),
                        S = _);
                let T = lsDeepCopyObject(Re.imgItem);
                T.src = x.src,
                    T.originWidth = x.originWidth,
                    T.originHeight = x.originHeight,
                    T.default.width = C,
                    T.default.height = S,
                    T.default.left = x.left,
                    T.default.top = x.top,
                    T.crop.width = C,
                    T.crop.height = S;
                let A = Re.generateRandomId();
                u[A] = T,
                    s.images = u,
                    o && typeof o == "function" && o()
            }
                ,
                w.src = e
        }
    }
    function cy(e = {}) {
        let { order: n = K(h.currentSheetIndex), idList: t = "all", success: l } = je({}, e)
            , a = h.luckysheetfile[n];
        if (a == null)
            return U.info("The order parameter is invalid.", "");
        let o = a.images;
        if (o == null)
            return U.info("The worksheet has no pictures to delete.", "");
        if (t != "all" && L(t) != "array")
            return U.info("The idList parameter is invalid.", "");
        L(t) == "array" ? t.forEach(s => {
            delete o[s]
        }
        ) : o = null,
            a.images = o,
            a.index == h.currentSheetIndex && (Re.currentImgId != null && (t == "all" || t.includes(Re.currentImgId)) && ($("#luckysheet-modal-dialog-activeImage").hide(),
                $("#luckysheet-modal-dialog-cropping").hide(),
                $("#luckysheet-modal-dialog-slider-imageCtrl").hide()),
                Re.images = o,
                Re.allImagesShow(),
                Re.init()),
            l && typeof l == "function" && l()
    }
    function uy(e = {}) {
        let { order: n = K(h.currentSheetIndex), success: t } = je({}, e)
            , l = h.luckysheetfile[n];
        return l == null ? U.info("The order parameter is invalid.", "") : (setTimeout(function () {
            t && typeof t == "function" && t()
        }, 1),
            l.images)
    }
    function hy(e, n = {}) {
        let { success: t } = je({}, n);
        return setTimeout(() => {
            t && typeof t == "function" && t()
        }
            , 0),
            ve.getGridData(e)
    }
    function dy(e, n = {}) {
        let { success: t } = je({}, n);
        return setTimeout(() => {
            t && typeof t == "function" && t()
        }
            , 0),
            ve.buildGridData({
                celldata: e
            })
    }
    function Go() {
        let e = h.toJsonOptions;
        return e.title = $("#luckysheet_info_detail_input").val(),
            e.data = im(),
            Ft().forEach((n, t) => {
                n.data != null && (e.data[t].row = L(n.data) === "array" ? n.data.length : 0,
                    e.data[t].column = L(n.data[0]) === "array" ? n.data[0].length : 0)
            }
            ),
            e
    }
    function fy(e = "zh") {
        if (!["zh", "en", "es"].includes(e))
            return U.info("The lang parameter is invalid.", "");
        let n = Go();
        n.lang = e,
            luckysheet.create(n)
    }
    function my() {
        ne.websocket != null && ne.websocket.close(1e3)
    }
    function py(e) {
        if (e == null)
            return {
                column: h.luckysheet_select_save[h.luckysheet_select_save.length - 1].column,
                row: h.luckysheet_select_save[h.luckysheet_select_save.length - 1].row
            };
        let n = $e.getRangeByTxt(e);
        return {
            column: n[0].column,
            row: n[0].row
        }
    }
    function gy(e = h.luckysheet_select_save) {
        return L(e) === "object" && (e = [e]),
            $e.getTxtByRange(e)
    }
    function Uc(e) {
        let { prevPage: n, nextPage: t, total: l } = Q().button;
        $("#luckysheet-bottom-pager").remove(),
            $("#luckysheet-sheet-content").after('<div id="luckysheet-bottom-pager" style="font-size: 14px; margin-left: 10px; display: inline-block;"></div>'),
            $("#luckysheet-bottom-pager").sPage({
                page: e.pageIndex,
                total: e.total,
                selectOption: e.selectOption,
                pageSize: e.pageSize,
                showTotal: e.showTotal,
                showSkip: e.showSkip,
                showPN: e.showPN,
                prevPage: e.prevPage || n,
                nextPage: e.nextPage || t,
                totalTxt: e.totalTxt || l + e.total,
                backFun: function (a) {
                    a.pageIndex = a.page,
                        !!Je.createHookFunction("onTogglePager", a)
                }
            })
    }
    function yy(e) {
        p.execFunctionGroupForce(!0),
            He(),
            setTimeout(() => {
                e && typeof e == "function" && e()
            }
            )
    }
    function vy(e = {}) {
        let { data: n, success: t } = e
            , l = h.luckysheetfile;
        for (let s = 0; s < n.length; s++)
            for (let u = 0; u < l.length; u++)
                l[u].index === n[s].index && (l[u] = n[s]);
        let a = l[ve.getSheetIndex(h.currentSheetIndex)]
            , o = ve.buildGridData(a);
        a.data = o,
            a.isPivotTable ? (h.luckysheetcurrentisPivotTable = !0,
                isPivotInitial || Be.changePivotTable(index)) : (h.luckysheetcurrentisPivotTable = !1,
                    $("#luckysheet-modal-dialog-slider-pivot").hide(),
                    $t(!1)),
            ve.mergeCalculation(a.index),
            ve.setSheetParam(),
            setTimeout(function () {
                ve.showSheet(),
                    ve.restoreCache(),
                    p.execFunctionGroupForce(me.forceCalculation),
                    ve.restoreSheetAll(h.currentSheetIndex),
                    He(),
                    t && typeof t == "function" && t()
            }, 1),
            ne.saveParam("shs", null, h.currentSheetIndex)
    }
    function Gc(e, n, t, l) {
        if (e = e || h.flowdata,
            n == null && t == null) {
            let a = h.luckysheet_select_save[h.luckysheet_select_save.length - 1];
            n = a.row_focus || a.row[0],
                t = a.column_focus || a.column[0]
        }
        be.menuButtonFocus(e, n, t),
            setTimeout(() => {
                l && typeof l == "function" && l()
            }
            )
    }
    function Za(e, n) {
        return jc().every(({ r: a, c: o }) => {
            let s = h.flowdata[a][o];
            return s == null ? !1 : s[e] == n
        }
        )
    }
    function ky(e = 1) {
        Ar.createDialog(e),
            Ar.init(),
            $("#luckysheet-search-replace #searchInput input").focus()
    }
    var ji, pa = Ie(() => {
        Ze();
        ht();
        Et();
        vt();
        Pl();
        Ht();
        Ni();
        el();
        Pa();
        Kt();
        Ht();
        Hr();
        Al();
        fr();
        ia();
        dr();
        Yt();
        Gt();
        sa();
        Mt();
        zr();
        za();
        Fi();
        on();
        Jt();
        nl();
        qa();
        Sl();
        Hl();
        rr();
        gl();
        mr();
        Pr();
        Xt();
        jt();
        kn();
        Fo();
        zi();
        pr();
        Vr();
        ji = Ml(yn());
        Et();
        ga();
        Vo()
    }
    );

export { Gc, Go, Ka, Uc, Wc, Za, jo, pa, qo, zc };
