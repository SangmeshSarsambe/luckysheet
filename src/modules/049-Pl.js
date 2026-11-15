import { lazyInit } from "./000-runtime-header.js";
import { lsState } from "../engine/state.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";
import { Fr, Ul, jt } from "./012-jt.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { Kt, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { Re, Vr } from "./045-Vr.image-ctrl.js";
import { dataVerificationCtrl, pr } from "./046-pr.data-verification.js";
import { sa, wo } from "./047-sa.js";
import { Xs, tf } from "./048-tf.js";
import { Hl, freeze } from "./053-Hl.freeze.js";
import { Be, on } from "./059-on.pivot-table.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";

    var La, lp, methods, Pl = lazyInit(() => {
        Jt();
        jt();
        gl();
        Ht();
        Vr();
        pr();
        on();
        Hl();
        Et();
        sa();
        Sl();
        Kt();
        tf();
        Ze();
        La = {
            defaultStore: {
                container: null,
                luckysheetfile: null,
                defaultcolumnNum: 60,
                defaultrowNum: 84,
                fullscreenmode: !0,
                devicePixelRatio: 1,
                currentSheetIndex: 0,
                calculateSheetIndex: 0,
                flowdata: [],
                config: {},
                visibledatarow: [],
                visibledatacolumn: [],
                ch_width: 0,
                rh_height: 0,
                cellmainWidth: 0,
                cellmainHeight: 0,
                toolbarHeight: 0,
                infobarHeight: 0,
                calculatebarHeight: 0,
                rowHeaderWidth: 46,
                columnHeaderHeight: 20,
                cellMainSrollBarSize: 12,
                sheetBarHeight: 31,
                statisticBarHeight: 23,
                luckysheetTableContentHW: [0, 0],
                defaultcollen: 73,
                defaultrowlen: 19,
                jfcountfuncTimeout: null,
                jfautoscrollTimeout: null,
                luckysheet_select_status: !1,
                luckysheet_select_save: [{
                    row: [0, 0],
                    column: [0, 0]
                }],
                luckysheet_selection_range: [],
                luckysheet_copy_save: {},
                luckysheet_paste_iscut: !1,
                filterchage: !0,
                luckysheet_filter_save: {
                    row: [],
                    column: []
                },
                luckysheet_sheet_move_status: !1,
                luckysheet_sheet_move_data: [],
                luckysheet_scroll_status: !1,
                luckysheetisrefreshdetail: !0,
                luckysheetisrefreshtheme: !0,
                luckysheetcurrentisPivotTable: !1,
                luckysheet_rows_selected_status: !1,
                luckysheet_cols_selected_status: !1,
                luckysheet_rows_change_size: !1,
                luckysheet_rows_change_size_start: [],
                luckysheet_cols_change_size: !1,
                luckysheet_cols_change_size_start: [],
                luckysheet_cols_dbclick_timeout: null,
                luckysheet_cols_dbclick_times: 0,
                luckysheetCellUpdate: [],
                luckysheet_shiftpositon: null,
                iscopyself: !0,
                orderbyindex: 0,
                luckysheet_model_move_state: !1,
                luckysheet_model_xy: [0, 0],
                luckysheet_model_move_obj: null,
                luckysheet_cell_selected_move: !1,
                luckysheet_cell_selected_move_index: [],
                luckysheet_cell_selected_extend: !1,
                luckysheet_cell_selected_extend_index: [],
                luckysheet_cell_selected_extend_time: null,
                clearjfundo: !0,
                jfredo: [],
                jfundo: [],
                lang: "en",
                createChart: "",
                highlightChart: "",
                zIndex: 15,
                chartparam: {
                    luckysheetCurrentChart: null,
                    luckysheetCurrentChartActive: !1,
                    luckysheetCurrentChartMove: null,
                    luckysheetCurrentChartMoveTimeout: null,
                    luckysheetCurrentChartMoveObj: null,
                    luckysheetCurrentChartMoveXy: null,
                    luckysheetCurrentChartMoveWinH: null,
                    luckysheetCurrentChartMoveWinW: null,
                    luckysheetCurrentChartResize: null,
                    luckysheetCurrentChartResizeObj: null,
                    luckysheetCurrentChartResizeXy: null,
                    luckysheetCurrentChartResizeWinH: null,
                    luckysheetCurrentChartResizeWinW: null,
                    luckysheetInsertChartTosheetChange: !0,
                    luckysheetCurrentChartZIndexRank: 100,
                    luckysheet_chart_redo_click: !1,
                    luckysheetCurrentChartMaxState: !1,
                    jfrefreshchartall: "",
                    changeChartCellData: "",
                    renderChart: "",
                    getChartJson: ""
                },
                functionList: null,
                luckysheet_function: null,
                chart_selection: {},
                currentChart: "",
                scrollRefreshSwitch: !0,
                measureTextCache: {},
                measureTextCellInfoCache: {},
                measureTextCacheTimeOut: null,
                cellOverflowMapCache: {},
                zoomRatio: 1,
                visibledatacolumn_unique: null,
                visibledatarow_unique: null,
                showGridLines: !0,
                toobarObject: {},
                inlineStringEditCache: null,
                inlineStringEditRange: null,
                fontList: [],
                currentSheetView: "viewNormal"
            },
            defaultFormula: {
                searchFunctionCell: null,
                functionlistPosition: {},
                rangechangeindex: null,
                rangestart: !1,
                rangetosheet: null,
                rangeSetValueTo: null,
                func_selectedrange: {},
                rangedrag_column_start: !1,
                rangedrag_row_start: !1,
                rangeResizeObj: null,
                rangeResize: null,
                rangeResizeIndex: null,
                rangeResizexy: null,
                rangeResizeWinH: null,
                rangeResizeWinW: null,
                rangeResizeTo: null,
                rangeMovexy: null,
                rangeMove: !1,
                rangeMoveObj: null,
                rangeMoveIndex: null,
                rangeMoveRangedata: null,
                functionHTMLIndex: 0,
                functionRangeIndex: null,
                execvertex: {},
                execFunctionGroupData: null,
                execFunctionExist: null,
                formulaContainSheetList: {},
                cellTextToIndexList: {},
                isFunctionRangeSave: !1,
                formulaContainCellList: {},
                execFunctionGlobalData: {},
                groupValuesRefreshData: [],
                functionResizeData: {},
                functionResizeStatus: !1,
                functionResizeTimeout: null,
                data_parm_index: 0
            },
            defaultSheet: {
                sheetMaxIndex: 0,
                nulldata: null,
                mergeCalculationSheet: {},
                checkLoadSheetIndexToDataIndex: {},
                CacheNotLoadControll: []
            },
            defaultPivotTable: {
                pivotDatas: null,
                pivotSheetIndex: 0,
                pivotDataSheetIndex: 0,
                celldata: null,
                origindata: null,
                pivot_data_type: {},
                pivot_select_save: null,
                column: null,
                row: null,
                values: null,
                filter: null,
                showType: null,
                rowhidden: null,
                selected: null,
                caljs: null,
                initial: !0,
                filterparm: null,
                luckysheet_pivotTable_select_state: !1,
                jgridCurrentPivotInput: null,
                movestate: !1,
                moveitemposition: [],
                movesave: {},
                drawPivotTable: !0,
                pivotTableBoundary: [12, 6]
            },
            defaultImage: {
                imgItem: {
                    type: "3",
                    src: "",
                    originWidth: null,
                    originHeight: null,
                    default: {
                        width: null,
                        height: null,
                        left: null,
                        top: null
                    },
                    crop: {
                        width: null,
                        height: null,
                        offsetLeft: 0,
                        offsetTop: 0
                    },
                    isFixedPos: !1,
                    fixedLeft: null,
                    fixedTop: null,
                    border: {
                        width: 0,
                        radius: 0,
                        style: "solid",
                        color: "#000"
                    }
                },
                images: null,
                currentImgId: null,
                currentWinW: null,
                currentWinH: null,
                resize: null,
                resizeXY: null,
                move: !1,
                moveXY: null,
                cropChange: null,
                cropChangeXY: null,
                cropChangeObj: null,
                copyImgItemObj: null
            },
            defaultDataVerification: {
                defaultItem: {
                    type: "dropdown",
                    type2: null,
                    value1: "",
                    value2: "",
                    checked: !1,
                    remote: !1,
                    prohibitInput: !1,
                    hintShow: !1,
                    hintText: ""
                },
                curItem: null,
                dataVerification: null,
                selectRange: [],
                selectStatus: !1
            }
        },
            lp = {
                addDataAjax: function (e, n, t, l) {
                    let a = this;
                    n == null && (n = store.currentSheetIndex),
                        t == null && (t = server.loadSheetUrl),
                        $("#luckysheet-grid-window-1").append(Fr()),
                        e.currentPage++;
                    let o = "application/json;charset=UTF-8"
                        , s = sessionStorage.getItem("x-auth-token");
                    $.ajax({
                        method: "POST",
                        url: t,
                        headers: {
                            "x-auth-token": s
                        },
                        data: JSON.stringify(e),
                        contentType: o,
                        success: function (u) {
                            typeof u == "string" && (u = JSON.parse(u));
                            let d = u.data
                                , f = d.celldata;
                            wo(d.row, f),
                                setTimeout(function () {
                                    store.loadingObj.close()
                                }, 500),
                                l && typeof l == "function" && l(d)
                        }
                    })
                },
                reload: function (e, n, t, l) {
                    let a = this;
                    n == null && (n = store.currentSheetIndex),
                        t == null && (t = server.loadSheetUrl),
                        $("#luckysheet-grid-window-1").append(Fr());
                    let o = {
                        gridKey: server.gridKey,
                        index: n
                    };
                    e = $.extend(!0, e, o);
                    let s = store.luckysheetfile[sheetPosition(n)];
                    $.post(t, e, function (u) {
                        let d = new Function("return " + u)();
                        s.celldata = d[n.toString()];
                        let f = sheetManage.buildGridData(s);
                        setTimeout(function () {
                            store.loadingObj.close()
                        }, 500),
                            s.data = f,
                            store.flowdata = f,
                            editor.webWorkerFlowDataCache(f),
                            Xs(f[0].length, f.length, f, null, !1),
                            s.load = "1",
                            store.luckysheet_select_save.length = 0,
                            store.luckysheet_selection_range = [],
                            server.saveParam("shs", null, store.currentSheetIndex),
                            sheetManage.changeSheet(n),
                            l && typeof l == "function" && l()
                    })
                },
                clearSheetByIndex: function (e) {
                    let n = sheetPosition(e)
                        , t = store.luckysheetfile[n];
                    t.isPivotTable ? delete store.luckysheetfile[n] : (t.data = [],
                        t.row = store.defaultrowNum,
                        t.column = store.defaultcolumnNum,
                        t.chart = [],
                        t.config = null,
                        t.filter = null,
                        t.filter_select = null,
                        t.celldata = [],
                        t.pivotTable = {},
                        t.calcChain = [],
                        t.status = 0,
                        t.load = 0,
                        store.flowdata = [],
                        editor.webWorkerFlowDataCache(store.flowdata),
                        $("#" + store.container + " .luckysheet-data-visualization-chart").remove(),
                        $("#" + store.container + " .luckysheet-datavisual-selection-set").remove(),
                        $("#luckysheet-row-count-show, #luckysheet-formula-functionrange-select, #luckysheet-row-count-show, #luckysheet-column-count-show, #luckysheet-change-size-line, #luckysheet-cell-selected-focus, #luckysheet-selection-copy, #luckysheet-cell-selected-extend, #luckysheet-cell-selected-move, #luckysheet-cell-selected").hide(),
                        delete t.load)
                },
                clear: function (e) {
                    let n = this;
                    if (e == "all")
                        for (let t = 0; t < store.luckysheetfile.length; t++) {
                            let l = store.luckysheetfile[t];
                            n.clearSheetByIndex(l.index)
                        }
                    else
                        e == null && (e = store.currentSheetIndex),
                            n.clearSheetByIndex(e);
                    sheetManage.changeSheet(store.luckysheetfile[0].index)
                },
                destroy: function () {
                    $("#" + store.container).empty(),
                        $("body > .luckysheet-cols-menu").remove(),
                        $("#luckysheet-modal-dialog-mask, #luckysheetTextSizeTest, #luckysheet-icon-morebtn-div").remove(),
                        $("#luckysheet-input-box").parent().remove(),
                        $("#luckysheet-formula-help-c").remove(),
                        $(".chartSetting, .luckysheet-modal-dialog-slider").remove(),
                        $(document).off(".luckysheetEvent"),
                        $(document).off(".luckysheetProtection"),
                        freeze.initialHorizontal = !0,
                        freeze.initialVertical = !0;
                    let e = lsDeepCopyObject(La.defaultStore);
                    for (let s in e)
                        s in store && (store[s] = e[s]);
                    let n = lsDeepCopyObject(La.defaultFormula);
                    for (let s in n)
                        s in formula && (formula[s] = n[s]);
                    let t = lsDeepCopyObject(La.defaultSheet);
                    for (let s in t)
                        s in sheetManage && (sheetManage[s] = t[s]);
                    let l = lsDeepCopyObject(La.defaultPivotTable);
                    for (let s in l)
                        s in Be && (Be[s] = l[s]);
                    let a = lsDeepCopyObject(La.defaultImage);
                    for (let s in a)
                        s in Re && (Re[s] = a[s]);
                    let o = lsDeepCopyObject(La.defaultDataVerification);
                    for (let s in o)
                        s in dataVerificationCtrl && (dataVerificationCtrl[s] = o[s]);
                    lsState.dependentSheets = null;
                    lsState.sheetRefRegex = null;
                    lsState.cellDataCache = null;
                    lsState.vlookupCache = {};
                    lsState.xlookupCache = {};
                    if (typeof editor !== "undefined" && editor.deepCopyFlowDataWorker) {
                        editor.deepCopyFlowDataWorker.terminate();
                        editor.deepCopyFlowDataWorker = null;
                        editor.deepCopyFlowDataState = false;
                    }
                    if (typeof formula !== "undefined") {
                        formula.execFunctionGlobalData = null;
                        lsState.compiledFormulas && lsState.compiledFormulas.clear();
                    }
                    window.__cfComputeCache = {};
                    window.__cfComputeDirty = {};
		    window._cfReinitCacheVars && window._cfReinitCacheVars();
                    store.asyncLoad = ["core"]
                },
                editorChart: function (e) {
                    let n = Ul[0]
                        , t = "luckysheetEditMode-datav-chart"
                        , l = t + "_selection";
                    e.chart_id = t;
                    let a = e.chartTheme;
                    a = a == null ? "default0000" : a,
                        luckysheet.insertChartTosheet(e.sheetIndex, e.dataSheetIndex, e.option, e.chartType, e.selfOption, e.defaultOption, e.row, e.column, n, t, l, e.chartStyle, e.rangeConfigCheck, e.rangeRowCheck, e.rangeColCheck, e.chartMarkConfig, e.chartTitleConfig, e.winWidth, e.winHeight, e.scrollLeft, e.scrollTop, a, e.myWidth, e.myHeight, e.myLeft != null ? parseFloat(e.myLeft) : null, e.myTop != null ? parseFloat(e.myTop) : null, e.myindexrank, !0),
                        $("#" + t).find(".luckysheet-modal-controll-update").click()
                },
                // (custom) true when the host registered this hook; lets callers skip
                // preparing expensive hook arguments nobody will receive
                hasHook: function (e) {
                    return !!(settings.hook && settings.hook[e] != null && typeof settings.hook[e] == "function")
                },
                createHookFunction: function () {
                    let e = arguments[0];
                    if (settings.hook && settings.hook[e] != null && typeof settings.hook[e] == "function") {
                        var n = Array.prototype.slice.apply(arguments);
                        return n.shift(),
                            settings.hook[e].apply(this, n) !== !1
                    }
                    return !0
                }
            },
            methods = lp
    }
    );

export { methods, Pl };
