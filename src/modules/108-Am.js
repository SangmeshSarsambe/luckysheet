import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Mt, de } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { jt } from "./012-jt.js";
import { Xl, kt, nt, wt } from "./032-Xl.js";
import { Ea, qt } from "./041-Ea.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Rl, ga } from "./089-ga.js";
import { Kc, un } from "./097-Kc.insert-formula.js";
import { nl } from "./098-nl.menu-button.js";

    function Rm() {
        let n = getLocale().formula;
        $("#luckysheet-functionbox-cell").on("focus", function (e) {
            setTimeout(() => {

                let box = document.getElementById("luckysheet-functionbox-cell");

                // ✅ Inline caret index getter
                const getCaretIndex = (el) => {
                    let pos = 0;
                    let sel = window.getSelection();
                    if (sel.rangeCount > 0) {
                        let range = sel.getRangeAt(0).cloneRange();
                        range.setStart(el, 0);
                        pos = range.toString().length;
                    }
                    return pos;
                };

                let caretIndex = getCaretIndex(box);

                // ✅ Blur functionbox safely
                box.blur();

                // ✅ Focus rich editor
                const editor = $("#luckysheet-rich-text-editor");
                editor.focus();

                // ✅ Inline caret setter
                const setCaret = (el, index) => {
                    let range = document.createRange();
                    let sel = window.getSelection();
                    let current = 0;

                    (function walk(node) {
                        if (node.nodeType === Node.TEXT_NODE) {
                            let next = current + node.length;

                            if (current <= index && index <= next) {
                                range.setStart(node, index - current);
                                range.collapse(true);
                                sel.removeAllRanges();
                                sel.addRange(range);
                                return true;
                            }
                            current = next;
                        }
                        for (let i = 0; i < node.childNodes.length; i++) {
                            if (walk(node.childNodes[i])) return true;
                        }
                        return false;
                    })(el);
                };

                setCaret(editor.get(0), caretIndex);

            }, 0);
        }).mousedown(function (e) {
            if (!de() && store.luckysheet_select_save.length > 0) {

                // ✅ STOP: If user is selecting a cell for formula reference,
                // DO NOT touch caret, DO NOT redirect focus
                if ((formula.israngeselect && formula.israngeselect()) || formula.rangestart) {
                    return;  // ✅ LET LUCKYSHEET CONTROL THE CARET
                }

                let t = store.luckysheet_select_save[store.luckysheet_select_save.length - 1],
                    l = t.row_focus,
                    a = t.column_focus;

                Rl(l, a, store.flowdata, null, true);
                formula.rangeResizeTo = $("#luckysheet-functionbox-cell");

                setTimeout(() => {

                    let box = document.getElementById("luckysheet-functionbox-cell");

                    // ✅ Inline caret index getter
                    const getCaretIndex = (el) => {
                        let pos = 0;
                        let sel = window.getSelection();
                        if (sel.rangeCount > 0) {
                            let range = sel.getRangeAt(0).cloneRange();
                            range.setStart(el, 0);
                            pos = range.toString().length;
                        }
                        return pos;
                    };

                    let caretIndex = getCaretIndex(box);

                    // ✅ Blur functionbox safely
                    box.blur();

                    // ✅ Focus rich editor
                    const editor = $("#luckysheet-rich-text-editor");
                    editor.focus();

                    // ✅ Inline caret setter
                    const setCaret = (el, index) => {
                        let range = document.createRange();
                        let sel = window.getSelection();
                        let current = 0;

                        (function walk(node) {
                            if (node.nodeType === Node.TEXT_NODE) {
                                let next = current + node.length;

                                if (current <= index && index <= next) {
                                    range.setStart(node, index - current);
                                    range.collapse(true);
                                    sel.removeAllRanges();
                                    sel.addRange(range);
                                    return true;
                                }
                                current = next;
                            }
                            for (let i = 0; i < node.childNodes.length; i++) {
                                if (walk(node.childNodes[i])) return true;
                            }
                            return false;
                        })(el);
                    };

                    setCaret(editor.get(0), caretIndex);

                }, 0);
            }
        }),
            $("#luckysheet-wa-functionbox-cancel").click(function () {
                !$(this).hasClass("luckysheet-wa-calculate-active") || ($("#luckysheet-search-formula-parm").is(":visible") && $("#luckysheet-search-formula-parm").hide(),
                    $("#luckysheet-search-formula-parm-select").is(":visible") && $("#luckysheet-search-formula-parm-select").hide(),
                    formula.dontupdate(),
                    qt("down", 0, "rangeOfSelect"))
            }),
            $("#luckysheet-wa-functionbox-confirm").click(function () {
                !$(this).hasClass("luckysheet-wa-calculate-active") || ($("#luckysheet-search-formula-parm").is(":visible") && $("#luckysheet-search-formula-parm").hide(),
                    $("#luckysheet-search-formula-parm-select").is(":visible") && $("#luckysheet-search-formula-parm-select").hide(),
                    formula.updatecell(store.luckysheetCellUpdate[0], store.luckysheetCellUpdate[1]),
                    qt("down", 0, "rangeOfSelect"))
            }),
            $("#luckysheet-wa-functionbox-fx").click(function () {
                if (store.luckysheet_select_save.length == 0) {
                    de() ? alert(n.tipSelectCell) : tooltip.info(n.tipSelectCell, "");
                    return
                }
                let t = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                    , l = t.row_focus
                    , a = t.column_focus;
                Rl(l, a, store.flowdata);
                let o = store.flowdata[l][a];
                if (o != null && o.f != null) {
                    let s = formula.getfunctionParam(o.f);
                    s.fn != null ? un.formulaParmDialog(s.fn, s.param) : un.formulaListDialog()
                } else
                    $("#luckysheet-rich-text-editor").html('<span dir="auto" class="luckysheet-formula-text-color">=</span>'),
                        $("#luckysheet-functionbox-cell").html($("#luckysheet-rich-text-editor").html()),
                        un.formulaListDialog();
                un.init()
            }),
            $("#luckysheet-formula-functionrange").on("mousedown", ".luckysheet-copy", function (t) {
                formula.rangeMove = !0,
                    store.luckysheet_scroll_status = !0,
                    formula.rangeMoveObj = $(this).parent(),
                    formula.rangeMoveIndex = $(this).parent().attr("rangeindex");
                let l = nt(t.pageX, t.pageY)
                    , a = l[0] + $("#luckysheet-cell-main").scrollLeft()
                    , o = l[1] + $("#luckysheet-cell-main").scrollTop();
                $("#luckysheet-formula-functionrange-highlight-" + formula.rangeMoveIndex).find(".luckysheet-selection-copy-hc").css("opacity", .13);
                let s = $(this).data("type");
                s == "top" ? o += 3 : s == "right" ? a -= 3 : s == "bottom" ? o -= 3 : s == "left" && (a += 3);
                let u = wt(o)[2]
                    , d = kt(a)[2];
                formula.rangeMovexy = [u, d],
                    $("#luckysheet-sheettable").css("cursor", "move"),
                    t.stopPropagation()
            }),
            $("#luckysheet-formula-functionrange").on("mousedown", ".luckysheet-highlight", function (t) {
                formula.rangeResize = $(this).data("type"),
                    formula.rangeResizeIndex = $(this).parent().attr("rangeindex");
                let l = nt(t.pageX, t.pageY)
                    , a = $("#luckysheet-cell-main").scrollLeft()
                    , o = $("#luckysheet-cell-main").scrollTop()
                    , s = l[0] + a
                    , u = l[1] + o;
                formula.rangeResizeObj = $(this).parent(),
                    $("#luckysheet-formula-functionrange-highlight-" + formula.rangeResizeIndex).find(".luckysheet-selection-copy-hc").css("opacity", .13),
                    formula.rangeResize == "lt" ? (s += 3,
                        u += 3) : formula.rangeResize == "lb" ? (s += 3,
                            u -= 3) : formula.rangeResize == "rt" ? (s -= 3,
                                u += 3) : formula.rangeResize == "rb" && (s -= 3,
                                    u -= 3);
                let d = wt(u)
                    , f = d[1]
                    , m = d[0]
                    , g = d[2]
                    , y = kt(s)
                    , v = y[1]
                    , k = y[0]
                    , b = y[2]
                    , w = formula.rangeResizeObj.position();
                formula.rangeResizexy = [k, m, formula.rangeResizeObj.width(), formula.rangeResizeObj.height(), w.left + a, w.top + o, v, f],
                    formula.rangeResizeWinH = $("#luckysheet-cell-main")[0].scrollHeight,
                    formula.rangeResizeWinW = $("#luckysheet-cell-main")[0].scrollWidth,
                    store.luckysheet_scroll_status = !0,
                    t.stopPropagation()
            })
    }
    var Am = lazyInit(() => {
        nl();
        ga();
        jt();
        Ea();
        Kc();
        Xl();
        Mt();
        Ht();
        el();
        vt();
        Ze()
    }
    );

export { Am, Rm };
