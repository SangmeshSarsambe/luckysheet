import { lsState } from "./state.js";

    // Formula text helpers and the bounded compiled-formula cache.
    // Custom engine code (not part of the original bundle). Installed onto the formula
    // engine object by src/parts/078-Ht.formula-engine.js. Shares the bundle's scope, so it
    // can use the store (h), config (me) and helpers (Ft, K, zl, B, H, ...) directly.
    function lsInstallCompileCache(p) {
            // Applies fn to the parts of a formula that are not inside "string literals".
            // Splits generated formula code into a template and its cell references:
            //   luckysheet_getcelldata('A1') + luckysheet_getcelldata('B7')
            //   -> key "luckysheet_getcelldata(__r[0]) + luckysheet_getcelldata(__r[1])", refs ["A1", "B7"]
            // so a column of formulas that only differ by row compiles once. Returns null
            // (compile the code as it is) for anything unusual.
            // Formula text -> generated code. The parser only looks at the text, so the result
            // can be reused every time the same formula is evaluated again.
            p._parsedFormulas = new Map(),
            p._parsedFormula = function (text) {
                let code = this._parsedFormulas.get(text);
                if (code === undefined) {
                    code = $.trim(this.functionParserExe(text));
                    if (this._parsedFormulas.size >= this._FORMULA_TEMPLATES_MAX) this._parsedFormulas.clear();
                    this._parsedFormulas.set(text, code);
                }
                return code;
            },
            p._formulaTemplates = new Map(),
            p._FORMULA_TEMPLATES_MAX = 200000,
            p._formulaTemplate = function (code) {
                const cached = this._formulaTemplates.get(code);
                if (cached !== undefined) return cached;
                let result = null;
                const MARK = "luckysheet_getcelldata('";
                if (code.indexOf(MARK) > -1 && code.indexOf("__r") < 0) {
                    const refs = [];
                    let ok = true, out = "", pos = 0;
                    for (; ;) {
                        const at = code.indexOf(MARK, pos);
                        if (at < 0) break;
                        // the generated call must not sit inside a string literal of the formula
                        let quotes = 0;
                        for (let i = pos; i < at; i++) { const ch = code.charCodeAt(i); if (ch === 92) i++; else if (ch === 34) quotes++; }
                        if (quotes % 2 === 1) { ok = false; break; }
                        let i = at + MARK.length, ref = "";
                        for (; i < code.length; i++) {
                            const ch = code[i];
                            if (ch === "\\") {
                                const nx = code[i + 1];
                                if (nx !== "'" && nx !== "\\") { ok = false; break; }
                                ref += nx;
                                i++;
                            } else if (ch === "'") break;
                            else ref += ch;
                        }
                        if (!ok || code[i] !== "'" || code[i + 1] !== ")") { ok = false; break; }
                        out += code.slice(pos, at) + "luckysheet_getcelldata(__r[" + refs.length + "])";
                        refs.push(ref);
                        pos = i + 2;
                    }
                    if (ok && refs.length > 0) result = { key: out + code.slice(pos), refs: refs };
                }
                if (this._formulaTemplates.size >= this._FORMULA_TEMPLATES_MAX) this._formulaTemplates.clear();
                this._formulaTemplates.set(code, result);
                return result;
            },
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
