import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Mt, de } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Pu, ft, jt } from "./012-jt.js";
import { Et, sheetPosition, rangeToAddress } from "./013-Et.store-getters.js";
import { lsDeepCopyArray, lsDeepCopyObject } from "./026-Kt.flowdata-control.js";
import { $t, rr } from "./054-rr.js";
import { Gt, redrawGrid } from "./063-Gt.refresh-undo.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Xt, showSelectionHighlight } from "./093-Xt.js";
import { ht, xe } from "./099-ht.js";

    var J2, Zt, Na = lazyInit(() => {
        Et();
        ht();
        Ht();
        Mt();
        el();
        Gt();
        jt();
        rr();
        Jt();
        Xt();
        Ze();
        vt();
        J2 = {
            rangefocus: !1,
            modelfocusIndex: null,
            FixedModelColor: [{
                head: {
                    fc: "#000",
                    bc: "#bfbdbe"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#f8f3f7"
                },
                foot: {
                    fc: "#000",
                    bc: "#dde2de"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#4bd4e7"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#eaf7ff"
                },
                foot: {
                    fc: "#000",
                    bc: "#aae9f8"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#5ed593"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#e5fbee"
                },
                foot: {
                    fc: "#000",
                    bc: "#a5efcc"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#f6cb4b"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#fff9e7"
                },
                foot: {
                    fc: "#000",
                    bc: "#ffebac"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#f96420"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#ffe5d9"
                },
                foot: {
                    fc: "#000",
                    bc: "#ffcfba"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#5599fc"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#ecf2fe"
                },
                foot: {
                    fc: "#000",
                    bc: "#afcbfa"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#22a69b"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#dff2f8"
                },
                foot: {
                    fc: "#000",
                    bc: "#8dd4d0"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#7a939a"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#f0eff7"
                },
                foot: {
                    fc: "#000",
                    bc: "#bdcad0"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#d7a270"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#fdf3f1"
                },
                foot: {
                    fc: "#000",
                    bc: "#ead2b6"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#89c54b"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#f1f7e9"
                },
                foot: {
                    fc: "#000",
                    bc: "#c5e3a7"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#8f88f0"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#f0e5ff"
                },
                foot: {
                    fc: "#000",
                    bc: "#c6c4f6"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#fd1664"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#feddee"
                },
                foot: {
                    fc: "#000",
                    bc: "#f98ab5"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#da96d3"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#fce8fb"
                },
                foot: {
                    fc: "#000",
                    bc: "#f2caee"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#b49191"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#f5ebe8"
                },
                foot: {
                    fc: "#000",
                    bc: "#d8c3c3"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#91b493"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#f0fbf0"
                },
                foot: {
                    fc: "#000",
                    bc: "#b4cfb6"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#b4a891"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#f8f6f1"
                },
                foot: {
                    fc: "#000",
                    bc: "#d3cab8"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#91abb4"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#eff7fa"
                },
                foot: {
                    fc: "#000",
                    bc: "#b7cbd3"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#b7ba82"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#fafbeb"
                },
                foot: {
                    fc: "#000",
                    bc: "#dadcb4"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#df3e3e"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#fde9e9"
                },
                foot: {
                    fc: "#000",
                    bc: "#f89292"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#f2711c"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#fef0d7"
                },
                foot: {
                    fc: "#000",
                    bc: "#fbb335"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#b5cc18"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#f9fbd4"
                },
                foot: {
                    fc: "#000",
                    bc: "#e2ed2a"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#00b5ad"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#ccfaf9"
                },
                foot: {
                    fc: "#000",
                    bc: "#00e4df"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#2185d0"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#d8f3fc"
                },
                foot: {
                    fc: "#000",
                    bc: "#3cc4f0"
                }
            }, {
                head: {
                    fc: "#000",
                    bc: "#a5673f"
                },
                one: {
                    fc: "#000",
                    bc: "#ffffff"
                },
                two: {
                    fc: "#000",
                    bc: "#f6ede5"
                },
                foot: {
                    fc: "#000",
                    bc: "#d3a47c"
                }
            }],
            getModelBox: function (e, n) {
                let t = this;
                $("#luckysheet-modal-dialog-slider-alternateformat #luckysheet-alternateformat-modelList").empty(),
                    $("#luckysheet-modal-dialog-slider-alternateformat #luckysheet-alternateformat-modelCustom").empty();
                let l = "";
                for (let o = 0; o < t.FixedModelColor.length; o++) {
                    let s = t.FixedModelColor[o], u, d, f, m;
                    e && n ? (u = s.head,
                        d = s.one,
                        f = s.two,
                        m = s.foot) : e ? (u = s.head,
                            d = s.one,
                            f = s.two,
                            m = s.one) : n ? (u = s.one,
                                d = s.two,
                                f = s.one,
                                m = s.foot) : (u = s.one,
                                    d = s.two,
                                    f = s.one,
                                    m = s.two),
                        l += '<div class="modelbox"><div class="box"><span style="color:' + u.fc + ";background-color:" + u.bc + '"> \u2014 </span><span style="color:' + d.fc + ";background-color:" + d.bc + '"> \u2014 </span><span style="color:' + f.fc + ";background-color:" + f.bc + '"> \u2014 </span><span style="color:' + m.fc + ";background-color:" + m.bc + '"> \u2014 </span></div></div>'
                }
                $("#luckysheet-modal-dialog-slider-alternateformat #luckysheet-alternateformat-modelList").append(l);
                let a = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_alternateformat_save_modelCustom;
                if (a != null && a.length > 0) {
                    let o = "";
                    for (let s = 0; s < a.length; s++) {
                        let u = a[s], d, f, m, g;
                        e && n ? (d = u.head,
                            f = u.one,
                            m = u.two,
                            g = u.foot) : e ? (d = u.head,
                                f = u.one,
                                m = u.two,
                                g = u.one) : n ? (d = u.one,
                                    f = u.two,
                                    m = u.one,
                                    g = u.foot) : (d = u.one,
                                        f = u.two,
                                        m = u.one,
                                        g = u.two),
                            o += '<div class="modelbox"><div class="box"><span style="color:' + d.fc + ";background-color:" + d.bc + '"> \u2014 </span><span style="color:' + f.fc + ";background-color:" + f.bc + '"> \u2014 </span><span style="color:' + m.fc + ";background-color:" + m.bc + '"> \u2014 </span><span style="color:' + g.fc + ";background-color:" + g.bc + '"> \u2014 </span></div></div>'
                    }
                    $("#luckysheet-modal-dialog-slider-alternateformat #luckysheet-alternateformat-modelCustom").append(o)
                }
            },
            init: function () {
                let e = this;
                $("#luckysheet-modal-dialog-slider-alternateformat").remove(),
                    $("body").append(Pu()),
                    $t(),
                    $("#luckysheet-modal-dialog-slider-alternateformat .luckysheet-model-close-btn").click(function () {
                        $("#luckysheet-modal-dialog-slider-alternateformat").hide(),
                            $t()
                    }),
                    $(document).off("focus.AFrangeInput").on("focus.AFrangeInput", "#luckysheet-alternateformat-range input", function () {
                        e.rangefocus = !0
                    }),
                    $(document).off("blur.AFrangeInput").on("blur.AFrangeInput", "#luckysheet-alternateformat-range input", function () {
                        e.rangefocus = !1
                    }),
                    $(document).off("keydown.AFrangeInput").on("keydown.AFrangeInput", "#luckysheet-alternateformat-range input", function (n) {
                        let t = $(this).val().trim();
                        n.keyCode == 13 && e.update()
                    }),
                    $(document).off("click.AFrangeIcon").on("click.AFrangeIcon", "#luckysheet-alternateformat-range .fa-table", function () {
                        $("#luckysheet-modal-dialog-slider-alternateformat").hide(),
                            $t();
                        let n = $(this).parents("#luckysheet-alternateformat-range").find("input").val().trim();
                        e.rangeDialog(n)
                    }),
                    $(document).off("click.AFrDCf").on("click.AFrDCf", "#luckysheet-alternateformat-rangeDialog-confirm", function () {
                        let n = $(this).parents("#luckysheet-alternateformat-rangeDialog").find("input").val().trim();
                        $("#luckysheet-modal-dialog-slider-alternateformat #luckysheet-alternateformat-range input").val(n),
                            $(this).parents("#luckysheet-alternateformat-rangeDialog").hide(),
                            $("#luckysheet-modal-dialog-slider-alternateformat").show(),
                            $t(),
                            e.update()
                    }),
                    $(document).off("click.AFrDCl").on("click.AFrDCl", "#luckysheet-alternateformat-rangeDialog-close", function () {
                        $(this).parents("#luckysheet-alternateformat-rangeDialog").hide(),
                            $("#luckysheet-modal-dialog-slider-alternateformat").show(),
                            $t()
                    }),
                    $(document).off("click.AFrDTitle").on("click.AFrDTitle", "#luckysheet-alternateformat-rangeDialog .luckysheet-modal-dialog-title-close", function () {
                        $(this).parents("#luckysheet-alternateformat-rangeDialog").hide(),
                            $("#luckysheet-modal-dialog-slider-alternateformat").show(),
                            $t()
                    }),
                    $(document).off("change.AFrowHeader").on("change.AFrowHeader", "#luckysheet-alternateformat-rowHeader", function () {
                        let n;
                        $(this).is(":checked") ? n = !0 : n = !1;
                        let t;
                        $("#luckysheet-alternateformat-rowFooter").is(":checked") ? t = !0 : t = !1,
                            e.checkboxChange(n, t),
                            e.modelboxOn(),
                            e.update()
                    }),
                    $(document).off("change.AFrowFooter").on("change.AFrowFooter", "#luckysheet-alternateformat-rowFooter", function () {
                        let n;
                        $("#luckysheet-alternateformat-rowHeader").is(":checked") ? n = !0 : n = !1;
                        let t;
                        $(this).is(":checked") ? t = !0 : t = !1,
                            e.checkboxChange(n, t),
                            e.modelboxOn(),
                            e.update()
                    }),
                    $(document).off("click.AFmodelbox").on("click.AFmodelbox", "#luckysheet-modal-dialog-slider-alternateformat .modelbox", function () {
                        let n = $(this).index()
                            , t = $(this).parents(".cf").attr("id");
                        if (t == "luckysheet-alternateformat-modelList")
                            e.modelfocusIndex = n;
                        else if (t == "luckysheet-alternateformat-modelCustom") {
                            let l = e.FixedModelColor.length;
                            e.modelfocusIndex = n + l
                        }
                        e.modelboxOn(),
                            e.update()
                    }),
                    $(document).off("click.AFselectColor").on("click.AFselectColor", "#luckysheet-modal-dialog-slider-alternateformat .luckysheet-color-menu-button-indicator", function () {
                        let n = $(this).closest(".toningbox"), t, l;
                        $(this).find(".luckysheet-icon-img").hasClass("luckysheet-icon-text-color") ? (t = "fc",
                            l = n.find(".toningShow").data("fc")) : $(this).find(".luckysheet-icon-img").hasClass("luckysheet-icon-cell-color") && (t = "bc",
                                l = n.find(".toningShow").data("bc"));
                        let a;
                        n.hasClass("header") ? a = "0" : n.hasClass("ctOne") ? a = "1" : n.hasClass("ctTwo") ? a = "2" : n.hasClass("footer") && (a = "3"),
                            e.colorSelectDialog(l, t, a)
                    }),
                    $(document).off("click.AFselectColorConfirm").on("click.AFselectColorConfirm", "#luckysheet-alternateformat-colorSelect-dialog-confirm", function () {
                        let n = $(this).parents("#luckysheet-alternateformat-colorSelect-dialog")
                            , l = getLocale().alternatingColors;
                        $("#luckysheet-modal-dialog-mask").hide(),
                            n.hide();
                        let a = n.find(".currenColor span").attr("title"), o;
                        n.find(".luckysheet-modal-dialog-title-text").text() == l.selectionTextColor ? o = "fc" : n.find(".luckysheet-modal-dialog-title-text").text() == l.selectionCellColor && (o = "bc");
                        let s = n.find(".currenColor").attr("data-source");
                        s == "0" ? (o == "fc" && ($("#luckysheet-alternateformat-modelToning .header .toningShow").css("color", a),
                            $("#luckysheet-alternateformat-modelToning .header .toningShow").data("fc", a),
                            $("#luckysheet-alternateformat-modelToning .header .luckysheet-icon-text-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", a)),
                            o == "bc" && ($("#luckysheet-alternateformat-modelToning .header .toningShow").css("background-color", a),
                                $("#luckysheet-alternateformat-modelToning .header .toningShow").data("bc", a),
                                $("#luckysheet-alternateformat-modelToning .header .luckysheet-icon-cell-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", a))) : s == "1" ? (o == "fc" && ($("#luckysheet-alternateformat-modelToning .ctOne .toningShow").css("color", a),
                                    $("#luckysheet-alternateformat-modelToning .ctOne .toningShow").data("fc", a),
                                    $("#luckysheet-alternateformat-modelToning .ctOne .luckysheet-icon-text-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", a)),
                                    o == "bc" && ($("#luckysheet-alternateformat-modelToning .ctOne .toningShow").css("background-color", a),
                                        $("#luckysheet-alternateformat-modelToning .ctOne .toningShow").data("bc", a),
                                        $("#luckysheet-alternateformat-modelToning .ctOne .luckysheet-icon-cell-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", a))) : s == "2" ? (o == "fc" && ($("#luckysheet-alternateformat-modelToning .ctTwo .toningShow").css("color", a),
                                            $("#luckysheet-alternateformat-modelToning .ctTwo .toningShow").data("fc", a),
                                            $("#luckysheet-alternateformat-modelToning .ctTwo .luckysheet-icon-text-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", a)),
                                            o == "bc" && ($("#luckysheet-alternateformat-modelToning .ctTwo .toningShow").css("background-color", a),
                                                $("#luckysheet-alternateformat-modelToning .ctTwo .toningShow").data("bc", a),
                                                $("#luckysheet-alternateformat-modelToning .ctTwo .luckysheet-icon-cell-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", a))) : s == "3" && (o == "fc" && ($("#luckysheet-alternateformat-modelToning .footer .toningShow").css("color", a),
                                                    $("#luckysheet-alternateformat-modelToning .footer .toningShow").data("fc", a),
                                                    $("#luckysheet-alternateformat-modelToning .footer .luckysheet-icon-text-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", a)),
                                                    o == "bc" && ($("#luckysheet-alternateformat-modelToning .footer .toningShow").css("background-color", a),
                                                        $("#luckysheet-alternateformat-modelToning .footer .toningShow").data("bc", a),
                                                        $("#luckysheet-alternateformat-modelToning .footer .luckysheet-icon-cell-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", a)));
                        let u;
                        $("#luckysheet-alternateformat-rowHeader").is(":checked") ? u = !0 : u = !1;
                        let d;
                        $("#luckysheet-alternateformat-rowFooter").is(":checked") ? d = !0 : d = !1;
                        let f = e.modelfocusIndex, m = e.FixedModelColor.length, g, y;
                        if (f < m)
                            g = lsDeepCopyObject(e.getFormatByIndex());
                        else {
                            y = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
                            let v = y.luckysheet_alternateformat_save_modelCustom;
                            g = lsDeepCopyObject(v[f - m])
                        }
                        s == "0" ? o == "fc" ? g.head.fc = a : o == "bc" && (g.head.bc = a) : s == "1" ? o == "fc" ? g.one.fc = a : o == "bc" && (g.one.bc = a) : s == "2" ? o == "fc" ? g.two.fc = a : o == "bc" && (g.two.bc = a) : s == "3" && (o == "fc" && (g.foot.fc = a),
                            o == "bc" && (g.foot.bc = a)),
                            e.modelfocusIndex < m ? (e.addCustomModel(g),
                                e.modelfocusIndex = e.getIndexByFormat(g)) : (y.luckysheet_alternateformat_save_modelCustom[f - m] = g,
                                    server.allowUpdate && server.saveParam("all", store.currentSheetIndex, y.luckysheet_alternateformat_save_modelCustom, {
                                        k: "luckysheet_alternateformat_save_modelCustom"
                                    })),
                            e.getModelBox(u, d),
                            e.modelboxOn(),
                            e.update()
                    }),
                    $(document).off("click.AFremove").on("click.AFremove", "#luckysheet-alternateformat-remove", function () {
                        let n = $(this).data("index")
                            , l = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_alternateformat_save
                            , a = lsDeepCopyArray(l);
                        l.length > 1 ? l.splice(n, 1) : l = [];
                        let o = lsDeepCopyArray(l);
                        e.ref(a, o),
                            server.allowUpdate && server.saveParam("all", store.currentSheetIndex, l, {
                                k: "luckysheet_alternateformat_save"
                            }),
                            $("#luckysheet-modal-dialog-mask").hide(),
                            $("#luckysheet-modal-dialog-slider-alternateformat").hide(),
                            $t()
                    })
            },
            perfect: function () {
                let e = this
                    , n = lsDeepCopyObject(store.luckysheet_select_save[0])
                    , t = e.rangeIsExists(n)[1]
                    , l = lsDeepCopyObject(store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_alternateformat_save[t])
                    , a = l.cellrange;
                $("#luckysheet-alternateformat-range input").val(rangeToAddress(store.currentSheetIndex, {
                    row: a.row,
                    column: a.column
                }, store.currentSheetIndex)),
                    store.luckysheet_select_save = [{
                        row: a.row,
                        column: a.column
                    }],
                    showSelectionHighlight();
                let o = l.hasRowHeader
                    , s = l.hasRowFooter
                    , u = l.format;
                e.modelfocusIndex = e.getIndexByFormat(u),
                    e.modelfocusIndex == null && (e.addCustomModel(u),
                        e.modelfocusIndex = e.getIndexByFormat(u)),
                    e.checkboxChange(o, s),
                    e.modelboxOn(),
                    $("#luckysheet-alternateformat-remove").data("index", t)
            },
            checkboxChange: function (e, n) {
                e ? ($("#luckysheet-alternateformat-rowHeader").prop("checked", !0),
                    $("#luckysheet-alternateformat-modelToning .header").show()) : ($("#luckysheet-alternateformat-rowHeader").removeAttr("checked"),
                        $("#luckysheet-alternateformat-modelToning .header").hide()),
                    n ? ($("#luckysheet-alternateformat-rowFooter").prop("checked", !0),
                        $("#luckysheet-alternateformat-modelToning .footer").show()) : ($("#luckysheet-alternateformat-rowFooter").removeAttr("checked"),
                            $("#luckysheet-alternateformat-modelToning .footer").hide()),
                    this.getModelBox(e, n)
            },
            modelboxOn: function () {
                let e = this;
                $("#luckysheet-modal-dialog-slider-alternateformat .modelbox").removeClass("on");
                let n = e.modelfocusIndex
                    , t = e.FixedModelColor.length;
                n < t ? $("#luckysheet-alternateformat-modelList .modelbox").eq(n).addClass("on") : $("#luckysheet-alternateformat-modelCustom .modelbox").eq(n - t).addClass("on"),
                    e.modelToningColor()
            },
            modelToningColor: function () {
                let e = this.getFormatByIndex();
                $("#luckysheet-alternateformat-modelToning .header .toningShow").css({
                    color: e.head.fc,
                    "background-color": e.head.bc
                }),
                    $("#luckysheet-alternateformat-modelToning .header .toningShow").data("fc", e.head.fc).data("bc", e.head.bc),
                    $("#luckysheet-alternateformat-modelToning .header .luckysheet-icon-text-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", e.head.fc),
                    $("#luckysheet-alternateformat-modelToning .header .luckysheet-icon-cell-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", e.head.bc),
                    $("#luckysheet-alternateformat-modelToning .ctOne .toningShow").css({
                        color: e.one.fc,
                        "background-color": e.one.bc
                    }),
                    $("#luckysheet-alternateformat-modelToning .ctOne .toningShow").data("fc", e.one.fc).data("bc", e.one.bc),
                    $("#luckysheet-alternateformat-modelToning .ctOne .luckysheet-icon-text-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", e.one.fc),
                    $("#luckysheet-alternateformat-modelToning .ctOne .luckysheet-icon-cell-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", e.one.bc),
                    $("#luckysheet-alternateformat-modelToning .ctTwo .toningShow").css({
                        color: e.two.fc,
                        "background-color": e.two.bc
                    }),
                    $("#luckysheet-alternateformat-modelToning .ctTwo .toningShow").data("fc", e.two.fc).data("bc", e.two.bc),
                    $("#luckysheet-alternateformat-modelToning .ctTwo .luckysheet-icon-text-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", e.two.fc),
                    $("#luckysheet-alternateformat-modelToning .ctTwo .luckysheet-icon-cell-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", e.two.bc),
                    $("#luckysheet-alternateformat-modelToning .footer .toningShow").css({
                        color: e.foot.fc,
                        "background-color": e.foot.bc
                    }),
                    $("#luckysheet-alternateformat-modelToning .footer .toningShow").data("fc", e.foot.fc).data("bc", e.foot.bc),
                    $("#luckysheet-alternateformat-modelToning .footer .luckysheet-icon-text-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", e.foot.fc),
                    $("#luckysheet-alternateformat-modelToning .footer .luckysheet-icon-cell-color").parents(".luckysheet-color-menu-button-indicator").css("border-bottom-color", e.foot.bc)
            },
            addCustomModel: function (e) {
                let n = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
                n.luckysheet_alternateformat_save_modelCustom == null && (n.luckysheet_alternateformat_save_modelCustom = []),
                    n.luckysheet_alternateformat_save_modelCustom.push(e),
                    server.allowUpdate && server.saveParam("all", store.currentSheetIndex, n.luckysheet_alternateformat_save_modelCustom, {
                        k: "luckysheet_alternateformat_save_modelCustom"
                    })
            },
            colorSelectDialog: function (e, n, t) {
                $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-alternateformat-colorSelect-dialog").remove();
                let l = getLocale(), a = l.alternatingColors, o = l.button, s = l.toolbar, u;
                n == "fc" ? u = a.selectionTextColor : n == "bc" && (u = a.selectionCellColor),
                    $("body").append(xe(ft, {
                        id: "luckysheet-alternateformat-colorSelect-dialog",
                        addclass: "luckysheet-alternateformat-colorSelect-dialog",
                        title: u,
                        content: "<div class='currenColor' data-source='" + t + "'>" + a.currentColor + "\uFF1A<span title='" + e + "' style='background-color:" + e + "'></span></div><div class='colorshowbox'></div>",
                        botton: '<button id="luckysheet-alternateformat-colorSelect-dialog-confirm" class="btn btn-primary">' + o.confirm + '</button><button class="btn btn-default luckysheet-model-close-btn">' + o.cancel + "</button>",
                        style: "z-index:100003"
                    }));
                let d = $("#luckysheet-alternateformat-colorSelect-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                    , f = d.outerHeight()
                    , m = d.outerWidth()
                    , g = $(window).width()
                    , y = $(window).height()
                    , v = $(document).scrollLeft()
                    , k = $(document).scrollTop();
                $("#luckysheet-alternateformat-colorSelect-dialog").css({
                    left: (g + v - m) / 2,
                    top: (y + k - f) / 3
                }).show(),
                    $("#luckysheet-alternateformat-colorSelect-dialog").find(".colorshowbox").spectrum({
                        showPalette: !0,
                        showPaletteOnly: !0,
                        preferredFormat: "hex",
                        clickoutFiresChange: !1,
                        showInitial: !0,
                        showInput: !0,
                        flat: !0,
                        hideAfterPaletteSelect: !0,
                        showSelectionPalette: !0,
                        showButtons: !1,
                        maxPaletteSize: 8,
                        maxSelectionSize: 8,
                        color: e,
                        cancelText: o.cancel,
                        chooseText: s.confirmColor,
                        togglePaletteMoreText: s.customColor,
                        togglePaletteLessText: s.collapse,
                        togglePaletteOnly: !0,
                        clearText: s.clearText,
                        noColorSelectedText: s.noColorSelectedText,
                        localStorageKey: "spectrum.textcolor" + server.gridKey,
                        palette: [["#000", "#444", "#666", "#999", "#ccc", "#eee", "#f3f3f3", "#fff"], ["#f00", "#f90", "#ff0", "#0f0", "#0ff", "#00f", "#90f", "#f0f"], ["#f4cccc", "#fce5cd", "#fff2cc", "#d9ead3", "#d0e0e3", "#cfe2f3", "#d9d2e9", "#ead1dc"], ["#ea9999", "#f9cb9c", "#ffe599", "#b6d7a8", "#a2c4c9", "#9fc5e8", "#b4a7d6", "#d5a6bd"], ["#e06666", "#f6b26b", "#ffd966", "#93c47d", "#76a5af", "#6fa8dc", "#8e7cc3", "#c27ba0"], ["#c00", "#e69138", "#f1c232", "#6aa84f", "#45818e", "#3d85c6", "#674ea7", "#a64d79"], ["#900", "#b45f06", "#bf9000", "#38761d", "#134f5c", "#0b5394", "#351c75", "#741b47"], ["#600", "#783f04", "#7f6000", "#274e13", "#0c343d", "#073763", "#20124d", "#4c1130"]],
                        move: function (b) {
                            b != null ? b = b.toHexString() : b = "#000",
                                $("#luckysheet-alternateformat-colorSelect-dialog .currenColor span").css("background-color", b).attr("title", b)
                        }
                    })
            },
            rangeDialog: function (e) {
                $("#luckysheet-modal-dialog-mask").hide(),
                    $("#luckysheet-alternateformat-rangeDialog").remove();
                let n = getLocale()
                    , t = n.alternatingColors
                    , l = n.button;
                $("body").append(xe(ft, {
                    id: "luckysheet-alternateformat-rangeDialog",
                    addclass: "luckysheet-alternateformat-rangeDialog",
                    title: t.selectRange,
                    content: '<input readonly="readonly" placeholder="' + t.tipSelectRange + '" value="' + e + '"/>',
                    botton: '<button id="luckysheet-alternateformat-rangeDialog-confirm" class="btn btn-primary">' + l.confirm + '</button><button id="luckysheet-alternateformat-rangeDialog-close" class="btn btn-default">' + l.cancel + "</button>",
                    style: "z-index:100003"
                }));
                let a = $("#luckysheet-alternateformat-rangeDialog").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                    , o = a.outerHeight()
                    , s = a.outerWidth()
                    , u = $(window).width()
                    , d = $(window).height()
                    , f = $(document).scrollLeft()
                    , m = $(document).scrollTop();
                $("#luckysheet-alternateformat-rangeDialog").css({
                    left: (u + f - s) / 2,
                    top: (d + m - o) / 3
                }).show()
            },
            rangeIsExists: function (e, n) {
                let t = this
                    , l = !1
                    , a = null
                    , o = lsDeepCopyArray(store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_alternateformat_save);
                if (n != null && n != null && (o.length > 1 ? o.splice(n, 1) : o = []),
                    o.length > 0) {
                    let s = [];
                    for (let d = 0; d < o.length; d++) {
                        let f = {
                            index: d,
                            map: t.getRangeMap(o[d].cellrange.row, o[d].cellrange.column)
                        };
                        s.push(f)
                    }
                    let u = t.getRangeMap(e.row, e.column);
                    for (let d in u) {
                        if (l)
                            break;
                        for (let f = 0; f < s.length; f++)
                            if (d in s[f].map) {
                                l = !0,
                                    a = s[f].index;
                                break
                            }
                    }
                }
                return [l, a]
            },
            getRangeMap: function (e, n) {
                let t = {}
                    , l = e[0]
                    , a = e[1]
                    , o = n[0]
                    , s = n[1];
                for (let u = l; u <= a; u++)
                    for (let d = o; d <= s; d++)
                        t[u + "_" + d] = 0;
                return t
            },
            getIndexByFormat: function (e) {
                let n = this
                    , t = null
                    , l = n.FixedModelColor;
                for (let o = 0; o < l.length; o++) {
                    let s = l[o];
                    if (e.head.fc == s.head.fc && e.head.bc == s.head.bc && e.one.fc == s.one.fc && e.one.bc == s.one.bc && e.two.fc == s.two.fc && e.two.bc == s.two.bc && e.foot.fc == s.foot.fc && e.foot.bc == s.foot.bc) {
                        t = o;
                        break
                    }
                }
                let a = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_alternateformat_save_modelCustom;
                if (a != null && a.length > 0)
                    for (let o = 0; o < a.length; o++) {
                        let s = a[o];
                        if (e.head.fc == s.head.fc && e.head.bc == s.head.bc && e.one.fc == s.one.fc && e.one.bc == s.one.bc && e.two.fc == s.two.fc && e.two.bc == s.two.bc && e.foot.fc == s.foot.fc && e.foot.bc == s.foot.bc) {
                            t = l.length + o;
                            break
                        }
                    }
                return t
            },
            getFormatByIndex: function () {
                let e = this
                    , n = e.modelfocusIndex
                    , t = e.FixedModelColor.length
                    , l = {};
                return n < t ? l = e.FixedModelColor[n] : l = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_alternateformat_save_modelCustom[n - t],
                    l
            },
            new: function (e) {
                let n = this
                    , t = n.getFormatByIndex()
                    , a = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_alternateformat_save;
                a == null && (a = []);
                let o = lsDeepCopyArray(a)
                    , s = {
                        cellrange: {
                            row: e.row,
                            column: e.column
                        },
                        format: t,
                        hasRowHeader: !0,
                        hasRowFooter: !1
                    };
                a.push(s);
                let u = lsDeepCopyArray(a);
                n.ref(o, u),
                    server.allowUpdate && server.saveParam("all", store.currentSheetIndex, a, {
                        k: "luckysheet_alternateformat_save"
                    })
            },
            update: function () {
                let e = this
                    , t = getLocale().alternatingColors
                    , l = $("#luckysheet-alternateformat-remove").data("index")
                    , a = $("#luckysheet-modal-dialog-slider-alternateformat #luckysheet-alternateformat-range input").val().trim();
                if (!formula.iscelldata(a)) {
                    de() ? alert(t.errorNoRange) : tooltip.info(t.errorNoRange, "");
                    return
                }
                let o = formula.getcellrange(a);
                if (e.rangeIsExists(o, l)[0]) {
                    de() ? alert(t.errorExistColors) : tooltip.info(t.errorExistColors, "");
                    return
                }
                let u;
                $("#luckysheet-modal-dialog-slider-alternateformat #luckysheet-alternateformat-rowHeader").is(":checked") ? u = !0 : u = !1;
                let d;
                $("#luckysheet-modal-dialog-slider-alternateformat #luckysheet-alternateformat-rowFooter").is(":checked") ? d = !0 : d = !1;
                let f = e.getFormatByIndex()
                    , g = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_alternateformat_save;
                g == null && (g = []);
                let y = lsDeepCopyArray(g)
                    , v = {
                        cellrange: {
                            row: o.row,
                            column: o.column
                        },
                        format: f,
                        hasRowHeader: u,
                        hasRowFooter: d
                    };
                g[l] = v;
                let k = lsDeepCopyArray(g);
                e.ref(y, k),
                    server.allowUpdate && server.saveParam("all", store.currentSheetIndex, g, {
                        k: "luckysheet_alternateformat_save"
                    })
            },
            checksAF: function (e, n, t) {
                return e + "_" + n in t ? t[e + "_" + n] : null
            },
            getComputeMap: function () {
                let n = store.luckysheetfile[sheetPosition(store.currentSheetIndex)].luckysheet_alternateformat_save;
                return this.compute(n)
            },
            compute: function (e) {
                let n = {};
                if (e != null && e.length > 0)
                    for (let t = 0; t < e.length; t++) {
                        let l = e[t].cellrange
                            , a = e[t].format
                            , o = e[t].hasRowHeader
                            , s = e[t].hasRowFooter
                            , u = l.row[0]
                            , d = l.row[1]
                            , f = l.column[0]
                            , m = l.column[1];
                        if (o && s) {
                            for (let g = f; g <= m; g++)
                                n[u + "_" + g] = [a.head.fc, a.head.bc];
                            if (d - u > 1)
                                for (let g = u + 1; g < d; g++) {
                                    let y, v;
                                    (g - u) % 2 != 0 ? (y = a.one.fc,
                                        v = a.one.bc) : (y = a.two.fc,
                                            v = a.two.bc);
                                    for (let k = f; k <= m; k++)
                                        n[g + "_" + k] = [y, v]
                                }
                            if (d > u)
                                for (let g = f; g <= m; g++)
                                    n[d + "_" + g] = [a.foot.fc, a.foot.bc]
                        } else if (o) {
                            for (let g = f; g <= m; g++)
                                n[u + "_" + g] = [a.head.fc, a.head.bc];
                            if (d > u)
                                for (let g = u + 1; g <= d; g++) {
                                    let y, v;
                                    (g - u) % 2 != 0 ? (y = a.one.fc,
                                        v = a.one.bc) : (y = a.two.fc,
                                            v = a.two.bc);
                                    for (let k = f; k <= m; k++)
                                        n[g + "_" + k] = [y, v]
                                }
                        } else if (s) {
                            if (d > u)
                                for (let g = u; g < d; g++) {
                                    let y, v;
                                    (g - u) % 2 == 0 ? (y = a.one.fc,
                                        v = a.one.bc) : (y = a.two.fc,
                                            v = a.two.bc);
                                    for (let k = f; k <= m; k++)
                                        n[g + "_" + k] = [y, v]
                                }
                            for (let g = f; g <= m; g++)
                                n[d + "_" + g] = [a.foot.fc, a.foot.bc]
                        } else
                            for (let g = u; g <= d; g++) {
                                let y, v;
                                (g - u) % 2 == 0 ? (y = a.one.fc,
                                    v = a.one.bc) : (y = a.two.fc,
                                        v = a.two.bc);
                                for (let k = f; k <= m; k++)
                                    n[g + "_" + k] = [y, v]
                            }
                    }
                return n
            },
            ref: function (e, n) {
                if (store.clearjfundo) {
                    store.jfundo.length = 0;
                    let l = {};
                    l.type = "updateAF",
                        l.sheetIndex = store.currentSheetIndex,
                        l.data = {
                            historyRules: e,
                            currentRules: n
                        },
                        store.jfredo.push(l)
                }
                let t = sheetPosition(store.currentSheetIndex);
                store.luckysheetfile[t].luckysheet_alternateformat_save = n,
                    setTimeout(function () {
                        redrawGrid()
                    }, 1)
            }
        },
            Zt = J2
    }
    );

export { Na, Zt };
