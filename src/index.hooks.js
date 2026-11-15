// Test-only entry: same as index.js, plus luckysheet.__internals so the test harness
// and the browser tests can reach the engine. Never ship the build made from this file.
import { lv } from "./modules/124-lv.entry.js";
import { p } from "./modules/078-Ht.formula-engine.js";
import { h } from "./modules/002-Ze.store.js";
import { me } from "./modules/001-Sl.config.js";
import { ve } from "./modules/077-gl.sheet-manage.js";
import { ne } from "./modules/065-Jt.server-sync.js";
import { we } from "./modules/026-Kt.flowdata-control.js";
import { nr } from "./modules/074-Li.formula-runtime-helpers.js";
import { Ye } from "./modules/063-Gt.refresh-undo.js";
import { Ft } from "./modules/013-Et.store-getters.js";
import { t1 } from "./modules/119-l1.js";
import { ll } from "./modules/052-Zs.drop-cell-autofill.js";
import { xt } from "./modules/068-qa.selection-copy-paste.js";
import { lsState } from "./engine/state.js";
import { lsResetCaches } from "./engine/state.js";

const api = lv();
api.__internals = {
  get p() { return p; }, get h() { return h; }, get me() { return me; }, get ve() { return ve; },
  get ne() { return ne; }, get we() { return we; }, get dropCell() { return ll; }, get selection() { return xt; },
  nr, Ye, Ft, initFunctions: t1, lsState, lsResetCaches,
};
export default api;
