import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { ft, jt } from "./012-jt.js";
import { Et, sheetPosition } from "./013-Et.store-getters.js";
import { Qr, Sn } from "./014-Sn.store-setters.js";
import { lsDeepCopyObject } from "./026-Kt.flowdata-control.js";
import { Xl, nt } from "./032-Xl.js";
import { methods, Pl } from "./049-Pl.js";
import { $t, rr } from "./054-rr.js";
import { It, _l } from "./055-_l.js";
import { Jt, server } from "./065-Jt.server-sync.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { ht, xe } from "./099-ht.js";

    var Ys, Re, Vr = lazyInit(() => {
        Xl();
        Jt();
        rr();
        jt();
        _l();
        Et();
        Sn();
        ht();
        Ze();
        vt();
        el();
        Pl();
        Ys = {
            imgItem: {
                type: "3",
                src: "",
                originWidth: null,
                originHeight: null,
                default: {
                    width: null,
                    height: null,
                    left: null,
                    top: null
                },
                crop: {
                    width: null,
                    height: null,
                    offsetLeft: 0,
                    offsetTop: 0
                },
                isFixedPos: !1,
                fixedLeft: null,
                fixedTop: null,
                border: {
                    width: 0,
                    radius: 0,
                    style: "solid",
                    color: "#000"
                }
            },
            images: null,
            currentImgId: null,
            currentWinW: null,
            currentWinH: null,
            resize: null,
            resizeXY: null,
            move: !1,
            moveXY: null,
            cropChange: null,
            cropChangeXY: null,
            cropChangeObj: null,
            copyImgItemObj: null,
            insertImg: function (e) {
                let n = store.toJsonOptions && store.toJsonOptions.uploadImage;
                if (typeof n == "function")
                    n(e).then(t => {
                        Ys._insertImg(t)
                    }
                    ).catch(t => {
                        tooltip.info('<i class="fa fa-exclamation-triangle"></i>', "\u56FE\u7247\u4E0A\u4F20\u5931\u8D25")
                    }
                    );
                else {
                    let t = new FileReader;
                    t.readAsDataURL(e),
                        t.onload = function (l) {
                            let a = l.target.result;
                            Ys._insertImg(a),
                                $("#luckysheet-imgUpload").val("")
                        }
                }
            },
            _insertImg: function (e) {
                let n = this
                    , t = store.luckysheet_select_save[store.luckysheet_select_save.length - 1]
                    , l = t.row_focus || 0
                    , a = t.column_focus || 0
                    , o = a == 0 ? 0 : store.visibledatacolumn[a - 1]
                    , s = l == 0 ? 0 : store.visibledatarow[l - 1]
                    , u = new Image;
                u.onload = function () {
                    let f = u.width
                        , m = u.height
                        , g = {
                            src: e,
                            left: o,
                            top: s,
                            originWidth: f,
                            originHeight: m
                        };
                    n.addImgItem(g)
                }
                    ;
                let d = store.toJsonOptions && store.toJsonOptions.imageUrlHandle;
                u.src = typeof d == "function" ? d(e) : e
            },
            generateRandomId: function (e) {
                e == null && (e = "img");
                let n = window.navigator.userAgent.replace(/[^a-zA-Z0-9]/g, "").split("")
                    , t = "";
                for (let a = 0; a < 12; a++)
                    t += n[Math.round(Math.random() * (n.length - 1))];
                let l = new Date().getTime();
                return e + "_" + t + "_" + l
            },
            modelHtml: function (e, n) {
                let t = this
                    , l = store.toJsonOptions && store.toJsonOptions.imageUrlHandle
                    , a = typeof l == "function" ? l(n.src) : n.src
                    , o = t.getImgItemParam(n)
                    , s = o.width
                    , u = o.height
                    , d = o.left
                    , f = o.top
                    , m = o.position
                    , g = n.border.width;
                return `<div id="${e}" class="luckysheet-modal-dialog luckysheet-modal-dialog-image" style="width:${s}px;height:${u}px;padding:0;position:${m};left:${d}px;top:${f}px;z-index:200;">
                    <div class="luckysheet-modal-dialog-content" style="width:100%;height:100%;overflow:hidden;position:relative;">
                        <img src="${a}" style="position:absolute;width:${n.default.width * store.zoomRatio}px;height:${n.default.height * store.zoomRatio}px;left:${-n.crop.offsetLeft * store.zoomRatio}px;top:${-n.crop.offsetTop * store.zoomRatio}px;" />
                    </div>
                    <div class="luckysheet-modal-dialog-border" style="border:${g}px ${n.border.style} ${n.border.color};border-radius:${n.border.radius * store.zoomRatio}px;position:absolute;left:${-g}px;right:${-g}px;top:${-g}px;bottom:${-g}px;"></div>
                </div>`
            },
            getSliderHtml: function () {
                let e = getLocale().imageText;
                return `<div id="luckysheet-modal-dialog-slider-imageCtrl" class="luckysheet-modal-dialog-slider luckysheet-modal-dialog-slider-imageCtrl" style="display:block;">
                    <div class="luckysheet-modal-dialog-slider-title">
                        <span>${e.imageSetting}</span>
                        <span class="luckysheet-model-close-btn" title="${e.close}">
                            <i class="fa fa-times" aria-hidden="true"></i>
                        </span>
                    </div>
                    <div class="luckysheet-modal-dialog-slider-content">
                        <div class="slider-box">
                            <div class="slider-box-title">${e.conventional}</div>
                            <div class="slider-box-radios">
                                <div class="radio-item">
                                    <input type="radio" id="imgItemType1" name="imgItemType" value="1">
                                    <label for="imgItemType1">${e.moveCell1}</label>
                                </div>
                                <div class="radio-item">
                                    <input type="radio" id="imgItemType2" name="imgItemType" value="2">
                                    <label for="imgItemType2">${e.moveCell2}</label>
                                </div>
                                <div class="radio-item">
                                    <input type="radio" id="imgItemType3" name="imgItemType" value="3">
                                    <label for="imgItemType3">${e.moveCell3}</label>
                                </div>
                            </div>
                            <div class="slider-box-checkbox">
                                <input type="checkbox" id="imgItemIsFixedPos">
                                <label for="imgItemIsFixedPos">${e.fixedPos}</label>
                            </div>
                        </div>
                        <div class="slider-box">
                            <div class="slider-box-title">${e.border}</div>
                            <div class="slider-box-borderConfig">
                                <div class="border-item">
                                    <label>${e.width}</label>
                                    <input type="number" id="imgItemBorderWidth" min="0">
                                </div>
                                <div class="border-item">
                                    <label>${e.radius}</label>
                                    <input type="number" id="imgItemBorderRadius" min="0">
                                </div>
                                <div class="border-item">
                                    <label>${e.style}</label>
                                    <select id="imgItemBorderStyle">
                                        <option value="solid">${e.solid}</option>
                                        <option value="dashed">${e.dashed}</option>
                                        <option value="dotted">${e.dotted}</option>
                                        <option value="double">${e.double}</option>
                                    </select>
                                </div>
                                <div class="border-item">
                                    <label>${e.color}</label>
                                    <div id="imgItemBorderColor" class="imgItemBorderColor">
                                        <span></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`
            },
            sliderHtmlShow: function () {
                let e = this;
                $("#luckysheet-modal-dialog-slider-imageCtrl").remove();
                let n = e.getSliderHtml();
                $("body").append(n),
                    $t();
                let t = e.images[e.currentImgId]
                    , l = t.type;
                $("#luckysheet-modal-dialog-slider-imageCtrl #imgItemType" + l).prop("checked", !0);
                let a = t.isFixedPos;
                $("#luckysheet-modal-dialog-slider-imageCtrl #imgItemIsFixedPos").prop("checked", a);
                let o = t.border;
                $("#luckysheet-modal-dialog-slider-imageCtrl #imgItemBorderWidth").val(o.width),
                    $("#luckysheet-modal-dialog-slider-imageCtrl #imgItemBorderRadius").val(o.radius),
                    $("#luckysheet-modal-dialog-slider-imageCtrl #imgItemBorderStyle").val(o.style),
                    $("#luckysheet-modal-dialog-slider-imageCtrl #imgItemBorderColor span").css("background-color", o.color).attr("title", o.color),
                    e.init()
            },
            colorSelectDialog: function (e) {
                let n = getLocale()
                    , t = n.button
                    , l = n.toolbar
                    , a = n.imageCtrl;
                $("#luckysheet-modal-dialog-mask").show(),
                    $("#luckysheet-imageCtrl-colorSelect-dialog").remove(),
                    $("body").append(xe(ft, {
                        id: "luckysheet-imageCtrl-colorSelect-dialog",
                        addclass: "luckysheet-imageCtrl-colorSelect-dialog",
                        title: a.borderTile,
                        content: `<div class="currenColor">
                            ${a.borderCur}:<span title="${e}" style="background-color:${e}"></span>
                        </div>
                        <div class="colorshowbox"></div>`,
                        botton: `<button id="luckysheet-imageCtrl-colorSelect-dialog-confirm" class="btn btn-primary">${t.confirm}</button>
                        <button class="btn btn-default luckysheet-model-close-btn">${t.cancel}</button>`,
                        style: "z-index:100003"
                    }));
                let o = $("#luckysheet-imageCtrl-colorSelect-dialog").find(".luckysheet-modal-dialog-content").css("min-width", 300).end()
                    , s = o.outerHeight()
                    , u = o.outerWidth()
                    , d = $(window).width()
                    , f = $(window).height()
                    , m = $(document).scrollLeft()
                    , g = $(document).scrollTop();
                $("#luckysheet-imageCtrl-colorSelect-dialog").css({
                    left: (d + m - u) / 2,
                    top: (f + g - s) / 3
                }).show(),
                    $("#luckysheet-imageCtrl-colorSelect-dialog").find(".colorshowbox").spectrum({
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
                        cancelText: t.cancel,
                        chooseText: l.confirmColor,
                        togglePaletteMoreText: l.customColor,
                        togglePaletteLessText: l.collapse,
                        togglePaletteOnly: !0,
                        clearText: l.clearText,
                        noColorSelectedText: l.noColorSelectedText,
                        localStorageKey: "spectrum.textcolor" + server.gridKey,
                        palette: [["#000", "#444", "#666", "#999", "#ccc", "#eee", "#f3f3f3", "#fff"], ["#f00", "#f90", "#ff0", "#0f0", "#0ff", "#00f", "#90f", "#f0f"], ["#f4cccc", "#fce5cd", "#fff2cc", "#d9ead3", "#d0e0e3", "#cfe2f3", "#d9d2e9", "#ead1dc"], ["#ea9999", "#f9cb9c", "#ffe599", "#b6d7a8", "#a2c4c9", "#9fc5e8", "#b4a7d6", "#d5a6bd"], ["#e06666", "#f6b26b", "#ffd966", "#93c47d", "#76a5af", "#6fa8dc", "#8e7cc3", "#c27ba0"], ["#c00", "#e69138", "#f1c232", "#6aa84f", "#45818e", "#3d85c6", "#674ea7", "#a64d79"], ["#900", "#b45f06", "#bf9000", "#38761d", "#134f5c", "#0b5394", "#351c75", "#741b47"], ["#600", "#783f04", "#7f6000", "#274e13", "#0c343d", "#073763", "#20124d", "#4c1130"]],
                        move: function (y) {
                            y != null ? y = y.toHexString() : y = "#000",
                                $("#luckysheet-imageCtrl-colorSelect-dialog .currenColor span").css("background-color", y).attr("title", y)
                        }
                    })
            },
            init: function () {
                let e = this;
                $("#luckysheet-modal-dialog-slider-imageCtrl .luckysheet-model-close-btn").click(function () {
                    $("#luckysheet-modal-dialog-slider-imageCtrl").hide(),
                        $t()
                }),
                    $("#luckysheet-modal-dialog-slider-imageCtrl").off("change.radio").on("change.radio", ".radio-item input[type=radio][name=imgItemType]", function () {
                        e.configChange("type", this.value)
                    }),
                    $("#luckysheet-modal-dialog-slider-imageCtrl").off("change.checkbox").on("change.checkbox", ".slider-box-checkbox input[type=checkbox]", function () {
                        e.configChange("fixedPos", this.checked)
                    }),
                    $("#luckysheet-modal-dialog-slider-imageCtrl").off("change.borderWidth").on("change.borderWidth", "#imgItemBorderWidth", function () {
                        e.configChange("border-width", this.valueAsNumber)
                    }),
                    $("#luckysheet-modal-dialog-slider-imageCtrl").off("change.borderRadius").on("change.borderRadius", "#imgItemBorderRadius", function () {
                        e.configChange("border-radius", this.valueAsNumber)
                    }),
                    $("#luckysheet-modal-dialog-slider-imageCtrl").off("change.borderStyle").on("change.borderStyle", "#imgItemBorderStyle", function () {
                        e.configChange("border-style", this.value)
                    }),
                    $("#luckysheet-modal-dialog-slider-imageCtrl").off("click.color").on("click.color", "#imgItemBorderColor", function () {
                        let n = $(this).find("span").attr("title");
                        e.colorSelectDialog(n)
                    }),
                    $(document).off("click.selectColorConfirm").on("click.selectColorConfirm", "#luckysheet-imageCtrl-colorSelect-dialog-confirm", function () {
                        let n = $(this).parents("#luckysheet-imageCtrl-colorSelect-dialog");
                        $("#luckysheet-modal-dialog-mask").hide(),
                            n.hide();
                        let t = n.find(".currenColor span").attr("title");
                        $("#luckysheet-modal-dialog-slider-imageCtrl #imgItemBorderColor span").css("background-color", t).attr("title", t),
                            e.configChange("border-color", t)
                    }),
                    $("#luckysheet-image-showBoxs").off("mousedown.active").on("mousedown.active", ".luckysheet-modal-dialog-image", function (n) {
                        if (!It(store.currentSheetIndex, "editObjects", !1))
                            return;
                        $(this).hide();
                        let t = $(this).attr("id");
                        e.currentImgId != null && e.currentImgId != t && e.cancelActiveImgItem(),
                            e.currentImgId = t;
                        let l = e.images[t]
                            , a = e.getImgItemParam(l)
                            , o = a.width
                            , s = a.height
                            , u = a.left
                            , d = a.top
                            , f = a.position;
                        $("#luckysheet-modal-dialog-activeImage").show().css({
                            width: o,
                            height: s,
                            left: u,
                            top: d,
                            position: f
                        });
                        let m = store.toJsonOptions && store.toJsonOptions.imageUrlHandle
                            , g = typeof m == "function" ? m(l.src) : l.src;
                        $("#luckysheet-modal-dialog-activeImage .luckysheet-modal-dialog-content").css({
                            "background-image": "url(" + g + ")",
                            "background-size": l.default.width * store.zoomRatio + "px " + l.default.height * store.zoomRatio + "px",
                            "background-position": -l.crop.offsetLeft * store.zoomRatio + "px " + -l.crop.offsetTop * store.zoomRatio + "px"
                        }),
                            $("#luckysheet-modal-dialog-activeImage .luckysheet-modal-dialog-border").css({
                                "border-width": l.border.width * store.zoomRatio,
                                "border-style": l.border.style,
                                "border-color": l.border.color,
                                "border-radius": l.border.radius * store.zoomRatio,
                                left: -l.border.width * store.zoomRatio,
                                right: -l.border.width * store.zoomRatio,
                                top: -l.border.width * store.zoomRatio,
                                bottom: -l.border.width * store.zoomRatio
                            }),
                            e.sliderHtmlShow(),
                            n.stopPropagation()
                    }),
                    $("#luckysheet-modal-dialog-activeImage").off("mousedown.move").on("mousedown.move", ".luckysheet-modal-dialog-content", function (n) {
                        if (!It(store.currentSheetIndex, "editObjects", !1))
                            return;
                        $("#luckysheet-modal-dialog-slider-imageCtrl").is(":visible") || e.sliderHtmlShow(),
                            e.move = !0,
                            e.currentWinW = $("#luckysheet-cell-main")[0].scrollWidth,
                            e.currentWinH = $("#luckysheet-cell-main")[0].scrollHeight;
                        let t = $("#luckysheet-modal-dialog-activeImage").offset();
                        e.moveXY = [n.pageX - t.left, n.pageY - t.top],
                            Qr(!0),
                            n.stopPropagation()
                    }),
                    $("#luckysheet-modal-dialog-activeImage").off("mousedown.resize").on("mousedown.resize", ".luckysheet-modal-dialog-resize-item", function (n) {
                        if (!It(store.currentSheetIndex, "editObjects", !1))
                            return;
                        e.currentWinW = $("#luckysheet-cell-main")[0].scrollWidth,
                            e.currentWinH = $("#luckysheet-cell-main")[0].scrollHeight,
                            e.resize = $(this).data("type");
                        let t = $("#luckysheet-cell-main").scrollTop()
                            , l = $("#luckysheet-cell-main").scrollLeft()
                            , a = nt(n.pageX, n.pageY)
                            , o = a[0] + l
                            , s = a[1] + t
                            , u = $("#luckysheet-modal-dialog-activeImage").position()
                            , d = $("#luckysheet-modal-dialog-activeImage").width()
                            , f = $("#luckysheet-modal-dialog-activeImage").height();
                        e.resizeXY = [o, s, d, f, u.left + l, u.top + t, l, t],
                            Qr(!0),
                            n.stopPropagation()
                    }),
                    $("#luckysheet-modal-dialog-activeImage").off("mousedown.croppingEnter").on("mousedown.croppingEnter", ".luckysheet-modal-controll-crop", function (n) {
                        e.croppingEnter(),
                            n.stopPropagation()
                    }),
                    $("#luckysheet-modal-dialog-cropping").off("mousedown.croppingExit").on("mousedown.croppingExit", ".luckysheet-modal-controll-crop", function (n) {
                        e.croppingExit(),
                            n.stopPropagation()
                    }),
                    $("#luckysheet-modal-dialog-cropping").off("mousedown.cropChange").on("mousedown.cropChange", ".resize-item", function (n) {
                        e.cropChange = $(this).data("type");
                        let t = $("#luckysheet-cell-main").scrollTop()
                            , l = $("#luckysheet-cell-main").scrollLeft()
                            , a = nt(n.pageX, n.pageY)
                            , o = a[0] + l
                            , s = a[1] + t;
                        e.cropChangeXY = [o, s],
                            Qr(!0),
                            n.stopPropagation()
                    }),
                    $("#luckysheet-image-showBoxs").off("mousedown.restore").on("mousedown.restore", ".luckysheet-modal-controll-restore", function (n) {
                        e.restoreImgItem(),
                            n.stopPropagation()
                    }),
                    $("#luckysheet-image-showBoxs").off("mousedown.delete").on("mousedown.delete", ".luckysheet-modal-controll-del", function (n) {
                        e.removeImgItem(),
                            n.stopPropagation()
                    })
            },
            configChange: function (e, n) {
                let t = this
                    , l = t.images[t.currentImgId];
                switch (e) {
                    case "type":
                        l.type = n;
                        break;
                    case "fixedPos":
                        l.isFixedPos = n;
                        let a = t.getImgItemParam(l)
                            , o = a.width
                            , s = a.height
                            , u = a.left
                            , d = a.top
                            , f = a.position;
                        $("#luckysheet-modal-dialog-activeImage").show().css({
                            width: o,
                            height: s,
                            left: u,
                            top: d,
                            position: f
                        });
                        break;
                    case "border-width":
                        l.border.width = n,
                            $("#luckysheet-modal-dialog-activeImage .luckysheet-modal-dialog-border").css({
                                "border-width": n,
                                left: -n,
                                right: -n,
                                top: -n,
                                bottom: -n
                            });
                        break;
                    case "border-radius":
                        l.border.radius = n,
                            $("#luckysheet-modal-dialog-activeImage .luckysheet-modal-dialog-border").css("border-radius", n);
                        break;
                    case "border-style":
                        l.border.style = n,
                            $("#luckysheet-modal-dialog-activeImage .luckysheet-modal-dialog-border").css("border-style", n);
                        break;
                    case "border-color":
                        l.border.color = n,
                            $("#luckysheet-modal-dialog-activeImage .luckysheet-modal-dialog-border").css("border-color", n);
                        break
                }
                t.ref()
            },
            getImgItemParam(e) {
                let n = e.isFixedPos
                    , t = e.default.width * store.zoomRatio
                    , l = e.default.height * store.zoomRatio
                    , a = e.default.left * store.zoomRatio
                    , o = e.default.top * store.zoomRatio;
                (e.crop.width != t || e.crop.height != l) && (t = e.crop.width * store.zoomRatio,
                    l = e.crop.height * store.zoomRatio,
                    a += e.crop.offsetLeft * store.zoomRatio,
                    o += e.crop.offsetTop * store.zoomRatio);
                let s = "absolute";
                if (n) {
                    s = "fixed",
                        a = e.fixedLeft + e.crop.offsetLeft,
                        o = e.fixedTop + e.crop.offsetTop;
                    let u = store.rowHeaderWidth
                        , d = store.infobarHeight + store.toolbarHeight + store.calculatebarHeight + store.columnHeaderHeight;
                    a = (a - u) * store.zoomRatio + u,
                        o = (o - d) * store.zoomRatio + d
                }
                return {
                    width: t,
                    height: l,
                    left: a,
                    top: o,
                    position: s
                }
            },
            cancelActiveImgItem: function () {
                let e = this;
                $("#luckysheet-modal-dialog-activeImage").hide(),
                    $("#luckysheet-modal-dialog-cropping").hide(),
                    $("#luckysheet-modal-dialog-slider-imageCtrl").hide();
                let n = e.images[e.currentImgId]
                    , t = e.getImgItemParam(n)
                    , l = t.width
                    , a = t.height
                    , o = t.left
                    , s = t.top
                    , u = t.position;
                $("#" + e.currentImgId).show().css({
                    width: l,
                    height: a,
                    left: o,
                    top: s,
                    position: u
                }),
                    $("#" + e.currentImgId + " img").css({
                        width: n.default.width * store.zoomRatio,
                        height: n.default.height * store.zoomRatio,
                        left: -n.crop.offsetLeft * store.zoomRatio,
                        top: -n.crop.offsetTop * store.zoomRatio
                    }),
                    $("#" + e.currentImgId + " .luckysheet-modal-dialog-border").css({
                        "border-width": n.border.width * store.zoomRatio,
                        "border-style": n.border.style,
                        "border-color": n.border.color,
                        "border-radius": n.border.radius * store.zoomRatio,
                        left: -n.border.width * store.zoomRatio,
                        right: -n.border.width * store.zoomRatio,
                        top: -n.border.width * store.zoomRatio,
                        bottom: -n.border.width * store.zoomRatio
                    }),
                    e.currentImgId = null
            },
            addImgItem: function (e) {
                let n = this, t, l, a = 400;
                e.originHeight < e.originWidth ? (l = Math.round(e.originHeight * (a / e.originWidth)),
                    t = a) : (t = Math.round(e.originWidth * (a / e.originHeight)),
                        l = a),
                    n.images == null && (n.images = {});
                let o = lsDeepCopyObject(n.imgItem);
                o.src = e.src,
                    o.originWidth = e.originWidth,
                    o.originHeight = e.originHeight,
                    o.default.width = t,
                    o.default.height = l,
                    o.default.left = e.left,
                    o.default.top = e.top,
                    o.crop.width = t,
                    o.crop.height = l;
                let s = $("#luckysheet-cell-main").scrollTop()
                    , u = $("#luckysheet-cell-main").scrollLeft();
                o.fixedLeft = e.left - u + store.rowHeaderWidth,
                    o.fixedTop = e.top - s + store.infobarHeight + store.toolbarHeight + store.calculatebarHeight + store.columnHeaderHeight;
                let d = n.generateRandomId()
                    , f = n.modelHtml(d, o);
                $("#luckysheet-image-showBoxs .img-list").append(f),
                    n.images[d] = o,
                    n.ref(),
                    n.init()
            },
            moveImgItem: function () {
                let e = this;
                e.move = !1;
                let n = $("#luckysheet-modal-dialog-activeImage")[0]
                    , t = e.images[e.currentImgId];
                var l = store.zoomRatio;
                t.isFixedPos ? (t.fixedLeft = (n.offsetLeft - t.crop.offsetLeft) / l,
                    t.fixedTop = (n.offsetTop - t.crop.offsetTop) / l) : (t.default.left = (n.offsetLeft - t.crop.offsetLeft) / l,
                        t.default.top = (n.offsetTop - t.crop.offsetTop) / l),
                    e.ref()
            },
            resizeImgItem: function () {
                let e = this;
                e.resize = null;
                var n = store.zoomRatio;
                let t = $("#luckysheet-modal-dialog-activeImage")[0]
                    , l = e.images[e.currentImgId]
                    , a = t.clientWidth / l.crop.width
                    , o = t.clientHeight / l.crop.height;
                l.default.width = Math.round(l.default.width * a / n),
                    l.default.height = Math.round(l.default.height * o / n),
                    l.crop.width = Math.round(l.crop.width * a / n),
                    l.crop.height = Math.round(l.crop.height * o / n),
                    l.crop.offsetLeft = Math.round(l.crop.offsetLeft * a / n),
                    l.crop.offsetTop = Math.round(l.crop.offsetTop * o / n),
                    l.isFixedPos ? (l.fixedLeft = t.offsetLeft / n,
                        l.fixedTop = t.offsetTop / n) : (l.default.left = (t.offsetLeft - l.crop.offsetLeft) / n,
                            l.default.top = (t.offsetTop - l.crop.offsetTop) / n),
                    e.ref()
            },
            croppingEnter: function () {
                let e = this;
                if (e.cropping = !0,
                    !It(store.currentSheetIndex, "editObjects", !1))
                    return;
                $("#luckysheet-modal-dialog-activeImage").hide(),
                    $("#luckysheet-modal-dialog-slider-imageCtrl").hide();
                let n = e.images[e.currentImgId]
                    , t = e.getImgItemParam(n)
                    , l = t.width
                    , a = t.height
                    , o = t.left
                    , s = t.top
                    , u = t.position;
                $("#luckysheet-modal-dialog-cropping").show().css({
                    width: l,
                    height: a,
                    left: o,
                    top: s,
                    position: u
                });
                let d = store.toJsonOptions && store.toJsonOptions.imageUrlHandle
                    , f = typeof d == "function" ? d(n.src) : n.src;
                $("#luckysheet-modal-dialog-cropping .cropping-mask").css({
                    width: n.default.width,
                    height: n.default.height,
                    "background-image": "url(" + f + ")",
                    left: -n.crop.offsetLeft,
                    top: -n.crop.offsetTop
                }),
                    $("#luckysheet-modal-dialog-cropping .cropping-content").css({
                        "background-image": "url(" + f + ")",
                        "background-size": n.default.width + "px " + n.default.height + "px",
                        "background-position": -n.crop.offsetLeft + "px " + -n.crop.offsetTop + "px"
                    }),
                    $("#luckysheet-modal-dialog-cropping .luckysheet-modal-dialog-border").css({
                        "border-width": n.border.width,
                        "border-style": n.border.style,
                        "border-color": n.border.color,
                        "border-radius": n.border.radius,
                        left: -n.border.width,
                        right: -n.border.width,
                        top: -n.border.width,
                        bottom: -n.border.width
                    })
            },
            croppingExit: function () {
                let e = this;
                e.cropping = !1,
                    $("#luckysheet-modal-dialog-cropping").hide();
                let n = e.images[e.currentImgId]
                    , t = e.getImgItemParam(n)
                    , l = t.width
                    , a = t.height
                    , o = t.left
                    , s = t.top
                    , u = t.position;
                $("#luckysheet-modal-dialog-activeImage").show().css({
                    width: l,
                    height: a,
                    left: o,
                    top: s,
                    position: u
                });
                let d = store.toJsonOptions && store.toJsonOptions.imageUrlHandle
                    , f = typeof d == "function" ? d(n.src) : n.src;
                $("#luckysheet-modal-dialog-activeImage .luckysheet-modal-dialog-content").css({
                    "background-image": "url(" + f + ")",
                    "background-size": n.default.width + "px " + n.default.height + "px",
                    "background-position": -n.crop.offsetLeft + "px " + -n.crop.offsetTop + "px"
                })
            },
            cropChangeImgItem: function () {
                let e = this;
                e.cropChange = null;
                let n = e.images[e.currentImgId];
                n.crop.width = e.cropChangeObj.width,
                    n.crop.height = e.cropChangeObj.height,
                    n.crop.offsetLeft = e.cropChangeObj.offsetLeft,
                    n.crop.offsetTop = e.cropChangeObj.offsetTop,
                    e.ref()
            },
            restoreImgItem: function () {
                let e = this
                    , n = e.images[e.currentImgId];
                n.default.width = n.originWidth,
                    n.default.height = n.originHeight,
                    n.crop.width = n.originWidth,
                    n.crop.height = n.originHeight,
                    n.crop.offsetLeft = 0,
                    n.crop.offsetTop = 0;
                let t = e.getImgItemParam(n)
                    , l = t.width
                    , a = t.height
                    , o = t.left
                    , s = t.top
                    , u = t.position;
                $("#luckysheet-modal-dialog-activeImage").show().css({
                    width: l,
                    height: a,
                    left: o,
                    top: s,
                    position: u
                });
                let d = store.toJsonOptions && store.toJsonOptions.imageUrlHandle
                    , f = typeof d == "function" ? d(n.src) : n.src;
                $("#luckysheet-modal-dialog-activeImage .luckysheet-modal-dialog-content").css({
                    "background-image": "url(" + f + ")",
                    "background-size": n.default.width + "px " + n.default.height + "px",
                    "background-position": -n.crop.offsetLeft + "px " + -n.crop.offsetTop + "px"
                }),
                    e.ref()
            },
            removeImgItem: function () {
                let e = this
                    , n = e.images[e.currentImgId];
                !methods.createHookFunction("imageDeleteBefore", n) || ($("#luckysheet-modal-dialog-activeImage").hide(),
                    $("#luckysheet-modal-dialog-cropping").hide(),
                    $("#luckysheet-modal-dialog-slider-imageCtrl").hide(),
                    $("#" + e.currentImgId).remove(),
                    delete e.images[e.currentImgId],
                    e.currentImgId = null,
                    methods.createHookFunction("imageDeleteAfter", n),
                    e.ref())
            },
            copyImgItem: function (e) {
                let n = this;
                n.copyImgItemObj = lsDeepCopyObject(n.images[n.currentImgId]);
                let t = window.clipboardData;
                t || (t = e.originalEvent.clipboardData);
                let l = '<table data-type="luckysheet_copy_action_image"><tr><td><td></tr></table>';
                if (t)
                    return t.setData("Text", l),
                        !1;
                {
                    let a = $("#luckysheet-copy-content");
                    a.html(l),
                        a.focus(),
                        a.select(),
                        document.execCommand("selectAll"),
                        document.execCommand("Copy"),
                        setTimeout(function () {
                            $("#luckysheet-copy-content").blur()
                        }, 10)
                }
            },
            pasteImgItem: function () {
                let e = this;
                e.images == null && (e.images = {});
                let n = store.luckysheet_select_save[0].row_focus || 0
                    , t = store.luckysheet_select_save[0].column_focus || 0
                    , l = t == 0 ? 0 : store.visibledatacolumn[t - 1]
                    , a = n == 0 ? 0 : store.visibledatarow[n - 1]
                    , o = lsDeepCopyObject(e.copyImgItemObj);
                o.default.left = l - o.crop.offsetLeft,
                    o.default.top = a - o.crop.offsetTop;
                let s = $("#luckysheet-cell-main").scrollTop()
                    , u = $("#luckysheet-cell-main").scrollLeft();
                o.fixedLeft = o.default.left - u + store.rowHeaderWidth,
                    o.fixedTop = o.default.top - s + store.infobarHeight + store.toolbarHeight + store.calculatebarHeight + store.columnHeaderHeight;
                let d = e.generateRandomId()
                    , f = e.modelHtml(d, o);
                $("#luckysheet-image-showBoxs .img-list").append(f),
                    e.images[d] = o,
                    e.ref(),
                    e.init()
            },
            allImagesShow: function () {
                let e = this;
                if ($("#luckysheet-modal-dialog-activeImage").hide(),
                    $("#luckysheet-modal-dialog-cropping").hide(),
                    $("#luckysheet-modal-dialog-slider-imageCtrl").hide(),
                    $("#luckysheet-image-showBoxs .img-list").empty(),
                    e.images != null)
                    for (let n in e.images) {
                        let t = e.images[n]
                            , l = e.modelHtml(n, t);
                        $("#luckysheet-image-showBoxs .img-list").append(l)
                    }
            },
            moveChangeSize: function (e, n, t) {
                let l = this
                    , a = lsDeepCopyObject(l.images);
                if (e == "row") {
                    let o = store.visibledatarow[n]
                        , s = n - 1 == -1 ? 0 : store.visibledatarow[n - 1]
                        , u = t - (o - s - 1);
                    for (let d in a) {
                        let f = a[d]
                            , m = l.getImgItemParam(f)
                            , g = f.type;
                        if (g == "1") {
                            if (m.top >= o)
                                f.default.top = m.top + u - f.crop.offsetTop;
                            else if (m.top + m.height >= o - 2)
                                if (m.top < o + u) {
                                    let y = (m.height + u) / m.height;
                                    f.default.height = Math.round(f.default.height * y),
                                        f.crop.height = Math.round(f.crop.height * y),
                                        f.crop.offsetTop = Math.round(f.crop.offsetTop * y)
                                } else {
                                    let y = (m.top + m.height - o) / m.height;
                                    f.default.height = Math.round(f.default.height * y),
                                        f.crop.height = Math.round(f.crop.height * y),
                                        f.crop.offsetTop = Math.round(f.crop.offsetTop * y),
                                        f.default.top = o + u - f.crop.offsetTop
                                }
                            else if (m.top > o + u) {
                                let y = 1 / m.height;
                                f.default.height = Math.round(f.default.height * y),
                                    f.crop.height = Math.round(f.crop.height * y),
                                    f.crop.offsetTop = Math.round(f.crop.offsetTop * y),
                                    f.default.top = o + u - f.crop.offsetTop
                            } else if (m.top + m.height > o + u) {
                                let y = (o + u - m.top) / m.height;
                                f.default.height = Math.round(f.default.height * y),
                                    f.crop.height = Math.round(f.crop.height * y),
                                    f.crop.offsetTop = Math.round(f.crop.offsetTop * y)
                            }
                        } else
                            g == "2" && (m.top >= o ? f.default.top = m.top + u - f.crop.offsetTop : m.top > o + u && (f.default.top = o + u - f.crop.offsetTop))
                    }
                } else if (e == "column") {
                    let o = store.visibledatacolumn[n]
                        , s = n - 1 == -1 ? 0 : store.visibledatacolumn[n - 1]
                        , u = t - (o - s - 1);
                    for (let d in a) {
                        let f = a[d]
                            , m = l.getImgItemParam(f)
                            , g = f.type;
                        if (g == "1") {
                            if (m.left >= o)
                                f.default.left = m.left + u - f.crop.offsetLeft;
                            else if (m.left + m.width >= o - 2)
                                if (m.left < o + u) {
                                    let y = (m.width + u) / m.width;
                                    f.default.width = Math.round(f.default.width * y),
                                        f.crop.width = Math.round(f.crop.width * y),
                                        f.crop.offsetLeft = Math.round(f.crop.offsetLeft * y)
                                } else {
                                    let y = (m.left + m.width - o) / m.width;
                                    f.default.width = Math.round(f.default.width * y),
                                        f.crop.width = Math.round(f.crop.width * y),
                                        f.crop.offsetLeft = Math.round(f.crop.offsetLeft * y),
                                        f.default.left = o + u - f.crop.offsetLeft
                                }
                            else if (m.left > o + u) {
                                let y = 1 / m.width;
                                f.default.width = Math.round(f.default.width * y),
                                    f.crop.width = Math.round(f.crop.width * y),
                                    f.crop.offsetLeft = Math.round(f.crop.offsetLeft * y),
                                    f.default.left = o + u - f.crop.offsetLeft
                            } else if (m.left + m.width > o + u) {
                                let y = (o + u - m.left) / m.width;
                                f.default.width = Math.round(f.default.width * y),
                                    f.crop.width = Math.round(f.crop.width * y),
                                    f.crop.offsetLeft = Math.round(f.crop.offsetLeft * y)
                            }
                        } else
                            g == "2" && (m.left >= o ? f.default.left = m.left + u - f.crop.offsetLeft : m.left > o + u && (f.default.left = o + u - f.crop.offsetLeft))
                    }
                }
                return a
            },
            ref: function () {
                let e = this
                    , n = store.luckysheetfile[sheetPosition(store.currentSheetIndex)]
                    , t = e.images;
                store.clearjfundo && (store.jfundo.length = 0,
                    store.jfredo.push({
                        type: "imageCtrl",
                        sheetIndex: store.currentSheetIndex,
                        images: n.images == null ? null : lsDeepCopyObject(n.images),
                        curImages: t
                    })),
                    n.images = lsDeepCopyObject(t),
                    server.saveParam("all", store.currentSheetIndex, n.images, {
                        k: "images"
                    })
            }
        },
            Re = Ys
    }
    );

export { Re, Vr };
