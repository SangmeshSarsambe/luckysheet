import { Ie, Ml } from "./000-runtime-header.js";
import { Sl, me } from "./001-Sl.config.js";
import { Ze, h } from "./002-Ze.store.js";
import { du, fu } from "./005-fu.js";
import { rs, vt } from "./010-vt.locale-index.js";
import { Fr, jt } from "./012-jt.js";
import { Bu, Et, Ft, Hu, Vu } from "./013-Et.store-getters.js";
import { Sn, qu } from "./014-Sn.store-setters.js";
import { Bs, Ra, wi } from "./025-Bs.js";
import { Nt, Oe, Yt } from "./030-Yt.js";
import { At, fr } from "./039-fr.js";
import { Qd, kn } from "./044-kn.js";
import { sa, wo } from "./047-sa.js";
import { Je, Pl } from "./049-Pl.js";
import { rr } from "./054-rr.js";
import { Gt, He, Ye } from "./063-Gt.refresh-undo.js";
import { Jt, ne } from "./065-Jt.server-sync.js";
import { Of, zi } from "./076-zi.js";
import { gl, ve } from "./077-gl.sheet-manage.js";
import { p } from "./078-Ht.formula-engine.js";
import { Bo, Lc } from "./087-Lc.js";
import { Wc, pa } from "./092-pa.js";
import { Xt, tt } from "./093-Xt.js";
import { Zc, ht } from "./099-ht.js";
import { bm, lu } from "./105-bm.mouse-handlers.js";
import { wm, xm } from "./106-xm.js";
import { $m, Im } from "./107-Im.js";
import { Am, Rm } from "./108-Am.js";
import { Dm, Mm } from "./109-Mm.js";
import { Em, Nm } from "./110-Nm.js";
import { Lm, Pm } from "./111-Lm.js";
import { Vm, qm } from "./114-qm.js";
import { l1, t1 } from "./119-l1.js";
import { n1 } from "./120-n1.js";
import { c1, s1 } from "./121-c1.js";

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
    var u1, ul, d1 = Ie(() => {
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
        Lc();
        u1 = Ml(n1());
        c1();
        Bs();
        sa();
        ul = {};
        ul = Zc(Wc, ul);
        ul.create = function (e) {
            Je.destroy(),
                p._formulaDependencyIndex = null,
                h.toJsonOptions = {};
            for (let d in e)
                d !== "data" && (h.toJsonOptions[d] = e[d]);
            let n = Zc(du, e)
                , t = n.loadUrl
                , l = n.menu
                , a = n.title
                , o = n.container;
            h.container = o,
                h.exportFileName = n.exportFileName,
 		h.cycleErrorElement = n.cycleErrorElement,
                h.luckysheetfile = n.data,
                h.defaultcolumnNum = n.column,
                h.defaultrowNum = n.row,
                h.defaultFontSize = n.defaultFontSize,
                h.fullscreenmode = n.fullscreenmode,
                h.lang = n.lang,
                h.allowEdit = n.allowEdit,
                h.limitSheetNameLength = n.limitSheetNameLength,
                h.defaultSheetNameMaxLength = n.defaultSheetNameMaxLength,
                h.onWorkbookLoaded = n.onWorkbookLoaded,
                h.fontList = n.fontList,
                ne.gridKey = n.gridKey,
                ne.loadUrl = n.loadUrl,
                ne.updateUrl = n.updateUrl,
                ne.updateImageUrl = n.updateImageUrl,
                ne.title = n.title,
                ne.loadSheetUrl = n.loadSheetUrl,
                ne.allowUpdate = n.allowUpdate,
                me.autoFormatw = n.autoFormatw,
                me.accuracy = n.accuracy,
                me.total = n.data[0].total,
                me.loading = n.loading,
                me.allowCopy = n.allowCopy,
                me.showtoolbar = n.showtoolbar,
                me.showtoolbarConfig = n.showtoolbarConfig,
                me.showinfobar = n.showinfobar,
                me.showsheetbar = n.showsheetbar,
                me.showsheetbarConfig = n.showsheetbarConfig,
                me.showstatisticBar = n.showstatisticBar,
                me.showstatisticBarConfig = n.showstatisticBarConfig,
                me.sheetFormulaBar = n.sheetFormulaBar,
                me.cellRightClickConfig = n.cellRightClickConfig,
                me.sheetRightClickConfig = n.sheetRightClickConfig,
                me.pointEdit = n.pointEdit,
                me.pointEditUpdate = n.pointEditUpdate,
                me.pointEditZoom = n.pointEditZoom,
                me.userInfo = n.userInfo,
                me.userMenuItem = n.userMenuItem,
                me.myFolderUrl = n.myFolderUrl,
                me.functionButton = n.functionButton,
                me.showConfigWindowResize = n.showConfigWindowResize,
                me.enableAddRow = n.enableAddRow,
                me.enableAddBackTop = n.enableAddBackTop,
                me.addRowCount = n.addRowCount,
                me.enablePage = n.enablePage,
                me.pageInfo = n.pageInfo,
                me.editMode = n.editMode,
                me.beforeCreateDom = n.beforeCreateDom,
                me.workbookCreateBefore = n.workbookCreateBefore,
                me.workbookCreateAfter = n.workbookCreateAfter,
                me.remoteFunction = n.remoteFunction,
                me.customFunctions = n.customFunctions,
                me.fireMousedown = n.fireMousedown,
                me.forceCalculation = n.forceCalculation,
                me.plugins = n.plugins,
                me.enableDependencyIndexOptimization = n.enableDependencyIndexOptimization !== false,
                me.validateDependencyIndex = n.validateDependencyIndex === true,
                me.debugDependencyIndex = n.debugDependencyIndex === true,
                me.dependencyIndexMaxRefKeys = n.dependencyIndexMaxRefKeys,
                me.rowHeaderWidth = n.rowHeaderWidth,
                me.columnHeaderHeight = n.columnHeaderHeight,
                me.defaultColWidth = n.defaultColWidth,
                me.defaultRowHeight = n.defaultRowHeight,
                me.title = n.title,
                me.container = n.container,
                me.hook = n.hook,
                me.pager = n.pager,
                me.initShowsheetbarConfig = !1,
                me.imageUpdateMethodConfig = n.imageUpdateMethodConfig,
                h.lang === "zh" && Bo.localize(u1.default.zh),
                h.asyncLoad.push(...me.plugins),
                Vm(n.plugins, n),
                h.plugins = n.plugins,
                t1(n.customFunctions);
            let s = n.devicePixelRatio;
            s == null && (s = 1),
                h.devicePixelRatio = Math.ceil(s);
            let u = Fr("#" + o);
            h.loadingObj = u,
                t == "" ? (ve.initialjfFile(l, a),
                    h1()) : $.post(t, {
                        gridKey: ne.gridKey
                    }, function (d) {
                        let f = new Function("return " + d)();
                        h.luckysheetfile = f,
                            ve.initialjfFile(l, a),
                            h1(),
                            ne.allowUpdate && ne.openWebSocket()
                    })
        }
            ;
        ul.getluckysheetfile = Ft;
        ul.getluckysheet_select_save = Bu;
        ul.setluckysheet_select_save = qu;
        ul.getconfig = Hu;
        ul.getGridData = ve.getGridData;
        ul.buildGridData = ve.buildGridData;
        ul.luckysheetrefreshgrid = He;
        ul.jfrefreshgrid = Ye;
        ul.getcellvalue = Oe;
        ul.setcellvalue = At;
        ul.getdatabyselection = Nt;
        ul.sheetmanage = ve;
        ul.flowdata = function () {
            return h.flowdata
        }
            ;
        ul.selectHightlightShow = tt;
        ul.destroy = Je.destroy;
        ul.showLoadingProgress = Ra;
        ul.hideLoadingProgress = wi;
        ul.luckysheetextendData = wo;
        ul.locales = rs;
        ul.getConditionFormatCells = Vu
    }
    );

export { d1, ul };
