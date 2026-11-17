import { lazyInit } from "./000-runtime-header.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";
import { isRealNumber, isErrorValue, Mt, isRealNull } from "./003-Mt.js";
import { Al, generateCellValue, mt } from "./038-Al.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { typeOf, ht } from "./099-ht.js";

    // (custom) true when the formula produces text: a single TEXT(...) call or a concatenation
    var lsTextFormulaCache = new Map();
    function lsIsTextFormula(f) {
        if (typeof f != "string")
            return !1;
        let hit = lsTextFormulaCache.get(f);
        if (hit !== void 0)
            return hit;
        hit = !1;
        let m = /^=\s*TEXT\s*\(/i.exec(f);
        if (m) {
            let depth = 1, q = !1, i = m[0].length;
            for (; i < f.length && depth > 0; i++) {
                let ch = f[i];
                ch == '"' ? q = !q : q || (ch == "(" ? depth++ : ch == ")" && depth--)
            }
            hit = depth == 0 && f.slice(i).trim() == ""
        }
        if (!hit && f.charAt(0) == "=" && f.indexOf("&") > -1) {
            // a concatenation (A1&"-"&B1) is text as well, unless the whole thing is a
            // comparison (A1&B1=C1), which gives TRUE/FALSE
            let depth = 0, q = !1, amp = !1, cmp = !1;
            for (let i = 1; i < f.length; i++) {
                let ch = f[i];
                if (ch == '"') q = !q;
                else if (!q)
                    if (ch == "(") depth++;
                    else if (ch == ")") depth--;
                    else if (depth == 0)
                        if (ch == "&") amp = !0;
                        else if (ch == "=" || ch == "<" || ch == ">") cmp = !0
            }
            hit = amp && !cmp
        }
        lsTextFormulaCache.size > 100000 && lsTextFormulaCache.clear();
        lsTextFormulaCache.set(f, hit);
        return hit
    }
    function setCellValue(e, n, t, l) {
        t == null && (t = store.flowdata);
        let a = t[e][n], o;
        if (typeOf(l) == "object" ? (a == null ? a = l : (l.f != null ? a.f = l.f : a.hasOwnProperty("f") && delete a.f,
            l.spl != null && (a.spl = l.spl),
            l.ct != null && (a.ct = l.ct)),
            typeOf(l.v) == "object" ? o = l.v.v : o = l.v) : o = l,
            o == null)
            return typeOf(a) == "object" ? (delete a.m,
                delete a.v) : a = null,
                t[e][n] = a,
                a;
        (isRealNull(a) || (typeOf(a) === "string" || typeOf(a) === "number") && a === l) && (a = {});
        let s = o.toString();
        if (s.substr(0, 1) == "'")
            a.m = s.substr(1),
                a.ct = {
                    fa: "@",
                    t: "s"
                },
                a.v = s.substr(1),
                a.qp = 1;
        else if (a.qp == 1)
            a.m = s,
                a.ct = {
                    fa: "@",
                    t: "s"
                },
                a.v = s;
        else if (a.f != null && typeof o == "string" && !isErrorValue(o) && lsIsTextFormula(a.f))
            // (custom fix) TEXT() produces text. It used to be re-read as a date or number
            // when it looked like one ("2026-11-15", "1,234.50"), so the cell held a number.
            a.m = s,
                a.v = s,
                (a.ct == null || a.ct.fa !== "@") && (a.ct = {
                    fa: "General",
                    t: "g"
                });
        else if (s.toUpperCase() === "TRUE")
            a.m = "TRUE",
                a.ct = {
                    fa: "General",
                    t: "b"
                },
                a.v = !0;
        else if (s.toUpperCase() === "FALSE")
            a.m = "FALSE",
                a.ct = {
                    fa: "General",
                    t: "b"
                },
                a.v = !1;
        else if (s.substr(-1) === "%" && isRealNumber(s.substring(0, s.length - 1)))
            a.ct = {
                fa: "0%",
                t: "n"
            },
                a.v = s.substring(0, s.length - 1) / 100,
                a.m = o;
        else if (isErrorValue(o))
            a.m = s,
                a.ct != null ? a.ct.t = "e" : a.ct = {
                    fa: "General",
                    t: "e"
                },
                a.v = o;
        else if (a.f != null && isRealNumber(o) && !/^\d{6}(18|19|20)?\d{2}(0[1-9]|1[12])(0[1-9]|[12]\d|3[01])\d{3}(\d|X)$/i.test(o))
            if (a.v = parseFloat(o),
                (a.ct == null) && (a.ct = {
                    fa: "General",
                    t: "n"
                }),
                // (custom fix) a formula that showed an error and now gives a number is a number
                // again (the error type used to stay on the cell)
                a.ct.t == "e" && (a.ct = {
                    fa: a.ct.fa || "General",
                    t: "n"
                }),
                (a.ct?.fa === '#' && Number.isFinite(a.v)) && a.v!=0 && (a.ct.fa = '0'),
                a.v == Infinity || a.v == -Infinity)
                a.m = a.v.toString();
            else if (a.v.toString().indexOf("e") > -1) {
                let u;
                a.v.toString().split(".").length == 1 ? u = 0 : u = a.v.toString().split(".")[1].split("e")[0].length,
                    u > 5 && (u = 5),
                    a.m = a.v.toExponential(u).toString()
            } else {
                let u = Math.round(a.v * 1e9) / 1e9;
                if (a.ct == null) {
                    let d = generateCellValue(u);
                    a.m = d[0].toString()
                } else {
                    let d = mt(a.ct.fa, u);
                    a.m = d.toString()
                }
            }
        else if (a.ct != null && a.ct.fa == "@")
            a.m = s,
                a.v = o;
        else if (a.ct != null && a.ct.fa != null && a.ct.fa != "General") {
            isRealNumber(o) && (o = parseFloat(o));
            let u = mt(a.ct.fa, o);
            u === o ? (u = generateCellValue(o),
                a.m = u[0].toString(),
                //a.ct = u[1],
                a.v = u[2]) : (a.m = u.toString(),
                    a.v = o)
        } else if (isRealNumber(o) && !/^\d{6}(18|19|20)?\d{2}(0[1-9]|1[12])(0[1-9]|[12]\d|3[01])\d{3}(\d|X)$/i.test(o))
            if (typeof o == "string" && o.split("").every(d => d == "0" || d == ".") && (o = parseFloat(o)),
                // (custom fix) a typed plain number ("100", "12.5", "-7") is stored as a number, so
                // functions that compare by type (MATCH, exact lookups) find it. Text with
                // leading zeros ("007") or more than 15 digits stays text, so codes are kept.
                typeof o == "string" && /^\s*[+-]?(?:(?:0|[1-9]\d*)(?:\.\d*)?|\.\d+)\s*$/.test(o) && o.replace(/[^0-9]/g, "").replace(/^0+/, "").length <= 15 && (o = parseFloat(o)),
                a.v = o,
                a.ct = {
                    fa: "General",
                    t: "n"
                },
                a.v == Infinity || a.v == -Infinity)
                a.m = a.v.toString();
            else {
                let u = generateCellValue(a.v);
                a.m = u[0].toString()
            }
        else {
            let u = generateCellValue(o);
            a.m = u[0].toString(),
                a.ct = u[1],
                a.v = u[2]
        }
        if (!server.allowUpdate && !settings.pointEdit && a.ct != null && /^(w|W)((0?)|(0\.0+))$/.test(a.ct.fa) == !1 && a.ct.t == "n" && a.v != null && parseInt(a.v).toString().length > 4) {
            let u = settings.autoFormatw.toString().toUpperCase()
                , d = settings.accuracy
                , f = Z2(u, d);
            f != "General" && (a.ct.fa = f,
                a.m = mt(f, a.v))
        }
        return t[e][n] = a,
            a
    }
    function Z2(e, n) {
        let t = "0.", l;
        if (e == "TRUE") {
            if (n == null)
                return "w";
            {
                let a = parseInt(n);
                if (a == 0)
                    return "w0";
                t = "w0.";
                for (let o = 0; o < a; o++)
                    t += "0";
                l = t
            }
        } else {
            if (n == null)
                return "General";
            {
                let a = parseInt(n);
                if (a == 0)
                    return "0";
                for (let o = 0; o < a; o++)
                    t += "0";
                l = t
            }
        }
        return l.toString()
    }
    var fr = lazyInit(() => {
        ht();
        Mt();
        Al();
        Jt();
        Sl();
        Ze()
    }
    );

export { setCellValue, fr };
