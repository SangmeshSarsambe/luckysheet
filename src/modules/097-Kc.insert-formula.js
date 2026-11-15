import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { isRealNumber, Mt, isRealNull } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { ft, jt } from "./012-jt.js";
import { Li, getCellData } from "./074-Li.formula-runtime-helpers.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { Xt, ir } from "./093-Xt.js";
import { typeOf, ht, xe } from "./099-ht.js";

    var Cy, un, Kc = lazyInit(() => {
        Li();
        Ht();
        Mt();
        jt();
        Xt();
        ht();
        Ze();
        vt();
        Cy = {
            init: function () {
                let e = this
                    , n = getLocale()
                    , t = n.formulaMore
                    , l = n.button;
                $(document).off("keyup.fxSFLI").on("keyup.fxSFLI", "#searchFormulaListInput", function () {
                    $("#formulaTypeList").empty();
                    let a = $(this).val().toUpperCase()
                        , o = store.functionlist;
                    if (a == "")
                        e.formulaListByType($("#formulaTypeSelect option:selected").val());
                    else
                        for (let s = 0; s < o.length; s++)
                            /^[a-zA-Z]+$/.test(a) ? o[s].n.indexOf(a) != "-1" && $('<div class="listBox" name="' + o[s].n + '"><span>' + o[s].n + "</span><span>" + o[s].a + "</span></div>").appendTo($("#formulaTypeList")) : o[s].a.indexOf(a) != "-1" && $('<div class="listBox" name="' + o[s].n + '"><span>' + o[s].n + "</span><span>" + o[s].a + "</span></div>").appendTo($("#formulaTypeList"));
                    $("#formulaTypeList .listBox:first-child").addClass("on")
                }),
                    $(document).off("change.fxFormulaTS").on("change.fxFormulaTS", "#formulaTypeSelect", function () {
                        let a = $("#formulaTypeSelect option:selected").val();
                        e.formulaListByType(a)
                    }),
                    $(document).off("click.fxListbox").on("click.fxListbox", "#formulaTypeList .listBox", function () {
                        $(this).addClass("on").siblings().removeClass("on")
                    }),
                    $(document).off("click.fxFormulaCf").on("click.fxFormulaCf", "#luckysheet-search-formula-confirm", function () {
                        let a = $("#luckysheet-search-formula .listBox.on").attr("name")
                            , o = '<span dir="auto" class="luckysheet-formula-text-color">=</span><span dir="auto" class="luckysheet-formula-text-color">' + a.toUpperCase() + '</span><span dir="auto" class="luckysheet-formula-text-color">(</span><span dir="auto" class="luckysheet-formula-text-color">)</span>';
                        $("#luckysheet-rich-text-editor").html(o),
                            $("#luckysheet-functionbox-cell").html($("#luckysheet-rich-text-editor").html()),
                            e.formulaParmDialog(a)
                    }),
                    $(document).off("focus.fxParamInput").on("focus.fxParamInput", "#luckysheet-search-formula-parm .parmBox input", function () {
                        let a = $(this).parents(".parmBox").index();
                        formula.data_parm_index = a;
                        let o = $(this).parents("#luckysheet-search-formula-parm").find(".luckysheet-modal-dialog-title-text").text(), s = store.luckysheet_function[o].p.length, u, d;
                        a >= s ? (u = store.luckysheet_function[o].p[s - 1].detail,
                            d = store.luckysheet_function[o].p[s - 1].repeat) : (u = store.luckysheet_function[o].p[a].detail,
                                d = store.luckysheet_function[o].p[a].repeat),
                            e.parmTxtShow($(this).val()),
                            e.functionStrCompute(),
                            $("#luckysheet-search-formula-parm .parmDetailsBox").empty();
                        let f = $(this).parents(".parmBox").find(".name").text();
                        if ($("<span>" + f + ":</span><span>" + u + "</span>").appendTo($("#luckysheet-search-formula-parm .parmDetailsBox")),
                            d == "y") {
                            let m = $("#luckysheet-search-formula-parm .parmBox").length;
                            m < 5 && a == m - 1 && $('<div class="parmBox"><div class="name">' + t.valueTitle + "" + (m + 1) + '</div><div class="txt"><input class="formulaInputFocus" /><i class="fa fa-table" aria-hidden="true" title="' + t.tipSelectDataRange + '"></i></div><div class="val">=</div></div>').appendTo($("#luckysheet-search-formula-parm .parmListBox"))
                        }
                    }),
                    $(document).off("blur.fxParamInput").on("blur.fxParamInput", "#luckysheet-search-formula-parm .parmBox input", function () {
                        let a = $(this).val();
                        formula.getfunctionParam(a).fn == null && !formula.iscelldata(a) && !isRealNumber(a) && a != "" && a.length <= 2 && a.indexOf('"') != 0 && a.lastIndexOf('"') != 0 && (a = '"' + a + '"',
                            $(this).val(a),
                            e.parmTxtShow(a),
                            e.functionStrCompute())
                    }),
                    $(document).off("keyup.fxParamInput").on("keyup.fxParamInput", "#luckysheet-search-formula-parm .parmBox input", function () {
                        e.parmTxtShow($(this).val()),
                            e.functionStrCompute()
                    }),
                    $(document).off("click.fxParamI").on("click.fxParamI", "#luckysheet-search-formula-parm .parmBox i", function () {
                        formula.data_parm_index = $(this).parents(".parmBox").index(),
                            $("#luckysheet-search-formula-parm").hide(),
                            $("#luckysheet-modal-dialog-mask").hide(),
                            $("#luckysheet-search-formula-parm-select").remove(),
                            $(this).parents(".parmBox").find(".txt input").val() == "" ? $("body").append(xe(ft, {
                                id: "luckysheet-search-formula-parm-select",
                                addclass: "luckysheet-search-formula-parm-select",
                                title: t.tipSelectDataRange,
                                content: "<input id='luckysheet-search-formula-parm-select-input' class='luckysheet-datavisual-range-container' style='font-size: 14px;padding:5px;max-width:none;' spellcheck='false' aria-label='" + t.tipDataRangeTile + "' readonly='true' placeholder='" + t.tipDataRangeTile + "'>",
                                botton: '<button id="luckysheet-search-formula-parm-select-confirm" class="btn btn-primary">' + l.confirm + "</button>",
                                style: "z-index:100003"
                            })) : $("body").append(xe(ft, {
                                id: "luckysheet-search-formula-parm-select",
                                addclass: "luckysheet-search-formula-parm-select",
                                title: t.tipSelectDataRange,
                                content: "<input id='luckysheet-search-formula-parm-select-input' class='luckysheet-datavisual-range-container' style='font-size: 14px;padding:5px;max-width:none;' spellcheck='false' aria-label='" + t.tipDataRangeTile + "' readonly='true' value='" + $(this).parents(".parmBox").find(".txt input").val() + "'>",
                                botton: '<button id="luckysheet-search-formula-parm-select-confirm" class="btn btn-primary">' + l.confirm + "</button>",
                                style: "z-index:100003"
                            }));
                        let a = $("#luckysheet-search-formula-parm-select").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                            , o = a.outerHeight()
                            , s = a.outerWidth()
                            , u = $(window).width()
                            , d = $(window).height()
                            , f = $(document).scrollLeft()
                            , m = $(document).scrollTop();
                        $("#luckysheet-search-formula-parm-select").css({
                            left: (u + f - s) / 2,
                            top: (d + m - o) / 3
                        }).show(),
                            e.parmTxtShow($(this).parents(".parmBox").find(".txt input").val())
                    }),
                    $(document).off("click.fxParamCf").on("click.fxParamCf", "#luckysheet-search-formula-parm-confirm", function () {
                        $("#luckysheet-wa-functionbox-confirm").click()
                    }),
                    $(document).off("click.fxParamSelectCf").on("click.fxParamSelectCf", "#luckysheet-search-formula-parm-select-confirm", function () {
                        let a = $("#luckysheet-search-formula-parm-select-input").attr("data_parm_index");
                        $("#luckysheet-search-formula-parm-select").hide(),
                            $("#luckysheet-search-formula-parm").show(),
                            $("#luckysheet-search-formula-parm .parmBox").eq(a).find(".txt input").focus()
                    })
            },
            formulaListDialog: function () {
                let e = this
                    , n = getLocale()
                    , t = n.formulaMore
                    , l = n.button;
                $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-search-formula").remove(),
                    $("body").append(xe(ft, {
                        id: "luckysheet-search-formula",
                        addclass: "luckysheet-search-formula",
                        title: "",
                        content: "<div class='inpbox'><label for='searchFormulaListInput'>" + t.findFunctionTitle + "\uFF1A</label><input class='formulaInputFocus' id='searchFormulaListInput' placeholder='" + t.tipInputFunctionName + "' spellcheck='false'/></div><div class='selbox'><label>" + t.selectCategory + "\uFF1A</label><select id='formulaTypeSelect'><option value='0'>" + t.Math + "</option><option value='1'>" + t.Statistical + "</option><option value='2'>" + t.Lookup + "</option><option value='3'>" + t.luckysheet + "</option><option value='4'>" + t.dataMining + "</option><option value='5'>" + t.Database + "</option><option value='6'>" + t.Date + "</option><option value='7'>" + t.Filter + "</option><option value='8'>" + t.Financial + "</option><option value='9'>" + t.Engineering + "</option><option value='10'>" + t.Logical + "</option><option value='11'>" + t.Operator + "</option><option value='12'>" + t.Text + "</option><option value='13'>" + t.Parser + "</option><option value='14'>" + t.Array + "</option><option value='-1'>" + t.other + "</option></select></div><div class='listbox'><label>" + t.selectFunctionTitle + "\uFF1A</label><div id='formulaTypeList'></div></div>",
                        botton: '<button id="luckysheet-search-formula-confirm" class="btn btn-primary">' + l.confirm + '</button><button class="btn btn-default luckysheet-model-close-btn">' + l.cancel + "</button>",
                        style: "z-index:100003"
                    }));
                let a = $("#luckysheet-search-formula").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                    , o = a.outerHeight()
                    , s = a.outerWidth()
                    , u = $(window).width()
                    , d = $(window).height()
                    , f = $(document).scrollLeft()
                    , m = $(document).scrollTop();
                $("#luckysheet-search-formula").css({
                    left: (u + f - s) / 2,
                    top: (d + m - o) / 3,
                    "user-select": "none"
                }).show(),
                    e.formulaListByType("0"),
                    $("#searchFormulaListInput").focus()
            },
            formulaListByType: function (e) {
                $("#formulaTypeList").empty();
                let n = store.functionlist;
                for (let t = 0; t < n.length; t++)
                    (e == "-1" && n[t].t > 14 || n[t].t == e) && $('<div class="listBox" name="' + n[t].n + '"><span>' + n[t].n + "</span><span>" + n[t].a + "</span></div>").appendTo($("#formulaTypeList"));
                $("#formulaTypeList .listBox:first-child").addClass("on")
            },
            formulaParmDialog: function (e, n) {
                let t = ""
                    , l = ""
                    , a = ""
                    , o = getLocale()
                    , s = o.formulaMore
                    , u = o.button
                    , d = store.functionlist;
                for (let w = 0; w < d.length; w++)
                    if (d[w].n == e.toUpperCase()) {
                        t = d[w].n;
                        for (let x = 0; x < d[w].p.length; x++)
                            n == null ? a += '<div class="parmBox"><div class="name">' + d[w].p[x].name + '</div><div class="txt"><input class="formulaInputFocus" spellcheck="false"/><i class="fa fa-table" aria-hidden="true" title="' + s.tipSelectDataRange + '"></i></div><div class="val">=</div></div>' : (n[x] == null && (n[x] = ""),
                                a += '<div class="parmBox"><div class="name">' + d[w].p[x].name + '</div><div class="txt"><input class="formulaInputFocus" value="' + n[x] + '" spellcheck="false"/><i class="fa fa-table" aria-hidden="true" title="' + s.tipSelectDataRange + '"></i></div><div class="val">=</div></div>');
                        l = '<div><div class="parmListBox">' + a + '</div><div class="formulaDetails">' + d[w].d + '</div><div class="parmDetailsBox"></div><div class="result">' + s.calculationResult + " = <span></span></div></div>"
                    }
                $("#luckysheet-search-formula").hide(),
                    $("#luckysheet-modal-dialog-mask").hide(),
                    $("#luckysheet-search-formula-parm").remove(),
                    $("body").append(xe(ft, {
                        id: "luckysheet-search-formula-parm",
                        addclass: "luckysheet-search-formula-parm",
                        title: t,
                        content: l,
                        botton: '<button id="luckysheet-search-formula-parm-confirm" class="btn btn-primary">' + u.confirm + '</button><button class="btn btn-default luckysheet-model-close-btn">' + u.cancel + "</button>",
                        style: "z-index:100003"
                    }));
                let f = $("#luckysheet-search-formula-parm").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                    , m = f.outerHeight()
                    , g = f.outerWidth()
                    , y = $(window).width()
                    , v = $(window).height()
                    , k = $(document).scrollLeft()
                    , b = $(document).scrollTop();
                $("#luckysheet-search-formula-parm").css({
                    left: (y + k - g) / 2,
                    top: (v + b - m) / 3
                }).show(),
                    $("#luckysheet-search-formula-parm .parmBox:eq(0) input").focus(),
                    $("#luckysheet-search-formula-parm .parmBox").each(function (w, x) {
                        let C = $(x).find(".txt input").val();
                        if (formula.getfunctionParam(C).fn == null)
                            if (formula.iscelldata(C)) {
                                let S = getCellData(C).data;
                                if (typeOf(S) == "array") {
                                    let _ = [];
                                    for (let T = 0; T < S.length; T++)
                                        for (let A = 0; A < S[T].length; A++) {
                                            let R = S[T][A];
                                            R == null || isRealNull(R.v) ? _.push(null) : _.push(R.v)
                                        }
                                    $("#luckysheet-search-formula-parm .parmBox").eq(w).find(".val").text(" = {" + _.join(",") + "}")
                                } else
                                    $("#luckysheet-search-formula-parm .parmBox").eq(w).find(".val").text(" = {" + S.v + "}")
                            } else
                                $("#luckysheet-search-formula-parm .parmBox").eq(w).find(".val").text(" = {" + C + "}");
                        else
                            $("#luckysheet-search-formula-parm .parmBox").eq(w).find(".val").text(" = {" + new Function("return " + $.trim(formula.functionParserExe("=" + C)))() + "}")
                    }),
                    $("#luckysheet-formula-functionrange .luckysheet-formula-functionrange-highlight").remove(),
                    formula.data_parm_index = 0,
                    formula.rangestart = !0
            },
            parmTxtShow: function (e) {
                if (formula.getfunctionParam(e).fn == null)
                    if (formula.iscelldata(e)) {
                        let n = formula.getcellrange(e)
                            , t = n.row[0]
                            , l = n.row[1]
                            , a = n.column[0]
                            , o = n.column[1]
                            , s = store.visibledatarow[l]
                            , u = t - 1 == -1 ? 0 : store.visibledatarow[t - 1]
                            , d = store.visibledatacolumn[o]
                            , f = a - 1 == -1 ? 0 : store.visibledatacolumn[a - 1];
                        $("#luckysheet-formula-functionrange-select").css({
                            left: f,
                            width: d - f - 1,
                            top: u,
                            height: s - u - 1
                        }).show(),
                            $("#luckysheet-formula-help-c").hide(),
                            ir(f, u, d - f - 1, s - u - 1, n.row, n.column);
                        let m = getCellData(e).data;
                        if (typeOf(m) == "array") {
                            let g = [];
                            for (let y = 0; y < m.length; y++)
                                for (let v = 0; v < m[y].length; v++) {
                                    let k = m[y][v];
                                    k == null || isRealNull(k.v) ? g.push(null) : g.push(k.v)
                                }
                            $("#luckysheet-search-formula-parm .parmBox").eq(formula.data_parm_index).find(".val").text(" = {" + g.join(",") + "}")
                        } else
                            $("#luckysheet-search-formula-parm .parmBox").eq(formula.data_parm_index).find(".val").text(" = {" + m.v + "}")
                    } else
                        $("#luckysheet-search-formula-parm .parmBox").eq(formula.data_parm_index).find(".val").text(" = {" + e + "}"),
                            $("#luckysheet-formula-functionrange-select").hide();
                else {
                    let n;
                    for (let g = 0; g < formula.getfunctionParam(e).param.length; g++)
                        if (formula.iscelldata(formula.getfunctionParam(e).param[g])) {
                            n = formula.getfunctionParam(e).param[g];
                            break
                        }
                    let t = formula.getcellrange(n)
                        , l = t.row[0]
                        , a = t.row[1]
                        , o = t.column[0]
                        , s = t.column[1]
                        , u = store.visibledatarow[a]
                        , d = l - 1 == -1 ? 0 : store.visibledatarow[l - 1]
                        , f = store.visibledatacolumn[s]
                        , m = o - 1 == -1 ? 0 : store.visibledatacolumn[o - 1];
                    $("#luckysheet-formula-functionrange-select").css({
                        left: m,
                        width: f - m - 1,
                        top: d,
                        height: u - d - 1
                    }).show(),
                        $("#luckysheet-formula-help-c").hide(),
                        ir(m, d, f - m - 1, u - d - 1, t.row, t.column),
                        $("#luckysheet-search-formula-parm .parmBox").eq(formula.data_parm_index).find(".val").text(" = {" + new Function("return " + $.trim(formula.functionParserExe("=" + e)))() + "}")
                }
            },
            functionStrCompute: function () {
                let e = !0
                    , n = []
                    , t = -1
                    , l = $("#luckysheet-search-formula-parm").find(".luckysheet-modal-dialog-title-text").text()
                    , a = store.luckysheet_function[l].p;
                $("#luckysheet-search-formula-parm .parmBox").each(function (u, d) {
                    let f = $(d).find(".txt input").val(), m;
                    u < a.length ? m = a[u].require : m = a[a.length - 1].require,
                        f == "" && m == "m" && (e = !1),
                        f != "" && (t = u)
                });
                let o;
                if (t == -1)
                    o = "=" + $("#luckysheet-search-formula-parm .luckysheet-modal-dialog-title-text").text() + "()";
                else if (t == 0)
                    o = "=" + $("#luckysheet-search-formula-parm .luckysheet-modal-dialog-title-text").text() + "(" + $("#luckysheet-search-formula-parm .parmBox").eq(0).find(".txt input").val() + ")";
                else {
                    for (let u = 0; u <= t; u++)
                        n.push($("#luckysheet-search-formula-parm .parmBox").eq(u).find(".txt input").val());
                    o = "=" + $("#luckysheet-search-formula-parm .luckysheet-modal-dialog-title-text").text() + "(" + n.join(",") + ")"
                }
                let s = formula.functionHTMLGenerate(o);
                if ($("#luckysheet-rich-text-editor").html(s),
                    $("#luckysheet-functionbox-cell").html($("#luckysheet-rich-text-editor").html()),
                    e) {
                    let u = $.trim(formula.functionParserExe($("#luckysheet-rich-text-editor").text()))
                        , d = null;
                    try {
                        d = new Function("return " + u)()
                    } catch (f) {
                        d = formula.error.n
                    }
                    $("#luckysheet-search-formula-parm .result span").text(d)
                }
            }
        },
            un = Cy
    }
    );

export { Kc, un };
