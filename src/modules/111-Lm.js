import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Mt, de } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { ft, jt } from "./012-jt.js";
import { Kt, lsDeepCopyObject, editor } from "./026-Kt.flowdata-control.js";
import { Oe, Yt } from "./030-Yt.js";
import { dr, yl } from "./033-dr.js";
import { er, zr } from "./036-zr.js";
import { It, _l } from "./055-_l.js";
import { ia, sc } from "./056-ia.js";
import { sortRows } from "../engine/sort-rows.js";
import { Gt, refreshGrid } from "./063-Gt.refresh-undo.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { Hr, tl } from "./069-Hr.js";
import { Xt, showSelectionHighlight } from "./093-Xt.js";
import { ht, columnIndexToLetters, xe } from "./099-ht.js";

    function Pm() {
        let e = getLocale();
        $("#luckysheetorderbyasc, #luckysheetorderbyasc_t").mousedown(function (t) {
            tl(t),
                sc(store.orderbyindex, !0),
                showSelectionHighlight()
        }),
            $("#luckysheetorderbydesc, #luckysheetorderbydesc_t").click(function (t) {
                tl(t),
                    sc(store.orderbyindex, !1),
                    showSelectionHighlight()
            });
        let n = !0;
        $("#luckysheetorderby").click(function () {
            if (!It(store.currentSheetIndex, "sort"))
                return;
            $("body .luckysheet-cols-menu").hide();
            let t = e.sort;
            if (store.luckysheet_select_save.length > 1) {
                de() ? alert(t.noRangeError) : tooltip.info(t.noRangeError, "");
                return
            }
            let l = store.luckysheet_select_save[0]
                , a = l.row[0]
                , o = l.row[1]
                , s = l.column[0]
                , u = l.column[1];
            if (n) {
                n = !1;
                let w = `<div style="overflow: hidden;" class="luckysheet-sort-modal"><div><label><input type="checkbox" id="luckysheet-sort-haveheader"/><span>${t.hasTitle}</span></label></div><div style="overflow-y:auto;" id="luckysheet-sort-dialog-tablec"><table data-itemcount="0" cellspacing="0"> <tr><td>${t.hasTitle} <select name="sort_0"> <option value="1">1</option> <option value="2">2</option> <option value="3">3</option> <option value="4">4</option> </select> </td> <td> <div><label><input value="asc" type="radio" checked="checked" name="sort_0"><span>${t.asc}A-Z</span></label></div> <div><label><input value="desc" type="radio" name="sort_0"><span>${t.desc}Z-A</span></label></div></td></tr></table></div><div style="background: #e5e5e5;border-top: 1px solid #f5f5f5; height: 1px; width: 100%;margin:2px 0px;margin-bottom:10px;"></div> <div> <span style="font-weight: bold; text-decoration: underline;text-align:center;color: blue;cursor: pointer;" class="luckysheet-sort-dialog-additem">+ ${t.addOthers}</span> </div> </div>`;
                $("body").append(xe(ft, {
                    id: "luckysheet-sort-dialog",
                    addclass: "",
                    title: e.sort.sortTitle,
                    content: w,
                    botton: `<button id="luckysheet-sort-modal-confirm" class="btn btn-primary">${t.confirm}</button><button class="btn btn-default luckysheet-model-close-btn">${t.close}</button>`
                })),
                    $("#luckysheet-sort-dialog .luckysheet-sort-dialog-additem").click(function () {
                        let x = store.luckysheet_select_save[0]
                            , C = x.row[0]
                            , S = x.row[1]
                            , _ = x.column[0]
                            , T = x.column[1]
                            , A = ""
                            , R = $("#luckysheet-sort-dialog table").data("itemcount") + 1
                            , I = $("#luckysheet-sort-haveheader").is(":checked");
                        for (let F = _; F <= T; F++)
                            if (I) {
                                let N = Oe(C, F, store.flowdata, "m");
                                N == null && (N = t.columnOperation + (F - _ + 1)),
                                    A += '<option value="' + F + '">' + N + "</option>"
                            } else
                                A += '<option value="' + F + '">' + columnIndexToLetters(F) + "</option>";
                        $("#luckysheet-sort-dialog table").append(`
                    <tr class="luckysheet-sort-dialog-tr">
                        <td><span class="luckysheet-sort-item-close" onclick="$(this).parent().parent().remove();"><i class="fa fa-times"
                                    aria-hidden="true"></i></span>${t.secondaryTitle} <select
                                name="sort_${R}">${A}</select> </td>
                        <td>
                            <div><label><input value="asc" type="radio" checked="checked"
                                        name="sort_${R}"><span>${t.asc}A-Z</span></label></div>
                            <div><label><input value="desc" type="radio" name="sort_${R}"><span>${t.desc}Z-A</span></label>
                            </div>
                        </td>
                    </tr>
                `),
                            $("#luckysheet-sort-dialog table").data("itemcount", R)
                    }),
                    $("#luckysheet-sort-haveheader").change(function () {
                        let x = store.luckysheet_select_save[0]
                            , C = x.row[0]
                            , S = x.row[1]
                            , _ = x.column[0]
                            , T = x.column[1]
                            , A = $(this).is(":checked")
                            , R = "";
                        for (let I = _; I <= T; I++)
                            if (A) {
                                let F = Oe(C, I, store.flowdata, "m");
                                F == null && (F = t.columnOperation + (I - _ + 1)),
                                    R += '<option value="' + I + '">' + F + "</option>"
                            } else
                                R += '<option value="' + I + '">' + columnIndexToLetters(I) + "</option>";
                        $("#luckysheet-sort-dialog tr select").each(function () {
                            $(this).html(R)
                        })
                    }),
                    $("#luckysheet-sort-modal-confirm").click(function () {
                        if (store.luckysheet_select_save.length > 1) {
                            de() ? alert(t.noRangeError) : tooltip.info(t.noRangeError, "");
                            return
                        }
                        let x = editor.deepCopyFlowData(store.flowdata), C = store.luckysheet_select_save[0], S = C.row[0], _ = C.row[1], T = C.column[0], A = C.column[1], R = $("#luckysheet-sort-haveheader").is(":checked"), I;
                        R ? I = S + 1 : I = S;
                        let F = !1
                            , N = [];
                        for (let E = I; E <= _; E++) {
                            let P = [];
                            for (let z = T; z <= A; z++) {
                                if (x[E][z] != null && x[E][z].mc != null) {
                                    F = !0;
                                    break
                                }
                                P.push(x[E][z])
                            }
                            N.push(P)
                        }
                        if (F) {
                            de() ? alert(t.mergeError) : tooltip.info(t.mergeError, "");
                            return
                        }
                        let K = [];
                        $($("#luckysheet-sort-dialog table tr").toArray().reverse()).each(function () {
                            let E = $(this).find("select").val()
                                , P = $(this).find("input:radio:checked").val();
                            E -= T,
                                K.push({ i: E, asc: P == "asc" })
                        });
                        N = sortRows(N, K);
                        for (let E = I; E <= _; E++)
                            for (let P = T; P <= A; P++)
                                x[E][P] = N[E - I][P - T];
                        let D = {};
                        if (store.config.rowlen != null) {
                            let E = lsDeepCopyObject(store.config);
                            E = yl(x, I, _, E),
                                D = {
                                    cfg: E,
                                    RowlChange: !0
                                }
                        }
                        refreshGrid(x, [{
                            row: [I, _],
                            column: [T, A]
                        }], D),
                            $("#luckysheet-sort-dialog").hide(),
                            $("#luckysheet-modal-dialog-mask").hide()
                    })
            }
            let d = "";
            for (let w = s; w <= u; w++)
                d += '<option value="' + w + '">' + columnIndexToLetters(w) + "</option>";
            $("#luckysheet-sort-dialog select").html(d),
                $("#luckysheet-sort-dialog .luckysheet-sort-dialog-tr").remove(),
                $("#luckysheet-sort-haveheader").prop("checked", !1),
                $("#luckysheet-sort-dialog input:radio:first").prop("checked", "checked"),
                $("#luckysheet-sort-dialog .luckysheet-modal-dialog-title-text").html(t.sortRangeTitle + "<span>" + columnIndexToLetters(s) + (a + 1) + "</span>" + t.sortRangeTitleTo + "<span>" + columnIndexToLetters(u) + (o + 1) + "</span>");
            let f = $("#luckysheet-sort-dialog")
                , m = f.outerHeight()
                , g = f.outerWidth()
                , y = $(window).width()
                , v = $(window).height()
                , k = $(document).scrollLeft()
                , b = $(document).scrollTop();
            $("#luckysheet-sort-dialog-tablec").css("max-height", (v - m) / 2),
                $("#luckysheet-sort-dialog").css({
                    left: (y + k - g) / 2,
                    top: (v + b - m) / 2
                }).show(),
                $("#luckysheet-modal-dialog-mask").show(),
                a < o && setTimeout(function () {
                    let w = store.flowdata[a]
                        , x = store.flowdata[a + 1]
                        , C = !1;
                    for (let S = s; S <= u; S++) {
                        let _ = er(w[S])
                            , T = er(x[S]);
                        _ != T && (C = !0)
                    }
                    C && $("#luckysheet-sort-haveheader").prop("checked", !0).change()
                }, 10)
        })
    }
    var Lm = lazyInit(() => {
        jt();
        Xt();
        _l();
        ht();
        dr();
        Mt();
        Hr();
        Gt();
        Yt();
        ia();
        el();
        Kt();
        zr();
        Ze();
        vt()
    }
    );

export { Lm, Pm };
