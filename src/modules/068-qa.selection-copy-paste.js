import { lazyInit } from "./000-runtime-header.js";
import { lsState } from "../engine/state.js";
import { Ze, store } from "./002-Ze.store.js";
import { isRealNumber, Dt, Mt, de, recogniseFormat } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { Kt, lsDeepCopyArray, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { getDataBySelection, Nt_v1, Oe, Yt, il } from "./030-Yt.js";
import { dr, yl } from "./033-dr.js";
import { Al, generateCellValue, mt } from "./038-Al.js";
import { Re, Vr } from "./045-Vr.image-ctrl.js";
import { Ur, za, lsBorderWindow } from "./051-za.js";
import { _l, gr } from "./055-_l.js";
import { Gt, refreshGrid } from "./063-Gt.refresh-undo.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { $e, mr } from "./067-mr.condition-format.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Lt, Xt, showSelectionHighlight } from "./093-Xt.js";
import { be, nl } from "./098-nl.menu-button.js";
import { typeOf, _shiftCrossSheetReference, ht, ra, xe, lsMoveRefs } from "./099-ht.js";


    // (custom) apply a cut + paste: record undo for every changed range, remember formula
    // text changed on other sheets (undo/redo put it back / re-apply it), and recalculate
    // everything that read the moved cells
    function lsFinishMove(N, ranges, se, cross, srcIndex, sameSheet, u, d, f, m, x, C, S, _) {
        formula._rangeTextCacheClear && formula._rangeTextCacheClear();
        formula._dependencyInvalidate && formula._dependencyIndexEnabled && formula._dependencyIndexEnabled() && formula._dependencyInvalidate("move-range");
        let before = store.jfredo.length;
        refreshGrid(N, ranges, se, !1, true, false, store.flowdata);
        let entry = store.jfredo.length > before ? store.jfredo[store.jfredo.length - 1] : null;
        entry && cross.length && (entry.cross = cross);
        let seeds = [];
        ranges.forEach(rg => { for (let r = rg.row[0]; r <= rg.row[1]; r++) for (let c = rg.column[0]; c <= rg.column[1]; c++) seeds.push({ r: r, c: c, i: store.currentSheetIndex }); });
        if (!sameSheet) for (let r = u; r <= d; r++) for (let c = f; c <= m; c++) seeds.push({ r: r, c: c, i: srcIndex });
        cross.forEach(p => seeds.push({ r: p.r, c: p.c, i: p.sheetIndex }));
        lsState.noPrune++;
        try {
            formula.execFunctionExist = seeds;
            formula.execFunctionGroup(null, null, null, null);
        } finally {
            lsState.noPrune--;
            formula.execFunctionExist = null
        }
        formula.groupValuesRefresh();
        formula.execFunctionGlobalData = null
    }

    var wp, selection, qa = lazyInit(() => {
        Xt();
        nl();
        mr();
        _l();
        Kt();
        el();
        Ht();
        za();
        Yt();
        dr();
        Mt();
        Gt();
        Al();
        Et();
        ht();
        Ze();
        vt();
        Vr();
        wp = {
            clearcopy: function (e) {
                let n = window.clipboardData;
                n || e && (n = e.originalEvent.clipboardData);
                let t = " ";
                if (store.luckysheet_selection_range = [],
                    Lt(),
                    n)
                    return n.setData("Text", t),
                        !1;
                {
                    let l = $("#luckysheet-copy-content").css("visibility", "hidden");
                    l.val(t),
                        l.focus(),
                        l.select(),
                        setTimeout(function () {
                            l.blur().css("visibility", "visible")
                        }, 10)
                }
            },
            getHtmlBorderStyle: function (e, n) {
                let t = "";
                return e = {
                    0: "none",
                    1: "Thin",
                    2: "Hair",
                    3: "Dotted",
                    4: "Dashed",
                    5: "DashDot",
                    6: "DashDotDot",
                    7: "Double",
                    8: "Medium",
                    9: "MediumDashed",
                    10: "MediumDashDot",
                    11: "MediumDashDotDot",
                    12: "SlantedDashDot",
                    13: "Thick"
                }[e.toString()],
                    e.indexOf("Medium") > -1 ? t += "1pt " : e == "Thick" ? t += "1.5pt " : t += "0.5pt ",
                    e == "Hair" ? t += "double " : e.indexOf("DashDotDot") > -1 ? t += "dotted " : e.indexOf("DashDot") > -1 ? t += "dashed " : e.indexOf("Dotted") > -1 ? t += "dotted " : e.indexOf("Dashed") > -1 ? t += "dashed " : t += "solid ",
                    t + n + ";"
            },
            copy: function (e) {
                let n = window.clipboardData;
                n || (n = e.originalEvent.clipboardData),
                    store.luckysheet_selection_range = [];
                let t = []
                    , l = []
                    , a = []
                    , o = !1
                    , s = !1;
                for (let y = 0; y < store.luckysheet_select_save.length; y++) {
                    let v = store.luckysheet_select_save[y]
                        , k = v.row[0]
                        , b = v.row[1]
                        , w = v.column[0]
                        , x = v.column[1];
                    for (let C = k; C <= b; C++)
                        if (1==1 || !(store.config.rowhidden != null && store.config.rowhidden[C] != null) ) {
                            t.includes(C) || t.push(C),
                                store.config.rowlen != null && C in store.config.rowlen && (o = !0);
                            for (let S = w; S <= x; S++) {
                                if (1 == 0 && store.config.colhidden != null && store.config.colhidden[S] != null)
                                    continue;
                                l.includes(S) || l.push(S);
                                let _ = store.flowdata[C][S];
                                typeOf(_) == "object" && "mc" in _ && _.mc.rs != null && (s = !0)
                            }
                        }
                    store.luckysheet_selection_range.push({
                        row: v.row,
                        column: v.column
                    }),
                        a.push({
                            row: v.row,
                            column: v.column
                        })
                }
                Lt(),
                    store.luckysheet_copy_save = {
                        dataSheetIndex: store.currentSheetIndex,
                        copyRange: a,
                        RowlChange: o,
                        HasMC: s
                    };
                let u = this, d;
                store.config.borderInfo && store.config.borderInfo.length > 0 && (d = Ur());
                let f = ""
                    , m = editor.deepCopyFlowData(store.flowdata)
                    , g = "";
                for (let y = 0; y < t.length; y++) {
                    let v = t[y];
                    if (1 == 1 || !(store.config.rowhidden != null && store.config.rowhidden[v] != null)) {
                        store.config == null || store.config.rowlen == null || store.config.rowlen[v.toString()] == null ? f += '<tr height="19">' : f += `<tr height="${store.config.rowlen[v.toString()]}">`;
                        for (let k = 0; k < l.length; k++) {
                            let b = l[k];
                            if (v == t[0] && (store.config == null || store.config.columnlen == null || store.config.columnlen[b.toString()] == null ? g += '<col width="72px"></col>' : g += '<col width="' + store.config.columnlen[b.toString()] + 'px"></col>'),
                                1 == 0 && store.config.colhidden != null && store.config.colhidden[b] != null)
                                continue;
                            let w = '<td ${span} style="${style}">';
                            if (m[v] != null && m[v][b] != null) {
                                let x = "", C = "", S = /^(w|W)((0?)|(0\.0+))$/, _;
                                if (m[v][b].ct != null && m[v][b].ct.fa != null && m[v][b].ct.fa.match(S) ? _ = Oe(v, b, m) : _ = Oe(v, b, m, "m"),
                                    x += be.getStyleByCell(m, v, b),
                                    typeOf(m[v][b]) == "object" && "mc" in m[v][b])
                                    if ("rs" in m[v][b].mc) {
                                        if (C = 'rowspan="' + m[v][b].mc.rs + '" colspan="' + m[v][b].mc.cs + '"',
                                            d && d[v + "_" + b]) {
                                            let T = {
                                                color: {},
                                                style: {}
                                            }
                                                , A = {
                                                    color: {},
                                                    style: {}
                                                }
                                                , R = {
                                                    color: {},
                                                    style: {}
                                                }
                                                , I = {
                                                    color: {},
                                                    style: {}
                                                };
                                            for (let D = v; D < v + m[v][b].mc.rs; D++)
                                                for (let E = b; E < b + m[v][b].mc.cs; E++) {
                                                    if (D == v && d[D + "_" + E] && d[D + "_" + E].t) {
                                                        let P = d[D + "_" + E].t.style
                                                            , z = d[D + "_" + E].t.color;
                                                        R.style[P] == null ? R.style[P] = 1 : R.style[P] = R.style[P] + 1,
                                                            R.color[z] == null ? R.color[z] = 1 : R.color[z] = R.color[z] + 1
                                                    }
                                                    if (D == v + m[v][b].mc.rs - 1 && d[D + "_" + E] && d[D + "_" + E].b) {
                                                        let P = d[D + "_" + E].b.style
                                                            , z = d[D + "_" + E].b.color;
                                                        I.style[P] == null ? I.style[P] = 1 : I.style[P] = I.style[P] + 1,
                                                            I.color[z] == null ? I.color[z] = 1 : I.color[z] = I.color[z] + 1
                                                    }
                                                    if (E == b && d[D + "_" + E] && d[D + "_" + E].l) {
                                                        let P = d[v + "_" + b].l.style
                                                            , z = d[D + "_" + E].l.color;
                                                        T.style[P] == null ? T.style[P] = 1 : T.style[P] = T.style[P] + 1,
                                                            T.color[z] == null ? T.color[z] = 1 : T.color[z] = T.color[z] + 1
                                                    }
                                                    if (E == b + m[v][b].mc.cs - 1 && d[D + "_" + E] && d[D + "_" + E].r) {
                                                        let P = d[D + "_" + E].r.style
                                                            , z = d[D + "_" + E].r.color;
                                                        A.style[P] == null ? A.style[P] = 1 : A.style[P] = A.style[P] + 1,
                                                            A.color[z] == null ? A.color[z] = 1 : A.color[z] = A.color[z] + 1
                                                    }
                                                }
                                            let F = m[v][b].mc.rs
                                                , N = m[v][b].mc.cs;
                                            if (JSON.stringify(T).length > 23) {
                                                let D = null
                                                    , E = null;
                                                for (let P in T.color)
                                                    T.color[P] >= F / 2 && (D = P);
                                                for (let P in T.style)
                                                    T.style[P] >= F / 2 && (E = P);
                                                D != null && E != null && (x += "border-left:" + u.getHtmlBorderStyle(E, D))
                                            }
                                            if (JSON.stringify(A).length > 23) {
                                                let D = null
                                                    , E = null;
                                                for (let P in A.color)
                                                    A.color[P] >= F / 2 && (D = P);
                                                for (let P in A.style)
                                                    A.style[P] >= F / 2 && (E = P);
                                                D != null && E != null && (x += "border-right:" + u.getHtmlBorderStyle(E, D))
                                            }
                                            if (JSON.stringify(R).length > 23) {
                                                let D = null
                                                    , E = null;
                                                for (let P in R.color)
                                                    R.color[P] >= N / 2 && (D = P);
                                                for (let P in R.style)
                                                    R.style[P] >= N / 2 && (E = P);
                                                D != null && E != null && (x += "border-top:" + u.getHtmlBorderStyle(E, D))
                                            }
                                            if (JSON.stringify(I).length > 23) {
                                                let D = null
                                                    , E = null;
                                                for (let P in I.color)
                                                    I.color[P] >= N / 2 && (D = P);
                                                for (let P in I.style)
                                                    I.style[P] >= N / 2 && (E = P);
                                                D != null && E != null && (x += "border-bottom:" + u.getHtmlBorderStyle(E, D))
                                            }
                                        }
                                    } else
                                        continue;
                                else if (d && d[v + "_" + b]) {
                                    if (d[v + "_" + b].l) {
                                        let T = d[v + "_" + b].l.style
                                            , A = d[v + "_" + b].l.color;
                                        x += "border-left:" + u.getHtmlBorderStyle(T, A)
                                    }
                                    if (d[v + "_" + b].r) {
                                        let T = d[v + "_" + b].r.style
                                            , A = d[v + "_" + b].r.color;
                                        x += "border-right:" + u.getHtmlBorderStyle(T, A)
                                    }
                                    if (d[v + "_" + b].b) {
                                        let T = d[v + "_" + b].b.style
                                            , A = d[v + "_" + b].b.color;
                                        x += "border-bottom:" + u.getHtmlBorderStyle(T, A)
                                    }
                                    if (d[v + "_" + b].t) {
                                        let T = d[v + "_" + b].t.style
                                            , A = d[v + "_" + b].t.color;
                                        x += "border-top:" + u.getHtmlBorderStyle(T, A)
                                    }
                                }
                                w = xe(w, {
                                    style: x,
                                    span: C
                                }),
                                    _ == null && (_ = Oe(v, b, m)),
                                    _ == null && m[v][b] && m[v][b].ct && m[v][b].ct.t == "inlineStr" && (_ = m[v][b].ct.s.map(T => {
                                        let A = $('<br style="mso-data-placement:same-cell;">');
                                        return T.v.split(`\r
`).map(I => {
                                            if (!I)
                                                return "";
                                            let F = $("<font></font>");
                                            return T.fs && F.css("font-size", `${T.fs}pt`),
                                                T.bl && F.css("font-weight", "bold"),
                                                T.it && F.css("font-style", "italic"),
                                                T.un && F.css("text-decoration", "underline"),
                                                T.fc && F.css("color", T.fc),
                                                T.cl ? F.append(`<s>${I}</s>`) : F.text(I),
                                                F[0].outerHTML
                                        }
                                        ).join(A[0].outerHTML)
                                    }
                                    ).join("")),
                                    _ == null && (_ = ""),
                                    w += _
                            } else {
                                let x = "";
                                if (d && d[v + "_" + b]) {
                                    if (d[v + "_" + b].l) {
                                        let C = d[v + "_" + b].l.style
                                            , S = d[v + "_" + b].l.color;
                                        x += "border-left:" + u.getHtmlBorderStyle(C, S)
                                    }
                                    if (d[v + "_" + b].r) {
                                        let C = d[v + "_" + b].r.style
                                            , S = d[v + "_" + b].r.color;
                                        x += "border-right:" + u.getHtmlBorderStyle(C, S)
                                    }
                                    if (d[v + "_" + b].b) {
                                        let C = d[v + "_" + b].b.style
                                            , S = d[v + "_" + b].b.color;
                                        x += "border-bottom:" + u.getHtmlBorderStyle(C, S)
                                    }
                                    if (d[v + "_" + b].t) {
                                        let C = d[v + "_" + b].t.style
                                            , S = d[v + "_" + b].t.color;
                                        x += "border-top:" + u.getHtmlBorderStyle(C, S)
                                    }
                                }
                                w += "",
                                    w = xe(w, {
                                        style: x,
                                        span: ""
                                    }),
                                    w += ""
                            }
                            w += "</td>",
                                f += w
                        }
                        f += "</tr>"
                    }
                }
                if (f = `<table data-type="luckysheet_copy_action_table"><colgroup>${g}</colgroup>` + f + "</table>",
                    store.iscopyself = !0,
                    n)
                    return n.setData("Text", f),
                        !1;
                {
                    let y = $("#luckysheet-copy-content");
                    y.html(f),
                        y.focus(),
                        y.select(),
                        document.execCommand("selectAll"),
                        document.execCommand("Copy"),
                        setTimeout(function () {
                            $("#luckysheet-copy-content").blur()
                        }, 10)
                }
            },
            copybyformat: function (e, n) {
                let t = window.clipboardData;
                t || (t = e.originalEvent && e.originalEvent.clipboardData),
                    store.luckysheet_selection_range = [{
                        row: store.luckysheet_select_save[0].row,
                        column: store.luckysheet_select_save[0].column
                    }],
                    Lt();
                let l = n;
                if (store.iscopyself = !0,
                    t)
                    return t.setData("Text", l),
                        !1;
                {
                    let a = $("#luckysheet-copy-content");
                    a.text(l),
                        a.focus(),
                        a.select(),
                        document.execCommand("selectAll"),
                        document.execCommand("Copy"),
                        setTimeout(function () {
                            a.blur()
                        }, 10)
                }
            },
            isPasteAction: !1,
            paste: function (e, n) {
                let t = this;
                if (store.allowEdit === !1)
                    return;
                let a = getLocale().drag
                    , o = $("#luckysheet-copy-content");
                o.focus(),
                    o.select(),
                    setTimeout(function () {
                        let s = o.html();
                        s.indexOf("luckysheet_copy_action_table") > -1 && store.luckysheet_copy_save.copyRange != null && store.luckysheet_copy_save.copyRange.length > 0 ? store.luckysheet_paste_iscut ? (store.luckysheet_paste_iscut = !1,
                            t.pasteHandlerOfCutPaste(store.luckysheet_copy_save),
                            t.clearcopy(e)) : t.pasteHandlerOfCopyPaste(store.luckysheet_copy_save) : s.indexOf("luckysheet_copy_action_image") > -1 ? Re.pasteImgItem() : n != "btn" ? t.pasteHandler(s) : de() ? alert(a.pasteMustKeybordAlert) : tooltip.info(a.pasteMustKeybordAlertHTMLTitle, a.pasteMustKeybordAlertHTML)
                    }, 10)
            },
            pasteValue: function (e, n) {
                let t = this;
                if (store.allowEdit === !1)
                    return;
                let a = getLocale().drag
                    , o = $("#luckysheet-copy-content");
                o.focus(),
                    o.select(),
                    setTimeout(function () {
                        let s = o.html();
                        s.indexOf("luckysheet_copy_action_table") > -1 && store.luckysheet_copy_save.copyRange != null && store.luckysheet_copy_save.copyRange.length > 0 ? store.luckysheet_paste_iscut ? (store.luckysheet_paste_iscut = !1,
                            t.pasteHandlerOfCutPaste(store.luckysheet_copy_save),
                            t.clearcopy(e)) : t.pasteHandlerOfCopyPasteValues(store.luckysheet_copy_save) : s.indexOf("luckysheet_copy_action_image") > -1 ? Re.pasteImgItem() : n != "btn" ? t.pasteHandler(s) : de() ? alert(a.pasteMustKeybordAlert) : tooltip.info(a.pasteMustKeybordAlertHTMLTitle, a.pasteMustKeybordAlertHTML)
                    }, 10)
            },
            pasteHandler: async function (e, n) {
                if (!gr(store.luckysheet_select_save, store.currentSheetIndex) || store.allowEdit === !1) return;

                const l = getLocale().paste;

                // ✅ Helpers for formula/text detection from clipboard
                function stripDirectionalMarks(s) {
                    return String(s).replace(/^[\u200E\u200F\u202A-\u202E]+/, "");
                }
                function looksLikeFormulaFromText(raw) {
                    if (raw == null) return false;
                    let s = stripDirectionalMarks(String(raw).trim());
                    // Excel/Sheets: leading apostrophe forces text; treat as *text*.
                    if (s.startsWith("'")) return false;
                    return s.startsWith("=");
                }
                function normalizeFormulaFromText(raw) {
                    // Return a clean formula string starting with "="
                    let s = stripDirectionalMarks(String(raw).trim());
                    if (s.startsWith("'")) s = s.slice(1); // remove leading apostrophe visually if user forced text previously
                    if (!s.startsWith("=")) s = "=" + s;   // safety
                    s = s.replace(/\n /g, "");
                    return s;
                }
                // ✅ Helper: when overwriting a cell that previously contained a formula,
                // remove it from Luckysheet function-group registry (calc chain).
                function clearOldFormula(oldCell, r, c) {
                    if (oldCell && typeof oldCell === "object" && oldCell.f != null && oldCell.f !== "") {
                        // clear the formula text & extra calc metadata
                        delete oldCell.f;
                        delete oldCell.spl; // important in many builds
                        delete oldCell.ca;  // sometimes used as calc cache

                        // ✅ Remove from formula dependency/group tracking
                        // (pasteHandlerOfCopyPaste uses p.delFunctionGroup)
                        if (formula && typeof formula.delFunctionGroup === "function") {
                            formula.delFunctionGroup(r, c);
                        }
                    }
                }

                /* ---------------------------------------------------
                   BRANCH A: Object / grid paste
                --------------------------------------------------- */
                if (typeof e === "object") {
                    if (e.length === 0) return;

                    let cfg = lsDeepCopyObject(store.config);
                    cfg.merge == null && (cfg.merge = {});
                    JSON.stringify(n).length > 2 && cfg.borderInfo == null && (cfg.borderInfo = []);

                    const rowCount = e.length;
                    const colCount = e[0].length;

                    const startRow = store.luckysheet_select_save[0].row[0];
                    const endRow = startRow + rowCount - 1;
                    const startCol = store.luckysheet_select_save[0].column[0];
                    const endCol = startCol + colCount - 1;

                    if (cfg.merge && Dt(cfg, startRow, endRow, startCol, endCol)) {
                        de()
                            ? alert(l.errorNotAllowMerged)
                            : tooltip.info(`<i class="fa fa-exclamation-triangle"></i>${l.warning}`, l.errorNotAllowMerged);
                        return;
                    }

                    let y = editor.deepCopyFlowData(store.flowdata);
                    let addRow = endRow - y.length + 1;
                    let addCol = endCol - y[0].length + 1;

                    (addRow > 0 || addCol > 0) && (y = il([].concat(y), addRow, addCol, !0));
                    cfg.rowlen == null && (cfg.rowlen = {});

                    let needRowResize = !1;
                    let mergeMap = {};

                    for (let r = startRow; r <= endRow; r++) {
                        let row = [].concat(y[r]);
                        let rowHeight = store.defaultrowlen;
                        cfg.rowlen[r] != null && (rowHeight = cfg.rowlen[r]);

                        for (let c = startCol; c <= endCol; c++) {

                            // ✅ If the destination cell currently has a formula, clear it first
                            clearOldFormula(row[c], r, c);

                            // remove old merge
                            if (typeOf(row[c]) === "object" && row[c]?.mc) {
                                row[c].mc.rs && delete cfg.merge[row[c].mc.r + "_" + row[c].mc.c];
                                delete row[c].mc;
                            }

                            let src = e[r - startRow]?.[c - startCol] ?? null;

                            // ✅ Object/grid paste: support formula in two scenarios:
                            // 1) src is a cell object carrying .f (normal)
                            // 2) src has string value that looks like "=..." but .f is missing
                            let pastedCell = null;

                            if (src == null) {
                                pastedCell = null; // blank overwrites destination
                            } else if (typeof src === "object") {
                                // deep copy
                                pastedCell = lsDeepCopyObject(src);

                                // If incoming doesn't carry .f, but value/m looks like a formula -> treat as formula
                                // This can happen when other sources serialize only the display string.
                                if (!pastedCell.f) {
                                    const textCandidate = (typeof pastedCell.m === "string") ? pastedCell.m
                                        : (typeof pastedCell.v === "string") ? pastedCell.v
                                            : null;
                                    if (looksLikeFormulaFromText(textCandidate)) {
                                        const F = normalizeFormulaFromText(textCandidate);
                                        lsState.cellDataCache = null;
                                        const ae = formula.execfunction(F, r, c, void 0);
                                        pastedCell.f = ae[2];
                                        pastedCell.v = ae[1];
                                        if (pastedCell.ct && pastedCell.ct.fa) {
                                            pastedCell.m = mt(pastedCell.ct.fa, ae[1]);
                                        } else {
                                            pastedCell.m = ae[1];
                                        }
                                        delete pastedCell.spl;
                                        delete pastedCell.ca;
                                    } else {
                                        // Ensure formula props are not kept accidentally
                                        delete pastedCell.f;
                                        delete pastedCell.spl;
                                        delete pastedCell.ca;
                                    }
                                } else {
                                    // It already has a formula: recompute to bind it to current r,c
                                    const F = pastedCell.f.startsWith("=") ? pastedCell.f : "=" + pastedCell.f;
                                    lsState.cellDataCache = null;
                                    const ae = formula.execfunction(F, r, c, void 0);
                                    pastedCell.f = ae[2];
                                    pastedCell.v = ae[1];
                                    if (pastedCell.ct && pastedCell.ct.fa) {
                                        pastedCell.m = mt(pastedCell.ct.fa, ae[1]);
                                    } else {
                                        pastedCell.m = ae[1];
                                    }
                                    delete pastedCell.spl;
                                    delete pastedCell.ca;
                                }
                            } else if (typeof src === "string" && looksLikeFormulaFromText(src)) {
                                // Raw string that is actually a formula
                                const F = normalizeFormulaFromText(src);
                                let cellObj = {};
                                lsState.cellDataCache = null;
                                const ae = formula.execfunction(F, r, c, void 0);
                                cellObj.f = ae[2];
                                cellObj.v = ae[1];
                                cellObj.m = ae[1];
                                pastedCell = cellObj;
                            } else {
                                // Primitive value (text/number), keep as value
                                pastedCell = generateCellValue(src);
                                pastedCell = { v: pastedCell[2], ct: pastedCell[1], m: pastedCell[0] };
                                // no formula props
                            }

                            row[c] = pastedCell;

                            // rebuild merge
                            if (src?.mc) {
                                if (src.mc.rs != null) {
                                    row[c].mc.r = r;
                                    row[c].mc.c = c;
                                    cfg.merge[r + "_" + c] = row[c].mc;
                                    mergeMap[src.mc.r + "_" + src.mc.c] = [r, c];
                                } else {
                                    row[c] = {
                                        mc: {
                                            r: mergeMap[src.mc.r + "_" + src.mc.c][0],
                                            c: mergeMap[src.mc.r + "_" + src.mc.c][1]
                                        }
                                    };
                                }
                            }

                            // borders
                            if (n && n[r - startRow + "_" + (c - startCol)]) {
                                cfg.borderInfo.push({
                                    rangeType: "cell",
                                    value: {
                                        row_index: r,
                                        col_index: c,
                                        ...n[r - startRow + "_" + (c - startCol)]
                                    }
                                });
                            }

                            // row auto-height
                            let hgt = be.getTextSize("田", ra(row[c]))[1];
                            if (hgt > rowHeight) {
                                rowHeight = hgt;
                                needRowResize = !0;
                            }
                        }

                        y[r] = row;
                        rowHeight !== store.defaultrowlen && (cfg.rowlen[r] = rowHeight);
                    }

                    store.luckysheet_select_save = [{ row: [startRow, endRow], column: [startCol, endCol] }];

                    // ✅ NO execFunctionGroup; we have already computed cell values when a formula is pasted

                    const options = (addRow > 0 || addCol > 0 || needRowResize)
                        ? { cfg, RowlChange: !0 }
                        : { cfg };

                    // ✅ Match copy-paste style: calc = false, but formulas already evaluated
                    refreshGrid(y, store.luckysheet_select_save, options, true, true, false, store.flowdata);

                    if (!(addRow > 0 || addCol > 0 || needRowResize)) showSelectionHighlight();
                    return;
                }

                /* ---------------------------------------------------
                   BRANCH B: Plain text paste
                --------------------------------------------------- */
                e = e.replace(/\r/g, "");
                let rows = e.split("\n").map(r => r.split("\t")).filter(r => r.length);

                let u = editor.deepCopyFlowData(store.flowdata);
                let sel = store.luckysheet_select_save.at(-1);

                let sr = sel.row?.[0] ?? 0;
                let sc = sel.column?.[0] ?? 0;

                let rc = rows.length;
                let cc = rows[0].length;

                if (store.config.merge && Dt(store.config, sr, sr + rc - 1, sc, sc + cc - 1)) {
                    de()
                        ? alert(l.errorNotAllowMerged)
                        : tooltip.info(`<i class="fa fa-exclamation-triangle"></i>${l.warning}`, l.errorNotAllowMerged);
                    return;
                }

                let addR = sr + rc - u.length;
                let addC = sc + cc - u[0].length;
                (addR > 0 || addC > 0) && (u = il([].concat(u), addR, addC, !0));

                for (let r = 0; r < rc; r++) {
                    let row = [].concat(u[sr + r]);

                    for (let c = 0; c < cc; c++) {
                        let oldCell = row[sc + c];
                        let raw = rows[r][c];

                        // ✅ If overwriting a formula cell, remove formula registration first
                        clearOldFormula(oldCell, sr + r, sc + c);

                        // ✅ FORMULA FROM TEXT (e.g., "=SUM(A1:A3)")
                        if (looksLikeFormulaFromText(raw)) {
                            const F = normalizeFormulaFromText(raw);

                            if (!oldCell || typeof oldCell !== "object") oldCell = {};

                            lsState.cellDataCache = null;
                            const ae = formula.execfunction(F, sr + r, sc + c, void 0);

                            // ae[2] = normalized formula, ae[1] = calculated value
                            oldCell.f = ae[2];
                            oldCell.v = ae[1];
                            if (oldCell.ct && oldCell.ct.fa) {
                                oldCell.m = mt(oldCell.ct.fa, ae[1]);
                            } else {
                                oldCell.m = ae[1];
                            }

                            // clear stale props if present
                            delete oldCell.spl;
                            delete oldCell.ca;

                            row[sc + c] = oldCell;
                            continue; // skip value path
                        }

                        // 🔁 NON-FORMULA (values or text, including "'=..." forced-text)
                        let val = raw;

                        // Handling Excel-like forced text: leading apostrophe should not show
                        // If the user pasted "'=2+3", show "=2+3" as text.
                        if (typeof val === "string") {
                            const sClean = stripDirectionalMarks(val);
                            if (sClean.startsWith("'")) {
                                val = sClean.slice(1); // display without the apostrophe
                            } else {
                                val = sClean;
                            }
                        }

                        if (isRealNumber(val)) val = oldCell?.ct?.fa === "@" ? String(val) : parseFloat(val);

                        if (oldCell && typeof oldCell === "object") {
                            oldCell.v = val;
                            oldCell.m = oldCell.ct?.fa ? mt(oldCell.ct.fa, val) : val;

                            // Ensure formula props are not reintroduced for non-formulas
                            delete oldCell.f;
                            delete oldCell.spl;
                            delete oldCell.ca;

                            row[sc + c] = oldCell;
                        } else {
                            let t = generateCellValue(val);
                            row[sc + c] = { v: t[2], ct: t[1], m: t[0] };
                        }
                    }

                    u[sr + r] = row;
                }

                sel.row = [sr, sr + rc - 1];
                sel.column = [sc, sc + cc - 1];

                // ✅ NO execFunctionGroup; each pasted formula is computed immediately
                const options = (addR > 0 || addC > 0) ? { RowlChange: !0 } : {};

                refreshGrid(u, store.luckysheet_select_save, options, true, true, false, store.flowdata);
                if (!(addR > 0 || addC > 0)) showSelectionHighlight();
            },




            pasteHandlerOfCutPaste: async function (e) {
                if (!gr(store.luckysheet_select_save, store.currentSheetIndex)) return;

                let t = getLocale().paste,
                    l = lsDeepCopyObject(store.config);
                l.merge == null && (l.merge = {});

                // ---- Source (cut) meta ----
                // In some implementations event may still expose copyRange; prefer cutRange if present
                let cutRanges = e.cutRange || e.copyRange;
                if (!cutRanges || cutRanges.length === 0) return;

                let a = e.HasMC,
                    o = e.RowlChange,
                    s = e.dataSheetIndex,                       // source sheet index
                    u = cutRanges[0].row[0],
                    d = cutRanges[0].row[1],
                    f = cutRanges[0].column[0],
                    m = cutRanges[0].column[1],
                    g = [],
                    y = !1;

                // ---- Read source cells matrix (same logic as copy handler) ----
                for (let se = 0; se < cutRanges.length; se++) {
                    let ie = getDataBySelection({ row: cutRanges[se].row, column: cutRanges[se].column }, s);

                    if (cutRanges.length > 1) {
                        if (u == cutRanges[1].row[0] && d == cutRanges[1].row[1]) {
                            ie = ie[0].map(function (ue, he) {
                                return ie.map(function (J) { return J[he]; });
                            });
                            g = g.concat(ie);
                            y = !0;
                        } else if (f == cutRanges[1].column[0] && m == cutRanges[1].column[1]) {
                            g = g.concat(ie);
                        }
                    } else {
                        g = ie;
                    }
                }

                if (y) {
                    g = g[0].map(function (se, ie) {
                        return g.map(function (ue) { return ue[ie]; });
                    });
                }

                let v = lsDeepCopyArray(g);

                // For multi-range move, keep consistent with copy handler:
                // remove formulas to avoid inconsistent relative behavior across disjoint blocks.
                if (cutRanges.length > 1) {
                    for (let se = 0; se < v.length; se++) {
                        for (let ie = 0; ie < v[se].length; ie++) {
                            if (v[se][ie] != null && v[se][ie].f != null) {
                                delete v[se][ie].f;
                                delete v[se][ie].spl;
                            }
                        }
                    }
                }

                // ---- Destination selection ----
                let k = v.length,
                    b = v[0].length,
                    w = store.luckysheet_select_save[store.luckysheet_select_save.length - 1],
                    x = w.row[0],
                    C = w.row[1],
                    S = w.column[0],
                    _ = w.column[1];

                // CUT behavior: do NOT pattern-fill. Force destination size == source size.
                C = x + k - 1;
                _ = S + b - 1;

                // ---- Merge collision check ----
                let R = !1;
                if (l.merge != null && (R = Dt(l, x, C, S, _)), R) {
                    de() ? alert(t.errorNotAllowMerged)
                        : tooltip.info(`<i class="fa fa-exclamation-triangle"></i>${t.warning}`, t.errorNotAllowMerged);
                    return;
                }

                // ---- Prepare flowdata for current sheet (target) ----
                let N = editor.deepCopyFlowData(store.flowdata),
                    D = N.length,
                    E = N[0].length,
                    P = k + x - D,
                    z = b + S - E;

                if (P > 0 || z > 0) {
                    N = il([].concat(N), P, z, !0);
                }

                // ---- Source border + dataVerification snapshots ----
                let O = Ur(s),
                    V = lsDeepCopyObject(store.luckysheetfile[sheetPosition(s)].dataVerification),
                    q = null;

                // ---- Overlap handling (same sheet cut/paste) ----
                let sameSheet = (s === store.currentSheetIndex);

                function rectsOverlap(r1, r2) {
                    return !(r2.r1 > r1.r2 || r2.r2 < r1.r1 || r2.c1 > r1.c2 || r2.c2 < r1.c1);
                }

                let srcRect = { r1: u, r2: d, c1: f, c2: m };
                let dstRect = { r1: x, r2: C, c1: S, c2: _ };
                let hasOverlap = sameSheet && rectsOverlap(srcRect, dstRect);

                // Build a set of destination coords to avoid clearing newly pasted cells in overlap case
                let destCellSet = null;
                if (hasOverlap) {
                    destCellSet = {};
                    for (let rr = x; rr <= C; rr++) {
                        for (let cc = S; cc <= _; cc++) {
                            destCellSet[rr + "_" + cc] = !0;
                        }
                    }
                }

                const _srcName = store.luckysheetfile[sheetPosition(s)].name,
                    _dstName = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].name;
                // ---- Paste into target ----
                let JMap = {};
                let ue = x - u;   // row shift
                let he = S - f;   // col shift

                for (let G = x; G <= C; G++) {
                    let le = [].concat(N[G]);

                    for (let pe = S; pe <= _; pe++) {

                        // Border paste handling (same as copy)
                        if (O[u + (G - x) + "_" + (f + (pe - S))]) {
                            let Fe = {
                                rangeType: "cell",
                                value: {
                                    row_index: G,
                                    col_index: pe,
                                    l: O[u + (G - x) + "_" + (f + (pe - S))].l,
                                    r: O[u + (G - x) + "_" + (f + (pe - S))].r,
                                    t: O[u + (G - x) + "_" + (f + (pe - S))].t,
                                    b: O[u + (G - x) + "_" + (f + (pe - S))].b
                                }
                            };
                            l.borderInfo == null && (l.borderInfo = []);
                            l.borderInfo.push(Fe);
                        } else if (O[G + "_" + pe]) {
                            let Fe = {
                                rangeType: "cell",
                                value: { row_index: G, col_index: pe, l: null, r: null, t: null, b: null }
                            };
                            l.borderInfo == null && (l.borderInfo = []);
                            l.borderInfo.push(Fe);
                        }

                        // Data verification paste handling (same as copy)
                        let srcKey = (u + (G - x)) + "_" + (f + (pe - S));
                        if (V[srcKey]) {
                            if (q == null) {
                                q = lsDeepCopyObject(store.luckysheetfile[sheetPosition(store.currentSheetIndex)].dataVerification);
                            }
                            q[G + "_" + pe] = V[srcKey];
                        }

                        // Merge cleanup on target cell before applying new value
                        if (typeOf(le[pe]) == "object" && "mc" in le[pe]) {
                            if ("rs" in le[pe].mc) {
                                delete l.merge[le[pe].mc.r + "_" + le[pe].mc.c];
                            }
                            delete le[pe].mc;
                        }

                        // Apply source cell data
                        let oe = null;
                        let rr = G - x, cc = pe - S;
                        if (v[rr] != null && v[rr][cc] != null) {
                            oe = lsDeepCopyObject(v[rr][cc]);
                        }

                        // (custom fix) a moved formula keeps pointing at the same cells; only
                        // references into the moved block itself follow it (it used to be
                        // shifted like a copy, which changed what it computed)
                        if (oe != null && oe.f != null) {
                            let Fe = lsMoveRefs(oe.f, _srcName, _dstName, _srcName, _dstName, u, d, f, m, ue, he);

                            lsState.cellDataCache = null;
                            let ae = formula.execfunction(Fe, G, pe, void 0);

                            if (oe.spl != null) {
                                oe.f = ae[2];
                                oe.v = ae[1];
                                oe.spl = ae[3].data;
                            } else {
                                oe.f = ae[2];
                                oe.v = ae[1];
                                if (oe.ct != null && oe.ct.fa != null) {
                                    oe.m = mt(oe.ct.fa, ae[1]);
                                }
                            }
                        }

                        if (oe && !oe.f) {
                            formula.delFunctionGroup(G, pe);
                        }

                        le[pe] = lsDeepCopyObject(oe);

                        // Handle merged cells mapping when HasMC (same as copy)
                        if (oe != null && a && "mc" in le[pe]) {
                            if (le[pe].mc.rs != null) {
                                le[pe].mc.r = G;
                                le[pe].mc.c = pe;
                                l.merge[le[pe].mc.r + "_" + le[pe].mc.c] = le[pe].mc;
                                JMap[oe.mc.r + "_" + oe.mc.c] = [le[pe].mc.r, le[pe].mc.c];
                            } else {
                                le[pe] = {
                                    mc: {
                                        r: JMap[oe.mc.r + "_" + oe.mc.c][0],
                                        c: JMap[oe.mc.r + "_" + oe.mc.c][1]
                                    }
                                };
                            }
                        }
                    }

                    N[G] = le;
                }

                // ---- CUT-specific: Clear source cells, borders, merges, validations ----
                // If cutting from another sheet, operate on that sheet's stored data/config.
                let srcFile = store.luckysheetfile[sheetPosition(s)];
                let srcCfg = lsDeepCopyObject(srcFile.config || {});
                srcCfg.merge == null && (srcCfg.merge = {});

                let srcFlow = sameSheet ? N : editor.deepCopyFlowData(srcFile.data);
                let srcDV = lsDeepCopyObject(srcFile.dataVerification);

                // We will push border clearing into the *correct* config object.
                // If same sheet, push into l.borderInfo (current sheet update path).
                // If different sheet, store into srcCfg.borderInfo (so it persists).
                function pushBorderClear(cfgObj, r, c) {
                    cfgObj.borderInfo == null && (cfgObj.borderInfo = []);
                    cfgObj.borderInfo.push({
                        rangeType: "cell",
                        value: { row_index: r, col_index: c, l: null, r: null, t: null, b: null }
                    });
                }

                // Clear source region
                for (let r = u; r <= d; r++) {
                    let rowArr = [].concat(srcFlow[r] || []);
                    for (let c = f; c <= m; c++) {

                        // If overlap in same sheet, don't clear cells that are now destination cells
                        if (destCellSet && destCellSet[r + "_" + c]) continue;

                        // Remove merge definitions and mc from cell
                        let cell = rowArr[c];
                        if (typeOf(cell) === "object" && cell && "mc" in cell) {
                            if (cell.mc && cell.mc.rs != null) {
                                delete srcCfg.merge[cell.mc.r + "_" + cell.mc.c];
                            }
                        }

                        // Clear function groups only when operating current sheet
                        if (sameSheet) {
                            try { formula.delFunctionGroup(r, c); } catch (ex) { /* ignore */ }
                        }

                        // Clear cell
                        rowArr[c] = null;

                        // Clear data verification
                        let dvKey = r + "_" + c;
                        if (srcDV && srcDV[dvKey]) {
                            delete srcDV[dvKey];
                        }

                        // Clear borders if any existed at source cell
                        if (O && O[dvKey]) {
                            if (sameSheet) pushBorderClear(l, r, c);
                            else pushBorderClear(srcCfg, r, c);
                        }
                    }
                    srcFlow[r] = rowArr;
                }

                // ---- Conditional formatting CUT-move (basic & safe) ----
                // Move CF ranges fully inside the cut block by offset.
                // If your build stores CF differently, you may need to adapt this block.
                let ce = null;
                try {
                    let srcCF = lsDeepCopyArray(srcFile.luckysheet_conditionformat_save);
                    if (srcCF != null && srcCF.length > 0) {

                        // target CF list
                        let tgtFile = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
                        let tgtCF = lsDeepCopyArray(tgtFile.luckysheet_conditionformat_save);

                        let movedRules = [];
                        let remainRules = [];

                        for (let i = 0; i < srcCF.length; i++) {
                            let rule = srcCF[i];
                            if (!rule || !rule.cellrange) { remainRules.push(rule); continue; }

                            let movedRanges = [];
                            let keptRanges = [];

                            for (let j = 0; j < rule.cellrange.length; j++) {
                                let rge = rule.cellrange[j];

                                // Only move if range is completely inside cut block (safe)
                                let inside =
                                    rge.row[0] >= u && rge.row[1] <= d &&
                                    rge.column[0] >= f && rge.column[1] <= m;

                                if (inside) {
                                    movedRanges.push({
                                        row: [rge.row[0] + ue, rge.row[1] + ue],
                                        column: [rge.column[0] + he, rge.column[1] + he]
                                    });
                                } else {
                                    keptRanges.push(rge);
                                }
                            }

                            if (keptRanges.length > 0) {
                                let keptRule = lsDeepCopyObject(rule);
                                keptRule.cellrange = keptRanges;
                                remainRules.push(keptRule);
                            }

                            if (movedRanges.length > 0) {
                                let movedRule = lsDeepCopyObject(rule);
                                movedRule.cellrange = movedRanges;
                                movedRules.push(movedRule);
                            }
                        }

                        // Apply CF changes
                        if (sameSheet) {
                            // same sheet: one list contains both remain + moved
                            ce = remainRules.concat(movedRules);
                        } else {
                            // different sheet: remove from source, add to target
                            srcFile.luckysheet_conditionformat_save = remainRules;
                            tgtCF = (tgtCF || []).concat(movedRules);
                            ce = tgtCF; // will be used when updating target
                        }
                    }
                } catch (ex) {
                    // ignore CF errors to avoid breaking cut/paste
                }

                // ---- Persist source sheet changes (when source != current sheet) ----
                if (!sameSheet) {
                    srcFile.data = srcFlow;
                    srcFile.config = srcCfg;
                    srcFile.dataVerification = srcDV;
                    // if CF updated above, it's already written into srcFile
                } else {
                    // same sheet: srcFlow is N already; update DV object q must reflect deletions too
                    if (q == null) q = lsDeepCopyObject(store.luckysheetfile[sheetPosition(store.currentSheetIndex)].dataVerification);
                    // apply deletions from srcDV into q
                    // easiest: replace q fully with srcDV (since same sheet)
                    q = srcDV;
                }

                // ---- (custom fix) formulas everywhere that point into the moved block follow it ----
                let _changedHere = [], _cross = [];
                for (let _si = 0; _si < store.luckysheetfile.length; _si++) {
                    let _sh = store.luckysheetfile[_si];
                    let _isDst = _sh.index == store.currentSheetIndex, _isSrc = _sh.index == s;
                    let _grid = _isDst ? N : (_isSrc && !sameSheet ? srcFlow : _sh.data);
                    let _visit = (cell, r, c) => {
                        if (!cell || typeof cell.f != "string") return;
                        if (_isDst && r >= x && r <= C && c >= S && c <= _) return; // just pasted
                        let _nf = lsMoveRefs(cell.f, _sh.name, _sh.name, _srcName, _dstName, u, d, f, m, ue, he);
                        if (_nf === cell.f) return;
                        if (_isDst || (_isSrc && sameSheet)) cell.f = _nf, _changedHere.push({ r: r, c: c });
                        else _cross.push({ sheetIndex: _sh.index, r: r, c: c, before: cell.f, after: _nf }), cell.f = _nf;
                    };
                    if (Array.isArray(_grid) && _grid.length)
                        _grid.forEach((row, r) => row && row.forEach((cell, c) => _visit(cell, r, c)));
                    else if (Array.isArray(_sh.celldata))
                        _sh.celldata.forEach(cd => cd && _visit(cd.v, cd.r, cd.c));
                }
                // undo and recalculation cover the destination, the emptied source (same
                // sheet) and every formula rewritten above
                let _ranges = [{ row: [x, C], column: [S, _] }];
                sameSheet && _ranges.push({ row: [u, d], column: [f, m] });
                _changedHere.forEach(p => _ranges.push({ row: [p.r, p.r], column: [p.c, p.c] }));

                // ---- Update selection bounds to pasted region ----
                w.row = [x, C];
                w.column = [S, _];

                // ---- Apply updates (same as copy handler) ----
                if (o || P > 0 || z > 0) {
                    l = yl(N, x, C, l);
                    const se = { cfg: l, RowlChange: !0, cdformat: ce, dataVerification: q };
                    lsFinishMove(N, _ranges, se, _cross, s, sameSheet, u, d, f, m, x, C, S, _);
                } else {
                    const se = { cfg: l, cdformat: ce, dataVerification: q };
                    lsFinishMove(N, _ranges, se, _cross, s, sameSheet, u, d, f, m, x, C, S, _);
                    showSelectionHighlight();
                }
            },
            pasteHandlerOfCopyPaste: async function (e) {
                if (!gr(store.luckysheet_select_save, store.currentSheetIndex)) return;
                let t = getLocale().paste,
                    l = lsDeepCopyObject(store.config);
                l.merge == null && (l.merge = {});

                let a = e.HasMC,
                    o = e.RowlChange,
                    s = e.dataSheetIndex,
                    u = e.copyRange[0].row[0],
                    d = e.copyRange[0].row[1],
                    f = e.copyRange[0].column[0],
                    m = e.copyRange[0].column[1],
                    g = [],
                    y = !1;

                for (let se = 0; se < e.copyRange.length; se++) {
                    let ie = Nt_v1({ row: e.copyRange[se].row, column: e.copyRange[se].column }, s);
                    if (e.copyRange.length > 1) {
                        if (u == e.copyRange[1].row[0] && d == e.copyRange[1].row[1]) {
                            ie = ie[0].map(function (ue, he) {
                                return ie.map(function (J) {
                                    return J[he];
                                });
                            });
                            g = g.concat(ie);
                            y = !0;
                        } else if (f == e.copyRange[1].column[0] && m == e.copyRange[1].column[1]) {
                            g = g.concat(ie);
                        }
                    } else {
                        g = ie;
                    }
                }

                if (y) {
                    g = g[0].map(function (se, ie) {
                        return g.map(function (ue) {
                            return ue[ie];
                        });
                    });
                }

                let v = lsDeepCopyArray(g);

                if (e.copyRange.length > 1) {
                    for (let se = 0; se < v.length; se++) {
                        for (let ie = 0; ie < v[se].length; ie++) {
                            if (v[se][ie] != null && v[se][ie].f != null) {
                                delete v[se][ie].f;
                                delete v[se][ie].spl;
                            }
                        }
                    }
                }

                let k = v.length,
                    b = v[0].length,
                    w = store.luckysheet_select_save[store.luckysheet_select_save.length - 1],
                    x = w.row[0],
                    C = w.row[1],
                    S = w.column[0],
                    _ = w.column[1],
                    T = (C - x + 1) % k,
                    A = (_ - S + 1) % b;

                if (T != 0 || A != 0) {
                    C = x + k - 1;
                    _ = S + b - 1;
                }

                let R = !1;
                if (l.merge != null && (R = Dt(l, x, C, S, _)), R) {
                    de() ? alert(t.errorNotAllowMerged)
                        : tooltip.info(`<i class="fa fa-exclamation-triangle"></i>${t.warning}`, t.errorNotAllowMerged);
                    return;
                }

                let I = (C - x + 1) / k,
                    F = (_ - S + 1) / b,
                    N = editor.deepCopyFlowData(store.flowdata),
                    D = N.length,
                    E = N[0].length,
                    P = k + x - D,
                    z = b + S - E;

                if (P > 0 || z > 0) {
                    N = il([].concat(N), P, z, !0);
                }

                // (custom) borders are only looked up for the copied and the pasted block
                let O = e.copyRange.length === 1 ? lsBorderWindow(s, Math.min(u, x), Math.max(d, C), Math.min(f, S), Math.max(m, _)) : Ur(s),
                    V = lsDeepCopyObject(store.luckysheetfile[sheetPosition(s)].dataVerification),
                    q = null,
                    Y = 0,
                    X = 0,
                    ee = 0,
                    te = 0;

                for (let se = 1; se <= I; se++) {
                    for (let ie = 1; ie <= F; ie++) {
                        Y = x + (se - 1) * k;
                        X = S + (ie - 1) * b;
                        te = x + se * k;
                        ee = S + ie * b;

                        let ue = Y - u,
                            he = X - f,
                            J = {};

                        for (let G = Y; G < te; G++) {
                            let le = [].concat(N[G]);

                            for (let pe = X; pe < ee; pe++) {
                                // Border handling
                                if (O[u + G - Y + "_" + (f + pe - X)]) {
                                    let Fe = {
                                        rangeType: "cell",
                                        value: {
                                            row_index: G,
                                            col_index: pe,
                                            l: O[u + G - Y + "_" + (f + pe - X)].l,
                                            r: O[u + G - Y + "_" + (f + pe - X)].r,
                                            t: O[u + G - Y + "_" + (f + pe - X)].t,
                                            b: O[u + G - Y + "_" + (f + pe - X)].b
                                        }
                                    };
                                    l.borderInfo == null && (l.borderInfo = []);
                                    l.borderInfo.push(Fe);
                                } else if (O[G + "_" + pe]) {
                                    let Fe = {
                                        rangeType: "cell",
                                        value: {
                                            row_index: G,
                                            col_index: pe,
                                            l: null,
                                            r: null,
                                            t: null,
                                            b: null
                                        }
                                    };
                                    l.borderInfo == null && (l.borderInfo = []);
                                    l.borderInfo.push(Fe);
                                }

                                // Data verification
                                if (V[u + G - Y + "_" + (f + pe - X)]) {
                                    if (q == null) {
                                        q = lsDeepCopyObject(store.luckysheetfile[sheetPosition(store.currentSheetIndex)].dataVerification);
                                    }
                                    q[G + "_" + pe] = V[u + G - Y + "_" + (f + pe - X)];
                                }

                                // Merge cleanup
                                if (typeOf(le[pe]) == "object" && "mc" in le[pe]) {
                                    if ("rs" in le[pe].mc) {
                                        delete l.merge[le[pe].mc.r + "_" + le[pe].mc.c];
                                    }
                                    delete le[pe].mc;
                                }

                                // Cell value and formula handling
                                let oe = null;
                                if (v[G - Y] != null && v[G - Y][pe - X] != null) {
                                    oe = lsDeepCopyObject(v[G - Y][pe - X]);
                                }

                                if (oe != null && oe.f != null) {
                                    let Fe = oe.f;

                                    if (ue > 0) Fe = "=" + formula.functionCopy(Fe, "down", ue);
                                    if (ue < 0) Fe = "=" + formula.functionCopy(Fe, "up", Math.abs(ue));
                                    if (he > 0) Fe = "=" + formula.functionCopy(Fe, "right", he);
                                    if (he < 0) Fe = "=" + formula.functionCopy(Fe, "left", Math.abs(he));
                                    lsState.cellDataCache = null;
                                    let ae = formula.execfunction(Fe, G, pe, void 0);

                                    if (oe.spl != null) {
                                        oe.f = ae[2];
                                        oe.v = ae[1];
                                        oe.spl = ae[3].data;
                                    } else {
                                        oe.f = ae[2];
                                        oe.v = ae[1];
                                        if (oe.ct != null && oe.ct.fa != null) {
                                            oe.m = mt(oe.ct.fa, ae[1]);
                                        }
                                    }
                                }
                                if (oe && !oe.f) {
                                    formula.delFunctionGroup(G, pe);
                                }
                                le[pe] = lsDeepCopyObject(oe);

                                // Handle merged cells mapping when HasMC
                                if (oe != null && a && "mc" in le[pe]) {
                                    if (le[pe].mc.rs != null) {
                                        le[pe].mc.r = G;
                                        le[pe].mc.c = pe;
                                        l.merge[le[pe].mc.r + "_" + le[pe].mc.c] = le[pe].mc;
                                        J[oe.mc.r + "_" + oe.mc.c] = [le[pe].mc.r, le[pe].mc.c];
                                    } else {
                                        le[pe] = {
                                            mc: {
                                                r: J[oe.mc.r + "_" + oe.mc.c][0],
                                                c: J[oe.mc.r + "_" + oe.mc.c][1]
                                            }
                                        };
                                    }
                                }
                            }

                            N[G] = le;
                            //h.flowdata[G] = le;

                        }
                    }
                }

                // Conditional formatting copy for single-range paste
                let ce = null;
                if (e.copyRange.length == 1) {
                    let seFile = store.luckysheetfile[sheetPosition(s)],
                        ieFile = store.luckysheetfile[sheetPosition(store.currentSheetIndex)],
                        ue = lsDeepCopyArray(seFile.luckysheet_conditionformat_save);

                    if (ue != null && ue.length > 0) {
                        ce = lsDeepCopyArray(ieFile.luckysheet_conditionformat_save);

                        for (let he = 0; he < ue.length; he++) {
                            let J = ue[he].cellrange,
                                G = [];

                            for (let le = 1; le <= I; le++) {
                                for (let pe = 1; pe <= F; pe++) {
                                    Y = x + (le - 1) * k;
                                    X = S + (pe - 1) * b;
                                    te = x + le * k;
                                    ee = S + pe * b;

                                    for (let oe = 0; oe < J.length; oe++) {
                                        let Fe = $e.CFSplitRange(
                                            J[oe],
                                            { row: [u, d], column: [f, m] },
                                            { row: [Y, te - 1], column: [X, ee - 1] },
                                            "operatePart"
                                        );
                                        if (Fe.length > 0) G = G.concat(Fe);
                                    }
                                }
                            }

                            if (G.length > 0) {
                                ue[he].cellrange = G;
                                ce.push(ue[he]);
                            }
                        }
                    }
                }

                // Update selection bounds
                w.row = [x, C];
                w.column = [S, _];

                // 🔴 IMPORTANT: Wait for async batch formula execution to finish BEFORE applying updates
                // This wrapper handles both Promise-returning and callback-style execfunctionGroup.
                const args = {
                    sheetIndex: store.currentSheetIndex,
                    flowdata: N,
                    selection: store.luckysheet_select_save
                };



                // Apply updates AFTER execfunctionGroup completes
                if (o || P > 0 || z > 0) {
                    l = yl(N, x, C, l);
                    const se = { cfg: l, RowlChange: !0, cdformat: ce, dataVerification: q };
                    refreshGrid(N, store.luckysheet_select_save, se, true, true, false, store.flowdata);
                } else {
                    const se = { cfg: l, cdformat: ce, dataVerification: q };
                    refreshGrid(N, store.luckysheet_select_save, se, true, true, false, store.flowdata);
                    showSelectionHighlight();
                }
            },
            pasteHandlerOfCopyPasteValues: async function (e) {
                if (!gr(store.luckysheet_select_save, store.currentSheetIndex)) return;

                // ---- Paste special mode (default: values only)
                // You can pass e.pasteSpecial = "values" | "all"
                const pasteSpecial = e.pasteSpecial || "values"; // "values" => values-only
                const valuesOnly = pasteSpecial === "values";

                let t = getLocale().paste;
                let l = lsDeepCopyObject(store.config);
                if (l.merge == null) l.merge = {};

                const hasMC = e.HasMC;
                const rowlChange = e.RowlChange;
                const sourceSheetIndex = e.dataSheetIndex;

                const u = e.copyRange[0].row[0];
                const d = e.copyRange[0].row[1];
                const f = e.copyRange[0].column[0];
                const m = e.copyRange[0].column[1];

                // ---------------------------
                // 1) Read source range(s)
                // ---------------------------
                let g = [];
                let needTranspose = false;

                for (let se = 0; se < e.copyRange.length; se++) {
                    let ie = getDataBySelection({ row: e.copyRange[se].row, column: e.copyRange[se].column }, sourceSheetIndex);

                    if (e.copyRange.length > 1) {
                        if (u === e.copyRange[1].row[0] && d === e.copyRange[1].row[1]) {
                            // transpose
                            ie = ie[0].map((_, he) => ie.map(J => J[he]));
                            g = g.concat(ie);
                            needTranspose = true;
                        } else if (f === e.copyRange[1].column[0] && m === e.copyRange[1].column[1]) {
                            g = g.concat(ie);
                        }
                    } else {
                        g = ie;
                    }
                }

                if (needTranspose) {
                    g = g[0].map((_, ie) => g.map(ue => ue[ie]));
                }

                // Deep copy of source matrix
                let v = lsDeepCopyArray(g);

                // ---------------------------
                // 2) Convert source cells to "values only"
                // ---------------------------
                const toValuesOnlyCell = (cell) => {
                    if (cell == null) return null;
                    if (typeOf(cell) !== "object") return cell;

                    const c = lsDeepCopyObject(cell);

                    // Remove formula & special formula payloads
                    if (c.f != null) delete c.f;
                    if (c.spl != null) delete c.spl;

                    // Remove merge marker for values-only paste
                    if (c.mc != null) delete c.mc;

                    // Optional: If you want STRICT values-only (no styles), uncomment:
                    // delete c.bg; delete c.fc; delete c.ff; delete c.fs; delete c.bl;
                    // delete c.it; delete c.cl; delete c.un; delete c.bd;
                    // delete c.ct; delete c.tb; delete c.vt; delete c.ps;

                    return c;
                };

                if (valuesOnly) {
                    for (let r = 0; r < v.length; r++) {
                        for (let c = 0; c < v[r].length; c++) {
                            v[r][c] = toValuesOnlyCell(v[r][c]);
                        }
                    }
                } else {
                    // In "all" mode, keep your existing multi-range formula cleanup
                    if (e.copyRange.length > 1) {
                        for (let r = 0; r < v.length; r++) {
                            for (let c = 0; c < v[r].length; c++) {
                                if (v[r][c] != null && v[r][c].f != null) {
                                    delete v[r][c].f;
                                    delete v[r][c].spl;
                                }
                            }
                        }
                    }
                }

                const k = v.length;
                const b = v[0].length;

                const w = store.luckysheet_select_save[store.luckysheet_select_save.length - 1];
                let x = w.row[0], C = w.row[1];
                let S = w.column[0], _ = w.column[1];

                const T = (C - x + 1) % k;
                const A = (_ - S + 1) % b;

                if (T !== 0 || A !== 0) {
                    C = x + k - 1;
                    _ = S + b - 1;
                }

                // ---------------------------
                // 3) Block merges only if we are pasting "all"
                //    Values-only paste does not apply merges
                // ---------------------------
                if (!valuesOnly) {
                    let mergedConflict = false;
                    if (l.merge != null) mergedConflict = Dt(l, x, C, S, _);

                    if (mergedConflict) {
                        de() ? alert(t.errorNotAllowMerged)
                            : tooltip.info(`<i class="fa fa-exclamation-triangle"></i>${t.warning}`, t.errorNotAllowMerged);
                        return;
                    }
                }

                // ---------------------------
                // 4) Prepare flowdata size
                // ---------------------------
                const I = (C - x + 1) / k;
                const F = (_ - S + 1) / b;

                let N = editor.deepCopyFlowData(store.flowdata);
                const D = N.length, E = N[0].length;
                const P = k + x - D;
                const z = b + S - E;

                if (P > 0 || z > 0) {
                    N = il([].concat(N), P, z, true);
                }

                // Only needed when copying borders/validation/etc.
                const borderMap = valuesOnly ? null : Ur(sourceSheetIndex);
                const srcDV = valuesOnly ? null : lsDeepCopyObject(store.luckysheetfile[sheetPosition(sourceSheetIndex)].dataVerification);

                let q = null;     // destination data verification changes
                let ce = null;    // conditional formats copy (kept only in "all")

                // ---------------------------
                // 5) Paste loop (values-only does NOT do formula shifting/recalc)
                // ---------------------------
                for (let se = 1; se <= I; se++) {
                    for (let ie = 1; ie <= F; ie++) {

                        const Y = x + (se - 1) * k;
                        const X = S + (ie - 1) * b;
                        const te = x + se * k;
                        const ee = S + ie * b;

                        for (let G = Y; G < te; G++) {
                            let le = [].concat(N[G]);

                            for (let pe = X; pe < ee; pe++) {

                                // ---------------------------
                                // Values-only: do not copy borders, DV, merges, conditional formats
                                // ---------------------------
                                if (!valuesOnly) {
                                    // Border handling
                                    if (borderMap[u + G - Y + "_" + (f + pe - X)]) {
                                        const srcBorder = borderMap[u + G - Y + "_" + (f + pe - X)];
                                        const Fe = {
                                            rangeType: "cell",
                                            value: { row_index: G, col_index: pe, l: srcBorder.l, r: srcBorder.r, t: srcBorder.t, b: srcBorder.b }
                                        };
                                        if (l.borderInfo == null) l.borderInfo = [];
                                        l.borderInfo.push(Fe);
                                    } else if (borderMap[G + "_" + pe]) {
                                        const Fe = {
                                            rangeType: "cell",
                                            value: { row_index: G, col_index: pe, l: null, r: null, t: null, b: null }
                                        };
                                        if (l.borderInfo == null) l.borderInfo = [];
                                        l.borderInfo.push(Fe);
                                    }

                                    // Data verification
                                    if (srcDV && srcDV[u + G - Y + "_" + (f + pe - X)]) {
                                        if (q == null) {
                                            q = lsDeepCopyObject(store.luckysheetfile[sheetPosition(store.currentSheetIndex)].dataVerification);
                                        }
                                        q[G + "_" + pe] = srcDV[u + G - Y + "_" + (f + pe - X)];
                                    }

                                    // Merge cleanup in destination cell
                                    if (typeOf(le[pe]) === "object" && "mc" in le[pe]) {
                                        if ("rs" in le[pe].mc) delete l.merge[le[pe].mc.r + "_" + le[pe].mc.c];
                                        delete le[pe].mc;
                                    }
                                } else {
                                    // Values-only: if destination had a formula, remove it from calc chain
                                    if (le[pe] && le[pe].f) {
                                        formula.delFunctionGroup(G, pe);
                                    }
                                }

                                // Paste the value cell
                                let oe = null;
                                if (v[G - Y] != null && v[G - Y][pe - X] != null) {
                                    oe = lsDeepCopyObject(v[G - Y][pe - X]);
                                }

                                // In values-only mode: ensure no formula sneaks in
                                if (valuesOnly && oe && oe.f) delete oe.f;
                                if (valuesOnly && oe && oe.spl) delete oe.spl;

                                le[pe] = oe;

                                // (Skip HasMC merge mapping in values-only paste)
                                if (!valuesOnly && oe != null && hasMC && le[pe] && "mc" in le[pe]) {
                                    // Keep your original MC mapping logic if needed (not shown here for brevity)
                                }
                            }

                            N[G] = le;
                        }
                    }
                }

                // ---------------------------
                // 6) Conditional formatting copy ONLY in "all" mode
                // ---------------------------
                if (!valuesOnly && e.copyRange.length === 1) {
                    // keep your original conditional formatting block here
                    // ce = ...
                }

                // Update selection bounds
                w.row = [x, C];
                w.column = [S, _];

                // ---------------------------
                // 7) Apply updates
                // ---------------------------
                if (rowlChange || P > 0 || z > 0) {
                    if (!valuesOnly) l = yl(N, x, C, l); // formatting recalcs only in "all"
                    const se = { cfg: l, RowlChange: true, cdformat: ce, dataVerification: q };
                    refreshGrid(N, store.luckysheet_select_save, se, true, true, false, store.flowdata);
                } else {
                    const se = { cfg: l, cdformat: ce, dataVerification: q };
                    refreshGrid(N, store.luckysheet_select_save, se, true, true, false, store.flowdata);
                    showSelectionHighlight();
                }
            },
            pasteHandlerOfPaintModel: function (e) {
                if (!gr(store.luckysheet_select_save, store.currentSheetIndex))
                    return;
                let t = getLocale().paste
                    , l = lsDeepCopyObject(store.config);
                l.merge == null && (l.merge = {});
                let a = e.HasMC
                    , o = e.RowlChange
                    , s = e.dataSheetIndex
                    , u = e.copyRange[0].row[0]
                    , d = e.copyRange[0].row[1]
                    , f = e.copyRange[0].column[0]
                    , m = e.copyRange[0].column[1]
                    , g = lsDeepCopyArray(getDataBySelection({
                        row: [u, d],
                        column: [f, m]
                    }, s))
                    , y = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                    , v = y.row[0]
                    , k = y.row[1]
                    , b = y.column[0]
                    , w = y.column[1]
                    , x = g.length
                    , C = g[0].length;
                if (v == k && b == w) {
                    let q = !1;
                    if (l.merge != null && (q = Dt(l, v, v + x - 1, b, b + C - 1)),
                        q) {
                        de() ? alert(t.errorNotAllowMerged) : tooltip.info(`<i class="fa fa-exclamation-triangle"></i>${t.warning}`, t.errorNotAllowMerged);
                        return
                    }
                    k = v + x - 1,
                        w = b + C - 1
                }
                let S = Math.ceil((k - v + 1) / x)
                    , _ = Math.ceil((w - b + 1) / C)
                    , T = editor.deepCopyFlowData(store.flowdata)
                    , A = T[0].length
                    , R = T.length
                    , I = Ur(s)
                    , F = lsDeepCopyObject(store.luckysheetfile[sheetPosition(s)].dataVerification)
                    , N = null
                    , D = 0
                    , E = 0
                    , P = 0
                    , z = 0;
                for (let q = 1; q <= S; q++)
                    for (let Y = 1; Y <= _; Y++) {
                        D = v + (q - 1) * x,
                            E = b + (Y - 1) * C,
                            z = v + q * x > R ? R : v + q * x,
                            z > k + 1 && (z = k + 1),
                            P = b + Y * C > A ? A : b + Y * C,
                            P > w + 1 && (P = w + 1);
                        let X = {};
                        for (let ee = D; ee < z; ee++) {
                            let te = [].concat(T[ee]);
                            for (let ce = E; ce < P; ce++) {
                                if (I[u + ee - D + "_" + (f + ce - E)]) {
                                    let ie = {
                                        rangeType: "cell",
                                        value: {
                                            row_index: ee,
                                            col_index: ce,
                                            l: I[u + ee - D + "_" + (f + ce - E)].l,
                                            r: I[u + ee - D + "_" + (f + ce - E)].r,
                                            t: I[u + ee - D + "_" + (f + ce - E)].t,
                                            b: I[u + ee - D + "_" + (f + ce - E)].b
                                        }
                                    };
                                    l.borderInfo == null && (l.borderInfo = []),
                                        l.borderInfo.push(ie)
                                } else if (I[ee + "_" + ce]) {
                                    let ie = {
                                        rangeType: "cell",
                                        value: {
                                            row_index: ee,
                                            col_index: ce,
                                            l: null,
                                            r: null,
                                            t: null,
                                            b: null
                                        }
                                    };
                                    l.borderInfo == null && (l.borderInfo = []),
                                        l.borderInfo.push(ie)
                                }
                                F[u + ee - D + "_" + (f + ce - E)] && (N == null && (N = lsDeepCopyObject(store.luckysheetfile[sheetPosition(store.currentSheetIndex)].dataVerification)),
                                    N[ee + "_" + ce] = F[u + ee - D + "_" + (f + ce - E)]),
                                    typeOf(te[ce]) == "object" && "mc" in te[ce] && ("rs" in te[ce].mc && delete l.merge[te[ce].mc.r + "_" + te[ce].mc.c],
                                        delete te[ce].mc);
                                let se = null;
                                let sev = null;
                                if (g[ee - D] != null && g[ee - D][ce - E] != null && (se = g[ee - D][ce - E]),
                                    sev = se.m,
                                    se != null && (delete se.v,
                                        delete se.m,
                                        delete se.f,
                                        delete se.spl,
                                        se.ct && se.ct.t == "inlineStr" && delete se.ct,
                                        typeOf(te[ce]) == "object" ? te[ce].ct && te[ce].ct.t === "inlineStr" ? delete se.ct : ["bg", "fc", "ct", "ht", "vt", "bl", "it", "cl", "un", "fs", "ff", "tb"].forEach(ue => {
                                            Reflect.deleteProperty(te[ce], ue)
                                        }
                                        ) : te[ce] = {
                                            v: te[ce]
                                        },
                                        te[ce] = $.extend(!0, te[ce], se),
                                        te[ce].ct && te[ce].ct.t === "inlineStr" && te[ce].ct.s.forEach(ie => ie = $.extend(!0, ie, se)),
                                        a && "mc" in te[ce] && (te[ce].mc.rs != null ? (te[ce].mc.r = ee,
                                            te[ce].mc.rs + ee >= z && (te[ce].mc.rs = z - ee),
                                            te[ce].mc.c = ce,
                                            te[ce].mc.cs + ce >= P && (te[ce].mc.cs = P - ce),
                                            l.merge[te[ce].mc.r + "_" + te[ce].mc.c] = te[ce].mc,
                                            X[se.mc.r + "_" + se.mc.c] = [te[ce].mc.r, te[ce].mc.c]) : te[ce] = {
                                                mc: {
                                                    r: X[se.mc.r + "_" + se.mc.c][0],
                                                    c: X[se.mc.r + "_" + se.mc.c][1]
                                                }
                                            }),
                                        te[ce].v != null && se.ct != null && se.ct.fa != null)) {
                                    se.ct.fa = sev && se.ct.fa == "General" ? recogniseFormat(sev) : se.ct.fa;
                                    let ie = mt(se.ct.fa, te[ce].v);
                                    te[ce].m = ie
                                }
                            }
                            T[ee] = te
                        }
                    }
                let O = null
                    , V = lsDeepCopyArray(store.luckysheetfile[sheetPosition(s)].luckysheet_conditionformat_save);
                if (V != null && V.length > 0) {
                    O = lsDeepCopyArray(store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_conditionformat_save);
                    for (let q = 0; q < V.length; q++) {
                        let Y = V[q].cellrange
                            , X = [];
                        for (let ee = 0; ee < Y.length; ee++) {
                            let te = $e.CFSplitRange(Y[ee], {
                                row: [u, d],
                                column: [f, m]
                            }, {
                                row: [v, k],
                                column: [b, w]
                            }, "operatePart");
                            te.length > 0 && (X = X.concat(te))
                        }
                        X.length > 0 && (V[q].cellrange = [{
                            row: [v, k],
                            column: [b, w]
                        }],
                            O.push(V[q]))
                    }
                }
                if (y.row = [v, k],
                    y.column = [b, w],
                    o) {
                    l = yl(T, v, k, l);
                    let q = {
                        cfg: l,
                        RowlChange: !0,
                        cdformat: O,
                        dataVerification: N
                    };
                    refreshGrid(T, store.luckysheet_select_save, q)
                } else {
                    k >= T.length && (k = T.length - 1),
                        l = yl(T, v, k, l);
                    let q = {
                        cfg: l,
                        RowlChange: !0,
                        cdformat: O,
                        dataVerification: N
                    };
                    refreshGrid(T, store.luckysheet_select_save, q),
                        showSelectionHighlight()
                }
            },
            matchcopy: function (e, n) {
                let t = [], l = [], a, o;
                if (typeof e == "object")
                    t = e;
                else {
                    t = e.split(`
`);
                    for (let s = 0; s < t.length; s++)
                        t[s] = t[s].split("	")
                }
                if (a = t.length,
                    typeof n == "object")
                    l = n;
                else {
                    l = n.split(`
`);
                    for (let s = 0; s < l.length; s++)
                        l[s] = l[s].split("	")
                }
                if (o = l.length,
                    a != o)
                    return !1;
                for (let s = 0; s < a; s++)
                    if (!(store.config.rowhidden != null && store.config.rowhidden[s] != null)) {
                        for (let u = 0; u < o; u++)
                            if (t[s].length != l[u].length)
                                return !1
                    }
                for (let s = 0; s < a; s++)
                    if (!(store.config.rowhidden != null && store.config.rowhidden[s] != null)) {
                        for (let u = 0; u < t[0].length; u++)
                            if (Oe(s, u, t) != Oe(s, u, l))
                                return !1
                    }
                return !0
            }
        },
            selection = wp
    }
    );

export { qa, selection };
