import { Ie, Ml } from "./000-runtime-header.js";
import { Ze, h } from "./002-Ze.store.js";
import { Mt, de } from "./003-Mt.js";
import { Q, vt } from "./010-vt.locale-index.js";
import { at, ft, jt } from "./012-jt.js";
import { Et, K } from "./013-Et.store-getters.js";
import { Kt, lsDeepCopyArray, we } from "./026-Kt.flowdata-control.js";
import { Al, vn } from "./038-Al.js";
import { At, fr } from "./039-fr.js";
import { _l, bn } from "./055-_l.js";
import { Gt, Ye } from "./063-Gt.refresh-undo.js";
import { U, el } from "./066-el.dialogs.js";
import { M, Ni } from "./072-Ni.js";
import { gl, ve } from "./077-gl.sheet-manage.js";
import { Qf } from "./090-Qf.js";
import { Xt, tt } from "./093-Xt.js";
import { ht, lt, xe } from "./099-ht.js";

    var qi, Bp, Ar, Vo = Ie(() => {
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
        qi = Ml(Qf()),
            Bp = {
                createDialog: function (e) {
                    $("#luckysheet-modal-dialog-mask").hide(),
                        $("#luckysheet-search-replace").remove();
                    let n = Q()
                        , t = n.findAndReplace
                        , l = n.button
                        , a = '<div class="tabBox"><span id="searchTab">' + t.find + '</span><span id="replaceTab">' + t.replace + '</span></div><div class="ctBox"><div class="inputBox"><div class="textboxs" id="searchInput">' + t.findTextbox + '\uFF1A<input class="formulaInputFocus" spellcheck="false" value=""/></div><div class="textboxs" id="replaceInput">' + t.replaceTextbox + '\uFF1A<input class="formulaInputFocus" spellcheck="false" value=""/></div><div class="checkboxs"><div id="regCheck"><input type="checkbox"/><span>' + t.regexTextbox + '</span></div><div id="wordCheck"><input type="checkbox"/><span>' + t.wholeTextbox + '</span></div><div id="caseCheck"><input type="checkbox"/><span>' + t.distinguishTextbox + '</span></div></div></div><div class="btnBox"><button id="replaceAllBtn" class="btn btn-default">' + t.allReplaceBtn + '</button><button id="replaceBtn" class="btn btn-default">' + t.replaceBtn + '</button><button id="searchAllBtn" class="btn btn-default">' + t.allFindBtn + '</button><button id="searchNextBtn" class="btn btn-default">' + t.findBtn + "</button></div></div>";
                    $("body").append(xe(ft, {
                        id: "luckysheet-search-replace",
                        addclass: "luckysheet-search-replace",
                        title: "",
                        content: a,
                        botton: '<button class="btn btn-default luckysheet-model-close-btn">' + l.close + "</button>",
                        style: "z-index:100003",
                        close: l.close
                    }));
                    let o = $("#luckysheet-search-replace").find(".luckysheet-modal-dialog-content").css("min-width", 500).end()
                        , s = o.outerHeight()
                        , u = o.outerWidth()
                        , d = $(window).width()
                        , f = $(window).height()
                        , m = $(document).scrollLeft()
                        , g = $(document).scrollTop();
                    $("#luckysheet-search-replace").css({
                        left: (d + m - u) / 2,
                        top: (f + g - s) / 3
                    }).show(),
                        e == "0" ? ($("#luckysheet-search-replace #searchTab").addClass("on").siblings().removeClass("on"),
                            $("#luckysheet-search-replace #replaceInput").hide(),
                            $("#luckysheet-search-replace #replaceAllBtn").hide(),
                            $("#luckysheet-search-replace #replaceBtn").hide()) : e == "1" && ($("#luckysheet-search-replace #replaceTab").addClass("on").siblings().removeClass("on"),
                                $("#luckysheet-search-replace #replaceInput").show(),
                                $("#luckysheet-search-replace #replaceAllBtn").show(),
                                $("#luckysheet-search-replace #replaceBtn").show())
                },
                init: function () {
                    let e = this;
                    $(document).off("click.SRtabBoxspan").on("click.SRtabBoxspan", "#luckysheet-search-replace .tabBox span", function () {
                        $(this).addClass("on").siblings().removeClass("on");
                        let n = $(this).attr("id");
                        n == "searchTab" ? ($("#luckysheet-search-replace #replaceInput").hide(),
                            $("#luckysheet-search-replace #replaceAllBtn").hide(),
                            $("#luckysheet-search-replace #replaceBtn").hide(),
                            $("#luckysheet-search-replace #searchInput input").focus()) : n == "replaceTab" && ($("#luckysheet-search-replace #replaceInput").show(),
                                $("#luckysheet-search-replace #replaceAllBtn").show(),
                                $("#luckysheet-search-replace #replaceBtn").show(),
                                $("#luckysheet-search-replace #replaceInput input").focus())
                    }),
                        $(document).off("keyup.SRsearchInput").on("keyup.SRsearchInput", "#luckysheet-search-replace #searchInput input", function (n) {
                            n.keyCode == at.ENTER && e.searchNext()
                        }),
                        $(document).off("click.SRsearchNextBtn").on("click.SRsearchNextBtn", "#luckysheet-search-replace #searchNextBtn", function () {
                            e.searchNext()
                        }),
                        $(document).off("click.SRsearchAllBtn").on("click.SRsearchAllBtn", "#luckysheet-search-replace #searchAllBtn", function () {
                            e.searchAll()
                        }),
                        $(document).off("click.SRsearchAllboxItem").on("click.SRsearchAllboxItem", "#luckysheet-search-replace #searchAllbox .boxItem", function () {
                            $(this).addClass("on").siblings().removeClass("on");
                            let n = $(this).attr("data-row")
                                , t = $(this).attr("data-col")
                                , l = $(this).attr("data-sheetIndex");
                            l != h.currentSheetIndex && ve.changeSheetExec(l),
                                h.luckysheet_select_save = [{
                                    row: [n, n],
                                    column: [t, t]
                                }],
                                tt();
                            let a = $("#luckysheet-cell-main").scrollLeft()
                                , o = $("#luckysheet-cell-main").scrollTop()
                                , s = $("#luckysheet-cell-main").height()
                                , u = $("#luckysheet-cell-main").width()
                                , d = h.visibledatarow[n]
                                , f = n - 1 == -1 ? 0 : h.visibledatarow[n - 1]
                                , m = h.visibledatacolumn[t]
                                , g = t - 1 == -1 ? 0 : h.visibledatacolumn[t - 1];
                            m - a - u + 20 > 0 ? $("#luckysheet-scrollbar-x").scrollLeft(m - u + 20) : g - a - 20 < 0 && $("#luckysheet-scrollbar-x").scrollLeft(g - 20),
                                d - o - s + 20 > 0 ? $("#luckysheet-scrollbar-y").scrollTop(d - s + 20) : f - o - 20 < 0 && $("#luckysheet-scrollbar-y").scrollTop(f - 20)
                        }),
                        $(document).off("click.SRreplaceBtn").on("click.SRreplaceBtn", "#luckysheet-search-replace #replaceBtn", function () {
                            e.replace()
                        }),
                        $(document).off("click.SRreplaceAllBtn").on("click.SRreplaceAllBtn", "#luckysheet-search-replace #replaceAllBtn", function () {
                            e.replaceAll()
                        })
                },
                searchNext: function () {
                    let e = this
                        , n = $("#luckysheet-search-replace #searchInput input").val();
                    if (n == "" || n == null)
                        return;
                    let l = Q().findAndReplace, a;
                    h.luckysheet_select_save.length == 0 || h.luckysheet_select_save.length == 1 && h.luckysheet_select_save[0].row[0] == h.luckysheet_select_save[0].row[1] && h.luckysheet_select_save[0].column[0] == h.luckysheet_select_save[0].column[1] ? a = [{
                        row: [0, h.flowdata.length - 1],
                        column: [0, h.flowdata[0].length - 1]
                    }] : a = lsDeepCopyArray(h.luckysheet_select_save);
                    let o = e.getSearchIndexArr(n, a);
                    if (o.length == 0) {
                        de() ? alert(l.noFindTip) : U.info(l.noFindTip, "");
                        return
                    }
                    let s = 0;
                    if (h.luckysheet_select_save.length == 0 || h.luckysheet_select_save.length == 1 && h.luckysheet_select_save[0].row[0] == h.luckysheet_select_save[0].row[1] && h.luckysheet_select_save[0].column[0] == h.luckysheet_select_save[0].column[1]) {
                        if (h.luckysheet_select_save.length == 0)
                            s = 0;
                        else
                            for (let b = 0; b < o.length; b++)
                                if (o[b].r == h.luckysheet_select_save[0].row[0] && o[b].c == h.luckysheet_select_save[0].column[0]) {
                                    b == o.length - 1 ? s = 0 : s = b + 1;
                                    break
                                }
                        h.luckysheet_select_save = [{
                            row: [o[s].r, o[s].r],
                            column: [o[s].c, o[s].c]
                        }]
                    } else {
                        let b = a[a.length - 1].row_focus
                            , w = a[a.length - 1].column_focus;
                        for (let x = 0; x < o.length; x++)
                            if (o[x].r == b && o[x].c == w) {
                                x == o.length - 1 ? s = 0 : s = x + 1;
                                break
                            }
                        for (let x = 0; x < a.length; x++) {
                            let C = a[x].row[0]
                                , S = a[x].row[1]
                                , _ = a[x].column[0]
                                , T = a[x].column[1];
                            if (o[s].r >= C && o[s].r <= S && o[s].c >= _ && o[s].c <= T) {
                                let A = a[x];
                                A.row_focus = o[s].r,
                                    A.column_focus = o[s].c,
                                    a.splice(x, 1),
                                    a.push(A);
                                break
                            }
                        }
                        h.luckysheet_select_save = a
                    }
                    tt();
                    let u = $("#luckysheet-cell-main").scrollLeft()
                        , d = $("#luckysheet-cell-main").scrollTop()
                        , f = $("#luckysheet-cell-main").height()
                        , m = $("#luckysheet-cell-main").width()
                        , g = h.visibledatarow[o[s].r]
                        , y = o[s].r - 1 == -1 ? 0 : h.visibledatarow[o[s].r - 1]
                        , v = h.visibledatacolumn[o[s].c]
                        , k = o[s].c - 1 == -1 ? 0 : h.visibledatacolumn[o[s].c - 1];
                    v - u - m + 20 > 0 ? $("#luckysheet-scrollbar-x").scrollLeft(v - m + 20) : k - u - 20 < 0 && $("#luckysheet-scrollbar-x").scrollLeft(k - 20),
                        g - d - f + 20 > 0 ? $("#luckysheet-scrollbar-y").scrollTop(g - f + 20) : y - d - 20 < 0 && $("#luckysheet-scrollbar-y").scrollTop(y - 20),
                        $("#searchAllbox").is(":visible") && $("#luckysheet-search-replace #searchAllbox .boxItem").removeClass("on")
                },
                searchAll: function () {
                    let e = this
                        , t = Q().findAndReplace;
                    $("#luckysheet-search-replace #searchAllbox").remove();
                    let l = $("#luckysheet-search-replace #searchInput input").val();
                    if (l == "" || l == null)
                        return;
                    let a;
                    a = [{
                        row: [0, h.flowdata.length - 1],
                        column: [0, h.flowdata[0].length - 1]
                    }];
                    let o = e.getSearchIndexArr(l, a);
                    if (o.length == 0) {
                        de() ? alert(t.noFindTip) : U.info(t.noFindTip, "");
                        return
                    }
                    let s = "";
                    for (let u = 0; u < o.length; u++) {
                        let d = vn(o[u].r, o[u].c, h.flowdata).toString();
                        d.indexOf("</") > -1 && d.indexOf(">") > -1 ? s += '<div class="boxItem" data-row="' + o[u].r + '" data-col="' + o[u].c + '" data-sheetIndex="' + h.currentSheetIndex + '"><span>' + (0,
                            qi.default)(h.luckysheetfile[K(h.currentSheetIndex)].name) + "</span><span>" + lt(o[u].c) + (o[u].r + 1) + "</span><span>" + (0,
                                qi.default)(d) + "</span></div>" : s += '<div class="boxItem" data-row="' + o[u].r + '" data-col="' + o[u].c + '" data-sheetIndex="' + h.currentSheetIndex + '"><span>' + h.luckysheetfile[K(h.currentSheetIndex)].name + "</span><span>" + lt(o[u].c) + (o[u].r + 1) + '</span><span title="' + (0,
                                    qi.default)(d) + '">' + (0,
                                        qi.default)(d) + "</span></div>"
                    }
                    $(`<div id="searchAllbox"><div class="boxTitle"><span>${t.searchTargetSheet}</span><span>${t.searchTargetCell}</span><span>${t.searchTargetValue}</span></div><div class="boxMain">${s}</div></div>`).appendTo($("#luckysheet-search-replace")),
                        $("#luckysheet-search-replace #searchAllbox .boxItem").eq(0).addClass("on").siblings().removeClass("on"),
                        h.luckysheet_select_save = [{
                            row: [o[0].r, o[0].r],
                            column: [o[0].c, o[0].c]
                        }],
                        tt()
                },
                getSearchIndexArr: function (e, n) {
                    let t = []
                        , l = {}
                        , a = $("#luckysheet-search-replace")
                        , o = g => a.find(`#${g} input[type='checkbox']`).is(":checked")
                        , s = o("regCheck")
                        , u = o("wordCheck")
                        , d = o("caseCheck")
                        , f = "g";
                    d || (e = e.toLowerCase(),
                        f += "i");
                    let m = (g, y) => {
                        g + "_" + y in l || (l[g + "_" + y] = 0,
                            t.push({
                                r: g,
                                c: y
                            }))
                    }
                        ;
                    for (let g = 0; g < n.length; g++) {
                        let y = n[g].row[0]
                            , v = n[g].row[1]
                            , k = n[g].column[0]
                            , b = n[g].column[1];
                        for (let w = y; w <= v; w++)
                            for (let x = k; x <= b; x++)
                                if (h.flowdata[w][x] != null) {
                                    let S = vn(w, x, h.flowdata);
                                    if (S == 0 && (S = S.toString()),
                                        S != null && S != "") {
                                        let _ = !1;
                                        S = S.toString(),
                                            S = d ? S : S.toLowerCase(),
                                            u ? _ = e == S : s ? _ = new RegExp(M.getRegExpStr(e), f).test(S) : _ = ~S.indexOf(e),
                                            _ && m(w, x)
                                    }
                                }
                    }
                    return t
                },
                replace: function () {
                    let e = this
                        , t = Q().findAndReplace;
                    if (!h.allowEdit) {
                        U.info(t.modeTip, "");
                        return
                    }
                    let l = $("#luckysheet-search-replace #searchInput input").val();
                    if (l == "" || l == null) {
                        de() ? alert(t.searchInputTip) : U.info(t.searchInputTip, "");
                        return
                    }
                    let a;
                    h.luckysheet_select_save.length == 0 || h.luckysheet_select_save.length == 1 && h.luckysheet_select_save[0].row[0] == h.luckysheet_select_save[0].row[1] && h.luckysheet_select_save[0].column[0] == h.luckysheet_select_save[0].column[1] ? a = [{
                        row: [0, h.flowdata.length - 1],
                        column: [0, h.flowdata[0].length - 1]
                    }] : a = lsDeepCopyArray(h.luckysheet_select_save);
                    let o = e.getSearchIndexArr(l, a);
                    if (o.length == 0) {
                        de() ? alert(t.noReplceTip) : U.info(t.noReplceTip, "");
                        return
                    }
                    let s = null
                        , u = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
                        , d = u.row_focus
                        , f = u.column_focus;
                    for (let F = 0; F < o.length; F++)
                        if (o[F].r == d && o[F].c == f) {
                            s = F;
                            break
                        }
                    if (s == null)
                        if (o.length == 0) {
                            de() ? alert(t.noMatchTip) : U.info(t.noMatchTip, "");
                            return
                        } else
                            s = 0;
                    let m = !1;
                    $("#luckysheet-search-replace #regCheck input[type='checkbox']").is(":checked") && (m = !0);
                    let g = !1;
                    $("#luckysheet-search-replace #wordCheck input[type='checkbox']").is(":checked") && (g = !0);
                    let y = !1;
                    $("#luckysheet-search-replace #caseCheck input[type='checkbox']").is(":checked") && (y = !0);
                    let v = $("#luckysheet-search-replace #replaceInput input").val(), k = we.deepCopyFlowData(h.flowdata), b, w;
                    if (g) {
                        b = o[s].r,
                            w = o[s].c;
                        let F = v;
                        if (!bn(b, w, h.currentSheetIndex))
                            return;
                        At(b, w, k, F)
                    } else {
                        let F;
                        if (y ? F = new RegExp(M.getRegExpStr(l), "g") : F = new RegExp(M.getRegExpStr(l), "ig"),
                            b = o[s].r,
                            w = o[s].c,
                            !bn(b, w, h.currentSheetIndex))
                            return;
                        let N = vn(b, w, k).toString().replace(F, v);
                        At(b, w, k, N)
                    }
                    h.luckysheet_select_save = [{
                        row: [b, b],
                        column: [w, w]
                    }],
                        $("#luckysheet-search-replace #searchAllbox").is(":visible") && $("#luckysheet-search-replace #searchAllbox").hide(),
                        Ye(k, h.luckysheet_select_save),
                        tt();
                    let x = $("#luckysheet-cell-main").scrollLeft()
                        , C = $("#luckysheet-cell-main").scrollTop()
                        , S = $("#luckysheet-cell-main").height()
                        , _ = $("#luckysheet-cell-main").width()
                        , T = h.visibledatarow[b]
                        , A = b - 1 == -1 ? 0 : h.visibledatarow[b - 1]
                        , R = h.visibledatacolumn[w]
                        , I = w - 1 == -1 ? 0 : h.visibledatacolumn[w - 1];
                    R - x - _ + 20 > 0 ? $("#luckysheet-scrollbar-x").scrollLeft(R - _ + 20) : I - x - 20 < 0 && $("#luckysheet-scrollbar-x").scrollLeft(I - 20),
                        T - C - S + 20 > 0 ? $("#luckysheet-scrollbar-y").scrollTop(T - S + 20) : A - C - 20 < 0 && $("#luckysheet-scrollbar-y").scrollTop(A - 20)
                },
                replaceAll: function () {
                    let e = this
                        , t = Q().findAndReplace;
                    if (!h.allowEdit) {
                        U.info(t.modeTip, "");
                        return
                    }
                    let l = $("#luckysheet-search-replace #searchInput input").val();
                    if (l == "" || l == null) {
                        de() ? alert(t.searchInputTip) : U.info(t.searchInputTip, "");
                        return
                    }
                    let a;
                    h.luckysheet_select_save.length == 0 || h.luckysheet_select_save.length == 1 && h.luckysheet_select_save[0].row[0] == h.luckysheet_select_save[0].row[1] && h.luckysheet_select_save[0].column[0] == h.luckysheet_select_save[0].column[1] ? a = [{
                        row: [0, h.flowdata.length - 1],
                        column: [0, h.flowdata[0].length - 1]
                    }] : a = lsDeepCopyArray(h.luckysheet_select_save);
                    let o = e.getSearchIndexArr(l, a);
                    if (o.length == 0) {
                        de() ? alert(t.noReplceTip) : U.info(t.noReplceTip, "");
                        return
                    }
                    let s = !1;
                    $("#luckysheet-search-replace #regCheck input[type='checkbox']").is(":checked") && (s = !0);
                    let u = !1;
                    $("#luckysheet-search-replace #wordCheck input[type='checkbox']").is(":checked") && (u = !0);
                    let d = !1;
                    $("#luckysheet-search-replace #caseCheck input[type='checkbox']").is(":checked") && (d = !0);
                    let f = $("#luckysheet-search-replace #replaceInput input").val()
                        , m = we.deepCopyFlowData(h.flowdata)
                        , g = 0;
                    if (u)
                        for (let v = 0; v < o.length; v++) {
                            let k = o[v].r
                                , b = o[v].c;
                            if (!bn(k, b, h.currentSheetIndex, !1))
                                continue;
                            At(k, b, m, f),
                                a.push({
                                    row: [k, k],
                                    column: [b, b]
                                }),
                                g++
                        }
                    else {
                        let v;
                        d ? v = new RegExp(M.getRegExpStr(l), "g") : v = new RegExp(M.getRegExpStr(l), "ig");
                        for (let k = 0; k < o.length; k++) {
                            let b = o[k].r
                                , w = o[k].c;
                            if (!bn(b, w, h.currentSheetIndex, !1))
                                continue;
                            let x = vn(b, w, m).toString().replace(v, f);
                            At(b, w, m, x),
                                a.push({
                                    row: [b, b],
                                    column: [w, w]
                                }),
                                g++
                        }
                    }
                    $("#luckysheet-search-replace #searchAllbox").is(":visible") && $("#luckysheet-search-replace #searchAllbox").hide(),
                        Ye(m, a),
                        h.luckysheet_select_save = lsDeepCopyArray(a),
                        tt();
                    let y = xe(t.successTip, {
                        xlength: g
                    });
                    de() ? alert(y) : U.info(y, "")
                }
            },
            Ar = Bp
    }
    );

export { Ar, Vo };
