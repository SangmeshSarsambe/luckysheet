import { isRealNumber, isErrorValue } from "../modules/003-Mt.js";

    // Per-pass cache of range reads: shared ranges, range families, lookup hashes, running sums.
    // Custom engine code (not part of the original bundle). Installed onto the formula
    // engine object by src/parts/078-Ht.formula-engine.js. Shares the bundle's scope, so it
    // can use the store (h), config (me) and helpers (Ft, K, zl, B, H, ...) directly.
    function lsInstallPassRangeCache(p) {
            p._passRangeCache = null,
            p._PASS_RANGE_CACHE_MAX_PER_SHEET = 256,
            p._passRangeCacheBegin = function () {
                this._passRangeCache = { byKey: new Map(), bySheet: {}, family: new Map(), familyCount: 0, meta: new WeakMap(), sumPrefix: new Map() };
            },
            p._passRangeCacheEnd = function () {
                this._passRangeCache = null;
            },
            p._passRangeCacheAdd = function (key, si, rows, cols, data, familyKey) {
                const pc = this._passRangeCache;
                if (!pc || key == null) return;
                const list = pc.bySheet[si] || (pc.bySheet[si] = []);
                if (list.length >= this._PASS_RANGE_CACHE_MAX_PER_SHEET) return;
                const en = { r0: rows[0], r1: rows[1], c0: cols[0], c1: cols[1], rowl: rows[1] - rows[0] + 1, coll: cols[1] - cols[0] + 1, data: data, derived: null, si: si };
                list.push(en);
                pc.byKey.set(key, en);
                pc.byData || (pc.byData = new Map());
                pc.byData.set(data, en);
                // the first (patched) member of a family; only entries that are in `list`
                // may serve as one, because only those are kept in sync
                if (familyKey != null && pc.familyCount < this._PASS_RANGE_FAMILY_MAX && !pc.family.has(familyKey)) {
                    pc.family.set(familyKey, en);
                    pc.familyCount++;
                    pc.meta.set(data, { fk: familyKey, r0: rows[0], r1: rows[1] });
                }
            },
            p._PASS_RANGE_FAMILY_MAX = 512,
            // A longer member of a family was read: it becomes the family's entry. An entry
            // that only exists for the family is replaced in place so the patch list does
            // not grow with every extension.
            p._passRangeFamilyExtend = function (familyKey, prev, si, rows, cols, data) {
                const pc = this._passRangeCache;
                if (!pc) return;
                const list = pc.bySheet[si] || (pc.bySheet[si] = []);
                const en = { r0: rows[0], r1: rows[1], c0: cols[0], c1: cols[1], rowl: rows[1] - rows[0] + 1, coll: cols[1] - cols[0] + 1, data: data, derived: null, si: si, famOnly: true, pos: -1 };
                if (prev.famOnly && list[prev.pos] === prev) {
                    en.pos = prev.pos;
                    list[prev.pos] = en;
                } else {
                    en.pos = list.length;
                    list.push(en);
                }
                pc.family.set(familyKey, en);
            },
            // Incremental SUM over a family: SUM(A$1:A6) continues from SUM(A$1:A5) with the
            // same additions in the same order. Returns undefined when it does not apply.
            p._passSumFamily = function (rangeObj, add) {
                const pc = this._passRangeCache;
                if (!pc || rangeObj == null || !Array.isArray(rangeObj.data)) return;
                const meta = pc.meta.get(rangeObj.data);
                if (meta === undefined) return;
                let st = pc.sumPrefix.get(meta.fk);
                if (st === undefined) {
                    const fam = pc.family.get(meta.fk);
                    if (fam === undefined) return;
                    st = { si: fam.si, r0: meta.r0, c0: fam.c0, c1: fam.c1, r1: meta.r0 - 1, acc: 0, err: null };
                    pc.sumPrefix.set(meta.fk, st);
                }
                if (meta.r1 < st.r1) return;              // shorter than what was summed: normal path
                const data = rangeObj.data;
                if (data.length !== meta.r1 - meta.r0 + 1) return;
                if (st.err !== null) return st.err;        // first error lies inside the prefix
                for (let r = st.r1 + 1; r <= meta.r1; r++) {
                    const row = data[r - meta.r0];
                    for (let c = 0; c < row.length; c++) {
                        const cell = row[c];
                        let v = cell;
                        cell !== null && typeof cell === "object" && !Array.isArray(cell) && (v = cell.v);
                        if (v == null) continue;
                        if (isErrorValue(v)) { st.err = v; st.r1 = meta.r1; return v; }
                        isRealNumber(v) && (st.acc = add(st.acc, "+", v));
                    }
                }
                st.r1 = meta.r1;
                return st.acc;
            },
            // Derived per-range structures (e.g. value -> row hash for exact lookups).
            // Returns null when rangeObj is not a pass-cached range, so callers fall back
            // to their normal scan. Dropped automatically when the range is patched.
            p._passDerived = function (rangeObj, name, build) {
                const pc = this._passRangeCache;
                if (!pc || !pc.byData || rangeObj == null) return null;
                const en = pc.byData.get(rangeObj.data);
                if (!en) return null;
                const d = en.derived || (en.derived = {});
                return d[name] || (d[name] = build(en));
            },
            // Flat value list of a pass-cached range (same output as getRangeArray(data)[0]),
            // computed once per pass. Returns null if `data` is not a pass-cached range.
            // The returned array is shared: callers must not modify it.
            p._passFlat = function (data) {
                const pc = this._passRangeCache;
                if (!pc || !pc.byData) return null;
                const en = pc.byData.get(data);
                if (!en) return null;
                const d = en.derived || (en.derived = {});
                return d.flat || (d.flat = this.getRangeArray(en.data)[0]);
            },
            // Candidate rows for *IFS-style functions (criteria_range, criterion pairs starting
            // at args[start]). Uses a value -> positions hash for plain equality criteria and
            // verifies the remaining criteria only on those rows with the original
            // `!!cell && acompareb(cell, criterion)` test, so results are identical to the
            // full scan. Returns ascending positions, or null when the fast path does not
            // apply (caller then runs its normal full scan). Pass n = -1 to skip the length check.
            p._ifsCandidates = function (args, start, n) {
                const pc = this._passRangeCache;
                if (!pc || !pc.byData) return null;
                const crits = [];
                for (let e = start; e < args.length; e += 2) {
                    const en = pc.byData.get(args[e]);
                    if (!en) return null;
                    const d = en.derived || (en.derived = {});
                    const flat = d.flat || (d.flat = this.getRangeArray(en.data)[0]);
                    if (n >= 0 && flat.length !== n) return null;
                    crits.push({ d: d, flat: flat, u: args[e + 1], list: null });
                }
                if (crits.length === 0) return null;
                let best = null;
                for (let i = 0; i < crits.length; i++) {
                    const c = crits[i], u = c.u;
                    let kind = null, key = null;
                    if ((typeof u === "number" || typeof u === "string") && isRealNumber(u)) {
                        key = parseFloat(u);
                        if (key === key) kind = "num";
                    } else if (typeof u === "string" && u.trim() !== "" && u.indexOf("*") === -1 && u.indexOf("?") === -1 && u.charCodeAt(0) !== 35 && !this.isCompareOperator(u).flag) {
                        kind = "str";
                        key = u;
                    }
                    if (!kind) continue;
                    let idx = c.d.critIndex;
                    if (!idx) {
                        // num: numeric cells by parsed value; str: plain text cells by exact text;
                        // odd: everything else that is truthy (booleans, errors, blank-ish strings),
                        // always checked with the original comparison.
                        idx = c.d.critIndex = { num: new Map(), str: new Map(), odd: [] };
                        const flat = c.flat;
                        for (let pos = 0; pos < flat.length; pos++) {
                            const f = flat[pos];
                            if (!f) continue;
                            let m = null, k = null;
                            if (typeof f === "number") { m = idx.num; k = f; }
                            else if (typeof f === "string" && f.charCodeAt(0) !== 35) {
                                if (isRealNumber(f)) { k = parseFloat(f); if (k === k) m = idx.num; }
                                else if (f.trim() !== "") { m = idx.str; k = f; }
                            }
                            if (m) {
                                const arr = m.get(k);
                                arr ? arr.push(pos) : m.set(k, [pos]);
                            } else idx.odd.push(pos);
                        }
                    }
                    let list = (kind === "num" ? idx.num : idx.str).get(key) || [];
                    if (idx.odd.length > 0) {
                        const merged = [];
                        let a = 0, b = 0;
                        const odd = idx.odd;
                        while (a < list.length || b < odd.length) {
                            if (b >= odd.length || (a < list.length && list[a] < odd[b])) merged.push(list[a++]);
                            else { const pos = odd[b++]; this.acompareb(c.flat[pos], u) && merged.push(pos); }
                        }
                        list = merged;
                    }
                    c.list = list;
                    if (!best || list.length < best.list.length) best = c;
                }
                if (!best) return null;
                if (crits.length === 1) return best.list;
                const out = [];
                for (let j = 0; j < best.list.length; j++) {
                    const pos = best.list[j];
                    let ok = true;
                    for (let i = 0; i < crits.length; i++) {
                        const c = crits[i];
                        if (c === best) continue;
                        const f = c.flat[pos];
                        if (!(!!f && this.acompareb(f, c.u))) { ok = false; break; }
                    }
                    ok && out.push(pos);
                }
                return out;
            },
            // `changed` (optional): whether the cell's value differs from before. When omitted
            // it is worked out by comparing the cached cell with `val`; if they are the same
            // object (cell updated in place) the value is assumed to have changed. Lookup
            // hashes and running sums only depend on cell values, so they are kept when a
            // formula is recomputed to the same value.
            // First position in `values` (belonging to pass-cached range `rangeObj`) for which
            // acompareb(values[i], lookup) is true, using a hash for plain equality lookups.
            // Returns the index, -1 for "no match", or undefined when the hash does not
            // apply (caller then scans). Same classification rules as _ifsCandidates.
            p._firstEqualIndex = function (rangeObj, name, values, lookup) {
                let kind = null, key = null;
                if ((typeof lookup === "number" || typeof lookup === "string") && isRealNumber(lookup)) {
                    key = parseFloat(lookup);
                    if (key === key) kind = "num";
                } else if (typeof lookup === "string" && lookup.trim() !== "" && lookup.indexOf("*") === -1 && lookup.indexOf("?") === -1 && lookup.charCodeAt(0) !== 35 && !this.isCompareOperator(lookup).flag) {
                    kind = "str";
                    key = lookup;
                }
                if (!kind) return;
                const idx = this._passDerived(rangeObj, name, function () {
                    const num = new Map(), str = new Map(), odd = [];
                    for (let i = 0; i < values.length; i++) {
                        const f = values[i];
                        let m = null, k = null;
                        if (typeof f === "number") { if (f === f) { m = num; k = f; } }
                        else if (typeof f === "string" && f.charCodeAt(0) !== 35) {
                            if (isRealNumber(f)) { k = parseFloat(f); if (k === k) m = num; }
                            else if (f.trim() !== "") { m = str; k = f; }
                        }
                        if (m) { m.has(k) || m.set(k, i); }
                        else odd.push(i);
                    }
                    return { num: num, str: str, odd: odd };
                });
                if (!idx) return;
                let best = (kind === "num" ? idx.num : idx.str).get(key);
                if (best === undefined) best = -1;
                for (let j = 0; j < idx.odd.length; j++) {
                    const i = idx.odd[j];
                    if (best !== -1 && i > best) break;
                    if (this.acompareb(values[i], lookup)) { best = i; break; }
                }
                return best;
            },
            p._passRangeCachePatch = function (r, c, si, val, changed) {
                const pc = this._passRangeCache;
                if (!pc) return;
                const list = pc.bySheet[si];
                if (!list) return;
                let anyChanged = changed === true, seen = false;
                for (let i = 0; i < list.length; i++) {
                    const en = list[i];
                    if (r >= en.r0 && r <= en.r1 && c >= en.c0 && c <= en.c1) {
                        const row = en.data[r - en.r0], old = row[c - en.c0];
                        let ch = changed;
                        if (ch === undefined) {
                            if (old === val) ch = true;
                            else {
                                const ov = old !== null && typeof old === "object" ? old.v : old;
                                const nv = val !== null && typeof val === "object" ? val.v : val;
                                ch = ov !== nv || old == null || val == null;
                            }
                        }
                        row[c - en.c0] = val;
                        seen = true;
                        if (ch) { en.derived = null; anyChanged = true; }
                    }
                }
                if (changed === undefined && !seen) anyChanged = true;
                if (!anyChanged) return;
                // a running sum that already included this cell is no longer valid
                if (pc.sumPrefix.size > 0) {
                    const _si = String(si);
                    pc.sumPrefix.forEach(function (st, k) {
                        String(st.si) === _si && r >= st.r0 && r <= st.r1 && c >= st.c0 && c <= st.c1 && pc.sumPrefix.delete(k);
                    });
                }
            }
            ;
    }

export { lsInstallPassRangeCache };
