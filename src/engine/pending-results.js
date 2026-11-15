import { getCellObject } from "../modules/030-Yt.js";
import { setCellValue } from "../modules/039-fr.js";

    // Row-indexed mirror of execFunctionGlobalData (results not yet written to the grid).
    // Custom engine code (not part of the original bundle). Installed onto the formula
    // engine object by src/parts/078-Ht.formula-engine.js. Shares the bundle's scope, so it
    // can use the store (h), config (me) and helpers (Ft, K, zl, B, H, ...) directly.
    function lsInstallPendingResults(p) {
            // ---------------------------------------------------------------------
            // Pending-results row index (custom)
            // execFunctionGlobalData maps "r_c_sheet" -> pending result. Range reads have
            // to overlay those onto the grid; probing one string key per cell made every
            // range read expensive. This mirror ( sheet -> Map(row -> Map(col -> value)) )
            // is tied to the identity of the execFunctionGlobalData object, so replacing
            // or nulling that object discards it. All writes must go through _egdSet.
            // ---------------------------------------------------------------------
            p._egdMirror = new WeakMap(),
            p._egdMirrorAdd = function (m, r, c, index, val) {
                const si = String(index);
                let rows = m[si];
                rows || (rows = m[si] = new Map());
                let cols = rows.get(r);
                cols || rows.set(r, cols = new Map());
                cols.set(c, val);
            },
            p._egdSet = function (r, c, index, val) {
                const egd = this.execFunctionGlobalData;
                egd[r + "_" + c + "_" + index] = val;
                const m = this._egdMirror.get(egd);
                m && typeof r === "number" && typeof c === "number" && this._egdMirrorAdd(m, r, c, index, val);
                return val;
            },
            // Rows with pending results for a sheet: Map(row -> Map(col -> value)) or undefined.
            // The value other formulas should see for a result that is not written to the grid
            // yet. (custom fix) Functions such as DATE(), NOW() and TIME() return text like
            // "2026-11-15"; writing it to the cell turns it into a date number, but formulas
            // evaluated in the same pass used to see the text (so INT(A1) or A1*2 failed during
            // a full recalculation and worked afterwards). Text that the cell write would
            // re-type is converted here the same way, using the cell's own format.
            p._pendingResult = function (r, c, index, v, f) {
                if (typeof v === "string" && v.length < 40 && /^[-+$(]?\d/.test(v)) {
                    try {
                        const cell = getCellObject(r, c, index);
                        const tmp = [[cell !== null && typeof cell === "object" ? Object.assign({}, cell) : { v: null }]];
                        setCellValue(0, 0, tmp, { v: v, f: f });
                        const out = tmp[0][0];
                        if (out !== null && typeof out === "object") return out;
                    } catch (err) { }
                }
                return { v: v, f: f };
            },
            p._egdRowsFor = function (index) {
                const egd = this.execFunctionGlobalData;
                if (egd == null) return;
                let m = this._egdMirror.get(egd);
                if (!m) {
                    m = {};
                    for (const k in egd) {
                        const i1 = k.indexOf("_"), i2 = k.indexOf("_", i1 + 1);
                        if (i1 < 1 || i2 < 0) continue;
                        const rs = k.substring(0, i1), cs = k.substring(i1 + 1, i2), r = +rs, c = +cs;
                        if (String(r) !== rs || String(c) !== cs) continue;
                        this._egdMirrorAdd(m, r, c, k.substring(i2 + 1), egd[k]);
                    }
                    this._egdMirror.set(egd, m);
                }
                return m[String(index)];
            }
            ;
    }

export { lsInstallPendingResults };
