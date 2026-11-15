import { Ie } from "./000-runtime-header.js";
import { Sl, me } from "./001-Sl.config.js";
import { Ze, h } from "./002-Ze.store.js";
import { Mt, de } from "./003-Mt.js";
import { Q, vt } from "./010-vt.locale-index.js";
import { Au, Du, at, jt } from "./012-jt.js";
import { Et, K } from "./013-Et.store-getters.js";
import { Md, mn } from "./028-mn.js";
import { Je, Pl } from "./049-Pl.js";
import { $t, rr } from "./054-rr.js";
import { _l, _o } from "./055-_l.js";
import { Jt, ne } from "./065-Jt.server-sync.js";
import { U, el } from "./066-el.dialogs.js";
import { Hr, tl } from "./069-Hr.js";
import { gl, ve } from "./077-gl.sheet-manage.js";
import { Ht, p } from "./078-Ht.formula-engine.js";
import { Uc, pa } from "./092-pa.js";
import { dl, fixCrossSheetReferencesAfterRename, ht, xe } from "./099-ht.js";

    function Tm() {
        if (!ru) {
            ru = !0;
            let t = Q()
                , l = t.toolbar;
            $("#luckysheetsheetconfigcolorur").spectrum({
                showPalette: !0,
                preferredFormat: "hex",
                clickoutFiresChange: !1,
                showInitial: !0,
                showInput: !0,
                flat: !0,
                hideAfterPaletteSelect: !1,
                showSelectionPalette: !0,
                maxPaletteSize: 10,
                cancelText: t.sheetconfig.cancelText,
                chooseText: t.sheetconfig.chooseText,
                togglePaletteMoreText: l.toolMore,
                togglePaletteLessText: l.toolLess,
                clearText: l.clearText,
                noColorSelectedText: l.noColorSelectedText,
                palette: [["rgb(0, 0, 0)", "rgb(67, 67, 67)", "rgb(102, 102, 102)", "rgb(204, 204, 204)", "rgb(217, 217, 217)", "rgb(255, 255, 255)"], ["rgb(152, 0, 0)", "rgb(255, 0, 0)", "rgb(255, 153, 0)", "rgb(255, 255, 0)", "rgb(0, 255, 0)", "rgb(0, 255, 255)", "rgb(74, 134, 232)", "rgb(0, 0, 255)", "rgb(153, 0, 255)", "rgb(255, 0, 255)"], ["rgb(230, 184, 175)", "rgb(244, 204, 204)", "rgb(252, 229, 205)", "rgb(255, 242, 204)", "rgb(217, 234, 211)", "rgb(208, 224, 227)", "rgb(201, 218, 248)", "rgb(207, 226, 243)", "rgb(217, 210, 233)", "rgb(234, 209, 220)"], ["rgb(221, 126, 107)", "rgb(234, 153, 153)", "rgb(249, 203, 156)", "rgb(255, 229, 153)", "rgb(182, 215, 168)", "rgb(162, 196, 201)", "rgb(164, 194, 244)", "rgb(159, 197, 232)", "rgb(180, 167, 214)", "rgb(213, 166, 189)"], ["rgb(204, 65, 37)", "rgb(224, 102, 102)", "rgb(246, 178, 107)", "rgb(255, 217, 102)", "rgb(147, 196, 125)", "rgb(118, 165, 175)", "rgb(109, 158, 235)", "rgb(111, 168, 220)", "rgb(142, 124, 195)", "rgb(194, 123, 160)"], ["rgb(166, 28, 0)", "rgb(204, 0, 0)", "rgb(230, 145, 56)", "rgb(241, 194, 50)", "rgb(106, 168, 79)", "rgb(69, 129, 142)", "rgb(60, 120, 216)", "rgb(61, 133, 198)", "rgb(103, 78, 167)", "rgb(166, 77, 121)"], ["rgb(91, 15, 0)", "rgb(102, 0, 0)", "rgb(120, 63, 4)", "rgb(127, 96, 0)", "rgb(39, 78, 19)", "rgb(12, 52, 61)", "rgb(28, 69, 135)", "rgb(7, 55, 99)", "rgb(32, 18, 77)", "rgb(76, 17, 48)"], ["#c1232b", "#27727b", "#fcce10", "#e87c25", "#b5c334", "#fe8463", "#9bca63", "#fad860", "#f3a43b", "#60c0dd", "#d7504b", "#c6e579", "#f4e001", "#f0805a", "#26c0c0", "#c12e34", "#e6b600", "#0098d9", "#2b821d", "#005eaa", "#339ca8", "#cda819", "#32a487", "#3fb1e3", "#6be6c1", "#626c91", "#a0a7e6", "#c4ebad", "#96dee8"]],
                change: function (a) {
                    let o = $(this);
                    a != null ? a = a.toHexString() : a = "rgb(0, 0, 0)";
                    let s = null;
                    fl.find(".luckysheet-sheets-item-color").length > 0 && (s = fl.find(".luckysheet-sheets-item-color").css("background-color")),
                        fl.find(".luckysheet-sheets-item-color").remove(),
                        fl.append('<div class="luckysheet-sheets-item-color" style=" position: absolute; width: 100%; height: 3px; bottom: 0px; left: 0px; background-color: ' + a + ';"></div>');
                    let u = K(h.currentSheetIndex);
                    if (h.luckysheetfile[u].color = a,
                        ne.saveParam("all", h.currentSheetIndex, a, {
                            k: "color"
                        }),
                        h.clearjfundo) {
                        let d = {};
                        d.type = "sheetColor",
                            d.sheetIndex = h.currentSheetIndex,
                            d.oldcolor = s,
                            d.color = a,
                            h.jfundo.length = 0,
                            h.jfredo.push(d)
                    }
                }
            }),
                $("#luckysheetsheetconfigcolorreset").click(function () {
                    let a = null;
                    fl.find(".luckysheet-sheets-item-color").length > 0 && (a = fl.find(".luckysheet-sheets-item-color").css("background-color")),
                        fl.find(".luckysheet-sheets-item-color").remove();
                    let o = K(h.currentSheetIndex);
                    if (h.luckysheetfile[o].color = null,
                        ne.saveParam("all", h.currentSheetIndex, null, {
                            k: "color"
                        }),
                        h.clearjfundo) {
                        let s = {};
                        s.type = "sheetColor",
                            s.sheetIndex = h.currentSheetIndex,
                            s.oldcolor = a,
                            s.color = null,
                            h.jfundo.length = 0,
                            h.jfredo.push(s)
                    }
                })
        }
        let e = K(h.currentSheetIndex);
        h.luckysheetfile[e].color != null && h.luckysheetfile[e].color.length > 0 && $("#luckysheetsheetconfigcolorur").spectrum("set", h.luckysheetfile[e].color),
            $("#luckysheetsheetconfigcolorur").parent().find("span, div, button, input, a").addClass("luckysheet-mousedown-cancel");
        let n = me.sheetRightClickConfig;
        Object.values(n).every(t => !t) || setTimeout(function () {
            dl($("#luckysheet-rightclick-sheet-menu"), fl.offset().left + fl.width(), fl.offset().top - 18, "leftbottom")
        }, 1)
    }
    function Ey() {
        let e = ve.getSheetByIndex();
        _o(e),
            e.isPivotTable && (h.luckysheetcurrentisPivotTable = !1,
                $("#luckysheet-modal-dialog-slider-pivot").hide())
    }
    function $m() {
        let n = Q().sheetconfig;
        ru = !1,
            $("#luckysheet-sheet-area").on("mousedown", "div.luckysheet-sheets-item", function (f) {
                if (de())
                    return;
                let m = $(this)
                    , g = $(f.target)
                    , y = g.closest(".luckysheet-sheets-item");
                f.which == "3" && setTimeout(() => {
                    Sm(m, g, f),
                        fl = y,
                        Tm()
                }
                    , 0),
                    y.hasClass("luckysheet-sheets-item-active") && y.find(".luckysheet-sheets-item-name").attr("contenteditable") == "false" && (_m = setTimeout(function () {
                        h.luckysheet_sheet_move_status = !0,
                            h.luckysheet_sheet_move_data = {},
                            h.luckysheet_sheet_move_data.widthlist = [],
                            $("#luckysheet-sheet-area div.luckysheet-sheets-item:visible").each(function (b) {
                                b == 0 ? h.luckysheet_sheet_move_data.widthlist.push(parseInt($(this).outerWidth())) : h.luckysheet_sheet_move_data.widthlist.push(parseInt($(this).outerWidth()) + h.luckysheet_sheet_move_data.widthlist[b - 1])
                            }),
                            h.luckysheet_sheet_move_data.curindex = $("#luckysheet-sheet-area div.luckysheet-sheets-item").index(y);
                        let v = f.pageX;
                        h.luckysheet_sheet_move_data.curleft = v - y.offset().left,
                            h.luckysheet_sheet_move_data.pageX = v,
                            h.luckysheet_sheet_move_data.activeobject = y,
                            h.luckysheet_sheet_move_data.cursorobject = g;
                        let k = y.clone().css("visibility", "hidden").attr("id", "luckysheet-sheets-item-clone");
                        y.after(k),
                            y.css({
                                position: "absolute",
                                opacity: .8,
                                cursor: "move",
                                transition: "initial",
                                "z-index": 10
                            })
                    }, 200))
            }).on("click", "div.luckysheet-sheets-item", function (f) {
                if (de())
                    return;
                let m = $(this)
                    , g = $(f.target);
                Sm(m, g, f),
                    ne.keepHighLightBox()
            });
        let t = function (f) {
            h.allowEdit !== !1 && (f.attr("contenteditable", "true").addClass("luckysheet-mousedown-cancel").data("oldtxt", f.text()),
                setTimeout(function () {
                    Md(f.get(0))
                }, 1))
        };
        $("#luckysheet-sheet-area").on("dblclick", "span.luckysheet-sheets-item-name", function (f) {
            t($(this))
        });
        let l = !0;
        $("#luckysheet-sheet-area").on("compositionstart", "span.luckysheet-sheets-item-name", () => l = !1),
            $("#luckysheet-sheet-area").on("compositionend", "span.luckysheet-sheets-item-name", () => l = !0),
            $("#luckysheet-sheet-area").on("input", "span.luckysheet-sheets-item-name", function () {
                if (h.allowEdit === !1 || h.limitSheetNameLength === !1)
                    return;
                let f = h.defaultSheetNameMaxLength;
                f !== 0 && setTimeout(() => {
                    l && $(this).text().length >= f && setTimeout(() => {
                        $(this).text($(this).text().substring(0, f));
                        let m = window.getSelection();
                        m.selectAllChildren(this),
                            m.collapseToEnd()
                    }
                        , 0)
                }
                    , 0)
            }),
            $("#luckysheet-sheet-area").on("blur", "span.luckysheet-sheets-item-name", function (f) {
                if (h.allowEdit === !1)
                    return;
                let m = $(this)
                    , g = m.text()
                    , y = m.data("oldtxt");
                if ($(this).text().length === 0) {
                    U.info("", n.sheetNamecannotIsEmptyError),
                        m.text(y).attr("contenteditable", "false");
                    return
                }
                if (g.length > 31 || g.charAt(0) == "'" || g.charAt(g.length - 1) == "'" || /[：\:\\\/？\?\*\[\]]+/.test(g) || /[^a-zA-Z0-9 _]/.test(g)) {
                    U.info("", n.sheetNameSpecCharError),
                        m.text(y).attr("contenteditable", "false");
                    return
                }
                let v = K(h.currentSheetIndex);
                for (let k = 0; k < h.luckysheetfile.length; k++)
                    if (v != k && h.luckysheetfile[k].name == g) {
                        de() ? alert(n.tipNameRepeat) : U.info("", n.tipNameRepeat),
                            m.text(y).attr("contenteditable", "false");
                        return
                    }
                if (ve.sheetArrowShowAndHide(),
                    h.luckysheetfile[v].name = g,
                    ne.saveParam("all", h.currentSheetIndex, g, {
                        k: "name"
                    }),
                    m.attr("contenteditable", "false").removeClass("luckysheet-mousedown-cancel"),
                    h.clearjfundo) {
                    let k = {};
                    k.type = "sheetName",
                        k.sheetIndex = h.currentSheetIndex,
                        k.oldtxt = y,
                        k.txt = g,
                        h.jfundo.length = 0,
                        h.jfredo.push(k)
                }
                Je.createHookFunction("sheetEditNameAfter", {
                    i: h.luckysheetfile[v].index,
                    oldName: y,
                    newName: g
                })
                fixCrossSheetReferencesAfterRename(y, g);

            }),
            $("#luckysheet-sheet-area").on("keydown", "span.luckysheet-sheets-item-name", function (f) {
                if (h.allowEdit === !1)
                    return;
                let m = f.keyCode
                    , g = $(this);
                if (m == at.ENTER) {
                    let y = K(h.currentSheetIndex);
                    Cm = h.luckysheetfile[y].name || Cm,
                        h.luckysheetfile[y].name = g.text(),
                        g.attr("contenteditable", "false")
                }
            }),
            $("#luckysheetsheetconfigrename").click(function () {
                var f = fl.find("span.luckysheet-sheets-item-name");
                !Je.createHookFunction("sheetEditNameBefore", {
                    i: fl.data("index"),
                    name: f.text()
                }) || (t(fl.find("span.luckysheet-sheets-item-name")),
                    $("#luckysheet-input-box").removeAttr("style"),
                    $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide())
            }),
            $("#luckysheetsheetconfigshow").click(function () {
                $("#luckysheet-sheets-m").click(),
                    $("#luckysheet-input-box").removeAttr("style"),
                    $("#luckysheet-rightclick-sheet-menu").hide()
            }),
            $("#luckysheetsheetconfigmoveleft").click(function () {
                fl.prevAll(":visible").length > 0 && (fl.insertBefore(fl.prevAll(":visible").eq(0)),
                    ve.reOrderAllSheet()),
                    $("#luckysheet-input-box").removeAttr("style"),
                    $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide()
            }),
            $("#luckysheetsheetconfigmoveright").click(function () {
                fl.nextAll(":visible").length > 0 && (fl.insertAfter(fl.nextAll(":visible").eq(0)),
                    ve.reOrderAllSheet()),
                    $("#luckysheet-input-box").removeAttr("style"),
                    $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide()
            }),
            $("#luckysheetsheetconfigdelete").click(function (f) {
                if ($("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide(),
                    $("#luckysheet-sheet-container-c .luckysheet-sheets-item:visible").length <= 1) {
                    de() ? alert(n.noMoreSheet) : U.info(n.noMoreSheet, "");
                    return
                }
                let m = K(h.currentSheetIndex);
                U.confirm(n.confirmDelete + "\u3010" + h.luckysheetfile[m].name + "\u3011\uFF1F", "<span style='color:#9e9e9e;font-size:12px;'>" + n.redoDelete + "</span>", function () {
                    ve.deleteSheet(fl.data("index"))
                }, null),
                    $("#luckysheet-input-box").removeAttr("style")
            }),
            $("#luckysheetsheetconfigcopy").click(function (f) {
                ve.copySheet(fl.data("index"), f),
                    $("#luckysheet-input-box").removeAttr("style"),
                    $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide()
            }),
            $("#luckysheetsheetconfighide").click(function () {
                if ($("#luckysheet-sheet-area div.luckysheet-sheets-item:visible").length == 1) {
                    de() ? alert(n.noHide) : U.info("", n.noHide);
                    return
                }
                ve.setSheetHide(fl.data("index")),
                    $("#luckysheet-input-box").removeAttr("style"),
                    $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide()
            }),
            $("#luckysheet-sheets-add").click(function (f) {
                parseInt($("#luckysheet-input-box").css("top")) > 0 && p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                    ve.addNewSheet(f),
                    ve.locationSheet(),
                    $("#luckysheet-input-box").removeAttr("style")
            });
        let a = null
            , o = 0
            , s = 0
            , u = 150;
        $("#luckysheet-sheets-leftscroll").click(function () {
            let f = $("#luckysheet-sheet-container-c");
            o = f.scrollLeft(),
                s = f.scrollLeft() - u,
                s <= 0 && $("#luckysheet-sheet-container .docs-sheet-fade-left").hide(),
                $("#luckysheet-sheet-container .docs-sheet-fade-right").show(),
                clearInterval(a),
                a = setInterval(function () {
                    o -= 4,
                        f.scrollLeft(o),
                        o <= s && clearInterval(a)
                }, 1)
        }),
            $("#luckysheet-sheets-rightscroll").click(function () {
                let f = $("#luckysheet-sheet-container-c");
                o = f.scrollLeft(),
                    s = f.scrollLeft() + u,
                    o > 0 && $("#luckysheet-sheet-container .docs-sheet-fade-right").hide(),
                    $("#luckysheet-sheet-container .docs-sheet-fade-left").show(),
                    clearInterval(a),
                    a = setInterval(function () {
                        o += 4,
                            f.scrollLeft(o),
                            o >= s && clearInterval(a)
                    }, 1)
            });
        let d = !0;
        $("#luckysheet-sheets-m").click(function (f) {
            parseInt($("#luckysheet-input-box").css("top")) > 0 && p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                $("#luckysheet-sheet-list").html("");
            let m = "";
            for (let k = 0; k < h.luckysheetfile.length; k++) {
                let b = h.luckysheetfile[k]
                    , w = ""
                    , x = "";
                b.status == 1 && (w = '<i class="fa fa-check" aria-hidden="true"></i>'),
                    b.hide == 1 && (w = '<i class="fa fa-low-vision" aria-hidden="true"></i>',
                        x += "color:#BBBBBB;"),
                    b.color != null && b.color.length > 0 && (x += "border-right:4px solid " + b.color + ";"),
                    m += xe(Du, {
                        index: b.index,
                        name: b.name,
                        icon: w,
                        style: x
                    })
            }
            d ? ($("#" + h.container).append(xe(Au, {
                item: m
            })),
                $("#luckysheet-sheet-list").on("click", ".luckysheet-cols-menuitem", function (k) {
                    if (de()) {
                        alert(n.chartEditNoOpt);
                        return
                    }
                    let b = $(this)
                        , w = b.data("index");
                    b.data("index") != h.currentSheetIndex && (ve.setSheetShow(w),
                        ve.locationSheet()),
                        ne.keepHighLightBox()
                }),
                d = !1) : $("#luckysheet-sheet-list").html(m);
            let g = $("#luckysheet-sheet-list")
                , y = $(this).offset().left - $("#" + h.container).offset().left
                , v = $(this).height() + $("#luckysheet-sta-content").height() + 12;
            g.css({
                left: y + "px",
                bottom: v + "px"
            }).show(),
                $("#luckysheet-input-box").removeAttr("style")
        }),
            me.pager && Uc(me.pager)
    }
    var ru, fl, _m, Cm, Sm, Im = Ie(() => {
        gl();
        Jt();
        jt();
        ht();
        Et();
        Mt();
        Ht();
        Hr();
        el();
        mn();
        vt();
        Ze();
        Sl();
        pa();
        Pl();
        rr();
        _l();
        ru = !1,
            fl = null,
            _m = null,
            Cm = "";
        Sm = function (e, n, t) {
            if ($("#luckysheet-dataVerificationRange-dialog").is(":visible")) {
                window.alert("\u9009\u62E9\u5355\u5143\u683C\u8303\u56F4\u7A97\u53E3\u6253\u5F00\u65F6\uFF0C\u4E0D\u80FD\u5207\u6362sheet!");
                return
            }
            clearTimeout(_m),
                !(n.hasClass("luckysheet-sheets-item-name") && n.attr("contenteditable") == "true") && (p.rangestart || p.rangedrag_column_start || p.rangedrag_row_start || p.israngeseleciton() ? setTimeout(function () {
                    p.setCaretPosition(p.rangeSetValueTo.get(0), 0, p.rangeSetValueTo.text().length),
                        p.createRangeHightlight(),
                        $("#luckysheet-input-box-index").find(".luckysheet-input-box-index-sheettxt").remove().end().prepend("<span class='luckysheet-input-box-index-sheettxt'>" + ve.getSheetName(p.rangetosheet) + "!</span>").show(),
                        $("#luckysheet-input-box-index").css({
                            left: $("#luckysheet-input-box").css("left"),
                            top: parseInt($("#luckysheet-input-box").css("top")) - 20 + "px",
                            "z-index": $("#luckysheet-input-box").css("z-index")
                        })
                }, 1) : (parseInt($("#luckysheet-input-box").css("top")) > 0 && p.updatecell(h.luckysheetCellUpdate[0], h.luckysheetCellUpdate[1]),
                    $("#luckysheet-input-box").removeAttr("style"),
                    $("#luckysheet-formula-functionrange .luckysheet-formula-functionrange-highlight").remove()),
                    $("#luckysheet-sheet-area div.luckysheet-sheets-item").removeClass("luckysheet-sheets-item-active"),
                    e.addClass("luckysheet-sheets-item-active"),
                    tl(t),
                    ve.changeSheet(e.data("index")),
                    $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide(),
                    (n.hasClass("luckysheet-sheets-item-menu") || n.hasClass("fa-sort-desc") || t.which == "3") && (fl = n.closest(".luckysheet-sheets-item"),
                        Tm()),
                    $("#luckysheet-modal-dialog-slider-protection").is(":visible") && Ey(),
                    $t())
        }
    }
    );

export { $m, Im };
