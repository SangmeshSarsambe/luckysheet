import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { ur, va } from "./015-va.browser.js";
import { Yt, il } from "./030-Yt.js";
import { refreshRange, Gt, refreshGrid, refreshGridAll } from "./063-Gt.refresh-undo.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";

    // (custom) Drop-in replacements for $.extend(true, [], x) and $.extend(true, {}, x).
    // Same result as jQuery's deep extend into a fresh target (plain objects and arrays
    // copied recursively, undefined skipped, other objects kept by reference), without
    // jQuery's per-property overhead. Anything else is handed to jQuery unchanged.
    function lsCloneDeep(v) {
        if (Array.isArray(v)) {
            let out = [];
            for (let i = 0, len = v.length; i < len; i++) {
                let x = v[i];
                x !== void 0 && (out[i] = x !== null && typeof x == "object" ? lsCloneDeep(x) : x)
            }
            return out
        }
        let pr = v !== null && typeof v == "object" ? Object.getPrototypeOf(v) : void 0;
        if (pr !== void 0 && (pr === Object.prototype || pr === null || $.isPlainObject(v))) {
            let out = {};
            for (let k in v) {
                if (k === "__proto__")
                    continue;
                let x = v[k];
                x !== void 0 && (out[k] = x !== null && typeof x == "object" ? lsCloneDeep(x) : x)
            }
            return out
        }
        return v
    }
    function lsDeepCopyArray(src) {
        return arguments.length === 1 && Array.isArray(src) && Object.keys(src).length <= src.length ? lsCloneDeep(src) : $.extend.apply($, [!0, []].concat(Array.prototype.slice.call(arguments)))
    }
    function lsDeepCopyObject(src) {
        if (arguments.length === 1 && src !== null && typeof src == "object" && !Array.isArray(src)) {
            let pr = Object.getPrototypeOf(src);
            if (pr === Object.prototype || pr === null)
                return lsCloneDeep(src)
        }
        return $.extend.apply($, [!0, {}].concat(Array.prototype.slice.call(arguments)))
    }
    var E2, editor, Kt = lazyInit(() => {
        va();
        Ht();
        Yt();
        Gt();
        Et();
        Ze();
        E2 = {
            deepCopyFlowDataState: !1,
            deepCopyFlowDataCache: "",
            deepCopyFlowDataWorker: null,
            // (custom) Deep copy with the same result as $.extend(true, [], grid) (plain
            // objects and arrays are copied recursively, undefined values are skipped,
            // anything else is kept by reference) but without jQuery's per-property overhead.
            _cloneGridValue: function (v) {
                if (Array.isArray(v)) {
                    let out = [];
                    for (let i = 0, len = v.length; i < len; i++) {
                        let x = v[i];
                        x !== void 0 && (out[i] = x !== null && typeof x == "object" ? this._cloneGridValue(x) : x)
                    }
                    return out
                }
                let _pr = v !== null && typeof v == "object" ? Object.getPrototypeOf(v) : void 0;
                if (_pr !== void 0 && (_pr === Object.prototype || _pr === null || $.isPlainObject(v))) {
                    let out = {};
                    for (let k in v) {
                        if (k === "__proto__")
                            continue;
                        let x = v[k];
                        x !== void 0 && (out[k] = x !== null && typeof x == "object" ? this._cloneGridValue(x) : x)
                    }
                    return out
                }
                return v
            },
            deepCopyFlowData: function (e) {
                // (custom) Always copies the live grid. The old Worker-prepared copy could be
                // older than in-place changes made since it was posted.
                return e == null && (e = store.flowdata),
                    Array.isArray(e) ? this._cloneGridValue(e) : lsDeepCopyArray(e)
            },
            webWorkerFlowDataCache: function (e) {
                // (custom) No longer posts the whole grid to a new Worker after every refresh
                // (two full structured clones per edit). deepCopyFlowData copies on demand.
                let n = this;
                n.deepCopyFlowDataWorker != null && (n.deepCopyFlowDataWorker.terminate(),
                    n.deepCopyFlowDataWorker = null);
                n.deepCopyFlowDataState = !1;
                n.deepCopyFlowDataCache = ""
            },
            _webWorkerFlowDataCacheLegacy: function (e) {
                let n = this;
                try {
                    n.deepCopyFlowDataWorker != null && n.deepCopyFlowDataWorker.terminate();
                    let t = "data:text/javascript;chartset=US-ASCII,onmessage = function (e) { postMessage(e.data); };";
                    n.deepCopyFlowDataState = !1;
                    let l;
                    if (ur.isIE() == 1) {
                        let a = "self.onmessage=function(e){postMessage(e.data);}";
                        l = new Worker("./plugins/Worker-helper.js"),
                            l.postMessage(a)
                    } else
                        l = new Worker(t);
                    n.deepCopyFlowDataWorker = l,
                        l.postMessage(e),
                        l.onmessage = function (a) {
                            n.deepCopyFlowDataCache = a.data,
                                n.deepCopyFlowDataState = !0
                        }
                } catch (t) {
                    n.deepCopyFlowDataCache = lsDeepCopyArray(e)
                }
            },
            controlHandler: function (e, n) {
                let l = this.deepCopyFlowData(store.flowdata)
                    , a = n || store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                    , o = a.row == null ? 0 : a.row[0]
                    , s = a.column == null ? 0 : a.column[0]
                    , u = e.length
                    , d = e[0].length
                    , f = o + u - l.length
                    , m = s + d - l[0].length;
                (f > 0 || m > 0) && (l = il([].concat(l), f, m, !0));
                for (let g = 0; g < u; g++) {
                    let y = [].concat(l[g + o]);
                    for (let v = 0; v < d; v++) {
                        let k = "";
                        // (custom fix) write copies, so the cells the caller handed in (often the
                        // live cells) are not shared between the old and the new grid
                        e[g] != null && e[g][v] != null && (k = e[g][v] !== null && typeof e[g][v] == "object" ? lsCloneDeep(e[g][v]) : e[g][v]),
                            y[v + s] = k
                    }
                    l[g + o] = y
                }
                // (custom fix) record undo for, and recalculate, the block that was written, not
                // whatever happens to be selected
                let _written = [{
                    row: [o, o + u - 1],
                    column: [s, s + d - 1]
                }];
                f > 0 || m > 0 ? refreshGridAll(l[0].length, l.length, l, null, _written, "datachangeAll") : refreshRange(l, _written)
            },
            clearRangeByindex: function (e, n, t, l, a) {
                let o = sheetPosition(a)
                    , s = lsDeepCopyArray(store.luckysheetfile[o].data);
                for (let u = e; u <= n; u++) {
                    let d = [].concat(s[u]);
                    for (let f = t; f <= l; f++)
                        formula.delFunctionGroup(u, f),
                            formula.execFunctionGroup(u, f, ""),
                            d[f] = null;
                    s[u] = d
                }
                if (a == store.currentSheetIndex) {
                    let u = n - e + 1
                        , d = l - t + 1;
                    u > 5e3 ? refreshGrid(s, [{
                        row: [e, n],
                        column: [t, l]
                    }]) : refreshRange(s, {
                        row: [e, n],
                        column: [t, l]
                    })
                } else
                    store.luckysheetfile[o].data = s
            },
            controlHandlerD: function (e) {
                let t = this.deepCopyFlowData(store.flowdata)
                    , l = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                    , a = l.row[0]
                    , o = l.row[1]
                    , s = l.column[0]
                    , u = l.column[1]
                    , d = e.length
                    , f = e[0].length
                    , m = a + d - t.length
                    , g = s + f - t[0].length;
                (m > 0 || g > 0) && (t = il([].concat(t), m, g, !0));
                for (let v = a; v <= o; v++)
                    for (let k = s; k <= u; k++)
                        t[v][k] = null;
                for (let v = 0; v < d; v++)
                    for (let k = 0; k < f; k++)
                        t[a + v][s + k] = e[v][k];
                let y = [{
                    row: [a, o],
                    column: [s, u]
                }, {
                    row: [a, a + d - 1],
                    column: [s, s + f - 1]
                }];
                refreshGrid(t, y)
            }
        },
            editor = E2
    }
    );

export { Kt, lsDeepCopyArray, lsDeepCopyObject, editor };
