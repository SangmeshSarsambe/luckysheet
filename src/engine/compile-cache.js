import { lsState } from "./state.js";

    // Formula text helpers and the bounded compiled-formula cache.
    // Custom engine code (not part of the original bundle). Installed onto the formula
    // engine object by src/parts/078-Ht.formula-engine.js. Shares the bundle's scope, so it
    // can use the store (h), config (me) and helpers (Ft, K, zl, B, H, ...) directly.
    function lsInstallCompileCache(p) {
            // Applies fn to the parts of a formula that are not inside "string literals".
            p._outsideStrings = function (text, fn) {
                if (text.indexOf('"') < 0) return fn(text);
                const parts = text.split(/("(?:[^"]|"")*")/);
                for (let i = 0; i < parts.length; i += 2) parts[i] = fn(parts[i]);
                return parts.join('');
            },
            p._compiledCacheTrim = function () {
                const c = lsState.compiledFormulas;
                c && c.size > this._COMPILED_CACHE_MAX && c.clear();
            }
            ;
    }

export { lsInstallCompileCache };
