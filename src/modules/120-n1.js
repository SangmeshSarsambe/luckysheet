import { lazyCommonJs } from "./000-runtime-header.js";

    var n1 = lazyCommonJs((es, r1) => {
        (function (e, n) {
            typeof es == "object" && typeof r1 != "undefined" ? n(es) : typeof define == "function" && define.amd ? define(["exports"], n) : (e = typeof globalThis != "undefined" ? globalThis : e || self,
                n(e.zh = {}))
        }
        )(es, function (e) {
            "use strict";
            var n = typeof window != "undefined" && window.flatpickr !== void 0 ? window.flatpickr : {
                l10ns: {}
            }
                , t = {
                    weekdays: {
                        shorthand: ["\u5468\u65E5", "\u5468\u4E00", "\u5468\u4E8C", "\u5468\u4E09", "\u5468\u56DB", "\u5468\u4E94", "\u5468\u516D"],
                        longhand: ["\u661F\u671F\u65E5", "\u661F\u671F\u4E00", "\u661F\u671F\u4E8C", "\u661F\u671F\u4E09", "\u661F\u671F\u56DB", "\u661F\u671F\u4E94", "\u661F\u671F\u516D"]
                    },
                    months: {
                        shorthand: ["\u4E00\u6708", "\u4E8C\u6708", "\u4E09\u6708", "\u56DB\u6708", "\u4E94\u6708", "\u516D\u6708", "\u4E03\u6708", "\u516B\u6708", "\u4E5D\u6708", "\u5341\u6708", "\u5341\u4E00\u6708", "\u5341\u4E8C\u6708"],
                        longhand: ["\u4E00\u6708", "\u4E8C\u6708", "\u4E09\u6708", "\u56DB\u6708", "\u4E94\u6708", "\u516D\u6708", "\u4E03\u6708", "\u516B\u6708", "\u4E5D\u6708", "\u5341\u6708", "\u5341\u4E00\u6708", "\u5341\u4E8C\u6708"]
                    },
                    rangeSeparator: " \u81F3 ",
                    weekAbbreviation: "\u5468",
                    scrollTitle: "\u6EDA\u52A8\u5207\u6362",
                    toggleTitle: "\u70B9\u51FB\u5207\u6362 12/24 \u5C0F\u65F6\u65F6\u5236"
                };
            n.l10ns.zh = t;
            var l = n.l10ns;
            e.Mandarin = t,
                e.default = l,
                Object.defineProperty(e, "__esModule", {
                    value: !0
                })
        })
    }
    );

export { n1 };
