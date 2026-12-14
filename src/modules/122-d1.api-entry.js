import { lazyInit, Ml } from "./000-runtime-header.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";
import { du, fu } from "./005-fu.js";
import { rs, vt } from "./010-vt.locale-index.js";
import { Fr, jt } from "./012-jt.js";
import { Bu, Et, getAllSheets, Hu, Vu } from "./013-Et.store-getters.js";
import { Sn, qu } from "./014-Sn.store-setters.js";
import { Bs, Ra, wi } from "./025-Bs.js";
import { getDataBySelection, Oe, Yt } from "./030-Yt.js";
import { setCellValue, fr } from "./039-fr.js";
import { Qd, kn } from "./044-kn.js";
import { sa, wo } from "./047-sa.js";
import { methods, Pl } from "./049-Pl.js";
import { rr } from "./054-rr.js";
import { Gt, redrawGrid, refreshGrid } from "./063-Gt.refresh-undo.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { Of, zi } from "./076-zi.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { formula } from "./078-Ht.formula-engine.js";
import { Bo, Lc } from "./087-Lc.js";
import { Wc, pa } from "./092-pa.js";
import { ol } from "./125-outline.js";
import { ai1 } from "./126-ai-assistant.js";
import { Xt, showSelectionHighlight } from "./093-Xt.js";
import { Zc, ht } from "./099-ht.js";
import { bm, lu } from "./105-bm.mouse-handlers.js";
import { wm, xm } from "./106-xm.js";
import { $m, Im } from "./107-Im.js";
import { Am, Rm } from "./108-Am.js";
import { Dm, Mm } from "./109-Mm.js";
import { Em, Nm } from "./110-Nm.js";
import { Lm, Pm } from "./111-Lm.js";
import { Vm, qm } from "./114-qm.js";
import { l1, initFunctionList } from "./119-l1.js";
import { n1 } from "./120-n1.js";
import { c1, s1 } from "./121-c1.js";
import { compactSheets } from "../engine/cf-compact.js";

    function h1() {
        lu(),
            Qd(),
            wm(),
            $m(),
            Rm(),
            Dm(),
            Em(),
            Pm(),
            Of(),
            s1()
    }
    var u1, publicApi, d1 = lazyInit(() => {
        fu();
        ht();
        Ze();
        vt();
        Jt();
        Sl();
        gl();
        rr();
        bm();
        kn();
        xm();
        Im();
        Am();
        Mm();
        Nm();
        Lm();
        qm();
        Et();
        Sn();
        Gt();
        l1();
        jt();
        Yt();
        fr();
        Xt();
        zi();
        Pl();
        pa();
        ol();   // (custom) row/column grouping hooks
        ai1();  // (custom) AI assistant button and panel
        Lc();
        u1 = Ml(n1());
        c1();
        Bs();
        sa();
        publicApi = {};
        publicApi = Zc(Wc, publicApi);
        publicApi.create = function (e) {
            methods.destroy(),
                formula._formulaDependencyIndex = null,
                store.toJsonOptions = {};
            for (let d in e)
                d !== "data" && (store.toJsonOptions[d] = e[d]);
            let n = Zc(du, e)
                , t = n.loadUrl
                , l = n.menu
                , a = n.title
                , o = n.container;
            store.container = o,
                store.exportFileName = n.exportFileName,
 		store.cycleErrorElement = n.cycleErrorElement,
                store.luckysheetfile = n.data,
                // copies of the same conditional formatting rule (made by paste and fill-drag) cost
                // memory and redraw time: merge them (same colours on every cell)
                compactSheets(store.luckysheetfile),
                store.defaultcolumnNum = n.column,
                store.defaultrowNum = n.row,
                store.defaultFontSize = n.defaultFontSize,
                store.fullscreenmode = n.fullscreenmode,
                store.lang = n.lang,
                store.allowEdit = n.allowEdit,
                store.limitSheetNameLength = n.limitSheetNameLength,
                store.defaultSheetNameMaxLength = n.defaultSheetNameMaxLength,
                store.onWorkbookLoaded = n.onWorkbookLoaded,
                store.fontList = n.fontList,
                server.gridKey = n.gridKey,
                server.loadUrl = n.loadUrl,
                server.updateUrl = n.updateUrl,
                server.updateImageUrl = n.updateImageUrl,
                server.title = n.title,
                server.loadSheetUrl = n.loadSheetUrl,
                server.allowUpdate = n.allowUpdate,
                settings.autoFormatw = n.autoFormatw,
                settings.accuracy = n.accuracy,
                settings.total = n.data[0].total,
                settings.loading = n.loading,
                settings.allowCopy = n.allowCopy,
                settings.showtoolbar = n.showtoolbar,
                settings.showtoolbarConfig = n.showtoolbarConfig,
                // (custom) AI assistant options, merged over the defaults; ai.enabled false hides the button
                settings.ai = Object.assign({}, du.ai, e.ai),
                settings.ai.enabled === !1 && !Array.isArray(settings.showtoolbarConfig) && (settings.showtoolbarConfig = Object.assign({}, settings.showtoolbarConfig, { ai: !1 })),
                settings.showinfobar = n.showinfobar,
                settings.showsheetbar = n.showsheetbar,
                settings.showsheetbarConfig = n.showsheetbarConfig,
                settings.showstatisticBar = n.showstatisticBar,
                settings.showstatisticBarConfig = n.showstatisticBarConfig,
                settings.sheetFormulaBar = n.sheetFormulaBar,
                settings.cellRightClickConfig = n.cellRightClickConfig,
                settings.sheetRightClickConfig = n.sheetRightClickConfig,
                settings.pointEdit = n.pointEdit,
                settings.pointEditUpdate = n.pointEditUpdate,
                settings.pointEditZoom = n.pointEditZoom,
                settings.userInfo = n.userInfo,
                settings.userMenuItem = n.userMenuItem,
                settings.myFolderUrl = n.myFolderUrl,
                settings.functionButton = n.functionButton,
                settings.showConfigWindowResize = n.showConfigWindowResize,
                settings.enableAddRow = n.enableAddRow,
                settings.enableAddBackTop = n.enableAddBackTop,
                settings.addRowCount = n.addRowCount,
                settings.enablePage = n.enablePage,
                settings.pageInfo = n.pageInfo,
                settings.editMode = n.editMode,
                settings.beforeCreateDom = n.beforeCreateDom,
                settings.workbookCreateBefore = n.workbookCreateBefore,
                settings.workbookCreateAfter = n.workbookCreateAfter,
                settings.remoteFunction = n.remoteFunction,
                settings.customFunctions = n.customFunctions,
                settings.fireMousedown = n.fireMousedown,
                settings.forceCalculation = n.forceCalculation,
                settings.plugins = n.plugins,
                settings.enableDependencyIndexOptimization = n.enableDependencyIndexOptimization !== false,
                settings.validateDependencyIndex = n.validateDependencyIndex === true,
                settings.debugDependencyIndex = n.debugDependencyIndex === true,
                settings.dependencyIndexMaxRefKeys = n.dependencyIndexMaxRefKeys,
                settings.rowHeaderWidth = n.rowHeaderWidth,
                settings.columnHeaderHeight = n.columnHeaderHeight,
                settings.defaultColWidth = n.defaultColWidth,
                settings.defaultRowHeight = n.defaultRowHeight,
                settings.title = n.title,
                settings.container = n.container,
                settings.hook = n.hook,
                settings.pager = n.pager,
                settings.initShowsheetbarConfig = !1,
                settings.imageUpdateMethodConfig = n.imageUpdateMethodConfig,
                store.lang === "zh" && Bo.localize(u1.default.zh),
                // (custom) plugins are no longer waited for: none of them loads anything before the
                // workbook is usable (charts load ECharts on first use), and the entries were never
                // removed, so naming any plugin stopped workbookCreateAfter from firing
                Vm(n.plugins, n),
                store.plugins = n.plugins,
                initFunctionList(n.customFunctions);
            let s = n.devicePixelRatio;
            s == null && (s = 1),
                store.devicePixelRatio = Math.ceil(s);
            let u = Fr("#" + o);
            store.loadingObj = u,
                t == "" ? (sheetManage.initialjfFile(l, a),
                    h1()) : $.post(t, {
                        gridKey: server.gridKey
                    }, function (d) {
                        let f = new Function("return " + d)();
                        store.luckysheetfile = f,
                            sheetManage.initialjfFile(l, a),
                            h1(),
                            server.allowUpdate && server.openWebSocket()
                    })
        }
            ;
        publicApi.getluckysheetfile = getAllSheets;
        publicApi.getluckysheet_select_save = Bu;
        publicApi.setluckysheet_select_save = qu;
        publicApi.getconfig = Hu;
        publicApi.getGridData = sheetManage.getGridData;
        publicApi.buildGridData = sheetManage.buildGridData;
        publicApi.luckysheetrefreshgrid = redrawGrid;
        publicApi.jfrefreshgrid = refreshGrid;
        publicApi.getcellvalue = Oe;
        publicApi.setcellvalue = setCellValue;
        publicApi.getdatabyselection = getDataBySelection;
        publicApi.sheetmanage = sheetManage;
        publicApi.flowdata = function () {
            return store.flowdata
        }
            ;
        publicApi.selectHightlightShow = showSelectionHighlight;
        publicApi.destroy = methods.destroy;
        publicApi.showLoadingProgress = Ra;
        publicApi.hideLoadingProgress = wi;
        publicApi.luckysheetextendData = wo;
        publicApi.locales = rs;
        publicApi.getConditionFormatCells = Vu
    }
    );

export { d1, publicApi };
