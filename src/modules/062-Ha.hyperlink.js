import { Ie } from "./000-runtime-header.js";
import { Ze, h } from "./002-Ze.store.js";
import { Q, vt } from "./010-vt.locale-index.js";
import { ft, jt } from "./012-jt.js";
import { Et, K } from "./013-Et.store-getters.js";
import { Kt, lsDeepCopyObject, we } from "./026-Kt.flowdata-control.js";
import { Oe, Yt } from "./030-Yt.js";
import { Xl, kt, nt, wt } from "./032-Xl.js";
import { Hl, W } from "./053-Hl.freeze.js";
import { Gt, He } from "./063-Gt.refresh-undo.js";
import { Jt, ne } from "./065-Jt.server-sync.js";
import { U, el } from "./066-el.dialogs.js";
import { gl, ve } from "./077-gl.sheet-manage.js";
import { Ht, p } from "./078-Ht.formula-engine.js";
import { Xt, tt } from "./093-Xt.js";
import { be, nl } from "./098-nl.menu-button.js";
import { ht, xe } from "./099-ht.js";

    var vp, Cl, Ha = Ie(() => {
        ht();
        Yt();
        Gt();
        Xl();
        Ht();
        el();
        Kt();
        jt();
        Xt();
        Jt();
        gl();
        Hl();
        nl();
        Et();
        vt();
        Ze();
        vp = {
            item: {
                linkType: "external",
                linkAddress: "",
                linkTooltip: ""
            },
            hyperlink: null,
            createDialog: function () {
                let e = this
                    , n = Q()
                    , t = n.insertLink
                    , l = n.toolbar
                    , a = n.button;
                $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-insertLink-dialog").remove();
                let o = "";
                h.luckysheetfile.forEach(k => {
                    o += `<option value="${k.name}">${k.name}</option>`
                }
                );
                let s = `<div class="box">
                            <div class="box-item">
                                <label for="luckysheet-insertLink-dialog-linkText">${t.linkText}\uFF1A</label>
                                <input type="text" id="luckysheet-insertLink-dialog-linkText"/>
                            </div>
                            <div class="box-item">
                                <label for="luckysheet-insertLink-dialog-linkType">${t.linkType}\uFF1A</label>
                                <select id="luckysheet-insertLink-dialog-linkType">
                                    <option value="external">${t.external}</option>
                                    <option value="internal">${t.internal}</option>
                                </select>
                            </div>
                            <div class="show-box show-box-external">
                                <div class="box-item">
                                    <label for="luckysheet-insertLink-dialog-linkAddress">${t.linkAddress}\uFF1A</label>
                                    <input type="text" id="luckysheet-insertLink-dialog-linkAddress" placeholder="${t.placeholder1}" />
                                </div>
                            </div>
                            <div class="show-box show-box-internal">
                                <div class="box-item">
                                    <label for="luckysheet-insertLink-dialog-linkSheet">${t.linkSheet}\uFF1A</label>
                                    <select id="luckysheet-insertLink-dialog-linkSheet">
                                        ${o}
                                    </select>
                                </div>
                                <div class="box-item">
                                    <label for="luckysheet-insertLink-dialog-linkCell">${t.linkCell}\uFF1A</label>
                                    <input type="text" id="luckysheet-insertLink-dialog-linkCell" value="A1" placeholder="${t.placeholder2}" />
                                </div>
                            </div>
                            <div class="box-item">
                                <label for="luckysheet-insertLink-dialog-linkTooltip">${t.linkTooltip}\uFF1A</label>
                                <input type="text" id="luckysheet-insertLink-dialog-linkTooltip" placeholder="${t.placeholder3}" />
                            </div>
                        </div>`;
                $("body").append(xe(ft, {
                    id: "luckysheet-insertLink-dialog",
                    addclass: "luckysheet-insertLink-dialog",
                    title: l.insertLink,
                    content: s,
                    botton: `<button id="luckysheet-insertLink-dialog-confirm" class="btn btn-primary">${a.confirm}</button>
                        <button class="btn btn-default luckysheet-model-close-btn">${a.cancel}</button>`,
                    style: "z-index:100003"
                }));
                let u = $("#luckysheet-insertLink-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 350).end()
                    , d = u.outerHeight()
                    , f = u.outerWidth()
                    , m = $(window).width()
                    , g = $(window).height()
                    , y = $(document).scrollLeft()
                    , v = $(document).scrollTop();
                $("#luckysheet-insertLink-dialog").css({
                    left: (m + y - f) / 2,
                    top: (g + v - d) / 3
                }).show(),
                    e.dataAllocation()
            },
            init: function () {
                let e = this
                    , t = Q().insertLink;
                $(document).off("change.linkType").on("change.linkType", "#luckysheet-insertLink-dialog-linkType", function (l) {
                    let a = this.value;
                    $("#luckysheet-insertLink-dialog .show-box").hide(),
                        $("#luckysheet-insertLink-dialog .show-box-" + a).show()
                }),
                    $(document).off("click.confirm").on("click.confirm", "#luckysheet-insertLink-dialog-confirm", function (l) {
                        let a = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
                            , o = a.row_focus || a.row[0]
                            , s = a.column_focus || a.column[0]
                            , u = $("#luckysheet-insertLink-dialog-linkText").val()
                            , d = $("#luckysheet-insertLink-dialog-linkType").val()
                            , f = $("#luckysheet-insertLink-dialog-linkAddress").val()
                            , m = $("#luckysheet-insertLink-dialog-linkSheet").val()
                            , g = $("#luckysheet-insertLink-dialog-linkCell").val()
                            , y = $("#luckysheet-insertLink-dialog-linkTooltip").val();
                        if (d == "external") {
                            if (/^http[s]?:\/\//.test(f) || (f = "https://" + f),
                                !/^http[s]?:\/\/([\w\-\.]+)+[\w-]*([\w\-\.\/\?%&=]+)?$/ig.test(f)) {
                                U.info('<i class="fa fa-exclamation-triangle"></i>', t.tooltipInfo1);
                                return
                            }
                        } else {
                            if (!p.iscelldata(g)) {
                                U.info('<i class="fa fa-exclamation-triangle"></i>', t.tooltipInfo2);
                                return
                            }
                            f = m + "!" + g
                        }
                        (u == null || u.replace(/\s/g, "") == "") && (u = f);
                        let v = {
                            linkType: d,
                            linkAddress: f,
                            linkTooltip: y
                        }
                            , k = lsDeepCopyObject(e.hyperlink)
                            , b = lsDeepCopyObject(e.hyperlink);
                        b[o + "_" + s] = v;
                        let w = we.deepCopyFlowData(h.flowdata)
                            , x = w[o][s];
                        x == null && (x = {}),
                            x.fc = "rgb(0, 0, 255)",
                            x.un = 1,
                            x.v = x.m = u,
                            w[o][s] = x,
                            e.ref(k, b, h.currentSheetIndex, w, [{
                                row: [o, o],
                                column: [s, s]
                            }]),
                            $("#luckysheet-modal-dialog-mask").hide(),
                            $("#luckysheet-insertLink-dialog").hide()
                    })
            },
            dataAllocation: function () {
                let e = this
                    , n = h.luckysheet_select_save[h.luckysheet_select_save.length - 1]
                    , t = n.row_focus || n.row[0]
                    , l = n.column_focus || n.column[0]
                    , o = (e.hyperlink || {})[t + "_" + l] || {}
                    , s = Oe(t, l, null, "m");
                $("#luckysheet-insertLink-dialog-linkText").val(s);
                let u = o.linkType || "external";
                $("#luckysheet-insertLink-dialog-linkType").val(u),
                    $("#luckysheet-insertLink-dialog .show-box").hide(),
                    $("#luckysheet-insertLink-dialog .show-box-" + u).show();
                let d = o.linkAddress || "";
                if (u == "external")
                    $("#luckysheet-insertLink-dialog-linkAddress").val(d);
                else if (p.iscelldata(d)) {
                    let m = d.split("!")[0]
                        , g = d.split("!")[1];
                    $("#luckysheet-insertLink-dialog-linkSheet").val(m),
                        $("#luckysheet-insertLink-dialog-linkCell").val(g)
                }
                let f = o.linkTooltip || "";
                $("#luckysheet-insertLink-dialog-linkTooltip").val(f)
            },
            cellFocus: function (e, n) {
                let t = this;
                if (t.hyperlink == null || t.hyperlink[e + "_" + n] == null)
                    return;
                let l = t.hyperlink[e + "_" + n];
                if (l.linkType == "external")
                    window.open(l.linkAddress);
                else {
                    let a = p.getcellrange(l.linkAddress)
                        , o = a.sheetIndex
                        , s = [{
                            row: a.row,
                            column: a.column
                        }];
                    o != h.currentSheetIndex && ($("#luckysheet-sheet-area div.luckysheet-sheets-item").removeClass("luckysheet-sheets-item-active"),
                        $("#luckysheet-sheets-item" + o).addClass("luckysheet-sheets-item-active"),
                        ve.changeSheet(o)),
                        h.luckysheet_select_save = s,
                        tt(!0);
                    let u = a.row[0] - 1 == -1 ? 0 : h.visibledatarow[a.row[0] - 1]
                        , d = a.column[0] - 1 == -1 ? 0 : h.visibledatacolumn[a.column[0] - 1];
                    $("#luckysheet-scrollbar-x").scrollLeft(d),
                        $("#luckysheet-scrollbar-y").scrollTop(u)
                }
            },
            overshow: function (e) {
                let n = this;
                if ($("#luckysheet-hyperlink-overshow").remove(),
                    $(e.target).closest("#luckysheet-cell-main").length == 0)
                    return;
                let t = nt(e.pageX, e.pageY)
                    , l = $("#luckysheet-cell-main").scrollLeft()
                    , a = $("#luckysheet-cell-main").scrollTop()
                    , o = t[0] + l
                    , s = t[1] + a;
                if (W.freezenverticaldata != null && t[0] < W.freezenverticaldata[0] - W.freezenverticaldata[2] || W.freezenhorizontaldata != null && t[1] < W.freezenhorizontaldata[0] - W.freezenhorizontaldata[2])
                    return;
                let u = wt(s)[2]
                    , d = kt(o)[2]
                    , f = be.mergeborer(h.flowdata, u, d);
                if (f && (u = f.row[2],
                    d = f.column[2]),
                    n.hyperlink == null || n.hyperlink[u + "_" + d] == null)
                    return;
                let m = n.hyperlink[u + "_" + d]
                    , g = m.linkTooltip;
                (g == null || g.replace(/\s/g, "") == "") && (g = m.linkAddress);
                let y = h.visibledatarow[u]
                    , v = u - 1 == -1 ? 0 : h.visibledatarow[u - 1]
                    , k = h.visibledatacolumn[d]
                    , b = d - 1 == -1 ? 0 : h.visibledatacolumn[d - 1];
                f && (y = f.row[1],
                    v = f.row[0],
                    k = f.column[1],
                    b = f.column[0]);
                let w = `<div id="luckysheet-hyperlink-overshow" style="background:#fff;padding:5px 10px;border:1px solid #000;box-shadow:2px 2px #999;position:absolute;left:${b}px;top:${y + 5}px;z-index:100;">
                        <div>${g}</div>
                        <div>\u5355\u51FB\u9F20\u6807\u53EF\u4EE5\u8FFD\u8E2A</div>
                    </div>`;
                $(w).appendTo($("#luckysheet-cell-main"))
            },
            ref: function (e, n, t, l, a) {
                let o = this;
                if (h.clearjfundo) {
                    h.jfundo.length = 0;
                    let s = {};
                    s.type = "updateHyperlink",
                        s.sheetIndex = t,
                        s.historyHyperlink = e,
                        s.currentHyperlink = n,
                        s.data = h.flowdata,
                        s.curData = l,
                        s.range = a,
                        h.jfredo.push(s)
                }
                o.hyperlink = n,
                    h.luckysheetfile[K(t)].hyperlink = n,
                    h.flowdata = l,
                    we.webWorkerFlowDataCache(h.flowdata),
                    h.luckysheetfile[K(t)].data = h.flowdata,
                    ne.allowUpdate && (ne.saveParam("all", t, n, {
                        k: "hyperlink"
                    }),
                        ne.historyParam(h.flowdata, t, a[0])),
                    setTimeout(function () {
                        He()
                    }, 1)
            }
        },
            Cl = vp
    }
    );

export { Cl, Ha };
