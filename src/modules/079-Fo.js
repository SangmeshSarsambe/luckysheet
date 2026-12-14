import { lsState } from "../engine/state.js";
import { chartHooks } from "../engine/chart-hooks.js";
import { outlineHooks } from "../engine/outline-hooks.js";
import { lazyInit, cu, je } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { lsDeepCopyArray, lsDeepCopyObject } from "./026-Kt.flowdata-control.js";
import { Ln, Pa } from "./043-Pa.js";
import { Dl, Si, kn, zn } from "./044-kn.js";
import { Re, Vr } from "./045-Vr.image-ctrl.js";
import { dataVerificationCtrl, pr } from "./046-pr.data-verification.js";
import { methods, Pl } from "./049-Pl.js";
import { Ve, jr } from "./050-jr.postil.js";
import { Be, on } from "./059-on.pivot-table.js";
import { Cl, Ha } from "./062-Ha.hyperlink.js";
import { $i, refreshRange, refreshAfterRowColChange, Ct, Gt, redrawGrid, Va, refreshGrid, refreshGridAll } from "./063-Gt.refresh-undo.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { $e, mr } from "./067-mr.condition-format.js";
import { Hr, tl } from "./069-Hr.js";
import { Wa, ar, zi } from "./076-zi.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Xt, showSelectionHighlight } from "./093-Xt.js";
import { _shiftCrossSheetReference, fixCrossSheetReferencesAfterRename } from "./099-ht.js";

    // (custom) formula text on other sheets changed by "delete cells": put back (undo) or
    // re-apply (redo)
    function lsApplyCrossText(ctrl, which) {
        if (!ctrl || !Array.isArray(ctrl.cross)) return;
        for (const x of ctrl.cross) {
            const sh = store.luckysheetfile[sheetPosition(x.sheetIndex)];
            if (!sh) continue;
            let cell = sh.data && sh.data[x.r] ? sh.data[x.r][x.c] : null;
            if (!cell && Array.isArray(sh.celldata)) { const cd = sh.celldata.find(q => q && q.r === x.r && q.c === x.c); cell = cd ? cd.v : null; }
            cell && typeof cell == "object" && (cell.f = x[which]);
        }
    }
    // (custom) recalculate formulas on other sheets whose text was restored / re-applied
    function lsRecalcCross(entry) {
        formula.execFunctionExist = entry.cross.map(p => ({ r: p.r, c: p.c, i: p.sheetIndex }));
        try {
            formula.execFunctionGroup(null, null, null, null)
        } finally {
            formula.execFunctionExist = null
        }
        formula.groupValuesRefresh();
        formula.execFunctionGlobalData = null
    }
    function Mo(e, n = "redo") {
        if (e == null)
            return;
        let t = e.data;
        n == "undo" && (t = e.curdata);
        for (let l = 0; l < e.range.length; l++) {
            let a = e.range[l].row[0]
                , o = e.range[l].row[1]
                , s = e.range[l].column[0]
                , u = e.range[l].column[1];
            for (let d = a; d < o + 1; d++)
                for (let f = s; f < u + 1 && !(d > t.length - 1); f++)
                    t[d] == null || t[d][f] == null || t[d][f].f == null || t[d][f].f == "" ? formula.delFunctionGroup(d, f, e.sheetIndex) : t[d][f] != null && t[d][f].f != null && t[d][f].f.length > 0 && formula.insertUpdateFunctionGroup(d, f, e.sheetIndex)
        }
    }
    var Fp, _n, Fo = lazyInit(() => {
        gl();
        Jt();
        on();
        mr();
        jr();
        Vr();
        pr();
        Ha();
        zi();
        kn();
        Ht();
        Pa();
        Hr();
        Gt();
        Et();
        Ze();
        Xt();
        Pl();
        Fp = {
            // "redo" undoes the newest entry of store.jfredo (the undo history); "undo" redoes
            // the newest entry of store.jfundo. Both understand the (custom) "batch" entry that
            // the AI assistant records for one turn (engine/ai-tools.js endAiBatch).
            redo: function (e) {
                lsState.noPrune++;
                try {
                    let top = store.jfredo[store.jfredo.length - 1];
                    return top && top.type == "batch" ? this._batchReplay(top, store.jfredo, store.jfundo, () => this._redoImpl(e)) : this._redoImpl(e)
                } finally {
                    lsState.noPrune--
                }
            },
            // (custom) replay the items of a batch entry: move it off `from`, put its items there
            // (so they are replayed newest first for undo, oldest first for redo), replay each
            // with the normal code (which moves it to `to` and never records new entries), then
            // put the batch back in place of its items on `to`.
            _batchReplay: function (batch, from, to, step) {
                from.pop();
                let items = batch.items || [];
                if (from === store.jfredo)
                    for (let i = 0; i < items.length; i++) from.push(items[i]);
                else
                    for (let i = items.length - 1; i >= 0; i--) from.push(items[i]);
                let moved = 0;
                try {
                    for (let i = 0; i < items.length; i++) {
                        let before = to.length;
                        step();
                        to.length > before && moved++
                    }
                } finally {
                    // whatever happened, the history keeps ONE entry for the batch
                    to.splice(to.length - moved, moved);
                    from.length -= items.length - moved;
                    to.push(batch);
                    store.clearjfundo = !0
                }
            },
            _redoImpl: function (e) {
                if (store.jfredo.length == 0)
                    return;
                let n = store.jfredo.pop();
                if (store.jfundo.push(n),
                    store.clearjfundo = !1,
                    sheetManage.hasSheet(n.sheetIndex) && store.currentSheetIndex != n.sheetIndex && sheetManage.changeSheetExec(n.sheetIndex),
                    n.type == "datachange") {
                    n.cross && (lsApplyCrossText(n, "before"), formula._dependencyInvalidate && formula._dependencyInvalidate("undo-move"));
                    Mo(n);
                    let l = {
                        cfg: n.config,
                        RowlChange: n.RowlChange,
                        cdformat: n.cdformat,
                        dataVerification: n.dataVerification,
                        dynamicArray: n.dynamicArray,
                        hyperlink: n.hyperlink
                    };
                    refreshGrid(n.data, n.dataRange, l),
                        n.cross && lsRecalcCross(n)
                } else if (n.type == "pasteCut") {
                    let l = {
                        sheetIndex: n.source.sheetIndex,
                        data: n.source.curData,
                        curData: n.source.data,
                        config: n.source.curConfig,
                        curConfig: n.source.config,
                        cdformat: n.source.curCdformat,
                        curCdformat: n.source.cdformat,
                        dataVerification: n.source.curDataVerification,
                        curDataVerification: n.source.dataVerification,
                        range: n.source.range
                    }
                        , a = {
                            sheetIndex: n.target.sheetIndex,
                            data: n.target.curData,
                            curData: n.target.data,
                            config: n.target.curConfig,
                            curConfig: n.target.config,
                            cdformat: n.target.curCdformat,
                            curCdformat: n.target.cdformat,
                            dataVerification: n.target.curDataVerification,
                            curDataVerification: n.target.dataVerification,
                            range: n.target.range
                        };
                    Va(l, a, n.RowlChange)
                } else if (n.type == "rangechange")
                    Mo(n),
                        refreshRange(n.data, n.range, n.cdformat);
                else if (n.type == "resize") {
                    store.config = n.config,
                        store.luckysheetfile[sheetPosition(n.sheetIndex)].config = store.config,
                        n.ctrlType == "resizeR" ? server.saveParam("cg", n.sheetIndex, n.config.rowlen, {
                            k: "rowlen"
                        }) : n.ctrlType == "resizeC" && server.saveParam("cg", n.sheetIndex, n.config.columnlen, {
                            k: "columnlen"
                        });
                    let l = lsDeepCopyObject(n.images);
                    store.luckysheetfile[sheetPosition(n.sheetIndex)].images = l,
                        server.saveParam("all", n.sheetIndex, l, {
                            k: "images"
                        }),
                        Re.images = l,
                        Re.allImagesShow(),
                        Ct(store.flowdata.length, store.flowdata[0].length)
                } else if (n.type == "cellRowChange")
                    refreshGridAll(n.data[0].length, n.data.length, n.data, n.config, n.range, n.ctrlType, n.ctrlValue, n.cdformat);
                else if (n.type == "extend")
                    refreshGridAll(n.data[0].length, n.data.length, n.data, n.config, n.range, "dele", n.ctrlValue);
                else if (n.type == "dele") {
                    let l = lsDeepCopyObject(n.ctrlValue);
                    l.restore = !0,
                        refreshGridAll(n.data[0].length, n.data.length, n.data, n.config, n.range, "extend", l)
                } else if (n.type == "addRC") {
                    let l = lsDeepCopyObject(n.ctrlValue);
                    l.direction == "rightbottom" && (l.index = l.index + 1),
                        refreshAfterRowColChange(n.data, n.config, "delRC", l, n.calc, n.filterObj, n.cf, n.af, n.freezen, n.dataVerification, n.hyperlink)
                    n.chartRanges && chartHooks.restoreRanges(n.chartRanges.before);
                    if (typeof _shiftCrossSheetReference === "function") {
                        if (l.rc == "r") {
                            _shiftCrossSheetReference({
                                historyEntry: n,
                                type: "deleteRow",
                                sheetIndex: store.currentSheetIndex,
                                rowIndex: l.index,
                                rowCount: l.len || 1
                            });
                        }
                        if (l.rc == "c") {
                            _shiftCrossSheetReference({
                                historyEntry: n,
                                type: "deleteCol",
                                sheetIndex: store.currentSheetIndex,
                                colIndex: l.index,
                                colCount: l.len || 1
                            });
                        }

                    }
                } else if (n.type == "delRC") {
                    let l = lsDeepCopyObject(n.ctrlValue);
                    l.restore = !0,
                        l.direction = "lefttop",
                        refreshAfterRowColChange(n.data, n.config, "addRC", l, n.calc, n.filterObj, n.cf, n.af, n.freezen, n.dataVerification, n.hyperlink)
                    n.chartRanges && chartHooks.restoreRanges(n.chartRanges.before);
                    if (typeof _shiftCrossSheetReference === "function") {
                        if (l.rc == "r") {
                            _shiftCrossSheetReference({
                                restoreFormulas: n.crossRefBackup,
                                type: "insertRow",
                                sheetIndex: store.currentSheetIndex,
                                rowIndex: l.index,
                                rowCount: l.len || 1
                            });
                        }
                        if (l.rc == "c") {
                            _shiftCrossSheetReference({
                                restoreFormulas: n.crossRefBackup,
                                type: "insertCol",
                                sheetIndex: store.currentSheetIndex,
                                colIndex: l.index,
                                colCount: l.len || 1
                            });
                        }

                    }

                } else if (n.type == "deleteCell")
                    lsApplyCrossText(n.ctrl, "before"),
                    $i(n.data, n.config, n.ctrl, n.calc, n.filterObj, n.cf, n.dataVerification, n.hyperlink);
                else if (n.type == "showHidRows")
                    store.config = n.config,
                        store.luckysheetfile[sheetPosition(n.sheetIndex)].config = n.config,
                        server.saveParam("cg", n.sheetIndex, n.config.rowhidden, {
                            k: "rowhidden"
                        }),
                        Ct(store.flowdata.length, store.flowdata[0].length);
                else if (n.type == "showHidCols")
                    store.config = n.config,
                        store.luckysheetfile[sheetPosition(n.sheetIndex)].config = n.config,
                        server.saveParam("cg", n.sheetIndex, n.config.colhidden, {
                            k: "colhidden"
                        }),
                        Ct(store.flowdata.length, store.flowdata[0].length);
                else if (n.type == "datachangeAll")
                    formula.execFunctionGroup(),
                        refreshGridAll(n.data[0].length, n.data.length, n.data, null, n.range, "datachangeAll", n.ctrlValue);
                else if (n.type == "datachangeAll_filter_clear")
                    Dl(n.filter_save),
                        $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").each(function (l) {
                            let a = $(this)
                                , o = n.optiongroups[l];
                            zn(a, o.optionstate, o.rowhidden, o.caljs, !1, o.st_r, o.ed_r, o.cindex, o.st_c, o.ed_c)
                        }),
                        server.saveParam("fsr", store.currentSheetIndex, {
                            filter: n.optiongroups,
                            filter_select: n.filter_save
                        }),
                        store.config = n.config,
                        store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                        store.config.rowhidden == null && (store.config.rowhidden = {}),
                        server.saveParam("cg", store.currentSheetIndex, store.config.rowhidden, {
                            k: "rowhidden"
                        }),
                        Ct(store.flowdata.length, store.flowdata[0].length),
                        $("#luckysheet-filter-menu, #luckysheet-filter-submenu").hide();
                else if (n.type == "datachangeAll_filter") {
                    let l = $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").eq(n.optionsindex)
                        , a = l.data("str")
                        , o = l.data("edr")
                        , s = l.data("cindex")
                        , u = l.data("stc")
                        , d = l.data("edc");
                    zn(l, Ln.hasKey(n.rowhidenPre), n.rowhidenPre, n.caljs, !0, a, o, s, u, d),
                        store.config = n.config,
                        store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                        store.config.rowhidden == null && (store.config.rowhidden = {}),
                        server.saveParam("cg", store.currentSheetIndex, store.config.rowhidden, {
                            k: "rowhidden"
                        }),
                        Ct(store.flowdata.length, store.flowdata[0].length),
                        $("#luckysheet-filter-menu, #luckysheet-filter-submenu").hide()
                } else if (n.type == "filtershow")
                    $("#luckysheet-filter-selected-sheet" + n.sheetIndex + ", #luckysheet-filter-options-sheet" + n.sheetIndex).remove(),
                        // (custom fix) the sheet kept its filter range, so the filter came back
                        // on the next sheet switch
                        store.luckysheetfile[sheetPosition(n.sheetIndex)] && (store.luckysheetfile[sheetPosition(n.sheetIndex)].filter_select = null),
                        server.allowUpdate && server.saveParam("all", n.sheetIndex, null, {
                            k: "filter_select"
                        });
                else if (n.type == "chartChange")
                    chartHooks.applyHistory(n, "undo");
                else if (n.type == "outlineChange")
                    outlineHooks.applyHistory(n, "undo");
                else if (n.type == "pivotTable_change")
                    store.luckysheetfile[sheetPosition(n.sheetIndex)].pivotTable = lsDeepCopyObject(n.pivotTable),
                        Be.getCellData(n.sheetIndex),
                        Be.initialPivotManage(!0),
                        Be.refreshPivotTable();
                else if (n.type == "addSheet")
                    sheetManage.deleteSheet(n.index),
                        sheetManage.changeSheetExec(n.currentSheetIndex),
                        $("#luckysheet-input-box").removeAttr("style"),
                        $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide();
                else if (n.type == "copySheet")
                    sheetManage.deleteSheet(n.index),
                        sheetManage.changeSheetExec(n.copyindex);
                else if (n.type == "deleteSheet") {
                    let l = !1;
                    for (let a = 0; a < store.luckysheetfile.length; a++)
                        store.luckysheetfile[a].name == n.name && (l = !0);
                    l || (sheetManage.createSheetbydata(n, "isrenew"),
                        $("#luckysheet-input-box").removeAttr("style"),
                        $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide())
                } else if (n.type == "sheetName")
                    fixCrossSheetReferencesAfterRename(n.txt, n.oldtxt),
                    store.luckysheetfile[sheetPosition(n.sheetIndex)].name = n.oldtxt,
                        $("#luckysheet-sheets-item" + n.sheetIndex).find(".luckysheet-sheets-item-name").html(n.oldtxt),
                        server.saveParam("all", n.sheetIndex, n.oldtxt, {
                            k: "name"
                        });
                else if (n.type == "sheetColor") {
                    store.luckysheetfile[sheetPosition(n.sheetIndex)].color = n.oldcolor;
                    let l = $("#luckysheet-sheets-item" + n.sheetIndex);
                    l.find(".luckysheet-sheets-item-color").remove(),
                        n.oldcolor != null && l.append('<div class="luckysheet-sheets-item-color" style=" position: absolute; width: 100%; height: 3px; bottom: 0px; left: 0px; background-color: ' + n.oldcolor + ';"></div>'),
                        server.saveParam("all", n.sheetIndex, n.oldcolor, {
                            k: "color"
                        })
                } else if (n.type == "aiSheetOrder")
                    // (custom) AI assistant move_sheet / hide_show_sheet
                    sheetManage.applySheetOrder(n.order);
                else if (n.type == "aiSheetHide")
                    n.hide ? sheetManage.setSheetShow(n.index) : sheetManage.setSheetHide(n.index, !0);
                else if (n.type == "mergeChange") {
                    let l = {
                        cfg: n.config,
                        calc: n.calc,
                        hyperlink: n.hyperlink
                    };
                    refreshGrid(n.data, n.range, l)
                } else if (n.type == "updateDataVerification")
                    dataVerificationCtrl.ref(n.currentDataVerification, n.historyDataVerification, n.sheetIndex);
                else if (n.type == "updateDataVerificationOfCheckbox")
                    dataVerificationCtrl.refOfCheckbox(n.currentDataVerification, n.historyDataVerification, n.sheetIndex, n.data, n.range);
                else if (n.type == "updateHyperlink")
                    Cl.ref(n.currentHyperlink, n.historyHyperlink, n.sheetIndex, n.data, n.range);
                else if (n.type == "updateCF") {
                    let l = n.data.historyRules;
                    for (let a = 0; a < l.length; a++) {
                        let o = l[a].sheetIndex;
                        store.luckysheetfile[sheetPosition(o)].luckysheet_conditionformat_save = l[a].luckysheet_conditionformat_save,
                            server.allowUpdate && server.saveParam("all", o, l[a].luckysheet_conditionformat_save, {
                                k: "luckysheet_conditionformat_save"
                            })
                    }
                    $e.ref()
                } else if (n.type == "updateAF") {
                    let l = n.data.historyRules
                        , a = sheetPosition(n.sheetIndex);
                    store.luckysheetfile[a].luckysheet_alternateformat_save = lsDeepCopyArray(l),
                        setTimeout(function () {
                            redrawGrid()
                        }, 1)
                } else if (n.type == "borderChange")
                    n.config.borderInfo == null ? server.saveParam("cg", n.sheetIndex, [], {
                        k: "borderInfo"
                    }) : server.saveParam("cg", n.sheetIndex, n.config.borderInfo, {
                        k: "borderInfo"
                    }),
                        store.config = n.config,
                        store.luckysheetfile[sheetPosition(n.sheetIndex)].config = store.config,
                        setTimeout(function () {
                            redrawGrid()
                        }, 1);
                else if (n.type == "postil") {
                    Ve.ref(n.data, n.rc);
                    for (let l = 0; l < n.rc.length; l++) {
                        let a = n.rc[l].split("_")[0]
                            , o = n.rc[l].split("_")[1];
                        n.data[a][o] != null && n.data[a][o].ps != null ? Ve.buildPs(a, o, n.data[a][o].ps) : Ve.buildPs(a, o, null)
                    }
                } else
                    n.type == "imageCtrl" ? (Re.images = lsDeepCopyObject(n.images),
                        Re.allImagesShow(),
                        Re.ref()) : n.type == "zoomChange" && (store.zoomRatio = n.zoomRatio,
                            server.saveParam("all", n.currentSheetIndex, n.zoomRatio, {
                                k: "zoomRatio"
                            }),
                            ar(),
                            Wa());
                tl(e),
                    // (custom fix) give the selection its own copy: sharing the history entry's
                    // range object meant that clicking another cell rewrote the entry, and the
                    // next undo/redo of that entry crashed
                    n.range && (store.luckysheet_select_save = lsDeepCopyArray(n.range),
                        showSelectionHighlight()),
                    store.clearjfundo = !0;
                let t = cu(je({}, n), {
                    data: n.curdata,
                    curdata: n.data
                });
                methods.createHookFunction("updated", t)
            },
            undo: function () {
                lsState.noPrune++;
                try {
                    let top = store.jfundo[store.jfundo.length - 1];
                    if (top && top.type == "batch")
                        return this._batchReplay(top, store.jfundo, store.jfredo, () => this._undoImpl());
                    return this._undoImpl()
                } finally {
                    lsState.noPrune--
                }
            },
            _undoImpl: function () {
                if (store.jfundo.length == 0)
                    return;
                let e = store.jfundo.pop();
                if (store.jfredo.push(e),
                    store.clearjfundo = !1,
                    sheetManage.hasSheet(e.sheetIndex) && store.currentSheetIndex != e.sheetIndex && sheetManage.changeSheetExec(e.sheetIndex),
                    e.type == "datachange") {
                    let n = {
                        cfg: e.curConfig,
                        RowlChange: e.RowlChange,
                        cdformat: e.curCdformat,
                        dataVerification: e.curDataVerification,
                        dynamicArray: e.curDynamicArray,
                        hyperlink: e.curHyperlink
                    };
                    e.cross && (lsApplyCrossText(e, "after"), formula._dependencyInvalidate && formula._dependencyInvalidate("redo-move")),
                    Mo(e, "undo"),
                        refreshGrid(e.curdata, e.range, n),
                        e.cross && lsRecalcCross(e)
                } else if (e.type == "pasteCut")
                    Va(e.source, e.target, e.RowlChange);
                else if (e.type == "rangechange")
                    Mo(e, "undo"),
                        refreshRange(e.curdata, e.range, e.curCdformat);
                else if (e.type == "resize") {
                    store.config = e.curconfig,
                        store.luckysheetfile[sheetPosition(e.sheetIndex)].config = store.config,
                        e.ctrlType == "resizeR" ? server.saveParam("cg", e.sheetIndex, e.curconfig.rowlen, {
                            k: "rowlen"
                        }) : e.ctrlType == "resizeC" && server.saveParam("cg", e.sheetIndex, e.curconfig.columnlen, {
                            k: "columnlen"
                        });
                    let n = lsDeepCopyObject(e.curImages);
                    store.luckysheetfile[sheetPosition(e.sheetIndex)].images = n,
                        server.saveParam("all", e.sheetIndex, n, {
                            k: "images"
                        }),
                        Re.images = n,
                        Re.allImagesShow(),
                        Ct(store.flowdata.length, store.flowdata[0].length)
                } else if (e.type == "cellRowChange")
                    refreshGridAll(e.curdata[0].length, e.curdata.length, e.curdata, e.curconfig, e.currange, e.ctrlType, e.ctrlValue, e.curCdformat);
                else if (e.type == "extend")
                    refreshGridAll(e.curdata[0].length, e.curdata.length, e.curdata, e.curconfig, e.currange, e.ctrlType, e.ctrlValue);
                else if (e.type == "dele") {
                    let n = lsDeepCopyObject(e.ctrlValue);
                    n.restore = !0,
                        refreshGridAll(e.curdata[0].length, e.curdata.length, e.curdata, e.curconfig, e.currange, e.ctrlType, e.ctrlValue)
                } else if (e.type == "addRC") {
                    refreshAfterRowColChange(e.curData, e.curConfig, "addRC", e.ctrlValue, e.curCalc, e.curFilterObj, e.curCf, e.curAf, e.curFreezen, e.curDataVerification, e.curHyperlink);
                    e.chartRanges && chartHooks.restoreRanges(e.chartRanges.after);
                    if (typeof _shiftCrossSheetReference === "function") {
                        if (e.ctrlValue.rc == "r") {
                            _shiftCrossSheetReference({
                                restoreFormulas: e.crossRefBackup,
                                type: "insertRow", // undo adding rows = delete
                                sheetIndex: store.currentSheetIndex,
                                rowIndex: e.ctrlValue.index,
                                rowCount: e.ctrlValue.len || 1
                            });
                        }
                        else if (e.ctrlValue.rc == "c") {
                            _shiftCrossSheetReference({
                                restoreFormulas: e.crossRefBackup,
                                type: "insertCol", // undo adding columns = delete
                                sheetIndex: store.currentSheetIndex,
                                colIndex: e.ctrlValue.index,
                                colCount: e.ctrlValue.len || 1
                            });
                        }
                    }
                }
                else if (e.type == "delRC") {
                    refreshAfterRowColChange(e.curData, e.curConfig, "delRC", e.ctrlValue, e.curCalc, e.curFilterObj, e.curCf, e.curAf, e.curFreezen, e.curDataVerification, e.curHyperlink);
                    e.chartRanges && chartHooks.restoreRanges(e.chartRanges.after);
                    if (typeof _shiftCrossSheetReference === "function") {
                        if (e.ctrlValue.rc == "r") {
                            _shiftCrossSheetReference({
                                historyEntry: e,
                                type: "deleteRow",
                                sheetIndex: store.currentSheetIndex,
                                rowIndex: e.ctrlValue.index,
                                rowCount: e.ctrlValue.len || 1
                            });
                        }
                        else if (e.ctrlValue.rc == "c") {
                            _shiftCrossSheetReference({
                                historyEntry: e,
                                type: "deleteCol",
                                sheetIndex: store.currentSheetIndex,
                                colIndex: e.ctrlValue.index,
                                colCount: e.ctrlValue.len || 1
                            });
                        }

                    }
                }
                else if (e.type == "deleteCell")
                    lsApplyCrossText(e.ctrl, "after"),
                    $i(e.curData, e.curConfig, e.ctrl, e.curCalc, e.curFilterObj, e.curCf, e.curDataVerification, e.curHyperlink);
                else if (e.type == "showHidRows")
                    store.config = e.curconfig,
                        store.luckysheetfile[sheetPosition(e.sheetIndex)].config = e.curconfig,
                        server.saveParam("cg", e.sheetIndex, e.curconfig.rowhidden, {
                            k: "rowhidden"
                        }),
                        Ct(store.flowdata.length, store.flowdata[0].length);
                else if (e.type == "showHidCols")
                    store.config = e.curconfig,
                        store.luckysheetfile[sheetPosition(e.sheetIndex)].config = e.curconfig,
                        server.saveParam("cg", e.sheetIndex, e.curconfig.colhidden, {
                            k: "colhidden"
                        }),
                        Ct(store.flowdata.length, store.flowdata[0].length);
                else if (e.type == "datachangeAll")
                    formula.execFunctionGroup(),
                        refreshGridAll(e.curdata[0].length, e.curdata.length, e.curdata, null, e.currange, "datachangeAll", e.ctrlValue);
                else if (e.type == "datachangeAll_filter_clear")
                    server.saveParam("fsc", store.currentSheetIndex, null),
                        store.config = e.curconfig,
                        store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                        server.saveParam("cg", store.currentSheetIndex, {}, {
                            k: "rowhidden"
                        }),
                        Ct(store.flowdata.length, store.flowdata[0].length),
                        $("#luckysheet-filter-menu .luckysheet-filter-selected-input").hide().find("input").val(),
                        $("#luckysheet-filter-selected span").data("type", "0").data("type", null).text("\u65E0"),
                        $("#luckysheet-filter-selected-sheet" + store.currentSheetIndex + ", #luckysheet-filter-options-sheet" + store.currentSheetIndex).remove(),
                        $("#luckysheet-filter-menu, #luckysheet-filter-submenu").hide();
                else if (e.type == "datachangeAll_filter") {
                    let n = $("#luckysheet-filter-options-sheet" + store.currentSheetIndex + " .luckysheet-filter-options").eq(e.optionsindex)
                        , t = n.data("str")
                        , l = n.data("edr")
                        , a = n.data("cindex")
                        , o = n.data("stc")
                        , s = n.data("edc");
                    zn(n, Ln.hasKey(e.rowhidden), e.rowhidden, e.caljs, !0, t, l, a, o, s),
                        store.config = e.curconfig,
                        store.luckysheetfile[sheetPosition(store.currentSheetIndex)].config = store.config,
                        server.saveParam("cg", store.currentSheetIndex, store.config.rowhidden, {
                            k: "rowhidden"
                        }),
                        Ct(store.flowdata.length, store.flowdata[0].length),
                        $("#luckysheet-filter-menu, #luckysheet-filter-submenu").hide()
                } else if (e.type == "filtershow")
                    store.luckysheet_select_save = [e.filter_save],
                        store.filterchage = !1,
                        Si(),
                        store.filterchage = !0,
                        server.saveParam("all", e.sheetIndex, e.filter_save, {
                            k: "filter_select"
                        });
                else if (e.type == "chartChange")
                    chartHooks.applyHistory(e, "redo");
                else if (e.type == "outlineChange")
                    outlineHooks.applyHistory(e, "redo");
                else if (e.type == "pivotTable_change")
                    store.luckysheetfile[sheetPosition(e.sheetIndex)].pivotTable = lsDeepCopyObject(e.pivotTablecur),
                        Be.getCellData(e.sheetIndex),
                        Be.initialPivotManage(!0),
                        Be.refreshPivotTable();
                else if (e.type == "addSheet")
                    sheetManage.createSheetbydata(e.sheetconfig),
                        $("#luckysheet-input-box").removeAttr("style"),
                        $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide();
                else if (e.type == "copySheet")
                    sheetManage.copySheet(e.copyindex);
                else if (e.type == "deleteSheet")
                    sheetManage.deleteSheet(e.index),
                        e.order == 0 ? sheetManage.changeSheetExec(store.luckysheetfile[0].index) : sheetManage.changeSheetExec(store.luckysheetfile[e.order - 1].index),
                        $("#luckysheet-input-box").removeAttr("style"),
                        $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide();
                else if (e.type == "sheetName")
                    fixCrossSheetReferencesAfterRename(e.oldtxt, e.txt),
                    store.luckysheetfile[sheetPosition(e.sheetIndex)].name = e.txt,
                        $("#luckysheet-sheets-item" + e.sheetIndex).find(".luckysheet-sheets-item-name").html(e.txt),
                        server.saveParam("all", e.sheetIndex, e.txt, {
                            k: "name"
                        });
                else if (e.type == "sheetColor") {
                    store.luckysheetfile[sheetPosition(e.sheetIndex)].color = e.color;
                    let n = $("#luckysheet-sheets-item" + e.sheetIndex);
                    n.find(".luckysheet-sheets-item-color").remove(),
                        e.color != null && n.append('<div class="luckysheet-sheets-item-color" style=" position: absolute; width: 100%; height: 3px; bottom: 0px; left: 0px; background-color: ' + e.color + ';"></div>'),
                        server.saveParam("all", e.sheetIndex, e.color, {
                            k: "color"
                        })
                } else if (e.type == "aiSheetOrder")
                    sheetManage.applySheetOrder(e.curOrder);
                else if (e.type == "aiSheetHide")
                    e.hide ? sheetManage.setSheetHide(e.index, !0) : sheetManage.setSheetShow(e.index);
                else if (e.type == "mergeChange") {
                    let n = {
                        cfg: e.curConfig,
                        calc: e.curCalc,
                        hyperlink: e.curHyperlink
                    };
                    refreshGrid(e.curData, e.range, n)
                } else if (e.type == "updateDataVerification")
                    dataVerificationCtrl.ref(e.historyDataVerification, e.currentDataVerification, e.sheetIndex);
                else if (e.type == "updateDataVerificationOfCheckbox")
                    dataVerificationCtrl.refOfCheckbox(e.historyDataVerification, e.currentDataVerification, e.sheetIndex, e.curData, e.range);
                else if (e.type == "updateHyperlink")
                    Cl.ref(e.historyHyperlink, e.currentHyperlink, e.sheetIndex, e.curData, e.range);
                else if (e.type == "updateCF") {
                    let n = e.data.currentRules;
                    for (let t = 0; t < n.length; t++) {
                        let l = n[t].sheetIndex;
                        store.luckysheetfile[sheetPosition(l)].luckysheet_conditionformat_save = n[t].luckysheet_conditionformat_save,
                            server.allowUpdate && server.saveParam("all", l, n[t].luckysheet_conditionformat_save, {
                                k: "luckysheet_conditionformat_save"
                            })
                    }
                    $e.ref()
                } else if (e.type == "updateAF") {
                    let n = e.data.currentRules
                        , t = sheetPosition(e.sheetIndex);
                    store.luckysheetfile[t].luckysheet_alternateformat_save = lsDeepCopyArray(n),
                        setTimeout(function () {
                            redrawGrid()
                        }, 1)
                } else if (e.type == "borderChange")
                    server.saveParam("cg", e.sheetIndex, e.curconfig.borderInfo, {
                        k: "borderInfo"
                    }),
                        store.config = e.curconfig,
                        store.luckysheetfile[sheetPosition(e.sheetIndex)].config = store.config,
                        setTimeout(function () {
                            redrawGrid()
                        }, 1);
                else if (e.type == "postil") {
                    Ve.ref(e.curdata, e.rc);
                    for (let n = 0; n < e.rc.length; n++) {
                        let t = e.rc[n].split("_")[0]
                            , l = e.rc[n].split("_")[1];
                        e.curdata[t][l] != null && e.curdata[t][l].ps != null ? Ve.buildPs(t, l, e.curdata[t][l].ps) : Ve.buildPs(t, l, null)
                    }
                } else
                    e.type == "imageCtrl" ? (Re.images = lsDeepCopyObject(e.curImages),
                        Re.allImagesShow(),
                        Re.ref()) : e.type == "zoomChange" && (store.zoomRatio = e.curZoomRatio,
                            server.saveParam("all", e.currentSheetIndex, e.curZoomRatio, {
                                k: "zoomRatio"
                            }),
                            ar(),
                            Wa());
                e.range && (store.luckysheet_select_save = lsDeepCopyArray(e.range),
                    showSelectionHighlight()),
                    store.clearjfundo = !0
            }
        },
            _n = Fp
    }
    );

export { Fo, _n };
