import { Ie } from "./000-runtime-header.js";
import { Sl, me } from "./001-Sl.config.js";
import { Ze, h } from "./002-Ze.store.js";
import { Dt, Mt, de } from "./003-Mt.js";
import { Q, vt } from "./010-vt.locale-index.js";
import { at, jt } from "./012-jt.js";
import { Et, K } from "./013-Et.store-getters.js";
import { lsDeepCopyObject } from "./026-Kt.flowdata-control.js";
import { mn, xr } from "./028-mn.js";
import { Od, pn } from "./029-pn.js";
import { Ea, Pn, aa, an, qt } from "./041-Ea.js";
import { Re, Vr } from "./045-Vr.image-ctrl.js";
import { Jt, ne } from "./065-Jt.server-sync.js";
import { U, el } from "./066-el.dialogs.js";
import { $e, mr } from "./067-mr.condition-format.js";
import { qa, xt } from "./068-qa.selection-copy-paste.js";
import { Hr, tl } from "./069-Hr.js";
import { Ht, p } from "./078-Ht.formula-engine.js";
import { Fo, _n } from "./079-Fo.js";
import { Kf, Rl, ga } from "./089-ga.js";
import { Ar, Vo } from "./091-Vo.search-replace.js";
import { Xt, Yr, tt } from "./093-Xt.js";
import { be, nl } from "./098-nl.menu-button.js";
import { Dr, Xo, fa, ht } from "./099-ht.js";

    function Jo(e, n, t, l) {
        if ($("#luckysheet-formula-search-c").is(":visible") && (e == "up" || e == "down")) {
            let a;
            e == "down" ? (a = $("#luckysheet-formula-search-c").find(".luckysheet-formula-search-item-active").next(),
                a.length == 0 && (a = $("#luckysheet-formula-search-c").find(".luckysheet-formula-search-item").first())) : e == "up" && (a = $("#luckysheet-formula-search-c").find(".luckysheet-formula-search-item-active").prev(),
                    a.length == 0 && (a = $("#luckysheet-formula-search-c").find(".luckysheet-formula-search-item").last())),
                $("#luckysheet-formula-search-c").find(".luckysheet-formula-search-item").removeClass("luckysheet-formula-search-item-active"),
                a.addClass("luckysheet-formula-search-item-active"),
                l.preventDefault()
        } else if ($("#luckysheet-formula-functionrange-select").is(":visible")) {
            if (n && t)
                an(e, "rangeOfFormula");
            else if (n)
                aa(e, "rangeOfFormula");
            else if (t) {
                let a = e
                    , o = 1;
                e == "up" && (a = "down",
                    o = -1),
                    e == "left" && (a = "right",
                        o = -1),
                    Pn(a, o, "rangeOfFormula")
            } else {
                let a = e
                    , o = 1;
                e == "up" && (a = "down",
                    o = -1),
                    e == "left" && (a = "right",
                        o = -1),
                    qt(a, o, "rangeOfFormula")
            }
            l.preventDefault()
        } else if (p.israngeseleciton()) {
            let a = $(window.getSelection().anchorNode);
            if (a.parent().next().text() == null || a.parent().next().text() == "") {
                let o = $("#luckysheet-input-box #luckysheet-input-box-index").text()
                    , s = p.getcellrange(o);
                s == null && (s = p.getcellrange($("#luckysheet-input-box-index").text()));
                let u = s.row[0]
                    , d = s.row[1]
                    , f = s.column[0]
                    , m = s.column[1]
                    , g = h.visibledatarow[d]
                    , y = u - 1 == -1 ? 0 : h.visibledatarow[u - 1]
                    , v = h.visibledatacolumn[m]
                    , k = f - 1 == -1 ? 0 : h.visibledatacolumn[f - 1];
                if (p.func_selectedrange = {
                    left: k,
                    width: v - k - 1,
                    top: y,
                    height: g - y - 1,
                    left_move: k,
                    width_move: v - k - 1,
                    top_move: y,
                    height_move: g - y - 1,
                    row: [u, d],
                    column: [f, m],
                    row_focus: u,
                    column_focus: f
                },
                    p.rangeSetValue({
                        row: [u, d],
                        column: [f, m]
                    }),
                    p.rangestart = !0,
                    p.rangedrag_column_start = !1,
                    p.rangedrag_row_start = !1,
                    n && t)
                    an(e, "rangeOfFormula");
                else if (n)
                    aa(e, "rangeOfFormula");
                else if (t) {
                    let b = e
                        , w = 1;
                    e == "up" && (b = "down",
                        w = -1),
                        e == "left" && (b = "right",
                            w = -1),
                        Pn(b, w, "rangeOfFormula")
                } else {
                    let b = e
                        , w = 1;
                    e == "up" && (b = "down",
                        w = -1),
                        e == "left" && (b = "right",
                            w = -1),
                        qt(b, w, "rangeOfFormula")
                }
                l.preventDefault()
            }
        } else if (!n && !t) {
            let a = $(window.getSelection().anchorNode)
                , o = window.getSelection().anchorOffset;
            e == "up" ? a.parent().is("span") && a.parent().next().length == 0 && o > 0 ? (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                qt("down", -1, "rangeOfSelect"),
                l.preventDefault()) : a.is("#luckysheet-rich-text-editor") && a.context.childElementCount == o ? (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                    qt("down", -1, "rangeOfSelect"),
                    l.preventDefault()) : a.parent().is("#luckysheet-rich-text-editor") && a.context.length == o && (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                        qt("down", -1, "rangeOfSelect"),
                        l.preventDefault()) : e == "down" ? a.parent().is("span") && a.parent().next().length == 0 && o > 0 ? (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                            qt("down", 1, "rangeOfSelect"),
                            l.preventDefault()) : a.is("#luckysheet-rich-text-editor") && a.context.childElementCount == o ? (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                                qt("down", 1, "rangeOfSelect"),
                                l.preventDefault()) : a.parent().is("#luckysheet-rich-text-editor") && a.context.length == o && (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                                    qt("down", 1, "rangeOfSelect"),
                                    l.preventDefault()) : e == "left" ? a.parent().is("span") && a.parent().prev().length == 0 && o == 0 ? (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                                        qt("right", -1, "rangeOfSelect"),
                                        l.preventDefault()) : a.is("#luckysheet-rich-text-editor") && o == 1 ? (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                                            qt("right", -1, "rangeOfSelect"),
                                            l.preventDefault()) : a.parent().is("#luckysheet-rich-text-editor") && o == 0 ? (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                                                qt("right", -1, "rangeOfSelect"),
                                                l.preventDefault()) : p.rangeHightlightselected($("#luckysheet-rich-text-editor")) : e == "right" && (a.parent().is("span") && a.parent().next().length == 0 && o > 0 ? (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                                                    qt("right", 1, "rangeOfSelect"),
                                                    l.preventDefault()) : a.is("#luckysheet-rich-text-editor") && a.context.childElementCount == o ? (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                                                        qt("right", 1, "rangeOfSelect"),
                                                        l.preventDefault()) : a.parent().is("#luckysheet-rich-text-editor") && a.context.length == o ? (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                                                            qt("right", 1, "rangeOfSelect"),
                                                            l.preventDefault()) : p.rangeHightlightselected($("#luckysheet-rich-text-editor")))
        }
    }
    function Em() {
        let n = Q().drag;
        $("#luckysheet-input-box").click(function () {
            p.rangeHightlightselected($("#luckysheet-rich-text-editor"))
        }).add("#" + h.container).on("keydown", function (t) {
            let l = t.ctrlKey
                , a = t.altKey
                , o = t.shiftKey
                , s = t.keyCode;
            if ($("#luckysheet-modal-dialog-mask").is(":visible") || $(t.target).hasClass("luckysheet-mousedown-cancel") || $(t.target).hasClass("sp-input") || parseInt($("#luckysheet-input-box").css("top")) > 0 && $(t.target).closest(".luckysheet-input-box").length > 0 && s != at.ENTER && s != at.TAB && s != at.UP && s != at.DOWN && s != at.LEFT && s != at.RIGHT) {
                let d = $(window.getSelection().anchorNode);
                if ((d.parent().is("#luckysheet-helpbox-cell") || d.is("#luckysheet-helpbox-cell")) && s == at.ENTER) {
                    let f = $("#luckysheet-helpbox-cell").text();
                    if (p.iscelldata(f)) {
                        let m = p.getcellrange(f);
                        h.luckysheet_select_save = [{
                            row: m.row,
                            column: m.column,
                            row_focus: m.row[0],
                            column_focus: m.column[0]
                        }],
                            tt(),
                            $("#luckysheet-helpbox-cell").blur();
                        let g = $("#luckysheet-cell-main").scrollLeft()
                            , y = $("#luckysheet-cell-main").scrollTop()
                            , v = $("#luckysheet-cell-main").height()
                            , k = $("#luckysheet-cell-main").width()
                            , b = h.visibledatarow[m.row[1]]
                            , w = m.row[0] - 1 == -1 ? 0 : h.visibledatarow[m.row[0] - 1]
                            , x = h.visibledatacolumn[m.column[1]]
                            , C = m.column[0] - 1 == -1 ? 0 : h.visibledatacolumn[m.column[0] - 1];
                        x - g - k + 20 > 0 ? $("#luckysheet-scrollbar-x").scrollLeft(x - k + 20) : C - g - 20 < 0 && $("#luckysheet-scrollbar-x").scrollLeft(C - 20),
                            b - y - v + 20 > 0 ? $("#luckysheet-scrollbar-y").scrollTop(b - v + 20) : w - y - 20 < 0 && $("#luckysheet-scrollbar-y").scrollTop(w - 20)
                    }
                }
                return
            }
            if ($("#luckysheet-modal-dialog-mask").is(":visible") || $(t.target).hasClass("luckysheet-mousedown-cancel") || $(t.target).hasClass("formulaInputFocus"))
                return;
            let u = $("#luckysheet-input-box");
            if ((a || t.metaKey) && s == at.ENTER && parseInt(u.css("top")) > 0) {
                let d = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
                    , f = d.row_focus
                    , m = d.column_focus;
                Od(h.flowdata[f][m]),
                    t.preventDefault()
            } else if (s == at.ENTER && parseInt(u.css("top")) > 0) {
                var _sheetTabC = $("#luckysheet-sheet-container-c");
                var _savedSheetTabSL = _sheetTabC.length ? _sheetTabC[0].scrollLeft : -1;
                var _savedSheetIdx = h.currentSheetIndex;
                $("#luckysheet-formula-search-c").is(":visible") && p.searchFunctionCell != null ? p.searchFunctionEnter($("#luckysheet-formula-search-c").find(".luckysheet-formula-search-item-active")) : (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                    h.luckysheet_select_save = [{
                        row: [h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[0]],
                        column: [h.luckysheetCellUpdate[1], h.luckysheetCellUpdate[1]],
                        row_focus: h.luckysheetCellUpdate[0],
                        column_focus: h.luckysheetCellUpdate[1]
                    }],
                    qt("down", 1, "rangeOfSelect")),
                    $("#luckysheet-search-formula-parm").is(":visible") && $("#luckysheet-search-formula-parm").hide(),
                    $("#luckysheet-search-formula-parm-select").is(":visible") && $("#luckysheet-search-formula-parm-select").hide(),
                    t.preventDefault();
                if (_savedSheetTabSL >= 0 && h.currentSheetIndex === _savedSheetIdx) {
                    setTimeout(function () {
                        var _cur = $("#luckysheet-sheet-container-c");
                        if (_cur.length && _cur[0].scrollLeft !== _savedSheetTabSL && h.currentSheetIndex === _savedSheetIdx) {
                            _cur[0].scrollLeft = _savedSheetTabSL;
                        }
                    }, 20);
                }
            }
            else if (s == at.TAB) {
                if (parseInt(u.css("top")) > 0)
                    return;
                qt("right", 1, "rangeOfSelect"),
                    t.preventDefault()
            } else if (s == at.F2) {
                if (parseInt(u.css("top")) > 0)
                    return;
                let d = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
                    , f = d.row_focus
                    , m = d.column_focus;
                Rl(f, m, h.flowdata),
                    t.preventDefault()
            } else if (s == at.F4 && parseInt(u.css("top")) > 0)
                p.setfreezonFuc(t),
                    t.preventDefault();
            else if (s == at.ESC && parseInt(u.css("top")) > 0)
                p.dontupdate(),
                    qt("down", 0, "rangeOfSelect"),
                    t.preventDefault();
            else if (s == at.ENTER) {
                if ($(t.target).hasClass("formulaInputFocus") || $("#luckysheet-conditionformat-dialog").is(":visible"))
                    return;
                if (String.fromCharCode(s) != null && $("#luckysheet-cell-selected").is(":visible")) {
                    let d = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
                        , f = d.row_focus
                        , m = d.column_focus;
                    Rl(f, m, h.flowdata),
                        t.preventDefault()
                }
            } else if (l || t.metaKey) {
                if (o) {
                    if (Fm || (h.luckysheet_shiftpositon = lsDeepCopyObject(h.luckysheet_select_save[h.luckysheet_select_save.length - 1]),
                        h.luckysheet_shiftkeydown = !0),
                        s == at.UP) {
                        if (parseInt(u.css("top")) > 0 || $("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                            return;
                        an("up", "rangeOfSelect")
                    } else if (s == at.DOWN) {
                        if (parseInt(u.css("top")) > 0 || $("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                            return;
                        an("down", "rangeOfSelect")
                    } else if (s == at.LEFT) {
                        if (parseInt(u.css("top")) > 0 || $("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                            return;
                        an("left", "rangeOfSelect")
                    } else if (s == at.RIGHT) {
                        if (parseInt(u.css("top")) > 0 || $("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                            return;
                        an("right", "rangeOfSelect")
                    } else if (s == 186 || s == 222) {
                        let d = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
                            , f = d.row_focus
                            , m = d.column_focus;
                        Rl(f, m, h.flowdata, !0);
                        let g = Xo(2);
                        $("#luckysheet-rich-text-editor").html(g),
                            xr($("#luckysheet-rich-text-editor")[0]),
                            p.functionInputHanddler($("#luckysheet-functionbox-cell"), $("#luckysheet-rich-text-editor"), s)
                    }
                } else if (s == 66)
                    $("#luckysheet-icon-bold").click();
                else if (s == 67) {
                    if (Re.currentImgId != null) {
                        Re.copyImgItem(t);
                        return
                    }
                    if (be.luckysheetPaintModelOn && be.cancelPaintModel(),
                        h.luckysheet_select_save.length == 0)
                        return;
                    if (h.config.merge != null) {
                        let f = !1;
                        for (let m = 0; m < h.luckysheet_select_save.length; m++) {
                            let g = h.luckysheet_select_save[m].row[0]
                                , y = h.luckysheet_select_save[m].row[1]
                                , v = h.luckysheet_select_save[m].column[0]
                                , k = h.luckysheet_select_save[m].column[1];
                            if (f = Dt(h.config, g, y, v, k),
                                f)
                                break
                        }
                        if (f) {
                            de() ? alert(n.noMerge) : U.info(n.noMerge, "");
                            return
                        }
                    }
                    let d = h.luckysheetfile[K(h.currentSheetIndex)].luckysheet_conditionformat_save;
                    if (h.luckysheet_select_save.length > 1 && d != null && d.length > 0) {
                        let f = !1
                            , m = $e.getComputeMap();
                        e: for (let g = 0; g < h.luckysheet_select_save.length && !f; g++) {
                            let y = h.luckysheet_select_save[g].row[0]
                                , v = h.luckysheet_select_save[g].row[1]
                                , k = h.luckysheet_select_save[g].column[0]
                                , b = h.luckysheet_select_save[g].column[1];
                            for (let w = y; w <= v; w++)
                                for (let x = k; x <= b; x++)
                                    if ($e.checksCF(w, x, m) != null) {
                                        f = !0;
                                        continue e
                                    }
                        }
                        if (f) {
                            de() ? alert(n.noMulti) : U.info(n.noMulti, "");
                            return
                        }
                    }
                    if (h.luckysheet_select_save.length > 1) {
                        let f = !0
                            , m = h.luckysheet_select_save[0].row[0]
                            , g = h.luckysheet_select_save[0].row[1]
                            , y = !0
                            , v = h.luckysheet_select_save[0].column[0]
                            , k = h.luckysheet_select_save[0].column[1];
                        for (let b = 1; b < h.luckysheet_select_save.length; b++)
                            (h.luckysheet_select_save[b].row[0] != m || h.luckysheet_select_save[b].row[1] != g) && (f = !1),
                                (h.luckysheet_select_save[b].column[0] != v || h.luckysheet_select_save[b].column[1] != k) && (y = !1);
                        if (!f && !y || Yr()) {
                            de() ? alert(n.noMulti) : U.info(n.noMulti, "");
                            return
                        }
                    }
                    xt.copy(t),
                        h.luckysheet_paste_iscut = !1,
                        Dr(),
                        t.stopPropagation();
                    return
                } else if (s == 70)
                    Ar.createDialog(0),
                        Ar.init(),
                        $("#luckysheet-search-replace #searchInput input").focus();
                else if (s == 72)
                    Ar.createDialog(1),
                        Ar.init(),
                        $("#luckysheet-search-replace #searchInput input").focus();
                else if (s == 73)
                    $("#luckysheet-icon-italic").click();
                else if (s == 86) {
                    if (de() || h.allowEdit === !1 || $(t.target).hasClass("formulaInputFocus"))
                        return;
                    if (h.luckysheet_select_save.length > 1) {
                        de() ? alert(n.noPaste) : U.info(n.noPaste, "");
                        return
                    }
                    xt.isPasteAction = !0,
                        Dr(),
                        t.stopPropagation();
                    return
                } else if (s == 88) {
                    if (be.luckysheetPaintModelOn && be.cancelPaintModel(),
                        h.luckysheet_select_save.length == 0)
                        return;
                    if (h.config.merge != null) {
                        let d = !1;
                        for (let f = 0; f < h.luckysheet_select_save.length; f++) {
                            let m = h.luckysheet_select_save[f].row[0]
                                , g = h.luckysheet_select_save[f].row[1]
                                , y = h.luckysheet_select_save[f].column[0]
                                , v = h.luckysheet_select_save[f].column[1];
                            if (d = Dt(h.config, m, g, y, v),
                                d)
                                break
                        }
                        if (d) {
                            me.editMode ? alert(_locale_drag.noMerge) : U.info(_locale_drag.noMerge, "");
                            return
                        }
                    }
                    if (h.luckysheet_select_save.length > 1) {
                        de() ? alert(n.noMulti) : U.info(n.noMulti, "");
                        return
                    }
                    xt.copy(t),
                        h.luckysheet_paste_iscut = !0,
                        Dr(),
                        t.stopPropagation();
                    return
                } else if (s == 90) {
                    setTimeout(function () {
                        _n.redo(t);
                        Dr();
                    }, 500);
                    t.stopPropagation();
                    return
                } else if (s == 89) {
                    setTimeout(function () {
                        _n.undo(t);
                        Dr();
                    }, 500);
                    t.stopPropagation();
                    return
                } else if (s == at.UP) {
                    if (parseInt(u.css("top")) > 0 || $("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                        return;
                    aa("up", "rangeOfSelect")
                } else if (s == at.DOWN) {
                    if (parseInt(u.css("top")) > 0 || $("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                        return;
                    aa("down", "rangeOfSelect")
                } else if (s == at.LEFT) {
                    if (parseInt(u.css("top")) > 0 || $("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                        return;
                    aa("left", "rangeOfSelect")
                } else if (s == at.RIGHT) {
                    if (parseInt(u.css("top")) > 0 || $("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                        return;
                    aa("right", "rangeOfSelect")
                } else if (s == 186) {
                    let d = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
                        , f = d.row_focus
                        , m = d.column_focus;
                    Rl(f, m, h.flowdata, !0);
                    let g = Xo(1);
                    $("#luckysheet-rich-text-editor").html(g),
                        xr($("#luckysheet-rich-text-editor")[0]),
                        p.functionInputHanddler($("#luckysheet-functionbox-cell"), $("#luckysheet-rich-text-editor"), s)
                } else if (s == 222) {
                    let d = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
                        , f = d.row_focus
                        , m = d.column_focus;
                    Rl(f, m, h.flowdata, !0);
                    let g = Xo(2);
                    $("#luckysheet-rich-text-editor").html(g),
                        xr($("#luckysheet-rich-text-editor")[0]),
                        p.functionInputHanddler($("#luckysheet-functionbox-cell"), $("#luckysheet-rich-text-editor"), s)
                } else
                    String.fromCharCode(s).toLocaleUpperCase() == "A" && $("#luckysheet-left-top").click();
                t.preventDefault();
                return
            } else if (o && (s == at.UP || s == at.DOWN || s == at.LEFT || s == at.RIGHT || a && (s == 53 || s == 101))) {
                if (parseInt(u.css("top")) > 0 || $(t.target).hasClass("formulaInputFocus"))
                    return;
                if (Fm || (h.luckysheet_shiftpositon = lsDeepCopyObject(h.luckysheet_select_save[h.luckysheet_select_save.length - 1]),
                    h.luckysheet_shiftkeydown = !0),
                    s == at.UP) {
                    if ($("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                        return;
                    Pn("down", -1, "rangeOfSelect")
                } else if (s == at.DOWN) {
                    if ($("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                        return;
                    Pn("down", 1, "rangeOfSelect")
                } else if (s == at.LEFT) {
                    if ($("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                        return;
                    Pn("right", -1, "rangeOfSelect")
                } else if (s == at.RIGHT) {
                    if ($("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                        return;
                    Pn("right", 1, "rangeOfSelect")
                } else
                    a && (s == 53 || s == 101) && $("#luckysheet-icon-strikethrough").click();
                t.preventDefault()
            } else if (s == at.ESC)
                be.luckysheetPaintModelOn ? be.cancelPaintModel() : (tl(t),
                    t.preventDefault()),
                    tt();
            else if (s == at.DELETE || s == at.BACKSPACE)
                Re.currentImgId != null ? Re.removeImgItem() : $("#luckysheet-delete-text").click(),
                    t.preventDefault();
            else if (s == 8 && Re.currentImgId != null)
                Re.removeImgItem(),
                    t.preventDefault();
            else if (s == at.UP) {
                if (parseInt(u.css("top")) > 0 || h.luckysheet_cell_selected_move || h.luckysheet_cell_selected_extend || $(t.target).hasClass("formulaInputFocus") || $("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                    return;
                qt("down", -1, "rangeOfSelect"),
                    t.preventDefault()
            } else if (s == at.DOWN) {
                if (parseInt(u.css("top")) > 0 || h.luckysheet_cell_selected_move || h.luckysheet_cell_selected_extend || $(t.target).hasClass("formulaInputFocus") || $("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                    return;
                qt("down", 1, "rangeOfSelect"),
                    t.preventDefault()
            } else if (s == at.LEFT) {
                if (parseInt(u.css("top")) > 0 || h.luckysheet_cell_selected_move || h.luckysheet_cell_selected_extend || $(t.target).hasClass("formulaInputFocus") || $("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                    return;
                qt("right", -1, "rangeOfSelect"),
                    t.preventDefault()
            } else if (s == at.RIGHT) {
                if (parseInt(u.css("top")) > 0 || h.luckysheet_cell_selected_move || h.luckysheet_cell_selected_extend || $(t.target).hasClass("formulaInputFocus") || $("#luckysheet-singleRange-dialog").is(":visible") || $("#luckysheet-multiRange-dialog").is(":visible"))
                    return;
                qt("right", 1, "rangeOfSelect"),
                    t.preventDefault()
            } else if ((!(s >= 112 && s <= 123 || s <= 46 || s == 144 || s == 108 || t.ctrlKey || t.altKey || t.shiftKey && (s == 37 || s == 38 || s == 39 || s == 40)) || s == 8 || s == 32 || s == 46 || s == 0 || t.ctrlKey && s == 86) && String.fromCharCode(s) != null && $("#luckysheet-cell-selected").is(":visible") && s != at.CAPSLOCK && s != at.WIN && s != 18) {
                let d = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
                    , f = d.row_focus
                    , m = d.column_focus;
                Rl(f, m, h.flowdata, !0),
                    s == 8 && $("#luckysheet-rich-text-editor").html("<br/>"),
                    p.functionInputHanddler($("#luckysheet-functionbox-cell"), $("#luckysheet-rich-text-editor"), s)
            }
            Dr(),
                t.stopPropagation()
        }),
            $("#" + h.container).add("#luckysheet-input-box").keydown(function (t) {
                if ($("#luckysheet-modal-dialog-mask").is(":visible") || $(t.target).hasClass("luckysheet-mousedown-cancel") || $(t.target).hasClass("formulaInputFocus"))
                    return;
                let l = t.ctrlKey
                    , a = t.altKey
                    , o = t.shiftKey
                    , s = t.keyCode
                    , u = $("#luckysheet-input-box");
                s == at.ESC && parseInt($("#luckysheet-input-box").css("top")) > 0 ? (p.dontupdate(),
                    qt("down", 0, "rangeOfSelect"),
                    t.preventDefault()) : s == at.ENTER && parseInt(u.css("top")) > 0 ? $("#luckysheet-formula-search-c").is(":visible") && p.searchFunctionCell != null && (p.searchFunctionEnter($("#luckysheet-formula-search-c").find(".luckysheet-formula-search-item-active")),
                        t.preventDefault()) : s == at.TAB && parseInt(u.css("top")) > 0 ? ($("#luckysheet-formula-search-c").is(":visible") && p.searchFunctionCell != null ? p.searchFunctionEnter($("#luckysheet-formula-search-c").find(".luckysheet-formula-search-item-active")) : (p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                            qt("right", 1, "rangeOfSelect")),
                            t.preventDefault()) : s == at.F4 && parseInt(u.css("top")) > 0 ? (p.setfreezonFuc(t),
                                t.preventDefault()) : s == at.UP && parseInt(u.css("top")) > 0 ? Jo("up", l, o, t) : s == at.DOWN && parseInt(u.css("top")) > 0 ? Jo("down", l, o, t) : s == at.LEFT && parseInt(u.css("top")) > 0 ? Jo("left", l, o, t) : s == at.RIGHT && parseInt(u.css("top")) > 0 ? Jo("right", l, o, t) : (!(s >= 112 && s <= 123 || s <= 46 || s == 144 || s == 108 || t.ctrlKey || t.altKey || t.shiftKey && (s == 37 || s == 38 || s == 39 || s == 40 || s == at.WIN || s == at.WIN_R || s == at.MENU)) || s == 8 || s == 32 || s == 46 || t.ctrlKey && s == 86) && (p.functionInputHanddler($("#luckysheet-functionbox-cell"), $("#luckysheet-rich-text-editor"), s),
                                    Kf(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1], h.flowdata))
            }).keyup(function (t) {
                let l = t.keyCode;
                !t.shiftKey && l == 16 && (h.luckysheet_shiftkeydown = !1,
                    h.luckysheet_shiftpositon = null),
                    parseInt($("#luckysheet-input-box").css("top")) > 0 && (l == 13 || l == 16 || l == 32),
                    t.preventDefault()
            }),
            $("#luckysheet_info_detail_input").val(ne.title).css("width", fa(ne.title) * 10).keydown(function () {
                let t = event.ctrlKey
                    , l = event.altKey
                    , a = event.shiftKey
                    , o = event.keyCode
                    , s = $(this);
                o == at.ENTER && s.blur().change()
            }).bind("input propertychange", function () {
                let t = $(this)
                    , l = fa(t.val()) * 10
                    , a = $("#luckysheet_info_detail_update").outerWidth()
                    , o = $("#luckysheet_info_detail_save").outerWidth()
                    , s = $("#luckysheet_info_detail_user").parent().outerWidth() + 60
                    , u = $("#" + h.container).outerWidth()
                    , d = 100
                    , f = u - o - a - s - d;
                l > f ? $("#luckysheet_info_detail_input").css("width", f) : $("#luckysheet_info_detail_input").css("width", l)
            }).change(function () {
                ne.saveParam("na", null, $(this).val())
            }),
            $("#" + h.container).add("input.luckysheet-mousedown-cancel").keydown(function (t) {
                let l = t.target.closest(".luckysheet-cols-menuitem");
                typeof l != "undefined" && l != null && t.keyCode === 13 && $(l).trigger("click")
            })
    }
    var Fm, Nm = Ie(() => {
        Sl();
        nl();
        mr();
        Jt();
        ga();
        jt();
        Ea();
        Xt();
        qa();
        Vo();
        Fo();
        Vr();
        ht();
        Et();
        Mt();
        mn();
        Ht();
        Hr();
        el();
        vt();
        pn();
        Ze();
        Fm = !1
    }
    );

export { Em, Nm };
