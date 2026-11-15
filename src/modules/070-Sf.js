import { lazyInit } from "./000-runtime-header.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Cu, Eu, Fu, Mu, Ou, Ru, Su, Tu, Wi, Yi, _u, jt } from "./012-jt.js";
import { Kt } from "./026-Kt.flowdata-control.js";
import { Yt } from "./030-Yt.js";
import { Ti, gn } from "./034-Ti.js";
import { jr } from "./050-jr.postil.js";
import { ht, xe } from "./099-ht.js";

    function vc(e, n, t, l, a) {
        let o = _u();
        o = xe(o, {
            logotitle: a
        }),
            o = xe(o, {
                menu: Ou()
            });
        let s = Cu;
        store.config == null && (store.config = {}),
            gn(n, e);
        let d = getLocale().info
            , f = '<button id="luckysheet-bottom-add-row" class="btn btn-default">' + d.add + '</button><input id="luckysheet-bottom-add-row-input" type="text" class="luckysheet-datavisual-config-input luckysheet-mousedown-cancel" placeholder="' + (settings.addRowCount || 100) + '"><span style="font-size: 14px;">' + d.row + '</span><span style="font-size: 14px;color: #9c9c9c;">(' + d.addLast + ")</span>"
            , m = ' <button id="luckysheet-bottom-bottom-top" class="btn btn-default" style="">' + d.backTop + "</button>"
            , g = xe(d.pageInfo, {
                total: settings.total ? settings.total : "",
                totalPage: settings.pageInfo.totalPage ? settings.pageInfo.totalPage : "",
                currentPage: settings.pageInfo.currentPage ? settings.pageInfo.currentPage : ""
            })
            , y = ' <span id="luckysheet-bottom-page-info" style="font-size: 14px;color: #f34141;">' + g + '</span> <button id="luckysheet-bottom-page-next" class="btn btn-danger" style="">\u4E0B\u4E00\u9875</button>'
            , v = ' <span id="luckysheet-bottom-page-info" style="font-size: 14px;color: #f34141;">' + g + "</span>"
            , k = "";
        settings.enableAddRow && (k += f),
            settings.enablePage && (parseInt(settings.pageInfo.totalPage) == 1 ? k += v : k += y),
            settings.enableAddBackTop && (k += m);
        let b = xe('<div id="luckysheetcoltable_0" class="luckysheet-cell-flow-col"> <div id ="luckysheet-sheettable_0" class="luckysheet-cell-sheettable" style="height:${height}px;width:${width}px;"></div><div id="luckysheet-bottom-controll-row" class="luckysheet-bottom-controll-row"> ' + k + " </div> </div>", {
            height: store.rh_height,
            width: store.ch_width - 1
        })
            , w = xe(Ru, {
                width: store.ch_width,
                index: 0,
                column: ""
            });
        s = xe(s, {
            width: store.ch_width,
            flow: b,
            index: 0
        }),
            o = xe(o, {
                flow: s,
                rowHeader: "<div style='height:" + store.rh_height + "px' id='luckysheetrowHeader_0' class='luckysheetsheetchange'></div>",
                columnHeader: w,
                functionButton: settings.functionButton
            }),
            $("#" + store.container).append(o),
            $("#luckysheet-scrollbar-x div").width(store.ch_width),
            $("#luckysheet-scrollbar-y div").height(store.rh_height + store.columnHeaderHeight - store.cellMainSrollBarSize - 3),
            $("body").append(Fu),
            $("body").append(Tu),
            $("body").append(Su()),
            $("body").append(Mu),
            $("body").append(xe(Wi(), {
                menuid: "filter"
            })),
            $("body").append(xe(Yi(), {
                menuid: "filter"
            })),
            $("body").append(Eu()),
            $("#luckysheet-rows-h").width(store.rowHeaderWidth - 1.5),
            $("#luckysheet-cols-h-c").height(store.columnHeaderHeight - 1.5),
            $("#luckysheet-left-top").css({
                width: store.rowHeaderWidth - 1.5,
                height: store.columnHeaderHeight - 1.5
            }),
            $("#luckysheet_info_detail_input").val(settings.title)
    }
    var Sf = lazyInit(() => {
        jt();
        Sl();
        jr();
        Yt();
        Kt();
        Ti();
        ht();
        Ze();
        vt()
    }
    );

export { Sf, vc };
