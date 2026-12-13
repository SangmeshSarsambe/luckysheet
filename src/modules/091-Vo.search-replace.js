// Find and Replace dialog (Ctrl+F / Ctrl+H, toolbar "Find and replace").
// (custom) Rewritten to follow Excel; the matching rules are in engine/find-replace.js:
//   - wildcards * ? ~ and literal special characters (the old code built a broken regular
//     expression from the text, so "(", "$", "+" ... matched wrongly or threw)
//   - Within: Sheet / Workbook, Look in: Values / Formulas, Find previous (Shift+Enter)
//   - Replace replaces the active cell only when it is a match, then moves to the next one
//   - Replace works on formulas and underlying values: it used to write the displayed text
//     back, which left formula cells with their old formula and a wrong value, and turned
//     formatted numbers ("$1,000") into text
//   - Replace All reports how many cells changed; one undo step per sheet
import { lazyInit, Ml } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Mt, de } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { at, ft, jt } from "./012-jt.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { Kt, lsDeepCopyArray, editor } from "./026-Kt.flowdata-control.js";
import { Al, vn } from "./038-Al.js";
import { setCellValue, fr } from "./039-fr.js";
import { _l, bn } from "./055-_l.js";
import { Gt, refreshGrid } from "./063-Gt.refresh-undo.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { Ni } from "./072-Ni.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { formula, Ht } from "./078-Ht.formula-engine.js";
import { Qf } from "./090-Qf.js";
import { Xt, showSelectionHighlight } from "./093-Xt.js";
import { ht, columnIndexToLetters, xe } from "./099-ht.js";
import { buildMatcher, cellSearchText, rawText, sortByRows, nextIndex } from "../engine/find-replace.js";

    // English fallback for strings the older locale files do not have
    const EXTRA = {
        within: "Within", withinSheet: "Sheet", withinWorkbook: "Workbook",
        lookIn: "Look in", lookInValues: "Values", lookInFormulas: "Formulas",
        findPrevBtn: "Find previous", regexError: "The regular expression is not valid",
        replaceDoneTip: "All done. ${xlength} replacement(s) made.", foundTip: "${xlength} cell(s) found",
    };
    function L(key) {
        const t = getLocale().findAndReplace || {};
        return t[key] != null ? t[key] : EXTRA[key]
    }
    function say(msg) {
        de() ? alert(msg) : tooltip.info(msg, "")
    }

    var qi, Bp, Ar, Vo = lazyInit(() => {
        ht();
        Et();
        jt();
        Xt();
        gl();
        Mt();
        Al();
        fr();
        Gt();
        Kt();
        el();
        Ni();
        Ze();
        vt();
        _l();
        Ht();
        qi = Ml(Qf());
        const esc = s => (0, qi.default)(String(s));
        const $d = sel => $("#luckysheet-search-replace " + sel);
        const checked = id => $d(`#${id} input[type='checkbox']`).is(":checked");

        // ------------------------------------------------------------ options and cells

        function options() {
            const replaceTab = $d("#replaceTab").hasClass("on");
            return {
                text: $d("#searchInput input").val(),
                replacement: $d("#replaceInput input").val() || "",
                regex: checked("regCheck"),
                wholeCell: checked("wordCheck"),
                matchCase: checked("caseCheck"),
                within: $d("#srWithin").val() === "workbook" ? "workbook" : "sheet",
                // Excel: Replace always looks in formulas
                lookIn: replaceTab ? "formulas" : ($d("#srLookIn").val() === "formulas" ? "formulas" : "values"),
            }
        }
        function matcherFor(o) {
            if (o.text == null || o.text === "") {
                say(L("searchInputTip"));
                return null
            }
            const m = buildMatcher(o.text, o);
            if (m.error) {
                say(m.error === "regex" ? L("regexError") : L("searchInputTip"));
                return null
            }
            return m
        }
        // sheets searched, the current one first, then the rest in tab order
        function sheetsToSearch(o) {
            const cur = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
            if (o.within !== "workbook") return [cur];
            const all = store.luckysheetfile.filter(f => f && f.hide != 1).sort((a, b) => (a.order || 0) - (b.order || 0));
            const i = all.indexOf(cur);
            return i < 0 ? all : all.slice(i).concat(all.slice(0, i))
        }
        function gridOf(file) {
            if (file.index == store.currentSheetIndex) return store.flowdata;
            if (file.data && file.data.length) return file.data;
            return sheetManage.buildGridData(file)
        }
        // a selection of more than one cell limits the search to it (Excel); else the whole sheet
        function selectionScope() {
            const s = store.luckysheet_select_save || [];
            if (!s.length) return null;
            if (s.length == 1 && s[0].row[0] == s[0].row[1] && s[0].column[0] == s[0].column[1]) return null;
            return lsDeepCopyArray(s)
        }
        // matches of one sheet, by rows: [{ r, c }]
        function matchesIn(file, m, o, ranges) {
            const g = gridOf(file);
            if (!g || !g.length) return [];
            const rs = ranges || [{ row: [0, g.length - 1], column: [0, (g[0] || []).length - 1] }];
            const out = [], seen = new Set();
            for (const rg of rs) {
                const r1 = Math.max(0, rg.row[0]), r2 = Math.min(g.length - 1, rg.row[1]);
                for (let r = r1; r <= r2; r++) {
                    const row = g[r];
                    if (!row) continue;
                    const c2 = Math.min(row.length - 1, rg.column[1]);
                    for (let c = Math.max(0, rg.column[0]); c <= c2; c++) {
                        const cell = row[c];
                        if (cell == null) continue;
                        const key = r + "_" + c;
                        if (seen.has(key)) continue;
                        let display = null;
                        if (o.lookIn !== "formulas" || !(typeof cell === "object" && cell.f))
                            display = displayText(cell, r, c, g);
                        const text = cellSearchText(cell, display, o.lookIn);
                        if (text != null && text !== "" && m.test(text)) seen.add(key), out.push({ r, c })
                    }
                }
            }
            return sortByRows(out)
        }
        // what the cell shows ("1,000.00", "25%"): Look in Values compares this (Excel)
        function displayText(cell, r, c, g) {
            if (cell != null && typeof cell === "object" && cell.m != null && cell.m !== "") return String(cell.m);
            const v = vn(r, c, g);
            return v == null ? null : String(v)
        }
        function activeCell() {
            const s = store.luckysheet_select_save || [];
            const last = s[s.length - 1];
            if (!last) return { r: -1, c: -1 };
            return {
                r: last.row_focus != null ? +last.row_focus : +last.row[0],
                c: last.column_focus != null ? +last.column_focus : +last.column[0]
            }
        }
        // show a cell: switch sheet if needed, select it (inside the selection scope when
        // there is one) and scroll it into view
        function focusCell(sheetIndex, r, c, scope) {
            sheetIndex != store.currentSheetIndex && sheetManage.changeSheetExec(sheetIndex);
            if (scope) {
                for (let i = 0; i < scope.length; i++) {
                    const a = scope[i];
                    if (r >= a.row[0] && r <= a.row[1] && c >= a.column[0] && c <= a.column[1]) {
                        a.row_focus = r, a.column_focus = c;
                        scope.splice(i, 1), scope.push(a);
                        break
                    }
                }
                store.luckysheet_select_save = scope
            } else
                store.luckysheet_select_save = [{ row: [r, r], column: [c, c], row_focus: r, column_focus: c }];
            showSelectionHighlight();
            const sl = $("#luckysheet-cell-main").scrollLeft(), st = $("#luckysheet-cell-main").scrollTop()
                , h = $("#luckysheet-cell-main").height(), w = $("#luckysheet-cell-main").width()
                , bottom = store.visibledatarow[r], top = r == 0 ? 0 : store.visibledatarow[r - 1]
                , right = store.visibledatacolumn[c], left = c == 0 ? 0 : store.visibledatacolumn[c - 1];
            right - sl - w + 20 > 0 ? $("#luckysheet-scrollbar-x").scrollLeft(right - w + 20) : left - sl - 20 < 0 && $("#luckysheet-scrollbar-x").scrollLeft(left - 20);
            bottom - st - h + 20 > 0 ? $("#luckysheet-scrollbar-y").scrollTop(bottom - h + 20) : top - st - 20 < 0 && $("#luckysheet-scrollbar-y").scrollTop(top - 20)
        }

        // the next (or previous) match from the active cell: { sheetIndex, r, c } or null
        function findFrom(m, o, back) {
            const scope = o.within === "sheet" ? selectionScope() : null;
            const sheets = sheetsToSearch(o);
            const pos = activeCell();
            const cur = sheets[0];
            const here = matchesIn(cur, m, o, scope);
            // after/before the active cell on this sheet
            if (here.length) {
                const i = nextIndex(here, pos.r, pos.c, back);
                const h = here[i];
                const wrapped = back ? (h.r > pos.r || h.r == pos.r && h.c >= pos.c) : (h.r < pos.r || h.r == pos.r && h.c <= pos.c);
                if (!wrapped || sheets.length == 1) return { sheetIndex: cur.index, r: h.r, c: h.c, scope }
            }
            // the other sheets (workbook), then back round to this one
            const others = back ? sheets.slice(1).reverse() : sheets.slice(1);
            for (const f of others) {
                const list = matchesIn(f, m, o, null);
                if (list.length) {
                    const h = back ? list[list.length - 1] : list[0];
                    return { sheetIndex: f.index, r: h.r, c: h.c, scope: null }
                }
            }
            if (here.length) {
                const h = back ? here[here.length - 1] : here[0];
                return { sheetIndex: cur.index, r: h.r, c: h.c, scope }
            }
            return null
        }

        // ------------------------------------------------------------ replacing

        // the replaced content of a cell, or null when nothing in it matches
        function replacedContent(cell, display, m, replacement) {
            if (cell == null) return null;
            const isFormula = typeof cell === "object" && cell.f != null && cell.f !== "";
            const text = isFormula ? String(cell.f) : rawText(cell, display);
            if (text == null || text === "") return null;
            const res = m.replace(text, replacement);
            return res.count ? res.text : null
        }
        // write new content into a cell of grid d (a copy of the current sheet); keeps the
        // cell's formatting; "=..." becomes a formula, anything else a value
        function writeCell(d, r, c, content) {
            const cell = d[r][c];
            const wasFormula = cell && typeof cell === "object" && cell.f != null && cell.f !== "";
            if (typeof content === "string" && content.length > 1 && content.charAt(0) == "=") {
                const res = formula.execfunction(content, r, c, void 0, !0);
                setCellValue(r, c, d, { f: res[2], v: res[1] })
            } else {
                wasFormula && formula.delFunctionGroup(r, c);
                wasFormula ? setCellValue(r, c, d, { v: content }) : setCellValue(r, c, d, content)
            }
        }
        // replace in the given cells of the current sheet; one undo step. -> cells changed
        function replaceInCurrentSheet(cells, m, replacement) {
            if (!cells.length) return 0;
            const d = editor.deepCopyFlowData(store.flowdata);
            const ranges = [];
            for (const { r, c } of cells) {
                if (!bn(r, c, store.currentSheetIndex, !1)) continue;     // protected cell
                let display = vn(r, c, d);
                display != null && (display = display.toString());
                const content = replacedContent(d[r][c], display, m, replacement);
                if (content == null) continue;
                writeCell(d, r, c, content);
                ranges.push({ row: [r, r], column: [c, c] })
            }
            ranges.length && refreshGrid(d, ranges);
            return ranges.length
        }

        Bp = {
                createDialog: function (e) {
                    $("#luckysheet-modal-dialog-mask").hide(),
                        $("#luckysheet-search-replace").remove();
                    let n = getLocale()
                        , t = n.findAndReplace
                        , l = n.button
                        , sel = (id, opts) => '<select id="' + id + '" class="luckysheet-mousedown-cancel" style="margin-left:6px;height:24px;">' + opts.map(([v, txt]) => '<option value="' + v + '">' + esc(txt) + "</option>").join("") + "</select>"
                        , a = '<div class="tabBox"><span id="searchTab">' + t.find + '</span><span id="replaceTab">' + t.replace + '</span></div><div class="ctBox"><div class="inputBox"><div class="textboxs" id="searchInput">' + t.findTextbox + '：<input class="formulaInputFocus" spellcheck="false" value=""/></div><div class="textboxs" id="replaceInput">' + t.replaceTextbox + '：<input class="formulaInputFocus" spellcheck="false" value=""/></div>' +
                            '<div class="srOptions" style="margin:6px 0 2px 0;display:flex;gap:16px;align-items:center;flex-wrap:wrap;">' +
                            '<label id="srWithinBox" style="margin:0;font-weight:normal;">' + esc(L("within")) + sel("srWithin", [["sheet", L("withinSheet")], ["workbook", L("withinWorkbook")]]) + "</label>" +
                            '<label id="srLookInBox" style="margin:0;font-weight:normal;">' + esc(L("lookIn")) + sel("srLookIn", [["values", L("lookInValues")], ["formulas", L("lookInFormulas")]]) + "</label></div>" +
                            '<div class="checkboxs"><div id="regCheck"><input type="checkbox"/><span>' + t.regexTextbox + '</span></div><div id="wordCheck"><input type="checkbox"/><span>' + t.wholeTextbox + '</span></div><div id="caseCheck"><input type="checkbox"/><span>' + t.distinguishTextbox + '</span></div></div></div><div class="btnBox"><button id="replaceAllBtn" class="btn btn-default">' + t.allReplaceBtn + '</button><button id="replaceBtn" class="btn btn-default">' + t.replaceBtn + '</button><button id="searchAllBtn" class="btn btn-default">' + t.allFindBtn + '</button><button id="searchPrevBtn" class="btn btn-default">' + esc(L("findPrevBtn")) + '</button><button id="searchNextBtn" class="btn btn-default">' + t.findBtn + "</button></div></div>";
                    $("body").append(xe(ft, {
                        id: "luckysheet-search-replace",
                        addclass: "luckysheet-search-replace",
                        title: "",
                        content: a,
                        botton: '<button class="btn btn-default luckysheet-model-close-btn">' + l.close + "</button>",
                        style: "z-index:100003",
                        close: l.close
                    }));
                    let o = $("#luckysheet-search-replace").find(".luckysheet-modal-dialog-content").css("min-width", 520).end()
                        , s = o.outerHeight()
                        , u = o.outerWidth()
                        , d = $(window).width()
                        , f = $(window).height()
                        , m = $(document).scrollLeft()
                        , g = $(document).scrollTop();
                    $("#luckysheet-search-replace").css({
                        left: (d + m - u) / 2,
                        top: (f + g - s) / 3
                    }).show();
                    this.showTab(e == "1" ? "replaceTab" : "searchTab")
                },
                // Find tab: no replace box/buttons, "Look in" can be changed; Replace tab: Excel
                // looks in formulas only
                showTab: function (id) {
                    $d("#" + id).addClass("on").siblings().removeClass("on");
                    const rep = id == "replaceTab";
                    $d("#replaceInput, #replaceAllBtn, #replaceBtn").toggle(rep);
                    rep ? $d("#srLookIn").val("formulas").prop("disabled", !0) : $d("#srLookIn").prop("disabled", !1);
                    $d((rep ? "#replaceInput" : "#searchInput") + " input").focus()
                },
                init: function () {
                    let e = this;
                    $(document).off("click.SRtabBoxspan").on("click.SRtabBoxspan", "#luckysheet-search-replace .tabBox span", function () {
                        e.showTab($(this).attr("id"))
                    }),
                        // Enter = Find next, Shift+Enter = Find previous, Escape closes (Excel)
                        $(document).off("keydown.SRsearchInput").on("keydown.SRsearchInput", "#luckysheet-search-replace #searchInput input, #luckysheet-search-replace #replaceInput input", function (n) {
                            n.keyCode == at.ENTER ? (n.preventDefault(), e.searchNext(n.shiftKey)) : n.keyCode == 27 && (n.preventDefault(), $("#luckysheet-search-replace").remove())
                        }),
                        $(document).off("click.SRsearchNextBtn").on("click.SRsearchNextBtn", "#luckysheet-search-replace #searchNextBtn", function (n) {
                            e.searchNext(n.shiftKey)
                        }),
                        $(document).off("click.SRsearchPrevBtn").on("click.SRsearchPrevBtn", "#luckysheet-search-replace #searchPrevBtn", function () {
                            e.searchNext(!0)
                        }),
                        $(document).off("click.SRsearchAllBtn").on("click.SRsearchAllBtn", "#luckysheet-search-replace #searchAllBtn", function () {
                            e.searchAll()
                        }),
                        $(document).off("click.SRsearchAllboxItem").on("click.SRsearchAllboxItem", "#luckysheet-search-replace #searchAllbox .boxItem", function () {
                            $(this).addClass("on").siblings().removeClass("on");
                            // (custom) numbers, not strings: "5" + 1 broke the selection box
                            focusCell($(this).attr("data-sheetIndex"), parseInt($(this).attr("data-row"), 10), parseInt($(this).attr("data-col"), 10), null)
                        }),
                        $(document).off("click.SRreplaceBtn").on("click.SRreplaceBtn", "#luckysheet-search-replace #replaceBtn", function () {
                            e.replace()
                        }),
                        $(document).off("click.SRreplaceAllBtn").on("click.SRreplaceAllBtn", "#luckysheet-search-replace #replaceAllBtn", function () {
                            e.replaceAll()
                        })
                },
                // Find next (back: Find previous)
                searchNext: function (back) {
                    const o = options(), m = matcherFor(o);
                    if (!m) return null;
                    const hit = findFrom(m, o, !!back);
                    if (!hit) {
                        say(L("noFindTip"));
                        return null
                    }
                    focusCell(hit.sheetIndex, hit.r, hit.c, hit.scope);
                    $("#searchAllbox").is(":visible") && $d("#searchAllbox .boxItem").removeClass("on");
                    return hit
                },
                // Find all: the list of matches (with their sheet), the first one selected
                searchAll: function () {
                    $d("#searchAllbox").remove();
                    const o = options(), m = matcherFor(o);
                    if (!m) return [];
                    const scope = o.within === "sheet" ? selectionScope() : null;
                    const found = [];
                    for (const f of sheetsToSearch(o)) {
                        const g = gridOf(f);
                        for (const h of matchesIn(f, m, o, f.index == store.currentSheetIndex ? scope : null)) {
                            let shown = vn(h.r, h.c, g);
                            found.push({ sheetIndex: f.index, name: f.name, r: h.r, c: h.c, text: shown == null ? "" : String(shown) })
                        }
                    }
                    if (!found.length) {
                        say(L("noFindTip"));
                        return found
                    }
                    let s = "";
                    for (const h of found) {
                        const plain = h.text.indexOf("</") > -1 && h.text.indexOf(">") > -1 ? h.text.replace(/<[^>]*>/g, "") : h.text;
                        s += '<div class="boxItem" data-row="' + h.r + '" data-col="' + h.c + '" data-sheetIndex="' + esc(h.sheetIndex) + '"><span>' + esc(h.name) + "</span><span>" + columnIndexToLetters(h.c) + (h.r + 1) + '</span><span title="' + esc(plain) + '">' + esc(plain) + "</span></div>"
                    }
                    const t = getLocale().findAndReplace;
                    $(`<div id="searchAllbox"><div class="boxCount" style="padding:4px 8px;color:#666;">${esc(xe(L("foundTip"), { xlength: found.length }))}</div><div class="boxTitle"><span>${t.searchTargetSheet}</span><span>${t.searchTargetCell}</span><span>${t.searchTargetValue}</span></div><div class="boxMain">${s}</div></div>`).appendTo($("#luckysheet-search-replace"));
                    $d("#searchAllbox .boxItem").eq(0).addClass("on").siblings().removeClass("on");
                    focusCell(found[0].sheetIndex, found[0].r, found[0].c, null);
                    return found
                },
                // Replace: the active cell when it is a match, then on to the next match;
                // otherwise just go to the next match (Excel)
                replace: function () {
                    if (!store.allowEdit) {
                        tooltip.info(getLocale().findAndReplace.modeTip, "");
                        return 0
                    }
                    const o = options(), m = matcherFor(o);
                    if (!m) return 0;
                    const pos = activeCell();
                    let done = 0;
                    if (pos.r >= 0 && store.flowdata[pos.r] && store.flowdata[pos.r][pos.c] != null) {
                        let display = vn(pos.r, pos.c, store.flowdata);
                        display != null && (display = display.toString());
                        if (m.test(cellSearchText(store.flowdata[pos.r][pos.c], display, "formulas") || "")) {
                            if (!bn(pos.r, pos.c, store.currentSheetIndex)) return 0;
                            done = replaceInCurrentSheet([{ r: pos.r, c: pos.c }], m, o.replacement)
                        }
                    }
                    const hit = findFrom(m, o, !1);
                    hit ? focusCell(hit.sheetIndex, hit.r, hit.c, hit.scope) : done || say(L("noReplceTip"));
                    $d("#searchAllbox").is(":visible") && $d("#searchAllbox").hide();
                    return done
                },
                // Replace all: every match in the selection / sheet / workbook; one undo step per
                // sheet; reports the number of cells changed
                replaceAll: function () {
                    if (!store.allowEdit) {
                        tooltip.info(getLocale().findAndReplace.modeTip, "");
                        return 0
                    }
                    const o = options(), m = matcherFor(o);
                    if (!m) return 0;
                    const scope = o.within === "sheet" ? selectionScope() : null;
                    const start = store.currentSheetIndex, startSel = lsDeepCopyArray(store.luckysheet_select_save || []);
                    let total = 0;
                    for (const f of sheetsToSearch(o)) {
                        const cells = matchesIn(f, m, o, f.index == start ? scope : null);
                        if (!cells.length) continue;
                        f.index != store.currentSheetIndex && sheetManage.changeSheetExec(f.index);
                        total += replaceInCurrentSheet(cells, m, o.replacement)
                    }
                    if (store.currentSheetIndex != start) {
                        sheetManage.changeSheetExec(start);
                        store.luckysheet_select_save = startSel;
                        showSelectionHighlight()
                    }
                    $d("#searchAllbox").is(":visible") && $d("#searchAllbox").hide();
                    say(total ? xe(L("replaceDoneTip"), { xlength: total }) : L("noReplceTip"));
                    return total
                },
                // (custom) for the AI tool find_replace (engine/ai-tools-data.js): no dialog, no
                // tooltips, no selection change.
                //   o: { text, replacement (null = find only), matchCase, wholeCell,
                //        inFormulas (false: formula cells are matched by their shown value and
                //        never changed), files: [sheet file], range: {row, column} | null }
                //   -> { error } | { sheets: [{ file, found: [{ r, c }], replaced, skippedFormulas }] }
                // Replacing is one undo step per sheet (the caller batches them).
                aiRun: function (o) {
                    const m = buildMatcher(o.text, { matchCase: !!o.matchCase, wholeCell: !!o.wholeCell });
                    if (m.error) return { error: m.error };
                    const lookIn = o.inFormulas ? "formulas" : "values";
                    const start = store.currentSheetIndex;
                    const out = [];
                    try {
                        for (const f of o.files) {
                            let found = matchesIn(f, m, { lookIn }, o.range ? [o.range] : null), all = found.length;
                            if (o.replacement != null && !o.inFormulas) {
                                const g = gridOf(f);
                                found = found.filter(({ r, c }) => { const cell = g[r][c]; return !(cell && typeof cell === "object" && cell.f) })
                            }
                            let replaced = 0;
                            if (o.replacement != null && found.length) {
                                f.index != store.currentSheetIndex && sheetManage.changeSheetExec(f.index);
                                replaced = replaceInCurrentSheet(found, m, o.replacement)
                            }
                            out.push({ file: f, found, replaced, skippedFormulas: all - found.length })
                        }
                    } finally {
                        store.currentSheetIndex != start && sheetManage.hasSheet(start) && sheetManage.changeSheetExec(start)
                    }
                    return { sheets: out }
                }
            },
            Ar = Bp
    }
    );

export { Ar, Vo };
