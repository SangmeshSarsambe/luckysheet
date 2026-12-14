// Test-only entry: same as index.js, plus luckysheet.__internals so the test harness
// and the browser tests can reach the engine. Never ship the build made from this file.
import { lv } from "./modules/124-lv.entry.js";
import { formula } from "./modules/078-Ht.formula-engine.js";
import { store } from "./modules/002-Ze.store.js";
import { settings } from "./modules/001-Sl.config.js";
import { sheetManage } from "./modules/077-gl.sheet-manage.js";
import { server } from "./modules/065-Jt.server-sync.js";
import { editor } from "./modules/026-Kt.flowdata-control.js";
import { getCellData } from "./modules/074-Li.formula-runtime-helpers.js";
import { refreshGrid } from "./modules/063-Gt.refresh-undo.js";
import { getAllSheets } from "./modules/013-Et.store-getters.js";
import { initFunctionList } from "./modules/119-l1.js";
import { dropCell } from "./modules/052-Zs.drop-cell-autofill.js";
import { selection } from "./modules/068-qa.selection-copy-paste.js";
import { Ks, Ur } from "./modules/051-za.js";
import { lsMoveRefs, lsShiftRefsForDeletedCells } from "./modules/099-ht.js";
import { lsState } from "./engine/state.js";
import { lsResetCaches } from "./engine/state.js";
import { on as pivotInit } from "./modules/059-on.pivot-table.js";
import * as pivotModule from "./modules/059-on.pivot-table.js";
import { Io as chartInit, chartApi } from "./modules/075-Io.js";
import { outlineHooks } from "./engine/outline-hooks.js";
import { freeze } from "./modules/053-Hl.freeze.js";
import { $e as conditionFormat } from "./modules/067-mr.condition-format.js";
import { compactConditionalFormats } from "./engine/cf-compact.js";

const api = lv();
api.__internals = {
  get p() { return formula; }, get h() { return store; }, get me() { return settings; }, get ve() { return sheetManage; },
  get ne() { return server; }, get we() { return editor; }, get dropCell() { return dropCell; }, get selection() { return selection; }, get pivot() { pivotInit(); return pivotModule.Be; }, get chart() { chartInit(); return chartApi; }, get outline() { return outlineHooks; }, get freeze() { return freeze; }, get cf() { return conditionFormat; }, compactConditionalFormats,
  nr: getCellData, Ye: refreshGrid, Ft: getAllSheets, initFunctions: initFunctionList, lsState, lsResetCaches, borderMapWindow: Ks, borderMapAll: Ur, moveRefs: lsMoveRefs, shiftRefsForDeletedCells: lsShiftRefsForDeletedCells,
};
export default api;
