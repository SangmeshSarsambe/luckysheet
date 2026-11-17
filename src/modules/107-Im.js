import { lazyInit } from "./000-runtime-header.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";
import { Mt, de } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Au, Du, at, jt } from "./012-jt.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { Md, mn } from "./028-mn.js";
import { methods, Pl } from "./049-Pl.js";
import { $t, rr } from "./054-rr.js";
import { _l, _o } from "./055-_l.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { Hr, tl } from "./069-Hr.js";
import { gl, sheetManage } from "./077-gl.sheet-manage.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Uc, pa } from "./092-pa.js";
import { dl, fixCrossSheetReferencesAfterRename, ht, xe } from "./099-ht.js";

    function Tm() {
        if (!ru) {
            ru = !0;
            let t = getLocale()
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
                    let u = sheetPosition(store.currentSheetIndex);
                    if (store.luckysheetfile[u].color = a,
                        server.saveParam("all", store.currentSheetIndex, a, {
                            k: "color"
                        }),
                        store.clearjfundo) {
                        let d = {};
                        d.type = "sheetColor",
                            d.sheetIndex = store.currentSheetIndex,
                            d.oldcolor = s,
                            d.color = a,
                            store.jfundo.length = 0,
                            store.jfredo.push(d)
                    }
                }
            }),
                $("#luckysheetsheetconfigcolorreset").click(function () {
                    let a = null;
                    fl.find(".luckysheet-sheets-item-color").length > 0 && (a = fl.find(".luckysheet-sheets-item-color").css("background-color")),
                        fl.find(".luckysheet-sheets-item-color").remove();
                    let o = sheetPosition(store.currentSheetIndex);
                    if (store.luckysheetfile[o].color = null,
                        server.saveParam("all", store.currentSheetIndex, null, {
                            k: "color"
                        }),
                        store.clearjfundo) {
                        let s = {};
                        s.type = "sheetColor",
                            s.sheetIndex = store.currentSheetIndex,
                            s.oldcolor = a,
                            s.color = null,
                            store.jfundo.length = 0,
                            store.jfredo.push(s)
                    }
                })
        }
        let e = sheetPosition(store.currentSheetIndex);
        store.luckysheetfile[e].color != null && store.luckysheetfile[e].color.length > 0 && $("#luckysheetsheetconfigcolorur").spectrum("set", store.luckysheetfile[e].color),
            $("#luckysheetsheetconfigcolorur").parent().find("span, div, button, input, a").addClass("luckysheet-mousedown-cancel");
        let n = settings.sheetRightClickConfig;
        Object.values(n).every(t => !t) || setTimeout(function () {
            dl($("#luckysheet-rightclick-sheet-menu"), fl.offset().left + fl.width(), fl.offset().top - 18, "leftbottom")
        }, 1)
    }
    function Ey() {
        let e = sheetManage.getSheetByIndex();
        _o(e),
            e.isPivotTable && (store.luckysheetcurrentisPivotTable = !1,
                $("#luckysheet-modal-dialog-slider-pivot").hide())
    }
    function $m() {
        let n = getLocale().sheetconfig;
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
                        store.luckysheet_sheet_move_status = !0,
                            store.luckysheet_sheet_move_data = {},
                            store.luckysheet_sheet_move_data.widthlist = [],
                            $("#luckysheet-sheet-area div.luckysheet-sheets-item:visible").each(function (b) {
                                b == 0 ? store.luckysheet_sheet_move_data.widthlist.push(parseInt($(this).outerWidth())) : store.luckysheet_sheet_move_data.widthlist.push(parseInt($(this).outerWidth()) + store.luckysheet_sheet_move_data.widthlist[b - 1])
                            }),
                            store.luckysheet_sheet_move_data.curindex = $("#luckysheet-sheet-area div.luckysheet-sheets-item").index(y);
                        let v = f.pageX;
                        store.luckysheet_sheet_move_data.curleft = v - y.offset().left,
                            store.luckysheet_sheet_move_data.pageX = v,
                            store.luckysheet_sheet_move_data.activeobject = y,
                            store.luckysheet_sheet_move_data.cursorobject = g;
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
                    server.keepHighLightBox()
            });
        let t = function (f) {
            store.allowEdit !== !1 && (f.attr("contenteditable", "true").addClass("luckysheet-mousedown-cancel").data("oldtxt", f.text()),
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
                if (store.allowEdit === !1 || store.limitSheetNameLength === !1)
                    return;
                let f = store.defaultSheetNameMaxLength;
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
                if (store.allowEdit === !1)
                    return;
                let m = $(this)
                    , g = m.text()
                    , y = m.data("oldtxt");
                if ($(this).text().length === 0) {
                    tooltip.info("", n.sheetNamecannotIsEmptyError),
                        m.text(y).attr("contenteditable", "false");
                    return
                }
                if (g.length > 31 || g.charAt(0) == "'" || g.charAt(g.length - 1) == "'" || /[：\:\\\/？\?\*\[\]]+/.test(g) || /[^a-zA-Z0-9 _]/.test(g)) {
                    tooltip.info("", n.sheetNameSpecCharError),
                        m.text(y).attr("contenteditable", "false");
                    return
                }
                let v = sheetPosition(store.currentSheetIndex);
                for (let k = 0; k < store.luckysheetfile.length; k++)
                    if (v != k && store.luckysheetfile[k].name == g) {
                        de() ? alert(n.tipNameRepeat) : tooltip.info("", n.tipNameRepeat),
                            m.text(y).attr("contenteditable", "false");
                        return
                    }
                if (sheetManage.sheetArrowShowAndHide(),
                    store.luckysheetfile[v].name = g,
                    server.saveParam("all", store.currentSheetIndex, g, {
                        k: "name"
                    }),
                    m.attr("contenteditable", "false").removeClass("luckysheet-mousedown-cancel"),
                    store.clearjfundo) {
                    let k = {};
                    k.type = "sheetName",
                        k.sheetIndex = store.currentSheetIndex,
                        k.oldtxt = y,
                        k.txt = g,
                        store.jfundo.length = 0,
                        store.jfredo.push(k)
                }
                methods.createHookFunction("sheetEditNameAfter", {
                    i: store.luckysheetfile[v].index,
                    oldName: y,
                    newName: g
                })
                fixCrossSheetReferencesAfterRename(y, g);

            }),
            $("#luckysheet-sheet-area").on("keydown", "span.luckysheet-sheets-item-name", function (f) {
                if (store.allowEdit === !1)
                    return;
                let m = f.keyCode
                    , g = $(this);
                if (m == at.ENTER) {
                    // (custom fix) Enter used to write the typed name straight into the sheet
                    // before the checks ran, so an invalid or duplicate name was kept even though
                    // the tab showed the old one again, and formulas were not updated. Enter now
                    // just finishes editing; the focusout handler validates, renames, updates
                    // formulas and records undo, exactly as when clicking away.
                    f.preventDefault();
                    // the Enter belongs to the tab: without this the grid's keyboard handler also
                    // received it and opened the cell editor on this sheet, so the next value
                    // typed anywhere was written into this sheet
                    f.stopPropagation();
                    g.trigger("blur")
                }
            }),
            $("#luckysheetsheetconfigrename").click(function () {
                var f = fl.find("span.luckysheet-sheets-item-name");
                !methods.createHookFunction("sheetEditNameBefore", {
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
                    sheetManage.reOrderAllSheet()),
                    $("#luckysheet-input-box").removeAttr("style"),
                    $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide()
            }),
            $("#luckysheetsheetconfigmoveright").click(function () {
                fl.nextAll(":visible").length > 0 && (fl.insertAfter(fl.nextAll(":visible").eq(0)),
                    sheetManage.reOrderAllSheet()),
                    $("#luckysheet-input-box").removeAttr("style"),
                    $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide()
            }),
            $("#luckysheetsheetconfigdelete").click(function (f) {
                if ($("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide(),
                    $("#luckysheet-sheet-container-c .luckysheet-sheets-item:visible").length <= 1) {
                    de() ? alert(n.noMoreSheet) : tooltip.info(n.noMoreSheet, "");
                    return
                }
                let m = sheetPosition(store.currentSheetIndex);
                tooltip.confirm(n.confirmDelete + "\u3010" + store.luckysheetfile[m].name + "\u3011\uFF1F", "<span style='color:#9e9e9e;font-size:12px;'>" + n.redoDelete + "</span>", function () {
                    sheetManage.deleteSheet(fl.data("index"))
                }, null),
                    $("#luckysheet-input-box").removeAttr("style")
            }),
            $("#luckysheetsheetconfigcopy").click(function (f) {
                sheetManage.copySheet(fl.data("index"), f),
                    $("#luckysheet-input-box").removeAttr("style"),
                    $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide()
            }),
            $("#luckysheetsheetconfighide").click(function () {
                if ($("#luckysheet-sheet-area div.luckysheet-sheets-item:visible").length == 1) {
                    de() ? alert(n.noHide) : tooltip.info("", n.noHide);
                    return
                }
                sheetManage.setSheetHide(fl.data("index")),
                    $("#luckysheet-input-box").removeAttr("style"),
                    $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide()
            }),
            $("#luckysheet-sheets-add").click(function (f) {
                parseInt($("#luckysheet-input-box").css("top")) > 0 && formula.updatecell(store.luckysheetCellUpdate[0], store.luckysheetCellUpdate[1]),
                    sheetManage.addNewSheet(f),
                    sheetManage.locationSheet(),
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
            parseInt($("#luckysheet-input-box").css("top")) > 0 && formula.updatecell(store.luckysheetCellUpdate[0], store.luckysheetCellUpdate[1]),
                $("#luckysheet-sheet-list").html("");
            let m = "";
            for (let k = 0; k < store.luckysheetfile.length; k++) {
                let b = store.luckysheetfile[k]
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
            d ? ($("#" + store.container).append(xe(Au, {
                item: m
            })),
                $("#luckysheet-sheet-list").on("click", ".luckysheet-cols-menuitem", function (k) {
                    if (de()) {
                        alert(n.chartEditNoOpt);
                        return
                    }
                    let b = $(this)
                        , w = b.data("index");
                    b.data("index") != store.currentSheetIndex && (sheetManage.setSheetShow(w),
                        sheetManage.locationSheet()),
                        server.keepHighLightBox()
                }),
                d = !1) : $("#luckysheet-sheet-list").html(m);
            let g = $("#luckysheet-sheet-list")
                , y = $(this).offset().left - $("#" + store.container).offset().left
                , v = $(this).height() + $("#luckysheet-sta-content").height() + 12;
            g.css({
                left: y + "px",
                bottom: v + "px"
            }).show(),
                $("#luckysheet-input-box").removeAttr("style")
        }),
            settings.pager && Uc(settings.pager)
    }
    var ru, fl, _m, Cm, Sm, Im = lazyInit(() => {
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
                !(n.hasClass("luckysheet-sheets-item-name") && n.attr("contenteditable") == "true") && (formula.rangestart || formula.rangedrag_column_start || formula.rangedrag_row_start || formula.israngeseleciton() ? setTimeout(function () {
                    formula.setCaretPosition(formula.rangeSetValueTo.get(0), 0, formula.rangeSetValueTo.text().length),
                        formula.createRangeHightlight(),
                        $("#luckysheet-input-box-index").find(".luckysheet-input-box-index-sheettxt").remove().end().prepend("<span class='luckysheet-input-box-index-sheettxt'>" + sheetManage.getSheetName(formula.rangetosheet) + "!</span>").show(),
                        $("#luckysheet-input-box-index").css({
                            left: $("#luckysheet-input-box").css("left"),
                            top: parseInt($("#luckysheet-input-box").css("top")) - 20 + "px",
                            "z-index": $("#luckysheet-input-box").css("z-index")
                        })
                }, 1) : (parseInt($("#luckysheet-input-box").css("top")) > 0 && formula.updatecell(store.luckysheetCellUpdate[0], store.luckysheetCellUpdate[1]),
                    $("#luckysheet-input-box").removeAttr("style"),
                    $("#luckysheet-formula-functionrange .luckysheet-formula-functionrange-highlight").remove()),
                    $("#luckysheet-sheet-area div.luckysheet-sheets-item").removeClass("luckysheet-sheets-item-active"),
                    e.addClass("luckysheet-sheets-item-active"),
                    tl(t),
                    sheetManage.changeSheet(e.data("index")),
                    $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu").hide(),
                    (n.hasClass("luckysheet-sheets-item-menu") || n.hasClass("fa-sort-desc") || t.which == "3") && (fl = n.closest(".luckysheet-sheets-item"),
                        Tm()),
                    $("#luckysheet-modal-dialog-slider-protection").is(":visible") && Ey(),
                    $t())
        }
    }
    );

export { $m, Im };
