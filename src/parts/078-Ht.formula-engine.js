    var Mp, p, Ht = Ie(() => {
        ht();
        Et();
        Sn();
        jt();
        gl();
        nl();
        Jt();
        Hl();
        _l();
        pr();
        Xt();
        Mt();
        zr();
        dr();
        Yt();
        fr();
        Al();
        Kt();
        el();
        Xl();
        mn();
        Gt();
        pn();
        Li();
        Ze();
        vt();
        Pa();
        Pl();
        Mp = {
            error: {
                v: "#VALUE!",
                n: "#NAME?",
                na: "#N/A",
                r: "#REF!",
                d: "#DIV/0!",
                nm: "#NUM!",
                nl: "#NULL!",
                sp: "#SPILL!"
            },
            errorInfo: function (e) {
                return e
            },
            errorParamCheck: function (e, n, t) {
                let l, a, s = Q().formulaMore;
                return t < e.length ? (l = e[t].type,
                    a = e[t].require) : (l = e[e.length - 1].type,
                        a = e[e.length - 1].require),
                    a == "o" && (n == null || n == "") ? [!0, s.tipSuccessText] : l.indexOf("all") > -1 ? [!0, s.tipSuccessText] : l.indexOf("range") > -1 && (L(n) == "object" || L(n) == "array") ? [!0, s.tipSuccessText] : l.indexOf("number") > -1 && (B(n) || L(n) == "boolean") ? [!0, s.tipSuccessText] : l.indexOf("string") > -1 && L(n) == "string" ? [!0, s.tipSuccessText] : l.indexOf("date") > -1 && Pt(n) ? [!0, s.tipSuccessText] : [!1, s.tipParamErrorText]
            },
            normalizeExcelDate: function (value) {
                if (value == null) return value;

                const EXCEL_EPOCH = Date.UTC(1899, 11, 30);
                const DAY_MS = 86400000;

                // JS Date → Excel serial
                if (Object.prototype.toString.call(value) === "[object Date]") {
                    if (isNaN(value.getTime())) return value;
                    return Math.floor(
                        (Date.UTC(
                            value.getUTCFullYear(),
                            value.getUTCMonth(),
                            value.getUTCDate()
                        ) - EXCEL_EPOCH) / DAY_MS
                    );
                }

                // Excel serial already
                if (typeof value === "number" && isFinite(value)) {
                    return value;
                }

                // String → Excel-style date
                if (typeof value === "string") {
                    const s = value.trim();

                    // Match formats like: 1-Dec-25, 01-Dec-2025
                    const m = /^(\d{1,2})[-\/ ]([A-Za-z]{3})[-\/ ](\d{2}|\d{4})$/.exec(s);
                    if (m) {
                        let day = parseInt(m[1], 10);
                        let monStr = m[2].toLowerCase();
                        let year = parseInt(m[3], 10);

                        // Excel 2-digit year rule
                        if (year < 100) {
                            year += year <= 29 ? 2000 : 1900;
                        }

                        const MONTHS = {
                            jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
                            jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11
                        };

                        const month = MONTHS[monStr];
                        if (month == null) return value;

                        const utc = Date.UTC(year, month, day);
                        return Math.floor((utc - EXCEL_EPOCH) / DAY_MS);
                    }

                    // Fallback: ISO / YYYY-MM-DD only
                    if (/^\d{4}-\d{2}-\d{2}/.test(s)) {
                        const d = new Date(s);
                        if (!isNaN(d.getTime())) {
                            return Math.floor(
                                (Date.UTC(
                                    d.getUTCFullYear(),
                                    d.getUTCMonth(),
                                    d.getUTCDate()
                                ) - EXCEL_EPOCH) / DAY_MS
                            );
                        }
                    }
                }

                return value;
            },

parseDateToSerial: function (input) {
            if (typeof input === "number") return input;

            if (typeof input === "string") {

                // ✅ Handle "DD-MMM-YY" (e.g., 25-Jan-26)
                if (/^\d{1,2}-[A-Za-z]{3}-\d{2}$/.test(input)) {

                    const [dayStr, monStr, yearStr] = input.split("-");

                    const day = parseInt(dayStr);
                    const monthMap = {
                        Jan: 0, Feb: 1, Mar: 2, Apr: 3,
                        May: 4, Jun: 5, Jul: 6, Aug: 7,
                        Sep: 8, Oct: 9, Nov: 10, Dec: 11
                    };

                    const month = monthMap[monStr];
                    if (month === undefined) return null;

                    let year = parseInt(yearStr);

                    // ✅ Excel logic
                    year += (year <= 29) ? 2000 : 1900;

                    const utcMillis = Date.UTC(year, month, day);

                    return Math.floor(
                        (utcMillis - Date.UTC(1899, 11, 30)) / 86400000
                    );
                }

                // ✅ Existing YYYY-MM-DD
                const parts = input.split(" ")[0].split("-");
                if (parts.length === 3) {
                    const year = parseInt(parts[0]);
                    const month = parseInt(parts[1]) - 1;
                    const day = parseInt(parts[2]);

                    const utcMillis = Date.UTC(year, month, day);

                    return Math.floor(
                        (utcMillis - Date.UTC(1899, 11, 30)) / 86400000
                    );
                }
            }

            return null;
        },
            convertNumberToDateTime: function (serial) {
                if (typeof serial !== "number")
                    return serial;
                const excelEpoch = new Date(Date.UTC(1899, 11, 30));
                return new Date(excelEpoch.getTime() + serial * 86400000);
            },
            convertNumberToDate: function (serial) {
                if (typeof serial !== "number")
                    return serial;
                const excelEpoch = new Date(Date.UTC(1899, 11, 30));
                const d = new Date(excelEpoch.getTime() + serial * 86400000);
                // Force time to 00:00:00.000 (local time)
                d.setHours(0, 0, 0, 0);
                return d;

            },
            getPureValueByData: function (e) {
                if (e.length == 0)
                    return [];
                let n = [];
                if (L(e) == "array")
                    if (L(e[0]) == "array")
                        for (let t = 0; t < e.length; t++) {
                            let l = [];
                            for (let a = 0; a < e[0].length; a++) {
                                let o = e[t][a];
                                L(o) == "object" ? l.push(o.v) : l.push(o)
                            }
                            n.push(l)
                        }
                    else
                        for (let t = 0; t < e.length; t++) {
                            let l = e[t];
                            L(l) == "object" ? n.push(l.v) : n.push(l)
                        }
                else {
                    let t = e;
                    L(t) == "object" ? n.push(t.v) : n.push(t)
                }
                return n
            },
            readCellDataToOneArray: function (e) {
                let n = this;
                if (e == null)
                    return [];
                if (L(e) != "object")
                    return [e];
                let t = []
                    , l = [];
                if (e != null && e.data != null)
                    l = e.data;
                else
                    return e != null && !fe(e.v) ? [e.v] : [];
                if (L(l) == "array")
                    l = n.getPureValueByData(l);
                else {
                    if (L(l) == "object")
                        return l = l.v,
                            [l];
                    /\{.*?\}/.test(l) && (l = l.replace(/\{/g, "[").replace(/\}/g, "]")),
                        l = new Function("return " + l)()
                }
                if (L(l[0]) == "array")
                    for (let a = 0; a < l.length; a++)
                        t = t.concat(l[a]);
                else
                    t = l;
                return t
            },
            getValueByFuncData: function (e, n) {
                if (e == null)
                    return null;
                let t = this;
                return L(e) == "array" ? n == "avg" ? luckysheet_function.AVERAGE.f.apply(luckysheet_function.AVERAGE, e) : n == "sum" ? luckysheet_function.SUM.f.apply(luckysheet_function.SUM, e) : L(e[0]) == "object" ? luckysheet.mask.getValueByFormat(e[0]) : e[0] : L(e) == "object" ? luckysheet.mask.getValueByFormat(e) : e
            },
            sparklinesColorMap: function (e, n) {
                let t = this
                    , l = null;
                n == null && (n = 5);
                let a = 0;
                if (e.length > n)
                    for (let o = n; o < e.length; o++) {
                        let s = e[o]
                            , u = t.readCellDataToOneArray(s);
                        for (let d = 0; d < u.length; d++) {
                            let f = u[d];
                            if (f.indexOf(":") > -1) {
                                l || (l = {});
                                let m = f.split(":");
                                m.length == 2 ? l[m[0]] = m[1] : m.length > 1 && (l[m[0] + ":" + m[1]] = m[2])
                            } else
                                l || (l = []),
                                    l.push(f)
                        }
                        a++
                    }
                return l
            },
            colorList: ["#2ec7c9", "#fc5c5c", "#5ab1ef", "#ffb980", "#d87a80", "#8d98b3", "#e5cf0d", "#97b552", "#95706d", "#dc69aa", "#07a2a4", "#9a7fd1", "#588dd5", "#f5994e", "#c05050", "#59678c", "#c9ab00", "#7eb00a", "#6f5553", "#c14089"],
            classlist: {
                province: {
                    11: "\u5317\u4EAC",
                    12: "\u5929\u6D25",
                    13: "\u6CB3\u5317",
                    14: "\u5C71\u897F",
                    15: "\u5185\u8499\u53E4",
                    21: "\u8FBD\u5B81",
                    22: "\u5409\u6797",
                    23: "\u9ED1\u9F99\u6C5F",
                    31: "\u4E0A\u6D77",
                    32: "\u6C5F\u82CF",
                    33: "\u6D59\u6C5F",
                    34: "\u5B89\u5FBD",
                    35: "\u798F\u5EFA",
                    36: "\u6C5F\u897F",
                    37: "\u5C71\u4E1C",
                    41: "\u6CB3\u5357",
                    42: "\u6E56\u5317",
                    43: "\u6E56\u5357",
                    44: "\u5E7F\u4E1C",
                    45: "\u5E7F\u897F",
                    46: "\u6D77\u5357",
                    50: "\u91CD\u5E86",
                    51: "\u56DB\u5DDD",
                    52: "\u8D35\u5DDE",
                    53: "\u4E91\u5357",
                    54: "\u897F\u85CF",
                    61: "\u9655\u897F",
                    62: "\u7518\u8083",
                    63: "\u9752\u6D77",
                    64: "\u5B81\u590F",
                    65: "\u65B0\u7586",
                    71: "\u53F0\u6E7E",
                    81: "\u9999\u6E2F",
                    82: "\u6FB3\u95E8",
                    91: "\u56FD\u5916"
                }
            },
            oldvalue: null,
            dontupdate: function () {
                let e = this;
                h.luckysheetCellUpdate.length = 0,
                    $("#luckysheet-functionbox-cell, #luckysheet-rich-text-editor").html(e.oldvalue),
                    e.cancelNormalSelected(),
                    e.rangetosheet != h.currentSheetIndex && ve.changeSheetExec(e.rangetosheet)
            },
            xssDeal: function (e) {
                return typeof e != "string" ? e : e.replace(/<script>/g, "&lt;script&gt;").replace(/<\/script>/, "&lt;/script&gt;")
            },
            ltGtSignDeal: function (e) {
                return typeof e != "string" || e.substr(0, 5) === "<span" || e.startsWith("=") ? e : e.replace(/</g, "&lt;").replace(/>/g, "&gt;")
            },
            fucntionboxshow: function (e, n) {
                if (!Co(e, n, h.currentSheetIndex)) {
                    $("#luckysheet-functionbox-cell").html("");
                    return
                }
                let t = this
                    , l = h.flowdata
                    , a = "";
                if (l[e] != null && l[e][n] != null) {
                    let o = lsDeepCopyObject(l[e][n]);
                    xl(o) ? (a = Ud(e, n),
                        typeof a == "string" && (a = a.replace(/\</g, "&lt;").replace(/\>/g, "&gt;"))) : o.f != null ? a = Oe(e, n, l, "f") : (a = vn(e, n, l),
                            typeof a == "string" && (a = a.replace(/\</g, "&lt;").replace(/\>/g, "&gt;")))
                }
                a = this.xssDeal(a),
                    t.oldvalue = a,
                    $("#luckysheet-functionbox-cell").html(a)
            },
            cellOffset: function (e, n, t, l, a) {
                let o = e.startCell, s = e.rowl, u = e.coll, d = parseInt(o.replace(/[^0-9]/g, "")), f = cl(o.replace(/[^A-Za-z]/g, "")), m = [], g = [], y;
                m[0] = d + n,
                    g[0] = f + t,
                    m[1] = m[0] + l - 1,
                    g[1] = g[0] + a - 1,
                    g[0] = lt(g[0]),
                    g[1] = lt(g[1]);
                let v = g[0] + m[0]
                    , k = g[1] + m[1];
                return v == k ? y = e.sheetName + "!" + v : y = e.sheetName + "!" + v + ":" + k,
                    y
            },
            parseDatetoNum: function (e) {
                let n = this;
                if (typeof e == "object" && typeof e.v == "number")
                    e = e.v;
                else if (er(e) == "num")
                    e = parseFloat(e);
                else if (er(e) == "date")
                    e = it(e)[2];
                else
                    return n.error.v;
                return e
            },
            getRangeArray: function (e) {
                var l, a, o;
                let n = []
                    , t = "General";
                if (e.length == 1)
                    for (let s = 0; s < e[0].length; s++)
                        if (e[0][s] != null && (e[0][s].v || e[0][s].v == 0)) {
                            n.push(e[0][s].v);
                            let u = (l = e[0][s].ct) == null ? void 0 : l.fa;
                            t = t == "General" ? u : t
                        } else
                            n.push(null);
                else if (e[0].length == 1)
                    for (let s = 0; s < e.length; s++)
                        if (e[s][0] != null && (e[s][0].v || e[s][0].v == 0)) {
                            n.push(e[s][0].v);
                            let u = (a = e[s][0].ct) == null ? void 0 : a.fa;
                            t = t == "General" ? u : t
                        } else
                            n.push(null);
                else
                    for (let s = 0; s < e.length; s++)
                        for (let u = 0; u < e[s].length; u++)
                            if (e[s][u] != null && (e[s][u].v || e[s][u].v == 0)) {
                                n.push(e[s][u].v);
                                let d = (o = e[s][u].ct) == null ? void 0 : o.fa;
                                t = t == "General" ? d : t
                            } else
                                n.push(null);
                return t = t != null ? t : "General",
                    e = n,
                    [e, t]
            },
            getRangeArrayTwo: function (e) {
                let n = lsDeepCopyArray(e);
                if (n.length == 1)
                    for (let t = 0; t < n[0].length; t++)
                        n[0][t] instanceof Object && (n[0][t] != null && n[0][t] instanceof Object && !!n[0][t].m ? n[0][t] = n[0][t].m : n[0][t] != null && n[0][t] instanceof Object && !!n[0][t].v ? n[0][t] = n[0][t].v : n[0][t] = null);
                else if (n[0].length == 1)
                    for (let t = 0; t < n.length; t++)
                        n[t][0] instanceof Object && (n[t][0] != null && n[t][0] instanceof Object && !!n[t][0].m ? n[t][0] = n[t][0].m : n[t][0] != null && n[t][0] instanceof Object && !!n[t][0].v ? n[t][0] = n[t][0].v : n[t][0] = null);
                else
                    for (let t = 0; t < n.length; t++)
                        for (let l = 0; l < n[t].length; l++)
                            n[t][l] instanceof Object && (n[t][l] != null && n[t][l] instanceof Object && !!n[t][l].m ? n[t][l] = n[t][l].m : n[t][l] != null && n[t][l] instanceof Object && !!n[t][l].v ? n[t][l] = n[t][l].v : n[t][l] = null);
                return n
            },
            isWildcard: function (e, n) {
                let t = this;
                e = e.toString(),
                    n = n.toString(),
                    t.isCompareOperator(n).flag && (n = t.isCompareOperator(n).num);
                let l = "";
                for (let o = 0; o < n.length; o++) {
                    let s = n.charAt(o);
                    s == "*" ? l += ".*" : s == "?" ? l += "." : s == "~" ? n.charAt(o + 1) == "*" ? (l += "\\*",
                        o++) : n.charAt(o + 1) == "?" ? (l += "\\?",
                            o++) : l += "~" : l += s
                }
                let a = new RegExp("^" + l + "$", "g");
                return !!e.match(a)
            },
            isCompareOperator: function (e) {
                e = e.toString();
                let n = "", t = "", l = e.substr(0, 1), a = e.substr(1, 1), o = !1, s;
                return l == ">" ? a == "=" ? (n = e.substr(0, 2),
                    t = e.substr(2),
                    o = !0) : a != "=" && (n = e.substr(0, 1),
                        t = e.substr(1),
                        o = !0) : l == "<" ? a == "=" || a == ">" ? (n = e.substr(0, 2),
                            t = e.substr(2),
                            o = !0) : a != "=" && a != ">" && (n = e.substr(0, 1),
                                t = e.substr(1),
                                o = !0) : l == "=" && a != "=" && (n = e.substr(0, 1),
                                    t = e.substr(1),
                                    o = !0),
                    s = {
                        flag: o,
                        ope: n,
                        num: t
                    },
                    s
            },
            acompareb: function (e, n) {
                let t = this
                    , l = !1;
                if (B(n))
                    l = ja(e, "==", n);
                else if (typeof n == "string") {
                    if (n.indexOf("*") != -1 || n.indexOf("?") != -1)
                        return t.isWildcard(e, n);
                    if (t.isCompareOperator(n).flag) {
                        let a = t.isCompareOperator(n).ope
                            , o = t.isCompareOperator(n).num;
                        l = ja(e, a, o)
                    } else
                        l = ja(e, "==", n)
                }
                return l
            },
            compareParams: function (e, n, t) {
                let l = !1
                    , a = toString.call(e)
                    , o = toString.call(n);
                if ((t == ">" && e > n || t == ">=" && e >= n || t == "<" && e < n || t == "<=" && e <= n || t == "=" && e == n || t == "<>" && e != n) && (l = !0),
                    a == "[object Object]" && o == "[object Object]") {
                    let s = Object.getOwnPropertyNames(e)
                        , u = Object.getOwnPropertyNames(n);
                    if (s.length != u.length)
                        return !1;
                    for (let d = 0; d < s.length; d++) {
                        let f = s[d];
                        if (e[f] !== n[f])
                            return !1
                    }
                    return !0
                }
                return a == "[object Array]" && o == "[object Array]" ? e.toString() == n.toString() : l
            },
            parseDecimal: function (e) {
                e = parseFloat(e);
                let n = parseInt(e, 10);
                return n == 0 || (e = e % n),
                    e
            },
            getcellrange: function (e, n) {
                if (e == null || e.length == 0)
                    return;
                let t = ""
                    , l = ""
                    , a = null
                    , o = null
                    , s = Ft();
                if (e.indexOf("!") > -1) {
                    if (e in this.cellTextToIndexList)
                        return this.cellTextToIndexList[e];
                    let u = e.split("!");
                    t = u[0],
                        l = u[1],
                        t = t.replace(/\\'/g, "'").replace(/''/g, "'"),
                        t.substr(0, 1) == "'" && t.substr(t.length - 1, 1) == "'" && (t = t.substring(1, t.length - 1));
                    for (let d in s)
                        if (t == s[d].name) {
                            a = s[d].index,
                                o = s[d].data;
                            break
                        }
                } else {
                    let u = n;
                    if (u == null && (u = h.currentSheetIndex),
                        e + "_" + u in this.cellTextToIndexList)
                        return this.cellTextToIndexList[e + "_" + u];
                    let d = K(u);
                    t = s[d].name,
                        a = s[d].index,
                        o = n && h.currentSheetIndex != n ? s[d].data : h.flowdata,
                        l = e
                }
                if (l.indexOf(":") == -1) {
                    let u = parseInt(l.replace(/[^0-9]/g, "")) - 1
                        , d = cl(l.replace(/[^A-Za-z]/g, ""));
                    if (!isNaN(u) && !isNaN(d)) {
                        let f = {
                            row: [u, u],
                            column: [d, d],
                            sheetIndex: a
                        };
                        return this.addToCellIndexList(e, f),
                            f
                    } else
                        return null
                } else {
                    l = l.split(":");
                    if (l[0] === '"' || l[0] === "'" || l[1] === '"' || l[1] === "'") return null;
                    let u = []
                        , d = [];
                    if (u[0] = parseInt(l[0].replace(/[^0-9]/g, "")) - 1,
                        u[1] = parseInt(l[1].replace(/[^0-9]/g, "")),
                        u[1] = (o && o.length < u[1] ? o.length : u[1]) - 1,
                        isNaN(u[0]) && (u[0] = 0),
                        isNaN(u[1]) && o && (u[1] = o.length - 1),
                        u[0] > u[1] || (d[0] = cl(l[0].replace(/[^A-Za-z]/g, "")),
                            d[1] = cl(l[1].replace(/[^A-Za-z]/g, "")),
                            d[1] = o && d[1] > o[0].length - 1 ? o[0].length - 1 : d[1],
                            isNaN(d[0]) && (d[0] = 0),
                            isNaN(d[1]) && o && o[0] && (d[1] = o[0].length - 1),
                            d[0] > d[1]))
                        return null;
                    let f = {
                        row: u,
                        column: d,
                        sheetIndex: a
                    };
                    return this.addToCellIndexList(e, f),
                        f
                }
            },
            getcellusedrange: function (ref, sheetIndex) {
                if (!ref) return null;
                const _raw = (ref || '').trim();
                let _target = sheetIndex;
                let txt = _raw;
                if (_raw.indexOf('!') > -1) {
                    let name = _raw.split('!')[0].replace(/\\'/g, "'").replace(/''/g, "'");
                    if (name.substr(0, 1) === "'" && name.substr(name.length - 1, 1) === "'") name = name.substring(1, name.length - 1);
                    const sh = (Ft() || []).find(s => s.name === name);
                    if (sh) {
                        _target = sh.index;
                        txt = _raw.substring(_raw.indexOf('!') + 1).trim();
                    }
                }
                let rect = this.getcellrange(ref, sheetIndex);
                if (!rect) return null;
                if (_target != null && String(rect.sheetIndex) !== String(_target)) rect.sheetIndex = _target;
                const wm = /^\$?([A-Za-z]{1,4})\$?:\$?([A-Za-z]{1,4})$/.exec(txt);
                if (wm) {
                    // Whole-column refs (J:J, Actuals!$F:$F) must depend on the FULL column height,
                    // otherwise edits below the last used row never trigger recalc.
                    const c0 = cl(wm[1]);
                    const c1 = cl(wm[2]);
                    const sh = (Ft() || []).find(s => String(s.index) === String(_target));
                    let len = (sh && sh.data && sh.data.length) ? sh.data.length : ((sh && sh.row != null) ? sh.row : 1);
                    if (len < 1) len = 1;
                    rect = {
                        row: [0, len - 1],
                        column: [Math.min(c0, c1), Math.max(c0, c1)],
                        sheetIndex: _target
                    };
                }
                return rect;
            },

            rangeHightlightHTML: '<div id="luckysheet-formula-functionrange-highlight-${id}" rangeindex="${id}"  class="luckysheet-selection-highlight luckysheet-formula-functionrange-highlight"><div data-type="top" class="luckysheet-selection-copy-top luckysheet-copy"></div><div data-type="right" class="luckysheet-selection-copy-right luckysheet-copy"></div><div data-type="bottom" class="luckysheet-selection-copy-bottom luckysheet-copy"></div><div data-type="left" class="luckysheet-selection-copy-left luckysheet-copy"></div><div class="luckysheet-selection-copy-hc"></div><div data-type="lt" class="luckysheet-selection-highlight-topleft luckysheet-highlight"></div><div data-type="rt" class="luckysheet-selection-highlight-topright luckysheet-highlight"></div><div data-type="lb" class="luckysheet-selection-highlight-bottomleft luckysheet-highlight"></div><div data-type="rb" class="luckysheet-selection-highlight-bottomright luckysheet-highlight"></div></div>',
            createRangeHightlight: function () {
                let e = this
                    , n = $("#luckysheet-rich-text-editor").find("span.luckysheet-formula-functionrange-cell");
                $("#luckysheet-formula-functionrange .luckysheet-formula-functionrange-highlight").remove(),
                    n.each(function () {
                        let t = $(this).attr("rangeindex")
                            , l = $(this).text();
                        $("#luckysheet-formula-functionrange").append(xe(e.rangeHightlightHTML, {
                            id: t
                        }));
                        let a = e.getcellrange(l)
                            , o = "luckysheet-formula-functionrange-highlight-" + t;
                        a == null || (a.sheetIndex == h.currentSheetIndex || a.sheetIndex == -1 && e.rangetosheet == h.currentSheetIndex) && ($("#" + o).data("range", a).find(".luckysheet-copy").css({
                            background: Ul[t]
                        }).end().find(".luckysheet-highlight").css({
                            background: Ul[t]
                        }).end().find(".luckysheet-selection-copy-hc").css({
                            background: Ul[t]
                        }),
                            Hf(o, a.row[0], a.row[1], a.column[0], a.column[1]))
                    }),
                    $("#luckysheet-formula-functionrange .luckysheet-formula-functionrange-highlight").show()
            },
            searchHTML: '<div id="luckysheet-formula-search-c" class="luckysheet-formula-search-c"></div>',
            helpHTML: '<div id="luckysheet-formula-help-c" class="luckysheet-formula-help-c"> <div class="luckysheet-formula-help-close" title="${helpClose}"><i class="fa fa-times" aria-hidden="true"></i></div> <div class="luckysheet-formula-help-collapse" title="${helpCollapse}"><i class="fa fa-angle-up" aria-hidden="true"></i></div> <div class="luckysheet-formula-help-title"><div class="luckysheet-formula-help-title-formula"> <span class="luckysheet-arguments-help-function-name">SUM</span> <span class="luckysheet-arguments-paren">(</span> <span class="luckysheet-arguments-parameter-holder"> <span class="luckysheet-arguments-help-parameter luckysheet-arguments-help-parameter-active" dir="auto">A2:A100</span>, <span class="luckysheet-arguments-help-parameter" dir="auto">101</span> </span> <span class="luckysheet-arguments-paren">)</span> </div></div> <div class="luckysheet-formula-help-content"> <div class="luckysheet-formula-help-content-example"> <div class="luckysheet-arguments-help-section-title">${helpExample}</div> <div class="luckysheet-arguments-help-formula"> <span class="luckysheet-arguments-help-function-name">SUM</span> <span class="luckysheet-arguments-paren">(</span> <span class="luckysheet-arguments-parameter-holder"> <span class="luckysheet-arguments-help-parameter luckysheet-arguments-help-parameter-active" dir="auto">A2:A100</span>, <span class="luckysheet-arguments-help-parameter" dir="auto">101</span> </span> <span class="luckysheet-arguments-paren">)</span> </div> </div> <div class="luckysheet-formula-help-content-detail"> <div class="luckysheet-arguments-help-section"> <div class="luckysheet-arguments-help-section-title luckysheet-arguments-help-parameter-name">${helpAbstract}</div> <span class="luckysheet-arguments-help-parameter-content">${helpAbstract}</span> </div> </div> <div class="luckysheet-formula-help-content-param"> ${param} </div> </div> <div class="luckysheet-formula-help-foot"></div></div>',
            getrangeseleciton: function () {
                let e = window.getSelection()
                    , n = $(e.anchorNode)
                    , t = e.anchorOffset;
                if (n.parent().is("span") && t != 0) {
                    let l = $.trim(n.text())
                        , a = "";
                    if (l.length == 0 && n.parent().prev().length > 0) {
                        let o = n.parent().prev();
                        return l = $.trim(o.text()),
                            a = l.substr(l.length - 1, 1),
                            o
                    } else
                        return a = l.substr(t - 1, 1),
                            n.parent()
                } else if (n.is("#luckysheet-rich-text-editor") || n.is("#luckysheet-functionbox-cell")) {
                    let l = $.trim(n.find("span").last().text());
                    if (l.length == 0 && n.find("span").length > 1) {
                        let a = n.find("span");
                        return l = $.trim(a.eq(a.length - 2).text()),
                            a
                    } else
                        return n.find("span").last()
                } else if ((n.parent().is("#luckysheet-rich-text-editor") || n.parent().is("#luckysheet-functionbox-cell") || t == 0) && (t == 0 && (n = n.parent()),
                    n.prev().length > 0)) {
                    let l = $.trim(n.prev().text())
                        , a = l.substr(l.length - 1, 1);
                    return n.prev()
                }
                return null
            },
            searchFunctionPosition: function (e, n, t, l, a) {
                let o = $(window).height(),
                    s = $(window).width(),
                    u = e.outerWidth(),
                    d = e.outerHeight();

                // Ensure we have a valid height for the input cell
                let cellHeight = n.outerHeight() || 20;

                // 1. Calculate horizontal (Left)
                let f = t;
                if (t + u > s) {
                    f = s - u - 20; // Keep it on screen with 20px padding
                }

                // 2. Calculate vertical (Top)
                // We want the help window to start AFTER the cell ends
                let m = l + cellHeight + 5;

                // 3. Collision Check: If it goes off the bottom of the screen, show it ABOVE the cell
                if (m + d > o) {
                    m = l - d - 5;
                }

                // 4. Final safety: If it's STILL forcing to 0, it means 'l' (top) is undefined or 0
                // Force a minimum top if we are in the top row
                if (m <= 0) {
                    m = l + cellHeight + 10;
                }

                e.css({
                    top: m + "px",
                    left: f + "px",
                    "z-index": 1000 // Ensure it's not hidden behind other UI
                }).show();
            },
            searchFunctionCell: null,
            searchFunction: function (e) {
                let n = this
                    , t = h.functionlist
                    , l = n.getrangeseleciton();
                if (n.searchFunctionCell = l,
                    l == null || e == null)
                    return;
                let a = e.text()
                    , o = l.text().toUpperCase();
                if (!/^[a-zA-Z]|[a-zA-Z_]+$/.test(o) || a.substr(0, 1) != "=")
                    return;
                let u = {
                    f: [],
                    s: [],
                    t: []
                }
                    , d = 0;
                for (let v = 0; v < t.length; v++) {
                    let k = t[v]
                        , b = k.n;
                    if (b == o ? (u.f.unshift(k),
                        d++) : b.substr(0, o.length) == o ? (u.s.unshift(k),
                            d++) : b.indexOf(o) > -1 && (u.t.unshift(k),
                                d++),
                        d >= 10)
                        break
                }
                let f = u.t.concat(u.s.concat(u.f));
                if (f.length <= 0)
                    return;
                let m = n.searchFunctionHTML(f);
                $("#luckysheet-formula-search-c").html(m).show(),
                    $("#luckysheet-formula-help-c").hide();
                let g = e.parent()
                    , y = g.offset();
                n.searchFunctionPosition($("#luckysheet-formula-search-c"), g, y.left, y.top)
            },
            searchFunctionEnter: function (e) {
                let n = this
                    , t = e.data("func");
                n.searchFunctionCell.text(t).after('<span dir="auto" class="luckysheet-formula-text-color">(</span>'),
                    n.setCaretPosition(n.searchFunctionCell.next().get(0), 0, 1),
                    $("#luckysheet-formula-search-c").hide(),
                    n.helpFunctionExe(n.searchFunctionCell.closest("div"), n.searchFunctionCell.next())
            },
            searchFunctionHTML: function (e) {
                let n = this;
                $("#luckysheet-formula-search-c").length == 0 && ($("body").append(n.searchHTML),
                    $("#luckysheet-formula-search-c").on("mouseover", ".luckysheet-formula-search-item", function () {
                        $("#luckysheet-formula-search-c").find(".luckysheet-formula-search-item").removeClass("luckysheet-formula-search-item-active"),
                            $(this).addClass("luckysheet-formula-search-item-active")
                    }).on("mouseout", ".luckysheet-formula-search-item", function () { }).on("click", ".luckysheet-formula-search-item", function () {
                        n.searchFunctionCell != null && n.searchFunctionEnter($(this))
                    }));
                let t = '<div data-func="${n}" class="luckysheet-formula-search-item ${class}"><div class="luckysheet-formula-search-func">${n}</div><div class="luckysheet-formula-search-detail">${a}</div></div>'
                    , l = "";
                for (let a = 0; a < e.length; a++) {
                    let o = e[a];
                    a == e.length - 1 ? l += xe(t, {
                        class: "luckysheet-formula-search-item-active",
                        n: o.n,
                        a: o.a
                    }) : l += xe(t, {
                        class: "",
                        n: o.n,
                        a: o.a
                    })
                }
                return l
            },
            functionlistPosition: {},
            helpFunction: function (e, n, t) {
                let l = this
                    , o = h.functionlist[l.functionlistPosition[$.trim(n).toUpperCase()]];
                if (o == null)
                    return;
                let u = Q().formulaMore;
                $("#luckysheet-formula-help-c .luckysheet-arguments-help-function-name").html(o.n),
                    $("#luckysheet-formula-help-c .luckysheet-arguments-help-parameter-content").html(o.d);
                let d = '<span class="luckysheet-arguments-help-function-name">${name}</span> <span class="luckysheet-arguments-paren">(</span> <span class="luckysheet-arguments-parameter-holder"> ${param} </span> <span class="luckysheet-arguments-paren">)</span>'
                    , f = '<span class="luckysheet-arguments-help-parameter" dir="auto">${param}</span>'
                    , m = '<div class="luckysheet-arguments-help-section"><div class="luckysheet-arguments-help-section-title">${param}</div><span class="luckysheet-arguments-help-parameter-content">${content}</span></div>'
                    , g = ""
                    , y = ""
                    , v = "";
                for (let w = 0; w < o.p.length; w++) {
                    let x = o.p[w]
                        , C = x.name
                        , S = x.name;
                    x.repeat == "y" && (C += ", ...",
                        S += '<span class="luckysheet-arguments-help-argument-info">...-' + u.allowRepeatText + "</span>"),
                        x.require == "o" && (C = "[" + C + "]",
                            S += '<span class="luckysheet-arguments-help-argument-info">-[' + u.allowOptionText + "]</span>"),
                        g += '<span class="luckysheet-arguments-help-parameter" dir="auto">' + C + "</span>, ",
                        y += '<span class="luckysheet-arguments-help-parameter" dir="auto">' + x.example + "</span>, ",
                        v += xe(m, {
                            param: S,
                            content: x.detail
                        })
                }
                if (g = g.substr(0, g.length - 2),
                    y = y.substr(0, y.length - 2),
                    $("#luckysheet-formula-help-c .luckysheet-formula-help-title .luckysheet-arguments-parameter-holder").html(g),
                    $("#luckysheet-formula-help-c .luckysheet-arguments-help-formula .luckysheet-arguments-parameter-holder").html(y),
                    $("#luckysheet-formula-help-c .luckysheet-formula-help-content-param").html(v),
                    t == null)
                    $("#luckysheet-formula-help-c .luckysheet-formula-help-title-formula .luckysheet-arguments-help-function-name").css("font-weight", "bold");
                else {
                    $("#luckysheet-formula-help-c .luckysheet-formula-help-title-formula .luckysheet-arguments-help-function-name").css("font-weight", "normal");
                    let w = t >= o.p.length ? o.p.length - 1 : t;
                    $("#luckysheet-formula-help-c .luckysheet-formula-help-title .luckysheet-arguments-parameter-holder .luckysheet-arguments-help-parameter").removeClass("luckysheet-arguments-help-parameter-active"),
                        $("#luckysheet-formula-help-c .luckysheet-formula-help-title .luckysheet-arguments-parameter-holder .luckysheet-arguments-help-parameter").eq(w).addClass("luckysheet-arguments-help-parameter-active"),
                        $("#luckysheet-formula-help-c .luckysheet-arguments-help-formula .luckysheet-arguments-parameter-holder .luckysheet-arguments-help-parameter").removeClass("luckysheet-arguments-help-parameter-active"),
                        $("#luckysheet-formula-help-c .luckysheet-arguments-help-formula .luckysheet-arguments-parameter-holder .luckysheet-arguments-help-parameter").eq(w).addClass("luckysheet-arguments-help-parameter-active"),
                        $("#luckysheet-formula-help-c .luckysheet-formula-help-content-param .luckysheet-arguments-help-section").removeClass("luckysheet-arguments-help-parameter-active"),
                        $("#luckysheet-formula-help-c .luckysheet-formula-help-content-param .luckysheet-arguments-help-section").eq(w).addClass("luckysheet-arguments-help-parameter-active")
                }
                let k = e.parent()
                    , b = k.offset();
                l.searchFunctionPosition($("#luckysheet-formula-help-c"), k, b.left, b.top, !0)
            },
            helpFunctionExe: function (e, n) {
                let t = this,
                    l = h.functionlist,
                    o = Q().formulaMore;

                // ---------- Helpers (scoped to this method) ----------
                if (!t._helpBindingsDone) t._helpBindingsDone = false;

                const getCellEditor = () => document.getElementById('luckysheet-rich-text-editor');
                const getFxEditor = () => document.getElementById('luckysheet-functionbox-cell');

                // Plain text from contenteditable
                const ceGetPlainText = (el) => (el?.innerText || el?.textContent || '');

                // Linear caret offset inside a contenteditable
                const ceGetCaretOffset = (el) => {
                    if (!el) return 0;
                    const sel = window.getSelection();
                    if (!sel || sel.rangeCount === 0) return 0;
                    const range = sel.getRangeAt(0);
                    if (!el.contains(range.startContainer)) return 0;

                    let offset = 0;
                    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
                    while (walker.nextNode()) {
                        const node = walker.currentNode;
                        if (node === range.startContainer) {
                            offset += range.startOffset;
                            break;
                        } else {
                            offset += node.nodeValue.length;
                        }
                    }
                    return offset;
                };

                // Place caret at linear offset inside a contenteditable
                const ceSetCaretOffset = (el, targetOffset) => {
                    if (!el) return;
                    const len = ceGetPlainText(el).length;
                    const clamped = Math.max(0, Math.min(targetOffset || 0, len));

                    const range = document.createRange();
                    const sel = window.getSelection();
                    let acc = 0, found = false;

                    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
                    while (walker.nextNode()) {
                        const node = walker.currentNode;
                        const nextAcc = acc + node.nodeValue.length;

                        if (clamped <= nextAcc) {
                            const pos = clamped - acc;
                            range.setStart(node, pos);
                            range.collapse(true);
                            found = true;
                            break;
                        }
                        acc = nextAcc;
                    }

                    if (!found) {
                        range.selectNodeContents(el);
                        range.collapse(false);
                    }
                    sel.removeAllRanges();
                    sel.addRange(range);
                };

                // Per-instance state to restore focus/caret
                if (!t._editorFocusState) {
                    t._editorFocusState = {
                        source: null,   // 'cell' | 'fx' | null
                        textOffset: 0
                    };
                }

                const captureActiveEditorSelection = () => {
                    const cell = getCellEditor();
                    const fx = getFxEditor();
                    const active = document.activeElement;

                    // Prefer explicit focus, then containment (in case inner spans are focused)
                    if (cell && (active === cell || cell.contains(active))) {
                        t._editorFocusState.source = 'cell';
                        t._editorFocusState.textOffset = ceGetCaretOffset(cell);
                        return;
                    }
                    if (fx && (active === fx || fx.contains(active))) {
                        t._editorFocusState.source = 'fx';
                        t._editorFocusState.textOffset = ceGetCaretOffset(fx);
                        return;
                    }
                };

                const restoreFocusToLastEditor = () => {
                    const src = t._editorFocusState?.source;
                    if (!src) return;
                    const target = (src === 'fx') ? getFxEditor() : getCellEditor();
                    if (!target) return;

                    // Defer to let Luckysheet complete selection updates
                    requestAnimationFrame(() => {
                        target.focus();
                        ceSetCaretOffset(target, t._editorFocusState?.textOffset || 0);
                    });
                };

                // Retry refocus for cases like switching sheets (DOM re-render)
                const restoreWithRetry = (tries = 6) => {
                    const attempt = () => {
                        const src = t._editorFocusState?.source;
                        if (!src) return;

                        const target = (src === 'fx') ? getFxEditor() : getCellEditor();
                        if (target) {
                            restoreFocusToLastEditor();
                        } else if (tries > 0) {
                            // ~16ms tick; give Luckysheet time to render new sheet/editor
                            setTimeout(() => { tries--; attempt(); }, 16);
                        }
                    };
                    attempt();
                };

                // ---------- Create Help UI if not present ----------
                if ($("#luckysheet-formula-help-c").length == 0) {
                    // Append INSIDE body (not after)
                    $("body").append(xe(t.helpHTML, {
                        helpClose: o.helpClose,
                        helpCollapse: o.helpCollapse,
                        helpExample: o.helpExample,
                        helpAbstract: o.helpAbstract
                    }));

                    const $help = $("#luckysheet-formula-help-c");

                    // Prevent bubbling so global outside-click handlers don't close the editor
                    $help.on("pointerdown mousedown click", function (ev) {
                        ev.stopPropagation();
                    });

                    // Close
                    $help.find(".luckysheet-formula-help-close").on("pointerdown mousedown click", function (ev) {
                        ev.preventDefault();
                        ev.stopPropagation();
                        $help.hide();
                        restoreFocusToLastEditor();
                    });

                    // Collapse
                    $help.find(".luckysheet-formula-help-collapse").on("pointerdown mousedown click", function (ev) {
                        ev.preventDefault();
                        ev.stopPropagation();

                        let $content = $help.find(".luckysheet-formula-help-content");
                        $content.slideToggle(100, () => {
                            let k = t.rangeResizeTo.parent(),
                                b = k.offset();
                            t.searchFunctionPosition($help, k, b.left, b.top, !0);
                        });

                        const hidden = $content.is(":hidden");
                        $(this).html(
                            hidden
                                ? '<i class="fa fa-angle-up" aria-hidden="true"></i>'
                                : '<i class="fa fa-angle-down" aria-hidden="true"></i>'
                        );

                        restoreFocusToLastEditor();
                    });

                    // Build function index map once
                    for (let v = 0; v < l.length; v++) {
                        t.functionlistPosition[l[v].n] = v;
                    }

                    // ---------- One-time global bindings ----------
                    if (!t._helpBindingsDone) {
                        t._helpBindingsDone = true;

                        // Track selection in both editors (works across re-renders)
                        $(document)
                            .on('focus', '#luckysheet-rich-text-editor, #luckysheet-functionbox-cell', captureActiveEditorSelection)
                            .on('input', '#luckysheet-rich-text-editor, #luckysheet-functionbox-cell', captureActiveEditorSelection)
                            .on('keyup', '#luckysheet-rich-text-editor, #luckysheet-functionbox-cell', captureActiveEditorSelection)
                            .on('mouseup', '#luckysheet-rich-text-editor, #luckysheet-functionbox-cell', captureActiveEditorSelection);

                        // Safety net for caret moves inside contenteditable
                        document.addEventListener('selectionchange', function () {
                            const cell = getCellEditor();
                            const fx = getFxEditor();
                            const sel = window.getSelection();
                            if (!sel || sel.rangeCount === 0) return;
                            const n = sel.anchorNode;
                            if ((cell && cell.contains(n)) || (fx && fx.contains(n))) {
                                captureActiveEditorSelection();
                            }
                        }, { passive: true });

                        // ---------- KEY PART: keep focus when selecting entire column/row or changing sheet ----------
                        // Known clickable areas that cause focus loss:
                        const gridSelectors = [
                            // Column headers (entire column)
                            '.luckysheet-cols-h-c', '.luckysheet-cols-h',
                            // Row headers (entire row)
                            '.luckysheet-rows-h',
                            // Select-all corner (class/id may vary by build)
                            '.luckysheet-left-top', '.luckysheet-left-top-corner',
                            // Sheet tabs
                            '.luckysheet-sheets-item', '.luckysheet-sheet-item'
                        ].join(',');

                        // After Luckysheet processes the click/up, restore focus where the user was typing.
                        $(document).on('pointerup', gridSelectors, function () {
                            // Quick refocus for same-sheet header clicks
                            if (t._editorFocusState && t._editorFocusState.source) {
                                setTimeout(restoreFocusToLastEditor, 0);
                            }
                        });

                        // Sheet switching often re-renders—use retry logic
                        $(document).on('click', '.luckysheet-sheets-item, .luckysheet-sheet-item', function () {
                            if (t._editorFocusState && t._editorFocusState.source) {
                                // Give tabs a moment to switch sheets and re-create editors, then refocus
                                setTimeout(() => restoreWithRetry(8), 0);
                            }
                        });

                        // Keyboard shortcuts that select entire column/row while editing
                        // Ctrl+Space (column) / Shift+Space (row)
                        $(document).on('keydown', function (ev) {
                            const isCtrlSpace = (ev.code === 'Space' && (ev.ctrlKey || ev.metaKey));
                            const isShiftSpace = (ev.code === 'Space' && ev.shiftKey);
                            if ((isCtrlSpace || isShiftSpace) && t._editorFocusState && t._editorFocusState.source) {
                                // Let Luckysheet run first, then bounce focus back
                                setTimeout(restoreFocusToLastEditor, 0);
                            }
                        });
                    }
                }

                // ---------- Existing function help logic (unchanged) ----------
                if (!n) return;

                let s = n,
                    u = e.length,
                    d = e.find("span"),
                    f = n.index(),
                    m = f;

                if (s == null) return;

                let g = null,  // function name
                    y = null;  // argument index

                if (d.eq(m).is(".luckysheet-formula-text-func")) {
                    g = d.eq(m).text();
                } else {
                    let v = null,
                        k = [-1, -1];

                    for (; --m > 0;) {
                        if (v = d.eq(m),
                            v.is(".luckysheet-formula-text-func") ||
                            $.trim(v.text()).toUpperCase() in t.functionlistPosition) {

                            g = v.text();
                            y = null;

                            let ok = true;
                            for (let w = m; w <= f; w++) {
                                if (!y) y = 0;

                                if (!(w >= k[0] && w <= k[1])) {
                                    v = d.eq(w);

                                    if (v.is(".luckysheet-formula-text-rpar")) {
                                        k = [m, w];
                                        g = null;
                                        ok = false;
                                        break;
                                    }

                                    if (v.is(".luckysheet-formula-text-comma")) y++;
                                }
                            }
                            if (ok) break;
                        }
                    }
                }

                if (g != null) t.helpFunction(e, g, y);
            },
            rangeHightlightselected: function (e, n) {
                let t = this
                    , l = t.getrangeseleciton();
                if ($("#luckysheet-formula-search-c, #luckysheet-formula-help-c").hide(),
                    $("#luckysheet-formula-functionrange .luckysheet-formula-functionrange-highlight .luckysheet-selection-copy-hc").css("opacity", "0.03"),
                    $("#luckysheet-formula-search-c, #luckysheet-formula-help-c").hide(),
                    t.helpFunctionExe(e, l),
                    $(l).closest(".luckysheet-formula-functionrange-cell").length == 0) {
                    t.searchFunction(e);
                    return
                }
                let o = $(l).closest(".luckysheet-formula-functionrange-cell").attr("rangeindex")
                    , s = "luckysheet-formula-functionrange-highlight-" + o;
                $("#" + s).find(".luckysheet-selection-copy-hc").css({
                    opacity: "0.13"
                })
            },
            updatecell: function (e, n, t, l = !0) {
                let a = this
                    , o = $("#luckysheet-rich-text-editor")
                    , s = o.text()
                    , u = o.html();
                if (a.rangetosheet != null && a.rangetosheet != h.currentSheetIndex && ve.changeSheetExec(a.rangetosheet),
                    !bn(e, n, h.currentSheetIndex))
                    return;
                if (Xe.dataVerification != null) {
                    let _ = Xe.dataVerification[e + "_" + n];
                    if (_ != null && _.prohibitInput && !Xe.validateCellData(s, _)) {
                        let T = Xe.getFailureText(_);
                        U.info(T, ""),
                            a.cancelNormalSelected();
                        return
                    }
                }
                // (custom) Sparse pre-edit snapshot. Ye only reads the edited cell from this
                // (for the undo record), so copying the whole sheet here was pure overhead.
                const oldData = [];
                {
                    const _row = h.flowdata?.[e];
                    if (_row != null) {
                        const _c = _row[n];
                        oldData[e] = [];
                        oldData[e][n] = _c == null ? null : JSON.parse(JSON.stringify(_c));
                    }
                }
                const cell = h.flowdata?.[e]?.[n];
                // (custom fix) remember the formula so every "edit cancelled" exit below can
                // put it back; the typed formula is written into the live cell right here.
                const _hadF = !!cell && Object.prototype.hasOwnProperty.call(cell, "f"), _prevF = cell ? cell.f : void 0;
                const _restoreF = () => {
                    if (!cell) return;
                    if (_hadF) cell.f = _prevF; else delete cell.f;
                };
                if (cell) {
                    const isFormula = typeof s === "string" && s.startsWith("=");
                    cell.f = (isFormula && cell.f !== s) ? s : cell.f;
                }

                let d = h.flowdata[e][n]
                    , f = JSON.stringify(d)
                    , m = xl(d)
                    , g = s.slice(0, 1) != "=" && u.substr(0, 5) == "<span"
                    , y = !1;
                if (!g && s && s.length > 0) {
                    let _ = s.replace(/\r\n/g, "_x000D_").replace(/&#13;&#10;/g, "_x000D_").replace(/\r/g, "_x000D_").replace(/\n/g, "_x000D_").split("_x000D_");
                    _.length > 1 && (y = !0,
                        g = !0,
                        s = _.join(`\r
`))
                }
                if (!t && !g && m ? (delete d.ct.s,
                    d.ct.t = "g",
                    d.ct.fa = "General",
                    t = "") : g && (L(d) != "object" && (d = {}),
                        delete d.f,
                        delete d.v,
                        delete d.m,
                        d.ct == null && (d.ct = {},
                            d.ct.fa = "General"),
                        d.ct.t = "inlineStr",
                        d.ct.s = Hd(o.find("span")),
                        y && (d.ct.s = [{
                            v: s
                        }])),
                    t = t || o.text(),
                    !Je.createHookFunction("cellUpdateBefore", e, n, t, l)) {
                    _restoreF();
                    a.cancelNormalSelected();
                    return
                }
                if (!g) {
                    if (fe(t) && !m) {
                        if (d == null || fe(d.v) && d.spl == null && d.f == null) {
                            _restoreF();
                            a.cancelNormalSelected();
                            return
                        }
                    } else if (d != null && d.qp != 1) {
                        //if (L(d) == "object" && (t == d.f || t == d.v || t == d.m)) {
                        //    a.cancelNormalSelected();
                        //    return
                        //} else 
                        if (t == d) {
                            _restoreF();
                            a.cancelNormalSelected();
                            return
                        }
                    }
                    L(t) == "string" && t.slice(0, 1) == "=" && t.length > 1 || L(d) == "object" && d.ct != null && d.ct.fa != null && d.ct.fa != "@" && !fe(t) && (delete d.m,
                        d.f != null && (delete d.f,
                            delete d.spl))
                }
                window.luckysheet_getcelldata_cache = null;
                let v = !0
                    , k = we.deepCopyFlowData(h.flowdata)
                    , b = null;
                if (L(d) == "object") {
                    if (!g)
                        if (L(t) == "string" && t.slice(0, 1) == "=" && t.length > 1) {
                            let _ = a.execfunction(t, e, n, void 0, !0);
                            if (v = !1,
                                d = lsDeepCopyObject(k[e][n]),
                                d.v = _[1],
                                d.f = _[2],
                                _.length == 4 && _[3].type == "sparklines") {
                                delete d.m,
                                    delete d.v;
                                let T = _[3].data;
                                L(T) == "array" && L(T[0]) != "object" ? d.v = T[0] : d.spl = _[3].data
                            } else
                                _.length == 4 && _[3].type == "dynamicArrayItem" && (b = _[3].data)
                        } else if (L(t) == "object") {
                            let _ = t.f;
                            if (L(_) == "string" && _.slice(0, 1) == "=" && _.length > 1) {
                                let T = a.execfunction(_, e, n, void 0, !0);
                                if (v = !1,
                                    d = lsDeepCopyObject(k[e][n]),
                                    d.v = T[1],
                                    d.f = T[2],
                                    T.length == 4 && T[3].type == "sparklines") {
                                    delete d.m,
                                        delete d.v;
                                    let A = T[3].data;
                                    L(A) == "array" && L(A[0]) != "object" ? d.v = A[0] : d.spl = T[3].data
                                } else
                                    T.length == 4 && T[3].type == "dynamicArrayItem" && (b = T[3].data)
                            } else
                                for (let T in t)
                                    d[T] = t[T]
                        } else
                            t = d?.ct?.t === 'd' && d?.v != null ? d.v : t,
                            a.delFunctionGroup(e, n),
                                a.execFunctionGroup(e, n, t),
                                v = !1,
                                d = lsDeepCopyObject(k[e][n]),
                                d.v = t,
                                delete d.f,
                                delete d.spl,
                                d.qp == 1 && ("" + t).substr(0, 1) != "'" && (d.qp = 0,
                                    d.ct != null && (d.ct.fa = "General",
                                        d.ct.t = "n"));
                    t = d
                } else if (L(t) == "string" && t.slice(0, 1) == "=" && t.length > 1) {
                    let _ = a.execfunction(t, e, n, void 0, !0);
                    if (v = !1,
                        t = {
                            v: _[1],
                            f: _[2]
                        },
                        _.length == 4 && _[3].type == "sparklines") {
                        let T = _[3].data;
                        L(T) == "array" && L(T[0]) != "object" ? t.v = T[0] : t.spl = _[3].data
                    } else
                        _.length == 4 && _[3].type == "dynamicArrayItem" && (b = _[3].data)
                } else if (L(t) == "object") {
                    let _ = t.f;
                    if (L(_) == "string" && _.slice(0, 1) == "=" && _.length > 1) {
                        let T = a.execfunction(_, e, n, void 0, !0);
                        if (v = !1,
                            t.v = T[1],
                            t.f = T[2],
                            T.length == 4 && T[3].type == "sparklines") {
                            let A = T[3].data;
                            L(A) == "array" && L(A[0]) != "object" ? t.v = A[0] : t.spl = T[3].data
                        } else
                            T.length == 4 && T[3].type == "dynamicArrayItem" && (b = T[3].data)
                    } else {
                        let T = d;
                        t.v == null && (t.v = T)
                    }
                } else
                    a.delFunctionGroup(e, n),
                        a.execFunctionGroup(e, n, t),
                        v = !1;
                At(e, n, k, t),
                    a.cancelNormalSelected();
                let w = !1
                    , x = lsDeepCopyObject(Ft()[K(h.currentSheetIndex)].config);
                if (x.rowlen == null && (x.rowlen = {}),
                    k[e][n].tb == "2" && k[e][n].v != null || xl(k[e][n]) && typeof k[e][n].mc == "undefined") {
                    let _ = h.defaultrowlen
                        , T = $("#luckysheetTableContent").get(0).getContext("2d");
                    if (!(x.customHeight && x.customHeight[e] == 1)) {
                        let A = Rt(n)[1] - Rt(n)[0] - 2
                            , R = Tr(k[e][n], T, {
                                r: e,
                                c: n,
                                cellWidth: A
                            })
                            , I = _;
                        R != null && (I = R.textHeightAll + 2),
                            I > _ && (x.rowlen[e] = I,
                                w = !0)
                    }
                }
                let C = null;
                b && (C = lsDeepCopyArray(this.insertUpdateDynamicArray(b)));
                let S = {
                    dynamicArray: C
                };
                if (w && (S = {
                    cfg: x,
                    dynamicArray: C,
                    RowlChange: w
                }),
                    setTimeout(() => {
                        Je.createHookFunction("cellUpdated", e, n, JSON.parse(f), h.flowdata[e][n], l)
                    }
                        , 0),
                    l)
                    Ye(k, [{
                        row: [e, e],
                        column: [n, n]
                    }], S, v, !0, false, undefined, oldData),
                        a.execFunctionGlobalData = null,
                        a._compiledCacheTrim();
                else
                    return {
                        data: k,
                        allParam: S
                    }
            },
            cancelNormalSelected: function () {
                let e = this;
                e.canceFunctionrangeSelected(),
                    $("#luckysheet-formula-functionrange .luckysheet-formula-functionrange-highlight").remove(),
                    $("#luckysheet-input-box").removeAttr("style"),
                    $("#luckysheet-input-box-index").hide(),
                    $("#luckysheet-wa-functionbox-cancel, #luckysheet-wa-functionbox-confirm").removeClass("luckysheet-wa-calculate-active"),
                    e.rangestart = !1,
                    e.rangedrag_column_start = !1,
                    e.rangedrag_row_start = !1
            },
            canceFunctionrangeSelected: function () {
                $("#luckysheet-formula-functionrange-select").hide(),
                    $("#luckysheet-row-count-show, #luckysheet-column-count-show").hide(),
                    $("#luckysheet-formula-search-c, #luckysheet-formula-help-c").hide()
            },
            iscellformat: function (e) {
                let n = /[abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ][123456789]/
            },
            iscelldata: function (e) {
                let n = e.split("!"), t;
                n.length > 1 ? t = n[1] : t = n[0];
                let l = /^(([a-zA-Z]+)|([$][a-zA-Z]+))(([0-9]+)|([$][0-9]+))$/g
                    , a = /^(((([a-zA-Z]+)|([$][a-zA-Z]+))(([0-9]+)|([$][0-9]+)))|((([a-zA-Z]+)|([$][a-zA-Z]+))))$/g;
                if (t.indexOf(":") == -1) {
                    let o = parseInt(t.replace(/[^0-9]/g, "")) - 1
                        , s = cl(t.replace(/[^A-Za-z]/g, ""));
                    return !isNaN(o) && !isNaN(s) && t.toString().match(l) ? !0 : (isNaN(o) && isNaN(s),
                        !1)
                } else {
                    a = /^(((([a-zA-Z]+)|([$][a-zA-Z]+))(([0-9]+)|([$][0-9]+)))|((([a-zA-Z]+)|([$][a-zA-Z]+)))|((([0-9]+)|([$][0-9]+s))))$/g,
                        t = t.split(":");
                    let o = []
                        , s = [];
                    return o[0] = parseInt(t[0].replace(/[^0-9]/g, "")) - 1,
                        o[1] = parseInt(t[1].replace(/[^0-9]/g, "")) - 1,
                        o[0] > o[1] || (s[0] = cl(t[0].replace(/[^A-Za-z]/g, "")),
                            s[1] = cl(t[1].replace(/[^A-Za-z]/g, "")),
                            s[0] > s[1]) ? !1 : !!(t[0].toString().match(a) && t[1].toString().match(a))
                }
            },
            operator: "==|!=|<>|<=|>=|=|+|-|>|<|/|*|%|&|^",
            operatorjson: null,
            functionCopy: function (e, n, t) {
                let l = this;
                if (l.operatorjson == null) {
                    let m = l.operator.split("|")
                        , g = {};
                    for (let y = 0; y < m.length; y++)
                        g[m[y].toString()] = 1;
                    l.operatorjson = g
                }
                n == null && (n = "down"),
                    t == null && (t = 1),
                    e.substr(0, 1) == "=" && (e = e.substr(1));
                let a = e.split("")
                    , o = 0
                    , s = ""
                    , u = ""
                    , d = !0
                    , f = {
                        bracket: 0,
                        comma: 0,
                        squote: 0,
                        dquote: 0
                    };
                for (; o < a.length;) {
                    let m = a[o];
                    if (m == "(" && f.dquote == 0)
                        f.bracket += 1,
                            s.length > 0 ? u += s + "(" : u += "(",
                            s = "";
                    else if (m == ")" && f.dquote == 0)
                        f.bracket -= 1,
                            u += l.functionCopy(s, n, t) + ")",
                            s = "";
                    else if (m == '"' && f.squote == 0)
                        f.dquote > 0 ? (u += s + '"',
                            f.dquote -= 1,
                            s = "") : (f.dquote += 1,
                                s += '"');
                    else if (m == "," && f.dquote == 0)
                        u += l.functionCopy(s, n, t) + ",",
                            s = "";
                    else if (m == "&" && f.dquote == 0)
                        s.length > 0 ? (u += l.functionCopy(s, n, t) + "&",
                            s = "") : u += "&";
                    else if (m in l.operatorjson && f.dquote == 0) {
                        let g = "";
                        o + 1 < a.length && (g = a[o + 1]);
                        let y = o - 1
                            , v = null;
                        if (y >= 0)
                            do
                                v = a[y--];
                            while (y >= 0 && v == " ");
                        m + g in l.operatorjson ? (s.length > 0 ? (u += l.functionCopy(s, n, t) + m + g,
                            s = "") : u += m + g,
                            o++) : !/[^0-9]/.test(g) && m == "-" && (v == "(" || v == null || v == "," || v == " " || v in l.operatorjson) ? s += m : s.length > 0 ? (u += l.functionCopy(s, n, t) + m,
                                s = "") : u += m
                    } else
                        s += m;
                    o == a.length - 1 && (l.iscelldata($.trim(s)) ? n == "down" ? u += l.downparam($.trim(s), t) : n == "up" ? u += l.upparam($.trim(s), t) : n == "left" ? u += l.leftparam($.trim(s), t) : n == "right" && (u += l.rightparam($.trim(s), t)) : u += $.trim(s)),
                        o++
                }
                return u
            },
            isfreezonFuc: function (e) {
                let n = e.replace(/[^0-9]/g, "")
                    , t = e.replace(/[^A-Za-z]/g, "")
                    , l = e.substr(e.indexOf(n) - 1, 1)
                    , a = e.substr(e.indexOf(t) - 1, 1)
                    , o = [!1, !1];
                return l == "$" && (o[0] = !0),
                    a == "$" && (o[1] = !0),
                    o
            },
            setfreezonFuceExe: function (e) {
                let n = parseInt(e.replace(/[^0-9]/g, ""))
                    , t = cl(e.replace(/[^A-Za-z]/g, ""))
                    , l = "$"
                    , a = "$";
                return !isNaN(n) && !isNaN(t) ? a + lt(t) + l + n : isNaN(n) ? isNaN(t) ? e : a + lt(t) : l + n
            },
            setfreezonFuc_: function (e) {
                let n = this
                    , t = n.getrangeseleciton();
                if (!n.iscelldata(t.text()))
                    return;
                let l = t.text(), a = window.getSelection().anchorOffset, o = l.split("!"), s, u = "";
                o.length > 1 ? (s = o[1],
                    u = o[0] + "!") : s = o[0];
                let d = ""
                    , f = ""
                    , m = s.indexOf(":");
                if (m == -1)
                    d = u + n.setfreezonFuceExe(s),
                        f = d.length;
                else if (s = s.split(":"),
                    a > m) {
                    let g = u + s[0] + ":" + n.setfreezonFuceExe(s[1]);
                    d = g,
                        f = g.length
                } else {
                    let g = u + n.setfreezonFuceExe(s[0]);
                    d = g + ":" + s[1],
                        f = g.length
                }
                t.text(u + d),
                    n.setCaretPosition(t.get(0), 0, f)
            },
            setfreezonFuc: function (e) {
                let n = this,
                    t = n.getrangeseleciton();

                if (!n.iscelldata(t.text())) return;

                let text = t.text();
                let caret = window.getSelection().anchorOffset;

                let hasEq = text.startsWith("=");
                let formula = hasEq ? text.substring(1) : text;

                // =============================
                // FIND REF UNDER CARET (INLINE)
                // =============================
                const re = /([A-Za-z0-9_]+!)?\$?[A-Za-z]+\$?[0-9]+(:\$?[A-Za-z]+\$?[0-9]+)?/g;
                let match, found = null;

                while ((match = re.exec(formula)) !== null) {
                    let start = match.index;
                    let end = start + match[0].length;

                    if (caret - (hasEq ? 1 : 0) >= start && caret - (hasEq ? 1 : 0) <= end) {
                        found = {
                            full: match[0],
                            start: start,
                            end: end
                        };
                        break;
                    }
                }

                if (!found) return;

                // =============================
                // ABSOLUTE MODE CYCLE (INLINE)
                // =============================
                function toggleSingle(refCell) {
                    let m = refCell.match(/^(\$?)([A-Za-z]+)(\$?)([0-9]+)$/);
                    if (!m) return refCell;

                    let colAbs = m[1];
                    let col = m[2];
                    let rowAbs = m[3];
                    let row = m[4];

                    // Cycle: A1 → $A$1 → A$1 → $A1 → A1
                    if (!colAbs && !rowAbs) return `$${col}$${row}`;
                    if (colAbs && rowAbs) return `${col}$${row}`;
                    if (!colAbs && rowAbs) return `$${col}${row}`;
                    if (colAbs && !rowAbs) return `${col}${row}`;
                }

                // Split sheet + range
                let sheetName = "";
                let base = found.full;
                let bang = base.indexOf("!");

                if (bang !== -1) {
                    sheetName = base.substring(0, bang + 1);
                    base = base.substring(bang + 1);
                }

                let parts = base.split(":");
                let toggled = parts.map(toggleSingle).join(":");

                let finalRef = sheetName + toggled;

                // =============================
                // UPDATE FORMULA
                // =============================
                let updatedFormula =
                    formula.slice(0, found.start) +
                    finalRef +
                    formula.slice(found.end);

                let finalText = (hasEq ? "=" : "") + updatedFormula;

                t.text(finalText);

                // Reset caret
                let newCaretPos = (hasEq ? 1 : 0) + found.start + finalRef.length;
                n.setCaretPosition(t.get(0), 0, newCaretPos);
            },

            updateparam: function (e, n, t) {
                let l = this, a = n.split("!"), o, s = "";
                if (a.length > 1 ? (o = a[1],
                    s = a[0] + "!") : o = a[0],
                    o.indexOf(":") == -1) {
                    let u = parseInt(o.replace(/[^0-9]/g, ""))
                        , d = cl(o.replace(/[^A-Za-z]/g, ""))
                        , f = l.isfreezonFuc(o)
                        , m = f[0] ? "$" : ""
                        , g = f[1] ? "$" : "";
                    return e == "u" && !f[0] ? u -= t : e == "r" && !f[1] ? d += t : e == "l" && !f[1] ? d -= t : e == "d" && !f[0] && (u += t),
                        u < 0 || d < 0 ? l.error.r : !isNaN(u) && !isNaN(d) ? s + g + lt(d) + m + u : isNaN(u) ? isNaN(d) ? n : s + g + lt(d) : s + m + u
                } else {
                    o = o.split(":");
                    let u = []
                        , d = [];
                    if (u[0] = parseInt(o[0].replace(/[^0-9]/g, "")),
                        u[1] = parseInt(o[1].replace(/[^0-9]/g, "")),
                        u[0] > u[1] || (d[0] = cl(o[0].replace(/[^A-Za-z]/g, "")),
                            d[1] = cl(o[1].replace(/[^A-Za-z]/g, "")),
                            d[0] > d[1]))
                        return n;
                    let f = l.isfreezonFuc(o[0])
                        , m = l.isfreezonFuc(o[1])
                        , g = f[0] ? "$" : ""
                        , y = f[1] ? "$" : ""
                        , v = m[0] ? "$" : ""
                        , k = m[1] ? "$" : "";
                    return e == "u" ? (f[0] || (u[0] -= t),
                        m[0] || (u[1] -= t)) : e == "r" ? (f[1] || (d[0] += t),
                            m[1] || (d[1] += t)) : e == "l" ? (f[1] || (d[0] -= t),
                                m[1] || (d[1] -= t)) : e == "d" && (f[0] || (u[0] += t),
                                    m[0] || (u[1] += t)),
                        u[0] < 0 || d[0] < 0 ? l.error.r : isNaN(d[0]) && isNaN(d[1]) ? s + g + u[0] + ":" + v + u[1] : isNaN(u[0]) && isNaN(u[1]) ? s + y + lt(d[0]) + ":" + k + lt(d[1]) : s + y + lt(d[0]) + g + u[0] + ":" + k + lt(d[1]) + v + u[1]
                }
            },
            downparam: function (e, n) {
                return this.updateparam("d", e, n)
            },
            upparam: function (e, n) {
                return this.updateparam("u", e, n)
            },
            leftparam: function (e, n) {
                return this.updateparam("l", e, n)
            },
            rightparam: function (e, n) {
                return this.updateparam("r", e, n)
            },
            functionStrChange: function (e, n, t, l, a, o) {
                let s = this;
                if (s.operatorjson == null) {
                    let v = s.operator.split("|")
                        , k = {};
                    for (let b = 0; b < v.length; b++)
                        k[v[b].toString()] = 1;
                    s.operatorjson = k
                }
                e.substr(0, 1) == "=" && (e = e.substr(1));
                let u = e.split("")
                    , d = 0
                    , f = ""
                    , m = ""
                    , g = !0
                    , y = {
                        bracket: 0,
                        comma: 0,
                        squote: 0,
                        dquote: 0
                    };
                for (; d < u.length;) {
                    let v = u[d];
                    if (v == "(" && y.dquote == 0)
                        y.bracket += 1,
                            f.length > 0 ? m += f + "(" : m += "(",
                            f = "";
                    else if (v == ")" && y.dquote == 0)
                        y.bracket -= 1,
                            m += s.functionStrChange(f, n, t, l, a, o) + ")",
                            f = "";
                    else if (v == '"' && y.squote == 0)
                        y.dquote > 0 ? (m += f + '"',
                            y.dquote -= 1,
                            f = "") : (y.dquote += 1,
                                f += '"');
                    else if (v == "," && y.dquote == 0)
                        m += s.functionStrChange(f, n, t, l, a, o) + ",",
                            f = "";
                    else if (v == "&" && y.dquote == 0)
                        f.length > 0 ? (m += s.functionStrChange(f, n, t, l, a, o) + "&",
                            f = "") : m += "&";
                    else if (v in s.operatorjson && y.dquote == 0) {
                        let k = "";
                        d + 1 < u.length && (k = u[d + 1]);
                        let b = d - 1
                            , w = null;
                        if (b >= 0)
                            do
                                w = u[b--];
                            while (b >= 0 && w == " ");
                        v + k in s.operatorjson ? (f.length > 0 ? (m += s.functionStrChange(f, n, t, l, a, o) + v + k,
                            f = "") : m += v + k,
                            d++) : !/[^0-9]/.test(k) && v == "-" && (w == "(" || w == null || w == "," || w == " " || w in s.operatorjson) ? f += v : f.length > 0 ? (m += s.functionStrChange(f, n, t, l, a, o) + v,
                                f = "") : m += v
                    } else
                        f += v;
                    d == u.length - 1 && (!f.includes("!") && s.iscelldata($.trim(f)) ? m += s.functionStrChange_range($.trim(f), n, t, l, a, o) : m += $.trim(f)),
                        d++
                }
                return m
            },
            functionStrChange_range: function (e, n, t, l, a, o) {
                let s = this, u = e.split("!"), d, f = "";
                u.length > 1 ? (d = u[1],
                    f = u[0] + "!") : d = u[0];
                let m, g, y, v, k, b, w, x;
                if (d.indexOf(":") == -1) {
                    m = g = parseInt(d.replace(/[^0-9]/g, "")) - 1,
                        y = v = cl(d.replace(/[^A-Za-z]/g, ""));
                    let C = s.isfreezonFuc(d);
                    k = b = C[0] ? "$" : "",
                        w = x = C[1] ? "$" : ""
                } else {
                    if (d = d.split(":"),
                        m = parseInt(d[0].replace(/[^0-9]/g, "")) - 1,
                        g = parseInt(d[1].replace(/[^0-9]/g, "")) - 1,
                        m > g || (y = cl(d[0].replace(/[^A-Za-z]/g, "")),
                            v = cl(d[1].replace(/[^A-Za-z]/g, "")),
                            y > v))
                        return e;
                    let C = s.isfreezonFuc(d[0]);
                    k = C[0] ? "$" : "",
                        w = C[1] ? "$" : "";
                    let S = s.isfreezonFuc(d[1]);
                    b = S[0] ? "$" : "",
                        x = S[1] ? "$" : ""
                }
                if (n == "del") {
                    if (t == "row") {
                        if (m >= a && g <= a + o - 1)
                            return s.error.r;
                        m > a + o - 1 ? m -= o : m >= a && (m = a),
                            g > a + o - 1 ? g -= o : g >= a && (g = a - 1),
                            m < 0 && (m = 0),
                            g < m && (g = m)
                    } else if (t == "col") {
                        if (y >= a && v <= a + o - 1)
                            return s.error.r;
                        y > a + o - 1 ? y -= o : y >= a && (y = a),
                            v > a + o - 1 ? v -= o : v >= a && (v = a - 1),
                            y < 0 && (y = 0),
                            v < y && (v = y)
                    }
                    return m == g && y == v ? !isNaN(m) && !isNaN(y) ? f + w + lt(y) + k + (m + 1) : isNaN(m) ? isNaN(y) ? e : f + w + lt(y) : f + k + (m + 1) : isNaN(y) && isNaN(v) ? f + k + (m + 1) + ":" + b + (g + 1) : isNaN(m) && isNaN(g) ? f + w + lt(y) + ":" + x + lt(v) : f + w + lt(y) + k + (m + 1) + ":" + x + lt(v) + b + (g + 1)
                } else if (n == "add")
                    return t == "row" ? l == "lefttop" ? (m >= a && (m += o),
                        g >= a && (g += o)) : l == "rightbottom" && (m > a && (m += o),
                            g > a && (g += o)) : t == "col" && (l == "lefttop" ? (y >= a && (y += o),
                                v >= a && (v += o)) : l == "rightbottom" && (y > a && (y += o),
                                    v > a && (v += o))),
                        m == g && y == v ? !isNaN(m) && !isNaN(y) ? f + w + lt(y) + k + (m + 1) : isNaN(m) ? isNaN(y) ? e : f + w + lt(y) : f + k + (m + 1) : isNaN(y) && isNaN(v) ? f + k + (m + 1) + ":" + b + (g + 1) : isNaN(m) && isNaN(g) ? f + w + lt(y) + ":" + x + lt(v) : f + w + lt(y) + k + (m + 1) + ":" + x + lt(v) + b + (g + 1)
            },
            israngeseleciton: function (e) {
                let n = this;
                if (n.operatorjson == null) {
                    let o = n.operator.split("|")
                        , s = {};
                    for (let u = 0; u < o.length; u++)
                        s[o[u].toString()] = 1;
                    n.operatorjson = s
                }
                e == null && (e = !1);
                let t = window.getSelection()
                    , l = $(t.anchorNode)
                    , a = t.anchorOffset;
                if (l.parent().is("span") && a != 0) {
                    let o = $.trim(l.text())
                        , s = "";
                    if (o.length == 0 && l.parent().prev().length > 0) {
                        let u = l.parent().prev();
                        o = $.trim(u.text()),
                            s = o.substr(o.length - 1, 1),
                            n.rangeSetValueTo = u
                    } else
                        s = o.substr(a - 1, 1),
                            n.rangeSetValueTo = l.parent();
                    if (e && (s == "(" || s == ",") || !e && (s == "(" || s == "," || s == "=" || s in n.operatorjson || s == "&"))
                        return !0
                } else if (l.is("#luckysheet-rich-text-editor") || l.is("#luckysheet-functionbox-cell")) {
                    let o = $.trim(l.find("span").last().text()), s;
                    if (n.rangeSetValueTo = l.find("span").last(),
                        o.length == 0 && l.find("span").length > 1) {
                        let u = l.find("span");
                        o = $.trim(u.eq(u.length - 2).text()),
                            n.rangeSetValueTo = u
                    }
                    if (s = o.substr(o.length - 1, 1),
                        e && (s == "(" || s == ",") || !e && (s == "(" || s == "," || s == "=" || s in n.operatorjson || s == "&"))
                        return !0
                } else if ((l.parent().is("#luckysheet-rich-text-editor") || l.parent().is("#luckysheet-functionbox-cell") || a == 0) && (a == 0 && (l = l.parent()),
                    l.prev().length > 0)) {
                    let o = $.trim(l.prev().text())
                        , s = o.substr(o.length - 1, 1);
                    if (n.rangeSetValueTo = l.prev(),
                        e && (s == "(" || s == ",") || !e && (s == "(" || s == "," || s == "=" || s in n.operatorjson || s == "&"))
                        return !0
                }
                return !1
            },
            rangechangeindex: null,
            rangestart: !1,
            rangetosheet: null,
            rangeSetValueTo: null,
            func_selectedrange: {},
            rangeSetValue: function (e, n) {
                let t = this
                    , l = ""
                    , a = e.row[0]
                    , o = e.column[0];
                h.config.merge != null && a + "_" + o in h.config.merge ? l = bt(h.currentSheetIndex, {
                    column: [o, o],
                    row: [a, a]
                }, t.rangetosheet) : l = bt(h.currentSheetIndex, e, t.rangetosheet);
                let s;
                if (t.rangestart || t.rangedrag_column_start || t.rangedrag_row_start)
                    if ($("#luckysheet-search-formula-parm").is(":visible") || $("#luckysheet-search-formula-parm-select").is(":visible")) {
                        s = $("#luckysheet-rich-text-editor"),
                            $("#luckysheet-search-formula-parm-select-input").val(l),
                            $("#luckysheet-search-formula-parm .parmBox").eq(t.data_parm_index).find(".txt input").val(l);
                        let u = nr(l).data;
                        if (u instanceof Array) {
                            let v = [];
                            for (let k = 0; k < u.length; k++)
                                for (let b = 0; b < u[k].length; b++)
                                    u[k][b] == null ? v.push(null) : v.push(u[k][b].v);
                            $("#luckysheet-search-formula-parm .parmBox").eq(t.data_parm_index).find(".val").text(" = {" + v.join(",") + "}")
                        } else
                            $("#luckysheet-search-formula-parm .parmBox").eq(t.data_parm_index).find(".val").text(" = {" + u.v + "}");
                        let d = !0
                            , f = []
                            , m = -1;
                        $("#luckysheet-search-formula-parm .parmBox").each(function (v, k) {
                            let b = $(k).find(".txt input").val();
                            b == "" && $(k).find(".txt input").attr("data_parm_require") == "m" && (d = !1),
                                b != "" && (m = v)
                        });
                        let g;
                        if (m == -1)
                            g = "=" + $("#luckysheet-search-formula-parm .luckysheet-modal-dialog-title-text").text() + "()";
                        else if (m == 0)
                            g = "=" + $("#luckysheet-search-formula-parm .luckysheet-modal-dialog-title-text").text() + "(" + $("#luckysheet-search-formula-parm .parmBox").eq(0).find(".txt input").val() + ")";
                        else {
                            for (let v = 0; v <= m; v++)
                                f.push($("#luckysheet-search-formula-parm .parmBox").eq(v).find(".txt input").val());
                            g = "=" + $("#luckysheet-search-formula-parm .luckysheet-modal-dialog-title-text").text() + "(" + f.join(",") + ")"
                        }
                        let y = t.functionHTMLGenerate(g);
                        if ($("#luckysheet-rich-text-editor").html(y),
                            $("#luckysheet-functionbox-cell").html($("#luckysheet-rich-text-editor").html()),
                            d) {
                            let v = $.trim(t.functionParserExe($("#luckysheet-rich-text-editor").text()))
                                , k = new Function("return " + v)();
                            $("#luckysheet-search-formula-parm .result span").text(k)
                        }
                    } else {
                        let d = window.getSelection().anchorNode;
                        s = $(d).closest("div");
                        let f = s.find("span[rangeindex='" + t.rangechangeindex + "']").html(l);
                        t.setCaretPosition(f.get(0), 0, l.length)
                    }
                else {
                    let u = '<span class="luckysheet-formula-functionrange-cell" rangeindex="' + t.functionHTMLIndex + '" dir="auto" style="color:' + Ul[t.functionHTMLIndex] + ';">' + l + "</span>"
                        , d = $(u).insertAfter(t.rangeSetValueTo);
                    t.rangechangeindex = t.functionHTMLIndex,
                        s = $(t.rangeSetValueTo).closest("div"),
                        t.setCaretPosition(s.find("span[rangeindex='" + t.rangechangeindex + "']").get(0), 0, l.length, 1),
                        t.functionHTMLIndex++
                }
                s.attr("id") == "luckysheet-rich-text-editor" ? $("#luckysheet-functionbox-cell").html($("#luckysheet-rich-text-editor").html()) : $("#luckysheet-rich-text-editor").html($("#luckysheet-functionbox-cell").html())
            },
            rangedrag: function (e) {
                let n = this
                    , t = nt(e.pageX, e.pageY)
                    , l = t[0] + $("#luckysheet-cell-main").scrollLeft()
                    , a = t[1] + $("#luckysheet-cell-main").scrollTop()
                    , o = wt(a)
                    , s = o[1]
                    , u = o[0]
                    , d = o[2]
                    , f = kt(l)
                    , m = f[1]
                    , g = f[0]
                    , y = f[2]
                    , v = 0
                    , k = 0
                    , b = [];
                n.func_selectedrange.top > u ? (v = u,
                    k = n.func_selectedrange.top + n.func_selectedrange.height - u,
                    b = [d, n.func_selectedrange.row[1]]) : n.func_selectedrange.top == u ? (v = u,
                        k = n.func_selectedrange.top + n.func_selectedrange.height - u,
                        b = [d, n.func_selectedrange.row[0]]) : (v = n.func_selectedrange.top,
                            k = s - n.func_selectedrange.top - 1,
                            b = [n.func_selectedrange.row[0], d]);
                let w = 0
                    , x = 0
                    , C = [];
                n.func_selectedrange.left > g ? (w = g,
                    x = n.func_selectedrange.left + n.func_selectedrange.width - g,
                    C = [y, n.func_selectedrange.column[1]]) : n.func_selectedrange.left == g ? (w = g,
                        x = n.func_selectedrange.left + n.func_selectedrange.width - g,
                        C = [y, n.func_selectedrange.column[0]]) : (w = n.func_selectedrange.left,
                            x = m - n.func_selectedrange.left - 1,
                            C = [n.func_selectedrange.column[0], y]),
                    b[0] = W.changeFreezenIndex(b[0], "h"),
                    b[1] = W.changeFreezenIndex(b[1], "h"),
                    C[0] = W.changeFreezenIndex(C[0], "v"),
                    C[1] = W.changeFreezenIndex(C[1], "v");
                let S = be.mergeMoveMain(C, b, n.func_selectedrange, v, k, w, x);
                if (S != null && (C = S[0],
                    b = S[1],
                    v = S[2],
                    k = S[3],
                    w = S[4],
                    x = S[5]),
                    n.func_selectedrange.row = b,
                    n.func_selectedrange.column = C,
                    n.func_selectedrange.left_move = w,
                    n.func_selectedrange.width_move = x,
                    n.func_selectedrange.top_move = v,
                    n.func_selectedrange.height_move = k,
                    ir(w, v, x, k, b, C),
                    $("#luckysheet-formula-functionrange-select").css({
                        left: w,
                        width: x,
                        top: v,
                        height: k
                    }).show(),
                    $("#luckysheet-ifFormulaGenerator-multiRange-dialog").is(":visible")) {
                    let _ = bt(h.currentSheetIndex, {
                        row: b,
                        column: C
                    }, h.currentSheetIndex);
                    $("#luckysheet-ifFormulaGenerator-multiRange-dialog input").val(_)
                } else
                    n.rangeSetValue({
                        row: b,
                        column: C
                    });
                W.scrollFreezen(b, C)
            },
            rangedrag_column_start: !1,
            rangedrag_row_start: !1,
            rangedrag_column: function (e) {
                let n = this
                    , t = nt(e.pageX, e.pageY)
                    , l = t[0] + $("#luckysheet-cell-main").scrollLeft()
                    , a = t[1] + $("#luckysheet-cell-main").scrollTop()
                    , o = h.visibledatarow
                    , s = o.length - 1
                    , u = o[s]
                    , d = 0
                    , f = kt(l)
                    , m = f[1]
                    , g = f[0]
                    , y = f[2]
                    , v = 0
                    , k = 0
                    , b = [];
                n.func_selectedrange.left > g ? (v = g,
                    k = n.func_selectedrange.left + n.func_selectedrange.width - g,
                    b = [y, n.func_selectedrange.column[1]]) : n.func_selectedrange.left == g ? (v = g,
                        k = n.func_selectedrange.left + n.func_selectedrange.width - g,
                        b = [y, n.func_selectedrange.column[0]]) : (v = n.func_selectedrange.left,
                            k = m - n.func_selectedrange.left - 1,
                            b = [n.func_selectedrange.column[0], y]),
                    b[0] = W.changeFreezenIndex(b[0], "v"),
                    b[1] = W.changeFreezenIndex(b[1], "v");
                let w = be.mergeMoveMain(b, [0, s], n.func_selectedrange, d, u - d - 1, v, k);
                w != null && (b = w[0],
                    v = w[4],
                    k = w[5]),
                    n.func_selectedrange.column = b,
                    n.func_selectedrange.left_move = v,
                    n.func_selectedrange.width_move = k,
                    ir(v, d, k, u - d - 1, [0, s], b),
                    n.rangeSetValue({
                        row: [null, null],
                        column: b
                    }),
                    $("#luckysheet-formula-functionrange-select").css({
                        left: v,
                        width: k,
                        top: d,
                        height: u - d - 1
                    }).show(),
                    W.scrollFreezen([0, s], b)
            },
            rangedrag_row: function (e) {
                let n = this
                    , t = nt(e.pageX, e.pageY)
                    , l = t[0] + $("#luckysheet-cell-main").scrollLeft()
                    , a = t[1] + $("#luckysheet-cell-main").scrollTop()
                    , o = wt(a)
                    , s = o[1]
                    , u = o[0]
                    , d = o[2]
                    , f = h.visibledatacolumn
                    , m = f.length - 1
                    , g = f[m]
                    , y = 0
                    , v = 0
                    , k = 0
                    , b = [];
                n.func_selectedrange.top > u ? (v = u,
                    k = n.func_selectedrange.top + n.func_selectedrange.height - u,
                    b = [d, n.func_selectedrange.row[1]]) : n.func_selectedrange.top == u ? (v = u,
                        k = n.func_selectedrange.top + n.func_selectedrange.height - u,
                        b = [d, n.func_selectedrange.row[0]]) : (v = n.func_selectedrange.top,
                            k = s - n.func_selectedrange.top - 1,
                            b = [n.func_selectedrange.row[0], d]),
                    b[0] = W.changeFreezenIndex(b[0], "h"),
                    b[1] = W.changeFreezenIndex(b[1], "h");
                let w = be.mergeMoveMain([0, m], b, n.func_selectedrange, v, k, y, g - y - 1);
                w != null && (b = w[1],
                    v = w[2],
                    k = w[3]),
                    n.func_selectedrange.row = b,
                    n.func_selectedrange.top_move = v,
                    n.func_selectedrange.height_move = k,
                    ir(y, v, g - y - 1, k, b, [0, m]),
                    n.rangeSetValue({
                        row: b,
                        column: [null, null]
                    }),
                    $("#luckysheet-formula-functionrange-select").css({
                        left: y,
                        width: g - y - 1,
                        top: v,
                        height: k
                    }).show(),
                    W.scrollFreezen(b, [0, m])
            },
            rangedragged: function () { },
            rangeResizeObj: null,
            rangeResize: null,
            rangeResizeIndex: null,
            rangeResizexy: null,
            rangeResizeWinH: null,
            rangeResizeWinW: null,
            rangeResizeTo: null,
            rangeResizeDraging: function (e, n, t, l, a, o, s, u) {
                let d = this
                    , f = $("#luckysheet-scrollbar-y").scrollTop()
                    , m = $("#luckysheet-scrollbar-x").scrollLeft()
                    , g = nt(e.pageX, e.pageY)
                    , y = g[0] + m
                    , v = g[1] + f
                    , k = wt(v)
                    , b = k[1]
                    , w = k[0]
                    , x = k[2]
                    , C = kt(y)
                    , S = C[1]
                    , _ = C[0]
                    , T = C[2];
                if (y < 0 || v < 0)
                    return !1;
                let A = w - t[1]
                    , R = _ - t[0]
                    , I = t[5]
                    , F = t[3]
                    , N = t[4]
                    , D = t[2];
                if (l == "lt" || l == "lb") {
                    if (t[0] + t[2] < _)
                        return;
                    N = _,
                        D = t[2] - R,
                        N > t[2] + t[4] - S + _ ? (N = t[2] + t[4] - S + _,
                            D = t[2] - (t[2] + t[4] - S + _ - t[0])) : N <= 0 && (N = 0,
                                D = t[2] + t[0])
                }
                if (l == "rt" || l == "rb") {
                    if (t[6] - t[2] > S)
                        return;
                    D = t[2] + S - t[6],
                        D < S - _ - 1 ? D = S - _ - 1 : D >= s - N && (D = s - N)
                }
                if (l == "lt" || l == "rt") {
                    if (t[1] + t[3] < w)
                        return;
                    I = w,
                        F = t[3] - A,
                        I > t[3] + t[5] - b + w ? (I = t[3] + t[5] - b + w,
                            F = t[3] - (t[3] + t[5] - b + w - t[1])) : I <= 0 && (I = 0,
                                F = t[3] + t[1])
                }
                if (l == "lb" || l == "rb") {
                    if (t[7] - t[3] > b)
                        return;
                    F = t[3] + b - t[7],
                        F < b - w - 1 ? F = b - w - 1 : F >= u - I && (F = u - I)
                }
                let E = d.rangeResizeIndex
                    , P = {
                        top: I,
                        left: N,
                        height: F,
                        width: D
                    }
                    , z = d.getSelectedFromRange(P)
                    , O = bt(h.currentSheetIndex, z, d.rangetosheet)
                    , V = d.rangeResizeTo.find("span[rangeindex='" + E + "']").html(O);
                xr(d.rangeResizeTo[0]),
                    n.css(P).data("range", z)
            },
            getSelectedFromRange: function (e) {
                let n = e.top + 2
                    , t = e.top + e.height - 2
                    , l = e.left + 2
                    , a = e.left + e.width - 2;
                return {
                    row: [wt(n)[2], wt(t)[2]],
                    column: [kt(l)[2], kt(a)[2]]
                }
            },
            rangeResizeDragged: function (e, n, t, l, a, o) {
                let s = this;
                s.rangeResize = null,
                    $("#luckysheet-formula-functionrange-highlight-" + s.rangeResizeIndex).find(".luckysheet-selection-copy-hc").css("opacity", .03)
            },
            rangeMovexy: null,
            rangeMove: !1,
            rangeMoveObj: null,
            rangeMoveIndex: null,
            rangeMoveRangedata: null,
            rangeMoveDraging: function (e, n, t, l, a, o) {
                let s = this
                    , u = nt(e.pageX, e.pageY)
                    , d = $("#luckysheet-scrollbar-x").scrollLeft()
                    , f = $("#luckysheet-scrollbar-y").scrollTop()
                    , m = u[0] + d
                    , g = u[1] + f
                    , y = $(window).height() + f - a - o
                    , v = $(window).width() + d
                    , k = n[0]
                    , b = n[1]
                    , w = t.row[0] - k + wt(g)[2]
                    , x = t.row[1] - k + wt(g)[2]
                    , C = t.column[0] - b + kt(m)[2]
                    , S = t.column[1] - b + kt(m)[2];
                (w < 0 || g < 0) && (w = 0,
                    x = t.row[1] - t.row[0]),
                    (C < 0 || m < 0) && (C = 0,
                        S = t.column[1] - t.column[0]);
                let _ = h.visibledatarow;
                (x >= _[_.length - 1] || g > y) && (w = _.length - 1 - t.row[1] + t.row[0],
                    x = _.length - 1);
                let T = h.visibledatacolumn;
                (S >= T[T.length - 1] || m > v) && (C = T.length - 1 - t.column[1] + t.column[0],
                    S = T.length - 1);
                let A = C - 1 == -1 ? 0 : T[C - 1]
                    , R = T[S]
                    , I = w - 1 == -1 ? 0 : _[w - 1]
                    , F = _[x]
                    , N = s.rangeMoveIndex
                    , D = {
                        left: A,
                        width: R - A - 2,
                        top: I,
                        height: F - I - 2,
                        display: "block"
                    }
                    , E = s.getSelectedFromRange(D)
                    , P = bt(h.currentSheetIndex, E, s.rangetosheet)
                    , z = s.rangeResizeTo.find("span[rangeindex='" + N + "']").html(P);
                xr(s.rangeResizeTo[0]),
                    s.rangeMoveRangedata = E,
                    l.css(D)
            },
            rangeMoveDragged: function (e) {
                let n = this;
                n.rangeMove = !1,
                    $("#luckysheet-formula-functionrange-highlight-" + n.rangeMoveIndex).data("range", n.rangeMoveRangedata).find(".luckysheet-selection-copy-hc").css("opacity", .03)
            },
            functionHTMLIndex: 0,
            functionRangeIndex: null,
            findrangeindex: function (e, n) {
                let t = this
                    , l = /<span.*?>/g
                    , a = e.replace(l, "")
                    , o = n.replace(l, "");
                a = a.split("</span>"),
                    o = o.split("</span>"),
                    a.pop(),
                    o.pop();
                let s = t.functionRangeIndex
                    , u = 0
                    , d = o.length > a.length ? a.length : o.length
                    , f = o.length
                    , m = a.length;
                if (f == m) {
                    let g = s[0]
                        , y = o[g]
                        , v = a[g];
                    if (y == null)
                        return o.length <= g ? s = [o.length - 1, o.length - 1] : a.length <= g && (s = [a.length - 1, a.length - 1]),
                            s;
                    if (y.length == v.length)
                        return o[g + 1] != null && a[g + 1] != null && o[g + 1].length < a[g + 1].length && (s[0] = s[0] + 1,
                            s[1] = 1),
                            s;
                    if (y.length > v.length)
                        return y != null && a[g + 1] != null && a[g + 1].substr(0, 1) == '"' && (y.indexOf("{") > -1 || y.indexOf("}") > -1) && (s[0] = s[0] + 1,
                            s[1] = 1),
                            s;
                    if (y.length < v.length)
                        return s[1] > v.length && (s[1] = v.length),
                            s
                } else if (f > m) {
                    let g = s[0]
                        , y = o[g]
                        , v = a[g];
                    if (v == null)
                        if (a[g - 1].indexOf("{") > -1) {
                            s[0] = s[0] - 1;
                            let k = a[g - 1].search("{");
                            s[1] = s[1] + k
                        } else
                            s[0] = 0,
                                s[1] = 0;
                    else {
                        if (y.length == v.length)
                            return a[g + 1] != null && (a[g + 1].substr(0, 1) == '"' || a[g + 1].substr(0, 1) == "{" || a[g + 1].substr(0, 1) == "}") ? (s[0] = s[0] + 1,
                                s[1] = 1) : y != null && y.length > 2 && y.substr(0, 1) == '"' && y.substr(y.length - 1, 1) == '"' || (a[g] != null && a[g] == '")' || a[g] != null && a[g] == '"}' || a[g] != null && a[g] == "{)" ? s[1] = 1 : s[1] = v.length),
                                s;
                        if (y.length > v.length)
                            return a[g + 1] != null && (a[g + 1].substr(0, 1) == '"' || a[g + 1].substr(0, 1) == "{" || a[g + 1].substr(0, 1) == "}") && (s[0] = s[0] + 1,
                                s[1] = 1),
                                s;
                        if (y.length < v.length)
                            return s
                    }
                    return s
                } else if (f < m) {
                    let g = s[0]
                        , y = o[g]
                        , v = a[g];
                    if (y == null)
                        s[0] = a.length - 1,
                            v != null ? s[1] = v.length : s[1] = 1;
                    else {
                        if (y.length == v.length)
                            return o[g + 1] != null && (o[g + 1].substr(0, 1) == '"' || o[g + 1].substr(0, 1) == "{" || o[g + 1].substr(0, 1) == "}") ? s[1] = v.length : a[g + 1] != null && a[g + 1].substr(0, 1) == '"' && (a[g + 1].substr(0, 1) == "{" || a[g + 1].substr(0, 1) == "}") ? (s[0] = s[0] + 1,
                                s[1] = 1) : v != null && v.substr(0, 1) == '"' && v.substr(v.length - 1, 1) == '"' && y.substr(0, 1) == '"' && y.substr(y.length - 1, 1) == ")" || v != null && v.substr(0, 1) == "{" && v.substr(v.length - 1, 1) == "}" && y.substr(0, 1) == "{" && y.substr(y.length - 1, 1) == ")" ? s[1] = v.length : (s[0] = s[0] + m - f,
                                    a.length > o.length ? s[1] = a[g + 1].length : s[1] = 1),
                                s;
                        if (y.length > v.length)
                            return y != null && y.substr(0, 1) == '"' ? s[1] = v.length : a[g + 1] != null && /{.*?}/.test(a[g + 1]) ? (s[0] = s[0] + 1,
                                s[1] = a[g + 1].length) : y != null && a[g + 1].substr(0, 1) == '"' && (y.indexOf("{") > -1 || y.indexOf("}") > -1) ? (s[0] = s[0] + 1,
                                    s[1] = 1) : y != null && (y.indexOf("{") > -1 || y.indexOf("}") > -1) || (s[0] = s[0] + m - f - 1,
                                        s[1] = a[g - 1].length),
                                s;
                        if (y.length < v.length)
                            return s
                    }
                    return s
                }
                return null
            },
            setCaretPosition: function (e, n, t, moveToLast = 0) {
                try {

                    const editorElement = $('#luckysheet-rich-text-editor')[0];
                    const editorHasChildren = editorElement && editorElement.childElementCount > 0;
                    let targetNode = e.childNodes[n];
                    if (editorHasChildren && moveToLast) {
                        targetNode = editorElement.childNodes[editorElement.childNodes.length - 1].childNodes[0];
                    }
                    let l = e
                        , a = document.createRange()
                        , o = window.getSelection();
                    a.setStart(targetNode, t),
                        a.collapse(!0),
                        o.removeAllRanges(),
                        o.addRange(a),
                        l.focus()
                } catch (l) {
                    xr(this.rangeResizeTo[0])
                }
            },

            functionRange: function (e, n, t) {
                let l = this;
                if (window.getSelection) {
                    let a = window.getSelection()
                        , o = l.findrangeindex(n, t);
                    o == null ? (a.selectAllChildren(e.get(0)),
                        a.collapseToEnd()) : l.setCaretPosition(e.find("span").get(o[0]), 0, o[1])
                } else
                    document.selection && (l.functionRangeIndex.moveToElementText(e),
                        l.functionRangeIndex.collapse(!1),
                        l.functionRangeIndex.select())
            },
            functionInputHanddler: function (e, n, t) {
                if (de())
                    return;
                let l = this
                    , a = e
                    , o = n
                    , s = o.html()
                    , u = o.text()
                    , d = this.xssDeal;
                setTimeout(function () {
                    let f = o.text()
                        , m = f;
                    if (f = d(f),
                        f.length > 0 && f.substr(0, 1) == "=" && (t != 229 || f.length == 1)) {
                        if (f = l.functionHTMLGenerate(f),
                            s = l.functionHTMLGenerate(u),
                            window.getSelection) {
                            let g = window.getSelection();
                            if ($(g.anchorNode).is("div")) {
                                let y = $("#luckysheet-rich-text-editor span").length;
                                l.functionRangeIndex = [y - 1, $("#luckysheet-rich-text-editor").find("span").eq(y - 1).text().length]
                            } else
                                l.functionRangeIndex = [$(g.anchorNode).parent().index(), g.anchorOffset]
                        } else {
                            let g = document.selection.createRange();
                            l.functionRangeIndex = g
                        }
                        o.html(f),
                            l.functionRange(o, f, s),
                            l.canceFunctionrangeSelected(),
                            t != 46 && l.createRangeHightlight(),
                            a.html(f),
                            l.rangestart = !1,
                            l.rangedrag_column_start = !1,
                            l.rangedrag_row_start = !1,
                            l.rangeHightlightselected(o, t)
                    } else
                        u.substr(0, 1) != "=" && (a.attr("id") == "luckysheet-rich-text-editor" && a.html().substr(0, 5) == "<span" || (f = l.ltGtSignDeal(f),
                            a.html(f)))
                }, 1)
            },
            functionHTMLGenerate: function (e) {
                let n = this;
                return e.length == 0 || e.substr(0, 1) != "=" ? e : (n.functionHTMLIndex = 0,
                    '<span dir="auto" class="luckysheet-formula-text-color">=</span>' + n.functionHTML(e))
            },
            functionHTML: function (e) {
                let n = this;
                if (n.operatorjson == null) {
                    let d = n.operator.split("|")
                        , f = {};
                    for (let m = 0; m < d.length; m++)
                        f[d[m].toString()] = 1;
                    n.operatorjson = f
                }
                e.substr(0, 1) == "=" && (e = e.substr(1));
                let t = e.split("")
                    , l = 0
                    , a = ""
                    , o = ""
                    , s = !0
                    , u = {
                        bracket: 0,
                        comma: 0,
                        squote: 0,
                        dquote: 0,
                        braces: 0
                    };
                for (; l < t.length;) {
                    let d = t[l];
                    if (d == "(" && u.squote == 0 && u.dquote == 0 && u.braces == 0)
                        u.bracket += 1,
                            a.length > 0 ? o += '<span dir="auto" class="luckysheet-formula-text-func">' + a + '</span><span dir="auto" class="luckysheet-formula-text-lpar">(</span>' : o += '<span dir="auto" class="luckysheet-formula-text-lpar">(</span>',
                            a = "";
                    else if (d == ")" && u.squote == 0 && u.dquote == 0 && u.braces == 0)
                        u.bracket -= 1,
                            o += n.functionHTML(a) + '<span dir="auto" class="luckysheet-formula-text-rpar">)</span>',
                            a = "";
                    else if (d == "{" && u.squote == 0 && u.dquote == 0)
                        a += "{",
                            u.braces += 1;
                    else if (d == "}" && u.squote == 0 && u.dquote == 0)
                        a += "}",
                            u.braces -= 1;
                    else if (d == '"' && u.squote == 0)
                        u.dquote > 0 ? (a.length > 0 ? o += a + '"</span>' : o += '"</span>',
                            u.dquote -= 1,
                            a = "") : (u.dquote += 1,
                                a.length > 0 ? o += n.functionHTML(a) + '<span dir="auto" class="luckysheet-formula-text-string">"' : o += '<span dir="auto" class="luckysheet-formula-text-string">"',
                                a = "");
                    else if (d == "'" && u.dquote == 0)
                        a += "'",
                            u.squote = u.squote == 0 ? 1 : 0;
                    else if (d == "," && u.squote == 0 && u.dquote == 0 && u.braces == 0)
                        o += n.functionHTML(a) + '<span dir="auto" class="luckysheet-formula-text-comma">,</span>',
                            a = "";
                    else if (d == "&" && u.squote == 0 && u.dquote == 0 && u.braces == 0)
                        a.length > 0 ? (o += n.functionHTML(a) + '<span dir="auto" class="luckysheet-formula-text-calc">&</span>',
                            a = "") : o += '<span dir="auto" class="luckysheet-formula-text-calc">&</span>';
                    else if (d in n.operatorjson && u.squote == 0 && u.dquote == 0 && u.braces == 0) {
                        let f = "";
                        l + 1 < t.length && (f = t[l + 1]);
                        let m = l - 1
                            , g = null;
                        if (m >= 0)
                            do
                                g = t[m--];
                            while (m >= 0 && g == " ");
                        d + f in n.operatorjson ? (a.length > 0 ? (o += n.functionHTML(a) + '<span dir="auto" class="luckysheet-formula-text-calc">' + d + f + "</span>",
                            a = "") : o += '<span dir="auto" class="luckysheet-formula-text-calc">' + d + f + "</span>",
                            l++) : !/[^0-9]/.test(f) && d == "-" && (g == "(" || g == null || g == "," || g == " " || g in n.operatorjson) ? a += d : a.length > 0 ? (o += n.functionHTML(a) + '<span dir="auto" class="luckysheet-formula-text-calc">' + d + "</span>",
                                a = "") : o += '<span dir="auto" class="luckysheet-formula-text-calc">' + d + "</span>"
                    } else
                        a += d;
                    if (l == t.length - 1) {
                        if (n.iscelldata($.trim(a)))
                            o += '<span class="luckysheet-formula-functionrange-cell" rangeindex="' + n.functionHTMLIndex + '" dir="auto" style="color:' + Ul[n.functionHTMLIndex] + ';">' + a + "</span>",
                                n.functionHTMLIndex++;
                        else if (u.dquote > 0)
                            o += a + "</span>";
                        else if (a.indexOf("</span>") == -1 && a.length > 0) {
                            let f = /{.*?}/;
                            if (f.test($.trim(a))) {
                                let m = f.exec(a)[0]
                                    , g = a.search(f)
                                    , y = "";
                                g > 0 && (y += '<span dir="auto" class="luckysheet-formula-text-color">' + a.substr(0, g) + "</span>"),
                                    y += '<span dir="auto" style="color:#959a05" class="luckysheet-formula-text-array">' + m + "</span>",
                                    g + m.length < a.length && (y += '<span dir="auto" class="luckysheet-formula-text-color">' + a.substr(g + m.length, a.length) + "</span>"),
                                    o += y
                            } else
                                o += '<span dir="auto" class="luckysheet-formula-text-color">' + a + "</span>"
                        }
                    }
                    l++
                }
                return o
            },
            getfunctionParam: function (e) {
                let n = this;
                if (n.operatorjson == null) {
                    let m = n.operator.split("|")
                        , g = {};
                    for (let y = 0; y < m.length; y++)
                        g[m[y].toString()] = 1;
                    n.operatorjson = g
                }
                e.substr(0, 1) == "=" && (e = e.substr(1));
                let t = e.split("")
                    , l = 0
                    , a = ""
                    , o = ""
                    , s = {
                        bracket: 0,
                        comma: 0,
                        squote: 0,
                        dquote: 0,
                        compare: 0
                    }
                    , u = null
                    , d = []
                    , f = [];
                for (; l < t.length;) {
                    let m = t[l];
                    if (m == "(" && s.dquote == 0)
                        a.length > 0 && f.length == 0 ? (u = a.toUpperCase(),
                            f.push(1),
                            a = "") : f.length == 0 ? (f.push(0),
                                a = "") : (f.push(0),
                                    a += m);
                    else if (m == ")" && s.dquote == 0) {
                        let g = f.pop();
                        f.length == 0 ? (d.push(a),
                            a = "") : a += m
                    } else if (m == '"')
                        a += '"',
                            s.dquote > 0 ? (s.dquote -= 1,
                                a = "") : s.dquote += 1;
                    else if (m == "," && s.dquote == 0)
                        f.length <= 1 ? (d.push(a),
                            a = "") : a += ",";
                    else if (m in n.operatorjson && s.dquote == 0) {
                        let g = "";
                        l + 1 < t.length && (g = t[l + 1]);
                        let y = l - 1
                            , v = null;
                        if (y >= 0)
                            do
                                v = t[y--];
                            while (y >= 0 && v == " ");
                        !/[^0-9]/.test(g) && m == "-" && (v == "(" || v == null || v == "," || v == " " || v in n.operatorjson) ? s.dquote == 0 ? a += $.trim(m) : a += m : (o = "",
                            a = "")
                    } else
                        s.dquote == 0 ? a += $.trim(m) : a += m;
                    l++
                }
                return {
                    fn: u,
                    param: d
                }
            },
            calPostfixExpression: function (e) {
                if (e.length == 0)
                    return "";
                let n = [];
                for (let t = e.length - 1; t >= 0; t--) {
                    let l = e[t];
                    if (l in this.operatorjson) {
                        let a = n.pop()
                            , o = n.pop()
                            , s = "luckysheet_compareWith(" + o + ",'" + l + "', " + a + ")";
                        n.push(s)
                    } else
                        n.push(l)
                }
                return n.length > 0 ? n[0] : ""
            },
            checkBracketNum: function (e) {
                let n = e.match(/\(/g)
                    , t = e.match(/\)/g)
                    , l = e.match(/(['"])(?:(?!\1).)*?\1/g)
                    , a = e.match(/(['"])(?:(?!\1).)*?\1/g)
                    , o = 0
                    , s = 0;
                n != null && (o += n.length),
                    t != null && (s += t.length);
                let u = 0
                    , d = 0;
                if (l != null)
                    for (let f = 0; f < l.length; f++) {
                        let m = l[f].match(/\(/g);
                        m != null && (u += m.length)
                    }
                if (a != null)
                    for (let f = 0; f < a.length; f++) {
                        let m = a[f].match(/\)/g);
                        m != null && (d += m.length)
                    }
                return o -= u,
                    s -= d,
                    o == s
            },
            operatorPriority: {
                "^": 0,
                "%": 1,
                "*": 1,
                "/": 1,
                "+": 2,
                "-": 2
            },
            functionParserExe: function (e) {
                let n = this;
                return this.functionParser(e)
            },
            getExcelAddr: function (r, c) {
                let label = "";
                let col = c;
                while (col >= 0) {
                    label = String.fromCharCode((col % 26) + 65) + label;
                    col = Math.floor(col / 26) - 1;
                }
                return label + (r + 1);
            },
            functionParser: function (e, n) {
                let t = this;

                // build operator lookup once (static)
                if (t.operatorjson == null) {
                    const ops = t.operator.split("|"), v = {};
                    for (let k = 0; k < ops.length; k++) v[ops[k].toString()] = 1;
                    t.operatorjson = v;
                }

                if (e == null) return "";

                // remove leading = or =+ exactly like original
                if (e.substr(0, 2) == "=+") e = e.substr(2);
                else if (e.substr(0, 1) == "=") e = e.substr(1);

                // convert string to char array once
                const l = e.split("");
                let a = 0, o = "", s = "";
                const u = { bracket: 0, comma: 0, squote: 0, dquote: 0, compare: 0, braces: 0 };
                const d = [], f = [], m = [];
                let g = -1;

                // single-pass scanning with careful handling for quotes/braces/operators
                for (; a < l.length;) {
                    const y = l[a];

                    if (y == "(" && u.squote == 0 && u.dquote == 0 && u.braces == 0) {
                        if (o.length > 0 && m.length == 0) {
                            o = o.toUpperCase();
                            if (o.indexOf(":") > -1) {
                                const v = o.split(":");
                                s += "luckysheet_getSpecialReference(true,'" + $.trim(v[0]).replace(/'/g, "\\'") + "', luckysheet_function." + v[1] + ".f(#lucky#";
                            } else {
                                s += "luckysheet_function." + o + ".f(";
                            }
                            m.push(1);
                            o = "";
                        } else {
                            if (m.length == 0) { s += "("; m.push(0); o = ""; }
                            else { m.push(0); o += y; }
                        }
                    }
                    else if (y == ")" && u.squote == 0 && u.dquote == 0 && u.braces == 0) {
                        const v = m.pop();
                        if (m.length == 0) {
                            let k = t.functionParser(o, n);
                            if (k.indexOf("#lucky#") > -1) k = k.replace(/#lucky#/g, "") + ")";
                            s += k + ")";
                            o = "";
                        } else o += y;
                    }
                    else if (y == "{" && u.squote == 0 && u.dquote == 0) { o += "{"; u.braces += 1; }
                    else if (y == "}" && u.squote == 0 && u.dquote == 0) { o += "}"; u.braces -= 1; }
                    else if (y == '"' && u.squote == 0) {
                        if (u.dquote > 0) {
                            if (a < l.length - 1 && l[a + 1] == '"') { a++; o += "\x7F"; }
                            else { u.dquote -= 1; o += '"'; }
                        } else { u.dquote += 1; o += '"'; }
                    }
                    else if (y == "'" && u.dquote == 0) {
                        o += "'";
                        if (u.squote > 0) {
                            if (g == a - 1) return "";
                            if (a < l.length - 1 && l[a + 1] == "'") { a++; o += "'"; }
                            else {
                                if (l[a - 1] == "'") return "";
                                u.squote -= 1;
                            }
                        } else {
                            u.squote += 1;
                            g = a;
                        }
                    }
                    else if (y == "," && u.squote == 0 && u.dquote == 0 && u.braces == 0) {
                        if (m.length <= 1) {
                            let v = t.functionParser(o, n);
                            if (v.indexOf("#lucky#") > -1) v = v.replace(/#lucky#/g, "") + ")";
                            s += v + ",";
                            o = "";
                        } else o += ",";
                    }
                    else if (y in t.operatorjson && u.squote == 0 && u.dquote == 0 && u.braces == 0) {
                        let v = "", k = t.operatorPriority;
                        if (a + 1 < l.length && (v = l[a + 1]), (y + v) in t.operatorjson) {
                            if (m.length == 0) {
                                if ($.trim(o).length > 0) f.unshift(t.functionParser($.trim(o), n));
                                else if ($.trim(s).length > 0) f.unshift($.trim(s));
                                if (d[0] in t.operatorjson) {
                                    let b = k[d[0]];
                                    while (d.length > 0 && b != null) {
                                        f.unshift(d.shift());
                                        b = k[d[0]];
                                    }
                                }
                                d.unshift(y + v);
                                s = ""; o = "";
                            } else o += y + v;
                            a++;
                        } else if (m.length == 0) {
                            if ($.trim(o).length > 0) f.unshift(t.functionParser($.trim(o), n));
                            else if ($.trim(s).length > 0) f.unshift($.trim(s));
                            if (d[0] in t.operatorjson) {
                                let b = k[d[0]];
                                b = b == null ? 1e3 : b;
                                let w = k[y];
                                for (w = w == null ? 1e3 : w; d.length > 0 && w >= b;) {
                                    f.unshift(d.shift());
                                    b = k[d[0]];
                                    b = b == null ? 1e3 : b;
                                }
                            }
                            d.unshift(y);
                            s = ""; o = "";
                        } else o += y;
                    }
                    else {
                        o += y;
                    }

                    // End-of-string finalization
                    if (a == l.length - 1) {
                        let v = "", k = $.trim(o).replace(/'/g, "\\'");
                        if (t.iscelldata(k) && k.substr(0, 1) != ":") {
                            v = "luckysheet_getcelldata('" + k + "')";
                            if (typeof n == "function") n(k);
                        } else if (k.substr(0, 1) == ":") {
                            k = k.substr(1);
                            if (t.iscelldata(k)) v = "luckysheet_getSpecialReference(false," + s + ",'" + k + "')";
                        } else {
                            o = $.trim(o);
                            const bRx = /{.*?}/;
                            if (bRx.test(o) && o.substr(0, 1) != '"' && o.substr(o.length - 1, 1) != '"') {
                                const w = bRx.exec(o)[0], x = o.search(bRx);
                                if (x > 0) v += o.substr(0, x);
                                v += "luckysheet_getarraydata('" + w + "')";
                                if (x + w.length < o.length) v += o.substr(x + w.length, o.length);
                            } else v = o;
                        }
                        if (v.length > 0) f.unshift(v);
                        if (d.length > 0) {
                            if (s.length > 0) { f.unshift(s); s = ""; }
                            while (d.length > 0) f.unshift(d.shift());
                        }
                        s = f.length > 0 ? t.calPostfixExpression(f) : s + v;
                    }

                    a++;
                }

                return s;
            },

            insertUpdateDynamicArray: function (e) {
                let n = e.r
                    , t = e.c
                    , l = e.index;
                l == null && (l = h.currentSheetIndex);
                let s = Ft()[K(l)].dynamicArray;
                s == null && (s = []);
                for (let u = 0; u < s.length; u++) {
                    let d = s[u];
                    if (d.r == n && d.c == t && d.index == l)
                        return d.data = e.data,
                            d.f = e.f,
                            s
                }
                return s.push(e),
                    s
            },
            addFunctionGroup: function (e, n, t, l) {
                l == null && (l = h.currentSheetIndex);
                let a = Ft()
                    , o = a[K(l)];
                o.calcChain == null && (o.calcChain = []);
                const _afgExists = o.calcChain.some(x => x.r === e && x.c === n && x.index === l);
                if (_afgExists) return;
                let s = {
                    r: e,
                    c: n,
                    index: l,
                    func: t
                };
                    this._depChainEdit(e, n, l, true, () => { o.calcChain.push(s); this._calcChainAppended(o.calcChain); }),
                    ne.saveParam("fc", l, JSON.stringify(s), {
                        op: "add",
                        pos: o.calcChain.length - 1
                    }),
                    Wn(a);
                if (this._dependencyMarkDirty && this._dependencyIndexEnabled()) {
                    try {
                        const idx = this._dependencyEnsureState();
                        if (idx.initialized && idx.valid) {
                            this._dependencyMarkDirty(e, n, l);
                        }
                    } catch (err) { }
                }
            },
            getAllDependentFunctionGroup: function (sheetIndices) {
                let e = Ft(), // Assuming Ft() returns all sheets
                    n = [];

                for (let t = 0; t < e.length; t++) {
                    if (!sheetIndices.includes(e[t].index)) continue; // Skip sheets not in the provided array

                    let l = e[t],
                        a = l.calcChain;

                    if (a) {
                        let s = [];
                        a.forEach((u, d) => {
                            typeof u === "string" ? s.push(JSON.parse(u)) : s.push(u);
                        });
                        a = l.calcChain = s;
                    }

                    let o = l.dynamicArray_compute;
                    a = a || [];
                    o = o || [];

                    n = n.concat(a);

                    for (let s = 0; s < o.length; s++) {
                        let u = o[s]; // Fixed to use o[s] instead of o[0]
                        n.push({
                            r: u.r,
                            c: u.c,
                            index: u.index
                        });
                    }
                }

                return n;
            },
            getAllFunctionGroup: function () {
                let e = Ft()
                    , n = [];
                for (let t = 0; t < e.length; t++) {
                    let l = e[t]
                        , a = l.calcChain;
                    if (a) {
                        let s = [];
                        a.forEach((u, d) => {
                            typeof u == "string" ? s.push(JSON.parse(u)) : s.push(u)
                        }
                        ),
                            a = l.calcChain = s
                    }
                    let o = l.dynamicArray_compute;
                    a == null && (a = []),
                        o == null && (o = []),
                        n = n.concat(a);
                    for (let s = 0; s < o.length; s++) {
                        let u = o[s];
                        n.push({
                            r: u.r,
                            c: u.c,
                            index: u.index
                        })
                    }
                }
                return n
            },
            getFunctionGroup: function (e) {
                e == null && (e = h.currentSheetIndex);
                let t = Ft()[K(e)];
                return t.calcChain == null ? [] : t.calcChain
            },
            getAllDependentSheetsFromSheet: function (sheetIndex, formulaOrValue) {
                if (!window.luckysheet_dependentsheets_cache) {
                    window.luckysheet_dependentsheets_cache = {};
                }

                const allSheets = Ft() || [];
                const validSheetIndexes = new Set(allSheets.map(s => s.index));

                // Helper: recursively collect all dependents from cachedRefs
                function getRecursiveDependents(refIndexes) {
                    const resultSet = new Set(refIndexes);
                    const queue = [...refIndexes];

                    while (queue.length > 0) {
                        const current = queue.shift();
                        const deps = window.luckysheet_dependentsheets_cache[current] || [];
                        for (const dep of deps) {
                            if (!resultSet.has(dep) && validSheetIndexes.has(dep)) {
                                resultSet.add(dep);
                                queue.push(dep);
                            }
                        }
                    }

                    return Array.from(resultSet).filter(idx => validSheetIndexes.has(idx));
                }

                function formulaContainsSheet(sheetName, formula) {
                    const quotedName = sheetName.replace(/'/g, "''");
                    const unquoted = sheetName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                    const quoted = `'${quotedName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'`;
                    const pattern = new RegExp(String.raw`(?:(?:\[[^\]]+\])\s*)?(?:${quoted}|${unquoted})!`, 'g');
                    return pattern.test(formula);
                }

                // Step 1: If cache exists, expand recursively
                let cachedRefs = window.luckysheet_dependentsheets_cache[sheetIndex];
                if (cachedRefs && cachedRefs.length > 0) {
                    // Filter invalid indexes
                    cachedRefs = cachedRefs.filter(idx => validSheetIndexes.has(idx));

                    // Expand recursively to include all indirect dependents
                    const allDependents = getRecursiveDependents(cachedRefs.concat(sheetIndex));

                    // Update cache for current sheet
                    window.luckysheet_dependentsheets_cache[sheetIndex] = allDependents;

                    // Update cache for sheets referenced in formulaOrValue
                    if (formulaOrValue && typeof formulaOrValue === "string" && formulaOrValue.includes("!")) {
                        const matches = formulaOrValue.matchAll(/(?:'([^']+)'|([A-Za-z0-9_]+))!/g);
                        for (const match of matches) {
                            const refSheetName = match[1] || match[2];
                            const refSheet = allSheets.find(s => s.name === refSheetName);
                            if (refSheet && refSheet.index !== sheetIndex) {
                                if (!window.luckysheet_dependentsheets_cache[refSheet.index]) {
                                    window.luckysheet_dependentsheets_cache[refSheet.index] = [];
                                }
                                const depSet = new Set(window.luckysheet_dependentsheets_cache[refSheet.index]);
                                depSet.add(sheetIndex);
                                window.luckysheet_dependentsheets_cache[refSheet.index] = Array.from(depSet)
                                    .filter(idx => validSheetIndexes.has(idx));
                            }
                        }
                    }

                    return allDependents;
                }

                // Step 2: Build dependency graph if cache doesn't exist
                const dependencyMap = new Map();
                for (const sheet of allSheets) {
                    if (!sheet.data || !sheet.name) continue;

                    const references = new Set();
                    for (const row of sheet.data || []) {
                        for (const cell of row || []) {
                            if (!cell?.f) continue;
                            for (const targetSheet of allSheets) {
                                if (!targetSheet.name || targetSheet.index === sheet.index) continue;
                                //const refRegex = new RegExp(`(?:'${targetSheet.name}'|${targetSheet.name})!\\$?[A-Z]+\\$?\\d+(?::\\$?[A-Z]+\\$?\\d+)?`, 'g');
                                const isExist = formulaContainsSheet(targetSheet.name, cell.f);
                                if (isExist) {
                                    references.add(targetSheet.index);
                                }
                            }
                        }
                    }
                    dependencyMap.set(sheet.index, references);
                }

                // Step 3: Traverse reverse dependencies
                const result = new Set([sheetIndex]);
                const queue = [sheetIndex];

                while (queue.length > 0) {
                    const current = queue.shift();
                    for (const [sheetIdx, refs] of dependencyMap.entries()) {
                        if (refs.has(current) && !result.has(sheetIdx)) {
                            result.add(sheetIdx);
                            queue.push(sheetIdx);
                        }
                    }
                }

                // Step 4: Update caches for sheets referenced in formulaOrValue
                if (formulaOrValue && typeof formulaOrValue === "string" && formulaOrValue.includes("!")) {
                    const matches = formulaOrValue.matchAll(/(?:'([^']+)'|([A-Za-z0-9_]+))!/g);
                    for (const match of matches) {
                        const refSheetName = match[1] || match[2];
                        const refSheet = allSheets.find(s => s.name === refSheetName);
                        if (refSheet && refSheet.index !== sheetIndex) {
                            if (!window.luckysheet_dependentsheets_cache[refSheet.index]) {
                                window.luckysheet_dependentsheets_cache[refSheet.index] = [];
                            }
                            const depSet = new Set(window.luckysheet_dependentsheets_cache[refSheet.index]);
                            depSet.add(sheetIndex);
                            window.luckysheet_dependentsheets_cache[refSheet.index] = Array.from(depSet)
                                .filter(idx => validSheetIndexes.has(idx));
                        }
                    }
                }

                // Step 5: Update cache for current sheet and return
                const finalResult = Array.from(result).filter(idx => validSheetIndexes.has(idx));
                window.luckysheet_dependentsheets_cache[sheetIndex] = finalResult;

                return finalResult;
            },
            getAllDependents: function (sheetIndex, row, col, visited = new Set()) {
                const dependents = [];
                if (!h || !h.luckysheetfile) return dependents;

                const sheets = h.luckysheetfile;

                for (const sheet of sheets) {
                    let calcChain = sheet.calcChain || [];
                    // Parse any JSON strings
                    calcChain = calcChain.map(u => typeof u === "string" ? JSON.parse(u) : u);

                    for (const funcCell of calcChain) {
                        const formulaText = funcCell.func && funcCell.func[2];
                        if (!formulaText) continue;

                        // Match all references like A1, $B$2, Sheet2!A1, 'Sheet Name'!B2:B5
                        const matches = formulaText.match(/(?:'([^']+)'|([A-Za-z0-9_]+))?!?\$?[A-Z]+\$?\d+(?::\$?[A-Z]+\$?\d+)?/g);
                        if (!matches) continue;

                        for (const ref of matches) {
                            let refSheetName = null, refRange = null;

                            if (ref.includes("!")) {
                                [refSheetName, refRange] = ref.split("!");
                                refSheetName = refSheetName.replace(/'/g, "");
                            } else {
                                refRange = ref;
                            }

                            // Parse range string to row/col
                            const ranges = p.getcellrange(refRange, sheet.index);
                            if (!ranges) continue;

                            const refSheet = refSheetName
                                ? sheets.find(s => s.name === refSheetName)
                                : sheets.find(s => s.index === sheetIndex);

                            if (!refSheet) continue;

                            for (let r = ranges.row[0]; r <= ranges.row[1]; r++) {
                                for (let c = ranges.column[0]; c <= ranges.column[1]; c++) {
                                    if (refSheet.index === sheetIndex && r === row && c === col) {
                                        const key = `${funcCell.index}_${funcCell.r}_${funcCell.c}`;
                                        if (!visited.has(key)) {
                                            visited.add(key);

                                            dependents.push({
                                                sheetIndex: funcCell.index,
                                                row: funcCell.r,
                                                col: funcCell.c,
                                                formula: formulaText
                                            });

                                            // Recursive lookup
                                            const deeper = this.getAllDependents(funcCell.index, funcCell.r, funcCell.c, visited);
                                            dependents.push(...deeper);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }

                return dependents;
            },
            updateFunctionGroup: function (e, n, t) {
                t == null && (t = h.currentSheetIndex);
                let l = Ft()
                    , o = l[K(t)].calcChain;
                if (o != null)
                    for (let s = 0; s < o.length; s++) {
                        let u = o[s];
                        if (u.r == e && u.c == n && u.index == t) {
                            ne.saveParam("fc", t, JSON.stringify(u), {
                                op: "update",
                                pos: s
                            });
                            break
                        }
                    }
                Wn(l)
            },
            insertUpdateFunctionGroup: function (e, n, t) {
                t == null && (t = h.currentSheetIndex);
                if (this._dependencyMarkDirty && this._dependencyIndexEnabled()) {
                    try {
                        const idx = this._dependencyEnsureState();
                        const key = "r" + e + "c" + n + "i" + t;
                        const oldMeta = idx.dependencies[key];
                        const cur = zl(e, n, t);
                        if (idx.initialized && idx.valid && (!oldMeta || (cur && cur !== oldMeta.formula))) {
                            this._dependencyMarkDirty(e, n, t);
                        }
                    } catch (err) { }
                }
                let l = Ft()
                    , a = l[K(t)]
                    , o = a.calcChain;
                o == null && (o = []);
                // (custom) O(1) hit through the calcChain position index; misses use the scan below
                let _cp = this._calcChainPos(o, e, n);
                if (_cp > -1 && o[_cp].index == t) {
                    ne.saveParam("fc", t, JSON.stringify(o[_cp]), {
                        op: "update",
                        pos: _cp
                    });
                    return
                }
                for (let u = 0; u < o.length; u++) {
                    let d = o[u];
                    if (d.r == e && d.c == n && d.index == t) {
                        ne.saveParam("fc", t, JSON.stringify(d), {
                            op: "update",
                            pos: u
                        });
                        return
                    }
                }
                let s = {
                    r: e,
                    c: n,
                    index: t
                };
                this._depChainEdit(e, n, t, true, () => { o.push(s); this._calcChainAppended(o); a.calcChain = o; }),
                    ne.saveParam("fc", t, JSON.stringify(s), {
                        op: "add",
                        pos: a.calcChain.length - 1
                    }),
                    Wn(l)
            },
            isFunctionRangeSave: !1,
            isFunctionRangeSimple: function (e, n, t, l, a) {
                if (e == null || e.length == 0)
                    return;
                let o = e.split(/==|!=|<>|<=|>=|[,()=+-\/*%&^><]/g);
                if (o.length > 0)
                    for (let s = 0; s < o.length; s++) {
                        let u = o[s];
                        u.length <= 1 || u.substr(0, 1) == '"' && u.substr(u.length - 1, 1) == '"' || this.isFunctionRangeSaveChange(u, n, t, l, a)
                    }
            },
            isFunctionRangeSimple1: function (e, n, t, l, a) {
                let o = this;
                if (o.operatorjson == null) {
                    let v = o.operator.split("|")
                        , k = {};
                    for (let b = 0; b < v.length; b++)
                        k[v[b].toString()] = 1;
                    o.operatorjson = k
                }
                e.substr(0, 1) == "=" && (e = e.substr(1));
                let s = e.split("")
                    , u = 0
                    , d = ""
                    , f = ""
                    , m = !0
                    , g = {
                        bracket: 0,
                        comma: 0,
                        squote: 0,
                        dquote: 0
                    }
                    , y = Ft();
                for (; u < s.length;) {
                    let v = s[u];
                    if (v == "(" && g.dquote == 0)
                        g.bracket += 1,
                            d.length > 0 ? f += "luckysheet_function." + d.toUpperCase() + ".f(" : f += "(",
                            d = "";
                    else if (v == ")" && g.dquote == 0)
                        g.bracket -= 1,
                            f += o.isFunctionRangeSimple(d, n, t, l, a) + ")",
                            d = "";
                    else if (v == "," && g.dquote == 0)
                        f += o.isFunctionRangeSimple(d, n, t, l, a) + ",",
                            d = "";
                    else if (v in o.operatorjson && g.dquote == 0) {
                        let k = "";
                        u + 1 < s.length && (k = s[u + 1]),
                            v + k in o.operatorjson ? (d.length > 0 ? (f += o.isFunctionRangeSimple(d, n, t, l, a) + v + k,
                                d = "") : f += v + k,
                                u++) : d.length > 0 ? (f += o.isFunctionRangeSimple(d, n, t, l, a) + v,
                                    d = "") : f += v
                    } else
                        d += v;
                    u == s.length - 1 && o.iscelldata($.trim(d)) && o.isFunctionRangeSaveChange(d, n, t, l, a),
                        u++
                }
                return f
            },
            isFunctionRangeSelect: function (e, n, t, l, a) {
                if (e == null || e == "")
                    return;
                l == null && (l = h.currentSheetIndex),
                    a == null && (a = {});
                let o = this
                    , s = e.toUpperCase()
                    , u = s.indexOf("INDIRECT(") > -1 || s.indexOf("OFFSET(") > -1 || s.indexOf("INDEX(") > -1;
                if (e in this.formulaContainCellList) {
                    let d = this.formulaContainCellList[e];
                    if (u)
                        if (d.__LuckyisOff__ == !0)
                            for (let m in d)
                                m != "__LuckyisOff__" && this.isFunctionRangeSaveChange(m, n, t, l, a);
                        else
                            this.isFunctionRange(e, n, t, l, a, function (m) {
                                o.addToCellList(e, m)
                            }),
                                d.__LuckyisOff__ = !0;
                    else
                        for (let f in d)
                            f != "__LuckyisOff__" && this.isFunctionRangeSaveChange(f, n, t, l, a);
                    return
                }
                u ? this.isFunctionRange(e, n, t, l, a) : this.isFunctionRangeSimple(e, n, t, l, a)
            },
            isFunctionRange: function (e, n, t, l, a, o) {
                let s = this;
                if (s.operatorjson == null) {
                    let x = s.operator.split("|")
                        , C = {};
                    for (let S = 0; S < x.length; S++)
                        C[x[S].toString()] = 1;
                    s.operatorjson = C
                }
                e.substr(0, 1) == "=" && (e = e.substr(1));
                let u = e.split("")
                    , d = 0
                    , f = ""
                    , m = ""
                    , g = !0
                    , y = {
                        bracket: 0,
                        comma: 0,
                        squote: 0,
                        dquote: 0,
                        compare: 0,
                        braces: 0
                    }
                    , v = []
                    , k = []
                    , b = []
                    , w = -1;
                for (; d < u.length;) {
                    let x = u[d];
                    if (x == "(" && y.squote == 0 && y.dquote == 0 && y.braces == 0)
                        if (f.length > 0 && b.length == 0) {
                            if (f = f.toUpperCase(),
                                f.indexOf(":") > -1) {
                                let C = f.split(":");
                                m += "luckysheet_getSpecialReference(true,'" + $.trim(C[0]).replace(/'/g, "\\'") + "', luckysheet_function." + C[1] + ".f(#lucky#"
                            } else
                                m += "luckysheet_function." + f + ".f(";
                            b.push(1),
                                f = ""
                        } else
                            b.length == 0 ? (m += "(",
                                b.push(0),
                                f = "") : (b.push(0),
                                    f += x);
                    else if (x == ")" && y.squote == 0 && y.dquote == 0 && y.braces == 0) {
                        let C = b.pop();
                        if (b.length == 0) {
                            let S = s.isFunctionRange(f, n, t, l, a, o);
                            S.indexOf("#lucky#") > -1 && (S = S.replace(/#lucky#/g, "") + ")"),
                                m += S + ")",
                                f = ""
                        } else
                            f += x
                    } else if (x == "{" && y.squote == 0 && y.dquote == 0)
                        f += "{",
                            y.braces += 1;
                    else if (x == "}" && y.squote == 0 && y.dquote == 0)
                        f += "}",
                            y.braces -= 1;
                    else if (x == '"' && y.squote == 0)
                        y.dquote > 0 ? d < u.length - 1 && u[d + 1] == '"' ? (d++,
                            f += "\x7F") : (y.dquote -= 1,
                                f += '"') : (y.dquote += 1,
                                    f += '"');
                    else if (x == "'" && y.dquote == 0)
                        f += "'",
                            y.squote > 0 ? d < u.length - 1 && u[d + 1] == "'" ? (d++,
                                f += "'") : y.squote -= 1 : (y.squote += 1,
                                    w = d);
                    else if (x == "," && y.squote == 0 && y.dquote == 0 && y.braces == 0)
                        if (b.length <= 1) {
                            let C = s.isFunctionRange(f, n, t, l, a, o);
                            C.indexOf("#lucky#") > -1 && (C = C.replace(/#lucky#/g, "") + ")"),
                                m += C + ",",
                                f = ""
                        } else
                            f += ",";
                    else if (x in s.operatorjson && y.squote == 0 && y.dquote == 0 && y.braces == 0) {
                        let C = ""
                            , S = s.operatorPriority;
                        if (d + 1 < u.length && (C = u[d + 1]),
                            x + C in s.operatorjson) {
                            if (b.length == 0) {
                                if ($.trim(f).length > 0 ? k.unshift(s.isFunctionRange($.trim(f), n, t, l, a, o)) : $.trim(m).length > 0 && k.unshift($.trim(m)),
                                    v[0] in s.operatorjson) {
                                    let _ = S[v[0]];
                                    for (; v.length > 0 && _ != null;)
                                        k.unshift(v.shift()),
                                            _ = S[v[0]]
                                }
                                v.unshift(x + C),
                                    m = "",
                                    f = ""
                            } else
                                f += x + C;
                            d++
                        } else if (b.length == 0) {
                            if ($.trim(f).length > 0 ? k.unshift(s.isFunctionRange($.trim(f), n, t, l, a, o)) : $.trim(m).length > 0 && k.unshift($.trim(m)),
                                v[0] in s.operatorjson) {
                                let _ = S[v[0]];
                                _ = _ == null ? 1e3 : _;
                                let T = S[x];
                                for (T = T == null ? 1e3 : T; v.length > 0 && T >= _;)
                                    k.unshift(v.shift()),
                                        _ = S[v[0]],
                                        _ = _ == null ? 1e3 : _
                            }
                            v.unshift(x),
                                m = "",
                                f = ""
                        } else
                            f += x
                    } else
                        y.dquote == 0 && y.squote == 0 ? f += $.trim(x) : f += x;
                    if (d == u.length - 1) {
                        let C = ""
                            , S = $.trim(f).replace(/'/g, "\\'");
                        if (s.iscelldata(S) && S.substr(0, 1) != ":")
                            C = "luckysheet_getcelldata('" + S + "')",
                                s.isFunctionRangeSaveChange(f, n, t, l, a);
                        else if (S.substr(0, 1) == ":")
                            S = S.substr(1),
                                s.iscelldata(S) && (C = "luckysheet_getSpecialReference(false," + m + ",'" + S + "')");
                        else {
                            f = $.trim(f);
                            let _ = /{.*?}/;
                            if (_.test(f) && f.substr(0, 1) != '"' && f.substr(f.length - 1, 1) != '"') {
                                let T = _.exec(f)[0]
                                    , A = f.search(_)
                                    , R = "";
                                A > 0 && (C += f.substr(0, A)),
                                    C += "luckysheet_getarraydata('" + T + "')",
                                    A + T.length < f.length && (C += f.substr(A + T.length, f.length))
                            } else
                                C = f
                        }
                        if (C.length > 0 && k.unshift(C),
                            v.length > 0)
                            for (m.length > 0 && (k.unshift(m),
                                m = ""); v.length > 0;)
                                k.unshift(v.shift());
                        k.length > 0 ? m = s.calPostfixExpression(k) : m += C
                    }
                    d++
                }
                return s.checkSpecialFunctionRange(m, n, t, l, a, o),
                    m
            },
            isFunctionRangeSaveChange: function (e, n, t, l, a) {
                let o = this;
                if (n != null && t != null) {
                    let s = o.getcellrange($.trim(e), l);
                    if (s == null)
                        return;
                    let u = s.row
                        , d = s.column
                        , f = s.sheetIndex;
                    if (n + "_" + t in a && (l == f || l == null)) {
                        let m = !1;
                        for (let g = u[0]; g <= u[1]; g++)
                            for (let y = d[0]; y <= d[1]; y++)
                                g + "_" + y in a && a[g + "_" + y].r == n && a[g + "_" + y].c == t && (m = !0);
                        m ? o.isFunctionRangeSave = o.isFunctionRangeSave || !0 : o.isFunctionRangeSave = o.isFunctionRangeSave || !1
                    } else
                        n >= u[0] && n <= u[1] && t >= d[0] && t <= d[1] && (l == f || l == null) ? o.isFunctionRangeSave = o.isFunctionRangeSave || !0 : o.isFunctionRangeSave = o.isFunctionRangeSave || !1
                } else
                    o.isFunctionRangeSave = o.isFunctionRangeSave || !1
            },
            checkSpecialFunctionRange: function (e, n, t, l, a, o) {
                if (e.substr(0, 30) == "luckysheet_getSpecialReference" || e.substr(0, 20) == "luckysheet_function.") {
                    if (e.substr(0, 20) == "luckysheet_function.") {
                        let s = e.split(".")[1];
                        if (s != null && (s = s.toUpperCase(),
                            s != "INDIRECT" && s != "OFFSET" && s != "INDEX"))
                            return
                    }
                    try {
                        h.calculateSheetIndex = l;
                        let s = new Function("return " + e)();
                        s instanceof Object && s.startCell != null && (s = s.startCell);
                        let u = $.trim(s);
                        this.iscelldata(u) && typeof o == "function" && o(u)
                    } catch (s) { }
                }
            },
            execvertex: {},
            execFunctionGroupData: null,
            execFunctionExist: null,
            formulaContainSheetList: {},
            formulaContainCellList: {},
            cellTextToIndexList: {},
            addToCellList: function (e, n) {
                e == null || e.length == 0 || n == null || n.length == 0 || (this.formulaContainCellList == null && (this.formulaContainCellList = {}),
                    this.formulaContainCellList[e] == null && (this.formulaContainCellList[e] = {}),
                    this.formulaContainCellList[e][n] = 1)
            },
            addToCellIndexList: function (e, n) {
                e == null || e.length == 0 || n == null || (this.cellTextToIndexList == null && (this.cellTextToIndexList = {}),
                    e.indexOf("!") > -1 ? (e = e.replace(/\\'/g, "'").replace(/''/g, "'"),
                        this.cellTextToIndexList[e] = n) : this.cellTextToIndexList[e + "_" + n.sheetIndex] = n)
            },
            addToSheetIndexList: function (e, n, t) {
                e == null || e.length == 0 || ((n == null || n.length == 0) && (n = h.currentSheetIndex),
                    (t == null || t.length == 0) && (t = ""),
                    this.formulaContainSheetList == null && (this.formulaContainSheetList = {}),
                    this.formulaContainSheetList[e] == null && (this.formulaContainSheetList[e] = {}),
                    this.formulaContainSheetList[e][n] = t)
            },
            execFunctionGlobalData: {},
            execFunctionGroupForce: function (e) {
                e ? this.execFunctionGroup(void 0, void 0, void 0, void 0, void 0, !0) : this.execFunctionGroup(void 0, void 0, void 0, void 0, void 0, false, undefined, false)
            },
            execFunctionGroupForceChanged: function (e) {
                this.execFunctionGroupChanged();
                //this.execFunctionGroup();
            },


                        circulareReferences: function () {
                const s = this;
                const sheetsInfo = Ft() || [];
                const nameOf = (idx) => { const sh = sheetsInfo.find(x => String(x.index) === String(idx)); return sh ? sh.name : idx; };
                const addrOf = (r, c) => { try { return s.getExcelAddr(r, c); } catch (err) { return "R" + (r + 1) + "C" + (c + 1); } };
                const colName = (ci) => { let n = ci, t = ""; do { t = String.fromCharCode(65 + (n % 26)) + t; n = Math.floor(n / 26) - 1; } while (n >= 0); return t; };
                const rangeLabel = (si, r0, r1, c0, c1, tokenText) => {
                    if (tokenText) return tokenText;
                    const a = colName(c0) + (r0 + 1);
                    const b = (r0 === r1 && c0 === c1) ? "" : ":" + colName(c1) + (r1 + 1);
                    return nameOf(si) + "!" + a + b;
                };
                const formulaAt = (r, c, index) => {
                    try { if (typeof zl === 'function') { const f = zl(r, c, index); if (f != null && f !== '') return f; } } catch (err) {}
                    const sh = sheetsInfo.find(x => String(x.index) === String(index));
                    const cd = (sh && Array.isArray(sh.celldata)) ? sh.celldata.find(x => x && x.r === r && x.c === c) : null;
                    return (cd && cd.v && cd.v.f) || null;
                };
                let nodes = null;
                // ---------- fast path: maintained dependency index ----------
                try {
                    if (s._dependencyIndexEnabled && s._dependencyIndexEnabled() && s._dependencyGet && s._dependencyTryBuildGraph) {
                        const idx = s._dependencyGet();
                        if (idx && idx.valid && idx.dependencies) {
                            const execSet = {};
                            let seedCount = 0;
                            for (const fk in idx.dependencies) { execSet[fk] = 1; seedCount++; }
                            if (seedCount > 0) {
                                const g = s._dependencyTryBuildGraph(execSet, { recomputeAllOnEmpty: false });
                                if (g && g.nodes) {
                                    for (const nk in g.nodes) {
                                        const gn = g.nodes[nk];
                                        gn.formula = formulaAt(gn.r, gn.c, gn.index) || gn.calc_funcStr || '';
                                        const refs = [];
                                        const rr = gn.refRanges || [];
                                        for (const rg of rr) refs.push({ si: rg.si, r0: rg.r0, r1: rg.r1, c0: rg.c0, c1: rg.c1, label: rangeLabel(rg.si, rg.r0, rg.r1, rg.c0, rg.c1, null) });
                                        gn.refs = refs;
                                    }
                                    nodes = g.nodes;
                                }
                            }
                        }
                    }
                } catch (err) { nodes = null; }
                // ---------- fallback: compact generic-token graph ----------
                if (!nodes) {
                    let cells = [];
                    try { cells = s.getAllFunctionGroup() || []; } catch (err) { cells = []; }
                    nodes = {};
                    const bySheet = {};
                    for (let i = 0; i < cells.length; i++) {
                        const T = cells[i];
                        if (!T || T.r == null || T.c == null || T.index == null) continue;
                        const key = "r" + T.r + "c" + T.c + "i" + T.index;
                        if (nodes[key]) continue;
                        const R = formulaAt(T.r, T.c, T.index);
                        if (!R) continue;
                        nodes[key] = { key: key, r: T.r, c: T.c, index: T.index, formula: R, parents: {}, children: {}, refs: [] };
                        if (!bySheet[T.index]) bySheet[T.index] = [];
                        bySheet[T.index].push(nodes[key]);
                    }
                    const fmrSplit = p._fmrSplit || /([^A-Za-z0-9_$'!\u4e00-\u9fa5.]+)/g;
                    for (const key in nodes) {
                        const node = nodes[key];
                        const seenTok = {};
                        const rawToks = String(node.formula).split(fmrSplit);
                        for (let ti = 0; ti < rawToks.length; ti++) {
                            const tok = String(rawToks[ti] || '').trim();
                            if (!tok || tok.length < 2 || seenTok[tok]) continue;
                            seenTok[tok] = 1;
                            let rect = null;
                            try { rect = s.getcellrange(tok, node.index); } catch (err) { rect = null; }
                            if (!rect || !rect.row || !rect.column) continue;
                            if (!Number.isFinite(rect.row[0]) || !Number.isFinite(rect.column[0])) continue;
                            const r1f = Number.isFinite(rect.row[1]) ? rect.row[1] : Infinity;
                            const c1f = Number.isFinite(rect.column[1]) ? rect.column[1] : Infinity;
                            const rsi = (rect.sheetIndex != null) ? rect.sheetIndex : node.index;
                            const lbR1 = Number.isFinite(r1f) ? r1f : rect.row[0];
                            const lbC1 = Number.isFinite(c1f) ? c1f : rect.column[0];
                            node.refs.push({ si: rsi, r0: rect.row[0], r1: r1f, c0: rect.column[0], c1: c1f, label: rangeLabel(rsi, rect.row[0], lbR1, rect.column[0], lbC1, tok) });
                            const bucket = bySheet[rsi];
                            if (!bucket) continue;
                            for (let bi = 0; bi < bucket.length; bi++) {
                                const tn = bucket[bi];
                                if (tn.r >= rect.row[0] && tn.r <= r1f && tn.c >= rect.column[0] && tn.c <= c1f) {
                                    node.parents[tn.key] = 1;
                                    tn.children[key] = 1;
                                }
                            }
                        }
                    }
                }
                // ---------- cycle detection (DFS over parents = prerequisites) ----------
                const WHITE = 0, GRAY = 1, BLACK = 2;
                const color = {}, stack = [], cycles = [], seenSig = {};
                function dfs(nk) {
                    const st = (color[nk] == null) ? WHITE : color[nk];
                    if (st === GRAY) {
                        const start = stack.indexOf(nk);
                        const loop = stack.slice(start);
                        const sig = loop.slice().sort().join('|');
                        if (!seenSig[sig]) {
                            seenSig[sig] = 1;
                            const steps = [];
                            for (let i = 0; i < loop.length; i++) {
                                const cur = nodes[loop[i]];
                                const nxt = nodes[loop[(i + 1) % loop.length]];
                                const isSelf = cur.key === nxt.key;
                                const culprits = [];
                                const refs = cur.refs || [];
                                for (let ri = 0; ri < refs.length; ri++) {
                                    const rg = refs[ri];
                                    const tr = isSelf ? cur : nxt;
                                    if (String(rg.si) !== String(tr.index)) continue;
                                    if (tr.r < rg.r0 || tr.r > rg.r1 || tr.c < rg.c0 || tr.c > rg.c1) continue;
                                    if (culprits.indexOf(rg.label) === -1) culprits.push(rg.label);
                                }
                                steps.push({
                                    key: cur.key,
                                    r: cur.r,
                                    c: cur.c,
                                    sheetIndex: cur.index,
                                    sheetName: cur.sheetName || nameOf(cur.index),
                                    address: cur.address || addrOf(cur.r, cur.c),
                                    formula: cur.formula || '',
                                    dependsOnAddress: isSelf ? "(itself)" : addrOf(nxt.r, nxt.c),
                                    dependsOnSheet: isSelf ? nameOf(cur.index) : nameOf(nxt.index),
                                    culpritRefs: culprits,
                                    suggestion: isSelf
                                        ? "This cell references itself directly - rewrite the formula without its own address."
                                        : (culprits.length
                                            ? "Remove or replace reference " + culprits.join(", ") + " to break the loop."
                                            : "One of its references feeds the loop - inspect the formula.")
                                });
                            }
                            cycles.push({ length: steps.length, path: steps });
                        }
                        return;
                    }
                    if (st === BLACK) return;
                    color[nk] = GRAY;
                    stack.push(nk);
                    const par = nodes[nk].parents || {};
                    for (const pk in par) if (nodes[pk]) dfs(pk);
                    stack.pop();
                    color[nk] = BLACK;
                }
                for (const nk in nodes) dfs(nk);
                return cycles;
            },

            getCircularReferences: function (options) {
                options = options || {};
                const s = this;
                const result = { hasCircular: false, totalCycles: 0, affectedSheets: [], cycles: [], summary: "No circular references found." };
                try {
                    const sheetsInfo = Ft() || [];
                    const nameOf = (idx) => { const sh = sheetsInfo.find(x => String(x.index) === String(idx)); return sh ? sh.name : idx; };
                    const formulaAt = (r, c, index) => {
                        try { if (typeof zl === 'function') { const f = zl(r, c, index); if (f != null && f !== '') return f; } } catch (err) {}
                        const sh = sheetsInfo.find(x => String(x.index) === String(index));
                        const cd = (sh && Array.isArray(sh.celldata)) ? sh.celldata.find(x => x && x.r === r && x.c === c) : null;
                        return (cd && cd.v && cd.v.f) || null;
                    };
                    const addrOf = (r, c) => { try { return s.getExcelAddr(r, c); } catch (err) { return "R" + (r + 1) + "C" + (c + 1); } };
                    const REF_TOKENS = [
                        /(?:'[^']+'|[A-Za-z_\u4e00-\u9fa5][\w\u4e00-\u9fa5]*)!\$?[A-Za-z]{1,4}\$?(?::\$?[A-Za-z]{1,4}\$?)?/g,
                        /\$?[A-Za-z]{1,4}\$?:\$?[A-Za-z]{1,4}\$?(?![\d])/g,
                        /\$?[A-Za-z]{1,4}\$?\d+(?::\$?[A-Za-z]{1,4}\$?\d+)?/g
                    ];
                    const coversRect = (rect, r, c, si) => {
                        if (!rect || rect.row == null || rect.column == null) return false;
                        const rsi = (rect.sheetIndex != null) ? rect.sheetIndex : si;
                        if (String(rsi) !== String(si)) return false;
                        const r0 = rect.row[0], r1f = rect.row[1];
                        if (!(r >= r0)) return false;
                        if (Number.isFinite(r1f) && r > r1f) return false;
                        return c >= rect.column[0] && c <= rect.column[1];
                    };
                    let raw = [];
                    try { raw = s.circulareReferences(null, null, null, null, null, false) || []; } catch (err) { raw = []; }
                    if (!Array.isArray(raw)) raw = [];
                    const seen = new Set();
                    for (const cyc of raw) {
                        const path = (cyc && cyc.path) ? cyc.path : [];
                        const uniq = path.filter(k => k && k.key);
                        if (uniq.length < 1) continue;
                        const sig = uniq.map(k => k.key).sort().join('|');
                        if (seen.has(sig)) continue;
                        seen.add(sig);
                        const steps = [];
                        for (let i = 0; i < uniq.length; i++) {
                            const cur = uniq[i];
                            const nxt = uniq[(i + 1) % uniq.length];
                            const isSelf = cur.key === nxt.key;
                            const formula = formulaAt(cur.r, cur.c, cur.sheetIndex);
                            const culpritRefs = [];
                            if (formula) {
                                for (const rx of REF_TOKENS) {
                                    rx.lastIndex = 0;
                                    let mch;
                                    while ((mch = rx.exec(formula)) !== null) {
                                        const tok = mch[0];
                                        if (culpritRefs.indexOf(tok) > -1) continue;
                                        let rect = null;
                                        try { rect = s.getcellrange(tok, cur.sheetIndex); } catch (err) { rect = null; }
                                        if (coversRect(rect, nxt.r, nxt.c, nxt.sheetIndex) || (isSelf && coversRect(rect, cur.r, cur.c, cur.sheetIndex))) {
                                            culpritRefs.push(tok);
                                        }
                                    }
                                }
                            }
                            steps.push({
                                r: cur.r, c: cur.c, sheetIndex: cur.sheetIndex,
                                sheetName: cur.sheetName || nameOf(cur.sheetIndex),
                                address: cur.address || addrOf(cur.r, cur.c),
                                formula: formula,
                                nextAddress: (cur.key === nxt.key) ? null : (nxt.address || addrOf(nxt.r, nxt.c)),
                                nextSheetName: (cur.key === nxt.key) ? null : (nxt.sheetName || nameOf(nxt.sheetIndex)),
                                culpritRefs: culpritRefs,
                                suggestion: isSelf
                                    ? ("Cell references itself directly. Rewrite the formula so it does not include its own cell.")
                                    : ("Break the loop by removing or replacing reference(s) " + (culpritRefs.length ? culpritRefs.join(", ") : "(see formula)") + ", or paste the needed value as static.")
                            });
                        }
                        const descParts = steps.map(st => st.sheetName + "!" + st.address + (st.nextSheetName !== null ? "" : ""));
                        result.hasCircular = true;
                        result.totalCycles++;
                        result.cycles.push({
                            length: steps.length,
                            description: descParts.join(" \u2192 ") + " \u2192 " + steps[0].sheetName + "!" + steps[0].address,
                            steps: steps
                        });
                        for (const st of steps) { const nm = st.sheetName; if (result.affectedSheets.indexOf(nm) === -1) result.affectedSheets.push(nm); }
                    }
                    if (result.hasCircular) {
                        result.summary = result.totalCycles + " circular chain(s) found across: " + result.affectedSheets.join(", ") + ". Each step lists the exact reference(s) inside its formula that feed the loop.";
                    }
                    return result;
                } catch (err) {
                    result.error = (err && err.message) || String(err);
                    return result;
                }
            },

            execFunctionGroup: function (e, n, t, l, a, o = false, oldData = undefined,forceRefresh=false) {
                // Preserve original early return semantics
                if (o) return;

 		if (h.cycleErrorElement)
                 $(`#${h.cycleErrorElement}`).css('display', 'none');

                const s = this;
                // ---------- Initialize helpers (unchanged from your code) ----------
                if (a == null) a = h.flowdata;
                if (!window.luckysheet_compareWith) {
                    window.luckysheet_compareWith = ja;
                    window.luckysheet_getarraydata = wc;
                    window.luckysheet_getcelldata = nr;
                    window.luckysheet_parseData = Ua;
                    window.luckysheet_getValue = qn;
                    window.luckysheet_indirect_check = xc;
                    window.luckysheet_indirect_check_return = _c;
                    window.luckysheet_offset_check = Cc;
                    window.luckysheet_calcADPMM = _t;
                    window.luckysheet_getSpecialReference = Tc;
                }

                if (!s.execFunctionGlobalData) s.execFunctionGlobalData = {};
                if (forceRefresh) window.__compiledFormulaCache && window.__compiledFormulaCache.clear();
                if (l == null) l = h.currentSheetIndex;

                // ---------- Store explicit value if provided ----------
                if (t != null) {
                    const tmp = [[{ v: null }]];
                    At(0, 0, tmp, t);
                    s._egdSet(e, n, l, tmp[0][0]);
                }

                // ---------- Early exit: no cell changed, no targets, not forced ----------
                if (e == null && n == null && !forceRefresh && s.execFunctionExist == null) {
                    if (window.__perfDiag) window.__perfDiag.push({ fn: "execFunctionGroup", path: "early-exit-no-trigger", ms: 0, row: e, col: n, sheet: l });
                    window.__XLOOKUP_CACHE = {};
                    window.__VLOOKUP_CACHE = {};
                    return;
                }

                // ---------- Build execSet (changed/explicit targets) ----------
                const execSet = {};
                if (s.execFunctionExist == null) {
                    execSet["r" + e + "c" + n + "i" + l] = 1;
                } else {
                    for (let i = 0; i < s.execFunctionExist.length; i++) {
                        const T = s.execFunctionExist[i];
                        execSet["r" + T.r + "c" + T.c + "i" + T.i] = 1;
                    }
                }

                // ---------- Optimized dependency-index path (with fallback) ----------
                var _efgT0 = performance.now();
                // Ensure the dependency index is built before the first user edit.
                // _depIndexPrimed is set once after the index is confirmed built;
                // this avoids redundant _dependencyGet() calls during creation.
                if (!s._depIndexPrimed && e != null && n != null && !forceRefresh && !s.execFunctionExist && l === h.currentSheetIndex && s._dependencyIndexEnabled && s._dependencyIndexEnabled() && s._dependencyGet) {
                    s._depIndexPrimed = true;
                    s._dependencyGet();
                }
                if (forceRefresh && s._dependencyIndexEnabled && s._dependencyIndexEnabled() && s._dependencyTryExecute({}, { all: true, recomputeAllOnEmpty: false })) {
                    if (window.__perfDiag) window.__perfDiag.push({ fn: "execFunctionGroup", path: "index-all", ms: performance.now() - _efgT0, row: e, col: n, sheet: l });
                    return;
                }
                if (!forceRefresh && (e != null || s.execFunctionExist != null) && s._dependencyTryExecute(execSet, { recomputeAllOnEmpty: false, validate: me.validateDependencyIndex === true })) {
                    var _efgMs = performance.now() - _efgT0;
                    window.__depGraphPath = (window.__depGraphPath || 0) + 1;
                    window.__depGraphPathLast = { row: e, col: n, sheet: l, ms: _efgMs };
                    if (window.__perfDiag) window.__perfDiag.push({ fn: "execFunctionGroup", path: "index", ms: _efgMs, row: e, col: n, sheet: l });
                    return;
                }

                // ---------- Gather function cells (fallback) ----------
                window.__depFallbackPath = (window.__depFallbackPath || 0) + 1;
                window.__depFallbackPathLast = { row: e, col: n, sheet: l };
                let allFuncCells = [];
                let sheetIndices = null;
                if (e != null && n != null) {
                    const formulaOrValue = (window.luckysheet_getcelldata_cache && Object.keys(window.luckysheet_getcelldata_cache).join("+")) || null;
                    sheetIndices = s.getAllDependentSheetsFromSheet(l, formulaOrValue);
                    allFuncCells = s.getAllDependentFunctionGroup(sheetIndices) || [];
                } else if (s.execFunctionExist && s.execFunctionExist.length > 0) {
                    sheetIndices = s.getAllDependentSheetsFromSheet(s.execFunctionExist[0].i, null);
                    allFuncCells = s.getAllDependentFunctionGroup(sheetIndices) || [];
                }
                else {
                    allFuncCells = s.getAllFunctionGroup() || [];
                }

                // ---------- Build sheetMap ----------
                let sheetsInfo = Ft() || [];
                const sheetMap = {};
                for (let i = 0; i < sheetsInfo.length; i++) {
                    const _d = sheetsInfo[i] && sheetsInfo[i].data;
                    sheetMap[sheetsInfo[i].index] = _d ? _d.length - 1 : 0;
                }
                sheetsInfo = null;

                // ---------- Local caches ----------
                // Per-run memo for getcellrange (safe; no cross-run state)
                const _rgCache = new Map();
                function rgCached(txt, sheetIndex) {
                    const key = sheetIndex + '|' + (txt || '').trim();
                    if (_rgCache.has(key)) return _rgCache.get(key);
                    const rect = s.getcellusedrange((txt || '').trim(), sheetIndex);
                    _rgCache.set(key, rect);
                    return rect;
                }

                // Keep your original object shape from keysForRange for zero-risk parity
                const rangeToKeysCache = {};
                function keysForRange(R) {
                    // R: { row: [r0, r1], column: [c0, c1], sheetIndex }
                    const cacheKey = `r${R.row[0]}_${R.row[1]}_c${R.column[0]}_${R.column[1]}_i${R.sheetIndex}`;
                    if (rangeToKeysCache[cacheKey]) return rangeToKeysCache[cacheKey];

                    // Clamp by actual dataset height (matches your original)
                    const maxRow = sheetMap[R.sheetIndex] ?? R.row[1];
                    const aRow = R.row[1] > maxRow ? maxRow : R.row[1];

                    const list = [];
                    for (let rr = R.row[0]; rr <= aRow; rr++) {
                        for (let cc = R.column[0]; cc <= R.column[1]; cc++) {
                            const k = "r" + rr + "c" + cc + "i" + R.sheetIndex;
                            list.push({ key: k, r: rr, c: cc, sheetIndex: R.sheetIndex });
                        }
                    }
                    rangeToKeysCache[cacheKey] = list;
                    return list;
                }

                // ---------- Helpers: lightweight parser utilities ----------
                const fmrSplit = /==|!=|<>|<=|>=|[,()=+\-/*%&^><]/;  // tokenizer fallback
                const QUOTED_CELL_PATTERN = /"'\"\s*&\s*(\$?[A-Z]+\$?\d+)\s*&\s*\"'/g;
                function excelRefToRowCol(ref) {
                    ref = ref.replace(/\$/g, '');

                    const [, colLetters, rowStr] = ref.match(/([A-Z]+)(\d+)/);
                    let col = 0;

                    for (const ch of colLetters) {
                        col = col * 26 + (ch.charCodeAt(0) - 64);
                    }

                    return {
                        row: parseInt(rowStr, 10) - 1,
                        col: col - 1
                    };
                }
                function replaceQuotedCellWithValue(text,index) {
                    return text.replace(QUOTED_CELL_PATTERN, (match, cellRef) => {
                        const { row, col } = excelRefToRowCol(cellRef);
                        const value = luckysheet.getluckysheetfile().find(x => x.index == index).celldata.find(x => x.r == row && x.c == col)?.v?.v
                        // Wrap value in single quotes (same intent as original formula)
                        return `"'${value}'`;
                    });
                }
                function parseCall(name, text) {
                    // Returns { name, args: [ ... ], start, end } or null
                  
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
                }
                function parseAllCalls(name, text) {
                    const res = [];
                    let offset = 0;

                    while (offset < text.length) {
                        const slice = text.slice(offset);
                        const call = parseCall(name, slice);
                        if (!call) break;

                        call.start += offset;
                        call.end += offset;
                        res.push(call);

                        offset = call.end;
                    }
                    return res;
                }
                function parseIntIfLiteral(x) {
                    if (x == null) return null;
                    const t = ('' + x).trim();
                    if (/^[+-]?\d+$/.test(t)) return parseInt(t, 10);
                    return null;
                }
                function isFalseyExact(x) {
                    if (x == null) return false;
                    const t = ('' + x).trim().toLowerCase();
                    return t === '0' || t === 'false';
                }
                // ---------- Collect dependency keys (function-aware narrowing + FIX for early-return) ----------
                function collectRefKeysForNode(formulaStr, T) {
                    const depKeys = new Set();
                    const selfKey = "r" + T.r + "c" + T.c + "i" + T.index;

                    // ---- Rect de-dup ----
                    const rectSeen = new Set();
                    function rectId(rect) {
                        return rect
                            ? `${rect.sheetIndex}|${rect.row[0]}_${rect.row[1]}|${rect.column[0]}_${rect.column[1]}`
                            : '';
                    }

                    function addRect(rect, excludeSelf = false) {
                        if (!rect) return;
                        const id = rectId(rect);
                        if (rectSeen.has(id)) return;
                        rectSeen.add(id);

                        const refs = keysForRange(rect) || [];
                        for (const r of refs) {
                            if (excludeSelf && r.key === selfKey) continue;
                            depKeys.add(r.key);
                        }
                    }

                    // ---- Masking ----
                    let masked = formulaStr;
                    function maskSpan(meta) {
                        if (!meta || meta.start == null || meta.end == null) return;
                        const len = Math.max(0, meta.end - meta.start);
                        if (len > 0) {
                            masked =
                                masked.slice(0, meta.start) +
                                " ".repeat(len) +
                                masked.slice(meta.end);
                        }
                    }

                    // ---- MULTI-call parser wrapper (no parseCall change) ----
                  

                    // ---- Collect ALL calls ----
                    const calls = {
                        HLOOKUP: parseAllCalls('HLOOKUP', formulaStr),
                        VLOOKUP: parseAllCalls('VLOOKUP', formulaStr),
                        XLOOKUP: parseAllCalls('XLOOKUP', formulaStr),
                        INDEX: parseAllCalls('INDEX', formulaStr),
                        MATCH: parseAllCalls('MATCH', formulaStr),
                        SUMIF: parseAllCalls('SUMIF', formulaStr),
                        SUMIFS: parseAllCalls('SUMIFS', formulaStr),
                        AVERAGEIF: parseAllCalls('AVERAGEIF', formulaStr),
                        AVERAGEIFS: parseAllCalls('AVERAGEIFS', formulaStr),
                        COUNTIF: parseAllCalls('COUNTIF', formulaStr),
                        COUNTIFS: parseAllCalls('COUNTIFS', formulaStr),
                        MINIFS: parseAllCalls('MINIFS', formulaStr),
                        MAXIFS: parseAllCalls('MAXIFS', formulaStr),
                        SUMPRODUCT: parseAllCalls('SUMPRODUCT', formulaStr),
                        OFFSET: parseAllCalls('OFFSET', formulaStr),
                        INDIRECT: parseAllCalls('INDIRECT', formulaStr),
                    };

                    // ---- HLOOKUP ----
                    for (const hCall of calls.HLOOKUP) {
                        if (!hCall.args || hCall.args.length < 3) continue;

                        const [lookup, table, rowNum, range_lookup] = hCall.args;
                        addRect(rgCached(lookup, T.index));
                        const exact = isFalseyExact(range_lookup) || range_lookup == null;
                        const rect = rgCached(table, T.index);

                        if (rect) {
                            addRect({ row: [rect.row[0], rect.row[0]], column: rect.column, sheetIndex: rect.sheetIndex });

                            const ri = parseIntIfLiteral(rowNum);
                            if (exact && Number.isFinite(ri)) {
                                const rr = rect.row[0] + ri - 1;
                                addRect({ row: [rr, rr], column: rect.column, sheetIndex: rect.sheetIndex });
                            } else {
                                addRect(rect);
                            }
                        }
                        maskSpan(hCall);
                    }

                    // ---- VLOOKUP ----
                    for (const vCall of calls.VLOOKUP) {
                        if (!vCall.args || vCall.args.length < 3) continue;

                        const [lookup, table, colNum, range_lookup] = vCall.args;
                        addRect(rgCached(lookup, T.index));
                        const exact = isFalseyExact(range_lookup) || range_lookup == null;
                        const rect = rgCached(table, T.index);

                        if (rect) {
                            addRect({ row: rect.row, column: [rect.column[0], rect.column[0]], sheetIndex: rect.sheetIndex });

                            const ci = parseIntIfLiteral(colNum);
                            if (exact && Number.isFinite(ci)) {
                                const cc = rect.column[0] + ci - 1;
                                addRect({ row: rect.row, column: [cc, cc], sheetIndex: rect.sheetIndex });
                            } else {
                                addRect(rect);
                            }
                        }
                        maskSpan(vCall);
                    }

                    // ---- XLOOKUP ----
                    for (const xlk of calls.XLOOKUP) {
                        if (!xlk.args || xlk.args.length < 3) continue;
                        const [lookup_value, lookup, ret] = xlk.args;
                        addRect(rgCached(lookup_value, T.index));
                        addRect(rgCached(lookup, T.index));
                        addRect(rgCached(ret, T.index));
                        maskSpan(xlk);
                    }

                    // ---- INDEX ----
                    for (const idx of calls.INDEX) {
                        if (!idx.args || idx.args.length < 1) continue;

                        const [array, rn, cn] = idx.args;
                        const rect = rgCached(array, T.index);
                        if (!rect) continue;

                        const r = parseIntIfLiteral(rn);
                        const c = parseIntIfLiteral(cn);

                        if (Number.isFinite(r) && Number.isFinite(c)) {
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

                    // ---- MATCH ----
                    for (const mt of calls.MATCH) {
                        if (!mt.args || mt.args.length < 2) continue;
                        addRect(rgCached(mt.args[0], T.index));
                        addRect(rgCached(mt.args[1], T.index));
                        maskSpan(mt);
                    }

                    // ---- SUMIF / SUMIFS ----
                    for (const sif of calls.SUMIF) {
                        const [cr, , sr] = sif.args || [];
                        addRect(rgCached(cr, T.index));
                        addRect(rgCached(sr || cr, T.index), true);
                        maskSpan(sif);
                    }

                    for (const sifs of calls.SUMIFS) {
                        const [sum, ...rest] = sifs.args || [];
                        addRect(rgCached(sum, T.index), true);
                        for (let i = 0; i < rest.length; i += 2)
                            addRect(rgCached(rest[i], T.index));
                        maskSpan(sifs);
                    }

                    // ---- SUMPRODUCT ----
                    for (const sp of calls.SUMPRODUCT) {
                        for (const a of sp.args || [])
                            addRect(rgCached(a, T.index));
                        maskSpan(sp);
                    }

                    // ---- OFFSET ----
                    for (const off of calls.OFFSET) {
                        if (!off.args || off.args.length < 3) continue;

                        const [ref, r, c, h, w] = off.args;
                        const base = rgCached(ref, T.index);
                        if (!base) continue;

                        const rr = parseIntIfLiteral(r);
                        const cc = parseIntIfLiteral(c);
                        const hh = parseIntIfLiteral(h);
                        const ww = parseIntIfLiteral(w);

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

                    // ---- INDIRECT (static only) ----
                    for (const ind of calls.INDIRECT) {
                        if (!ind.args || ind.args.length < 1) continue;

                        const t = ('' + ind.args[0]).trim();
                        const m = t.match(/^"(.*)"$/);
                        if (m && m[1]) {
                            addRect(rgCached(m[1], T.index));
                            maskSpan(ind);
                        }
                    }

                    // ---- FALLBACK ----
                    const tokens = masked.split(fmrSplit).filter(Boolean);
                    for (const tk of tokens) {
                        const t = tk.trim();
                        if (!t) continue;
                        const rg = rgCached(t, T.index);
                        if (rg) addRect(rg);
                    }

                    return depKeys;
                }

                // ---------- Build formula nodes & reverse index ----------
                const nodes = {};         // key → node {key, r,c,index, formula, parents, children, refKeys, color, cellAddress}
                const refToChildren = {}; // refKey → Set(nodeKey, ...)
                const volatileNodesBySheet = {}; // sheetIndex → Set(nodeKey) (for INDIRECT etc.)
                function addChildEdge(refKey, nodeKey) {
                    if (!refToChildren[refKey]) refToChildren[refKey] = new Set();
                    refToChildren[refKey].add(nodeKey);
                }

                for (let i = 0; i < allFuncCells.length; i++) {
                    const T = allFuncCells[i];
                    const nodeKey = "r" + T.r + "c" + T.c + "i" + T.index;

                    // Prefer zl(...); fallback to ve.getSheetByIndex
                    let R =
                        zl(T.r, T.c, T.index) ||
                        ve.getSheetByIndex(T.index)?.celldata?.find(x => x?.r === T.r && x?.c === T.c)?.v?.f;

                    if (!R) continue;

                    R = replaceQuotedCellWithValue(R, T.index);
                    const node = nodes[nodeKey] = {
                        key: nodeKey,
                        r: T.r,
                        c: T.c,
                        index: T.index,
                        calc_funcStr: R,
                        parents: {},
                        children: {},
                        refKeys: new Set(),
                        color: "w",
                        cellAddress: s.getExcelAddr(T.r, T.c)
                    };

                    // Collect ref keys (with per-run rgCached and per-node rect dedup)
                    const refKeys = collectRefKeysForNode(R, T);
                    for (const k of refKeys) {
                        node.refKeys.add(k);
                        addChildEdge(k, nodeKey);
                    }

                    // Volatility marker (INDIRECT non-static)
                    for (const indMeta of parseAllCalls('INDIRECT', R)) {
                        if (!indMeta.args || indMeta.args.length < 1) continue;
                        const [ref_text] = indMeta.args;
                        const isStaticText = /^".*"$/.test((ref_text || '').trim());
                        if (!isStaticText) {
                            if (!volatileNodesBySheet[T.index]) {
                                volatileNodesBySheet[T.index] = new Set();
                            }
                            volatileNodesBySheet[T.index].add(nodeKey);
                            break; // one dynamic INDIRECT is enough to mark node volatile
                        }
                    }

                }

                // ---------- Connect graph edges between formula nodes ----------
                for (const nodeKey of Object.keys(nodes)) {
                    const node = nodes[nodeKey];
                    for (const refKey of node.refKeys) {
                        if (nodes[refKey]) {
                            // node depends on refKey
                            node.parents[refKey] = 1;
                            nodes[refKey].children[nodeKey] = 1;
                        }
                    }
                }

                // ---------- Build IMPACTED set (downstream closure) ----------
                const impacted = new Set();
                const queue = [];

                // Seed from execSet keys (value or formula changes)
                const execKeys = Object.keys(execSet);
                for (let i = 0; i < execKeys.length; i++) {
                    const changedKey = execKeys[i];

                    // (1) Any formula node referencing this changed cell
                    const directChildren = refToChildren[changedKey];
                    if (directChildren) {
                        for (const childKey of directChildren) {
                            if (!impacted.has(childKey)) {
                                impacted.add(childKey);
                                queue.push(childKey);
                            }
                        }
                    }

                    // (2) If changedKey itself is a formula node, include it
                    if (nodes[changedKey] && !impacted.has(changedKey)) {
                        impacted.add(changedKey);
                        queue.push(changedKey);
                    }

                    // (3) Volatile nodes on the same sheet (INDIRECT etc.)
                    // Extract sheetIndex from changedKey: r{r}c{c}i{sheetIndex}
                    //const si = changedKey.split('i')[1];
		      const si =  changedKey.substring(changedKey.indexOf('i') + 1);
                    if (volatileNodesBySheet[si]) {
                        for (const vk of volatileNodesBySheet[si]) {
                            if (!impacted.has(vk)) {
                                impacted.add(vk);
                                queue.push(vk);
                            }
                        }
                    }
                }

                // Downstream closure across formula nodes
                while (queue.length > 0) {
                    const k = queue.pop();
                    const nnode = nodes[k];
                    if (!nnode) continue;
                    const childKeys = Object.keys(nnode.children || {});
                    for (let ci = 0; ci < childKeys.length; ci++) {
                        const ck = childKeys[ci];
                        if (!impacted.has(ck)) {
                            impacted.add(ck);
                            queue.push(ck);
                        }
                    }
                }

                // Fallback: if nothing impacted, decide based on source
                // - forceRefresh=true: always recompute all (e.g., refreshAll API)
                // - e,n provided (cell edit): keep safety net (graph may miss full-range refs)
                // - e=null, n=null, no execFunctionExist: no cell changed, skip
                if (impacted.size === 0) {
                    if (forceRefresh) {
                        for (const k of Object.keys(nodes)) impacted.add(k);
                    } else if (e == null && n == null && !s.execFunctionExist) {
                        var _efgMs2 = performance.now() - _efgT0;
                        if (window.__perfDiag) window.__perfDiag.push({ fn: "execFunctionGroup", path: "fallback-skip-no-trigger", ms: _efgMs2, row: e, col: n, sheet: l });
                        window.__XLOOKUP_CACHE = {};
                        window.__VLOOKUP_CACHE = {};
                        allFuncCells = null;
                        s.execFunctionExist = null;
                        return;
                    } else {
                        for (const k of Object.keys(nodes)) impacted.add(k);
                    }
                }

                // ---------- Topological sort with cycle detection (keep your DFS order) ----------
                const ordered = [];
                const processed = {};
                const color = {}; // key -> 'w'|'g'|'b'
                let cycleDetected = false;

                function dfsVisit(k, stack) {
                    if (processed[k]) return;
                    const curColor = color[k] || 'w';
                    if (curColor === 'g') { cycleDetected = true; return; }
                    if (curColor === 'b') return;

                    color[k] = 'g';
                    stack.push(k);

                    const parents = Object.keys(nodes[k]?.parents || {})
                        .filter(pk => nodes[pk] && impacted.has(pk))
                        .sort();

                    for (let i = 0; i < parents.length; i++) {
                        const pk = parents[i];
                        if (!processed[pk]) dfsVisit(pk, stack);
                    }

                    color[k] = 'b';
                    processed[k] = 1;
                    ordered.push(nodes[k]);
                    stack.pop();
                }

                for (const k of impacted) {
                    if (nodes[k] && !processed[k]) dfsVisit(k, []);
                }

                if (cycleDetected) {
                    console.warn("Calculation cycle detected (DFS).");
		    if (h.cycleErrorElement)
                        $(`#${h.cycleErrorElement}`).css('display', 'block');
                    // Continue (legacy behavior)
                }

                // ---------- Evaluate ----------
                window.__VLOOKUP_CACHE = {};
                window.__XLOOKUP_CACHE = {};
                s._passRangeCacheBegin();
                try {
                for (let i = 0; i < ordered.length; i++) {
                    const T = ordered[i];
                    window.luckysheet_getcelldata_cache = null;
                    window.__VLOOKUP_CACHE = {};
                    window.__XLOOKUP_CACHE = {};
                    const Rres = s.execfunction(T.calc_funcStr, T.r, T.c, T.index);
                    const _egd = s._egdSet(T.r, T.c, T.index, {
                        v: Rres[1],
                        f: Rres[2]
                    });
                    s._passRangeCachePatch(T.r, T.c, T.index, _egd);
                    s.groupValuesRefreshData.push({
                        r: T.r,
                        c: T.c,
                        v: Rres[1],
                        f: Rres[2],
                        spe: Rres[3],
                        index: T.index
                    });
                }
                } finally { s._passRangeCacheEnd(); }
                allFuncCells = null;
                window.__VLOOKUP_CACHE = {};
                window.__XLOOKUP_CACHE = {};
                s.execFunctionExist = null;
                var _efgMs2 = performance.now() - _efgT0;
                if (window.__perfDiag) window.__perfDiag.push({ fn: "execFunctionGroup", path: "fallback", ms: _efgMs2, row: e, col: n, sheet: l });
            },

            execFunctionGroupChanged: function (e, n, t, l, a, o = false, oldData = undefined) {
                // Preserve original early return semantics
                if (o) return;

                const s = this;
                // ---------- Initialize helpers (unchanged from your code) ----------
                if (a == null) a = h.flowdata;
                if (!window.luckysheet_compareWith) {
                    window.luckysheet_compareWith = ja;
                    window.luckysheet_getarraydata = wc;
                    window.luckysheet_getcelldata = nr;
                    window.luckysheet_parseData = Ua;
                    window.luckysheet_getValue = qn;
                    window.luckysheet_indirect_check = xc;
                    window.luckysheet_indirect_check_return = _c;
                    window.luckysheet_offset_check = Cc;
                    window.luckysheet_calcADPMM = _t;
                    window.luckysheet_getSpecialReference = Tc;
                }

                if (!s.execFunctionGlobalData) s.execFunctionGlobalData = {};
                if (l == null) l = h.currentSheetIndex;

                // ---------- Store explicit value if provided ----------
                if (t != null) {
                    const tmp = [[{ v: null }]];
                    At(0, 0, tmp, t);
                    s._egdSet(e, n, l, tmp[0][0]);
                }

                // ---------- Build sheetMap & execSet (volatile scan) ----------
                window.__VLOOKUP_CACHE = {};
                window.__XLOOKUP_CACHE = {};
                let sheetsInfo = Ft() || [];
                let sheetMap = {};
                const execSet = {};
                for (let i = 0; i < sheetsInfo.length; i++) {
                    const sheet = sheetsInfo[i];
                    const sheetIndex = sheet.index;
                    sheetMap[sheetsInfo[i].index] = (sheetsInfo[i].data ? sheetsInfo[i].data.length - 1 : 0);
                    const celldata = sheet.celldata ?? [];
                    for (let j = 0; j < celldata.length; j++) {
                        const cell = celldata[j];
                        const formula = cell?.v?.f;
                        if (formula && isVolatileFormula(formula)) {
                            const key = "r" + cell.r + "c" + cell.c + "i" + sheetIndex;
                            execSet[key] = 1;
                        }
                    }

                }
                if (Object.keys(execSet).length === 0) {
                    sheetsInfo = null;
                    sheetMap = null;
                    return;
                }

                // ---------- Build execSet (changed/explicit targets) ----------
                if (s.execFunctionExist == null) {
                    execSet["r" + e + "c" + n + "i" + l] = 1;
                } else {
                    for (let i = 0; i < s.execFunctionExist.length; i++) {
                        const T = s.execFunctionExist[i];
                        execSet["r" + T.r + "c" + T.c + "i" + T.i] = 1;
                    }
                }

                // ---------- Optimized dependency-index path (with fallback) ----------
                if (s._dependencyTryExecute(execSet, { recomputeAllOnEmpty: true, validate: me.validateDependencyIndex === true })) {
                    return;
                }

                // ---------- Gather function cells (fallback) ----------
                let allFuncCells = [];
                let sheetIndices = null;
                if (e != null && n != null) {
                    const formulaOrValue = (window.luckysheet_getcelldata_cache && Object.keys(window.luckysheet_getcelldata_cache).join("+")) || null;
                    sheetIndices = s.getAllDependentSheetsFromSheet(l, formulaOrValue);
                    allFuncCells = s.getAllDependentFunctionGroup(sheetIndices) || [];
                } else if (s.execFunctionExist && s.execFunctionExist.length > 0) {
                    sheetIndices = s.getAllDependentSheetsFromSheet(s.execFunctionExist[0].i, null);
                    allFuncCells = s.getAllDependentFunctionGroup(sheetIndices) || [];
                }
                else {
                    allFuncCells = s.getAllFunctionGroup() || [];
                }

                // ---------- Local caches ----------
                // Per-run memo for getcellrange (safe; no cross-run state)
                const _rgCache = new Map();
                function rgCached(txt, sheetIndex) {
                    const key = sheetIndex + '|' + (txt || '').trim();
                    if (_rgCache.has(key)) return _rgCache.get(key);
                    const rect = s.getcellusedrange((txt || '').trim(), sheetIndex);
                    _rgCache.set(key, rect);
                    return rect;
                }

                // Keep your original object shape from keysForRange for zero-risk parity
                const rangeToKeysCache = {};
                function keysForRange(R) {
                    // R: { row: [r0, r1], column: [c0, c1], sheetIndex }
                    const cacheKey = `r${R.row[0]}_${R.row[1]}_c${R.column[0]}_${R.column[1]}_i${R.sheetIndex}`;
                    if (rangeToKeysCache[cacheKey]) return rangeToKeysCache[cacheKey];

                    // Clamp by actual dataset height (matches your original)
                    const maxRow = sheetMap[R.sheetIndex] ?? R.row[1];
                    const aRow = R.row[1] > maxRow ? maxRow : R.row[1];

                    const list = [];
                    for (let rr = R.row[0]; rr <= aRow; rr++) {
                        for (let cc = R.column[0]; cc <= R.column[1]; cc++) {
                            const k = "r" + rr + "c" + cc + "i" + R.sheetIndex;
                            list.push({ key: k, r: rr, c: cc, sheetIndex: R.sheetIndex });
                        }
                    }
                    rangeToKeysCache[cacheKey] = list;
                    return list;
                }
                function isVolatileFormula(formula) {
                    return (
                        /\bNOW\s*\(/i.test(formula) ||
                        /\bTODAY\s*\(/i.test(formula) ||
                        /\bRAND\s*\(/i.test(formula) ||
                        /\bRANDBETWEEN\s*\(/i.test(formula) ||
                        /\bOFFSET\s*\(/i.test(formula) ||
                        /\bINDIRECT\s*\(/i.test(formula) ||
                        /\bCELL\s*\(/i.test(formula) ||
                        /\bINFO\s*\(/i.test(formula)
                    );
                }
                // ---------- Helpers: lightweight parser utilities ----------
                const fmrSplit = /==|!=|<>|<=|>=|[,()=+\-/*%&^><]/;  // tokenizer fallback
                const QUOTED_CELL_PATTERN = /"'\"\s*&\s*(\$?[A-Z]+\$?\d+)\s*&\s*\"'/g;
                function excelRefToRowCol(ref) {
                    ref = ref.replace(/\$/g, '');

                    const [, colLetters, rowStr] = ref.match(/([A-Z]+)(\d+)/);
                    let col = 0;

                    for (const ch of colLetters) {
                        col = col * 26 + (ch.charCodeAt(0) - 64);
                    }

                    return {
                        row: parseInt(rowStr, 10) - 1,
                        col: col - 1
                    };
                }
                function replaceQuotedCellWithValue(text, index) {
                    return text.replace(QUOTED_CELL_PATTERN, (match, cellRef) => {
                        const { row, col } = excelRefToRowCol(cellRef);
                        const value = luckysheet.getluckysheetfile().find(x => x.index == index).celldata.find(x => x.r == row && x.c == col)?.v?.v
                        // Wrap value in single quotes (same intent as original formula)
                        return `"'${value}'`;
                    });
                }
                function parseCall(name, text) {
                    // Returns { name, args: [ ... ], start, end } or null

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
                }
                function parseAllCalls(name, text) {
                    const res = [];
                    let offset = 0;

                    while (offset < text.length) {
                        const slice = text.slice(offset);
                        const call = parseCall(name, slice);
                        if (!call) break;

                        call.start += offset;
                        call.end += offset;
                        res.push(call);

                        offset = call.end;
                    }
                    return res;
                }
                function parseIntIfLiteral(x) {
                    if (x == null) return null;
                    const t = ('' + x).trim();
                    if (/^[+-]?\d+$/.test(t)) return parseInt(t, 10);
                    return null;
                }
                function isFalseyExact(x) {
                    if (x == null) return false;
                    const t = ('' + x).trim().toLowerCase();
                    return t === '0' || t === 'false';
                }
                // ---------- Collect dependency keys (function-aware narrowing + FIX for early-return) ----------
                function collectRefKeysForNode(formulaStr, T) {
                    const depKeys = new Set();
                    const selfKey = "r" + T.r + "c" + T.c + "i" + T.index;

                    // ---- Rect de-dup ----
                    const rectSeen = new Set();
                    function rectId(rect) {
                        return rect
                            ? `${rect.sheetIndex}|${rect.row[0]}_${rect.row[1]}|${rect.column[0]}_${rect.column[1]}`
                            : '';
                    }

                    function addRect(rect, excludeSelf = false) {
                        if (!rect) return;
                        const id = rectId(rect);
                        if (rectSeen.has(id)) return;
                        rectSeen.add(id);

                        const refs = keysForRange(rect) || [];
                        for (const r of refs) {
                            if (excludeSelf && r.key === selfKey) continue;
                            depKeys.add(r.key);
                        }
                    }

                    // ---- Masking ----
                    let masked = formulaStr;
                    function maskSpan(meta) {
                        if (!meta || meta.start == null || meta.end == null) return;
                        const len = Math.max(0, meta.end - meta.start);
                        if (len > 0) {
                            masked =
                                masked.slice(0, meta.start) +
                                " ".repeat(len) +
                                masked.slice(meta.end);
                        }
                    }

                    // ---- MULTI-call parser wrapper (no parseCall change) ----


                    // ---- Collect ALL calls ----
                    const calls = {
                        HLOOKUP: parseAllCalls('HLOOKUP', formulaStr),
                        VLOOKUP: parseAllCalls('VLOOKUP', formulaStr),
                        XLOOKUP: parseAllCalls('XLOOKUP', formulaStr),
                        INDEX: parseAllCalls('INDEX', formulaStr),
                        MATCH: parseAllCalls('MATCH', formulaStr),
                        SUMIF: parseAllCalls('SUMIF', formulaStr),
                        SUMIFS: parseAllCalls('SUMIFS', formulaStr),
                        AVERAGEIF: parseAllCalls('AVERAGEIF', formulaStr),
                        AVERAGEIFS: parseAllCalls('AVERAGEIFS', formulaStr),
                        COUNTIF: parseAllCalls('COUNTIF', formulaStr),
                        COUNTIFS: parseAllCalls('COUNTIFS', formulaStr),
                        MINIFS: parseAllCalls('MINIFS', formulaStr),
                        MAXIFS: parseAllCalls('MAXIFS', formulaStr),
                        SUMPRODUCT: parseAllCalls('SUMPRODUCT', formulaStr),
                        OFFSET: parseAllCalls('OFFSET', formulaStr),
                        INDIRECT: parseAllCalls('INDIRECT', formulaStr),
                    };

                    // ---- HLOOKUP ----
                    for (const hCall of calls.HLOOKUP) {
                        if (!hCall.args || hCall.args.length < 3) continue;

                        const [lookup, table, rowNum, range_lookup] = hCall.args;
                        addRect(rgCached(lookup, T.index));
                        const exact = isFalseyExact(range_lookup) || range_lookup == null;
                        const rect = rgCached(table, T.index);

                        if (rect) {
                            addRect({ row: [rect.row[0], rect.row[0]], column: rect.column, sheetIndex: rect.sheetIndex });

                            const ri = parseIntIfLiteral(rowNum);
                            if (exact && Number.isFinite(ri)) {
                                const rr = rect.row[0] + ri - 1;
                                addRect({ row: [rr, rr], column: rect.column, sheetIndex: rect.sheetIndex });
                            } else {
                                addRect(rect);
                            }
                        }
                        maskSpan(hCall);
                    }

                    // ---- VLOOKUP ----
                    for (const vCall of calls.VLOOKUP) {
                        if (!vCall.args || vCall.args.length < 3) continue;

                        const [lookup, table, colNum, range_lookup] = vCall.args;
                        addRect(rgCached(lookup, T.index));
                        const exact = isFalseyExact(range_lookup) || range_lookup == null;
                        const rect = rgCached(table, T.index);

                        if (rect) {
                            addRect({ row: rect.row, column: [rect.column[0], rect.column[0]], sheetIndex: rect.sheetIndex });

                            const ci = parseIntIfLiteral(colNum);
                            if (exact && Number.isFinite(ci)) {
                                const cc = rect.column[0] + ci - 1;
                                addRect({ row: rect.row, column: [cc, cc], sheetIndex: rect.sheetIndex });
                            } else {
                                addRect(rect);
                            }
                        }
                        maskSpan(vCall);
                    }

                    // ---- XLOOKUP ----
                    for (const xlk of calls.XLOOKUP) {
                        if (!xlk.args || xlk.args.length < 3) continue;
                        const [lookup_value, lookup, ret] = xlk.args;
                        addRect(rgCached(lookup_value, T.index));
                        addRect(rgCached(lookup, T.index));
                        addRect(rgCached(ret, T.index));
                        maskSpan(xlk);
                    }

                    // ---- INDEX ----
                    for (const idx of calls.INDEX) {
                        if (!idx.args || idx.args.length < 1) continue;

                        const [array, rn, cn] = idx.args;
                        const rect = rgCached(array, T.index);
                        if (!rect) continue;

                        const r = parseIntIfLiteral(rn);
                        const c = parseIntIfLiteral(cn);

                        if (Number.isFinite(r) && Number.isFinite(c)) {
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

                    // ---- MATCH ----
                    for (const mt of calls.MATCH) {
                        if (!mt.args || mt.args.length < 2) continue;
                        addRect(rgCached(mt.args[0], T.index));
                        addRect(rgCached(mt.args[1], T.index));
                        maskSpan(mt);
                    }

                    // ---- SUMIF / SUMIFS ----
                    for (const sif of calls.SUMIF) {
                        const [cr, , sr] = sif.args || [];
                        addRect(rgCached(cr, T.index));
                        addRect(rgCached(sr || cr, T.index), true);
                        maskSpan(sif);
                    }

                    for (const sifs of calls.SUMIFS) {
                        const [sum, ...rest] = sifs.args || [];
                        addRect(rgCached(sum, T.index), true);
                        for (let i = 0; i < rest.length; i += 2)
                            addRect(rgCached(rest[i], T.index));
                        maskSpan(sifs);
                    }

                    // ---- SUMPRODUCT ----
                    for (const sp of calls.SUMPRODUCT) {
                        for (const a of sp.args || [])
                            addRect(rgCached(a, T.index));
                        maskSpan(sp);
                    }

                    // ---- OFFSET ----
                    for (const off of calls.OFFSET) {
                        if (!off.args || off.args.length < 3) continue;

                        const [ref, r, c, h, w] = off.args;
                        const base = rgCached(ref, T.index);
                        if (!base) continue;

                        const rr = parseIntIfLiteral(r);
                        const cc = parseIntIfLiteral(c);
                        const hh = parseIntIfLiteral(h);
                        const ww = parseIntIfLiteral(w);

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

                    // ---- INDIRECT (static only) ----
                    for (const ind of calls.INDIRECT) {
                        if (!ind.args || ind.args.length < 1) continue;

                        const t = ('' + ind.args[0]).trim();
                        const m = t.match(/^"(.*)"$/);
                        if (m && m[1]) {
                            addRect(rgCached(m[1], T.index));
                            maskSpan(ind);
                        }
                    }

                    // ---- FALLBACK ----
                    const tokens = masked.split(fmrSplit).filter(Boolean);
                    for (const tk of tokens) {
                        const t = tk.trim();
                        if (!t) continue;
                        const rg = rgCached(t, T.index);
                        if (rg) addRect(rg);
                    }

                    return depKeys;
                }

                // ---------- Build formula nodes & reverse index ----------
                const nodes = {};         // key → node {key, r,c,index, formula, parents, children, refKeys, color, cellAddress}
                const refToChildren = {}; // refKey → Set(nodeKey, ...)
                const volatileNodesBySheet = {}; // sheetIndex → Set(nodeKey) (for INDIRECT etc.)
                function addChildEdge(refKey, nodeKey) {
                    if (!refToChildren[refKey]) refToChildren[refKey] = new Set();
                    refToChildren[refKey].add(nodeKey);
                }

                for (let i = 0; i < allFuncCells.length; i++) {
                    const T = allFuncCells[i];
                    const nodeKey = "r" + T.r + "c" + T.c + "i" + T.index;

                    // Prefer zl(...); fallback to ve.getSheetByIndex
                    let R =
                        zl(T.r, T.c, T.index) ||
                        ve.getSheetByIndex(T.index)?.celldata?.find(x => x?.r === T.r && x?.c === T.c)?.v?.f;

                    if (!R) continue;

                    R = replaceQuotedCellWithValue(R, T.index);
                    const node = nodes[nodeKey] = {
                        key: nodeKey,
                        r: T.r,
                        c: T.c,
                        index: T.index,
                        calc_funcStr: R,
                        parents: {},
                        children: {},
                        refKeys: new Set(),
                        color: "w",
                        cellAddress: s.getExcelAddr(T.r, T.c)
                    };

                    // Collect ref keys (with per-run rgCached and per-node rect dedup)
                    const refKeys = collectRefKeysForNode(R, T);
                    for (const k of refKeys) {
                        node.refKeys.add(k);
                        addChildEdge(k, nodeKey);
                    }

                    // Volatility marker (INDIRECT non-static)
                    for (const indMeta of parseAllCalls('INDIRECT', R)) {
                        if (!indMeta.args || indMeta.args.length < 1) continue;
                        const [ref_text] = indMeta.args;
                        const isStaticText = /^".*"$/.test((ref_text || '').trim());
                        if (!isStaticText) {
                            if (!volatileNodesBySheet[T.index]) {
                                volatileNodesBySheet[T.index] = new Set();
                            }
                            volatileNodesBySheet[T.index].add(nodeKey);
                            break; // one dynamic INDIRECT is enough to mark node volatile
                        }
                    }

                }

                // ---------- Connect graph edges between formula nodes ----------
                for (const nodeKey of Object.keys(nodes)) {
                    const node = nodes[nodeKey];
                    for (const refKey of node.refKeys) {
                        if (nodes[refKey]) {
                            // node depends on refKey
                            node.parents[refKey] = 1;
                            nodes[refKey].children[nodeKey] = 1;
                        }
                    }
                }

                // ---------- Build IMPACTED set (downstream closure) ----------
                const impacted = new Set();
                const queue = [];

                // Seed from execSet keys (value or formula changes)
                const execKeys = Object.keys(execSet);
                for (let i = 0; i < execKeys.length; i++) {
                    const changedKey = execKeys[i];

                    // (1) Any formula node referencing this changed cell
                    const directChildren = refToChildren[changedKey];
                    if (directChildren) {
                        for (const childKey of directChildren) {
                            if (!impacted.has(childKey)) {
                                impacted.add(childKey);
                                queue.push(childKey);
                            }
                        }
                    }

                    // (2) If changedKey itself is a formula node, include it
                    if (nodes[changedKey] && !impacted.has(changedKey)) {
                        impacted.add(changedKey);
                        queue.push(changedKey);
                    }

                    // (3) Volatile nodes on the same sheet (INDIRECT etc.)
                    // Extract sheetIndex from changedKey: r{r}c{c}i{sheetIndex}
                    const si = changedKey.split('i')[1];
                    if (volatileNodesBySheet[si]) {
                        for (const vk of volatileNodesBySheet[si]) {
                            if (!impacted.has(vk)) {
                                impacted.add(vk);
                                queue.push(vk);
                            }
                        }
                    }
                }

                // Downstream closure across formula nodes
                while (queue.length > 0) {
                    const k = queue.pop();
                    const nnode = nodes[k];
                    if (!nnode) continue;
                    const childKeys = Object.keys(nnode.children || {});
                    for (let ci = 0; ci < childKeys.length; ci++) {
                        const ck = childKeys[ci];
                        if (!impacted.has(ck)) {
                            impacted.add(ck);
                            queue.push(ck);
                        }
                    }
                }

                // Fallback: if nothing impacted, skip — volatile-only path
                if (impacted.size === 0) {
                    allFuncCells = null;
                    s.execFunctionExist = null;
                    return;
                }

                // ---------- Topological sort with cycle detection (keep your DFS order) ----------
                const ordered = [];
                const processed = {};
                const color = {}; // key -> 'w'|'g'|'b'
                let cycleDetected = false;

                function dfsVisit(k, stack) {
                    if (processed[k]) return;
                    const curColor = color[k] || 'w';
                    if (curColor === 'g') { cycleDetected = true; return; }
                    if (curColor === 'b') return;

                    color[k] = 'g';
                    stack.push(k);

                    const parents = Object.keys(nodes[k]?.parents || {})
                        .filter(pk => nodes[pk] && impacted.has(pk))
                        .sort();

                    for (let i = 0; i < parents.length; i++) {
                        const pk = parents[i];
                        if (!processed[pk]) dfsVisit(pk, stack);
                    }

                    color[k] = 'b';
                    processed[k] = 1;
                    ordered.push(nodes[k]);
                    stack.pop();
                }

                for (const k of impacted) {
                    if (nodes[k] && !processed[k]) dfsVisit(k, []);
                }

                if (cycleDetected) {
                    console.warn("Calculation cycle detected (DFS).");
                    // Continue (legacy behavior)
                }

                // ---------- Evaluate ----------
                window.__VLOOKUP_CACHE = {};
                window.__XLOOKUP_CACHE = {};
                s._passRangeCacheBegin();
                try {
                for (let i = 0; i < ordered.length; i++) {
                    const T = ordered[i];
                    window.luckysheet_getcelldata_cache = null;
                    window.__VLOOKUP_CACHE = {};
                    window.__XLOOKUP_CACHE = {};
                    const Rres = s.execfunction(T.calc_funcStr, T.r, T.c, T.index);
                    const _egd = s._egdSet(T.r, T.c, T.index, {
                        v: Rres[1],
                        f: Rres[2]
                    });
                    s._passRangeCachePatch(T.r, T.c, T.index, _egd);
                    s.groupValuesRefreshData.push({
                        r: T.r,
                        c: T.c,
                        v: Rres[1],
                        f: Rres[2],
                        spe: Rres[3],
                        index: T.index
                    });
                }
                } finally { s._passRangeCacheEnd(); }
                allFuncCells = null;
                window.__VLOOKUP_CACHE = {};
                window.__XLOOKUP_CACHE = {};
                s.execFunctionExist = null;
            },

            getChildrenVertex: function (e, n, t) {
                let l = "r" + e.r + "c" + e.c + "i" + e.index;
                if (t[l] = 1,
                    e.chidren != null)
                    for (let a in e.chidren)
                        n[a] && !(a in t) && this.getChildrenVertex(n[a], n, t)
            },
            functionDFS: function (e) {
                let n = this;
                e.color = "g",
                    e.times += 1;
                for (let a in e.chidren) {
                    let o = n.execvertex[a];
                    o.color == "w" && (o.parent = "r" + e.r.toString() + "c" + e.c.toString() + "i" + e.index,
                        n.functionDFS(o))
                }
                e.color = "b",
                    window.luckysheet_getcelldata_cache = null;
                let t = zl(e.r, e.c, e.index)
                    , l = n.execfunction(t, e.r, e.c, e.index);
                n.groupValuesRefreshData.push({
                    r: e.r,
                    c: e.c,
                    v: l[1],
                    f: l[2],
                    spe: l[3],
                    index: e.index
                }),
                    n._egdSet(e.r, e.c, e.index, {
                        v: l[1],
                        f: l[2]
                    })
            },
            groupValuesRefreshData: [],
            groupValuesRefresh: function () {
                let e = this
                    , n = Ft();
                if (e.groupValuesRefreshData.length > 0) {
                    for (let t = 0; t < e.groupValuesRefreshData.length; t++) {
                        let l = e.groupValuesRefreshData[t]
                            , a = n[K(l.index)];
                        if (!a) continue;
                        let o = a.data;
                        if (o == null)
                            continue;
                        let s = {};
                        l.spe != null && (l.spe.type == "sparklines" ? s.spl = l.spe.data : l.spe.type == "dynamicArrayItem" && (a.dynamicArray = e.insertUpdateDynamicArray(l.spe.data))),
                            s.v = l.v,
                            s.f = l.f;
                        let u = At(l.r, l.c, o, s);
                        ne.saveParam("v", l.index, u, {
                            r: l.r,
                            c: l.c
                        })
                    }
                    we.webWorkerFlowDataCache(h.flowdata),
                        e.groupValuesRefreshData = [];
                }
            },
            delFunctionGroup: function (e, n, t) {
                t == null && (t = h.currentSheetIndex);
                if (this._dependencyMarkDirty && this._dependencyIndexEnabled()) {
                    try {
                        const idx = this._dependencyEnsureState();
                        if (idx.initialized && idx.valid) {
                            this._dependencyMarkDirty(e, n, t);
                            const delKey = "r" + e + "c" + n + "i" + t;
                            if (idx.dependencies[delKey]) {
                                const oldMeta = idx.dependencies[delKey];
                                if (oldMeta.refRanges) {
                                    for (const rg of oldMeta.refRanges) {
                                        const si = String(rg.si);
                                        const entry = idx.dependentsBySheet[si] && idx.dependentsBySheet[si][rg.id];
                                        if (entry) {
                                            entry.nodeKeys.delete(delKey);
                                        }
                                    }
                                }
                                if (oldMeta.volatile && idx.volatileNodesBySheet[t]) {
                                    idx.volatileNodesBySheet[t].delete(delKey);
                                    if (idx.volatileNodesBySheet[t].size === 0) delete idx.volatileNodesBySheet[t];
                                }
                                idx.refKeyCount = Math.max(0, idx.refKeyCount - (oldMeta.refRanges ? oldMeta.refRanges.size : 0));
                                delete idx.dependencies[delKey];
                            }
                        }
                    } catch (err) { }
                }
                let l = Ft()
                    , a = l[K(t)]
                    , o = a.calcChain;
                if (o != null)
                    for (let u = 0; u < o.length; u++) {
                        let d = o[u];
                        if (d.r == e && d.c == n && d.index == t) {
                            this._depChainEdit(e, n, t, false, () => { o.splice(u, 1); }),
                                ne.saveParam("fc", t, null, {
                                    op: "del",
                                    pos: u
                                });
                            break
                        }
                    }
                let s = a.dynamicArray;
                if (s != null)
                    for (let u = 0; u < s.length; u++) {
                        let d = s[u];
                        if (d.r == e && d.c == n && (d.index == null || d.index == t)) {
                            s.splice(u, 1),
                                ne.saveParam("ac", t, null, {
                                    op: "del",
                                    pos: u
                                });
                            break
                        }
                    }
                Wn(l)
            },
            execfunction: function (e, n, t, l, a, o) {
                // ---- Inline locals / environment ----
                const s = this;
                const d = Q().formulaMore;

                const currentSheet = luckysheet.getSheet();
                const sheetName = currentSheet.name;
                const sheetIndex = currentSheet.index;

                // ---- Caches (safe, per-session) ----
                const sheetRefRegexCache = window.__lsSheetRefRegexCache || (window.__lsSheetRefRegexCache = new Map());
                const compiledFormulaCache = window.__compiledFormulaCache || (window.__compiledFormulaCache = new Map());

                // ---- Helpers ----
                function getSheetRefPattern(name) {
                    // Cache per sheet name
                    let cached = sheetRefRegexCache.get(name);
                    if (cached) return cached;

                    const quotedName = name.replace(/'/g, "''");
                    const esc = v => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

                    const unquoted = esc(name);
                    const quoted = `'${esc(quotedName)}'`;

                    // Optional workbook part [Book.xlsx], then quoted or unquoted sheet name, then !
                    // e.g., [Book.xlsx]'My Sheet'! or 'My Sheet'! or MySheet!
                    // (custom fix) the name must start a reference: on a sheet called "Data",
                    // "MyData!A1" must not lose its "Data!" tail.
                    const pattern = new RegExp(String.raw`(^|[^\p{L}\p{N}_.'])(?:(?:\[[^\]]+\])\s*)?(?:${quoted}|${unquoted})!`, 'gu');
                    sheetRefRegexCache.set(name, pattern);
                    return pattern;
                }

                // -------------------------
                // Quick error checks
                // -------------------------
                if (e.indexOf(s.error.r) > -1) return [!1, s.error.r, e];
                if (!s.checkBracketNum(e)) e += ")";

                // -------------------------
                // Pre-parse transformations for formulas
                // -------------------------
                if (n >= 0 && typeof e === "string" && e.charAt(0) === "=") {
                    // % to /100 (e.g., 5% -> (5/100))
                    e = s._outsideStrings(e, x => x.replace(/(\d+(\.\d+)?)%/g, "($1/100)"));

                    // Calc chain update (unchanged)
                    if ((sheetIndex == l || (!l && l !== 0))) {
                        currentSheet.calcChain = currentSheet.calcChain ?? [];
                        const exists = s._calcChainPos(currentSheet.calcChain, n, t) > -1 || currentSheet.calcChain.some(x => x.r === n && x.c === t);
                        if (!exists) {
                            s._depChainEdit(n, t, sheetIndex, true, () => {
                                currentSheet.calcChain.push({ r: n, c: t, index: sheetIndex });
                                s._calcChainAppended(currentSheet.calcChain);
                            });
                        }

                        // Remove self sheet qualifier e.g., 'Sheet1'!A1  -> A1 (perf: cached regex)
                        if (e.indexOf(sheetName) > -1) {
                            const pattern = getSheetRefPattern(sheetName);
                            e = e.replace(pattern, '$1');
                        }
                    }
                }

                // -------------------------
                // Sheet index / calc context (Luckysheet behavior)
                // -------------------------
                if (l == null) l = h.currentSheetIndex;
                h.calculateSheetIndex = l;

                // -------------------------
                // Parse formula to JS (with cache)
                // -------------------------
                let ef = s._outsideStrings(e, x => x.replace(/\$/g, ""));
                let f = $.trim(s.functionParserExe(ef));
                // Normalize function HTML index for UI (unchanged)
                if (f.substr(0, 20) === "luckysheet_function." ||
                    f.substr(0, 22) === "luckysheet_compareWith") {
                    s.functionHTMLIndex = 0;
                }

                if (!s.testFunction(e, f) || f === "") {
                    U.info("", d.execfunctionError);
                    return [!1, s.error.n, e];
                }
                // -------------------------
                // Build lightweight metadata (once per original formula string 'e')
                // -------------------------
                // If compiled expression references luckysheet_* APIs, we must set globals.
                // Also gate self-reference check only when getcelldata is present.
                let meta = {
                    hasGetCellData: f.indexOf("luckysheet_getcelldata") > -1,
                    needsGlobals: f.indexOf("luckysheet_") > -1
                };


                // -------------------------
                // Set required globals (ONLY if formula needs them)
                // -------------------------
                if (meta.needsGlobals) {
                    window.luckysheetCurrentRow = n;
                    window.luckysheetCurrentColumn = t;
                    window.luckysheetCurrentIndex = l;
                    window.luckysheetCurrentFunction = e;
                }

                // -------------------------
                // Evaluate compiled expression with normalizations
                // -------------------------
                let m = null;              // final value
                let g = null;              // sparkline payload
                let spillItem = null;      // dynamic array

                try {
                    // ---- Self-reference detection (unchanged logic; gated by meta) ----
                    if (meta.hasGetCellData) {
                        // We already know f contains luckysheet_getcelldata
                        const parts = f.split("luckysheet_getcelldata('");
                        for (let k = 1; k < parts.length; k++) {
                            const addr = parts[k].split("')")[0];
                            const rng = s.getcellrange(addr, l);
                            if (rng == null || rng.row[0] < 0 || rng.column[0] < 0) {
                                if (meta.needsGlobals) {
                                    window.luckysheetCurrentRow = null;
                                    window.luckysheetCurrentColumn = null;
                                    window.luckysheetCurrentIndex = null;
                                    window.luckysheetCurrentFunction = null;
                                }
                                return [!0, s.error.r, e];
                            }
                            if (rng.sheetIndex == h.calculateSheetIndex &&
                                n >= rng.row[0] && n <= rng.row[1] &&
                                t >= rng.column[0] && t <= rng.column[1]) {
                                // Same cell referencing itself
                                if (de()) {
                                    alert(d.execfunctionSelfError);
                                } else {
                                    U.info("",
                                        `<span style="color:red;font-weight:bold;">Error:</span> ${d.execfunctionSelfErrorResult} <br/>` +
                                        `<b>Sheet:</b> ${sheetName} | ` +
                                        `<b>Cell:</b> ${s.getExcelAddr(n, t)} | ` +
                                        `<b>Formula:</b> ${e}`
                                    );
                                }
                                if (meta.needsGlobals) {
                                    window.luckysheetCurrentRow = null;
                                    window.luckysheetCurrentColumn = null;
                                    window.luckysheetCurrentIndex = null;
                                    window.luckysheetCurrentFunction = null;
                                }
                                return [!1, 0, e];
                            }
                        }
                    }

                    // ---- Compile once per unique JS 'f' & execute ----

                    let compiled = compiledFormulaCache.get(f);
                    if (!compiled) {
                        compiled = new Function("return " + f);
                        compiledFormulaCache.set(f, compiled);
                    }
                    m = compiled();
                    // Replace DEL (0x7F) with double quote (Luckysheet internal)
                    if (typeof m === "string") {
                        m = m.replace(/\x7F/g, '"');
                    }

                    // SPLINES special handling (sparklines)
                    if (f.indexOf("SPLINES") > -1) {
                        g = m;
                        m = "";
                    }
                } catch (err) {
                    //console.log(err, f);
                    const info = s.errorInfo(err);
                    m = [s.error.n, info];
                }

                // ---- Normalize object return type (unchanged) ----
                if (L(m) == "object" && m.startCell != null) {
                    if (L(m.data) == "array") m = s.error.v;
                    else if (L(m.data) == "object" && !fe(m.data.v)) m = m.data.v;
                    else if (fe(m.data)) m = 0;
                    else if (m.cell > 1 || m.rowl > 1 || L(m.data) == "string" || L(m.data) == "number") m = m.data;
                    else m = 0;
                }

                // ---- Handle array spill results (unchanged) ----
                if (L(m) == "array") {
                    const simple = !(L(m[0]) == "array") && m.length == 2 && H(m[0]);
                    if (simple) {
                        m = m[0];
                    } else if (L(m[0]) == "array" && m.length == 1 && m[0].length == 1) {
                        m = m[0][0];
                    } else {
                        spillItem = {
                            r: n,
                            c: t,
                            f: e,
                            index: l,
                            data: m
                        };
                        m = "";
                    }
                }

                // ---- Reset globals only if we set them ----
                if (meta.needsGlobals) {
                    window.luckysheetCurrentRow = null;
                    window.luckysheetCurrentColumn = null;
                    window.luckysheetCurrentIndex = null;
                    window.luckysheetCurrentFunction = null;
                }

                // ---- Group updates (unchanged) ----
                if (n != null && t != null) {
                    if (a) s.execFunctionGroup(n, t, m, l);
                    if (!o) s.insertUpdateFunctionGroup(n, t, l);
                }

                // ---- Return shape (unchanged) ----
                if (g) return [!0, m, e, { type: "sparklines", data: g }];
                if (spillItem) return [!0, m, e, { type: "dynamicArrayItem", data: spillItem }];
                return [!0, m, e];
            },

            testFunction: function (e, n) {
                return e.substr(0, 1) == "="
            },
            execstringformula: function (e, n, t, l) {
                let a = this;
                return this.execfunction(e, n, t, l)
            },
            functionResizeData: {},
            functionResizeStatus: !1,
            functionResizeTimeout: null,
            data_parm_index: 0,
            cellFocus: function (e, n) {
                var l;
                let t = h.luckysheetfile[K(h.currentSheetIndex)];
                if (t.calcChain) {
                    let a = "";
                    (l = t.calcChain) == null || l.find(({ r: o, c: s, func: u }) => {
                        var d;
                        if (o === e && s === n)
                            return a = (d = h.flowdata[o][s]) == null ? void 0 : d.f,
                                !0
                    }
                    ),
                        a && a.indexOf("=GET_AIRTABLE_DATA") === 0 ? (this.showButton(e, n),
                            this.addButtonListener(a, e, n)) : this.hideButton()
                }
            },
            addButtonListener: function (e, n, t) {
                $("#luckysheet-formula-refresh").data("listener") || (console.info("listener"),
                    $("#luckysheet-formula-refresh").data("listener", "true"),
                    $("#luckysheet-formula-refresh").on("click", a => {
                        this.execFunctionGroupForce(!0),
                            Ye(),
                            a.stopPropagation()
                    }
                    ))
            },
            showButton: function (e, n) {
                let t = this
                    , l = h.visibledatarow[e]
                    , a = e == 0 ? 0 : h.visibledatarow[e - 1]
                    , o = h.visibledatacolumn[n]
                    , s = n == 0 ? 0 : h.visibledatacolumn[n - 1]
                    , u = be.mergeborer(h.flowdata, e, n);
                u && (l = u.row[1],
                    a = u.row[0],
                    o = u.column[1],
                    s = u.column[0]),
                    $("#luckysheet-formula-refresh").show().css({
                        "max-width": o - s,
                        "max-height": l - a,
                        left: o - 20,
                        top: a + (l - a - 20) / 2
                    })
            },
            hideButton: function () {
                $("#luckysheet-formula-refresh").hide()
            }
        },
            p = Mp,
            // =====================================================================
            // Dependency Index Optimization (custom)
            // Lazy-built persistent reverse dependency index for execFunctionGroup.
            // Enabled by default; roll back via config:
            //   luckysheet.config.enableDependencyIndexOptimization = false
            // =====================================================================
            // =====================================================================
            // Pass-level range cache (custom)
            // Active only while a recalculation loop is evaluating formulas. Holds the
            // materialised data of multi-cell ranges read through luckysheet_getcelldata
            // so each distinct range is copied once per pass instead of once per formula.
            // _passRangeCachePatch must be called for every formula result stored in
            // execFunctionGlobalData so cached ranges stay identical to a fresh read.
            // =====================================================================
            // ---------------------------------------------------------------------
            // calcChain position index (custom)
            // Maps "r_c" -> position for a calcChain array so the per-formula
            // "is this cell already in the chain?" checks are O(1) instead of a scan.
            // It is only ever used as a hint: every hit is validated against the live
            // entry and every miss falls back to the original linear scan, so results
            // are the same as scanning even if the chain was changed behind its back.
            // ---------------------------------------------------------------------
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
            p._COMPILED_CACHE_MAX = 50000,
            // Applies fn to the parts of a formula that are not inside "string literals".
            p._outsideStrings = function (text, fn) {
                if (text.indexOf('"') < 0) return fn(text);
                const parts = text.split(/("(?:[^"]|"")*")/);
                for (let i = 0; i < parts.length; i += 2) parts[i] = fn(parts[i]);
                return parts.join('');
            },
            p._compiledCacheTrim = function () {
                const c = window.__compiledFormulaCache;
                c && c.size > this._COMPILED_CACHE_MAX && c.clear();
            },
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
            },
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
                        if (H(v)) { st.err = v; st.r1 = meta.r1; return v; }
                        B(v) && (st.acc = add(st.acc, "+", v));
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
                    if ((typeof u === "number" || typeof u === "string") && B(u)) {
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
                                if (B(f)) { k = parseFloat(f); if (k === k) m = idx.num; }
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
            p._passRangeCachePatch = function (r, c, si, val) {
                const pc = this._passRangeCache;
                if (!pc) return;
                const list = pc.bySheet[si];
                if (!list) return;
                for (let i = 0; i < list.length; i++) {
                    const en = list[i];
                    if (r >= en.r0 && r <= en.r1 && c >= en.c0 && c <= en.c1) {
                        en.data[r - en.r0][c - en.c0] = val;
                        en.derived = null;
                    }
                }
                // a running sum that already included this cell is no longer valid
                if (pc.sumPrefix.size > 0) {
                    const _si = String(si);
                    pc.sumPrefix.forEach(function (st, k) {
                        String(st.si) === _si && r >= st.r0 && r <= st.r1 && c >= st.c0 && c <= st.c1 && pc.sumPrefix.delete(k);
                    });
                }
            },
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
                if (!(me && me.enableDependencyIndexOptimization !== false)) return false;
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
                const sheets = Ft() || [];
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
                idx.dirtyCells.add("r" + r + "c" + c + "i" + (index == null ? h.currentSheetIndex : index));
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
                const _dbg = (me && me.debugDependencyIndex === true) ? p._depEvalProfile : null;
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
                        const sh = (Ft() || []).find(s => s.name === name);
                        if (!sh) return;
                        targetIndex = sh.index;
                    }
                    const target = (Ft() || []).find(s => String(s.index) === String(targetIndex));
                    if (!target) return;
                    if (target.data && target.data.length) return;
                    const savedAF = me.autoFormatw, savedAcc = me.accuracy;
                    const built = (typeof ve.buildGridData === "function") ? ve.buildGridData(target) : this.buildGridData(target);
                    me.autoFormatw = savedAF, me.accuracy = savedAcc;
                    target.data = built;
                    if (target.load == null || target.load === "0") target.load = "1";
                } catch (e) { }
            },
            p._dependencyCaches = function () {
                const sheets = Ft() || [];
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
                        const sh = (Ft() || []).find(s => String(s.index) === String(rect.sheetIndex));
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
                const liveCell = O2(r, c, index);
                if (liveCell != null) return liveCell.f || null;
                return ve.getSheetByIndex(index)?.celldata?.find(x => x?.r === r && x?.c === c)?.v?.f || null;
            },
            p._dependencyBuild = function () {
                try {
                    const _bpOn = !!((me && me.debugDependencyIndex === true) && typeof performance !== 'undefined');
                    const _bp0 = _bpOn ? performance.now() : 0;
                    const idx = this._dependencyEnsureState();
                    const deps = {};
                    const dependentsBySheet = {};
                    const vol = {};
                    const sheets = Ft() || [];
                    for (let _si = 0; _si < sheets.length; _si++) {
                        const _sh = sheets[_si];
                        if (_sh && (!_sh.data || !_sh.data.length)) {
                            this._dependencyEnsureSheetGrid(_sh.name + '!A1', _sh.index);
                        }
                    }
                    const _bpGrid = _bpOn ? performance.now() : 0;
                    const caches = this._dependencyCaches();
                    const maxRefKeys = (me && Number.isFinite(me.dependencyIndexMaxRefKeys)) ? me.dependencyIndexMaxRefKeys : 20000000;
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
                            const refRanges = this._collectRefRangesForNode(replaced, { r: r, c: c, index: index }, caches.rgCached, caches.rangeForRect);
                            _bpCollect += _bpOn ? (performance.now() - _t0c) : 0;
                            const _t0v = _bpOn ? performance.now() : 0;
                            const volatile = this._isVolatileIndirect(replaced);
                            _bpVolatile += _bpOn ? (performance.now() - _t0v) : 0;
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
                    if (me && me.debugDependencyIndex) {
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
                    const maxRefKeys = (me && Number.isFinite(me.dependencyIndexMaxRefKeys)) ? me.dependencyIndexMaxRefKeys : 20000000;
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
                    const sheets = Ft() || [];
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
                    while (queue.length > 0) {
                        const k = queue.pop();
                        const km = /^r(\d+)c(\d+)i(.+)$/.exec(k);
                        if (!km) continue;
                        const next = new Set();
                        this._depDependentsOfCell(idx, parseInt(km[1], 10), parseInt(km[2], 10), km[3], next);
                        for (const nk of next) addImpacted(nk);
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
                            cellAddress: this.getExcelAddr(meta.r, meta.c)
                        };
                        if (meta.volatile) {
                            if (!volatileNodesBySheet[meta.index]) volatileNodesBySheet[meta.index] = new Set();
                            volatileNodesBySheet[meta.index].add(k);
                        }
                    }

                    const sheetCells = {};
                    for (const nk of Object.keys(nodes)) {
                        const nd = nodes[nk];
                        const skey = String(nd.index);
                        if (!sheetCells[skey]) sheetCells[skey] = [];
                        sheetCells[skey].push({ r: nd.r, c: nd.c, k: nk });
                    }
                    for (const skey of Object.keys(sheetCells)) {
                        sheetCells[skey].sort((a, b) => (a.r - b.r) || (a.c - b.c));
                    }
                    const collectContained = (rg, out) => {
                        const skey = String(rg.si);
                        const arr = sheetCells[skey];
                        if (!arr) return;
                        let lo = 0, hi = arr.length;
                        while (lo < hi) {
                            const mid = (lo + hi) >> 1;
                            if (arr[mid].r < rg.r0) lo = mid + 1; else hi = mid;
                        }
                        for (let i = lo; i < arr.length; i++) {
                            const p = arr[i];
                            if (p.r > rg.r1) break;
                            if (p.c >= rg.c0 && p.c <= rg.c1) out.push(p.k);
                        }
                    };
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

                    if (opts.validate && me.validateDependencyIndex === true) {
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
                    return { nodes: nodes, refToChildren: refToChildren, volatileNodesBySheet: volatileNodesBySheet, impacted: impacted };
                } catch (err) {
                    if (window.console && console.warn) console.warn('[DependencyIndex] graph build failed, falling back:', err);
                    return null;
                }
            },
            p._dependencyTryExecute = function (execSet, opts) {
                opts = opts || {};
                if ((me && me.debugDependencyIndex === true) && !p._depEvalProfile) p._depEvalProfile = { calls: 0, ms: 0, buildMs: 0, depScanMs: 0, depScanCalls: 0, depScanEntries: 0, reconciles: 0 };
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
                    const graph = this._dependencyTryBuildGraph(execSet, opts);
                    var _graphMs = performance.now() - _depT0;
                    if (!graph) { if (window.__perfDiag) window.__perfDiag.push({ fn: "_depTryExec", phase: "graphBuild", ms: _graphMs, result: "null" }); return false; }
                    const nodes = graph.nodes;
                    const impacted = graph.impacted;
                    if (impacted.size === 0) { if (!opts.recomputeAllOnEmpty) { this.execFunctionExist = null; if (this._formulaDependencyIndex) this._formulaDependencyIndex.stats.hits++; if (p._depEvalProfile && typeof performance !== 'undefined') p._depEvalProfile.ms += (performance.now() - _t0e); if (window.__perfDiag) window.__perfDiag.push({ fn: "_depTryExec", phase: "graphBuild", ms: _graphMs, impacted: 0, result: "skip-empty" }); return true; } if (window.__perfDiag) window.__perfDiag.push({ fn: "_depTryExec", phase: "graphBuild", ms: _graphMs, impacted: 0 }); return false; }

                    const ordered = [];
                    const processed = {};
                    const color = {};
                    let cycleDetected = false;
                    const parentsOf = (k) => Object.keys(nodes[k]?.parents || {})
                        .filter(pk => nodes[pk] && impacted.has(pk))
                        .sort();
                    const dfsVisit = (root) => {
                        if (processed[root]) return;
                        const rootColor = color[root] || 'w';
                        if (rootColor === 'g') { cycleDetected = true; return; }
                        if (rootColor === 'b') return;
                        color[root] = 'g';
                        const frames = [{ k: root, parents: parentsOf(root), i: 0 }];
                        while (frames.length > 0) {
                            const fr = frames[frames.length - 1];
                            if (fr.i < fr.parents.length) {
                                const pk = fr.parents[fr.i++];
                                if (processed[pk]) continue;
                                const pc = color[pk] || 'w';
                                if (pc === 'g') { cycleDetected = true; continue; }
                                if (pc === 'b') continue;
                                color[pk] = 'g';
                                frames.push({ k: pk, parents: parentsOf(pk), i: 0 });
                            } else {
                                color[fr.k] = 'b';
                                processed[fr.k] = 1;
                                ordered.push(nodes[fr.k]);
                                frames.pop();
                            }
                        }
                    };
                    for (const k of impacted) {
                        if (nodes[k] && !processed[k]) dfsVisit(k, []);
                    }
                    var _dfsMs = performance.now() - _depT0 - _graphMs;
                    if (cycleDetected) {
                        console.warn("Calculation cycle detected (DFS).");
                        if (h.cycleErrorElement) $(`#${h.cycleErrorElement}`).css('display', 'block');
                    }

                    window.__VLOOKUP_CACHE = {};
                    window.__XLOOKUP_CACHE = {};
                    var _evalT0 = performance.now();
                    this._passRangeCacheBegin();
                    try {
                    for (let i = 0; i < ordered.length; i++) {
                        const T = ordered[i];
                        window.luckysheet_getcelldata_cache = null;
                        window.__VLOOKUP_CACHE = {};
                        window.__XLOOKUP_CACHE = {};
                        const Rres = this.execfunction(T.calc_funcStr, T.r, T.c, T.index);
                        const _egd = this._egdSet(T.r, T.c, T.index, { v: Rres[1], f: Rres[2] });
                        this._passRangeCachePatch(T.r, T.c, T.index, _egd);
                        this.groupValuesRefreshData.push({ r: T.r, c: T.c, v: Rres[1], f: Rres[2], spe: Rres[3], index: T.index });
                    }
                    } finally { this._passRangeCacheEnd(); }
                    var _evalMs = performance.now() - _evalT0;
                    window.__VLOOKUP_CACHE = {};
                    window.__XLOOKUP_CACHE = {};
                    this.execFunctionExist = null;
                    if (this._formulaDependencyIndex) this._formulaDependencyIndex.stats.hits++;
                    if (window.__perfDiag) window.__perfDiag.push({ fn: "_depTryExec", phase: "done", graphMs: _graphMs, dfsMs: _dfsMs, evalMs: _evalMs, totalMs: performance.now() - _depT0, impacted: impacted.size, ordered: ordered.length });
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
    }
    );
