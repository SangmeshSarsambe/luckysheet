import { lazyInit } from "./000-runtime-header.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";

    function isRealNull(e) {
        return e == null || e.toString().replace(/\s/g, "") == ""
    }
    function isRealNumber(e) {
        if (typeof e == "number")
            return e === e; // (custom) same result as the checks below for a number
        return !(e == null || e.toString().replace(/\s/g, "") === "" || typeof e == "boolean" || isNaN(e))
    }
    function isErrorValue(e) {
        // Fast reject (custom): every error literal starts with "#"; primitives that are
        // not such strings can never loosely equal one. Objects/arrays take the full loop.
        if (e == null) return !1;
        let _te = typeof e;
        if (_te === "number" || _te === "boolean") return !1;
        if (_te === "string" && e.charCodeAt(0) !== 35) return !1;
        let n = !1;
        for (let t in errorCodes)
            if (e == errorCodes[t]) {
                n = !0;
                break
            }
        return n
    }
    function Cn(e) {
        return !!/[\u4E00-\u9FA5]|[\uFE30-\uFFA0]/gi.exec(e)
    }
    function de() {
        return !!settings.editMode
    }
    function Fl() {
        return !!store.allowEdit
    }
    function Dt(e, n, t, l, a) {
        let o = !1;
        for (let s in store.config.merge) {
            let u = e.merge[s];
            if (n < u.r) {
                if (t >= u.r && t < u.r + u.rs - 1) {
                    if (l >= u.c && l <= u.c + u.cs - 1) {
                        o = !0;
                        break
                    } else if (a >= u.c && a <= u.c + u.cs - 1) {
                        o = !0;
                        break
                    } else if (l < u.c && a > u.c + u.cs - 1) {
                        o = !0;
                        break
                    }
                } else if (t >= u.r && t == u.r + u.rs - 1) {
                    if (l > u.c && l < u.c + u.cs - 1) {
                        o = !0;
                        break
                    } else if (a > u.c && a < u.c + u.cs - 1) {
                        o = !0;
                        break
                    } else if (l == u.c && a < u.c + u.cs - 1) {
                        o = !0;
                        break
                    } else if (l > u.c && a == u.c + u.cs - 1) {
                        o = !0;
                        break
                    }
                } else if (t > u.r + u.rs - 1) {
                    if (l > u.c && l <= u.c + u.cs - 1) {
                        o = !0;
                        break
                    } else if (a >= u.c && a < u.c + u.cs - 1) {
                        o = !0;
                        break
                    } else if (l == u.c && a < u.c + u.cs - 1) {
                        o = !0;
                        break
                    } else if (l > u.c && a == u.c + u.cs - 1) {
                        o = !0;
                        break
                    }
                }
            } else if (n == u.r) {
                if (t < u.r + u.rs - 1) {
                    if (l >= u.c && l <= u.c + u.cs - 1) {
                        o = !0;
                        break
                    } else if (a >= u.c && a <= u.c + u.cs - 1) {
                        o = !0;
                        break
                    } else if (l < u.c && a > u.c + u.cs - 1) {
                        o = !0;
                        break
                    }
                } else if (t >= u.r + u.rs - 1) {
                    if (l > u.c && l <= u.c + u.cs - 1) {
                        o = !0;
                        break
                    } else if (a >= u.c && a < u.c + u.cs - 1) {
                        o = !0;
                        break
                    } else if (l == u.c && a < u.c + u.cs - 1) {
                        o = !0;
                        break
                    } else if (l > u.c && a == u.c + u.cs - 1) {
                        o = !0;
                        break
                    }
                }
            } else if (n <= u.r + u.rs - 1) {
                if (l >= u.c && l <= u.c + u.cs - 1) {
                    o = !0;
                    break
                } else if (a >= u.c && a <= u.c + u.cs - 1) {
                    o = !0;
                    break
                } else if (l < u.c && a > u.c + u.cs - 1) {
                    o = !0;
                    break
                }
            }
        }
        return o
    }

    function recogniseFormat(input) {
        if (input == null) return "General";

        const text = String(input).trim();
        if (text === "") return "General";

        // --- Parentheses negative ---
        const isParenNegative = /^\(.*\)$/.test(text);
        const raw = isParenNegative ? text.slice(1, -1) : text;

        // --- Percent ---
        if (raw.endsWith("%")) {
            const dec = (raw.replace(/[%$,]/g, "").split(".")[1] || "").length;
            return "0" + (dec ? "." + "0".repeat(dec) : "") + "%";
        }

        // --- Scientific ---
        if (/^[+-]?\d+(\.\d+)?E[+-]?\d+$/i.test(raw)) {
            const m = raw.split(/E/i);
            const dec = (m[0].split(".")[1] || "").length;
            return "0" + (dec ? "." + "0".repeat(dec) : "") + "E+00";
        }

        // --- Currency ---
        const isCurrency = raw.charCodeAt(0) === 36;
        const numPart = raw.replace(/[$,]/g, "");

        if (!/^[+-]?\d+(\.\d+)?$/.test(numPart)) {
            return "General";
        }

        const decLen = (numPart.split(".")[1] || "").length;
        const hasComma = /,/.test(raw);

        let fmt = hasComma ? "#,##0" : "0";
        if (decLen) fmt += "." + "0".repeat(decLen);

        if (isCurrency) fmt = "$" + fmt;

        if (isParenNegative) {
            fmt = fmt + ";(" + fmt + ")";
        }

        return fmt;
    }

    function ls(e) {
        return Math.ceil(e.charCodeAt().toString(2).length / 8)
    }
    var errorCodes, Mt = lazyInit(() => {
        Sl();
        Ze();
        errorCodes = {
            v: "#VALUE!",
            n: "#NAME?",
            na: "#N/A",
            r: "#REF!",
            d: "#DIV/0!",
            nm: "#NUM!",
            nl: "#NULL!",
            sp: "#SPILL!"
        }
    }
    );

export { isRealNumber, Cn, Dt, Fl, isErrorValue, errorCodes, Mt, de, isRealNull, ls, recogniseFormat };
