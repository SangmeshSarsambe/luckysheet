import { Ie } from "./000-runtime-header.js";
import { Ze, h } from "./002-Ze.store.js";
import { Mt, de } from "./003-Mt.js";
import { Q, vt } from "./010-vt.locale-index.js";
import { jt } from "./012-jt.js";
import { Xl, kt, nt, wt } from "./032-Xl.js";
import { Ea, qt } from "./041-Ea.js";
import { U, el } from "./066-el.dialogs.js";
import { Ht, p } from "./078-Ht.formula-engine.js";
import { Rl, ga } from "./089-ga.js";
import { Kc, un } from "./097-Kc.insert-formula.js";
import { nl } from "./098-nl.menu-button.js";

    function Rm() {
        let n = Q().formula;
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
            if (!de() && h.luckysheet_select_save.length > 0) {

                // ✅ STOP: If user is selecting a cell for formula reference,
                // DO NOT touch caret, DO NOT redirect focus
                if ((p.israngeselect && p.israngeselect()) || p.rangestart) {
                    return;  // ✅ LET LUCKYSHEET CONTROL THE CARET
                }

                let t = h.luckysheet_select_save[h.luckysheet_select_save.length - 1],
                    l = t.row_focus,
                    a = t.column_focus;

                Rl(l, a, h.flowdata, null, true);
                p.rangeResizeTo = $("#luckysheet-functionbox-cell");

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
                    p.dontupdate(),
                    qt("down", 0, "rangeOfSelect"))
            }),
            $("#luckysheet-wa-functionbox-confirm").click(function () {
                !$(this).hasClass("luckysheet-wa-calculate-active") || ($("#luckysheet-search-formula-parm").is(":visible") && $("#luckysheet-search-formula-parm").hide(),
                    $("#luckysheet-search-formula-parm-select").is(":visible") && $("#luckysheet-search-formula-parm-select").hide(),
                    p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                    qt("down", 0, "rangeOfSelect"))
            }),
            $("#luckysheet-wa-functionbox-fx").click(function () {
                if (h.luckysheet_select_save.length == 0) {
                    de() ? alert(n.tipSelectCell) : U.info(n.tipSelectCell, "");
                    return
                }
                let t = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
                    , l = t.row_focus
                    , a = t.column_focus;
                Rl(l, a, h.flowdata);
                let o = h.flowdata[l][a];
                if (o != null && o.f != null) {
                    let s = p.getfunctionParam(o.f);
                    s.fn != null ? un.formulaParmDialog(s.fn, s.param) : un.formulaListDialog()
                } else
                    $("#luckysheet-rich-text-editor").html('<span dir="auto" class="luckysheet-formula-text-color">=</span>'),
                        $("#luckysheet-functionbox-cell").html($("#luckysheet-rich-text-editor").html()),
                        un.formulaListDialog();
                un.init()
            }),
            $("#luckysheet-formula-functionrange").on("mousedown", ".luckysheet-copy", function (t) {
                p.rangeMove = !0,
                    h.luckysheet_scroll_status = !0,
                    p.rangeMoveObj = $(this).parent(),
                    p.rangeMoveIndex = $(this).parent().attr("rangeindex");
                let l = nt(t.pageX, t.pageY)
                    , a = l[0] + $("#luckysheet-cell-main").scrollLeft()
                    , o = l[1] + $("#luckysheet-cell-main").scrollTop();
                $("#luckysheet-formula-functionrange-highlight-" + p.rangeMoveIndex).find(".luckysheet-selection-copy-hc").css("opacity", .13);
                let s = $(this).data("type");
                s == "top" ? o += 3 : s == "right" ? a -= 3 : s == "bottom" ? o -= 3 : s == "left" && (a += 3);
                let u = wt(o)[2]
                    , d = kt(a)[2];
                p.rangeMovexy = [u, d],
                    $("#luckysheet-sheettable").css("cursor", "move"),
                    t.stopPropagation()
            }),
            $("#luckysheet-formula-functionrange").on("mousedown", ".luckysheet-highlight", function (t) {
                p.rangeResize = $(this).data("type"),
                    p.rangeResizeIndex = $(this).parent().attr("rangeindex");
                let l = nt(t.pageX, t.pageY)
                    , a = $("#luckysheet-cell-main").scrollLeft()
                    , o = $("#luckysheet-cell-main").scrollTop()
                    , s = l[0] + a
                    , u = l[1] + o;
                p.rangeResizeObj = $(this).parent(),
                    $("#luckysheet-formula-functionrange-highlight-" + p.rangeResizeIndex).find(".luckysheet-selection-copy-hc").css("opacity", .13),
                    p.rangeResize == "lt" ? (s += 3,
                        u += 3) : p.rangeResize == "lb" ? (s += 3,
                            u -= 3) : p.rangeResize == "rt" ? (s -= 3,
                                u += 3) : p.rangeResize == "rb" && (s -= 3,
                                    u -= 3);
                let d = wt(u)
                    , f = d[1]
                    , m = d[0]
                    , g = d[2]
                    , y = kt(s)
                    , v = y[1]
                    , k = y[0]
                    , b = y[2]
                    , w = p.rangeResizeObj.position();
                p.rangeResizexy = [k, m, p.rangeResizeObj.width(), p.rangeResizeObj.height(), w.left + a, w.top + o, v, f],
                    p.rangeResizeWinH = $("#luckysheet-cell-main")[0].scrollHeight,
                    p.rangeResizeWinW = $("#luckysheet-cell-main")[0].scrollWidth,
                    h.luckysheet_scroll_status = !0,
                    t.stopPropagation()
            })
    }
    var Am = Ie(() => {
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
