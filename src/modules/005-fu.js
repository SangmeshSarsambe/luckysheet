import { lazyInit } from "./000-runtime-header.js";

    var du, fu = lazyInit(() => {
        du = {
            container: "luckysheet",
            loading: {},
            column: 60,
            row: 84,
            allowCopy: !0,
            showtoolbar: !0,
            showinfobar: !0,
            showsheetbar: !0,
            showstatisticBar: !0,
            pointEdit: !1,
            pointEditUpdate: null,
            pointEditZoom: 1,
            data: [{
                name: "Sheet1",
                color: "",
                status: "1",
                order: "0",
                data: [],
                config: {},
                index: 0
            }, {
                name: "Sheet2",
                color: "",
                status: "0",
                order: "1",
                data: [],
                config: {},
                index: 1
            }, {
                name: "Sheet3",
                color: "",
                status: "0",
                order: "2",
                data: [],
                config: {},
                index: 2
            }],
            title: "Luckysheet Demo",
            userInfo: !1,
            userMenuItem: [{
                url: "www.baidu.com",
                icon: '<i class="fa fa-folder" aria-hidden="true"></i>',
                name: "\u6211\u7684\u8868\u683C"
            }, {
                url: "www.baidu.com",
                icon: '<i class="fa fa-sign-out" aria-hidden="true"></i>',
                name: "\u9000\u51FA\u767B\u9646"
            }],
            myFolderUrl: "www.baidu.com",
            config: {},
            fullscreenmode: !0,
            devicePixelRatio: window.devicePixelRatio,
            allowEdit: !0,
            loadUrl: "",
            loadSheetUrl: "",
            gridKey: "",
            updateUrl: "",
            updateImageUrl: "",
            allowUpdate: !1,
            functionButton: "",
            showConfigWindowResize: !0,
            enableAddRow: !0,
            enableAddBackTop: !0,
            autoFormatw: !1,
            accuracy: void 0,
            pageInfo: {
                queryExps: "",
                reportId: "",
                fields: "",
                mobile: "",
                frezon: "",
                currentPage: "",
                totalPage: 10,
                pageUrl: ""
            },
            editMode: !1,
            beforeCreateDom: null,
            fireMousedown: null,
            lang: "en",
            plugins: [],
            forceCalculation: !1,
            rowHeaderWidth: 46,
            columnHeaderHeight: 20,
            defaultColWidth: 73,
            defaultRowHeight: 19,
            defaultFontSize: 10,
            limitSheetNameLength: !0,
            defaultSheetNameMaxLength: 31,
            sheetFormulaBar: !0,
            showtoolbarConfig: {},
            showsheetbarConfig: {},
            showstatisticBarConfig: {},
            cellRightClickConfig: {},
            sheetRightClickConfig: {},
            imageUpdateMethodConfig: {},
            // (custom) AI assistant (modules/126-ai-assistant.js): enabled shows the toolbar
            // button, url is the server endpoint, mock answers locally without a server
            ai: { enabled: !0, url: "/ai/chat", mock: !0 }
        }
    }
    );

export { du, fu };
