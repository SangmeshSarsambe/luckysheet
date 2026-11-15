import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { ft, jt } from "./012-jt.js";
import { Kt, editor } from "./026-Kt.flowdata-control.js";
import { Oe, Yt } from "./030-Yt.js";
import { setCellValue, fr } from "./039-fr.js";
import { Gt, refreshGrid } from "./063-Gt.refresh-undo.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { Xt, showSelectionHighlight } from "./093-Xt.js";
import { ht, xe } from "./099-ht.js";

    var Ry, eu, dm = lazyInit(() => {
        ht();
        jt();
        Xt();
        el();
        Kt();
        fr();
        Yt();
        Gt();
        Ze();
        vt();
        Ry = {
            createDialog: function () {
                let e = this
                    , n = getLocale()
                    , t = n.splitText
                    , l = n.punctuation
                    , a = n.button;
                $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-splitColumn-dialog").remove();
                let o = '<div class="box"><div class="boxTitle">' + t.splitDelimiters + '</div><div class="boxMain"><div style="height: 22px;line-height: 22px;"><input id="splitColumn_type_01" type="checkbox"/><label for="splitColumn_type_01">' + l.tab + '</label></div><div style="height: 22px;line-height: 22px;"><input id="splitColumn_type_02" type="checkbox"/><label for="splitColumn_type_02">' + l.semicolon + '</label></div><div style="height: 22px;line-height: 22px;"><input id="splitColumn_type_03" type="checkbox"/><label for="splitColumn_type_03">' + l.comma + '</label></div><div style="height: 22px;line-height: 22px;"><input id="splitColumn_type_04" type="checkbox"/><label for="splitColumn_type_04">' + l.space + '</label></div><div style="height: 22px;line-height: 22px;"><input id="splitColumn_type_05" type="checkbox"/><label for="splitColumn_type_05">' + t.splitOther + '</label><input type="text" class="formulaInputFocus" maxlength="1"/></div></div><div style="height: 22px;line-height: 22px;"><input id="splitColumn_type_06" type="checkbox"/><label for="splitColumn_type_06">' + t.splitContinueSymbol + '</label></div><div class="boxTitle" style="margin-top: 10px;">' + t.splitDataPreview + '</div><div class="boxMain" id="splitColumnData"></div></div>';
                $("body").append(xe(ft, {
                    id: "luckysheet-splitColumn-dialog",
                    addclass: "luckysheet-splitColumn-dialog",
                    title: t.splitTextTitle,
                    content: o,
                    botton: '<button id="luckysheet-splitColumn-dialog-confirm" class="btn btn-primary">' + a.confirm + '</button><button class="btn btn-default luckysheet-model-close-btn">' + a.cancel + "</button>",
                    style: "z-index:100003"
                }));
                let s = $("#luckysheet-splitColumn-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 400).end()
                    , u = s.outerHeight()
                    , d = s.outerWidth()
                    , f = $(window).width()
                    , m = $(window).height()
                    , g = $(document).scrollLeft()
                    , y = $(document).scrollTop();
                $("#luckysheet-splitColumn-dialog").css({
                    left: (f + g - d) / 2,
                    top: (m + y - u) / 3
                }).show();
                let v = e.getDataArr();
                e.dataPreview(v)
            },
            init: function () {
                let e = this
                    , t = getLocale().splitText;
                $(document).off("change.SPCinpcheckbox").on("change.SPCcheckbox", "#luckysheet-splitColumn-dialog .box input[type='checkbox']", function () {
                    let l = e.getRegStr()
                        , a = e.getDataArr(l);
                    e.dataPreview(a)
                }),
                    $(document).off("keyup.SPCinptext").on("keyup.SPCinptext", "#luckysheet-splitColumn-dialog .box input[type='text']", function () {
                        if ($(this).siblings("input[type='checkbox']").is(":checked")) {
                            let l = e.getRegStr()
                                , a = e.getDataArr(l);
                            e.dataPreview(a)
                        }
                    }),
                    $(document).off("click.SPCconfirm").on("click.SPCconfirm", "#luckysheet-splitColumn-dialog #luckysheet-splitColumn-dialog-confirm", function () {
                        $("#luckysheet-modal-dialog-mask").hide(),
                            $("#luckysheet-splitColumn-dialog").hide();
                        let l = e.getRegStr()
                            , a = e.getDataArr(l)
                            , o = store.luckysheet_select_save[0].row[0]
                            , s = store.luckysheet_select_save[0].column[0];
                        if (a[0].length == 1)
                            return;
                        let u = !1;
                        for (let d = 0; d < a.length; d++)
                            for (let f = 1; f < a[0].length; f++) {
                                let m = store.flowdata[o + d][s + f];
                                if (m != null && m.v != null) {
                                    u = !0;
                                    break
                                }
                            }
                        if (u) {
                            let d = function () {
                                e.update(o, s, a)
                            };
                            tooltip.confirm("", t.splitConfirmToExe, d)
                        } else
                            e.update(o, s, a)
                    })
            },
            update: function (e, n, t) {
                let l = editor.deepCopyFlowData(store.flowdata);
                for (let u = 0; u < t.length; u++)
                    for (let d = 0; d < t[0].length; d++) {
                        let f = t[u][d];
                        setCellValue(e + u, n + d, l, f)
                    }
                let a = store.luckysheet_select_save[0].row[0]
                    , o = store.luckysheet_select_save[0].column[0]
                    , s = [{
                        row: [a, a + t.length - 1],
                        column: [o, o + t[0].length - 1]
                    }];
                refreshGrid(l, s),
                    showSelectionHighlight()
            },
            dataPreview: function (e) {
                $("#luckysheet-splitColumn-dialog #splitColumnData").empty();
                let n = "";
                for (let l = 0; l < e.length; l++) {
                    let a = "";
                    for (let o = 0; o < e[0].length; o++)
                        a += "<td>" + e[l][o] + "</td>";
                    n += "<tr>" + a + "</tr>"
                }
                let t = "<table>" + n + "</table>";
                $("#luckysheet-splitColumn-dialog #splitColumnData").append(t)
            },
            getRegStr: function () {
                let e = ""
                    , n = 0;
                return $("#luckysheet-splitColumn-dialog .box input[type='checkbox']:checked").each(function (t, l) {
                    let a = $(l).attr("id");
                    if (a == "splitColumn_type_01")
                        e += "\\t",
                            n++;
                    else if (a == "splitColumn_type_02")
                        n > 0 && (e += "|"),
                            e += ";",
                            n++;
                    else if (a == "splitColumn_type_03")
                        n > 0 && (e += "|"),
                            e += ",",
                            n++;
                    else if (a == "splitColumn_type_04")
                        n > 0 && (e += "|"),
                            e += "\\s",
                            n++;
                    else if (a == "splitColumn_type_05") {
                        let o = $(l).siblings("input[type='text']").val().trim();
                        o != "" && (n > 0 && (e += "|"),
                            e += o)
                    } else
                        a == "splitColumn_type_06" && (e = "[" + e + "]+")
                }),
                    e
            },
            getDataArr: function (e) {
                let n = this
                    , t = []
                    , l = store.luckysheet_select_save[0].row[0]
                    , a = store.luckysheet_select_save[0].row[1]
                    , o = store.luckysheet_select_save[0].column[0];
                if (e != null && e != "") {
                    let s = new RegExp(e, "g")
                        , u = [];
                    for (let m = l; m <= a; m++) {
                        let g = [], y = store.flowdata[m][o], v;
                        y != null && y.m != null ? v = y.m : v = Oe(m, o, store.flowdata),
                            v == null && (v = ""),
                            g = v.toString().split(s),
                            u.push(g)
                    }
                    let d = u.length
                        , f = 0;
                    for (let m = 0; m < d; m++)
                        u[m].length > f && (f = u[m].length);
                    t = n.getNullData(d, f);
                    for (let m = 0; m < t.length; m++)
                        for (let g = 0; g < t[0].length; g++)
                            u[m][g] != null && (t[m][g] = u[m][g])
                } else
                    for (let s = l; s <= a; s++) {
                        let u = [], d = store.flowdata[s][o], f;
                        d != null && d.m != null ? f = d.m : f = Oe(s, o, store.flowdata),
                            f == null && (f = ""),
                            u.push(f),
                            t.push(u)
                    }
                return t
            },
            getNullData: function (e, n) {
                let t = [];
                for (let l = 0; l < e; l++) {
                    let a = [];
                    for (let o = 0; o < n; o++)
                        a.push("");
                    t.push(a)
                }
                return t
            }
        },
            eu = Ry
    }
    );

export { dm, eu };
