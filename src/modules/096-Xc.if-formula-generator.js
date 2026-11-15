import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { ft, jt } from "./012-jt.js";
import { Kt, editor } from "./026-Kt.flowdata-control.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Rl, ga } from "./089-ga.js";
import { ht, xe } from "./099-ht.js";

    var _y, Ja, Xc = lazyInit(() => {
        Ht();
        Kt();
        ga();
        jt();
        ht();
        Ze();
        vt();
        _y = {
            singleRangeFocus: !1,
            init: function () {
                let e = this
                    , n = getLocale()
                    , t = n.formula
                    , l = n.button;
                $(document).off("focus.IFcompareValue").on("focus.IFcompareValue", "#luckysheet-ifFormulaGenerator-dialog #compareValue", function () {
                    $("#luckysheet-modal-dialog-mask").hide(),
                        e.singleRangeFocus = !0
                }),
                    $(document).off("click.IFsingRange").on("click.IFsingRange", "#luckysheet-ifFormulaGenerator-dialog .singRange", function () {
                        let a = $("#luckysheet-ifFormulaGenerator-dialog #compareValue").val().trim();
                        formula.iscelldata(a) ? e.singleRangeDialog(a) : e.singleRangeDialog()
                    }),
                    $(document).off("click.IFsingRangeConfirm").on("click.IFsingRangeConfirm", "#luckysheet-ifFormulaGenerator-singleRange-confirm", function () {
                        $("#luckysheet-formula-functionrange-select").hide(),
                            $("#luckysheet-ifFormulaGenerator-singleRange-dialog").hide(),
                            $("#luckysheet-modal-dialog-mask").show(),
                            $("#luckysheet-ifFormulaGenerator-dialog").show();
                        let a = $(this).parents("#luckysheet-ifFormulaGenerator-singleRange-dialog").find("input").val().trim();
                        $("#luckysheet-ifFormulaGenerator-dialog #compareValue").val(a),
                            e.singleRangeFocus = !1
                    }),
                    $(document).off("click.IFsingRangeCancel").on("click.IFsingRangeCancel", "#luckysheet-ifFormulaGenerator-singleRange-cancel", function () {
                        $("#luckysheet-formula-functionrange-select").hide(),
                            $("#luckysheet-ifFormulaGenerator-singleRange-dialog").hide(),
                            $("#luckysheet-modal-dialog-mask").show(),
                            $("#luckysheet-ifFormulaGenerator-dialog").show(),
                            e.singleRangeFocus = !1
                    }),
                    $(document).off("click.IFsingRangeClose").on("click.IFsingRangeClose", "#luckysheet-ifFormulaGenerator-singleRange-dialog .luckysheet-modal-dialog-title-close", function () {
                        $("#luckysheet-formula-functionrange-select").hide(),
                            $("#luckysheet-modal-dialog-mask").show(),
                            $("#luckysheet-ifFormulaGenerator-dialog").show(),
                            e.singleRangeFocus = !1
                    }),
                    $(document).off("click.IFmultiRange").on("click.IFmultiRange", "#luckysheet-ifFormulaGenerator-dialog .multiRange", function () {
                        e.multiRangeDialog(),
                            e.singleRangeFocus = !1
                    }),
                    $(document).off("click.IFmultiRangeConfirm").on("click.IFmultiRangeConfirm", "#luckysheet-ifFormulaGenerator-multiRange-confirm", function () {
                        $("#luckysheet-formula-functionrange-select").hide(),
                            $("#luckysheet-row-count-show").hide(),
                            $("#luckysheet-column-count-show").hide(),
                            $("#luckysheet-ifFormulaGenerator-multiRange-dialog").hide(),
                            $("#luckysheet-modal-dialog-mask").show(),
                            $("#luckysheet-ifFormulaGenerator-dialog").show();
                        let a = $(this).parents("#luckysheet-ifFormulaGenerator-multiRange-dialog").find("input").val().trim()
                            , o = formula.getcellrange(a)
                            , s = o.row[0]
                            , u = o.row[1]
                            , d = o.column[0]
                            , f = o.column[1]
                            , m = editor.deepCopyFlowData(store.flowdata)
                            , g = [];
                        for (let k = s; k <= u; k++)
                            for (let b = d; b <= f; b++)
                                m[k] != null && m[k][b] != null && m[k][b].ct != null && m[k][b].ct.t == "n" && g.push(m[k][b].v);
                        for (let k = 0; k < g.length; k++)
                            for (let b = 0; b < g.length - 1 - k; b++)
                                if (g[b] < g[b + 1]) {
                                    let w = g[b];
                                    g[b] = g[b + 1],
                                        g[b + 1] = w
                                }
                        let y = g[0]
                            , v = g[g.length - 1];
                        $("#luckysheet-ifFormulaGenerator-dialog #smallRange").val(v),
                            $("#luckysheet-ifFormulaGenerator-dialog #largeRange").val(y)
                    }),
                    $(document).off("click.IFmultiRangeCancel").on("click.IFmultiRangeCancel", "#luckysheet-ifFormulaGenerator-multiRange-cancel", function () {
                        $("#luckysheet-formula-functionrange-select").hide(),
                            $("#luckysheet-row-count-show").hide(),
                            $("#luckysheet-column-count-show").hide(),
                            $("#luckysheet-ifFormulaGenerator-multiRange-dialog").hide(),
                            $("#luckysheet-modal-dialog-mask").show(),
                            $("#luckysheet-ifFormulaGenerator-dialog").show()
                    }),
                    $(document).off("click.IFmultiRangeClose").on("click.IFmultiRangeClose", "#luckysheet-ifFormulaGenerator-multiRange-dialog .luckysheet-modal-dialog-title-close", function () {
                        $("#luckysheet-formula-functionrange-select").hide(),
                            $("#luckysheet-row-count-show").hide(),
                            $("#luckysheet-column-count-show").hide(),
                            $("#luckysheet-modal-dialog-mask").show(),
                            $("#luckysheet-ifFormulaGenerator-dialog").show()
                    }),
                    $(document).on("change", "#DivisionMethod", function () {
                        $(this).find("option:selected").val() == "2" ? $("#DivisionMethodVal").hide() : $("#DivisionMethodVal").show(),
                            $("#luckysheet-ifFormulaGenerator-dialog .ifList").empty()
                    }),
                    $(document).off("click.IFcreateBtn").on("click.IFcreateBtn", "#luckysheet-ifFormulaGenerator-dialog #createBtn", function () {
                        let a = $(this).parents("#luckysheet-ifFormulaGenerator-dialog").find("#compareValue").val().trim();
                        if (a == "") {
                            e.info(t.ifGenTipNotNullValue);
                            return
                        }
                        let o = $(this).parents("#luckysheet-ifFormulaGenerator-dialog").find("#DivisionMethod option:selected").val();
                        if (o == "2") {
                            let s = '<div class="item"><input type="number" class="smallNum formulaInputFocus"/><select class="operator"><option value="0"> <= </option><option value="1"> < </option></select><span class="compareValue">' + a + '</span><select class="operator2"><option value="0"> <= </option><option value="1" selected="selected"> < </option></select><input type="number" class="largeNum formulaInputFocus"/><span>' + t.ifGenTipLableTitile + '\uFF1A</span><input type="text" class="markText formulaInputFocus" value=""><i class="fa fa-remove" aria-hidden="true"></i></div>';
                            $("#luckysheet-ifFormulaGenerator-dialog .ifList").append(s)
                        } else {
                            let s = $(this).parents("#luckysheet-ifFormulaGenerator-dialog").find("#smallRange").val().trim()
                                , u = $(this).parents("#luckysheet-ifFormulaGenerator-dialog").find("#largeRange").val().trim()
                                , d = $(this).parents("#luckysheet-ifFormulaGenerator-dialog").find("#DivisionMethodVal").val().trim();
                            if (s == "" || u == "") {
                                e.info(t.ifGenTipRangeNotforNull);
                                return
                            } else if (d == "") {
                                e.info(t.ifGenTipCutValueNotforNull);
                                return
                            }
                            e.getIfList(a, s, u, o, d)
                        }
                    }),
                    $(document).on("click", "#luckysheet-ifFormulaGenerator-dialog .item .fa-remove", function () {
                        $(this).parents(".item").remove()
                    }),
                    $(document).off("click.IFconfirmBtn").on("click.IFconfirmBtn", "#luckysheet-ifFormulaGenerator-dialog-confirm", function () {
                        let a = $(this).parents("#luckysheet-ifFormulaGenerator-dialog").find(".ifList .item")
                            , o = "";
                        if ($(a.toArray().reverse()).each(function (f, m) {
                            let g = $(m).find(".smallNum").val().trim()
                                , y = $(m).find(".largeNum").val().trim()
                                , v = $(m).find(".operator option:selected").val()
                                , k = $(m).find(".operator2 option:selected").val()
                                , b = $(m).find(".compareValue").text()
                                , w = $(m).find(".markText").val().trim();
                            if (w == "" && (w = t.ifGenTipLableTitile + (f + 1)),
                                g == "" && y == "")
                                return !0;
                            let x;
                            v == "0" ? x = b + ">=" + g : x = b + ">" + g;
                            let C;
                            k == "0" ? C = b + "<=" + y : C = b + "<" + y;
                            let S;
                            f == 0 && y == "" ? S = x : f == a.length - 1 && g == "" ? S = C : S = "and(" + x + "," + C + ")",
                                f == 0 ? o = "if(" + S + ',"' + w + '")' : o = "if(" + S + ',"' + w + '",' + o + ")"
                        }),
                            o.length == 0) {
                            e.info(t.ifGenTipNotGenCondition);
                            return
                        }
                        $("#luckysheet-modal-dialog-mask").hide(),
                            $("#luckysheet-ifFormulaGenerator-dialog").hide();
                        let s = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                            , u = s.row_focus
                            , d = s.column_focus;
                        Rl(u, d, store.flowdata),
                            $("#luckysheet-rich-text-editor").html("=" + o),
                            $("#luckysheet-functionbox-cell").html($("#luckysheet-rich-text-editor").html()),
                            $("#luckysheet-wa-functionbox-confirm").click()
                    }),
                    $(document).on("click", "#luckysheet-ifFormulaGenerator-info .luckysheet-model-close-btn", function () {
                        $("#luckysheet-modal-dialog-mask").show()
                    }),
                    $(document).on("click", "#luckysheet-ifFormulaGenerator-info .luckysheet-modal-dialog-title-close", function () {
                        $("#luckysheet-modal-dialog-mask").show()
                    })
            },
            ifFormulaDialog: function (e) {
                let n = this
                    , t = getLocale()
                    , l = t.formula
                    , a = t.button;
                $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-ifFormulaGenerator-dialog").remove();
                let o = ""
                    , s = "";
                if (e) {
                    let b = e.split("if(");
                    for (let w = 1; w < b.length; w++) {
                        let C = b[w].replace("and(", "").replace(/\)/g, "").replace(/\"/g, "").split(",");
                        C = n.clearArr(C),
                            o = n.splitTxt(C[0])[0];
                        let S, _, T;
                        C.length == 3 ? (S = n.splitTxt(C[0])[1],
                            _ = n.splitTxt(C[1])[2],
                            T = C[2]) : (S = n.splitTxt(C[0])[1],
                                _ = n.splitTxt(C[0])[2],
                                T = C[1]),
                            s += '<div class="item"><input type="number" class="smallNum formulaInputFocus" value="' + S + '"/><select class="operator"><option value="0"> <= </option><option value="1"> < </option></select><span class="compareValue">' + o + '</span><select class="operator2"><option value="0"> <= </option><option value="1" selected="selected"> < </option></select><input type="number" class="largeNum formulaInputFocus" value="' + _ + '"/><span>' + l.ifGenTipLableTitile + '\uFF1A</span><input type="text" class="markText formulaInputFocus" value="' + T + '"><i class="fa fa-remove" aria-hidden="true"></i></div>'
                    }
                }
                let u = '<div class="ifAttr"><div class="attrBox"><label for="compareValue"> ' + l.ifGenCompareValueTitle + ' </label><div class="inpBox"><input id="compareValue" class="formulaInputFocus" value="' + o + '"/><i class="singRange fa fa-table" aria-hidden="true" title="' + l.ifGenSelectCellTitle + '"></i></div></div><div class="attrBox"><label for="smallRange"> ' + l.ifGenRangeTitle + ' </label><input type="number" id="smallRange" class="formulaInputFocus"/><span class="text"> ' + l.ifGenRangeTo + ' </span><input type="number" id="largeRange" class="formulaInputFocus"/><div id="rangeAssess"><span> ' + l.ifGenRangeEvaluate + ' </span><i class="multiRange fa fa-table" aria-hidden="true" title="' + l.ifGenSelectRangeTitle + '"></i></div></div><div class="attrBox"><label for="DivisionMethod"> ' + l.ifGenCutWay + ' </label><select id="DivisionMethod"><option value="0"> ' + l.ifGenCutSame + ' </option><option value="1"> ' + l.ifGenCutNpiece + ' </option><option value="2"> ' + l.ifGenCutCustom + ' </option></select><input id="DivisionMethodVal" class="formulaInputFocus"/><div id="createBtn"> ' + l.ifGenCutSame + ' </div></div></div><div class="ifList">' + s + "</div>";
                $("body").append(xe(ft, {
                    id: "luckysheet-ifFormulaGenerator-dialog",
                    addclass: "luckysheet-ifFormulaGenerator-dialog",
                    title: l.ifGenerate,
                    content: u,
                    botton: '<button id="luckysheet-ifFormulaGenerator-dialog-confirm" class="btn btn-primary">' + a.confirm + '</button><button class="btn btn-default luckysheet-model-close-btn">' + a.cancel + "</button>",
                    style: "z-index:100003"
                }));
                let d = $("#luckysheet-ifFormulaGenerator-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 590).end()
                    , f = d.outerHeight()
                    , m = d.outerWidth()
                    , g = $(window).width()
                    , y = $(window).height()
                    , v = $(document).scrollLeft()
                    , k = $(document).scrollTop();
                $("#luckysheet-ifFormulaGenerator-dialog").css({
                    left: (g + v - m) / 2,
                    top: (y + k - f) / 3
                }).show()
            },
            clearArr: function (e) {
                for (let n = 0; n < e.length; n++)
                    (e[n] == "" || e[n] == null || e[n] == null) && e.splice(n, 1);
                return e
            },
            splitTxt: function (e) {
                let n, t, l;
                if (e.indexOf(">=") != -1)
                    return n = e.split(">=")[0],
                        t = e.split(">=")[1],
                        [n, t, l];
                if (e.indexOf(">") != -1)
                    return n = e.split(">")[0],
                        t = e.split(">")[1],
                        [n, t, l];
                if (e.indexOf("<=") != -1)
                    return n = e.split("<=")[0],
                        l = e.split("<=")[1],
                        [n, t, l];
                if (e.indexOf("<") != -1)
                    return n = e.split("<")[0],
                        l = e.split("<")[1],
                        [n, t, l]
            },
            singleRangeDialog: function (e) {
                $("#luckysheet-modal-dialog-mask").hide(),
                    $("#luckysheet-ifFormulaGenerator-dialog").hide(),
                    $("#luckysheet-ifFormulaGenerator-singleRange-dialog").remove();
                let n = getLocale()
                    , t = n.formula
                    , l = n.button;
                e == null && (e = ""),
                    $("body").append(xe(ft, {
                        id: "luckysheet-ifFormulaGenerator-singleRange-dialog",
                        addclass: "luckysheet-ifFormulaGenerator-singleRange-dialog",
                        title: t.ifGenTipSelectCell,
                        content: '<input readonly="readonly" placeholder="' + t.ifGenTipSelectCellPlace + '" value="' + e + '">',
                        botton: '<button id="luckysheet-ifFormulaGenerator-singleRange-confirm" class="btn btn-primary">' + l.confirm + '</button><button id="luckysheet-ifFormulaGenerator-singleRange-cancel" class="btn btn-default">' + l.cancel + "</button>",
                        style: "z-index:100003"
                    }));
                let a = $("#luckysheet-ifFormulaGenerator-singleRange-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 400).end()
                    , o = a.outerHeight()
                    , s = a.outerWidth()
                    , u = $(window).width()
                    , d = $(window).height()
                    , f = $(document).scrollLeft()
                    , m = $(document).scrollTop();
                $("#luckysheet-ifFormulaGenerator-singleRange-dialog").css({
                    left: (u + f - s) / 2,
                    top: (d + m - o) / 3
                }).show()
            },
            multiRangeDialog: function () {
                $("#luckysheet-modal-dialog-mask").hide(),
                    $("#luckysheet-ifFormulaGenerator-dialog").hide(),
                    $("#luckysheet-ifFormulaGenerator-multiRange-dialog").remove();
                let e = getLocale()
                    , n = e.formula
                    , t = e.button;
                $("body").append(xe(ft, {
                    id: "luckysheet-ifFormulaGenerator-multiRange-dialog",
                    addclass: "luckysheet-ifFormulaGenerator-multiRange-dialog",
                    title: n.ifGenTipSelectRange,
                    content: '<input readonly="readonly" placeholder="' + n.ifGenTipSelectRangePlace + '" value="">',
                    botton: '<button id="luckysheet-ifFormulaGenerator-multiRange-confirm" class="btn btn-primary">' + t.confirm + '</button><button id="luckysheet-ifFormulaGenerator-multiRange-cancel" class="btn btn-default">' + t.cancel + "</button>",
                    style: "z-index:100003"
                }));
                let l = $("#luckysheet-ifFormulaGenerator-multiRange-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 400).end()
                    , a = l.outerHeight()
                    , o = l.outerWidth()
                    , s = $(window).width()
                    , u = $(window).height()
                    , d = $(document).scrollLeft()
                    , f = $(document).scrollTop();
                $("#luckysheet-ifFormulaGenerator-multiRange-dialog").css({
                    left: (s + d - o) / 2,
                    top: (u + f - a) / 3
                }).show()
            },
            getIfList: function (e, n, t, l, a) {
                let o = getLocale().formula;
                $("#luckysheet-ifFormulaGenerator-dialog .ifList").empty(),
                    n = parseInt(n),
                    t = parseInt(t),
                    a = parseInt(a);
                let s = [];
                if (l == "0") {
                    let u = Math.ceil((t - n) / a);
                    for (let d = 0; d <= u; d++) {
                        let f = n + a * d;
                        d == 0 || f >= t ? s.push("") : s.push(f)
                    }
                } else if (l == "1") {
                    let u = Math.ceil((t - n) / a);
                    for (let d = 0; d <= a; d++) {
                        let f = n + u * d;
                        d == 0 || f >= t ? s.push("") : s.push(f)
                    }
                }
                for (let u = 0; u < s.length - 1; u++) {
                    let d;
                    u == 0 ? d = "\u5C0F\u4E8E" + s[u + 1] : u == s.length - 2 ? d = "\u5927\u4E8E\u7B49\u4E8E" + s[u] : d = s[u] + "\u5230" + s[u + 1];
                    let f = '<div class="item"><input type="number" class="smallNum formulaInputFocus" value="' + s[u] + '"/><select class="operator"><option value="0"> <= </option><option value="1"> < </option></select><span class="compareValue">' + e + '</span><select class="operator2"><option value="0"> <= </option><option value="1" selected="selected"> < </option></select><input type="number" class="largeNum formulaInputFocus" value="' + s[u + 1] + '"/><span>' + o.ifGenTipLableTitile + '\uFF1A</span><input type="text" class="markText formulaInputFocus" value="' + d + '"><i class="fa fa-remove" aria-hidden="true"></i></div>';
                    $("#luckysheet-ifFormulaGenerator-dialog .ifList").append(f)
                }
            },
            info: function (e) {
                $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-ifFormulaGenerator-info").remove();
                let t = getLocale().button;
                $("body").append(xe(ft, {
                    id: "luckysheet-ifFormulaGenerator-info",
                    addclass: "",
                    title: e,
                    content: "",
                    botton: '<button class="btn btn-default luckysheet-model-close-btn">&nbsp;&nbsp;' + t.close + "&nbsp;&nbsp;</button>",
                    style: "z-index:100003"
                }));
                let l = $("#luckysheet-ifFormulaGenerator-info").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                    , a = l.outerHeight()
                    , o = l.outerWidth()
                    , s = $(window).width()
                    , u = $(window).height()
                    , d = $(document).scrollLeft()
                    , f = $(document).scrollTop();
                $("#luckysheet-ifFormulaGenerator-info").css({
                    left: (s + d - o) / 2,
                    top: (u + f - a) / 3
                }).show()
            }
        },
            Ja = _y
    }
    );

export { Ja, Xc };
