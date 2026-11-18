import { lazyInit, Ml } from "./000-runtime-header.js";
import { lsState } from "../engine/state.js";
import { Ze, store } from "./002-Ze.store.js";
import { isRealNumber, Cn, Mt } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Gn, jt } from "./012-jt.js";
import { getAllSheets } from "./013-Et.store-getters.js";
import { Nn, er, zr } from "./036-zr.js";
import { na } from "./037-na.js";
import { formula } from "./078-Ht.formula-engine.js";
import { jf } from "./085-Gf.js";
import { be, nl } from "./098-nl.menu-button.js";
import { publicApi } from "./122-d1.api-entry.js";

    function Zc(e, n) {
        let t = {};
        for (let l in e)
            t[l] = e[l];
        for (let l in n)
            n[l] != null && (t[l] = n[l]);
        return t
    }
    function xe(e, n) {
        return e.replace(/\$\{([\w]+)\}/g, function (t, l) {
            let a = n[l];
            return typeof a != "undefined" ? a : t
        })
    }
    function typeOf(e) {
        return {
            "[object Boolean]": "boolean",
            "[object Number]": "number",
            "[object String]": "string",
            "[object Function]": "function",
            "[object Array]": "array",
            "[object Date]": "date",
            "[object RegExp]": "regExp",
            "[object Undefined]": "undefined",
            "[object Null]": "null",
            "[object Object]": "object"
        }[Object.prototype.toString.call(e)]
    }
    function Xo(e) {
        let n = new Date
            , t = n.getFullYear()
            , l = n.getMonth()
            , a = n.getDate()
            , o = n.getDay()
            , s = n.getHours()
            , u = n.getMinutes()
            , d = n.getSeconds();
        l = l + 1,
            l < 10 && (l = "0" + l),
            a < 10 && (a = "0" + a),
            s < 10 && (s = "0" + s),
            u < 10 && (u = "0" + u),
            d < 10 && (d = "0" + d);
        let f = "";
        return e == 1 ? f = t + "-" + l + "-" + a : e == 2 && (f = t + "-" + l + "-" + a + " " + s + ":" + u + ":" + d),
            f
    }
    function En(e) {
        let n;
        e.indexOf("rgba") > -1 ? n = e.replace("rgba(", "").replace(")", "").split(",") : n = e.replace("rgb(", "").replace(")", "").split(",");
        let t = parseInt(n[0])
            , l = parseInt(n[1])
            , a = parseInt(n[2]);
        return "#" + ((1 << 24) + (t << 16) + (l << 8) + a).toString(16).slice(1)
    }
    function columnLettersToIndex(e) {
        if (e == null || e.length == 0)
            return NaN;
        for (var n = e.toLowerCase().split(""), t = 0, l = n.length, a = function (d) {
            return d.charCodeAt() - 96
        }, o = 0, s = 0, u = 0; u < l; u++)
            s = a(n[u]),
                o += s * Math.pow(26, l - u - 1);
        return o == 0 ? NaN : o - 1
    }
    function columnIndexToLetters(e) {
        for (var n = "a".charCodeAt(0), t = "z".charCodeAt(0), l = t - n + 1, a = ""; e >= 0;)
            a = String.fromCharCode(e % l + n) + a,
                e = Math.floor(e / l) - 1;
        return a.toUpperCase()
    }
    function fa(e, n) {
        if (n === 0)
            return "";
        if (e == null)
            return 0;
        let t = 0;
        for (let l = 0; l < e.length; l++)
            if (e.charAt(l).match(/[^\x00-\xff]/gi) != null ? t += 2 : t += 1,
                isRealNumber(n) && t === ~~n)
                return e.substring(0, l);
        return t
    }
    function Jc(e) {
        let n = []
            , t = {};
        if (e.length > 0)
            for (let l = 0; l < e.length; l++) {
                let a = e[l];
                t[a] || (n.push(a),
                    t[a] = 1)
            }
        return n
    }
    function ra(e) {
        let n = getLocale().fontarray;
        if (typeOf(e) == "object") {
            let t = "";
            if (e.it == "0" || e.it == null ? t += "normal " : t += "italic ",
                t += "normal ",
                e.bl == "0" || e.bl == null ? t += "normal " : t += "bold ",
                e.fs ? t += Math.ceil(e.fs) + "pt " : t += store.defaultFontSize + "pt ",
                !e.ff)
                t += n[0] + ', "Helvetica Neue", Helvetica, Arial, "PingFang SC", "Hiragino Sans GB", "Heiti SC", "Microsoft YaHei", "WenQuanYi Micro Hei", sans-serif';
            else {
                let l = null
                    , a = getLocale().fontjson;
                Nn(e.ff).num ? l = n[parseInt(e.ff)] : (l = e.ff,
                    l = l.replace(/"/g, "").replace(/'/g, ""),
                    l.indexOf(" ") > -1 && (l = '"' + l + '"'),
                    l != null && document.fonts && !document.fonts.check("12px " + l) && be.addFontTolist(l)),
                    l == null && (l = n[0]),
                    t += l + ', "Helvetica Neue", Helvetica, Arial, "PingFang SC", "Hiragino Sans GB", "Heiti SC", "Microsoft YaHei", "WenQuanYi Micro Hei", sans-serif'
            }
            return t
        } else
            return Gn()
    }
    function sn(e, n, t) {
        let l = $(window).height()
            , a = $(window).width()
            , o = e.width()
            , s = e.height()
            , u = t
            , d = n;
        n + o > a && (d = n - o),
            t + s > l && (u = t - s),
            u < 0 && (u = 0),
            e.css({
                top: u,
                left: d
            }).show()
    }
    function Dr() {
        store.fullscreenmode && setTimeout(function () {
            document.getElementById("luckysheet-rich-text-editor").focus({
                preventScroll: !0
            }),
                $("#luckysheet-rich-text-editor").select()
        }, 50)
    }
    function rt() {
        document.getElementById(store.container).focus({
            preventScroll: !0
        })
    }

    function _shiftCrossSheetReference({
        type,          // "insertRow" | "deleteRow" | "insertCol" | "deleteCol"
        sheetIndex,    // index of sheet where change happened
        rowIndex,      // 0-based insertion/deletion start row
        rowCount = 1,  // number of rows inserted/deleted
        colIndex,      // 0-based insertion/deletion start col
        colCount = 1,   // number of cols inserted/deleted,
        // ✅ only used when type === "moveRange"
        fromSheetIndex = 0,
        toSheetIndex = 0,
        fromRowIndex = 0,
        fromColIndex = 0,
        toRowIndex = 0,
        toColIndex = 0,
        partialPolicy = "keep", // "keep" | "ref"
        // (custom) undo support for references destroyed by a delete:
        historyEntry = null,     // undo/redo entry that should remember them (delete)
        restoreFormulas = null   // formulas to put back (undo of that delete)

    }) {
        const allSheets = getAllSheets() || [];
        let sheetChanged = false;
        const referenceRegex = /(?:'([^']+)'|([A-Za-z0-9_]+))!\s*([A-Za-z0-9\$\:\.]+)/g;
        // Cells on OTHER sheets that directly reference the changed sheet. Their
        // source values can change even when the reference text did not shift,
        // so they must be recalculated after the structural operation.
        const crossRefCells = new Set();
        // (custom fix) Deleting rows/columns turns references to them into #REF! in formulas
        // on OTHER sheets. That text cannot be shifted back, so undo used to leave #REF!
        // behind. The original formulas are kept with the undo entry and restored on undo.
        const lostFormulas = [];
        // cells whose formula text this call rewrites (to update the dependency index in place)
        const textChanged = [];

        // Pre-build name→sheet map to avoid O(S) find() per formula cell
        const sheetNameMap = new Map();
        const sheetIndexMap = new Map();
        for (let i = 0; i < allSheets.length; i++) {
            sheetNameMap.set(allSheets[i].name, allSheets[i]);
            sheetIndexMap.set(String(allSheets[i].index), allSheets[i]);
        }

        for (let s = 0; s < allSheets.length; s++) {
            const sheet = allSheets[s];
            // Level 2 (safe): skip ONLY when a sheet is provably empty of cells —
            // calcChain empty AND no loaded data rows AND no celldata. Any sheet
            // that has data/celldata is scanned regardless of calcChain, so no
            // formula can ever be missed, even if calcChain is stale/absent.
            {
                const _hasData = sheet.data && sheet.data.length;
                const _hasCelldata = Array.isArray(sheet.celldata) && sheet.celldata.length > 0;
                if (!_hasData && !_hasCelldata && Array.isArray(sheet.calcChain) && sheet.calcChain.length === 0) continue;
            }
            let data = sheet.data;
            if (!data && sheet.celldata && sheet.celldata.length > 0) {
                // Scan celldata directly instead of building full grid data
                const cd = sheet.celldata;
                for (let i = 0; i < cd.length; i++) {
                    const ce = cd[i];
                    const cell = ce && ce.v;
                    if (!cell || !cell.f) continue;
                    if (cell.f.indexOf('!') === -1) continue; // no cross-sheet ref possible
                    const r = ce.r, c = ce.c;
                    const originalFormula = cell.f;
                    let errorDetected = false;

                    const modifiedFormula = originalFormula.replace(referenceRegex, function (match, quotedSheet, unquotedSheet, refPart) {
                        const sheetName = quotedSheet || unquotedSheet;
                        const refSheet = sheetNameMap.get(sheetName);
                        if (!refSheet) return match;
                        if (String(refSheet.index) === String(sheetIndex) && String(sheet.index) !== String(sheetIndex)) {
                            crossRefCells.add(r + "_" + c + "_" + sheet.index);
                        }
                        let kind = null;
                        let start = null, end = null;
                        function parseA1(token) {
                            const m = /^(\$?)([A-Z]+)(\$?)(\d+)$/.exec(token);
                            if (!m) return null;
                            return { colIndex: _columnLetterToIndex(m[2]), rowIndex: parseInt(m[4], 10), absCol: m[1] === '$', absRow: m[3] === '$' };
                        }
                        function parseRow(token) {
                            const m = /^(\$?)(\d+)$/.exec(token);
                            if (!m) return null;
                            return { rowIndex: parseInt(m[2], 10), absRow: m[1] === '$' };
                        }
                        function parseCol(token) {
                            const m = /^(\$?)([A-Z]+)$/.exec(token);
                            if (!m) return null;
                            return { colIndex: _columnLetterToIndex(m[2]), absCol: m[1] === '$' };
                        }
                        function buildA1(p) { return (p.absCol ? '$' : '') + _columnIndexToLetter(p.colIndex) + (p.absRow ? '$' : '') + String(p.rowIndex); }
                        function buildRow(p) { return (p.absRow ? '$' : '') + String(p.rowIndex); }
                        function buildCol(p) { return (p.absCol ? '$' : '') + _columnIndexToLetter(p.colIndex); }
                        if (refPart.includes(':')) {
                            const [left, right] = refPart.split(':');
                            const leftA1 = parseA1(left), rightA1 = parseA1(right);
                            if (leftA1 && rightA1) { kind = "range"; start = leftA1; end = rightA1; }
                            else { const leftRow = parseRow(left), rightRow = parseRow(right); if (leftRow && rightRow) { kind = "rowRange"; start = leftRow; end = rightRow; } else { const leftCol = parseCol(left), rightCol = parseCol(right); if (leftCol && rightCol) { kind = "colRange"; start = leftCol; end = rightCol; } else { return match; } } }
                        } else { const singleA1 = parseA1(refPart); if (singleA1) { kind = "cell"; start = singleA1; end = null; } else { return match; } }
                        let rowDeleted = false, colDeleted = false;
                        if (type === "moveRange") {
                            if (fromSheetIndex == null || toSheetIndex == null || fromRowIndex == null || fromColIndex == null || toRowIndex == null || toColIndex == null) return match;
                            if (refSheet.index !== fromSheetIndex) return match;
                            const srcR1 = fromRowIndex + 1, srcR2 = fromRowIndex + rowCount, srcC1 = fromColIndex, srcC2 = fromColIndex + colCount - 1;
                            const dRow = (toRowIndex - fromRowIndex), dCol = (toColIndex - fromColIndex);
                            function inSrcCell(r1based, c0based) { return r1based >= srcR1 && r1based <= srcR2 && c0based >= srcC1 && c0based <= srcC2; }
                            function rangeFullyInside(a, b) { const rMin = Math.min(a.rowIndex, b.rowIndex), rMax = Math.max(a.rowIndex, b.rowIndex), cMin = Math.min(a.colIndex, b.colIndex), cMax = Math.max(a.colIndex, b.colIndex); return rMin >= srcR1 && rMax <= srcR2 && cMin >= srcC1 && cMax <= srcC2; }
                            function rangeOverlaps(a, b) { const rMin = Math.min(a.rowIndex, b.rowIndex), rMax = Math.max(a.rowIndex, b.rowIndex), cMin = Math.min(a.colIndex, b.colIndex), cMax = Math.max(a.colIndex, b.colIndex); return !(rMax < srcR1 || rMin > srcR2) && !(cMax < srcC1 || cMin > srcC2); }
                            let shouldRewrite = false, partialOverlap = false;
                            if (kind === "cell") { shouldRewrite = inSrcCell(start.rowIndex, start.colIndex); } else if (kind === "range") { shouldRewrite = rangeFullyInside(start, end); partialOverlap = !shouldRewrite && rangeOverlaps(start, end); } else { return match; }
                            if (!shouldRewrite) { if (partialOverlap && partialPolicy === "ref") { errorDetected = true; return "#REF!"; } return match; }
                            if (kind === "cell") { start.rowIndex += dRow; start.colIndex += dCol; } else { start.rowIndex += dRow; start.colIndex += dCol; end.rowIndex += dRow; end.colIndex += dCol; }
                            const dstSheet = sheetNameMap.get(toSheetIndex) || sheetIndexMap.get(String(toSheetIndex));
                            const newSheetName = dstSheet ? dstSheet.name : (quotedSheet || unquotedSheet);
                            const sheetPrefix = quotedSheet ? `'${newSheetName}'!` : `${newSheetName}!`;
                            if (kind === "cell") return sheetPrefix + buildA1(start);
                            return sheetPrefix + buildA1(start) + ":" + buildA1(end);
                        }
                        if (type === "insertRow" && refSheet.index === sheetIndex) {
                            const insertAt = rowIndex + 1;
                            if (kind === "cell" || kind === "range") { if (start.rowIndex >= insertAt) start.rowIndex += rowCount; if (end && end.rowIndex >= insertAt) end.rowIndex += rowCount; } else if (kind === "rowRange") { if (start.rowIndex >= insertAt) start.rowIndex += rowCount; if (end.rowIndex >= insertAt) end.rowIndex += rowCount; }
                        } else if (type === "deleteRow" && refSheet.index === sheetIndex) {
                            const delStart = rowIndex + 1, delEnd = rowIndex + rowCount;
                            function overlapsRow(row) { return row >= delStart && row <= delEnd; }
                            if (kind === "cell") { if (overlapsRow(start.rowIndex)) { rowDeleted = true; errorDetected = true; } else if (start.rowIndex > delEnd) { start.rowIndex -= rowCount; } } else if (kind === "range") { if (overlapsRow(start.rowIndex) || overlapsRow(end.rowIndex)) { rowDeleted = true; errorDetected = true; } else { if (start.rowIndex > delEnd) start.rowIndex -= rowCount; if (end.rowIndex > delEnd) end.rowIndex -= rowCount; } } else if (kind === "rowRange") { const overlaps = !(end.rowIndex < delStart || start.rowIndex > delEnd); if (overlaps) { rowDeleted = true; errorDetected = true; } else { if (start.rowIndex > delEnd) start.rowIndex -= rowCount; if (end.rowIndex > delEnd) end.rowIndex -= rowCount; } }
                        } else if (type === "insertCol" && refSheet.index === sheetIndex) {
                            const insertAt = colIndex;
                            if (kind === "cell" || kind === "range") { if (start.colIndex >= insertAt) start.colIndex += colCount; if (end && end.colIndex >= insertAt) end.colIndex += colCount; } else if (kind === "colRange") { if (start.colIndex >= insertAt) start.colIndex += colCount; if (end.colIndex >= insertAt) end.colIndex += colCount; }
                        } else if (type === "deleteCol" && refSheet.index === sheetIndex) {
                            const delStart = colIndex, delEnd = colIndex + colCount - 1;
                            function overlapsCol(col) { return col >= delStart && col <= delEnd; }
                            if (kind === "cell") { if (overlapsCol(start.colIndex)) { colDeleted = true; errorDetected = true; } else if (start.colIndex > delEnd) { start.colIndex -= colCount; } } else if (kind === "range") { if (overlapsCol(start.colIndex) || overlapsCol(end.colIndex)) { colDeleted = true; errorDetected = true; } else { if (start.colIndex > delEnd) start.colIndex -= colCount; if (end.colIndex > delEnd) end.colIndex -= colCount; } } else if (kind === "colRange") { const overlaps = !(end.colIndex < delStart || start.colIndex > delEnd); if (overlaps) { colDeleted = true; errorDetected = true; } else { if (start.colIndex > delEnd) start.colIndex -= colCount; if (end.colIndex > delEnd) end.colIndex -= colCount; } }
                        }
                        if (rowDeleted || colDeleted) return "#REF!";
                        const sheetPrefix = quotedSheet ? `'${sheetName}'!` : `${sheetName}!`;
                        if (kind === "cell") return sheetPrefix + buildA1(start);
                        else if (kind === "range") return sheetPrefix + buildA1(start) + ":" + buildA1(end);
                        else if (kind === "rowRange") return sheetPrefix + buildRow(start) + ":" + buildRow(end);
                        else if (kind === "colRange") return sheetPrefix + buildCol(start) + ":" + buildCol(end);
                        return match;
                    });
                    if (modifiedFormula !== originalFormula) {
                        if (errorDetected && String(sheet.index) !== String(sheetIndex)) lostFormulas.push({ sheetIndex: sheet.index, r: r, c: c, f: originalFormula, v: cell.v, m: cell.m, ct: cell.ct });
                        textChanged.push([r, c, sheet.index]);
                        cell.f = modifiedFormula;
                        sheetChanged = true;
                        if (errorDetected) { cell.v = "#REF!"; cell.ct = { fa: "General", t: "e" }; }
                    }
                }
                if (!sheet.data) sheet.data = null; // keep sheet in celldata-only mode
                continue;
            }
            if (!data) continue;

            for (let r = 0; r < data.length; r++) {
                if (!data[r]) continue;

                for (let c = 0; c < data[r].length; c++) {
                    const cell = data[r][c];
                    if (!cell || !cell.f) continue;
                    if (cell.f.indexOf('!') === -1) continue; // no cross-sheet ref possible

                    const originalFormula = cell.f;
                    let errorDetected = false;

                    const modifiedFormula = originalFormula.replace(referenceRegex, function (match, quotedSheet, unquotedSheet, refPart) {
                        const sheetName = quotedSheet || unquotedSheet;
                        const refSheet = sheetNameMap.get(sheetName);
                        if (!refSheet) return match; // unknown sheet -> leave as is

                        // Track cross-sheet dependents of the changed sheet so their
                        // values are refreshed even when the reference text is unchanged.
                        if (String(refSheet.index) === String(sheetIndex) && String(sheet.index) !== String(sheetIndex)) {
                            crossRefCells.add(r + "_" + c + "_" + sheet.index);
                        }

                        // Parse the refPart to determine type
                        // Types: "cell", "range", "rowRange", "colRange"
                        let kind = null;
                        let start = null, end = null; // parsed endpoints

                        // Helpers
                        function parseA1(token) {
                            // token like $A$1, A$1, $A1, A1
                            const m = /^(\$?)([A-Z]+)(\$?)(\d+)$/.exec(token);
                            if (!m) return null;
                            return {
                                colIndex: _columnLetterToIndex(m[2]),
                                rowIndex: parseInt(m[4], 10),
                                absCol: m[1] === '$',
                                absRow: m[3] === '$'
                            };
                        }

                        function parseRow(token) {
                            // token like $1 or 1
                            const m = /^(\$?)(\d+)$/.exec(token);
                            if (!m) return null;
                            return {
                                rowIndex: parseInt(m[2], 10),
                                absRow: m[1] === '$'
                            };
                        }

                        function parseCol(token) {
                            // token like $A or A
                            const m = /^(\$?)([A-Z]+)$/.exec(token);
                            if (!m) return null;
                            return {
                                colIndex: _columnLetterToIndex(m[2]),
                                absCol: m[1] === '$'
                            };
                        }

                        function buildA1(p) {
                            const col = (p.absCol ? '$' : '') + _columnIndexToLetter(p.colIndex);
                            const row = (p.absRow ? '$' : '') + String(p.rowIndex);
                            return col + row;
                        }

                        function buildRow(p) {
                            return (p.absRow ? '$' : '') + String(p.rowIndex);
                        }

                        function buildCol(p) {
                            return (p.absCol ? '$' : '') + _columnIndexToLetter(p.colIndex);
                        }

                        // Determine structure of refPart
                        if (refPart.includes(':')) {
                            const [left, right] = refPart.split(':');

                            // Try A1:A1 range
                            const leftA1 = parseA1(left);
                            const rightA1 = parseA1(right);
                            if (leftA1 && rightA1) {
                                kind = "range";
                                start = leftA1;
                                end = rightA1;
                            } else {
                                // Try row-only range: 1:1 (with optional $)
                                const leftRow = parseRow(left);
                                const rightRow = parseRow(right);
                                if (leftRow && rightRow) {
                                    kind = "rowRange";
                                    start = leftRow;
                                    end = rightRow;
                                } else {
                                    // Try col-only range: A:A (with optional $)
                                    const leftCol = parseCol(left);
                                    const rightCol = parseCol(right);
                                    if (leftCol && rightCol) {
                                        kind = "colRange";
                                        start = leftCol;
                                        end = rightCol;
                                    } else {
                                        // Unknown form -> leave unchanged
                                        return match;
                                    }
                                }
                            }
                        } else {
                            // Single A1
                            const singleA1 = parseA1(refPart);
                            if (singleA1) {
                                kind = "cell";
                                start = singleA1;
                                end = null;
                            } else {
                                // Not a recognized single reference (e.g., named ranges): leave unchanged
                                return match;
                            }
                        }

                        // Shift logic
                        let rowDeleted = false, colDeleted = false;

                        // =======================================================
                        // ✅ MOVE RANGE support (for CUT-PASTE)
                        // =======================================================
                        if (type === "moveRange") {
                            // Validate required params
                            if (fromSheetIndex == null || toSheetIndex == null ||
                                fromRowIndex == null || fromColIndex == null ||
                                toRowIndex == null || toColIndex == null) {
                                return match;
                            }

                            // Only rewrite references pointing to the SOURCE sheet
                            if (refSheet.index !== fromSheetIndex) {
                                return match;
                            }

                            // Source moved block bounds (rows 1-based for A1, cols 0-based)
                            const srcR1 = fromRowIndex + 1;
                            const srcR2 = fromRowIndex + rowCount;       // inclusive
                            const srcC1 = fromColIndex;
                            const srcC2 = fromColIndex + colCount - 1;   // inclusive

                            // Delta movement
                            const dRow = (toRowIndex - fromRowIndex);
                            const dCol = (toColIndex - fromColIndex);

                            function inSrcCell(r1based, c0based) {
                                return r1based >= srcR1 && r1based <= srcR2 && c0based >= srcC1 && c0based <= srcC2;
                            }

                            function rangeFullyInside(a, b) {
                                const rMin = Math.min(a.rowIndex, b.rowIndex);
                                const rMax = Math.max(a.rowIndex, b.rowIndex);
                                const cMin = Math.min(a.colIndex, b.colIndex);
                                const cMax = Math.max(a.colIndex, b.colIndex);
                                return rMin >= srcR1 && rMax <= srcR2 && cMin >= srcC1 && cMax <= srcC2;
                            }

                            function rangeOverlaps(a, b) {
                                const rMin = Math.min(a.rowIndex, b.rowIndex);
                                const rMax = Math.max(a.rowIndex, b.rowIndex);
                                const cMin = Math.min(a.colIndex, b.colIndex);
                                const cMax = Math.max(a.colIndex, b.colIndex);
                                const overlapRow = !(rMax < srcR1 || rMin > srcR2);
                                const overlapCol = !(cMax < srcC1 || cMin > srcC2);
                                return overlapRow && overlapCol;
                            }

                            let shouldRewrite = false;
                            let partialOverlap = false;

                            if (kind === "cell") {
                                shouldRewrite = inSrcCell(start.rowIndex, start.colIndex);

                            } else if (kind === "range") {
                                shouldRewrite = rangeFullyInside(start, end);
                                partialOverlap = !shouldRewrite && rangeOverlaps(start, end);

                            } else {
                                // rowRange/colRange => keep unchanged (safe)
                                return match;
                            }

                            // Not inside moved rect => unchanged (or #REF if partialPolicy says so)
                            if (!shouldRewrite) {
                                if (partialOverlap && partialPolicy === "ref") {
                                    errorDetected = true;
                                    return "#REF!";
                                }
                                return match;
                            }

                            // Shift coordinates
                            if (kind === "cell") {
                                start.rowIndex += dRow;
                                start.colIndex += dCol;
                            } else {
                                start.rowIndex += dRow;
                                start.colIndex += dCol;
                                end.rowIndex += dRow;
                                end.colIndex += dCol;
                            }

                            // Update sheet prefix if moved across sheets
                            const dstSheet = sheetNameMap.get(toSheetIndex) || sheetIndexMap.get(String(toSheetIndex));
                            const newSheetName = dstSheet ? dstSheet.name : (quotedSheet || unquotedSheet);

                            const sheetPrefix = quotedSheet ? `'${newSheetName}'!` : `${newSheetName}!`;

                            // Rebuild ref
                            if (kind === "cell") return sheetPrefix + buildA1(start);
                            return sheetPrefix + buildA1(start) + ":" + buildA1(end);
                        }


                        if (type === "insertRow" && refSheet.index === sheetIndex) {
                            const insertAt = rowIndex + 1; // incoming is 0-based; refs are 1-based
                            if (kind === "cell" || kind === "range") {
                                if (start.rowIndex >= insertAt) start.rowIndex += rowCount;
                                if (end && end.rowIndex >= insertAt) end.rowIndex += rowCount;
                            } else if (kind === "rowRange") {
                                if (start.rowIndex >= insertAt) start.rowIndex += rowCount;
                                if (end.rowIndex >= insertAt) end.rowIndex += rowCount;
                            }
                            // colRange unaffected by row inserts
                        } else if (type === "deleteRow" && refSheet.index === sheetIndex) {
                            const delStart = rowIndex + 1;
                            const delEnd = rowIndex + rowCount;

                            function overlapsRow(row) {
                                return row >= delStart && row <= delEnd;
                            }

                            if (kind === "cell") {
                                if (overlapsRow(start.rowIndex)) {
                                    rowDeleted = true;
                                    errorDetected = true;
                                } else if (start.rowIndex > delEnd) {
                                    start.rowIndex -= rowCount;
                                }
                            } else if (kind === "range") {
                                if (overlapsRow(start.rowIndex) || overlapsRow(end.rowIndex)) {
                                    rowDeleted = true;
                                    errorDetected = true;
                                } else {
                                    if (start.rowIndex > delEnd) start.rowIndex -= rowCount;
                                    if (end.rowIndex > delEnd) end.rowIndex -= rowCount;
                                }
                            } else if (kind === "rowRange") {
                                // If deletion intersects the row range, mark #REF!
                                const overlaps = !(end.rowIndex < delStart || start.rowIndex > delEnd);
                                if (overlaps) {
                                    rowDeleted = true;
                                    errorDetected = true;
                                } else {
                                    if (start.rowIndex > delEnd) start.rowIndex -= rowCount;
                                    if (end.rowIndex > delEnd) end.rowIndex -= rowCount;
                                }
                            }
                            // colRange unaffected by row deletes
                        }

                        if (type === "insertCol" && refSheet.index === sheetIndex) {
                            const insertAt = colIndex; // 0-based in both index and our colIndex
                            if (kind === "cell" || kind === "range") {
                                if (start.colIndex >= insertAt) start.colIndex += colCount;
                                if (end && end.colIndex >= insertAt) end.colIndex += colCount;
                            } else if (kind === "colRange") {
                                if (start.colIndex >= insertAt) start.colIndex += colCount;
                                if (end.colIndex >= insertAt) end.colIndex += colCount;
                            }
                            // rowRange unaffected by col inserts
                        } else if (type === "deleteCol" && refSheet.index === sheetIndex) {
                            const delStart = colIndex;
                            const delEnd = colIndex + colCount - 1;

                            function overlapsCol(col) {
                                return col >= delStart && col <= delEnd;
                            }

                            if (kind === "cell") {
                                if (overlapsCol(start.colIndex)) {
                                    colDeleted = true;
                                    errorDetected = true;
                                } else if (start.colIndex > delEnd) {
                                    start.colIndex -= colCount;
                                }
                            } else if (kind === "range") {
                                if (overlapsCol(start.colIndex) || overlapsCol(end.colIndex)) {
                                    colDeleted = true;
                                    errorDetected = true;
                                } else {
                                    if (start.colIndex > delEnd) start.colIndex -= colCount;
                                    if (end.colIndex > delEnd) end.colIndex -= colCount;
                                }
                            } else if (kind === "colRange") {
                                const overlaps = !(end.colIndex < delStart || start.colIndex > delEnd);
                                if (overlaps) {
                                    colDeleted = true;
                                    errorDetected = true;
                                } else {
                                    if (start.colIndex > delEnd) start.colIndex -= colCount;
                                    if (end.colIndex > delEnd) end.colIndex -= colCount;
                                }
                            }
                            // rowRange unaffected by col deletes
                        }

                        if (rowDeleted || colDeleted) {
                            return `#REF!`;
                        }

                        // Rebuild reference preserving original quoting style
                        const sheetPrefix = quotedSheet ? `'${sheetName}'!` : `${sheetName}!`;

                        if (kind === "cell") {
                            return sheetPrefix + buildA1(start);
                        } else if (kind === "range") {
                            return sheetPrefix + buildA1(start) + ":" + buildA1(end);
                        } else if (kind === "rowRange") {
                            return sheetPrefix + buildRow(start) + ":" + buildRow(end);
                        } else if (kind === "colRange") {
                            return sheetPrefix + buildCol(start) + ":" + buildCol(end);
                        }

                        // Fallback (shouldn't hit)
                        return match;
                    });

                    if (modifiedFormula !== originalFormula) {
                        if (errorDetected && String(sheet.index) !== String(sheetIndex)) lostFormulas.push({ sheetIndex: sheet.index, r: r, c: c, f: originalFormula, v: cell.v, m: cell.m, ct: cell.ct });
                        textChanged.push([r, c, sheet.index]);
                        cell.f = modifiedFormula;
                        sheetChanged = true;
                        if (errorDetected) {
                            cell.v = "#REF!";
                            cell.ct = { fa: "General", t: "e" };
                        }
                    }
                }
            }
        }

        if (lostFormulas.length > 0 && (type === "deleteRow" || type === "deleteCol")) {
            // attach to the undo entry of this delete (the one just recorded, or the entry
            // being redone / undone when called from undo-redo)
            let entry = historyEntry;
            if (!entry && store.clearjfundo && store.jfredo.length > 0) {
                const last = store.jfredo[store.jfredo.length - 1];
                last && last.type === "delRC" && (entry = last);
            }
            entry && typeof entry === "object" && (entry.crossRefBackup = lostFormulas);
        }
        if (Array.isArray(restoreFormulas)) {
            for (let i = 0; i < restoreFormulas.length; i++) {
                const item = restoreFormulas[i];
                const sh = sheetIndexMap.get(String(item.sheetIndex));
                if (!sh) continue;
                let cell = null;
                if (sh.data && sh.data[item.r]) cell = sh.data[item.r][item.c];
                else if (Array.isArray(sh.celldata)) { const ce = sh.celldata.find(x => x && x.r === item.r && x.c === item.c); cell = ce ? ce.v : null; }
                if (!cell || typeof cell !== "object") continue;
                cell.f = item.f;
                textChanged.push([item.r, item.c, sh.index]);
                cell.v = item.v;
                item.m !== undefined && (cell.m = item.m);
                item.ct !== undefined && (cell.ct = item.ct);
                crossRefCells.add(item.r + "_" + item.c + "_" + sh.index);
                sheetChanged = true;
            }
        }
        //if (sheetChanged) {
        //    if (typeof jf !== "undefined" && jf.refresh) jf.refresh();
        //    else if (typeof luckysheetrefreshgrid === "function") luckysheetrefreshgrid();
        //}
        // Refresh + recalc. bulkupdate=true suppresses the delta-based datachange
        // undo snapshot here: structural ops already recorded a proper addRC/delRC
        // undo entry, and a spurious datachange entry on top would mask it.
        // Refresh grid so cross-sheet cell values update. Use bulkupdate=true
        // to avoid creating a duplicate undo entry.

	if(String(sheetIndex) !== String(store.currentSheetIndex)){
        	publicApi.jfrefreshgrid(null, null, null, true, true, true);
	}


        if (formula) formula.execFunctionExist = null;
        // (custom) when the index is current (it is rebuilt right after the row/column change
        // to order the recalculation), only the cells rewritten here need updating; a full
        // rebuild here cost as much again as that first one. Otherwise discard it as before.
        if (formula && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled()) {
            const _idx = formula._formulaDependencyIndex;
            if (_idx && _idx.valid && !_idx.disabled && formula._dependencyMarkDirty) {
                for (const t of textChanged) formula._dependencyMarkDirty(t[0], t[1], t[2]);
                try { _idx.signature = formula._dependencyCalcSignature(); } catch (e) { formula._dependencyInvalidate("cross-sheet-reference-shift"); }
            } else formula._dependencyInvalidate && formula._dependencyInvalidate("cross-sheet-reference-shift");
        }
        lsState.dependentSheets = null;

        // Recalculate cross-sheet dependents of the changed sheet. Structural
        // ops can change source values (e.g. a SUM range shrinking) without
        // changing the reference text, so plain ref-rewrite + refresh misses them.
        if (crossRefCells.size > 0 && formula && typeof formula.execFunctionGroup === "function") {
            // Batch all cross-sheet dependents into ONE recalculation pass.
            // execFunctionGroup accepts a multi-seed set via execFunctionExist
            // ({r,c,i} entries - see its execSet build and fallback branch), so
            // we avoid N separate graph builds / evaluations / refresh pushes.
            const seeds = [];
            crossRefCells.forEach(function (k) {
                const q = k.split("_");
                seeds.push({ r: parseInt(q[0], 10), c: parseInt(q[1], 10), i: q.slice(2).join("_") });
            });

            // The invalidate above wiped the index; rebuild it once here so the
            // optimized single-pass path is guaranteed for the batched call.
            let singlePass = false;
            try {
                if (formula._dependencyIndexEnabled && formula._dependencyIndexEnabled() && formula._dependencyGet) {
                    singlePass = !!formula._dependencyGet();
                }
            } catch (e) { singlePass = false; }

            try {
                if (singlePass) {
                    formula.execFunctionExist = seeds;
                    formula.execFunctionGroup(null, null, null, null);
                } else {
                    // Index unavailable: execFunctionGroup's fallback only reads
                    // execFunctionExist[0].i for dependent sheets, so group the
                    // seeds by sheet and run one pass per sheet (still << N).
                    const bySheet = new Map();
                    for (const s of seeds) {
                        if (!bySheet.has(s.i)) bySheet.set(s.i, []);
                        bySheet.get(s.i).push(s);
                    }
                    bySheet.forEach(function (list) {
                        formula.execFunctionExist = list;
                        formula.execFunctionGroup(null, null, null, null);
                    });
                }
            } finally {
                formula.execFunctionExist = null;
            }
            if (formula.groupValuesRefresh && typeof formula.groupValuesRefresh === "function") formula.groupValuesRefresh();
        }
        // --- Helpers ---
        function _columnLetterToIndex(col) {
            let index = 0;
            for (let i = 0; i < col.length; i++) index = index * 26 + (col.charCodeAt(i) - 65 + 1);
            return index - 1;
        }

        function _columnIndexToLetter(index) {
            let col = "";
            index += 1;
            while (index > 0) {
                let rem = (index - 1) % 26;
                col = String.fromCharCode(65 + rem) + col;
                index = Math.floor((index - 1) / 26);
            }
            return col;
        }
    }

    function fixCrossSheetReferencesAfterRename(oldName, newName) {
        const allSheets = getAllSheets() || [];
        let sheetChanged = false;

        // Matches quoted 'Sheet 1' (supports doubled '' inside) or unquoted Sheet1,
        // then ! (optionally with spaces), followed by one of:
        //  - cell or cell-range: $A$1 or $A$1:$B$10
        //  - column-only range: $A:$A or A:C
        //  - row-only range: $1:$1 or 4:12
        const referenceRegex =
            /(?:'((?:[^']|'')+)'|([A-Za-z0-9_]+))!\s*(((?:\$?[A-Z]{1,3}\$?\d+)(?::\$?[A-Z]{1,3}\$?\d+)?|(?:\$?[A-Z]{1,3})(?::\$?[A-Z]{1,3})|(?:\$?\d+)(?::\$?\d+)))/g;

        // --- helpers ---
        function escapeSheetNameForQuote(name) {
            // Excel doubles single quotes inside quoted sheet names: O'Brien -> 'O''Brien'
            return name.replace(/'/g, "''");
        }

        function formatSheetName(name) {
            // Always quote for safety (spaces/special chars):
            // If you prefer conditional quoting, replace this with a check:
            // return /^[A-Za-z_][A-Za-z0-9_]*$/.test(name) ? name : `'${escapeSheetNameForQuote(name)}'`;
            return `'${escapeSheetNameForQuote(name)}'`;
        }

        function renameInFormula(formula) {
            if (!formula || typeof formula !== "string") return formula;

            return formula.replace(referenceRegex, function (
                match, quotedSheet, unquotedSheet, refPart
            ) {
                // Normalize the matched sheet name (remove quoting + unescape doubled quotes)
                const matchedName = quotedSheet
                    ? quotedSheet.replace(/''/g, "'")
                    : unquotedSheet;

                if (matchedName !== oldName) return match; // only rename target sheet

                // Build new qualifier + original reference part (already correct in refPart)
                return `${formatSheetName(newName)}!${refPart}`;
            });
        }

        // --- 1️⃣ Update formulas in each sheet's data
        for (let s = 0; s < allSheets.length; s++) {
            const sheet = allSheets[s];
            const data = sheet.data;
            if (!data) continue;

            for (let r = 0; r < data.length; r++) {
                if (!data[r]) continue;

                for (let c = 0; c < data[r].length; c++) {
                    const cell = data[r][c];
                    if (!cell || !cell.f) continue;

                    const originalFormula = cell.f;
                    const modifiedFormula = renameInFormula(originalFormula);

                    if (modifiedFormula !== originalFormula) {
                        cell.f = modifiedFormula;
                        sheetChanged = true;
                    }
                }
            }
        }

        // (custom fix) sheets whose grid has not been built yet keep their formulas in celldata
        for (let s = 0; s < allSheets.length; s++) {
            const sheet = allSheets[s];
            if ((sheet.data && sheet.data.length) || !Array.isArray(sheet.celldata)) continue;
            for (let i = 0; i < sheet.celldata.length; i++) {
                const cell = sheet.celldata[i] && sheet.celldata[i].v;
                if (!cell || typeof cell.f !== "string") continue;
                const modifiedFormula = renameInFormula(cell.f);
                if (modifiedFormula !== cell.f) { cell.f = modifiedFormula; sheetChanged = true; }
            }
        }

        // --- 2️⃣ Update calcChain / m
        if (typeof Store !== "undefined" && Store.luckysheetfile) {
            for (let i = 0; i < Store.luckysheetfile.length; i++) {
                const sheet = Store.luckysheetfile[i];
                const m = sheet.calcChain || sheet.m; // depends on LuckySheet version
                if (!m || !Array.isArray(m)) continue;

                for (let j = 0; j < m.length; j++) {
                    const chainItem = m[j];
                    if (!chainItem || !chainItem.f) continue;

                    const originalFormula = chainItem.f;
                    const modifiedFormula = renameInFormula(originalFormula);

                    if (modifiedFormula !== originalFormula) {
                        chainItem.f = modifiedFormula;
                        sheetChanged = true;
                    }
                }
            }
        }

        // --- 3️⃣ Trigger workbook recalculation if needed
        if (sheetChanged) {
            if (typeof jf !== "undefined" && jf.refresh) {
                jf.refresh();
            } else if (typeof luckysheetrefreshgrid === "function") {
                luckysheetrefreshgrid();
            }
        }
        formula && formula._rangeTextCacheClear && formula._rangeTextCacheClear();
        formula && formula._dependencyInvalidate && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled() && formula._dependencyInvalidate("sheet-rename");
        lsState.dependentSheets = null;
        lsState.sheetRefRegex && lsState.sheetRefRegex.clear && lsState.sheetRefRegex.clear();
    }

    function fixCrossSheetReferencesAfterRename_(oldName, newName) {
        const allSheets = getAllSheets() || [];
        let sheetChanged = false;

        // Matches both quoted ('Sheet 1') and unquoted (Sheet1) names, with optional ranges
        const referenceRegex = /(?:'([^']+)'|([A-Za-z0-9_]+))!([A-Z]+)(\d+)(:([A-Z]+)(\d+))?/g;

        // --- 1️⃣ Update formulas in each sheet's data
        for (let s = 0; s < allSheets.length; s++) {
            const sheet = allSheets[s];
            const data = sheet.data;
            if (!data) continue;

            for (let r = 0; r < data.length; r++) {
                if (!data[r]) continue;

                for (let c = 0; c < data[r].length; c++) {
                    const cell = data[r][c];
                    if (!cell || !cell.f) continue;

                    let originalFormula = cell.f;
                    let modifiedFormula = originalFormula;

                    modifiedFormula = modifiedFormula.replace(referenceRegex, function (
                        match, quotedSheet, unquotedSheet, startCol, startRow, _range, endCol, endRow
                    ) {
                        let sheetName = quotedSheet || unquotedSheet;
                        if (sheetName !== oldName) return match; // only rename target sheet

                        // Build new reference with newName
                        let startRef = `${_columnIndexToLetter(_columnLetterToIndex(startCol))}${startRow}`;
                        let endRef = endCol ? `${_columnIndexToLetter(_columnLetterToIndex(endCol))}${endRow}` : startRef;

                        return startRef === endRef
                            ? `'${newName}'!${startRef}`
                            : `'${newName}'!${startRef}:${endRef}`;
                    });

                    if (modifiedFormula !== originalFormula) {
                        cell.f = modifiedFormula;
                        sheetChanged = true;
                    }
                }
            }
        }

        // (custom fix) sheets whose grid has not been built yet keep their formulas in celldata
        for (let s = 0; s < allSheets.length; s++) {
            const sheet = allSheets[s];
            if ((sheet.data && sheet.data.length) || !Array.isArray(sheet.celldata)) continue;
            for (let i = 0; i < sheet.celldata.length; i++) {
                const cell = sheet.celldata[i] && sheet.celldata[i].v;
                if (!cell || typeof cell.f !== "string") continue;
                const modifiedFormula = renameInFormula(cell.f);
                if (modifiedFormula !== cell.f) { cell.f = modifiedFormula; sheetChanged = true; }
            }
        }

        // --- 2️⃣ Update calcChain / m
        if (typeof Store !== "undefined" && Store.luckysheetfile) {
            for (let i = 0; i < Store.luckysheetfile.length; i++) {
                const sheet = Store.luckysheetfile[i];
                const m = sheet.calcChain || sheet.m; // depends on LuckySheet version
                if (!m || !Array.isArray(m)) continue;

                for (let j = 0; j < m.length; j++) {
                    const chainItem = m[j];
                    if (!chainItem || !chainItem.f) continue;

                    let originalFormula = chainItem.f;
                    let modifiedFormula = originalFormula.replace(referenceRegex, function (
                        match, quotedSheet, unquotedSheet, startCol, startRow, _range, endCol, endRow
                    ) {
                        let sheetName = quotedSheet || unquotedSheet;
                        if (sheetName !== oldName) return match;

                        let startRef = `${_columnIndexToLetter(_columnLetterToIndex(startCol))}${startRow}`;
                        let endRef = endCol ? `${_columnIndexToLetter(_columnLetterToIndex(endCol))}${endRow}` : startRef;

                        return startRef === endRef
                            ? `'${newName}'!${startRef}`
                            : `'${newName}'!${startRef}:${endRef}`;
                    });

                    if (modifiedFormula !== originalFormula) {
                        chainItem.f = modifiedFormula;
                        sheetChanged = true;
                    }
                }
            }
        }

        // --- 3️⃣ Trigger workbook recalculation if needed
        if (sheetChanged) {
            if (typeof jf !== "undefined" && jf.refresh) {
                jf.refresh();
            } else if (typeof luckysheetrefreshgrid === "function") {
                luckysheetrefreshgrid();
            }
        }

        // --- Helper functions ---
        function _columnLetterToIndex(col) {
            let index = 0;
            for (let i = 0; i < col.length; i++) {
                index = index * 26 + (col.charCodeAt(i) - 65 + 1);
            }
            return index - 1;
        }

        function _columnIndexToLetter(index) {
            let col = "";
            index += 1;
            while (index > 0) {
                let rem = (index - 1) % 26;
                col = String.fromCharCode(65 + rem) + col;
                index = Math.floor((index - 1) / 26);
            }
            return col;
        }
    }

    function checkDeleteDependencies({ type, sheetIndex, startIndex, endIndex }) {
        const allSheets = getAllSheets() || [];
        const conflicts = [];

        // Match formulas that reference other sheets (quoted or unquoted)
        const referenceRegex = /(?:'([^']+)'|([A-Za-z0-9_]+))!([A-Z]+)(\d+)(:([A-Z]+)(\d+))?/g;

        const sheetNameMap = new Map();
        for (let i = 0; i < allSheets.length; i++) {
            sheetNameMap.set(allSheets[i].name, allSheets[i]);
        }

        for (let s = 0; s < allSheets.length; s++) {
            const sheet = allSheets[s];
            {
                const _hasData = sheet.data && sheet.data.length;
                const _hasCelldata = Array.isArray(sheet.celldata) && sheet.celldata.length > 0;
                if (!_hasData && !_hasCelldata && Array.isArray(sheet.calcChain) && sheet.calcChain.length === 0) continue;
            }
            let data = sheet.data;
            if (!data && sheet.celldata && sheet.celldata.length > 0) {
                const cd = sheet.celldata;
                for (let i = 0; i < cd.length; i++) {
                    const ce = cd[i];
                    const cell = ce && ce.v;
                    if (!cell || !cell.f) continue;
                    if (cell.f.indexOf('!') === -1) continue;
                    const r = ce.r, c = ce.c;
                    cell.f.replace(referenceRegex, function (match, quotedSheet, unquotedSheet, startCol, startRow, _range, endCol, endRow) {
                        const sheetName = quotedSheet || unquotedSheet;
                        const refSheet = sheetNameMap.get(sheetName);
                        if (!refSheet || refSheet.index !== sheetIndex) return match;
                        let startColIndex = _columnLetterToIndex(startCol);
                        let startRowIndex = parseInt(startRow, 10) - 1;
                        let endColIndex = endCol ? _columnLetterToIndex(endCol) : startColIndex;
                        let endRowIndex = endRow ? parseInt(endRow, 10) - 1 : startRowIndex;
                        if (type === "row") {
                            if (startRowIndex <= endIndex && endRowIndex >= startIndex) {
                                conflicts.push({ sheet: sheet.name, cellRow: r, cellCol: c, formula: cell.f });
                            }
                        } else if (type === "column") {
                            if (startColIndex <= endIndex && endColIndex >= startIndex) {
                                conflicts.push({ sheet: sheet.name, cellRow: r, cellCol: c, formula: cell.f });
                            }
                        }
                    });
                }
                continue;
            }
            if (!data) continue;

            for (let r = 0; r < data.length; r++) {
                if (!data[r]) continue;

                for (let c = 0; c < data[r].length; c++) {
                    const cell = data[r][c];
                    if (!cell || !cell.f) continue;
                    if (cell.f.indexOf('!') === -1) continue;

                    let formula = cell.f;
                    formula.replace(referenceRegex, function (match, quotedSheet, unquotedSheet, startCol, startRow, _range, endCol, endRow) {
                        const sheetName = quotedSheet || unquotedSheet;
                        const refSheet = sheetNameMap.get(sheetName);
                        if (!refSheet || refSheet.index !== sheetIndex) return match;

                        let startColIndex = _columnLetterToIndex(startCol);
                        let startRowIndex = parseInt(startRow, 10) - 1; // 0-based
                        let endColIndex = endCol ? _columnLetterToIndex(endCol) : startColIndex;
                        let endRowIndex = endRow ? parseInt(endRow, 10) - 1 : startRowIndex;

                        if (type === "row") {
                            // Check if formula depends on deleted row range
                            if (startRowIndex <= endIndex && endRowIndex >= startIndex) {
                                conflicts.push({
                                    sheet: sheet.name,
                                    cellRow: r,
                                    cellCol: c,
                                    formula: cell.f
                                });
                            }
                        } else if (type === "column") {
                            // Check if formula depends on deleted column range
                            if (startColIndex <= endIndex && endColIndex >= startIndex) {
                                conflicts.push({
                                    sheet: sheet.name,
                                    cellRow: r,
                                    cellCol: c,
                                    formula: cell.f
                                });
                            }
                        }
                    });
                }
            }
        }

        return conflicts;

        // --- Helper: Convert letters to 0-based index
        function _columnLetterToIndex(col) {
            let index = 0;
            for (let i = 0; i < col.length; i++) index = index * 26 + (col.charCodeAt(i) - 65 + 1);
            return index - 1;
        }
    }

    function Il_v1(e, n) {
        if (e == null || isNaN(parseFloat(e)) || Cn(e) || e == -Infinity || e == Infinity)
            return null;
        let t = 6
            , l = !1;
        n == null || n == "auto" ? e < 1 ? t = 6 : t = 1 : er(n) == "num" ? (t = parseInt(n),
            l = !0) : t = 6;
        let a = ""
            , o = null;
        for (let s = 0; s < t; s++)
            a += "0";
        return l || (a = "[" + a + "]"),
            e >= 1e21 ? o = parseFloat((0,
                Yo.default)(e).value()) : o = parseFloat((0,
                    Yo.default)(e).format("0." + a)),
            o
    }
    function Il(e, n) {
        // Keep original validation
        if (
            e == null ||
            isNaN(parseFloat(e)) ||
            Cn(e) ||
            e == -Infinity ||
            e == Infinity
        ) {
            return null;
        }

        // Return raw number without rounding or formatting
        return parseFloat(e);
    }
    function cc(e) {
        if (e != null && !isNaN(parseFloat(e)) && !Cn(e)) {
            let t = (0,
                Yo.default)(e).value().toString().split(".");
            return t.length == 1 ? t = 0 : t = t[1].length,
                t
        } else
            return null
    }
    function dl(e, n, t, l) {
        let a = $(window).height()
            , o = $(window).width()
            , s = e.width()
            , u = e.height()
            , d = t
            , f = n;
        l == null && (l = "lefttop"),
            l == "lefttop" ? e.css({
                top: t,
                left: n
            }).show() : l == "righttop" ? e.css({
                top: t,
                left: n - s
            }).show() : l == "leftbottom" ? e.css({
                bottom: a - t - 12,
                left: n
            }).show() : l == "rightbottom" && e.css({
                bottom: a - t - 12,
                left: n - s
            }).show()
    }
    function We(e, n) {
        n = n || document;
        var t = n.querySelectorAll(e);
        return t.length == 1 ? Array.prototype.slice.call(t)[0] : Array.prototype.slice.call(t)
    }
    function Ro(e, n, t) {
        if (typeof e != "object")
            var e = [e];
        var l = document.getElementsByTagName("head")[0] || document.documentElement
            , a = []
            , o = e.length - 1
            , s = function (u) {
                if (a[u] = document.createElement("script"),
                    a[u].setAttribute("type", "text/javascript"),
                    a[u].onload = a[u].onreadystatechange = function () {
                        this.onload = this.onreadystatechange = null,
                            this.parentNode.removeChild(this),
                            u !== o ? s(u + 1) : typeof t == "function" && t()
                    }
                    ,
                    a[u].setAttribute("src", e[u]),
                    typeof n == "object")
                    for (var d in n)
                        a[u].setAttribute(d, n[d]);
                l.appendChild(a[u])
            };
        s(0)
    }
    function Sy(e) {
        var n = document
            , t = n.createElement("link");
        t.setAttribute("rel", "stylesheet"),
            t.setAttribute("type", "text/css"),
            t.setAttribute("href", e);
        var l = n.getElementsByTagName("head");
        l.length ? l[0].appendChild(t) : n.documentElement.appendChild(t)
    }
    function Ao(e) {
        typeof e != "object" && (e = [e]),
            e.length && e.forEach(n => {
                Sy(n)
            }
            )
    }
    function df(e) {
        if (e == null || e.length == 0)
            return null;
        let n = e.split(",")
            , t = "";
        for (let l = 0; l < n.length; l++) {
            let o = n[l].split("!")
                , s = ""
                , u = "";
            o.length > 1 ? (s = o[0],
                u = o[1]) : u = o[0];
            let d = u.split(":")
                , f = "";
            for (let m = 0; m < d.length; m++) {
                let g = d[m]
                    , y = g.replace(/[^0-9]/g, "")
                    , v = g.replace(/[^A-Za-z]/g, "")
                    , k = "";
                v != "" && (k += "$" + v),
                    y != "" && (k += "$" + y),
                    f += k + ":"
            }
            f = f.substr(0, f.length - 1),
                t += s + f + ","
        }
        return t.substr(0, t.length - 1)
    }
    function ca(e, n = !0) {
        let t = $("#" + e).find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
            , l = t.outerHeight()
            , a = t.outerWidth()
            , o = $(window).width()
            , s = $(window).height()
            , u = $(document).scrollLeft()
            , d = $(document).scrollTop();
        t.css({
            left: (o + u - a) / 2,
            top: (s + d - l) / 3
        }).show(),
            n && $("#luckysheet-modal-dialog-mask").show()
    }
    function $y(e, n, t, l) {
        e[n] = new Proxy(t, {
            set(a, o, s, u) {
                return setTimeout(() => {
                    l(a, o, s, u)
                }
                    , 0),
                    Reflect.set(a, o, s, u)
            }
        })
    }
    function Iy(e, n, t, l) {
        Object.defineProperty(e, n, {
            enumerable: !0,
            configurable: !1,
            get() {
                return t
            },
            set(a) {
                t !== a && (console.log(`\u53D1\u73B0 ${n} \u5C5E\u6027 ${t} -> ${a}`),
                    setTimeout(() => {
                        l(t, a)
                    }
                        , 0),
                    t = a)
            }
        })
    }
    function Do(e, n) {
        e.some((t, l, a) => {
            if (t === n)
                return a.splice(l, 1),
                    t === n
        }
        )
    }
    function Tn(e) {
        return e.replace(/([A-Z])/g, function (n, t) {
            return "-" + t.toLowerCase()
        })
    }
    var Yo, Ko, ht = lazyInit(() => {
        jt();
        nl();
        zr();
        Mt();
        Ze();
        vt();
        Yo = Ml(na());
        Ko = (e, n, t) => {
            if (!e.hasOwnProperty(n)) {
                console.info("No %s in data", n);
                return
            }
            typeOf(e) === "object" && (typeOf(e[n]) === "object" || typeOf(e[n]) === "array" ? $y(e, n, e[n], t) : Iy(e, n, e[n], t))
        }
    }
    );


    // (custom) Reference adjustment for "delete cells, shift up/left".
    // A block of cells (rows r0..r1, columns c0..c1, 0-based) is removed from sheet
    // targetName; the cells below it (moveUp) or to its right (moveLeft) move into the gap.
    //   - a reference to a deleted cell becomes #REF!
    //   - a reference to a moved cell follows it
    //   - a range is adjusted only when it lies entirely within the moved strip (same
    //     columns for moveUp, same rows for moveLeft); otherwise it is left unchanged
    //   - whole-column and whole-row references are left unchanged
    // formulaSheetName: name of the sheet the formula is on (decides what an unqualified
    // reference points to). Returns the new formula text (unchanged if nothing applied).
    function lsShiftRefsForDeletedCells(text, formulaSheetName, targetName, kind, r0, r1, c0, c1) {
        if (typeof text != "string" || text.charAt(0) != "=")
            return text;
        const k = kind == "moveUp" ? r1 - r0 + 1 : c1 - c0 + 1;
        const colIdx = s => { let n = 0; for (let i = 0; i < s.length; i++) n = n * 26 + s.charCodeAt(i) - 64; return n - 1; };
        const colTxt = n => { let s = ""; n++; while (n > 0) { s = String.fromCharCode(65 + (n - 1) % 26) + s; n = Math.floor((n - 1) / 26); } return s; };
        const unq = s => s.charAt(0) == "'" ? s.slice(1, -1).replace(/''/g, "'") : s;
        // shift one coordinate along the move axis; returns null when it was deleted
        const move = v => v < (kind == "moveUp" ? r0 : c0) ? v : v <= (kind == "moveUp" ? r1 : c1) ? null : v - k;
        const inStrip = (a, b) => kind == "moveUp" ? a >= c0 && b <= c1 : a >= r0 && b <= r1;
        let out = "", changed = false, i = 0;
        const re = /((?:'(?:[^']|'')+'|[A-Za-z0-9_.]+)!)?(\$?)([A-Z]{1,3})(\$?)(\d+)(?::(\$?)([A-Z]{1,3})(\$?)(\d+))?/y;
        while (i < text.length) {
            const ch = text.charAt(i);
            if (ch == '"') {
                let j = i + 1;
                while (j < text.length) { if (text.charAt(j) == '"') { if (text.charAt(j + 1) == '"') { j += 2; continue; } break; } j++; }
                out += text.slice(i, j + 1); i = j + 1; continue;
            }
            const prev = i > 0 ? text.charAt(i - 1) : "";
            if (!/[A-Za-z0-9_.$']/.test(prev)) {
                re.lastIndex = i;
                const m = re.exec(text);
                if (m && !/[A-Za-z0-9_(.!]/.test(text.charAt(re.lastIndex) || "")) {
                    const sheet = m[1] ? unq(m[1].slice(0, -1)) : formulaSheetName;
                    if (sheet === targetName) {
                        let ra = +m[5] - 1, ca = colIdx(m[3]), rb = m[9] ? +m[9] - 1 : ra, cb = m[9] ? colIdx(m[7]) : ca;
                        let rep = null;
                        if (!m[9]) {
                            const along = kind == "moveUp" ? ra : ca, across = kind == "moveUp" ? ca : ra;
                            const lo = kind == "moveUp" ? c0 : r0, hi = kind == "moveUp" ? c1 : r1;
                            if (across >= lo && across <= hi) {
                                const nv = move(along);
                                if (nv === null) rep = "#REF!";
                                else if (nv !== along) rep = (m[1] || "") + m[2] + (kind == "moveUp" ? m[3] : colTxt(nv)) + m[4] + (kind == "moveUp" ? nv + 1 : m[5]);
                            }
                        } else if (inStrip(kind == "moveUp" ? Math.min(ca, cb) : Math.min(ra, rb), kind == "moveUp" ? Math.max(ca, cb) : Math.max(ra, rb))) {
                            const a0 = kind == "moveUp" ? ra : ca, b0 = kind == "moveUp" ? rb : cb;
                            const lo = kind == "moveUp" ? r0 : c0, hi = kind == "moveUp" ? r1 : c1;
                            let na = a0 < lo ? a0 : a0 <= hi ? lo : a0 - k;
                            let nb = b0 < lo ? b0 : b0 <= hi ? lo - 1 : b0 - k;
                            if (nb < na) rep = "#REF!";
                            else if (na !== a0 || nb !== b0) rep = kind == "moveUp"
                                ? (m[1] || "") + m[2] + m[3] + m[4] + (na + 1) + ":" + m[6] + m[7] + m[8] + (nb + 1)
                                : (m[1] || "") + m[2] + colTxt(na) + m[4] + m[5] + ":" + m[6] + colTxt(nb) + m[8] + m[9];
                        }
                        if (rep !== null) { out += rep; i = re.lastIndex; changed = true; continue; }
                    }
                    out += m[0]; i = re.lastIndex; continue;
                }
            }
            out += ch; i++;
        }
        return changed ? out : text;
    }


    // (custom) Reference adjustment for moving a block of cells (cut + paste).
    // The block rows r0..r1 / columns c0..c1 of sheet srcName moves by (dRow, dCol) to sheet
    // dstName. A reference to a cell inside the block, or a range lying entirely inside it,
    // follows the cells; everything else keeps pointing where it pointed.
    //   homeBefore: sheet the formula was on (what an unqualified reference meant)
    //   homeAfter:  sheet the formula is on now (differs only for the moved formulas when
    //               the block moves to another sheet)
    function lsMoveRefs(text, homeBefore, homeAfter, srcName, dstName, r0, r1, c0, c1, dRow, dCol) {
        if (typeof text != "string" || text.charAt(0) != "=")
            return text;
        const colIdx = s => { let n = 0; for (let i = 0; i < s.length; i++) n = n * 26 + s.charCodeAt(i) - 64; return n - 1; };
        const colTxt = n => { let s = ""; n++; while (n > 0) { s = String.fromCharCode(65 + (n - 1) % 26) + s; n = Math.floor((n - 1) / 26); } return s; };
        const unq = s => s.charAt(0) == "'" ? s.slice(1, -1).replace(/''/g, "'") : s;
        const qual = name => /^[A-Za-z_][A-Za-z0-9_.]*$/.test(name) && !/^[A-Za-z]{1,3}\d+$/.test(name) ? name + "!" : "'" + name.replace(/'/g, "''") + "'!";
        const inside = (r, c) => r >= r0 && r <= r1 && c >= c0 && c <= c1;
        let out = "", changed = false, i = 0;
        const re = /((?:'(?:[^']|'')+'|[A-Za-z0-9_.]+)!)?(\$?)([A-Z]{1,3})(\$?)(\d+)(?::(\$?)([A-Z]{1,3})(\$?)(\d+))?/y;
        while (i < text.length) {
            const ch = text.charAt(i);
            if (ch == '"') {
                let j = i + 1;
                while (j < text.length) { if (text.charAt(j) == '"') { if (text.charAt(j + 1) == '"') { j += 2; continue; } break; } j++; }
                out += text.slice(i, j + 1); i = j + 1; continue;
            }
            const prev = i > 0 ? text.charAt(i - 1) : "";
            if (!/[A-Za-z0-9_.$']/.test(prev)) {
                re.lastIndex = i;
                const m = re.exec(text);
                if (m && !/[A-Za-z0-9_(.!]/.test(text.charAt(re.lastIndex) || "")) {
                    const sheet = m[1] ? unq(m[1].slice(0, -1)) : homeBefore;
                    let ra = +m[5] - 1, ca = colIdx(m[3]), rb = m[9] ? +m[9] - 1 : ra, cb = m[9] ? colIdx(m[7]) : ca;
                    let moves = sheet === srcName && inside(Math.min(ra, rb), Math.min(ca, cb)) && inside(Math.max(ra, rb), Math.max(ca, cb));
                    let newSheet = moves ? dstName : sheet;
                    if (moves) { ra += dRow; rb += dRow; ca += dCol; cb += dCol; }
                    // prefix: keep the original one unless the target sheet changed or the
                    // formula itself moved to another sheet
                    let prefix = m[1] || "";
                    if (newSheet !== sheet || (!m[1] && newSheet !== homeAfter)) prefix = newSheet === homeAfter && !m[1] ? "" : qual(newSheet);
                    const rep = prefix + m[2] + colTxt(ca) + m[4] + (ra + 1) + (m[9] ? ":" + m[6] + colTxt(cb) + m[8] + (rb + 1) : "");
                    if (rep !== m[0]) changed = true;
                    out += rep; i = re.lastIndex; continue;
                }
            }
            out += ch; i++;
        }
        return changed ? out : text;
    }

export { lsMoveRefs, lsShiftRefsForDeletedCells, Ao, Do, Dr, En, Il, Jc, Ko, typeOf, Ro, Tn, We, Xo, Zc, _shiftCrossSheetReference, ca, cc, checkDeleteDependencies, columnLettersToIndex, df, dl, fa, fixCrossSheetReferencesAfterRename, ht, columnIndexToLetters, ra, rt, sn, xe };
