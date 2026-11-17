import { lsState } from "./state.js";
import { settings } from "../modules/001-Sl.config.js";
import { store } from "../modules/002-Ze.store.js";
import { isErrorValue } from "../modules/003-Mt.js";
import { getAllSheets } from "../modules/013-Et.store-getters.js";
import { getCellObject } from "../modules/030-Yt.js";
import { sheetManage } from "../modules/077-gl.sheet-manage.js";

    // Persistent dependency index: which formulas read which ranges; incremental recalculation.
    // Custom engine code (not part of the original bundle). Installed onto the formula
    // engine object by src/parts/078-Ht.formula-engine.js. Shares the bundle's scope, so it
    // can use the store (h), config (me) and helpers (Ft, K, zl, B, H, ...) directly.
    function lsInstallDependencyIndex(p) {
            p._formulaDependencyIndex = null,
            p._fmrSplit = /==|!=|<>|<=|>=|[,()=+\-/*%&^><]/,
            p._DEP_CALL_NAMES = ['HLOOKUP', 'VLOOKUP', 'XLOOKUP', 'INDEX', 'MATCH', 'SUMIF', 'SUMIFS', 'AVERAGEIF', 'AVERAGEIFS', 'COUNTIF', 'COUNTIFS', 'MINIFS', 'MAXIFS', 'SUMPRODUCT', 'OFFSET', 'INDIRECT'],
            p._DEP_ANY_CALL_RE = /(HLOOKUP|VLOOKUP|XLOOKUP|INDEX|MATCH|SUMIF|SUMIFS|AVERAGEIF|AVERAGEIFS|COUNTIF|COUNTIFS|MINIFS|MAXIFS|SUMPRODUCT|OFFSET|INDIRECT)\s*\(/gi,
            p._EMPTY_CALLS = (function () {
                const o = {};
                for (let _i = 0; _i < p._DEP_CALL_NAMES.length; _i++) o[p._DEP_CALL_NAMES[_i]] = [];
                return o;
            })(),
            p._QUOTED_CELL_PATTERN = /"'\"\s*&\s*(\$?[A-Z]+\$?\d+)\s*&\s*\"'/g,
            p._excelRefToRowCol = function (ref) {
                ref = ref.replace(/\$/g, '');
                const [, colLetters, rowStr] = ref.match(/([A-Z]+)(\d+)/);
                let col = 0;
                for (const ch of colLetters) col = col * 26 + (ch.charCodeAt(0) - 64);
                return { row: parseInt(rowStr, 10) - 1, col: col - 1 };
            },
            p._replaceQuotedCellWithValue = function (text, index) {
                if (text.indexOf('&') < 0 || text.indexOf('"') < 0 || text.indexOf("'") < 0) return text;
                const _sheets = luckysheet.getluckysheetfile();
                const _sheet = _sheets ? _sheets.find(x => x.index == index) : null;
                const _cells = _sheet ? _sheet.celldata : null;
                return text.replace(p._QUOTED_CELL_PATTERN, (match, cellRef) => {
                    const { row, col } = p._excelRefToRowCol(cellRef);
                    const value = _cells ? _cells.find(x => x.r == row && x.c == col)?.v?.v : undefined;
                    return `"'${value != null ? value : ''}'`;
                });
            },
            p._parseCall = function (name, text) {
                const re = new RegExp(`${name}\\s*\\(`, 'i');
                const m = text.match(re);
                if (!m) return null;
                let i = m.index + m[0].length, depth = 1, cur = '', args = [];
                while (i < text.length && depth > 0) {
                    const ch = text[i++];
                    if (ch === '(') { depth++; cur += ch; }
                    else if (ch === ')') {
                        depth--;
                        if (depth === 0) { if (cur.trim()) args.push(cur.trim()); break; }
                        cur += ch;
                    } else if (ch === ',' && depth === 1) {
                        args.push(cur.trim()); cur = '';
                    } else {
                        cur += ch;
                    }
                }
                return { name, args, start: m.index, end: i };
            },
            p._parseAllCalls = function (name, text) {
                const res = [];
                let offset = 0;
                while (offset < text.length) {
                    const slice = text.slice(offset);
                    const call = p._parseCall(name, slice);
                    if (!call) break;
                    call.start += offset;
                    call.end += offset;
                    res.push(call);
                    offset = call.end;
                }
                return res;
            },
            // Single-pass extraction of all tracked function calls. Semantics
            // match the per-name _parseAllCalls scans used previously: calls are
            // found in text order, a call nested inside an already-found call of
            // the SAME name is subsumed (skipped), while a call nested inside a
            // different name IS found. volatileIndirect mirrors _isVolatileIndirect.
            // When no tracked call is present, returns { calls: null } and allocates
            // nothing so the common (plain-arithmetic) case stays allocation-free.
            p._depParseCalls = function (formulaStr) {
                const re = p._DEP_ANY_CALL_RE;
                re.lastIndex = 0;
                let calls = null;
                let coveredUntil = null;
                let volatileIndirect = false;
                let m;
                // (custom fix) positions inside "string literals" / 'quoted sheet names': a
                // function name there is not a call, and commas / parentheses there do not
                // separate arguments.
                let quoted = null;
                if (formulaStr.indexOf('"') > -1 || formulaStr.indexOf("'") > -1) {
                    quoted = new Uint8Array(formulaStr.length);
                    let q = null;
                    for (let _p = 0; _p < formulaStr.length; _p++) {
                        const ch = formulaStr[_p];
                        if (q) {
                            quoted[_p] = 1;
                            if (ch === q) {
                                if (formulaStr[_p + 1] === q) { quoted[++_p] = 1; }
                                else q = null;
                            }
                        } else if (ch === '"' || ch === "'") { q = ch; quoted[_p] = 1; }
                    }
                }
                while ((m = re.exec(formulaStr)) !== null) {
                    if (quoted && quoted[m.index]) continue;
                    if (m.index > 0 && /[A-Za-z0-9_.]/.test(formulaStr[m.index - 1])) continue; // e.g. XMATCH( is not MATCH(
                    if (!calls) {
                        calls = {};
                        for (let _i = 0; _i < p._DEP_CALL_NAMES.length; _i++) calls[p._DEP_CALL_NAMES[_i]] = [];
                        coveredUntil = {};
                    }
                    const name = m[1].toUpperCase();
                    const start = m.index;
                    const argStart = re.lastIndex;
                    let i = argStart, depth = 1, cur = '', args = [];
                    while (i < formulaStr.length && depth > 0) {
                        if (quoted && quoted[i]) { cur += formulaStr[i++]; continue; }
                        const ch = formulaStr[i++];
                        if (ch === '(') { depth++; cur += ch; }
                        else if (ch === ')') {
                            depth--;
                            if (depth === 0) { if (cur.trim()) args.push(cur.trim()); break; }
                            cur += ch;
                        } else if (ch === ',' && depth === 1) {
                            args.push(cur.trim()); cur = '';
                        } else {
                            cur += ch;
                        }
                    }
                    const end = i;
                    if (start < (coveredUntil[name] || 0)) {
                        re.lastIndex = argStart;
                        continue;
                    }
                    coveredUntil[name] = end;
                    if (!calls[name]) calls[name] = [];
                    calls[name].push({ name: name, args: args, start: start, end: end });
                    re.lastIndex = argStart;
                }
                if (calls && calls.INDIRECT) {
                    const inds = calls.INDIRECT;
                    for (let k = 0; k < inds.length; k++) {
                        const indMeta = inds[k];
                        if (!indMeta.args || indMeta.args.length < 1) continue;
                        const ref_text = indMeta.args[0];
                        if (!/^".*"$/.test((ref_text || '').trim())) { volatileIndirect = true; break; }
                    }
                }
                return { calls: calls, volatileIndirect: volatileIndirect };
            },
            // Splits a formula fragment into candidate reference tokens. Same separators as
            // _fmrSplit, but (custom fix) "string literals" are dropped and 'quoted sheet
            // names' are kept whole, so a sheet called 'P&L' or 'Jan-24' is not cut apart.
            p._depTokens = function (text) {
                if (text == null) return [];
                text = '' + text;
                if (text.indexOf('"') < 0 && text.indexOf("'") < 0) return text.split(p._fmrSplit).filter(Boolean);
                const out = [];
                let cur = '';
                for (let i = 0; i < text.length; i++) {
                    const ch = text[i];
                    if (ch === '"') {
                        // skip the string literal ("" is an escaped quote)
                        i++;
                        while (i < text.length) {
                            if (text[i] === '"') { if (text[i + 1] === '"') i++; else break; }
                            i++;
                        }
                        if (cur) { out.push(cur); cur = ''; }
                    } else if (ch === "'") {
                        cur += ch;
                        i++;
                        while (i < text.length) {
                            cur += text[i];
                            if (text[i] === "'") { if (text[i + 1] === "'") { cur += text[++i]; } else break; }
                            i++;
                        }
                    } else if (',()=+-/*%&^><'.indexOf(ch) > -1 || (ch === '!' && text[i + 1] === '=')) {
                        if (cur) { out.push(cur); cur = ''; }
                    } else cur += ch;
                }
                if (cur) out.push(cur);
                return out;
            },
            p._parseIntIfLiteral = function (x) {
                if (x == null) return null;
                const t = ('' + x).trim();
                if (/^[+-]?\d+$/.test(t)) return parseInt(t, 10);
                return null;
            },
            p._isFalseyExact = function (x) {
                if (x == null) return false;
                const t = ('' + x).trim().toLowerCase();
                return t === '0' || t === 'false';
            },
            // Range-based mirror of the inline collectRefKeysForNode inside
            // execFunctionGroup. rgCached/rangeForRect are injected so the
            // index build uses exactly the same parsing + clamping rules.
            p._collectRefRangesForNode = function (formulaStr, T, rgCached, rangeForRect) {
                const depRanges = new Set();
                const selfKey = "r" + T.r + "c" + T.c + "i" + T.index;
                const rectSeen = new Set();
                function rectId(rect) {
                    return rect
                        ? `${rect.sheetIndex}|${rect.row[0]}_${rect.row[1]}|${rect.column[0]}_${rect.column[1]}`
                        : '';
                }
                function splitRectExcludingSelf(rect) {
                    if (!rect) return [];
                    if (!(rect.sheetIndex === T.index && rect.row[0] <= T.r && T.r <= rect.row[1] && rect.column[0] <= T.c && T.c <= rect.column[1])) {
                        return [rect];
                    }
                    const parts = [];
                    const r0 = rect.row[0], r1 = rect.row[1], c0 = rect.column[0], c1 = rect.column[1];
                    if (r0 < T.r) parts.push({ row: [r0, T.r - 1], column: rect.column, sheetIndex: rect.sheetIndex });
                    if (T.r < r1) parts.push({ row: [T.r + 1, r1], column: rect.column, sheetIndex: rect.sheetIndex });
                    if (c0 < T.c) parts.push({ row: [T.r, T.r], column: [c0, T.c - 1], sheetIndex: rect.sheetIndex });
                    if (T.c < c1) parts.push({ row: [T.r, T.r], column: [T.c + 1, c1], sheetIndex: rect.sheetIndex });
                    return parts;
                }
                function addRect(rect, excludeSelf = false) {
                    if (!rect) return;
                    const id = rectId(rect);
                    if (rectSeen.has(id)) return;
                    rectSeen.add(id);
                    const rects = excludeSelf ? splitRectExcludingSelf(rect) : [rect];
                    for (const sub of rects) {
                        const rg = rangeForRect(sub);
                        if (!rg) continue;
                        depRanges.add(rg);
                    }
                }
                // (custom fix) add every reference found in an expression argument. Used for
                // arguments the narrowing logic below does not interpret itself, so that
                // hiding the whole call from the generic scan cannot lose a dependency.
                function addExpr(text) {
                    if (text == null || text === '') return;
                    const toks = p._depTokens(text);
                    for (let ti = 0; ti < toks.length; ti++) {
                        const tk = toks[ti].trim();
                        if (!tk) continue;
                        const rg = rgCached(tk, T.index);
                        if (rg) addRect(rg);
                    }
                }
                let masked = formulaStr;
                function maskSpan(meta) {
                    if (!meta || meta.start == null || meta.end == null) return;
                    const len = Math.max(0, meta.end - meta.start);
                    if (len > 0) {
                        masked = masked.slice(0, meta.start) + " ".repeat(len) + masked.slice(meta.end);
                    }
                }
                const calls = p._depParseCalls(formulaStr).calls || p._EMPTY_CALLS;
                for (const hCall of calls.HLOOKUP) {
                    if (!hCall.args || hCall.args.length < 3) continue;
                    const [lookup, table, rowNum, range_lookup] = hCall.args;
                    addExpr(lookup);
                    addExpr(rowNum);
                    addExpr(range_lookup);
                    const exact = p._isFalseyExact(range_lookup) || range_lookup == null;
                    const rect = rgCached(table, T.index);
                    if (rect) {
                        addRect({ row: [rect.row[0], rect.row[0]], column: rect.column, sheetIndex: rect.sheetIndex });
                        const ri = p._parseIntIfLiteral(rowNum);
                        if (exact && Number.isFinite(ri)) {
                            const rr = rect.row[0] + ri - 1;
                            addRect({ row: [rr, rr], column: rect.column, sheetIndex: rect.sheetIndex });
                        } else {
                            addRect(rect);
                        }
                    }
                    maskSpan(hCall);
                }
                for (const vCall of calls.VLOOKUP) {
                    if (!vCall.args || vCall.args.length < 3) continue;
                    const [lookup, table, colNum, range_lookup] = vCall.args;
                    addExpr(lookup);
                    addExpr(colNum);
                    addExpr(range_lookup);
                    const exact = p._isFalseyExact(range_lookup) || range_lookup == null;
                    const rect = rgCached(table, T.index);
                    if (rect) {
                        addRect({ row: rect.row, column: [rect.column[0], rect.column[0]], sheetIndex: rect.sheetIndex });
                        const ci = p._parseIntIfLiteral(colNum);
                        if (exact && Number.isFinite(ci)) {
                            const cc = rect.column[0] + ci - 1;
                            addRect({ row: rect.row, column: [cc, cc], sheetIndex: rect.sheetIndex });
                        } else {
                            addRect(rect);
                        }
                    }
                    maskSpan(vCall);
                }
                for (const xlk of calls.XLOOKUP) {
                    if (!xlk.args || xlk.args.length < 3) continue;
                    const [lookup_value, lookup, ret] = xlk.args;
                    addExpr(lookup_value);
                    addRect(rgCached(lookup, T.index)) ;
                    addRect(rgCached(ret, T.index));
                    if (!rgCached(lookup, T.index)) addExpr(lookup);
                    if (!rgCached(ret, T.index)) addExpr(ret);
                    for (let _xi = 3; _xi < xlk.args.length; _xi++) addExpr(xlk.args[_xi]);
                    maskSpan(xlk);
                }
                for (const idx of calls.INDEX) {
                    if (!idx.args || idx.args.length < 1) continue;
                    const [array, rn, cn] = idx.args;
                    const rect = rgCached(array, T.index);
                    if (!rect) continue;
                    const r = p._parseIntIfLiteral(rn);
                    const c = p._parseIntIfLiteral(cn);
                    addExpr(rn);
                    addExpr(cn);
                    for (let _ii = 3; _ii < idx.args.length; _ii++) addExpr(idx.args[_ii]);
                    // row/column 0 means "the whole column/row", so only narrow for >= 1
                    if (Number.isFinite(r) && Number.isFinite(c) && r >= 1 && c >= 1) {
                        addRect({
                            row: [rect.row[0] + r - 1, rect.row[0] + r - 1],
                            column: [rect.column[0] + c - 1, rect.column[0] + c - 1],
                            sheetIndex: rect.sheetIndex
                        });
                    } else {
                        addRect(rect);
                    }
                    maskSpan(idx);
                }
                for (const mt of calls.MATCH) {
                    if (!mt.args || mt.args.length < 2) continue;
                    addExpr(mt.args[0]);
                    addRect(rgCached(mt.args[1], T.index));
                    if (!rgCached(mt.args[1], T.index)) addExpr(mt.args[1]);
                    addExpr(mt.args[2]);
                    maskSpan(mt);
                }
                for (const sif of calls.SUMIF) {
                    const [cr, , sr] = sif.args || [];
                    addRect(rgCached(cr, T.index));
                    addRect(rgCached(sr || cr, T.index), true);
                }
                for (const sifs of calls.SUMIFS) {
                    const [sum, ...rest] = sifs.args || [];
                    addRect(rgCached(sum, T.index), true);
                    for (let i = 0; i < rest.length; i += 2)
                        addRect(rgCached(rest[i], T.index));
                }
                for (const sp of calls.SUMPRODUCT) {
                    for (const a of sp.args || [])
                        addExpr(a);
                    maskSpan(sp);
                }
                for (const off of calls.OFFSET) {
                    if (!off.args || off.args.length < 3) continue;
                    const [ref, r, c, h, w] = off.args;
                    const base = rgCached(ref, T.index);
                    if (!base) continue;
                    const rr = p._parseIntIfLiteral(r);
                    const cc = p._parseIntIfLiteral(c);
                    const hh = p._parseIntIfLiteral(h);
                    const ww = p._parseIntIfLiteral(w);
                    addExpr(r);
                    addExpr(c);
                    addExpr(h);
                    addExpr(w);
                    if (Number.isFinite(rr) && Number.isFinite(cc)) {
                        addRect({
                            row: [base.row[0] + rr, base.row[0] + rr + (hh || base.row[1] - base.row[0])],
                            column: [base.column[0] + cc, base.column[0] + cc + (ww || base.column[1] - base.column[0])],
                            sheetIndex: base.sheetIndex
                        });
                    } else {
                        addRect(base);
                    }
                    maskSpan(off);
                }
                for (const ind of calls.INDIRECT) {
                    if (!ind.args || ind.args.length < 1) continue;
                    const t = ('' + ind.args[0]).trim();
                    const m = t.match(/^"(.*)"$/);
                    if (m && m[1]) {
                        addRect(rgCached(m[1], T.index));
                        maskSpan(ind);
                    }
                }
                const tokens = p._depTokens(masked);
                for (const tk of tokens) {
                    const t = tk.trim();
                    if (!t) continue;
                    const rg = rgCached(t, T.index);
                    if (rg) addRect(rg);
                }
                return depRanges;
            },
            p._isVolatileIndirect = function (R) {
                const _pc = p._depParseCalls(R);
                if (_pc.volatileIndirect) return true;
                if (_pc.calls && _pc.calls.OFFSET) {
                    for (const off of _pc.calls.OFFSET) {
                        for (let _oi = 1; _oi < off.args.length && _oi < 5; _oi++) {
                            if (off.args[_oi] !== '' && p._parseIntIfLiteral(off.args[_oi]) == null) return true;
                        }
                    }
                }
                if (/\b(?:NOW|TODAY|RAND|RANDBETWEEN|RANDARRAY|UNIQUE|SORT|SORTBY|FILTER|SEQUENCE|CELL|INFO)\s*\(/i.test(R)) return true;
                return false;
            },
            p._dependencyEnsureState = function () {
                if (!this._formulaDependencyIndex) {
                    this._formulaDependencyIndex = {
                        initialized: false,
                        valid: false,
                        version: 0,
                        signature: null,
                        dependencies: {},
                        dependentsBySheet: {},
                        dependentsRowIndex: {},
                        volatileNodesBySheet: {},
                        dirtyCells: new Set(),
                        formulaCount: 0,
                        refKeyCount: 0,
                        disabled: false,
                        disabledReason: null,
                        invalidReason: null,
                        stats: { builds: 0, reconciles: 0, invalidations: 0, hits: 0, fallbacks: 0 }
                    };
                }
                return this._formulaDependencyIndex;
            },
            p._dependencyIndexEnabled = function () {
                if (!(settings && settings.enableDependencyIndexOptimization !== false)) return false;
                const idx = this._formulaDependencyIndex;
                if (idx && idx.disabled) return false;
                return true;
            },
            p._dependencyDisable = function (reason) {
                const idx = this._dependencyEnsureState();
                idx.valid = false;
                idx.initialized = false;
                idx.disabled = true;
                idx.disabledReason = reason || 'disabled';
                idx.pendingNew && idx.pendingNew.clear();
                idx.dependencies = {};
                idx.dependentsBySheet = {};
                idx.dependentsRowIndex = {};
                idx.volatileNodesBySheet = {};
                idx.dirtyCells.clear();
                idx.refKeyCount = 0;
                idx.stats.invalidations++;
                p._depIndexPrimed = false;
            },
            p._dependencyCalcSignature = function () {
                const sheets = getAllSheets() || [];
                let sig = sheets.length + '|';
                for (let i = 0; i < sheets.length; i++) {
                    const sh = sheets[i];
                    sig += (sh.index || '') + ':' + (sh.data ? sh.data.length : 0) + ':' + (Array.isArray(sh.calcChain) ? sh.calcChain.length : 0) + ':' + (Array.isArray(sh.dynamicArray_compute) ? sh.dynamicArray_compute.length : 0) + ';';
                }
                return sig;
            },
            // Wraps a calcChain push/splice the engine itself performs for cell (r, c, index).
            // If the dependency index was in sync before the change, the cell is queued for
            // an incremental patch and the signature is re-stamped, so adding or removing a
            // formula no longer throws the whole index away. Any change made elsewhere
            // still shows up as a signature mismatch and forces a full rebuild.
            p._depChainEdit = function (r, c, index, isAdd, mutate) {
                let idx = null, inSync = false;
                try {
                    idx = this._formulaDependencyIndex;
                    inSync = !!(idx && idx.valid && idx.initialized && !idx.disabled && this._dependencyIndexEnabled() && idx.signature === this._dependencyCalcSignature());
                } catch (err) { inSync = false; }
                mutate();
                if (!inSync) return;
                try {
                    const key = "r" + r + "c" + c + "i" + index;
                    idx.dirtyCells.add(key);
                    if (isAdd) {
                        // The formula text may not be in the grid yet (it is written by the
                        // caller afterwards). Keep the cell queued until a formula is seen.
                        idx.pendingNew || (idx.pendingNew = new Set());
                        idx.pendingNew.add(key);
                        if (idx.pendingNew.size > 20000) { this._dependencyInvalidate('pending-new-overflow'); return; }
                    }
                    idx.signature = this._dependencyCalcSignature();
                } catch (err) {
                    this._dependencyInvalidate('chain-edit-failed');
                }
            },
            // getcellrange caches "range text -> rectangle" (including how many rows a
            // whole-column reference covers). (custom fix) It was never cleared, so after
            // rows/columns were inserted or deleted, or a sheet was renamed, formulas kept
            // reading the old rectangle.
            p._rangeTextCacheClear = function () {
                this.cellTextToIndexList = {};
            },
            p._dependencyInvalidate = function (reason) {
                this._rangeTextCacheClear();
                const idx = this._dependencyEnsureState();
                idx.valid = false;
                idx.invalidReason = reason || 'invalidate';
                idx.stats.invalidations++;
                idx.dirtyCells.clear();
                idx.pendingNew && idx.pendingNew.clear();
                idx.dependencies = {};
                idx.dependentsBySheet = {};
                idx.dependentsRowIndex = {};
                idx.volatileNodesBySheet = {};
                idx.refKeyCount = 0;
                p._depIndexPrimed = false;
            },
            p._dependencyMarkDirty = function (r, c, index) {
                if (r == null || c == null) return;
                const idx = this._dependencyEnsureState();
                if (idx.disabled) return;
                if (idx.valid === false && idx.initialized) return;
                idx.dirtyCells.add("r" + r + "c" + c + "i" + (index == null ? store.currentSheetIndex : index));
            },
            p._depRangeId = function (rg) {
                return rg.si + '|' + rg.r0 + '_' + rg.r1 + '|' + rg.c0 + '_' + rg.c1;
            },
            p._depRangeContains = function (rg, r, c, si) {
                return String(rg.si) === String(si) && r >= rg.r0 && r <= rg.r1 && c >= rg.c0 && c <= rg.c1;
            },
            // Row lookup for "which range entries contain cell (r, c)?" (custom).
            // Per sheet: a segment tree over rows (2^20, Excel's row limit) keyed per column.
            // A range is stored on O(log rows) tree nodes per column instead of once per
            // row it covers, and a lookup walks one leaf-to-root path. Ranges wider than
            // _DEP_SEG_WIDE columns (or outside the tree) go to a small linear list.
            p._DEP_SEG_SIZE = 1048576,
            p._DEP_SEG_WIDE = 64,
            p._depSegAdd = function (segIndex, entry) {
                const si = String(entry.si);
                let sh = segIndex[si];
                sh || (sh = segIndex[si] = { nodes: new Map(), wide: [] });
                const SIZE = this._DEP_SEG_SIZE;
                const r0 = entry.r0, r1 = entry.r1, c0 = entry.c0, c1 = entry.c1;
                if (!(Number.isInteger(r0) && Number.isInteger(r1) && Number.isInteger(c0) && Number.isInteger(c1)) || r0 < 0 || r1 >= SIZE || r1 < r0 || c0 < 0 || c1 - c0 + 1 > this._DEP_SEG_WIDE) {
                    sh.wide.push(entry);
                    return;
                }
                const ids = [];
                let l = r0 + SIZE, r = r1 + SIZE + 1;
                while (l < r) {
                    if (l & 1) ids.push(l++);
                    if (r & 1) ids.push(--r);
                    l >>= 1;
                    r >>= 1;
                }
                for (let c = c0; c <= c1; c++) {
                    const base = c * 2097152;
                    for (let i = 0; i < ids.length; i++) {
                        const k = base + ids[i];
                        const arr = sh.nodes.get(k);
                        arr ? arr.push(entry) : sh.nodes.set(k, [entry]);
                    }
                }
            },
            p._depSegQuery = function (sh, r, c, out) {
                if (Number.isInteger(r) && Number.isInteger(c) && r >= 0 && r < this._DEP_SEG_SIZE && c >= 0) {
                    const base = c * 2097152;
                    for (let id = r + this._DEP_SEG_SIZE; id >= 1; id >>= 1) {
                        const arr = sh.nodes.get(base + id);
                        if (arr === undefined) continue;
                        for (let i = 0; i < arr.length; i++) {
                            const nks = arr[i].nodeKeys;
                            if (nks.size > 0) for (const nk of nks) out.add(nk);
                        }
                    }
                }
                const wide = sh.wide;
                for (let i = 0; i < wide.length; i++) {
                    const e = wide[i];
                    if (r >= e.r0 && r <= e.r1 && c >= e.c0 && c <= e.c1 && e.nodeKeys.size > 0) for (const nk of e.nodeKeys) out.add(nk);
                }
            },
            p._depDependentsOfCell = function (idx, r, c, si, out) {
                const _si = String(si);
                const _dbg = (settings && settings.debugDependencyIndex === true) ? p._depEvalProfile : null;
                const _t0s = (_dbg && typeof performance !== 'undefined') ? performance.now() : 0;
                const ri = idx.dependentsRowIndex && idx.dependentsRowIndex[_si];
                if (ri && ri.nodes) {
                    this._depSegQuery(ri, r, c, out);
                } else {
                    const sheet = idx.dependentsBySheet[_si];
                    if (sheet) {
                        for (const id in sheet) {
                            const entry = sheet[id];
                            if (r >= entry.r0 && r <= entry.r1 && c >= entry.c0 && c <= entry.c1) {
                                for (const nk of entry.nodeKeys) out.add(nk);
                            }
                        }
                    }
                }
                if (_dbg && typeof performance !== 'undefined') {
                    _dbg.depScanMs += (performance.now() - _t0s);
                    _dbg.depScanCalls++;
                }
            },
            p._dependencyEnsureSheetGrid = function (ref, sheetIndex) {
                try {
                    let targetIndex = sheetIndex;
                    const txt = (ref || '').trim();
                    if (txt.indexOf('!') > -1) {
                        let name = txt.split('!')[0].replace(/\\'/g, "'").replace(/''/g, "'");
                        if (name.substr(0, 1) === "'" && name.substr(name.length - 1, 1) === "'") name = name.substring(1, name.length - 1);
                        const sh = (getAllSheets() || []).find(s => s.name === name);
                        if (!sh) return;
                        targetIndex = sh.index;
                    }
                    const target = (getAllSheets() || []).find(s => String(s.index) === String(targetIndex));
                    if (!target) return;
                    if (target.data && target.data.length) return;
                    const savedAF = settings.autoFormatw, savedAcc = settings.accuracy;
                    const built = (typeof sheetManage.buildGridData === "function") ? sheetManage.buildGridData(target) : this.buildGridData(target);
                    settings.autoFormatw = savedAF, settings.accuracy = savedAcc;
                    target.data = built;
                    if (target.load == null || target.load === "0") target.load = "1";
                } catch (e) { }
            },
            p._dependencyCaches = function () {
                const sheets = getAllSheets() || [];
                const sheetMap = {};
                for (let i = 0; i < sheets.length; i++) {
                    const sh = sheets[i];
                    sheetMap[sh.index] = (sh.data && sh.data.length) ? sh.data.length - 1 : (sh.row != null ? sh.row - 1 : 0);
                }
                const _rgCache = new Map();
                const rgCached = (txt, sheetIndex) => {
                    const key = sheetIndex + '|' + (txt || '').trim();
                    if (_rgCache.has(key)) return _rgCache.get(key);
                    this._dependencyEnsureSheetGrid((txt || '').trim(), sheetIndex);
                    const rect = this.getcellusedrange((txt || '').trim(), sheetIndex);
                    if (rect && rect.sheetIndex != null) {
                        const sh = (getAllSheets() || []).find(s => String(s.index) === String(rect.sheetIndex));
                        if (sh && sh.data && sh.data.length) sheetMap[sh.index] = sh.data.length - 1;
                    }
                    _rgCache.set(key, rect);
                    return rect;
                };
                const rangeForRect = (R) => {
                    if (!R || R.sheetIndex == null || R.row == null || R.column == null) return null;
                    const maxRow = sheetMap[R.sheetIndex] ?? R.row[1];
                    const rawR1 = Number.isFinite(R.row[1]) ? R.row[1] : maxRow;
                    const aRow = rawR1 > maxRow ? maxRow : rawR1;
                    if (!(aRow >= R.row[0])) return null;
                    const rg = { si: R.sheetIndex, r0: R.row[0], r1: aRow, c0: R.column[0], c1: R.column[1] };
                    rg.id = p._depRangeId(rg);
                    return rg;
                };
                return { rgCached: rgCached, rangeForRect: rangeForRect };
            },
            p._dependencyFormulaFor = function (r, c, index) {
                const liveCell = getCellObject(r, c, index);
                if (liveCell != null) return liveCell.f || null;
                // (custom fix) celldata is the snapshot from load time: only use it for a sheet
                // whose grid has not been built yet. Otherwise an emptied cell that had a formula
                // when the file was loaded was treated as a formula again (and written back).
                const sh = sheetManage.getSheetByIndex(index);
                if (sh && Array.isArray(sh.data) && sh.data.length) return null;
                return sh?.celldata?.find(x => x?.r === r && x?.c === c)?.v?.f || null;
            },
            p._dependencyBuild = function () {
                try {
                    const _bpOn = !!((settings && settings.debugDependencyIndex === true) && typeof performance !== 'undefined');
                    const _bp0 = _bpOn ? performance.now() : 0;
                    const idx = this._dependencyEnsureState();
                    const deps = {};
                    const dependentsBySheet = {};
                    const vol = {};
                    const sheets = getAllSheets() || [];
                    for (let _si = 0; _si < sheets.length; _si++) {
                        const _sh = sheets[_si];
                        if (_sh && (!_sh.data || !_sh.data.length)) {
                            this._dependencyEnsureSheetGrid(_sh.name + '!A1', _sh.index);
                        }
                    }
                    const _bpGrid = _bpOn ? performance.now() : 0;
                    const caches = this._dependencyCaches();
                    const maxRefKeys = (settings && Number.isFinite(settings.dependencyIndexMaxRefKeys)) ? settings.dependencyIndexMaxRefKeys : 20000000;
                    // (custom) Reuse of "formula text -> referenced ranges" between rebuilds. A
                    // rebuild after a row/column change used to re-analyse every formula of the
                    // workbook. The ranges of a formula only depend on its text, its own sheet,
                    // and the size of the sheets it mentions, so entries whose sheets kept
                    // their size are reused. Renaming, adding or removing a sheet drops all.
                    const dims = {}, nameToIndex = new Map();
                    let namesKey = '';
                    for (let _si = 0; _si < sheets.length; _si++) {
                        const _sh = sheets[_si];
                        dims[String(_sh.index)] = (_sh.data ? _sh.data.length : 0) + 'x' + (_sh.data && _sh.data[0] ? _sh.data[0].length : 0);
                        nameToIndex.set(_sh.name, String(_sh.index));
                        namesKey += _sh.index + '\u0001' + _sh.name + '\u0002';
                    }
                    let rangeCache = this._refRangeCache;
                    if (!rangeCache || rangeCache.namesKey !== namesKey || rangeCache.map.size > 400000) rangeCache = this._refRangeCache = { namesKey: namesKey, map: new Map() };
                    const sheetRefRe = /(?:'((?:[^']|'')+)'|([A-Za-z0-9_.]+))!/g;
                    let count = 0;
                    let refKeyTotal = 0;
                    let _bpFormula = 0, _bpReplace = 0, _bpCollect = 0, _bpVolatile = 0, _bpNodes = 0;
                    for (let i = 0; i < sheets.length; i++) {
                        const sheet = sheets[i];
                        const chain = Array.isArray(sheet.calcChain) ? sheet.calcChain : [];
                        const dac = Array.isArray(sheet.dynamicArray_compute) ? sheet.dynamicArray_compute : [];
                        const entries = chain.concat(dac);
                        for (let j = 0; j < entries.length; j++) {
                            let entry = entries[j];
                            if (typeof entry === 'string') {
                                try { entry = JSON.parse(entry); } catch (e) { continue; }
                            }
                            if (!entry || entry.r == null || entry.c == null || entry.index == null) continue;
                            const r = entry.r, c = entry.c, index = entry.index;
                            const key = "r" + r + "c" + c + "i" + index;
                            if (deps[key]) continue;
                            const _t0f = _bpOn ? performance.now() : 0;
                            const R = this._dependencyFormulaFor(r, c, index);
                            if (!R) continue;
                            _bpFormula += _bpOn ? (performance.now() - _t0f) : 0;
                            const _t0r = _bpOn ? performance.now() : 0;
                            const replaced = this._replaceQuotedCellWithValue(R, index);
                            _bpReplace += _bpOn ? (performance.now() - _t0r) : 0;
                            const _t0c = _bpOn ? performance.now() : 0;
                            let refRanges, volatile;
                            const _ck = index + '\u0001' + replaced;
                            const _hit = rangeCache.map.get(_ck);
                            let _reuse = _hit !== undefined;
                            if (_reuse) for (let _d = 0; _d < _hit.dims.length; _d++) if (dims[_hit.dims[_d][0]] !== _hit.dims[_d][1]) { _reuse = false; break; }
                            if (_reuse) {
                                refRanges = _hit.ranges;
                                volatile = _hit.volatile;
                            } else {
                                refRanges = this._collectRefRangesForNode(replaced, { r: r, c: c, index: index }, caches.rgCached, caches.rangeForRect);
                                volatile = this._isVolatileIndirect(replaced);
                                // SUMIF/SUMIFS leave the formula's own cell out of the range, so
                                // their result also depends on where the formula sits: not shared
                                if (!/SUMIFS?\s*\(/i.test(replaced)) {
                                    const _ds = new Map();
                                    let _known = true;
                                    _ds.set(String(index), dims[String(index)]);
                                    if (replaced.indexOf('!') > -1) {
                                        sheetRefRe.lastIndex = 0;
                                        let _m;
                                        while ((_m = sheetRefRe.exec(replaced)) !== null) {
                                            const _nm = _m[1] !== undefined ? _m[1].replace(/''/g, "'") : _m[2];
                                            const _ix = nameToIndex.get(_nm);
                                            if (_ix === undefined) { _known = false; break; }
                                            _ds.set(_ix, dims[_ix]);
                                        }
                                    }
                                    for (const rg of refRanges) _ds.set(String(rg.si), dims[String(rg.si)]);
                                    _known && rangeCache.map.set(_ck, { ranges: refRanges, volatile: volatile, dims: Array.from(_ds) });
                                }
                            }
                            _bpCollect += _bpOn ? (performance.now() - _t0c) : 0;
                            const _t0n = _bpOn ? performance.now() : 0;
                            deps[key] = { r: r, c: c, index: index, formula: R, refRanges: refRanges, volatile: volatile };
                            for (const rg of refRanges) {
                                const si = String(rg.si);
                                if (!dependentsBySheet[si]) dependentsBySheet[si] = {};
                                if (!dependentsBySheet[si][rg.id]) dependentsBySheet[si][rg.id] = { r0: rg.r0, r1: rg.r1, c0: rg.c0, c1: rg.c1, si: rg.si, nodeKeys: new Set() };
                                dependentsBySheet[si][rg.id].nodeKeys.add(key);
                            }
                            if (volatile) {
                                if (!vol[index]) vol[index] = new Set();
                                vol[index].add(key);
                            }
                            _bpNodes += _bpOn ? (performance.now() - _t0n) : 0;
                            count++;
                            refKeyTotal += refRanges.size;
                            if (refKeyTotal > maxRefKeys) {
                                this._dependencyDisable('refkey-budget-exceeded');
                                return false;
                            }
                        }
                    }
                    idx.dependencies = deps;
                    idx.dependentsBySheet = dependentsBySheet;
                    idx.volatileNodesBySheet = vol;
                    // Build a row-indexed lookup for fast dependent resolution.
                    // rowIndex[si][row] = array of { c0, c1, nodeKeys } entries
                    // that cover that row. This converts _depDependentsOfCell from
                    // O(N) linear scan to O(K) where K is entries on that row.
                    const rowIndex = {};
                    for (const si in dependentsBySheet) {
                        const sheetEntries = dependentsBySheet[si];
                        for (const id in sheetEntries) this._depSegAdd(rowIndex, sheetEntries[id]);
                    }
                    idx.dependentsRowIndex = rowIndex;
                    idx.dirtyCells.clear();
                    idx.pendingNew && idx.pendingNew.clear();
                    idx.formulaCount = count;
                    idx.refKeyCount = refKeyTotal;
                    idx.valid = true;
                    idx.initialized = true;
                    idx.invalidReason = null;
                    idx.version++;
                    idx.signature = this._dependencyCalcSignature();
                    idx.stats.builds++;
                    window.__depBuildCount = (window.__depBuildCount || 0) + 1;
                    window.__depBuildLast = { formulaCount: count, version: idx.version, reason: idx.invalidReason || 'initial' };
                    idx.profile = {
                        total: Math.round(_bpOn ? (performance.now() - _bp0) : 0),
                        ensureGrids: Math.round(_bpGrid - _bp0),
                        formulaLookup: Math.round(_bpFormula),
                        replaceQuoted: Math.round(_bpReplace),
                        collectRefs: Math.round(_bpCollect),
                        volatileCheck: Math.round(_bpVolatile),
                        nodeBookkeeping: Math.round(_bpNodes),
                        cells: count
                    };
                    if (settings && settings.debugDependencyIndex) {
                        window.__dependencyIndexDebug = {
                            disabled: idx.disabled,
                            disabledReason: idx.disabledReason,
                            refKeyCount: idx.refKeyCount,
                            stats: idx.stats,
                            profile: idx.profile,
                            evalProfile: p._depEvalProfile
                        };
                    }
                    return true;
                } catch (err) {
                    if (window.console && console.warn) console.warn('[DependencyIndex] build failed:', err);
                    return false;
                }
            },
            p._dependencyReconcileCell = function (r, c, index, caches) {
                try {
                    const idx = this._dependencyEnsureState();
                    if (!idx.valid) return false;
                    const key = "r" + r + "c" + c + "i" + index;
                    const oldMeta = idx.dependencies[key];
                    const R = this._dependencyFormulaFor(r, c, index);
                    const detachRanges = (meta) => {
                        if (!meta || !meta.refRanges) return;
                        for (const rg of meta.refRanges) {
                            const si = String(rg.si);
                            const entry = idx.dependentsBySheet[si] && idx.dependentsBySheet[si][rg.id];
                            if (entry) {
                                // emptied entries stay registered so they are reused, not duplicated
                                entry.nodeKeys.delete(key);
                            }
                        }
                    };
                    if (idx.pendingNew && idx.pendingNew.has(key)) {
                        if (R) idx.pendingNew.delete(key);
                        else idx.dirtyCells.add(key);
                    }
                    if (!R) {
                        if (oldMeta) {
                            detachRanges(oldMeta);
                            if (oldMeta.volatile && idx.volatileNodesBySheet[index]) {
                                idx.volatileNodesBySheet[index].delete(key);
                                if (idx.volatileNodesBySheet[index].size === 0) delete idx.volatileNodesBySheet[index];
                            }
                            delete idx.dependencies[key];
                            idx.refKeyCount = Math.max(0, idx.refKeyCount - oldMeta.refRanges.size);
                            idx.stats.reconciles++;
                        }
                        return true;
                    }
                    if (oldMeta && oldMeta.formula === R) return true;
                    if (!caches) caches = this._dependencyCaches();
                    const replaced = this._replaceQuotedCellWithValue(R, index);
                    const refRanges = this._collectRefRangesForNode(replaced, { r: r, c: c, index: index }, caches.rgCached, caches.rangeForRect);
                    const volatile = this._isVolatileIndirect(replaced);
                    const delta = refRanges.size - (oldMeta ? oldMeta.refRanges.size : 0);
                    const maxRefKeys = (settings && Number.isFinite(settings.dependencyIndexMaxRefKeys)) ? settings.dependencyIndexMaxRefKeys : 20000000;
                    if (idx.refKeyCount + delta > maxRefKeys) {
                        this._dependencyDisable('refkey-budget-exceeded');
                        return false;
                    }
                    if (oldMeta) detachRanges(oldMeta);
                    if (oldMeta && oldMeta.volatile && idx.volatileNodesBySheet[index]) {
                        idx.volatileNodesBySheet[index].delete(key);
                        if (idx.volatileNodesBySheet[index].size === 0) delete idx.volatileNodesBySheet[index];
                    }
                    const meta = { r: r, c: c, index: index, formula: R, refRanges: refRanges, volatile: volatile };
                    idx.dependencies[key] = meta;
                    for (const rg of refRanges) {
                        const si = String(rg.si);
                        if (!idx.dependentsBySheet[si]) idx.dependentsBySheet[si] = {};
                        if (!idx.dependentsBySheet[si][rg.id]) {
                            const _entry = idx.dependentsBySheet[si][rg.id] = { r0: rg.r0, r1: rg.r1, c0: rg.c0, c1: rg.c1, si: rg.si, nodeKeys: new Set() };
                            this._depSegAdd(idx.dependentsRowIndex, _entry);
                        }
                        idx.dependentsBySheet[si][rg.id].nodeKeys.add(key);
                    }
                    if (volatile) {
                        if (!idx.volatileNodesBySheet[index]) idx.volatileNodesBySheet[index] = new Set();
                        idx.volatileNodesBySheet[index].add(key);
                    }
                    idx.refKeyCount += delta;
                    idx.stats.reconciles++;
                    return true;
                } catch (err) {
                    if (window.console && console.warn) console.warn('[DependencyIndex] reconcile failed for r' + r + 'c' + c + 'i' + index + ':', err);
                    return false;
                }
            },
            p._dependencyReconcileAllDirty = function (caches) {
                const idx = this._dependencyEnsureState();
                if (!idx.valid) return;
                const keys = Array.from(idx.dirtyCells);
                idx.dirtyCells.clear();
                for (let i = 0; i < keys.length; i++) {
                    const m = /^r(\d+)c(\d+)i(.+)$/.exec(keys[i]);
                    if (!m) continue;
                    this._dependencyReconcileCell(parseInt(m[1], 10), parseInt(m[2], 10), m[3], caches);
                }
            },
            // (custom) Called at the end of workbook load. Building the index is not needed to
            // show the sheet, so it is done when the browser is idle shortly afterwards. If
            // the user edits first, the index is simply built by that edit.
            p._dependencyWarmUp = function () {
                const self = this;
                const run = function () {
                    try { self._dependencyIndexEnabled() && self._dependencyGet(); } catch (err) { }
                };
                if (typeof requestIdleCallback == "function") requestIdleCallback(run, { timeout: 2000 });
                else setTimeout(run, 300);
            },
            p._dependencyGet = function () {
                if (!this._dependencyIndexEnabled()) return null;
                const idx = this._dependencyEnsureState();
                const sig = this._dependencyCalcSignature();
                if (idx.initialized && idx.signature !== sig) {
                    window.__depSigMismatch = (window.__depSigMismatch || 0) + 1;
                    window.__depSigMismatchLast = { old: idx.signature, new: sig };
                    this._dependencyInvalidate('signature-change');
                }
                if (!idx.valid) {
                    const ok = this._dependencyBuild();
                    if (!ok) return null;
                }
                return idx;
            },
            // Reference impact set: full rebuild from calcChain using the shared
            // extractor (used only when validateDependencyIndex is enabled).
            p._dependencyReferenceImpacted = function (execSet, opts) {
                try {
                    const sheets = getAllSheets() || [];
                    const caches = this._dependencyCaches();
                    const nodes = {};
                    const refToChildren = {};
                    for (let i = 0; i < sheets.length; i++) {
                        const sheet = sheets[i];
                        const chain = Array.isArray(sheet.calcChain) ? sheet.calcChain : [];
                        for (let j = 0; j < chain.length; j++) {
                            let entry = chain[j];
                            if (typeof entry === 'string') {
                                try { entry = JSON.parse(entry); } catch (e) { continue; }
                            }
                            if (!entry || entry.r == null || entry.c == null || entry.index == null) continue;
                            const nodeKey = "r" + entry.r + "c" + entry.c + "i" + entry.index;
                            if (nodes[nodeKey]) continue;
                            const R = this._dependencyFormulaFor(entry.r, entry.c, entry.index);
                            if (!R) continue;
                            const replaced = this._replaceQuotedCellWithValue(R, entry.index);
                            const refRanges = this._collectRefRangesForNode(replaced, { r: entry.r, c: entry.c, index: entry.index }, caches.rgCached, caches.rangeForRect);
                            const refKeys = new Set();
                            for (const rg of refRanges) {
                                for (let rr = rg.r0; rr <= rg.r1; rr++) {
                                    for (let cc = rg.c0; cc <= rg.c1; cc++) {
                                        refKeys.add("r" + rr + "c" + cc + "i" + rg.si);
                                    }
                                }
                            }
                            const node = nodes[nodeKey] = { key: nodeKey, refKeys: refKeys, parents: {}, children: {} };
                            for (const k of refKeys) {
                                if (!refToChildren[k]) refToChildren[k] = new Set();
                                refToChildren[k].add(nodeKey);
                            }
                        }
                    }
                    for (const nodeKey of Object.keys(nodes)) {
                        const node = nodes[nodeKey];
                        for (const refKey of node.refKeys) {
                            if (nodes[refKey]) {
                                node.parents[refKey] = 1;
                                nodes[refKey].children[nodeKey] = 1;
                            }
                        }
                    }
                    const impacted = new Set();
                    const queue = [];
                    const execKeys = Object.keys(execSet);
                    for (let i = 0; i < execKeys.length; i++) {
                        const changedKey = execKeys[i];
                        if (!changedKey || changedKey.indexOf('i') < 0) continue;
                        const directChildren = refToChildren[changedKey];
                        if (directChildren) for (const childKey of directChildren) {
                            if (!impacted.has(childKey)) { impacted.add(childKey); queue.push(childKey); }
                        }
                        if (nodes[changedKey] && !impacted.has(changedKey)) { impacted.add(changedKey); queue.push(changedKey); }
                    }
                    while (queue.length > 0) {
                        const k = queue.pop();
                        const nnode = nodes[k];
                        if (!nnode) continue;
                        const childKeys = Object.keys(nnode.children || {});
                        for (let ci = 0; ci < childKeys.length; ci++) {
                            const ck = childKeys[ci];
                            if (!impacted.has(ck)) { impacted.add(ck); queue.push(ck); }
                        }
                    }
                    return impacted;
                } catch (err) {
                    return null;
                }
            },
            p._dependencyTryBuildGraph = function (execSet, opts) {
                opts = opts || {};
                try {
                    const idx = this._dependencyGet();
                    if (!idx) return null;
                    const execKeys = Object.keys(execSet);
                    let caches = null;
                    for (let i = 0; i < execKeys.length; i++) {
                        const m = /^r(\d+)c(\d+)i(.+)$/.exec(execKeys[i] || '');
                        if (!m) continue;
                        if (!caches) caches = this._dependencyCaches();
                        this._dependencyReconcileCell(parseInt(m[1], 10), parseInt(m[2], 10), m[3], caches);
                    }
                    this._dependencyReconcileAllDirty(caches);
                    if (!idx.valid) return null;

                    const nodes = {};
                    const refToChildren = {};
                    const volatileNodesBySheet = {};
                    const impacted = new Set();
                    const queue = [];
                    const addImpacted = (k) => {
                        if (!impacted.has(k)) { impacted.add(k); queue.push(k); }
                    };

                    const seeds = new Set();
                    if (opts.all) {
                        for (const dk in idx.dependencies) impacted.add(dk);
                    }
                    for (let i = 0; !opts.all && i < execKeys.length; i++) {
                        const changedKey = execKeys[i];
                        if (!changedKey || changedKey.indexOf('i') < 0) continue;
                        const cm = /^r(\d+)c(\d+)i(.+)$/.exec(changedKey);
                        if (cm) this._depDependentsOfCell(idx, parseInt(cm[1], 10), parseInt(cm[2], 10), cm[3], seeds);
                        if (idx.dependencies[changedKey]) seeds.add(changedKey);
                        const si = changedKey.substring(changedKey.indexOf('i') + 1);
                        const volSet = idx.volatileNodesBySheet[si];
                        if (volSet) for (const vk of volSet) seeds.add(vk);
                    }
                    for (const sk of seeds) addImpacted(sk);
                    // dependents are added straight into the impacted set; the position of a
                    // formula comes from its index entry instead of re-parsing its key
                    const sink = { add: addImpacted };
                    while (queue.length > 0) {
                        const k = queue.pop();
                        const mk = idx.dependencies[k];
                        if (mk) {
                            this._depDependentsOfCell(idx, mk.r, mk.c, mk.index, sink);
                            continue;
                        }
                        const km = /^r(\d+)c(\d+)i(.+)$/.exec(k);
                        if (!km) continue;
                        this._depDependentsOfCell(idx, parseInt(km[1], 10), parseInt(km[2], 10), km[3], sink);
                    }

                    if (impacted.size === 0) {
                        if (opts.recomputeAllOnEmpty) return null;
                        return { nodes: nodes, refToChildren: refToChildren, volatileNodesBySheet: volatileNodesBySheet, impacted: impacted };
                    }

                    for (const k of impacted) {
                        let meta = idx.dependencies[k];
                        if (!meta) continue;
                        let R = this._dependencyFormulaFor(meta.r, meta.c, meta.index);
                        if (!R) continue;
                        if (R !== meta.formula) {
                            this._dependencyReconcileCell(meta.r, meta.c, meta.index);
                            meta = idx.dependencies[k];
                            if (!meta) continue;
                            seeds.add(k);   // its formula changed: always evaluate
                        }
                        const replaced = this._replaceQuotedCellWithValue(R, meta.index);
                        const node = nodes[k] = {
                            key: k,
                            r: meta.r,
                            c: meta.c,
                            index: meta.index,
                            calc_funcStr: replaced,
                            parents: {},
                            children: {},
                            refRanges: meta.refRanges,
                            color: 'w',
                            volatile: meta.volatile === true,
                            cellAddress: this.getExcelAddr(meta.r, meta.c)
                        };
                        if (meta.volatile) {
                            if (!volatileNodesBySheet[meta.index]) volatileNodesBySheet[meta.index] = new Set();
                            volatileNodesBySheet[meta.index].add(k);
                        }
                    }

                    // Impacted formula cells per sheet and column, rows sorted, so "which impacted
                    // formulas lie inside this range?" only visits the range's own columns.
                    const sheetCols = {};
                    for (const nk of Object.keys(nodes)) {
                        const nd = nodes[nk];
                        const skey = String(nd.index);
                        const cols = sheetCols[skey] || (sheetCols[skey] = new Map());
                        let col = cols.get(nd.c);
                        col || cols.set(nd.c, col = []);
                        col.push({ r: nd.r, k: nk });
                    }
                    for (const skey of Object.keys(sheetCols)) {
                        sheetCols[skey].forEach(col => col.sort((a, b) => a.r - b.r));
                    }
                    const collectColumn = (col, rg, out) => {
                        let lo = 0, hi = col.length;
                        while (lo < hi) {
                            const mid = (lo + hi) >> 1;
                            if (col[mid].r < rg.r0) lo = mid + 1; else hi = mid;
                        }
                        for (let i = lo; i < col.length && col[i].r <= rg.r1; i++) out.push(col[i].k);
                    };
                    const collectContained = (rg, out) => {
                        const cols = sheetCols[String(rg.si)];
                        if (!cols) return;
                        if (rg.c1 - rg.c0 + 1 <= cols.size) {
                            for (let c = rg.c0; c <= rg.c1; c++) {
                                const col = cols.get(c);
                                col !== undefined && collectColumn(col, rg, out);
                            }
                        } else {
                            cols.forEach((col, c) => { c >= rg.c0 && c <= rg.c1 && collectColumn(col, rg, out); });
                        }
                    };
                    // opts.lean (used by the recalculation itself): do not store every edge on
                    // both nodes. The sort asks for a node's parents exactly once, so they are
                    // looked up at that moment instead. Other callers get the full edge maps.
                    const parentKeysOf = (nodeKey) => {
                        const node = nodes[nodeKey];
                        if (!node) return [];
                        const hits = [];
                        for (const rg of node.refRanges) collectContained(rg, hits);
                        if (hits.length < 2) return hits;
                        return Array.from(new Set(hits)).sort();
                    };
                    if (!opts.lean) {
                        for (const nodeKey of Object.keys(nodes)) {
                            const node = nodes[nodeKey];
                            for (const rg of node.refRanges) {
                                const hits = [];
                                collectContained(rg, hits);
                                for (const hk of hits) {
                                    node.parents[hk] = 1;
                                    nodes[hk].children[nodeKey] = 1;
                                }
                            }
                        }
                    }

                    if (opts.validate && settings.validateDependencyIndex === true) {
                        const reference = this._dependencyReferenceImpacted(execSet, opts);
                        if (reference) {
                            let mismatch = false;
                            if (reference.size !== impacted.size) {
                                mismatch = true;
                                console.warn('[DependencyIndex] validation mismatch (size): reference=' + reference.size + ' optimized=' + impacted.size);
                            } else {
                                for (const rk of reference) {
                                    if (!impacted.has(rk)) { mismatch = true; console.warn('[DependencyIndex] validation mismatch (missing): ' + rk); break; }
                                }
                            }
                            if (mismatch) {
                                this._dependencyInvalidate('validation-mismatch');
                                return null;
                            }
                        }
                    }
                    return { nodes: nodes, refToChildren: refToChildren, volatileNodesBySheet: volatileNodesBySheet, impacted: impacted, parentKeysOf: opts.lean ? parentKeysOf : null, seeds: opts.all ? null : seeds };
                } catch (err) {
                    if (window.console && console.warn) console.warn('[DependencyIndex] graph build failed, falling back:', err);
                    return null;
                }
            },
            p._dependencyTryExecute = function (execSet, opts) {
                opts = opts || {};
                if ((settings && settings.debugDependencyIndex === true) && !p._depEvalProfile) p._depEvalProfile = { calls: 0, ms: 0, buildMs: 0, depScanMs: 0, depScanCalls: 0, depScanEntries: 0, reconciles: 0 };
                if (p._depEvalProfile) p._depEvalProfile.calls++;
                const _t0e = (p._depEvalProfile && typeof performance !== 'undefined') ? performance.now() : 0;
                // During the initial load the index is not built yet (it is built
                // via _dependencyGet() right after the forced recalculation pass).
                // Falling back to the base full-scan path there avoids paying the
                // dependent-graph BFS on top of the mandatory first recalculation.
                // (The index is now built on demand by _dependencyTryBuildGraph -> _dependencyGet,
                // so the first pass no longer goes through the per-cell fallback graph.)
                const dataStart = this.groupValuesRefreshData ? this.groupValuesRefreshData.length : 0;
                var _depT0 = performance.now();
                try {
                    const graph = this._dependencyTryBuildGraph(execSet, Object.assign({}, opts, { lean: true }));
                    var _graphMs = performance.now() - _depT0;
                    if (!graph) { if (window.__perfDiag) window.__perfDiag.push({ fn: "_depTryExec", phase: "graphBuild", ms: _graphMs, result: "null" }); return false; }
                    const nodes = graph.nodes;
                    const impacted = graph.impacted;
                    if (impacted.size === 0) { if (!opts.recomputeAllOnEmpty) { this.execFunctionExist = null; if (this._formulaDependencyIndex) this._formulaDependencyIndex.stats.hits++; if (p._depEvalProfile && typeof performance !== 'undefined') p._depEvalProfile.ms += (performance.now() - _t0e); if (window.__perfDiag) window.__perfDiag.push({ fn: "_depTryExec", phase: "graphBuild", ms: _graphMs, impacted: 0, result: "skip-empty" }); return true; } if (window.__perfDiag) window.__perfDiag.push({ fn: "_depTryExec", phase: "graphBuild", ms: _graphMs, impacted: 0 }); return false; }

                    // (custom) Early cut-off. A formula is evaluated when it reads an edited cell
                    // (a "seed"), when it is volatile, or when one of the formulas it reads got a
                    // different value in this pass. If everything it reads came out unchanged, its
                    // own value cannot change, so it and whatever only depends on it are skipped.
                    // A forced recalculation evaluates everything; so does anything after a
                    // circular reference is found. Switch off with
                    //   luckysheet.config.skipUnchangedDependents = false
                    const mustEval = graph.seeds || null;
                    let prune = mustEval !== null && !(settings && settings.skipUnchangedDependents === false) && !(lsState.noPrune > 0);
                    const changed = new Set();
                    let evaluated = 0, skipped = 0, _evalMs = 0;
                    const evalNode = (k, parents) => {
                        const T = nodes[k];
                        if (prune && !T.volatile && !mustEval.has(k)) {
                            let need = false;
                            for (let i = 0; i < parents.length; i++) if (changed.has(parents[i])) { need = true; break; }
                            if (!need) {
                                // a cell that currently shows an error is always given another try
                                const cur = getCellObject(T.r, T.c, T.index);
                                need = cur !== null && typeof cur === "object" && isErrorValue(cur.v);
                            }
                            if (!need) { skipped++; return; }
                        }
                        const _t0 = performance.now();
                        lsState.cellDataCache = null;
                        lsState.vlookupCache = {};
                        lsState.xlookupCache = {};
                        const Rres = this.execfunction(T.calc_funcStr, T.r, T.c, T.index);
                        const _egd = this._egdSet(T.r, T.c, T.index, this._pendingResult(T.r, T.c, T.index, Rres[1], Rres[2]));
                        let isChanged = true;
                        if (prune && Rres[3] == null) {
                            const old = getCellObject(T.r, T.c, T.index);
                            const ov = old !== null && typeof old === "object" ? old.v : old;
                            const nv = _egd.v;
                            isChanged = !(nv === ov) || (nv !== null && typeof nv === "object");
                        }
                        isChanged && changed.add(k);
                        this._passRangeCachePatch(T.r, T.c, T.index, _egd, isChanged ? undefined : false);
                        this.groupValuesRefreshData.push({ r: T.r, c: T.c, v: Rres[1], f: Rres[2], spe: Rres[3], index: T.index });
                        evaluated++;
                        _evalMs += performance.now() - _t0;
                    };
                    const processed = {};
                    const color = {};
                    let cycleDetected = false;
                    const parentsOf = graph.parentKeysOf || ((k) => Object.keys(nodes[k]?.parents || {})
                        .filter(pk => nodes[pk] && impacted.has(pk))
                        .sort());
                    const dfsVisit = (root) => {
                        if (processed[root]) return;
                        const rootColor = color[root] || 'w';
                        if (rootColor === 'g') { cycleDetected = true; prune = false; return; }
                        if (rootColor === 'b') return;
                        color[root] = 'g';
                        const frames = [{ k: root, parents: parentsOf(root), i: 0 }];
                        while (frames.length > 0) {
                            const fr = frames[frames.length - 1];
                            if (fr.i < fr.parents.length) {
                                const pk = fr.parents[fr.i++];
                                if (processed[pk]) continue;
                                const pc = color[pk] || 'w';
                                if (pc === 'g') { cycleDetected = true; prune = false; continue; }
                                if (pc === 'b') continue;
                                color[pk] = 'g';
                                frames.push({ k: pk, parents: parentsOf(pk), i: 0 });
                            } else {
                                // every formula this one reads has been dealt with: its turn
                                color[fr.k] = 'b';
                                processed[fr.k] = 1;
                                evalNode(fr.k, fr.parents);
                                frames.pop();
                            }
                        }
                    };
                    lsState.vlookupCache = {};
                    lsState.xlookupCache = {};
                    this._passRangeCacheBegin();
                    try {
                        for (const k of impacted) {
                            if (nodes[k] && !processed[k]) dfsVisit(k, []);
                        }
                    } finally { this._passRangeCacheEnd(); }
                    var _dfsMs = performance.now() - _depT0 - _graphMs - _evalMs;
                    if (cycleDetected) {
                        console.warn("Calculation cycle detected (DFS).");
                        if (store.cycleErrorElement) $(`#${store.cycleErrorElement}`).css('display', 'block');
                    }
                    lsState.vlookupCache = {};
                    lsState.xlookupCache = {};
                    this.execFunctionExist = null;
                    if (this._formulaDependencyIndex) this._formulaDependencyIndex.stats.hits++;
                    if (window.__perfDiag) window.__perfDiag.push({ fn: "_depTryExec", phase: "done", graphMs: _graphMs, dfsMs: _dfsMs, evalMs: _evalMs, totalMs: performance.now() - _depT0, impacted: impacted.size, ordered: evaluated + skipped, evaluated: evaluated, skipped: skipped });
                    if (p._depEvalProfile && typeof performance !== 'undefined') p._depEvalProfile.ms += (performance.now() - _t0e);
                    return true;
                } catch (err) {
                    if (this.groupValuesRefreshData && this.groupValuesRefreshData.length > dataStart) {
                        this.groupValuesRefreshData.length = dataStart;
                    }
                    if (window.console && console.warn) console.warn('[DependencyIndex] execute failed, falling back:', err);
                    if (p._depEvalProfile && typeof performance !== 'undefined') p._depEvalProfile.ms += (performance.now() - _t0e);
                    return false;
                }
            }
            ;
    }

export { lsInstallDependencyIndex };
