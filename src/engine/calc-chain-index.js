    // calcChain position index: O(1) "is this cell in the chain?" checks.
    // Custom engine code (not part of the original bundle). Installed onto the formula
    // engine object by src/parts/078-Ht.formula-engine.js. Shares the bundle's scope, so it
    // can use the store (h), config (me) and helpers (Ft, K, zl, B, H, ...) directly.
    function lsInstallCalcChainIndex(p) {
            p._calcChainIndex = new WeakMap(),
            p._calcChainPos = function (chain, r, c) {
                if (!Array.isArray(chain) || typeof r !== "number" || typeof c !== "number") return -1;
                let ci = this._calcChainIndex.get(chain);
                if (!ci || ci.len !== chain.length) {
                    const map = new Map();
                    for (let i = 0; i < chain.length; i++) {
                        const en = chain[i];
                        if (en == null || typeof en !== "object") continue;
                        const k = en.r + "_" + en.c;
                        map.has(k) || map.set(k, i);
                    }
                    ci = { len: chain.length, map: map };
                    this._calcChainIndex.set(chain, ci);
                }
                const pos = ci.map.get(r + "_" + c);
                if (pos === undefined) return -1;
                const en = chain[pos];
                if (en == null || en.r !== r || en.c !== c) {
                    this._calcChainIndex.delete(chain);
                    return -1;
                }
                return pos;
            },
            // Call right after pushing one entry onto `chain` to keep its index current.
            p._calcChainAppended = function (chain) {
                const ci = this._calcChainIndex.get(chain);
                if (!ci || ci.len !== chain.length - 1) return;
                const en = chain[chain.length - 1];
                if (en != null && typeof en === "object") {
                    const k = en.r + "_" + en.c;
                    ci.map.has(k) || ci.map.set(k, chain.length - 1);
                }
                ci.len = chain.length;
            },
            // Compiled formulas are pure functions of their generated source text, so they
            // stay valid across edits. Only bound the cache size.
            p._COMPILED_CACHE_MAX = 50000
            ;
    }

export { lsInstallCalcChainIndex };
