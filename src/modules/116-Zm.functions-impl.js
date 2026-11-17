import { lazyInit, Ml } from "./000-runtime-header.js";
import { lsState } from "../engine/state.js";
import { Sl, settings } from "./001-Sl.config.js";
import { Ze, store } from "./002-Ze.store.js";
import { isRealNumber, isErrorValue, errorCodes, Mt, isRealNull } from "./003-Mt.js";
import { Et, getAllSheets, sheetPosition, rangeToAddress } from "./013-Et.store-getters.js";
import { Kt, editor } from "./026-Kt.flowdata-control.js";
import { Oe, Yt } from "./030-Yt.js";
import { yn } from "./035-yn.js";
import { Pt, er, sl, zr } from "./036-zr.js";
import { na } from "./037-na.js";
import { Al, generateCellValue, mt } from "./038-Al.js";
import { setCellValue, fr } from "./039-fr.js";
import { Br, ia } from "./056-ia.js";
import { Kl, fc } from "./060-fc.sparkline.js";
import { Gt, refreshGrid } from "./063-Gt.refresh-undo.js";
import { funcMethods, Ni } from "./072-Ni.js";
import { $o, bc } from "./073-bc.js";
import { Li, parseData, preciseCalc, getCellData, getValues } from "./074-Li.formula-runtime-helpers.js";
import { Ht, formula } from "./078-Ht.formula-engine.js";
import { be, nl } from "./098-nl.menu-button.js";
import { Il, typeOf, columnLettersToIndex, ht, columnIndexToLetters } from "./099-ht.js";
import { Gm, Um, Xm, Ym, jm, nu } from "./115-Xm.js";

// (custom fix) The date functions were written against a date library with a slightly
    // different interface than the one bundled here (dayjs): they call .hours(), .minutes(),
    // .seconds() and .set({ year, month, date }), none of which this library has, so HOUR,
    // MINUTE, SECOND, TIME and the "days in month" steps of several financial date functions
    // failed or silently did nothing. This adds those calls on top of the bundled library.
    function lsDateLibCompat(dayjs) {
        if (!dayjs || dayjs.__lsCompat || typeof dayjs.extend != "function")
            return;
        dayjs.__lsCompat = !0;
        dayjs.extend(function (option, Dayjs) {
            let proto = Dayjs.prototype
                , alias = { years: "year", months: "month", dates: "date", hours: "hour", minutes: "minute", seconds: "second", milliseconds: "millisecond" };
            Object.keys(alias).forEach(function (plural) {
                typeof proto[plural] != "function" && (proto[plural] = function (v) {
                    return v === void 0 ? this[alias[plural]]() : this[alias[plural]](v)
                })
            });
            let oldSet = proto.set
                , order = ["year", "month", "date", "hour", "minute", "second", "millisecond"];
            proto.set = function (unit, value) {
                if (unit !== null && typeof unit == "object" && !Array.isArray(unit)) {
                    let d = this;
                    for (let i = 0; i < order.length; i++) {
                        let u = order[i]
                            , v = unit[u] !== void 0 ? unit[u] : unit[u + "s"];
                        v !== void 0 && (d = oldSet.call(d, u, v))
                    }
                    return d
                }
                return oldSet.call(this, unit, value)
            }
        })
    }
        var j, Ui, Yy, Km, Zm = lazyInit(() => {
        Sl();
        Li();
        bc();
        Et();
        nl();
        fc();
        Ht();
        Ni();
        Kt();
        zr();
        Mt();
        Gt();
        Al();
        ia();
        Yt();
        ht();
        Ze();
        j = Ml(yn()),
            lsDateLibCompat(j.default),
            Ui = Ml(na());
        Xm();
        fr();
        Yy = {
            SUM: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    // (custom) one range argument: continue the running sum of its family
                    if (arguments.length == 1 && formula._passRangeCache) {
                        var _fs = formula._passSumFamily(arguments[0], preciseCalc);
                        if (_fs !== void 0)
                            return _fs
                    }
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "number", !0));
                        else if (isRealNumber(l))
                            t.push(l);
                        else if (typeOf(l) == "boolean")
                            l.toString().toLowerCase() == "true" ? t.push(1) : l.toString().toLowerCase() == "false" && t.push(0);
                        else
                            return formula.error.v
                    }
                    var a = 0;
                    if (t.length > 0)
                        for (var e = 0; e < t.length; e++) {
                            if (isErrorValue(t[e]))
                                return t[e];
                            !isRealNumber(t[e]) || (a = preciseCalc(a, "+", t[e]))
                        }
                    return a
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            AVERAGE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array")
                            if (typeOf(l[0]) == "array") {
                                if (!funcMethods.isDyadicArr(l))
                                    return formula.error.v;
                                t = t.concat(funcMethods.getDataArr(l, !0))
                            } else
                                t = t.concat(l);
                        else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "text", !0)) : t.push(l)
                    }
                    for (var a = 0, o = 0, e = 0; e < t.length; e++) {
                        if (isErrorValue(t[e]))
                            return t[e];
                        if (!isRealNumber(t[e]))
                            return formula.error.v;
                        a = preciseCalc(a, "+", t[e]),
                            o++
                    }
                    return o == 0 ? formula.error.d : preciseCalc(a, "/", o)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            COUNT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array")
                            if (typeOf(l[0]) == "array") {
                                if (!funcMethods.isDyadicArr(l))
                                    return formula.error.v;
                                t = t.concat(funcMethods.getDataArr(l, !0))
                            } else
                                t = t.concat(l);
                        else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "text", !0)) : typeOf(l) == "boolean" ? l.toString().toLowerCase() == "true" ? t.push(1) : l.toString().toLowerCase() == "false" && t.push(0) : t.push(l)
                    }
                    for (var a = 0, e = 0; e < t.length; e++)
                        isRealNumber(t[e]) && a++;
                    return a
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            COUNTA: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array")
                            if (typeOf(l[0]) == "array") {
                                if (!funcMethods.isDyadicArr(l))
                                    return formula.error.v;
                                t = t.concat(funcMethods.getDataArr(l))
                            } else
                                t = t.concat(l);
                        else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "text", !0)) : t.push(l)
                    }
                    return t.length
                } catch (a) {
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            MAX: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array")
                            if (typeOf(l[0]) == "array") {
                                if (!funcMethods.isDyadicArr(l))
                                    return formula.error.v;
                                t = t.concat(funcMethods.getDataArr(l, !0))
                            } else
                                t = t.concat(l);
                        else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "number", !0)) : t.push(l)
                    }
                    for (var a = null, e = 0; e < t.length; e++) {
                        if (isErrorValue(t[e]))
                            return t[e];
                        !isRealNumber(t[e]) || (a == null || parseFloat(t[e]) > a) && (a = parseFloat(t[e]))
                    }
                    return a == null ? 0 : a
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            MAXIFS: function () {
                // need at least: max_range + one criteria pair
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;

                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v;
                }

                try {
                    var l = arguments;
                    getValues(l);

                    // max range
                    var maxArr = formula._passFlat(l[0]) || formula.getRangeArray(l[0])[0];

                    // flags for rows that match all criteria
                    var flags = new Array(maxArr.length);
                    for (var i = 0; i < flags.length; i++) flags[i] = true;

                    // evaluate criteria
                    // (custom) rows matching every criterion, from the pass-level hash; when it does
                    // not apply the full scan below runs instead
                    var _cand = formula._ifsCandidates(l, 1, flags.length);
                    if (_cand) {
                        for (var _j = 0; _j < flags.length; _j++) flags[_j] = !1;
                        for (var _j = 0; _j < _cand.length; _j++) flags[_cand[_j]] = !0
                    } else
                    for (var i = 1; i < l.length; i += 2) {
                        var critArr = formula.getRangeArray(l[i])[0];
                        var critVal = l[i + 1];

                        for (var r = 0; r < critArr.length; r++) {
                            var cell = critArr[r];
                            flags[r] = flags[r] && !!cell && formula.acompareb(cell, critVal);
                        }
                    }

                    // compute MAX
                    var result = null;
                    for (var i = 0; i < maxArr.length; i++) {
                        if (!flags[i]) continue;

                        var v = maxArr[i];
                        if (isErrorValue(v)) return v;

                        if (isRealNumber(v)) {
                            var num = parseFloat(v);
                            if (result === null || num > result) {
                                result = num;
                            }
                        }
                    }

                    return result === null ? 0 : result;

                } catch (g) {
                    var m = g;
                    m = formula.errorInfo(m);
                    return [formula.error.v, m];
                }
            },
            MIN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array")
                            if (typeOf(l[0]) == "array") {
                                if (!funcMethods.isDyadicArr(l))
                                    return formula.error.v;
                                t = t.concat(funcMethods.getDataArr(l, !0))
                            } else
                                t = t.concat(l);
                        else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "number", !0)) : t.push(l)
                    }
                    for (var a = null, e = 0; e < t.length; e++) {
                        if (isErrorValue(t[e]))
                            return t[e];
                        !isRealNumber(t[e]) || (a == null || parseFloat(t[e]) < a) && (a = parseFloat(t[e]))
                    }
                    return a == null ? 0 : a
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            MINIFS: function () {
                // need at least: min_range + one criteria pair
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;

                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v;
                }

                try {
                    var l = arguments;
                    getValues(l);

                    // min range
                    var minArr = formula._passFlat(l[0]) || formula.getRangeArray(l[0])[0];

                    // flags for rows that match all criteria
                    var flags = new Array(minArr.length);
                    for (var i = 0; i < flags.length; i++) flags[i] = true;

                    // evaluate criteria
                    // (custom) rows matching every criterion, from the pass-level hash; when it does
                    // not apply the full scan below runs instead
                    var _cand = formula._ifsCandidates(l, 1, flags.length);
                    if (_cand) {
                        for (var _j = 0; _j < flags.length; _j++) flags[_j] = !1;
                        for (var _j = 0; _j < _cand.length; _j++) flags[_cand[_j]] = !0
                    } else
                    for (var i = 1; i < l.length; i += 2) {
                        var critArr = formula.getRangeArray(l[i])[0];
                        var critVal = l[i + 1];

                        for (var r = 0; r < critArr.length; r++) {
                            var cell = critArr[r];
                            flags[r] = flags[r] && !!cell && formula.acompareb(cell, critVal);
                        }
                    }

                    // compute MIN
                    var result = null;
                    for (var i = 0; i < minArr.length; i++) {
                        if (!flags[i]) continue;

                        var v = minArr[i];
                        if (isErrorValue(v)) return v;

                        if (isRealNumber(v)) {
                            var num = parseFloat(v);
                            if (result === null || num < result) {
                                result = num;
                            }
                        }
                    }

                    return result === null ? 0 : result;

                } catch (g) {
                    var m = g;
                    m = formula.errorInfo(m);
                    return [formula.error.v, m];
                }
            },
            AGE_BY_IDCARD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!window.luckysheet_function.ISIDCARD.f(t))
                        return formula.error.v;
                    var l = window.luckysheet_function.BIRTHDAY_BY_IDCARD.f(t);
                    if (isErrorValue(l))
                        return l;
                    l = (0,
                        j.default)(l);
                    var a = (0,
                        j.default)();
                    if (arguments.length == 2) {
                        if (a = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(a))
                            return a;
                        a = (0,
                            j.default)(a)
                    }
                    var o = a.diff(l, "years");
                    return o < 0 || o.toString() == "NaN" ? formula.error.v : o
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            SEX_BY_IDCARD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]).toString();
                    return isErrorValue(t) ? t : window.luckysheet_function.ISIDCARD.f(t) ? parseInt(t.substr(16, 1)) % 2 == 1 ? "\u7537" : "\u5973" : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            BIRTHDAY_BY_IDCARD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]).toString();
                    if (isErrorValue(t))
                        return t;
                    if (!window.luckysheet_function.ISIDCARD.f(t))
                        return formula.error.v;
                    var l = "";
                    if (t.length == 15) {
                        var a = "19" + t.substring(6, 8) + "/" + t.substring(8, 10) + "/" + t.substring(10, 12);
                        l = a
                    } else if (t.length == 18) {
                        var a = t.substring(6, 10) + "/" + t.substring(10, 12) + "/" + t.substring(12, 14);
                        l = a
                    }
                    var o = 0;
                    if (arguments[1] != null && (o = funcMethods.getFirstValue(arguments[1]),
                        isErrorValue(o)))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    if (o = parseInt(o),
                        o < 0 || o > 2)
                        return formula.error.v;
                    if (parseInt(o) == 0)
                        return l;
                    if (parseInt(o) == 1)
                        return (0,
                            j.default)(l).format("YYYY-MM-DD");
                    if (parseInt(o) == 2)
                        return (0,
                            j.default)(l).format("YYYY\u5E74M\u6708D\u65E5")
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            PROVINCE_BY_IDCARD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]).toString();
                    if (isErrorValue(t))
                        return t;
                    if (!window.luckysheet_function.ISIDCARD.f(t))
                        return formula.error.v;
                    var l = "\u672A\u77E5"
                        , a = formula.classlist.province;
                    return t.substring(0, 2) in a && (l = a[t.substring(0, 2)]),
                        l
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            CITY_BY_IDCARD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]).toString();
                    if (isErrorValue(t))
                        return t;
                    if (!window.luckysheet_function.ISIDCARD.f(t))
                        return formula.error.v;
                    for (var l = cityData.length, a = "\u672A\u77E5", e = 0; e < l; e++)
                        if (t.substring(0, 6) == cityData[e].code) {
                            a = cityData[e].title;
                            break
                        }
                    return a
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            STAR_BY_IDCARD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!window.luckysheet_function.ISIDCARD.f(t))
                        return formula.error.v;
                    var l = window.luckysheet_function.BIRTHDAY_BY_IDCARD.f(t);
                    if (isErrorValue(l))
                        return l;
                    l = new Date(l);
                    var a = l.getMonth()
                        , o = l.getDate()
                        , s = new Date(1999, a, o, 0, 0, 0)
                        , u = [];
                    u.push(["\u9B54\u7FAF\u5EA7", new Date(1999, 0, 1, 0, 0, 0)]),
                        u.push(["\u6C34\u74F6\u5EA7", new Date(1999, 0, 20, 0, 0, 0)]),
                        u.push(["\u53CC\u9C7C\u5EA7", new Date(1999, 1, 19, 0, 0, 0)]),
                        u.push(["\u767D\u7F8A\u5EA7", new Date(1999, 2, 21, 0, 0, 0)]),
                        u.push(["\u91D1\u725B\u5EA7", new Date(1999, 3, 21, 0, 0, 0)]),
                        u.push(["\u53CC\u5B50\u5EA7", new Date(1999, 4, 21, 0, 0, 0)]),
                        u.push(["\u5DE8\u87F9\u5EA7", new Date(1999, 5, 22, 0, 0, 0)]),
                        u.push(["\u72EE\u5B50\u5EA7", new Date(1999, 6, 23, 0, 0, 0)]),
                        u.push(["\u5904\u5973\u5EA7", new Date(1999, 7, 23, 0, 0, 0)]),
                        u.push(["\u5929\u79E4\u5EA7", new Date(1999, 8, 23, 0, 0, 0)]),
                        u.push(["\u5929\u874E\u5EA7", new Date(1999, 9, 23, 0, 0, 0)]),
                        u.push(["\u5C04\u624B\u5EA7", new Date(1999, 10, 22, 0, 0, 0)]),
                        u.push(["\u9B54\u7FAF\u5EA7", new Date(1999, 11, 22, 0, 0, 0)]);
                    for (var e = u.length - 1; e >= 0; e--)
                        if (s >= u[e][1])
                            return u[e][0];
                    return "\u672A\u627E\u5230\u5339\u914D\u661F\u5EA7\u4FE1\u606F"
                } catch (f) {
                    var d = f;
                    return d = formula.errorInfo(d),
                        [formula.error.v, d]
                }
            },
            ANIMAL_BY_IDCARD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!window.luckysheet_function.ISIDCARD.f(t))
                        return formula.error.v;
                    var l = window.luckysheet_function.BIRTHDAY_BY_IDCARD.f(t);
                    if (isErrorValue(l))
                        return l;
                    l = new Date(l);
                    var a = new Array("\u732A", "\u9F20", "\u725B", "\u864E", "\u5154", "\u9F99", "\u86C7", "\u9A6C", "\u7F8A", "\u7334", "\u9E21", "\u72D7")
                        , o = (parseInt(l.getFullYear()) + 9) % 12;
                    return o != null && !isNaN(o) ? a[o] : "\u672A\u627E\u5230\u5339\u914D\u751F\u8096\u4FE1\u606F"
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            ISIDCARD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
                    return !!l.test(t)
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            DM_TEXT_CUTWORD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(o))
                        return o;
                    var s = 0;
                    return arguments[1] != null && (s = funcMethods.getFirstValue(arguments[1]),
                        isErrorValue(s)) ? s : isRealNumber(s) ? (s = parseInt(s),
                            s != 0 && s != 1 && s != 2 ? formula.error.v : ($.post("/dataqk/tu/api/cutword", {
                                text: o,
                                type: s
                            }, function (d) {
                                var f = [].concat(store.flowdata);
                                formula.execFunctionGroup(t, l, d),
                                    f[t][l] = {
                                        v: d,
                                        f: a
                                    },
                                    refreshGrid(f, [{
                                        row: [t, t],
                                        column: [l, l]
                                    }])
                            }),
                                "loading...")) : formula.error.v
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            DM_TEXT_TFIDF: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(o))
                        return o;
                    var s = 20;
                    if (arguments[1] != null && (s = funcMethods.getFirstValue(arguments[1]),
                        isErrorValue(s)))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    s = parseInt(s);
                    var u = 0;
                    return arguments[2] != null && (u = funcMethods.getFirstValue(arguments[2]),
                        isErrorValue(u)) ? u : isRealNumber(u) ? (u = parseInt(u),
                            s < 0 ? formula.error.v : u != 0 && u != 1 && u != 2 ? formula.error.v : ($.post("/dataqk/tu/api/tfidf", {
                                text: o,
                                count: s,
                                set: u
                            }, function (f) {
                                var m = editor.deepCopyFlowData(store.flowdata);
                                formula.execFunctionGroup(t, l, f),
                                    m[t][l] = {
                                        v: f,
                                        f: a
                                    },
                                    refreshGrid(m, [{
                                        row: [t, t],
                                        column: [l, l]
                                    }])
                            }),
                                "loading...")) : formula.error.v
                } catch (f) {
                    var d = f;
                    return d = formula.errorInfo(d),
                        [formula.error.v, d]
                }
            },
            DM_TEXT_TEXTRANK: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(o))
                        return o;
                    var s = 20;
                    if (arguments[1] != null && (s = funcMethods.getFirstValue(arguments[1]),
                        isErrorValue(s)))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    s = parseInt(s);
                    var u = 0;
                    return arguments[2] != null && (u = funcMethods.getFirstValue(arguments[2]),
                        isErrorValue(u)) ? u : isRealNumber(u) ? (u = parseInt(u),
                            s < 0 ? formula.error.v : u != 0 && u != 1 && u != 2 ? formula.error.v : ($.post("/dataqk/tu/api/tfidf", {
                                text: o,
                                count: s,
                                set: u
                            }, function (f) {
                                var m = editor.deepCopyFlowData(store.flowdata);
                                formula.execFunctionGroup(t, l, f),
                                    m[t][l] = {
                                        v: f,
                                        f: a
                                    },
                                    refreshGrid(m, [{
                                        row: [t, t],
                                        column: [l, l]
                                    }])
                            }),
                                "loading...")) : formula.error.v
                } catch (f) {
                    var d = f;
                    return d = formula.errorInfo(d),
                        [formula.error.v, d]
                }
            },
            DATA_CN_STOCK_CLOSE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(o))
                        return o;
                    var s = null;
                    if (arguments[1] != null) {
                        var u = arguments[1];
                        if (typeOf(u) == "array")
                            return formula.error.v;
                        if (typeOf(u) == "object" && u.startCell != null)
                            if (u.data != null && typeOf(u.data) != "array" && u.data.ct != null && u.data.ct.t == "d")
                                s = mt("yyyy-mm-dd", u.data.v);
                            else
                                return formula.error.v;
                        else
                            s = u;
                        if (!Pt(s))
                            return [formula.error.v, "\u65E5\u671F\u9519\u8BEF"];
                        s = (0,
                            j.default)(s).format("YYYY-MM-DD")
                    }
                    var d = 0;
                    return arguments[2] != null && (d = funcMethods.getFirstValue(arguments[2]),
                        isErrorValue(d)) ? d : isRealNumber(d) ? (d = parseInt(d),
                            d != 0 && d != 1 && d != 2 ? formula.error.v : ($.post("/dataqk/tu/api/getstockinfo", {
                                stockCode: o,
                                date: s,
                                price: d,
                                type: "0"
                            }, function (m) {
                                var g = editor.deepCopyFlowData(store.flowdata)
                                    , y = Il(m);
                                y == null && (y = m),
                                    formula.execFunctionGroup(t, l, y),
                                    g[t][l] = {
                                        v: y,
                                        f: a
                                    },
                                    refreshGrid(g, [{
                                        row: [t, t],
                                        column: [l, l]
                                    }])
                            }),
                                "loading...")) : formula.error.v
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            DATA_CN_STOCK_OPEN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(o))
                        return o;
                    var s = null;
                    if (arguments[1] != null) {
                        var u = arguments[1];
                        if (typeOf(u) == "array")
                            return formula.error.v;
                        if (typeOf(u) == "object" && u.startCell != null)
                            if (u.data != null && typeOf(u.data) != "array" && u.data.ct != null && u.data.ct.t == "d")
                                s = mt("yyyy-mm-dd", u.data.v);
                            else
                                return formula.error.v;
                        else
                            s = u;
                        if (!Pt(s))
                            return [formula.error.v, "\u65E5\u671F\u9519\u8BEF"];
                        s = (0,
                            j.default)(s).format("YYYY-MM-DD")
                    }
                    var d = 0;
                    return arguments[2] != null && (d = funcMethods.getFirstValue(arguments[2]),
                        isErrorValue(d)) ? d : isRealNumber(d) ? (d = parseInt(d),
                            d != 0 && d != 1 && d != 2 ? formula.error.v : ($.post("/dataqk/tu/api/getstockinfo", {
                                stockCode: o,
                                date: s,
                                price: d,
                                type: "1"
                            }, function (m) {
                                var g = editor.deepCopyFlowData(store.flowdata);
                                formula.execFunctionGroup(t, l, m),
                                    g[t][l] = {
                                        v: m,
                                        f: a
                                    },
                                    refreshGrid(g, [{
                                        row: [t, t],
                                        column: [l, l]
                                    }])
                            }),
                                "loading...")) : formula.error.v
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            DATA_CN_STOCK_MAX: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(o))
                        return o;
                    var s = null;
                    if (arguments[1] != null) {
                        var u = arguments[1];
                        if (typeOf(u) == "array")
                            return formula.error.v;
                        if (typeOf(u) == "object" && u.startCell != null)
                            if (u.data != null && typeOf(u.data) != "array" && u.data.ct != null && u.data.ct.t == "d")
                                s = mt("yyyy-mm-dd", u.data.v);
                            else
                                return formula.error.v;
                        else
                            s = u;
                        if (!Pt(s))
                            return [formula.error.v, "\u65E5\u671F\u9519\u8BEF"];
                        s = (0,
                            j.default)(s).format("YYYY-MM-DD")
                    }
                    var d = 0;
                    return arguments[2] != null && (d = funcMethods.getFirstValue(arguments[2]),
                        isErrorValue(d)) ? d : isRealNumber(d) ? (d = parseInt(d),
                            d != 0 && d != 1 && d != 2 ? formula.error.v : ($.post("/dataqk/tu/api/getstockinfo", {
                                stockCode: o,
                                date: s,
                                price: d,
                                type: "2"
                            }, function (m) {
                                var g = editor.deepCopyFlowData(store.flowdata);
                                formula.execFunctionGroup(t, l, m),
                                    g[t][l] = {
                                        v: m,
                                        f: a
                                    },
                                    refreshGrid(g, [{
                                        row: [t, t],
                                        column: [l, l]
                                    }])
                            }),
                                "loading...")) : formula.error.v
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            DATA_CN_STOCK_MIN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(o))
                        return o;
                    var s = null;
                    if (arguments[1] != null) {
                        var u = arguments[1];
                        if (typeOf(u) == "array")
                            return formula.error.v;
                        if (typeOf(u) == "object" && u.startCell != null)
                            if (u.data != null && typeOf(u.data) != "array" && u.data.ct != null && u.data.ct.t == "d")
                                s = mt("yyyy-mm-dd", u.data.v);
                            else
                                return formula.error.v;
                        else
                            s = u;
                        if (!Pt(s))
                            return [formula.error.v, "\u65E5\u671F\u9519\u8BEF"];
                        s = (0,
                            j.default)(s).format("YYYY-MM-DD")
                    }
                    var d = 0;
                    return arguments[2] != null && (d = funcMethods.getFirstValue(arguments[2]),
                        isErrorValue(d)) ? d : isRealNumber(d) ? (d = parseInt(d),
                            d != 0 && d != 1 && d != 2 ? formula.error.v : ($.post("/dataqk/tu/api/getstockinfo", {
                                stockCode: o,
                                date: s,
                                price: d,
                                type: "3"
                            }, function (m) {
                                var g = editor.deepCopyFlowData(store.flowdata);
                                formula.execFunctionGroup(t, l, m),
                                    g[t][l] = {
                                        v: m,
                                        f: a
                                    },
                                    refreshGrid(g, [{
                                        row: [t, t],
                                        column: [l, l]
                                    }])
                            }),
                                "loading...")) : formula.error.v
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            DATA_CN_STOCK_VOLUMN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(o))
                        return o;
                    var s = null;
                    if (arguments[1] != null) {
                        var u = arguments[1];
                        if (typeOf(u) == "array")
                            return formula.error.v;
                        if (typeOf(u) == "object" && u.startCell != null)
                            if (u.data != null && typeOf(u.data) != "array" && u.data.ct != null && u.data.ct.t == "d")
                                s = mt("yyyy-mm-dd", u.data.v);
                            else
                                return formula.error.v;
                        else
                            s = u;
                        if (!Pt(s))
                            return [formula.error.v, "\u65E5\u671F\u9519\u8BEF"];
                        s = (0,
                            j.default)(s).format("YYYY-MM-DD")
                    }
                    var d = 0;
                    return arguments[2] != null && (d = funcMethods.getFirstValue(arguments[2]),
                        isErrorValue(d)) ? d : isRealNumber(d) ? (d = parseInt(d),
                            d != 0 && d != 1 && d != 2 ? formula.error.v : ($.post("/dataqk/tu/api/getstockinfo", {
                                stockCode: o,
                                date: s,
                                price: d,
                                type: "4"
                            }, function (m) {
                                var g = editor.deepCopyFlowData(store.flowdata);
                                formula.execFunctionGroup(t, l, m),
                                    g[t][l] = {
                                        v: m,
                                        f: a
                                    },
                                    refreshGrid(g, [{
                                        row: [t, t],
                                        column: [l, l]
                                    }])
                            }),
                                "loading...")) : formula.error.v
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            DATA_CN_STOCK_AMOUNT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(o))
                        return o;
                    var s = null;
                    if (arguments[1] != null) {
                        var u = arguments[1];
                        if (typeOf(u) == "array")
                            return formula.error.v;
                        if (typeOf(u) == "object" && u.startCell != null)
                            if (u.data != null && typeOf(u.data) != "array" && u.data.ct != null && u.data.ct.t == "d")
                                s = mt("yyyy-mm-dd", u.data.v);
                            else
                                return formula.error.v;
                        else
                            s = u;
                        if (!Pt(s))
                            return [formula.error.v, "\u65E5\u671F\u9519\u8BEF"];
                        s = (0,
                            j.default)(s).format("YYYY-MM-DD")
                    }
                    var d = 0;
                    return arguments[2] != null && (d = funcMethods.getFirstValue(arguments[2]),
                        isErrorValue(d)) ? d : isRealNumber(d) ? (d = parseInt(d),
                            d != 0 && d != 1 && d != 2 ? formula.error.v : ($.post("/dataqk/tu/api/getstockinfo", {
                                stockCode: o,
                                date: s,
                                price: d,
                                type: "5"
                            }, function (m) {
                                var g = editor.deepCopyFlowData(store.flowdata);
                                formula.execFunctionGroup(t, l, m),
                                    g[t][l] = {
                                        v: m,
                                        f: a
                                    },
                                    refreshGrid(g, [{
                                        row: [t, t],
                                        column: [l, l]
                                    }])
                            }),
                                "loading...")) : formula.error.v
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            ISDATE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    return isErrorValue(t) ? t : Pt(t)
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            SUMIF: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = 0
                        , l = arguments[0].data
                        , a = arguments[0].rowl
                        , o = arguments[0].coll
                        , s = parseData(arguments[1])
                        // Fast path (custom): rows matching the criterion via the pass-level hash.
                        , _ix = formula._ifsCandidates([l, s], 0, -1);
                    if (l = formula._passFlat(l) || formula.getRangeArray(l)[0],
                        arguments[2]) {
                        var u = []
                            , d = arguments[2].startCell
                            , f = arguments[2].rowl
                            , m = arguments[2].coll
                            , g = arguments[2].sheetName;
                        if (a == f && o == m)
                            u = arguments[2].data;
                        else {
                            var y = []
                                , v = []
                                , k = ""
                                , b = "";
                            y[0] = parseInt(d.replace(/[^0-9]/g, "")) - 1,
                                v[0] = columnLettersToIndex(d.replace(/[^A-Za-z]/g, "")),
                                y[1] = y[0] + a - 1,
                                v[1] = v[0] + o - 1;
                            var w = columnIndexToLetters(v[1])
                                , x = y[1] + 1;
                            k = w + x,
                                b = g + "!" + d + ":" + k,
                                u = getCellData(b).data
                        }
                        u = formula._passFlat(u) || formula.getRangeArray(u)[0];
                        if (_ix)
                            for (var _j = 0; _j < _ix.length; _j++) {
                                var e = _ix[_j];
                                if (!isRealNumber(u[e]))
                                    continue;
                                t = preciseCalc(t, "+", u[e])
                            }
                        else
                            for (var e = 0; e < l.length; e++) {
                                var C = l[e];
                                if (!!C && formula.acompareb(C, s)) {
                                    if (!isRealNumber(u[e]))
                                        continue;
                                    t = preciseCalc(t, "+", u[e])
                                }
                            }
                    } else
                        // (custom fix: the operator here was "" which made SUMIF without a
                        // sum_range return undefined)
                        for (var e = 0; e < l.length; e++) {
                            var C = l[e];
                            if (!!C && formula.acompareb(C, s)) {
                                if (!isRealNumber(C))
                                    continue;
                                t = preciseCalc(t, "+", C)
                            }
                        }
                    return t
                } catch (_) {
                    var S = _;
                    return S = formula.errorInfo(S),
                        [formula.error.v, S]
                }
            },
            TAN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        Math.tan(t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            TANH: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = Math.exp(2 * t);
                    return (l - 1) / (l + 1)
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            CEILING: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseFloat(l),
                        l == 0 ? 0 : t > 0 && l < 0 ? formula.error.nm : Math.ceil(t / l) * l) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            ATAN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        Math.atan(t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            ASINH: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        Math.log(t + Math.sqrt(t * t + 1))) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            ABS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        Math.abs(t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            ACOS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        t < -1 || t > 1 ? formula.error.nm : Math.acos(t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            ACOSH: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        t < 1 ? formula.error.nm : Math.log(t + Math.sqrt(t * t - 1))) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            MULTINOMIAL: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "number", !0)) : t.push(l)
                    }
                    for (var a = 0, o = 1, e = 0; e < t.length; e++) {
                        var s = t[e];
                        if (!isRealNumber(s))
                            return formula.error.v;
                        if (s = parseFloat(s),
                            s < 0)
                            return formula.error.nm;
                        a += s,
                            o *= funcMethods.factorial(s)
                    }
                    return funcMethods.factorial(a) / o
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            ATANH: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        t <= -1 || t >= 1 ? formula.error.nm : Math.log((1 + t) / (1 - t)) / 2) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            ATAN2: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseFloat(l),
                        t == 0 && l == 0 ? formula.error.d : Math.atan2(l, t)) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            COUNTBLANK: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = 0;
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return 1;
                        if (typeOf(t.data) == "array")
                            for (var a = 0; a < t.data.length; a++)
                                for (var o = 0; o < t.data[a].length; o++)
                                    (t.data[a][o] == null || isRealNull(t.data[a][o].v)) && l++;
                        else
                            isRealNull(t.data.v) && l++
                    }
                    return l
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            COSH: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        (Math.exp(t) + Math.exp(-t)) / 2) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            INT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0];
                    if (typeOf(t) == "array")
                        return typeOf(t[0]) == "array" ? funcMethods.isDyadicArr(t) ? isRealNumber(t[0][0]) ? Math.floor(parseFloat(t[0][0])) : formula.error.v : formula.error.v : isRealNumber(t[0]) ? Math.floor(parseFloat(t[0])) : formula.error.v;
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.coll > 1)
                            return formula.error.v;
                        if (t.rowl > 1) {
                            var l = formula.getcellrange(t.startCell)
                                , a = l.row[0];
                            if (window.luckysheetCurrentRow < a || window.luckysheetCurrentRow > a + t.rowl - 1)
                                return formula.error.v;
                            var o = t.data[window.luckysheetCurrentRow - a][0]
                        } else
                            var o = t.data;
                        return o == null || isRealNull(o.v) ? 0 : isRealNumber(o.v) ? Math.floor(parseFloat(o.v)) : formula.error.v
                    } else {
                        if (typeOf(t) == "boolean") {
                            if (t.toString().toLowerCase() == "true")
                                return 1;
                            if (t.toString().toLowerCase() == "false")
                                return 0
                        }
                        return isRealNumber(t) ? Math.floor(parseFloat(t)) : formula.error.v
                    }
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            ISEVEN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseInt(t),
                        !(Math.abs(t) & 1)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            ISODD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseInt(t),
                        !!(Math.abs(t) & 1)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            LCM: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array")
                            if (typeOf(l[0]) == "array") {
                                if (!funcMethods.isDyadicArr(l))
                                    return formula.error.v;
                                t = t.concat(funcMethods.getDataArr(l))
                            } else
                                t = t.concat(l);
                        else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "number", !0)) : t.push(l)
                    }
                    for (var a = 0; a < t.length; a++) {
                        var o = t[a];
                        if (!isRealNumber(o))
                            return formula.error.v;
                        if (o = parseInt(o),
                            o < 0)
                            return formula.error.nm;
                        t[a] = o
                    }
                    for (var e, s, u, d, f = 1; (u = t.pop()) !== void 0;)
                        for (u == 0 && (f = 0); u > 1;) {
                            if (u % 2) {
                                for (e = 3,
                                    s = Math.floor(Math.sqrt(u)); e <= s && u % e; e += 2)
                                    ;
                                d = e <= s ? e : u
                            } else
                                d = 2;
                            for (u /= d,
                                f *= d,
                                e = t.length; e; t[--e] % d == 0 && (t[e] /= d) === 1 && t.splice(e, 1))
                                ;
                        }
                    return f >= Math.pow(2, 53) ? formula.error.nm : f
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            LN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        t <= 0 ? formula.error.nm : Math.log(t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            LOG: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    if (t = parseFloat(t),
                        t <= 0)
                        return formula.error.nm;
                    if (arguments.length == 2) {
                        var l = funcMethods.getFirstValue(arguments[1]);
                        if (isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        if (l = parseFloat(l),
                            l <= 0)
                            return formula.error.nm
                    } else
                        var l = 10;
                    return Math.log(t) / Math.log(l)
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            LOG10: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        t <= 0 ? formula.error.nm : Math.log(t) / Math.log(10)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            MOD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    if (l = parseFloat(l),
                        l == 0)
                        return formula.error.d;
                    var a = Math.abs(t % l);
                    return l > 0 ? a : -a
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            MROUND: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseFloat(l),
                        t * l < 0 ? formula.error.nm : Math.round(t / l) * l) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            ODD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = Math.ceil(Math.abs(t));
                    return l = l & 1 ? l : l + 1,
                        t >= 0 ? l : -l
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            SUMSQ: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "number", !0)) : t.push(l)
                    }
                    var a = 0;
                    if (t.length > 0)
                        for (var e = 0; e < t.length; e++) {
                            var o = t[e];
                            if (!isRealNumber(o))
                                return formula.error.v;
                            o = parseFloat(o),
                                a += o * o
                        }
                    return a
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            COMBIN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseInt(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseInt(l),
                        t < 0 || l < 0 || t < l ? formula.error.nm : funcMethods.factorial(t) / (funcMethods.factorial(l) * funcMethods.factorial(t - l))) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            SUBTOTAL: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    let m = function (g) {
                        switch (g) {
                            case 1:
                            case 101:
                                return window.luckysheet_function.AVERAGE.f.apply(window.luckysheet_function.AVERAGE, s);
                            case 2:
                            case 102:
                                return window.luckysheet_function.COUNT.f.apply(window.luckysheet_function.COUNT, s);
                            case 3:
                            case 103:
                                return window.luckysheet_function.COUNTA.f.apply(window.luckysheet_function.COUNTA, s);
                            case 4:
                            case 104:
                                return window.luckysheet_function.MAX.f.apply(window.luckysheet_function.MAX, s);
                            case 5:
                            case 105:
                                return window.luckysheet_function.MIN.f.apply(window.luckysheet_function.MIN, s);
                            case 6:
                            case 106:
                                return window.luckysheet_function.PRODUCT.f.apply(window.luckysheet_function.PRODUCT, s);
                            case 7:
                            case 107:
                                return window.luckysheet_function.STDEVA.f.apply(window.luckysheet_function.STDEVA, s);
                            case 8:
                            case 108:
                                return window.luckysheet_function.STDEVP.f.apply(window.luckysheet_function.STDEVP, s);
                            case 9:
                            case 109:
                                return window.luckysheet_function.SUM.f.apply(window.luckysheet_function.SUM, s);
                            case 10:
                            case 110:
                                return window.luckysheet_function.VAR_S.f.apply(window.luckysheet_function.VAR_S, s);
                            case 11:
                            case 111:
                                return window.luckysheet_function.VAR_P.f.apply(window.luckysheet_function.VAR_P, s)
                        }
                    };
                    var t = arguments[0], l;
                    if (typeOf(t) == "array")
                        if (typeOf(t[0]) == "array") {
                            if (!funcMethods.isDyadicArr(t))
                                return formula.error.v;
                            l = [];
                            for (var e = 0; e < t.length; e++) {
                                for (var a = [], o = 0; o < t[e].length; o++)
                                    a.push(t[e][o]);
                                l.push(a)
                            }
                        } else {
                            l = [];
                            for (var e = 0; e < t.length; e++)
                                l.push(t[e])
                        }
                    else
                        typeOf(t) == "object" && t.startCell != null ? l = funcMethods.getFirstValue(t) : l = t;
                    var s = Array.prototype.slice.apply(arguments);
                    if (s.shift(),
                        typeOf(l) == "array") {
                        var u = [];
                        if (typeOf(l[0]) == "array")
                            for (var e = 0; e < l.length; e++) {
                                for (var a = [], o = 0; o < l[e].length; o++) {
                                    var d = l[e][o];
                                    isErrorValue(d) ? a.push(d) : isRealNumber(d) ? (d = parseInt(d),
                                        d < 1 || d > 111 || d > 11 && d < 101 ? a.push(formula.error.v) : a.push(m(d))) : a.push(formula.error.v)
                                }
                                u.push(a)
                            }
                        else
                            for (var e = 0; e < l.length; e++) {
                                var d = l[e];
                                isErrorValue(d) ? u.push(d) : isRealNumber(d) ? (d = parseInt(d),
                                    d < 1 || d > 111 || d > 11 && d < 101 ? u.push(formula.error.v) : u.push(m(d))) : u.push(formula.error.v)
                            }
                        return u
                    } else
                        return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseInt(l),
                            l < 1 || l > 111 || l > 11 && l < 101 ? formula.error.v : m(l)) : formula.error.v
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            ASIN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        t < -1 || t > 1 ? formula.error.nm : Math.asin(t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            COUNTIF: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    let m = function (g, y) {
                        /[<>=!*?]/.test(y) || (y = '=="' + y + '"'),
                            y = y.replace("<>", "!=");
                        var v = 0;
                        if (typeOf(g) == "array") {
                            for (var k = 0; k < g.length; k++)
                                for (var b = 0; b < g[k].length; b++)
                                    if (g[k][b] != null && !isRealNull(g[k][b].v)) {
                                        var w = g[k][b].v;
                                        y.indexOf("*") > -1 || y.indexOf("?") > -1 ? formula.isWildcard(w, y) && v++ : typeof w != "string" ? new Function("return " + w + y)() && v++ : new Function('return "' + w + '"' + y)() && v++
                                    }
                        } else if (g != null && !isRealNull(g.v)) {
                            var w = g.v;
                            y.indexOf("*") > -1 || y.indexOf("?") > -1 ? formula.isWildcard(w, y) && v++ : typeof w != "string" ? new Function("return " + w + y)() && v++ : new Function('return "' + w + '"' + y)() && v++
                        }
                        return v
                    };
                    var t = arguments[0], l;
                    if (typeOf(t) == "object" && t.startCell != null)
                        l = t.data;
                    else
                        return formula.error.v;
                    var a = arguments[1], o;
                    if (typeOf(a) == "array")
                        if (o = [],
                            typeOf(a[0]) == "array") {
                            if (!funcMethods.isDyadicArr(a))
                                return formula.error.v;
                            for (var e = 0; e < a.length; e++) {
                                for (var s = [], u = 0; u < a[e].length; u++)
                                    s.push(a[e][u]);
                                o.push(s)
                            }
                        } else
                            for (var e = 0; e < a.length; e++)
                                o.push(a[e]);
                    else if (typeOf(a) == "object" && a.startCell != null) {
                        if (a.rowl > 1 || a.coll > 1)
                            return 0;
                        o = a.data.v
                    } else
                        o = a;
                    if (typeOf(o) == "array") {
                        var d = [];
                        if (typeOf(o[0]) == "array")
                            for (var e = 0; e < o.length; e++) {
                                for (var s = [], u = 0; u < o[e].length; u++)
                                    s.push(m(l, o[e][u]));
                                d.push(s)
                            }
                        else
                            for (var e = 0; e < o.length; e++)
                                d.push(m(l, o[e]));
                        return d
                    } else
                        return m(l, o)
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            RADIANS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        t * Math.PI / 180) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            RAND: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                try {
                    return Math.floor(Math.random() * 1e9) / 1e9
                } catch (n) {
                    var e = n;
                    return e = formula.errorInfo(e),
                        [formula.error.v, e]
                }
            },
            COUNTUNIQUE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "text", !0)) : t.push(l)
                    }
                    return window.luckysheet_function.UNIQUE.f(t)
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            DEGREES: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        t * 180 / Math.PI) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            ERFC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        jStat.erfc(t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            EVEN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = Math.ceil(Math.abs(t));
                    return l = l & 1 ? l + 1 : l,
                        t > 0 ? l : -l
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            EXP: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        Math.exp(t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            FACT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        if (typeOf(t) == "boolean")
                            t.toString().toLowerCase() == "true" ? t = 1 : t.toString().toLowerCase() == "false" && (t = 0);
                        else
                            return formula.error.v;
                    return t = parseInt(t),
                        t < 0 ? formula.error.nm : funcMethods.factorial(t)
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            FACTDOUBLE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        if (typeOf(t) == "boolean")
                            t.toString().toLowerCase() == "true" ? t = 1 : t.toString().toLowerCase() == "false" && (t = 0);
                        else
                            return formula.error.v;
                    return t = parseInt(t),
                        t < 0 ? formula.error.nm : funcMethods.factorialDouble(t)
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            PI: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                try {
                    return Math.PI
                } catch (n) {
                    var e = n;
                    return e = formula.errorInfo(e),
                        [formula.error.v, e]
                }
            },
            FLOOR: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    if (l = parseFloat(l),
                        l == 0)
                        return formula.error.d;
                    if (t > 0 && l < 0)
                        return formula.error.nm;
                    var a = -Math.floor(Math.log(Math.abs(l)) / Math.log(10));
                    return t >= 0 ? Math.floor(t / l) * l * Math.pow(10, a) / Math.pow(10, a) : -(Math.ceil(Math.abs(t) / l) * l * Math.pow(10, a)) / Math.pow(10, a)
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            GCD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !1))
                        } else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "number", !1)) : t.push(l)
                    }
                    if (!isRealNumber(t[0]))
                        return formula.error.v;
                    var a = parseInt(t[0]);
                    if (a < 0 || a >= Math.pow(2, 53))
                        return formula.error.nm;
                    for (var e = 1; e < t.length; e++) {
                        var o = t[e];
                        if (!isRealNumber(o))
                            return formula.error.v;
                        if (o = parseInt(o),
                            o < 0 || o >= Math.pow(2, 53))
                            return formula.error.nm;
                        for (; a && o;)
                            a > o ? a %= o : o %= a;
                        a += o
                    }
                    return a
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            RANDBETWEEN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseInt(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseInt(l),
                        t > l ? formula.error.nm : t + Math.ceil((l - t + 1) * Math.random()) - 1) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            ROUND: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseInt(l);
                    var a = t > 0 ? 1 : -1;
                    return a * Math.round(Math.abs(t) * Math.pow(10, l)) / Math.pow(10, l)
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            ROUNDDOWN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseInt(l);
                    var a = t > 0 ? 1 : -1;
                    return a * Math.floor(Math.abs(t) * Math.pow(10, l)) / Math.pow(10, l)
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            ROUNDUP: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseInt(l);
                    var a = t > 0 ? 1 : -1;
                    return a * Math.ceil(Math.abs(t) * Math.pow(10, l)) / Math.pow(10, l)
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            SERIESSUM: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = arguments[3]
                        , s = [];
                    if (typeOf(o) == "array") {
                        if (typeOf(o[0]) == "array" && !funcMethods.isDyadicArr(o))
                            return formula.error.v;
                        s = s.concat(funcMethods.getDataArr(o, !1))
                    } else
                        typeOf(o) == "object" && o.startCell != null ? s = s.concat(funcMethods.getCellDataArr(o, "number", !1)) : s.push(o);
                    if (!isRealNumber(s[0]))
                        return formula.error.v;
                    for (var u = parseFloat(s[0]) * Math.pow(t, l), e = 1; e < s.length; e++) {
                        var d = s[e];
                        if (!isRealNumber(d))
                            return formula.error.v;
                        d = parseFloat(d),
                            u += d * Math.pow(t, l + e * a)
                    }
                    return u
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            SIGN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    if (t = parseFloat(t),
                        t > 0)
                        return 1;
                    if (t == 0)
                        return 0;
                    if (t < 0)
                        return -1
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            SIN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        Math.sin(t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            SINH: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        (Math.exp(t) - Math.exp(-t)) / 2) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            SQRT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        t < 0 ? formula.error.nm : Math.sqrt(t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            SQRTPI: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        t < 0 ? formula.error.nm : Math.sqrt(t * Math.PI)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            GAMMALN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        t <= 0 ? formula.error.nm : jStat.gammaln(t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            COS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        Math.cos(t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            TRUNC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    if (t = parseFloat(t),
                        arguments.length == 2) {
                        var l = funcMethods.getFirstValue(arguments[1]);
                        if (isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    } else
                        var l = 0;
                    var a = t > 0 ? 1 : -1;
                    return a * Math.floor(Math.abs(t) * Math.pow(10, l)) / Math.pow(10, l)
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            QUOTIENT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseFloat(l),
                        l == 0 ? formula.error.d : parseInt(t / l, 10)) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            POWER: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseFloat(l),
                        t == 0 && l == 0 ? formula.error.nm : t < 0 && l.toString().indexOf(".") > -1 ? formula.error.nm : Math.pow(t, l)) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },

            SUMIFS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = 0
                        , l = arguments;
                    getValues(l);
                    // Fast path (custom): hash-based candidate rows on pass-cached ranges.
                    var a = formula._passFlat(l[0])
                        , _cand = a ? formula._ifsCandidates(l, 1, a.length) : null;
                    if (_cand) {
                        for (var e = 0; e < _cand.length; e++)
                            t = preciseCalc(t, "+", a[_cand[e]] || '');
                        return t
                    }
                    a || (a = formula.getRangeArray(l[0])[0]);
                    for (var o = new Array(a.length), e = 0; e < o.length; e++)
                        o[e] = !0;
                    for (var e = 1; e < l.length; e += 2)
                        for (var s = formula.getRangeArray(l[e])[0], u = l[e + 1], d = 0; d < s.length; d++) {
                            var f = s[d];
                            o[d] = o[d] && !!f && formula.acompareb(f, u)
                        }
                    for (var e = 0; e < a.length; e++)
                        o[e] && (t = preciseCalc(t, "+", a[e] || ''));
                    return t
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            GET_TARGET: function () {
                try {
                    var e = window.luckysheetCurrentIndex
                        , n = store.currentSheetIndex;
                    if (e !== n)
                        return;
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction;
                    return setTimeout(() => {
                        var s = editor.deepCopyFlowData(store.flowdata);
                        let u = jm(nu);
                        if (u.forEach((d, f) => {
                            d.forEach((m, g) => {
                                setCellValue(t + f, l + g, s, m)
                            }
                            )
                        }
                        ),
                            s[t][l].f = a,
                            delete s[t][l].m,
                            n === store.currentSheetIndex)
                            refreshGrid(s, [{
                                row: [t, t + u.length],
                                column: [l, l + u[0].length]
                            }]);
                        else {
                            let d = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
                            d.data = s
                        }
                    }
                        , 300),
                        "loading..."
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            GET_AIRTABLE_DATA: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentIndex
                        , l = store.currentSheetIndex;
                    if (t !== l)
                        return;
                    var a = window.luckysheetCurrentRow
                        , o = window.luckysheetCurrentColumn;
                    let f = funcMethods.getFirstValue(arguments[0])
                        , m = funcMethods.getFirstValue(arguments[1])
                        , g = funcMethods.getFirstValue(arguments[2]);
                    var s = window.luckysheetCurrentFunction
                        , u = editor.deepCopyFlowData(store.flowdata);
                    return Ym(f, m, g, y => {
                        if (y.forEach((v, k) => {
                            v.forEach((b, w) => {
                                setCellValue(a + k, o + w, u, b)
                            }
                            )
                        }
                        ),
                            u[a][o].f = s,
                            delete u[a][o].m,
                            l === store.currentSheetIndex)
                            refreshGrid(u, [{
                                row: [a, a + y.length],
                                column: [o, o + y[0].length]
                            }]);
                        else {
                            let v = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
                            v.data = u
                        }
                    }
                        , y => {
                            var v = y;
                            return v = formula.errorInfo(v),
                                [formula.error.v, v]
                        }
                    ),
                        "loading..."
                } catch (f) {
                    var d = f;
                    return d = formula.errorInfo(d),
                        [formula.error.v, d]
                }
            },
            ASK_AI: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    let d = window.luckysheetCurrentIndex
                        , f = store.currentSheetIndex;
                    if (d !== f)
                        return;
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = arguments
                        , s = formula.getRangeArrayTwo(o[1].data);
                    let m = Um(nu)
                        , g = Gm(s, m);
                    return setTimeout(() => {
                        var y = editor.deepCopyFlowData(store.flowdata);
                        if (g.forEach((v, k) => {
                            v.forEach((b, w) => {
                                setCellValue(t + k, l + w, y, b)
                            }
                            )
                        }
                        ),
                            y[t][l].f = a,
                            delete y[t][l].m,
                            f === store.currentSheetIndex)
                            refreshGrid(y, [{
                                row: [t, t + g.length],
                                column: [l, l + g[0].length]
                            }]);
                        else {
                            let v = store.luckysheetfile[sheetPosition(store.currentSheetIndex)];
                            v.data = y
                        }
                    }
                        , 300),
                        "loading..."
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            COUNTIFS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments;
                    getValues(t);
                    // Fast path (custom): hash-based candidate rows on pass-cached ranges.
                    var _f0 = formula._passFlat(t[0])
                        , _cand = _f0 ? formula._ifsCandidates(t, 0, _f0.length) : null;
                    if (_cand)
                        return _cand.length;
                    for (var l = new Array((_f0 || formula.getRangeArray(t[0])[0]).length), e = 0; e < l.length; e++)
                        l[e] = !0;
                    for (var e = 0; e < t.length; e += 2)
                        for (var a = formula.getRangeArray(t[e])[0], o = t[e + 1], s = 0; s < a.length; s++) {
                            var u = a[s];
                            l[s] = l[s] && !!u && formula.acompareb(u, o)
                        }
                    for (var d = 0, e = 0; e < l.length; e++)
                        l[e] && d++;
                    return d
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            PRODUCT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "number", !0)) : t.push(l)
                    }
                    for (var a = 1, e = 0; e < t.length; e++) {
                        var o = t[e];
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseFloat(o),
                            a *= o
                    }
                    return a
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            HARMEAN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "number", !0)) : t.push(l)
                    }
                    for (var a = 0, o = 0, e = 0; e < t.length; e++) {
                        var s = t[e];
                        if (!isRealNumber(s))
                            return formula.error.v;
                        if (s = parseFloat(s),
                            s <= 0)
                            return formula.error.nm;
                        a += 1 / s,
                            o++
                    }
                    return o / a
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            HYPGEOMDIST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    let d = function (m, g, y, v) {
                        var k = funcMethods.factorial(y) / (funcMethods.factorial(m) * funcMethods.factorial(y - m))
                            , b = funcMethods.factorial(v - y) / (funcMethods.factorial(g - m) * funcMethods.factorial(v - y - g + m))
                            , w = funcMethods.factorial(v) / (funcMethods.factorial(g) * funcMethods.factorial(v - g));
                        return k * b / w
                    }
                        , f = function (m, g, y, v) {
                            for (var k = 0, b = 0; b <= m; b++)
                                k += d(b, g, y, v);
                            return k
                        };
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseInt(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseInt(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseInt(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseInt(o);
                    var s = funcMethods.getCellBoolen(arguments[4]);
                    return isErrorValue(s) ? s : t < 0 || t > Math.min(l, a) || t < Math.max(0, l - o + a) ? formula.error.nm : l <= 0 || l > o ? formula.error.nm : a <= 0 || a > o ? formula.error.nm : o <= 0 ? formula.error.nm : s ? f(t, l, a, o) : d(t, l, a, o)
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            INTERCEPT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = 0
                        , l = arguments[0]
                        , a = [];
                    if (typeOf(l) == "array") {
                        if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                            return formula.error.v;
                        a = a.concat(funcMethods.getDataArr(l, !1))
                    } else
                        typeOf(l) == "object" && l.startCell != null ? a = a.concat(funcMethods.getCellDataArr(l, "text", !1)) : a.push(l);
                    var o = arguments[1]
                        , s = [];
                    if (typeOf(o) == "array") {
                        if (typeOf(o[0]) == "array" && !funcMethods.isDyadicArr(o))
                            return formula.error.v;
                        s = s.concat(funcMethods.getDataArr(o, !1))
                    } else
                        typeOf(o) == "object" && o.startCell != null ? s = s.concat(funcMethods.getCellDataArr(o, "text", !1)) : s.push(o);
                    if (a.length != s.length)
                        return formula.error.na;
                    for (var u = [], d = [], e = 0; e < a.length; e++) {
                        var f = a[e]
                            , m = s[e];
                        isRealNumber(f) && isRealNumber(m) && (u.push(parseFloat(f)),
                            d.push(parseFloat(m)))
                    }
                    if (funcMethods.variance_s(d) == 0)
                        return formula.error.d;
                    for (var g = jStat.mean(d), y = jStat.mean(u), v = d.length, k = 0, b = 0, e = 0; e < v; e++)
                        k += (d[e] - g) * (u[e] - y),
                            b += Math.pow(d[e] - g, 2);
                    var w = k / b
                        , x = y - w * g;
                    return x + w * t
                } catch (S) {
                    var C = S;
                    return C = formula.errorInfo(C),
                        [formula.error.v, C]
                }
            },
            KURT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "text", !0)) : t.push(l)
                    }
                    for (var a = [], o = 0; o < t.length; o++) {
                        var s = t[o];
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s),
                            a.push(s)
                    }
                    if (a.length < 4 || funcMethods.standardDeviation_s(a) == 0)
                        return formula.error.d;
                    for (var u = jStat.mean(a), d = a.length, f = 0, e = 0; e < d; e++)
                        f += Math.pow(a[e] - u, 4);
                    return f = f / Math.pow(jStat.stdev(a, !0), 4),
                        d * (d + 1) / ((d - 1) * (d - 2) * (d - 3)) * f - 3 * (d - 1) * (d - 1) / ((d - 2) * (d - 3))
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            LARGE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = [];
                    if (typeOf(arguments[0]) == "array") {
                        if (typeOf(arguments[0][0]) == "array" && !funcMethods.isDyadicArr(arguments[0]))
                            return formula.error.v;
                        t = t.concat(funcMethods.getDataArr(arguments[0], !0))
                    } else
                        typeOf(arguments[0]) == "object" && arguments[0].startCell != null ? t = t.concat(funcMethods.getCellDataArr(arguments[0], "text", !0)) : t.push(arguments[0]);
                    for (var l = [], a = 0; a < t.length; a++) {
                        var o = t[a];
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseFloat(o),
                            l.push(o)
                    }
                    var s;
                    if (typeOf(arguments[1]) == "array") {
                        if (typeOf(arguments[1][0]) == "array" && !funcMethods.isDyadicArr(arguments[1]))
                            return formula.error.v;
                        s = funcMethods.getDataArr(arguments[1])
                    } else if (typeOf(arguments[1]) == "object" && arguments[1].startCell != null) {
                        if (arguments[1].rowl > 1 || arguments[1].coll > 1)
                            return formula.error.v;
                        var u = arguments[1].data;
                        if (u == null || isRealNull(u.v))
                            var s = 0;
                        else
                            var s = u.v
                    } else
                        s = arguments[1];
                    if (typeOf(s) == "array") {
                        if (l.length == 0)
                            return formula.error.nm;
                        for (var d = [], e = 0; e < s.length; e++) {
                            if (!isRealNumber(s[e])) {
                                d.push(formula.error.v);
                                continue
                            }
                            if (s[e] = Math.ceil(parseFloat(s[e])),
                                s[e] <= 0 || s[e] > l.length) {
                                d.push(formula.error.nm);
                                continue
                            }
                            d.push(t.sort(function (g, y) {
                                return y - g
                            })[s[e] - 1])
                        }
                        return d
                    } else
                        return isRealNumber(s) ? (s = Math.ceil(parseFloat(s)),
                            l.length == 0 ? formula.error.nm : s <= 0 || s > l.length ? formula.error.nm : t.sort(function (m, g) {
                                return g - m
                            })[s - 1]) : formula.error.v
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            STDEVA: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !1))
                        } else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "text", !1)) : t.push(l)
                    }
                    for (var a = [], o = 0; o < t.length; o++) {
                        var s = t[o];
                        isRealNumber(s) ? s = parseFloat(s) : s.toString().toLowerCase() == "true" ? s = 1 : s = 0,
                            a.push(s)
                    }
                    return a.length == 0 ? 0 : a.length == 1 ? formula.error.d : funcMethods.standardDeviation_s(a)
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            STDEVP: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else
                            typeOf(l) == "object" && l.startCell != null ? t = t.concat(funcMethods.getCellDataArr(l, "text", !0)) : t.push(l)
                    }
                    for (var a = [], o = 0; o < t.length; o++) {
                        var s = t[o];
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s),
                            a.push(s)
                    }
                    return a.length == 0 ? 0 : a.length == 1 ? formula.error.d : funcMethods.standardDeviation(a)
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            GEOMEAN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "text", !0));
                        else if (typeOf(l) == "boolean")
                            l.toString().toLowerCase() == "true" ? t.push(1) : l.toString().toLowerCase() == "false" && t.push(0);
                        else if (isRealNumber(l))
                            t.push(l);
                        else
                            return formula.error.v
                    }
                    for (var a = [], o = 0; o < t.length; o++) {
                        var s = t[o];
                        if (!!isRealNumber(s)) {
                            if (s = parseFloat(s),
                                s <= 0)
                                return formula.error.nm;
                            a.push(s)
                        }
                    }
                    return a.length == 0 ? formula.error.nm : jStat.geomean(a)
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            RANK_EQ: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = arguments[1]
                        , a = [];
                    if (typeOf(l) == "array") {
                        if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                            return formula.error.v;
                        a = a.concat(funcMethods.getDataArr(l, !0))
                    } else
                        typeOf(l) == "object" && l.startCell != null ? a = a.concat(funcMethods.getCellDataArr(l, "number", !0)) : a.push(l);
                    for (var o = [], s = 0; s < a.length; s++) {
                        var u = a[s];
                        if (!isRealNumber(u))
                            return formula.error.v;
                        u = parseFloat(u),
                            o.push(u)
                    }
                    if (arguments.length == 3) {
                        var d = funcMethods.getCellBoolen(arguments[2]);
                        if (isErrorValue(d))
                            return d
                    } else
                        var d = !1;
                    var f = d ? function (y, v) {
                        return y - v
                    }
                        : function (y, v) {
                            return v - y
                        }
                        ;
                    o = o.sort(f);
                    var m = o.indexOf(t);
                    return m == -1 ? formula.error.na : m + 1
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            RANK_AVG: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = arguments[1]
                        , a = [];
                    if (typeOf(l) == "array") {
                        if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                            return formula.error.v;
                        a = a.concat(funcMethods.getDataArr(l, !0))
                    } else
                        typeOf(l) == "object" && l.startCell != null ? a = a.concat(funcMethods.getCellDataArr(l, "number", !0)) : a.push(l);
                    for (var o = [], s = 0; s < a.length; s++) {
                        var u = a[s];
                        if (!isRealNumber(u))
                            return formula.error.v;
                        u = parseFloat(u),
                            o.push(u)
                    }
                    if (arguments.length == 3) {
                        var d = funcMethods.getFirstValue(arguments[2]);
                        if (isErrorValue(d))
                            return d;
                        if (typeOf(d) != "boolean")
                            if (typeOf(d) == "string" && (d.toLowerCase() == "true" || d.toLowerCase() == "false"))
                                d.toLowerCase() == "true" && (d = !0),
                                    d.toLowerCase() == "false" && (d = !1);
                            else if (isRealNumber(d))
                                d = parseFloat(d),
                                    d = d != 0;
                            else
                                return formula.error.v
                    } else
                        var d = !1;
                    var f = d ? function (y, v) {
                        return y - v
                    }
                        : function (y, v) {
                            return v - y
                        }
                        ;
                    o = o.sort(f);
                    for (var m = 0, e = 0; e < o.length; e++)
                        o[e] == t && m++;
                    return m > 1 ? (2 * o.indexOf(t) + m + 1) / 2 : o.indexOf(t) + 1
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            PERCENTRANK_EXC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !0))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "number", !0)) : l.push(t);
                    for (var a = [], o = 0; o < l.length; o++) {
                        var s = l[o];
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s),
                            a.push(s)
                    }
                    var u = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(u))
                        return u;
                    if (!isRealNumber(u))
                        return formula.error.v;
                    if (u = parseFloat(u),
                        arguments.length == 3) {
                        var d = funcMethods.getFirstValue(arguments[2]);
                        if (isErrorValue(d))
                            return d;
                        if (!isRealNumber(d))
                            return formula.error.v;
                        d = parseInt(d)
                    } else
                        var d = 3;
                    if (a.length == 0)
                        return formula.error.nm;
                    if (d < 1)
                        return formula.error.nm;
                    if (a.length == 1 && a[0] == u)
                        return 1;
                    a = a.sort(function (x, C) {
                        return x - C
                    });
                    for (var f = window.luckysheet_function.UNIQUE.f(a)[0], m = a.length, g = f.length, y = Math.pow(10, d), v = 0, k = !1, e = 0; !k && e < g;)
                        u === f[e] ? (v = (a.indexOf(f[e]) + 1) / (m + 1),
                            k = !0) : u >= f[e] && (u < f[e + 1] || e === g - 1) && (v = (a.lastIndexOf(f[e]) + 1 + (u - f[e]) / (f[e + 1] - f[e])) / (m + 1),
                                k = !0),
                            e++;
                    return isNaN(v) ? formula.error.na : Math.floor(v * y) / y
                } catch (w) {
                    var b = w;
                    return b = formula.errorInfo(b),
                        [formula.error.v, b]
                }
            },
            PERCENTRANK_INC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !0))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "number", !0)) : l.push(t);
                    for (var a = [], o = 0; o < l.length; o++) {
                        var s = l[o];
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s),
                            a.push(s)
                    }
                    var u = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(u))
                        return u;
                    if (!isRealNumber(u))
                        return formula.error.v;
                    if (u = parseFloat(u),
                        arguments.length == 3) {
                        var d = funcMethods.getFirstValue(arguments[2]);
                        if (isErrorValue(d))
                            return d;
                        if (!isRealNumber(d))
                            return formula.error.v;
                        d = parseInt(d)
                    } else
                        var d = 3;
                    if (a.length == 0)
                        return formula.error.nm;
                    if (d < 1)
                        return formula.error.nm;
                    if (a.length == 1 && a[0] == u)
                        return 1;
                    a = a.sort(function (x, C) {
                        return x - C
                    });
                    for (var f = window.luckysheet_function.UNIQUE.f(a)[0], m = a.length, g = f.length, y = Math.pow(10, d), v = 0, k = !1, e = 0; !k && e < g;)
                        u === f[e] ? (v = a.indexOf(f[e]) / (m - 1),
                            k = !0) : u >= f[e] && (u < f[e + 1] || e === g - 1) && (v = (a.lastIndexOf(f[e]) + (u - f[e]) / (f[e + 1] - f[e])) / (m - 1),
                                k = !0),
                            e++;
                    return isNaN(v) ? formula.error.na : Math.floor(v * y) / y
                } catch (w) {
                    var b = w;
                    return b = formula.errorInfo(b),
                        [formula.error.v, b]
                }
            },
            FORECAST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = arguments[1]
                        , a = [];
                    if (typeOf(l) == "array") {
                        if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                            return formula.error.v;
                        a = a.concat(funcMethods.getDataArr(l, !1))
                    } else
                        typeOf(l) == "object" && l.startCell != null ? a = a.concat(funcMethods.getCellDataArr(l, "text", !1)) : a.push(l);
                    var o = arguments[2]
                        , s = [];
                    if (typeOf(o) == "array") {
                        if (typeOf(o[0]) == "array" && !funcMethods.isDyadicArr(o))
                            return formula.error.v;
                        s = s.concat(funcMethods.getDataArr(o, !1))
                    } else
                        typeOf(o) == "object" && o.startCell != null ? s = s.concat(funcMethods.getCellDataArr(o, "text", !1)) : s.push(o);
                    if (a.length != s.length)
                        return formula.error.na;
                    for (var u = [], d = [], e = 0; e < a.length; e++) {
                        var f = a[e]
                            , m = s[e];
                        isRealNumber(f) && isRealNumber(m) && (u.push(parseFloat(f)),
                            d.push(parseFloat(m)))
                    }
                    if (funcMethods.variance_s(d) == 0)
                        return formula.error.d;
                    for (var g = jStat.mean(d), y = jStat.mean(u), v = d.length, k = 0, b = 0, e = 0; e < v; e++)
                        k += (d[e] - g) * (u[e] - y),
                            b += Math.pow(d[e] - g, 2);
                    var w = k / b
                        , x = y - w * g;
                    return x + w * t
                } catch (S) {
                    var C = S;
                    return C = formula.errorInfo(C),
                        [formula.error.v, C]
                }
            },
            FISHERINV: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = Math.exp(2 * t);
                    return (l - 1) / (l + 1)
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            FISHER: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        t <= -1 || t >= 1 ? formula.error.nm : Math.log((1 + t) / (1 - t)) / 2) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            MODE_SNGL: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "number", !0));
                        else {
                            if (!isRealNumber(l))
                                return formula.error.v;
                            t.push(l)
                        }
                    }
                    for (var a = [], e = 0; e < t.length; e++) {
                        var o = t[e];
                        isRealNumber(o) && a.push(parseFloat(o))
                    }
                    for (var s = {}, u = [], d = 0, f, e = 0; e < a.length; e++)
                        f = a[e],
                            s[f] = s[f] ? s[f] + 1 : 1,
                            s[f] > d && (d = s[f],
                                u = []),
                            s[f] == d && (u[u.length] = f);
                    if (d <= 1)
                        return formula.error.na;
                    for (var m = a.indexOf(u[0]), g = 0; g < u.length; g++) {
                        var y = a.indexOf(u[g]);
                        y < m && (m = y)
                    }
                    return a[m]
                } catch (k) {
                    var v = k;
                    return v = formula.errorInfo(v),
                        [formula.error.v, v]
                }
            },
            WEIBULL_DIST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getCellBoolen(arguments[3]);
                    return isErrorValue(o) ? o : t < 0 || l <= 0 || a <= 0 ? formula.error.nm : o ? 1 - Math.exp(-Math.pow(t / a, l)) : Math.pow(t, l - 1) * Math.exp(-Math.pow(t / a, l)) * l / Math.pow(a, l)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            AVEDEV: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "number", !0));
                        else {
                            if (!isRealNumber(l))
                                return formula.error.v;
                            t.push(l)
                        }
                    }
                    for (var a = [], e = 0; e < t.length; e++) {
                        var o = t[e];
                        isRealNumber(o) && a.push(parseFloat(o))
                    }
                    return a.length == 0 ? formula.error.nm : jStat.sum(jStat(a).subtract(jStat.mean(a)).abs()[0]) / a.length
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            AVERAGEA: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !1))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "number", !0));
                        else if (s.toString.toLowerCase() == "true")
                            t.push(1);
                        else if (s.toString.toLowerCase() == "false")
                            t.push(0);
                        else if (isRealNumber(l))
                            t.push(l);
                        else
                            return formula.error.v
                    }
                    for (var a = 0, o = 0, e = 0; e < t.length; e++) {
                        var s = t[e];
                        isRealNumber(s) ? a += parseFloat(s) : s.toString().toLowerCase() == "true" ? a += 1 : a += 0,
                            o++
                    }
                    return o == 0 ? formula.error.d : a / o
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            BINOM_DIST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseInt(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseInt(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getCellBoolen(arguments[3]);
                    return isErrorValue(o) ? o : t < 0 || t > l ? formula.error.nm : a < 0 || a > 1 ? formula.error.nm : o ? jStat.binomial.cdf(t, l, a) : jStat.binomial.pdf(t, l, a)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            BINOM_INV: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseInt(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    if (a = parseFloat(a),
                        t < 0)
                        return formula.error.nm;
                    if (l < 0 || l > 1)
                        return formula.error.nm;
                    if (a < 0 || a > 1)
                        return formula.error.nm;
                    for (var o = 0; o <= t;) {
                        if (jStat.binomial.cdf(o, t, l) >= a)
                            return o;
                        o++
                    }
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            CONFIDENCE_NORM: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    return isErrorValue(a) ? a : isRealNumber(a) ? (a = parseInt(a),
                        t <= 0 || t >= 1 ? formula.error.nm : l <= 0 ? formula.error.nm : a < 1 ? formula.error.nm : jStat.normalci(1, t, l, a)[1] - 1) : formula.error.v
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            CORREL: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !1))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "text", !1)) : l.push(t);
                    var a = arguments[1]
                        , o = [];
                    if (typeOf(a) == "array") {
                        if (typeOf(a[0]) == "array" && !funcMethods.isDyadicArr(a))
                            return formula.error.v;
                        o = o.concat(funcMethods.getDataArr(a, !1))
                    } else
                        typeOf(a) == "object" && a.startCell != null ? o = o.concat(funcMethods.getCellDataArr(a, "text", !1)) : o.push(a);
                    if (l.length != o.length)
                        return formula.error.na;
                    for (var s = [], u = [], e = 0; e < l.length; e++) {
                        var d = l[e]
                            , f = o[e];
                        isRealNumber(d) && isRealNumber(f) && (s.push(parseFloat(d)),
                            u.push(parseFloat(f)))
                    }
                    return s.length == 0 || u.length == 0 || funcMethods.standardDeviation(s) == 0 || funcMethods.standardDeviation(u) == 0 ? formula.error.d : jStat.corrcoeff(s, u)
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            COVARIANCE_P: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !1))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "text", !1)) : l.push(t);
                    var a = arguments[1]
                        , o = [];
                    if (typeOf(a) == "array") {
                        if (typeOf(a[0]) == "array" && !funcMethods.isDyadicArr(a))
                            return formula.error.v;
                        o = o.concat(funcMethods.getDataArr(a, !1))
                    } else
                        typeOf(a) == "object" && a.startCell != null ? o = o.concat(funcMethods.getCellDataArr(a, "text", !1)) : o.push(a);
                    if (l.length != o.length)
                        return formula.error.na;
                    for (var s = [], u = [], e = 0; e < l.length; e++) {
                        var d = l[e]
                            , f = o[e];
                        isRealNumber(d) && isRealNumber(f) && (s.push(parseFloat(d)),
                            u.push(parseFloat(f)))
                    }
                    if (s.length == 0 || u.length == 0)
                        return formula.error.d;
                    for (var m = jStat.mean(s), g = jStat.mean(u), y = 0, e = 0; e < s.length; e++)
                        y += (s[e] - m) * (u[e] - g);
                    return y = y / s.length,
                        y
                } catch (k) {
                    var v = k;
                    return v = formula.errorInfo(v),
                        [formula.error.v, v]
                }
            },
            COVARIANCE_S: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !1))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "text", !1)) : l.push(t);
                    var a = arguments[1]
                        , o = [];
                    if (typeOf(a) == "array") {
                        if (typeOf(a[0]) == "array" && !funcMethods.isDyadicArr(a))
                            return formula.error.v;
                        o = o.concat(funcMethods.getDataArr(a, !1))
                    } else
                        typeOf(a) == "object" && a.startCell != null ? o = o.concat(funcMethods.getCellDataArr(a, "text", !1)) : o.push(a);
                    if (l.length != o.length)
                        return formula.error.na;
                    for (var s = [], u = [], e = 0; e < l.length; e++) {
                        var d = l[e]
                            , f = o[e];
                        isRealNumber(d) && isRealNumber(f) && (s.push(parseFloat(d)),
                            u.push(parseFloat(f)))
                    }
                    return s.length == 0 || u.length == 0 ? formula.error.d : jStat.covariance(s, u)
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            DEVSQ: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "number", !0));
                        else if (isRealNumber(l))
                            t.push(l);
                        else if (typeOf(l) == "boolean")
                            l.toString().toLowerCase() == "true" ? t.push(1) : l.toString().toLowerCase() == "false" && t.push(0);
                        else
                            return formula.error.v
                    }
                    for (var a = [], e = 0; e < t.length; e++) {
                        var o = t[e];
                        isRealNumber(o) && a.push(parseFloat(o))
                    }
                    for (var s = jStat.mean(a), u = 0, e = 0; e < a.length; e++)
                        u += Math.pow(a[e] - s, 2);
                    return u
                } catch (f) {
                    var d = f;
                    return d = formula.errorInfo(d),
                        [formula.error.v, d]
                }
            },
            EXPON_DIST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getCellBoolen(arguments[2]);
                    return isErrorValue(a) ? a : t < 0 ? formula.error.nm : l < 0 ? formula.error.nm : a ? jStat.exponential.cdf(t, l) : jStat.exponential.pdf(t, l)
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            AVERAGEIF: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = 0
                        , l = 0
                        , a = arguments[0].data
                        , o = arguments[0].rowl
                        , s = arguments[0].coll
                        , u = parseData(arguments[1])
                        , d = [];
                    if (arguments[2]) {
                        var f = arguments[2].startCell
                            , m = arguments[2].rowl
                            , g = arguments[2].coll
                            , y = arguments[2].sheetName;
                        if (o == m && s == g)
                            d = arguments[2].data;
                        else {
                            var v = []
                                , k = []
                                , b = ""
                                , w = "";
                            v[0] = parseInt(f.replace(/[^0-9]/g, "")) - 1,
                                k[0] = columnLettersToIndex(f.replace(/[^A-Za-z]/g, "")),
                                v[1] = v[0] + o - 1,
                                k[1] = k[0] + s - 1;
                            var x = columnIndexToLetters(k[1])
                                , C = v[1] + 1;
                            b = x + C,
                                w = y + "!" + f + ":" + b,
                                d = getCellData(w).data
                        }
                        d = formula._passFlat(d) || formula.getRangeArray(d)[0]
                    }
                    // (custom) rows matching the criterion via the pass-level hash (null: full scan)
                    var _ix = formula._ifsCandidates([a, u], 0, -1);
                    a = formula._passFlat(a) || formula.getRangeArray(a)[0];
                    for (var _j = 0, _n = _ix ? _ix.length : a.length; _j < _n; _j++) {
                        var e = _ix ? _ix[_j] : _j
                            , S = a[e];
                        if (_ix || !!S && formula.acompareb(S, u)) {
                            var _ = d[e] || d[e] == 0 ? d[e] : S;
                            if (!isRealNumber(_))
                                continue;
                            t += parseFloat(_),
                                l++
                        }
                    }
                    return l == 0 ? formula.error.d : Il(t / l)
                } catch (A) {
                    var T = A;
                    return T = formula.errorInfo(T),
                        [formula.error.v, T]
                }
            },





            AVERAGEIFS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = 0
                        , l = 0
                        , a = arguments;
                    getValues(a);
                    for (var o = formula._passFlat(a[0]) || formula.getRangeArray(a[0])[0], s = new Array(o.length), e = 0; e < s.length; e++)
                        s[e] = !0;
                    // (custom) rows matching every criterion, from the pass-level hash; when it does
                    // not apply the full scan below runs instead
                    var _cand = formula._ifsCandidates(a, 1, s.length);
                    if (_cand) {
                        for (var _j = 0; _j < s.length; _j++) s[_j] = !1;
                        for (var _j = 0; _j < _cand.length; _j++) s[_cand[_j]] = !0
                    } else
                    for (var e = 1; e < a.length; e += 2)
                        for (var u = formula.getRangeArray(a[e])[0], d = a[e + 1], f = 0; f < u.length; f++) {
                            var m = u[f];
                            s[f] = s[f] && !!m && formula.acompareb(m, d)
                        }
                    for (var e = 0; e < o.length; e++)
                        s[e] && isRealNumber(o[e]) && (t += parseFloat(o[e]),
                            l++);
                    return t == 0 || l == 0 ? formula.error.d : Il(t / l)
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            PERMUT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseInt(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseInt(l),
                        t <= 0 || l < 0 ? formula.error.nm : t < l ? formula.error.nm : funcMethods.factorial(t) / funcMethods.factorial(t - l)) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            TRIMMEAN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    let m = function (y, v) {
                        return v = v || 1,
                            !y || typeof y.slice != "function" ? y : y.slice(v)
                    }
                        , g = function (y, v) {
                            return v = v || 1,
                                !y || typeof y.slice != "function" ? y : y.slice(0, y.length - v)
                        };
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !1))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "number", !1)) : l.push(t);
                    for (var a = [], e = 0; e < l.length; e++) {
                        var o = l[e];
                        isRealNumber(o) && a.push(parseFloat(o))
                    }
                    var s = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(s))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    if (s = parseFloat(s),
                        a.length == 0)
                        return formula.error.nm;
                    if (s < 0 || s > 1)
                        return formula.error.nm;
                    a.sort(function (y, v) {
                        return y - v
                    });
                    var u = window.luckysheet_function.FLOOR.f(a.length * s, 2) / 2
                        , d = m(a, u);
                    return d = g(d, u),
                        d = jStat.mean(d),
                        d
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            PERCENTILE_EXC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !1))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "number", !1)) : l.push(t);
                    for (var a = [], e = 0; e < l.length; e++) {
                        var o = l[e];
                        isRealNumber(o) && a.push(parseFloat(o))
                    }
                    var s = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(s))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    if (s = parseFloat(s),
                        a.length == 0)
                        return formula.error.nm;
                    if (s <= 0 || s >= 1)
                        return formula.error.nm;
                    a = a.sort(function (g, y) {
                        return g - y
                    });
                    var u = a.length;
                    if (s < 1 / (u + 1) || s > 1 - 1 / (u + 1))
                        return formula.error.nm;
                    var d = s * (u + 1) - 1
                        , f = Math.floor(d);
                    return d === f ? a[d] : a[f] + (d - f) * (a[f + 1] - a[f])
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            PERCENTILE_INC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !1))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "number", !1)) : l.push(t);
                    for (var a = [], e = 0; e < l.length; e++) {
                        var o = l[e];
                        isRealNumber(o) && a.push(parseFloat(o))
                    }
                    var s = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(s))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    if (s = parseFloat(s),
                        a.length == 0)
                        return formula.error.nm;
                    if (s < 0 || s > 1)
                        return formula.error.nm;
                    a = a.sort(function (g, y) {
                        return g - y
                    });
                    var u = a.length
                        , d = s * (u - 1)
                        , f = Math.floor(d);
                    return d === f ? a[d] : a[f] + (d - f) * (a[f + 1] - a[f])
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            PEARSON: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !1))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "text", !1)) : l.push(t);
                    var a = arguments[1]
                        , o = [];
                    if (typeOf(a) == "array") {
                        if (typeOf(a[0]) == "array" && !funcMethods.isDyadicArr(a))
                            return formula.error.v;
                        o = o.concat(funcMethods.getDataArr(a, !1))
                    } else
                        typeOf(a) == "object" && a.startCell != null ? o = o.concat(funcMethods.getCellDataArr(a, "text", !1)) : o.push(a);
                    if (l.length != o.length)
                        return formula.error.na;
                    for (var s = [], u = [], e = 0; e < l.length; e++) {
                        var d = l[e]
                            , f = o[e];
                        isRealNumber(d) && isRealNumber(f) && (s.push(parseFloat(d)),
                            u.push(parseFloat(f)))
                    }
                    if (u.length == 0 || s.length == 0)
                        return formula.error.d;
                    for (var m = jStat.mean(s), g = jStat.mean(u), y = s.length, v = 0, k = 0, b = 0, e = 0; e < y; e++)
                        v += (s[e] - m) * (u[e] - g),
                            k += Math.pow(s[e] - m, 2),
                            b += Math.pow(u[e] - g, 2);
                    return v / Math.sqrt(k * b)
                } catch (x) {
                    var w = x;
                    return w = formula.errorInfo(w),
                        [formula.error.v, w]
                }
            },
            NORM_S_INV: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        t <= 0 || t >= 1 ? formula.error.nm : jStat.normal.inv(t, 0, 1)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            NORM_S_DIST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getCellBoolen(arguments[1]);
                    return isErrorValue(l) ? l : l ? jStat.normal.cdf(t, 0, 1) : jStat.normal.pdf(t, 0, 1)
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            NORM_INV: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        if (typeOf(t) == "boolean")
                            t.toString().toLowerCase() == "true" ? t = 1 : t.toString().toLowerCase() == "false" && (t = 0);
                        else
                            return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        if (typeOf(l) == "boolean")
                            l.toString().toLowerCase() == "true" ? l = 1 : l.toString().toLowerCase() == "false" && (l = 0);
                        else
                            return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        if (typeOf(a) == "boolean")
                            a.toString().toLowerCase() == "true" ? a = 1 : a.toString().toLowerCase() == "false" && (a = 0);
                        else
                            return formula.error.v;
                    return a = parseFloat(a),
                        t <= 0 || t >= 1 ? formula.error.nm : a <= 0 ? formula.error.nm : jStat.normal.inv(t, l, a)
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            NORM_DIST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        if (typeOf(t) == "boolean")
                            t.toString().toLowerCase() == "true" ? t = 1 : t.toString().toLowerCase() == "false" && (t = 0);
                        else
                            return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getCellBoolen(arguments[3]);
                    return isErrorValue(o) ? o : a <= 0 ? formula.error.nm : o ? jStat.normal.cdf(t, l, a) : jStat.normal.pdf(t, l, a)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            NEGBINOM_DIST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseInt(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseInt(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getCellBoolen(arguments[3]);
                    return isErrorValue(o) ? o : a < 0 || a > 1 ? formula.error.nm : t < 0 || l < 1 ? formula.error.nm : o ? jStat.negbin.cdf(t, l, a) : jStat.negbin.pdf(t, l, a)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            MINA: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !1))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "number", !0));
                        else if (o.toString.toLowerCase() == "true")
                            t.push(1);
                        else if (o.toString.toLowerCase() == "false")
                            t.push(0);
                        else if (isRealNumber(l))
                            t.push(l);
                        else
                            return formula.error.v
                    }
                    for (var a = [], e = 0; e < t.length; e++) {
                        var o = t[e];
                        isRealNumber(o) ? a.push(parseFloat(o)) : o.toString().toLowerCase() == "true" ? a.push(1) : a.push(0)
                    }
                    return a.length === 0 ? 0 : Math.min.apply(Math, a)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            MEDIAN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "number", !0));
                        else {
                            if (!isRealNumber(l))
                                return formula.error.v;
                            t.push(l)
                        }
                    }
                    for (var a = [], e = 0; e < t.length; e++) {
                        var o = t[e];
                        isRealNumber(o) && a.push(parseFloat(o))
                    }
                    return jStat.median(a)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            MAXA: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !1))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "number", !0));
                        else if (o.toString.toLowerCase() == "true")
                            t.push(1);
                        else if (o.toString.toLowerCase() == "false")
                            t.push(0);
                        else if (isRealNumber(l))
                            t.push(l);
                        else
                            return formula.error.v
                    }
                    for (var a = [], e = 0; e < t.length; e++) {
                        var o = t[e];
                        isRealNumber(o) ? a.push(parseFloat(o)) : o.toString().toLowerCase() == "true" ? a.push(1) : a.push(0)
                    }
                    return a.length === 0 ? 0 : Math.max.apply(Math, a)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            LOGNORM_INV: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    return isErrorValue(a) ? a : isRealNumber(a) ? (a = parseFloat(a),
                        t <= 0 || t >= 1 ? formula.error.nm : a <= 0 ? formula.error.nm : jStat.lognormal.inv(t, l, a)) : formula.error.v
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            LOGNORM_DIST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getCellBoolen(arguments[3]);
                    return isErrorValue(o) ? o : t <= 0 || a <= 0 ? formula.error.nm : o ? jStat.lognormal.cdf(t, l, a) : jStat.lognormal.pdf(t, l, a)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            Z_TEST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = [];
                    if (typeOf(arguments[0]) == "array") {
                        if (typeOf(arguments[0][0]) == "array" && !funcMethods.isDyadicArr(arguments[0]))
                            return formula.error.v;
                        t = t.concat(funcMethods.getDataArr(arguments[0], !0))
                    } else
                        typeOf(arguments[0]) == "object" && arguments[0].startCell != null ? t = t.concat(funcMethods.getCellDataArr(arguments[0], "text", !0)) : t.push(arguments[0]);
                    for (var l = [], a = 0; a < t.length; a++) {
                        var o = t[a];
                        isRealNumber(o) && l.push(parseFloat(o))
                    }
                    var s = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(s))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    if (s = parseFloat(s),
                        l.length == 0)
                        return formula.error.na;
                    var u = funcMethods.standardDeviation_s(l);
                    if (arguments.length == 3) {
                        if (u = funcMethods.getFirstValue(arguments[2]),
                            isErrorValue(u))
                            return u;
                        if (!isRealNumber(u))
                            return formula.error.v;
                        u = parseFloat(u)
                    }
                    var d = l.length
                        , f = window.luckysheet_function.AVERAGE.f.apply(window.luckysheet_function.AVERAGE, l);
                    return 1 - window.luckysheet_function.NORM_S_DIST.f((f - s) / (u / Math.sqrt(d)), "true")
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            PROB: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = [];
                    if (typeOf(arguments[0]) == "array") {
                        if (typeOf(arguments[0][0]) == "array" && !funcMethods.isDyadicArr(arguments[0]))
                            return formula.error.v;
                        t = t.concat(funcMethods.getDataArr(arguments[0], !1))
                    } else
                        typeOf(arguments[0]) == "object" && arguments[0].startCell != null ? t = t.concat(funcMethods.getCellDataArr(arguments[0], "text", !1)) : t.push(arguments[0]);
                    var l = [];
                    if (typeOf(arguments[1]) == "array") {
                        if (typeOf(arguments[1][0]) == "array" && !funcMethods.isDyadicArr(arguments[1]))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(arguments[1], !1))
                    } else
                        typeOf(arguments[1]) == "object" && arguments[1].startCell != null ? l = l.concat(funcMethods.getCellDataArr(arguments[1], "text", !1)) : l.push(arguments[1]);
                    if (t.length != l.length)
                        return formula.error.na;
                    for (var a = [], o = [], s = 0, e = 0; e < t.length; e++) {
                        var u = t[e]
                            , d = l[e];
                        if (isRealNumber(u) && isRealNumber(d) && (a.push(parseFloat(u)),
                            o.push(parseFloat(d)),
                            s += parseFloat(d),
                            parseFloat(d) <= 0 || parseFloat(d) > 1))
                            return formula.error.nm
                    }
                    if (s != 1)
                        return formula.error.nm;
                    var f = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(f))
                        return f;
                    if (!isRealNumber(f))
                        return formula.error.v;
                    f = parseFloat(f);
                    var m = f;
                    if (arguments.length == 4) {
                        if (m = funcMethods.getFirstValue(arguments[3]),
                            isErrorValue(m))
                            return m;
                        if (!isRealNumber(m))
                            return formula.error.v;
                        m = parseFloat(m)
                    }
                    for (var g = 0, e = 0; e < a.length; e++)
                        a[e] >= f && a[e] <= m && (g += o[e]);
                    return g
                } catch (v) {
                    var y = v;
                    return y = formula.errorInfo(y),
                        [formula.error.v, y]
                }
            },
            QUARTILE_EXC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = [];
                    if (typeOf(arguments[0]) == "array") {
                        if (typeOf(arguments[0][0]) == "array" && !funcMethods.isDyadicArr(arguments[0]))
                            return formula.error.v;
                        t = t.concat(funcMethods.getDataArr(arguments[0], !0))
                    } else if (typeOf(arguments[0]) == "object" && arguments[0].startCell != null)
                        t = t.concat(funcMethods.getCellDataArr(arguments[0], "text", !0));
                    else {
                        if (!isRealNumber(arguments[0]))
                            return formula.error.v;
                        t.push(arguments[0])
                    }
                    for (var l = [], e = 0; e < t.length; e++) {
                        var a = t[e];
                        isRealNumber(a) && l.push(parseFloat(a))
                    }
                    var o = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    if (o = parseInt(o),
                        l.length == 0)
                        return formula.error.nm;
                    if (o <= 0 || o >= 4)
                        return formula.error.nm;
                    switch (o) {
                        case 1:
                            return window.luckysheet_function.PERCENTILE_EXC.f(l, .25);
                        case 2:
                            return window.luckysheet_function.PERCENTILE_EXC.f(l, .5);
                        case 3:
                            return window.luckysheet_function.PERCENTILE_EXC.f(l, .75)
                    }
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            QUARTILE_INC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = [];
                    if (typeOf(arguments[0]) == "array") {
                        if (typeOf(arguments[0][0]) == "array" && !funcMethods.isDyadicArr(arguments[0]))
                            return formula.error.v;
                        t = t.concat(funcMethods.getDataArr(arguments[0], !0))
                    } else if (typeOf(arguments[0]) == "object" && arguments[0].startCell != null)
                        t = t.concat(funcMethods.getCellDataArr(arguments[0], "text", !0));
                    else {
                        if (!isRealNumber(arguments[0]))
                            return formula.error.v;
                        t.push(arguments[0])
                    }
                    for (var l = [], e = 0; e < t.length; e++) {
                        var a = t[e];
                        isRealNumber(a) && l.push(parseFloat(a))
                    }
                    var o = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    if (o = parseInt(o),
                        l.length == 0)
                        return formula.error.nm;
                    if (o < 0 || o > 4)
                        return formula.error.nm;
                    switch (o) {
                        case 0:
                            return Math.min.apply(Math, l);
                        case 1:
                            return window.luckysheet_function.PERCENTILE_INC.f(l, .25);
                        case 2:
                            return window.luckysheet_function.PERCENTILE_INC.f(l, .5);
                        case 3:
                            return window.luckysheet_function.PERCENTILE_INC.f(l, .75);
                        case 4:
                            return Math.max.apply(Math, l)
                    }
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            POISSON_DIST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseInt(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getCellBoolen(arguments[2]);
                    return isErrorValue(a) ? a : t < 0 || l < 0 ? formula.error.nm : a ? jStat.poisson.cdf(t, l) : jStat.poisson.pdf(t, l)
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            RSQ: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !1))
                    } else if (typeOf(t) == "object" && t.startCell != null)
                        l = l.concat(funcMethods.getCellDataArr(t, "text", !1));
                    else {
                        if (!isRealNumber(t))
                            return formula.error.v;
                        l.push(t)
                    }
                    var a = arguments[1]
                        , o = [];
                    if (typeOf(a) == "array") {
                        if (typeOf(a[0]) == "array" && !funcMethods.isDyadicArr(a))
                            return formula.error.v;
                        o = o.concat(funcMethods.getDataArr(a, !1))
                    } else if (typeOf(a) == "object" && a.startCell != null)
                        o = o.concat(funcMethods.getCellDataArr(a, "text", !1));
                    else {
                        if (!isRealNumber(a))
                            return formula.error.v;
                        o.push(a)
                    }
                    if (l.length != o.length)
                        return formula.error.na;
                    for (var s = [], u = [], e = 0; e < l.length; e++) {
                        var d = l[e]
                            , f = o[e];
                        isRealNumber(d) && isRealNumber(f) && (s.push(parseFloat(d)),
                            u.push(parseFloat(f)))
                    }
                    return s.length == 0 || u.length == 0 ? formula.error.d : Math.pow(window.luckysheet_function.PEARSON.f(s, u), 2)
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            T_DIST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseInt(l);
                    var a = funcMethods.getCellBoolen(arguments[2]);
                    return isErrorValue(a) ? a : l < 1 ? formula.error.nm : a ? jStat.studentt.cdf(t, l) : jStat.studentt.pdf(t, l)
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            T_DIST_2T: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseInt(l),
                        t < 0 || l < 1 ? formula.error.nm : (1 - jStat.studentt.cdf(t, l)) * 2) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            T_DIST_RT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseInt(l),
                        l < 1 ? formula.error.nm : 1 - jStat.studentt.cdf(t, l)) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            T_INV: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseInt(l),
                        t <= 0 || t > 1 ? formula.error.nm : l < 1 ? formula.error.nm : jStat.studentt.inv(t, l)) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            T_INV_2T: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseInt(l),
                        t <= 0 || t > 1 ? formula.error.nm : l < 1 ? formula.error.nm : Math.abs(jStat.studentt.inv(t / 2, l))) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            T_TEST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = [];
                    if (typeOf(arguments[0]) == "array") {
                        if (typeOf(arguments[0][0]) == "array" && !funcMethods.isDyadicArr(arguments[0]))
                            return formula.error.v;
                        t = t.concat(funcMethods.getDataArr(arguments[0], !1))
                    } else if (typeOf(arguments[0]) == "object" && arguments[0].startCell != null)
                        t = t.concat(funcMethods.getCellDataArr(arguments[0], "text", !1));
                    else {
                        if (!isRealNumber(arguments[0]))
                            return formula.error.v;
                        t.push(arguments[0])
                    }
                    var l = t
                        , a = [];
                    if (typeOf(arguments[1]) == "array") {
                        if (typeOf(arguments[1][0]) == "array" && !funcMethods.isDyadicArr(arguments[1]))
                            return formula.error.v;
                        a = a.concat(funcMethods.getDataArr(arguments[1], !1))
                    } else if (typeOf(arguments[1]) == "object" && arguments[1].startCell != null)
                        a = a.concat(funcMethods.getCellDataArr(arguments[1], "text", !1));
                    else {
                        if (!isRealNumber(arguments[1]))
                            return formula.error.v;
                        a.push(arguments[1])
                    }
                    var o = a
                        , s = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(s))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    s = parseInt(s);
                    var u = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(u))
                        return u;
                    if (!isRealNumber(u))
                        return formula.error.v;
                    if (u = parseInt(u),
                        [1, 2].indexOf(s) == -1)
                        return formula.error.nm;
                    if ([1, 2, 3].indexOf(u) == -1)
                        return formula.error.nm;
                    var d = null
                        , f = null;
                    if (u == 1) {
                        var m = [];
                        for (e = 0; e < l.length; e++)
                            m.push(l[e] - o[e]);
                        var g = Math.abs(jStat.mean(m))
                            , y = funcMethods.standardDeviation_s(m);
                        d = g / (y / Math.sqrt(l.length)),
                            f = l.length - 1
                    } else {
                        var v = jStat.mean(l)
                            , k = jStat.mean(o)
                            , b = funcMethods.variance_s(l)
                            , w = funcMethods.variance_s(o);
                        switch (d = Math.abs(v - k) / Math.sqrt(b / l.length + w / o.length),
                        u) {
                            case 2:
                                f = l.length + o.length - 2;
                                break;
                            case 3:
                                f = Math.pow(b / l.length + w / o.length, 2) / (Math.pow(b / l.length, 2) / (l.length - 1) + Math.pow(w / o.length, 2) / (o.length - 1));
                                break
                        }
                    }
                    if (s == 1)
                        var x = window.luckysheet_function.T_DIST_RT.f(d, f);
                    else if (s == 2)
                        var x = window.luckysheet_function.T_DIST_2T.f(d, f);
                    return x
                } catch (S) {
                    var C = S;
                    return C = formula.errorInfo(C),
                        [formula.error.v, C]
                }
            },
            F_DIST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseInt(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseInt(a);
                    var o = funcMethods.getCellBoolen(arguments[3]);
                    return isErrorValue(o) ? o : t < 0 ? formula.error.nm : l < 1 ? formula.error.nm : a < 1 ? formula.error.nm : o ? jStat.centralF.cdf(t, l, a) : jStat.centralF.pdf(t, l, a)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            F_DIST_RT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseInt(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    return isErrorValue(a) ? a : isRealNumber(a) ? (a = parseInt(a),
                        t < 0 ? formula.error.nm : l < 1 ? formula.error.nm : a < 1 ? formula.error.nm : 1 - jStat.centralF.cdf(t, l, a)) : formula.error.v
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            VAR_P: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "number", !0));
                        else {
                            if (!isRealNumber(l))
                                return formula.error.v;
                            t.push(l)
                        }
                    }
                    for (var a = [], e = 0; e < t.length; e++) {
                        var o = t[e];
                        isRealNumber(o) && a.push(parseFloat(o))
                    }
                    if (a.length == 0)
                        return formula.error.d;
                    for (var s = a.length, u = 0, d = window.luckysheet_function.AVERAGE.f.apply(window.luckysheet_function.AVERAGE, a), e = 0; e < s; e++)
                        u += Math.pow(a[e] - d, 2);
                    return u / s
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            VAR_S: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "number", !0));
                        else {
                            if (!isRealNumber(l))
                                return formula.error.v;
                            t.push(l)
                        }
                    }
                    for (var a = [], e = 0; e < t.length; e++) {
                        var o = t[e];
                        isRealNumber(o) && a.push(parseFloat(o))
                    }
                    if (a.length == 0)
                        return formula.error.d;
                    for (var s = a.length, u = 0, d = window.luckysheet_function.AVERAGE.f.apply(window.luckysheet_function.AVERAGE, a), e = 0; e < s; e++)
                        u += Math.pow(a[e] - d, 2);
                    return u / (s - 1)
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            VARA: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !1))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "number", !0));
                        else if (o.toString.toLowerCase() == "true")
                            t.push(1);
                        else if (o.toString.toLowerCase() == "false")
                            t.push(0);
                        else if (isRealNumber(l))
                            t.push(l);
                        else
                            return formula.error.v
                    }
                    for (var a = [], e = 0; e < t.length; e++) {
                        var o = t[e];
                        isRealNumber(o) ? a.push(parseFloat(o)) : o.toString().toLowerCase() == "true" ? a.push(1) : a.push(0)
                    }
                    for (var s = a.length, u = 0, d = window.luckysheet_function.AVERAGE.f.apply(window.luckysheet_function.AVERAGE, a), e = 0; e < s; e++)
                        u += Math.pow(a[e] - d, 2);
                    return u / (s - 1)
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            VARPA: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !1))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "number", !0));
                        else if (o.toString.toLowerCase() == "true")
                            t.push(1);
                        else if (o.toString.toLowerCase() == "false")
                            t.push(0);
                        else if (isRealNumber(l))
                            t.push(l);
                        else
                            return formula.error.v
                    }
                    for (var a = [], e = 0; e < t.length; e++) {
                        var o = t[e];
                        isRealNumber(o) ? a.push(parseFloat(o)) : o.toString().toLowerCase() == "true" ? a.push(1) : a.push(0)
                    }
                    for (var s = a.length, u = 0, d = window.luckysheet_function.AVERAGE.f.apply(window.luckysheet_function.AVERAGE, a), e = 0; e < s; e++)
                        u += Math.pow(a[e] - d, 2);
                    return u / s
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            STEYX: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = [];
                    if (typeOf(arguments[0]) == "array") {
                        if (typeOf(arguments[0][0]) == "array" && !funcMethods.isDyadicArr(arguments[0]))
                            return formula.error.v;
                        t = t.concat(funcMethods.getDataArr(arguments[0], !1))
                    } else if (typeOf(arguments[0]) == "object" && arguments[0].startCell != null)
                        t = t.concat(funcMethods.getCellDataArr(arguments[0], "text", !1));
                    else {
                        if (!isRealNumber(arguments[0]))
                            return formula.error.v;
                        t.push(arguments[0])
                    }
                    var l = [];
                    if (typeOf(arguments[1]) == "array") {
                        if (typeOf(arguments[1][0]) == "array" && !funcMethods.isDyadicArr(arguments[1]))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(arguments[1], !1))
                    } else if (typeOf(arguments[1]) == "object" && arguments[1].startCell != null)
                        l = l.concat(funcMethods.getCellDataArr(arguments[1], "text", !1));
                    else {
                        if (!isRealNumber(arguments[1]))
                            return formula.error.v;
                        l.push(arguments[1])
                    }
                    if (t.length != l.length)
                        return formula.error.na;
                    for (var a = [], o = [], e = 0; e < t.length; e++) {
                        var s = t[e]
                            , u = l[e];
                        isRealNumber(s) && isRealNumber(u) && (a.push(parseFloat(s)),
                            o.push(parseFloat(u)))
                    }
                    if (a.length < 3 || o.length < 3)
                        return formula.error.d;
                    for (var d = jStat.mean(o), f = jStat.mean(a), m = o.length, g = 0, y = 0, v = 0, e = 0; e < m; e++)
                        g += Math.pow(a[e] - f, 2),
                            y += (o[e] - d) * (a[e] - f),
                            v += Math.pow(o[e] - d, 2);
                    return Math.sqrt((g - y * y / v) / (m - 2))
                } catch (b) {
                    var k = b;
                    return k = formula.errorInfo(k),
                        [formula.error.v, k]
                }
            },
            STANDARDIZE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    return isErrorValue(a) ? a : isRealNumber(a) ? (a = parseFloat(a),
                        a <= 0 ? formula.error.nm : (t - l) / a) : formula.error.v
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            SMALL: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = [];
                    if (typeOf(arguments[0]) == "array") {
                        if (typeOf(arguments[0][0]) == "array" && !funcMethods.isDyadicArr(arguments[0]))
                            return formula.error.v;
                        t = t.concat(funcMethods.getDataArr(arguments[0], !0))
                    } else if (typeOf(arguments[0]) == "object" && arguments[0].startCell != null)
                        t = t.concat(funcMethods.getCellDataArr(arguments[0], "number", !0));
                    else {
                        if (!isRealNumber(arguments[0]))
                            return formula.error.v;
                        t.push(arguments[0])
                    }
                    for (var l = [], e = 0; e < t.length; e++) {
                        var a = t[e];
                        isRealNumber(a) && l.push(parseFloat(a))
                    }
                    var o = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(o) ? o : isRealNumber(o) ? (o = parseInt(o),
                        l.length == 0 ? formula.error.nm : o <= 0 || o > l.length ? formula.error.nm : l.sort(function (u, d) {
                            return u - d
                        })[o - 1]) : formula.error.v
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            SLOPE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = [];
                    if (typeOf(arguments[0]) == "array") {
                        if (typeOf(arguments[0][0]) == "array" && !funcMethods.isDyadicArr(arguments[0]))
                            return formula.error.v;
                        t = t.concat(funcMethods.getDataArr(arguments[0], !1))
                    } else if (typeOf(arguments[0]) == "object" && arguments[0].startCell != null)
                        t = t.concat(funcMethods.getCellDataArr(arguments[0], "text", !1));
                    else {
                        if (!isRealNumber(arguments[0]))
                            return formula.error.v;
                        t.push(arguments[0])
                    }
                    var l = [];
                    if (typeOf(arguments[1]) == "array") {
                        if (typeOf(arguments[1][0]) == "array" && !funcMethods.isDyadicArr(arguments[1]))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(arguments[1], !1))
                    } else if (typeOf(arguments[1]) == "object" && arguments[1].startCell != null)
                        l = l.concat(funcMethods.getCellDataArr(arguments[1], "text", !1));
                    else {
                        if (!isRealNumber(arguments[1]))
                            return formula.error.v;
                        l.push(arguments[1])
                    }
                    if (t.length != l.length)
                        return formula.error.na;
                    for (var a = [], o = [], e = 0; e < t.length; e++) {
                        var s = t[e]
                            , u = l[e];
                        isRealNumber(s) && isRealNumber(u) && (a.push(parseFloat(s)),
                            o.push(parseFloat(u)))
                    }
                    if (a.length < 3 || o.length < 3)
                        return formula.error.d;
                    for (var d = jStat.mean(o), f = jStat.mean(a), m = o.length, g = 0, y = 0, e = 0; e < m; e++)
                        g += (o[e] - d) * (a[e] - f),
                            y += Math.pow(o[e] - d, 2);
                    return g / y
                } catch (k) {
                    var v = k;
                    return v = formula.errorInfo(v),
                        [formula.error.v, v]
                }
            },
            SKEW: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "number", !0));
                        else {
                            if (!isRealNumber(l))
                                return formula.error.v;
                            t.push(l)
                        }
                    }
                    for (var a = [], e = 0; e < t.length; e++) {
                        var o = t[e];
                        isRealNumber(o) && a.push(parseFloat(o))
                    }
                    if (a.length < 3 || funcMethods.standardDeviation_s(a) == 0)
                        return formula.error.d;
                    for (var s = jStat.mean(a), u = a.length, d = 0, e = 0; e < u; e++)
                        d += Math.pow(a[e] - s, 3);
                    return u * d / ((u - 1) * (u - 2) * Math.pow(jStat.stdev(a, !0), 3))
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            SKEW_P: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = [], e = 0; e < arguments.length; e++) {
                        var l = arguments[e];
                        if (typeOf(l) == "array") {
                            if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                                return formula.error.v;
                            t = t.concat(funcMethods.getDataArr(l, !0))
                        } else if (typeOf(l) == "object" && l.startCell != null)
                            t = t.concat(funcMethods.getCellDataArr(l, "number", !0));
                        else {
                            if (!isRealNumber(l))
                                return formula.error.v;
                            t.push(l)
                        }
                    }
                    for (var a = [], e = 0; e < t.length; e++) {
                        var o = t[e];
                        isRealNumber(o) && a.push(parseFloat(o))
                    }
                    if (a.length < 3 || funcMethods.standardDeviation_s(a) == 0)
                        return formula.error.d;
                    for (var s = jStat.mean(a), u = a.length, d = 0, f = 0, e = 0; e < u; e++)
                        f += Math.pow(a[e] - s, 3),
                            d += Math.pow(a[e] - s, 2);
                    return f = f / u,
                        d = d / u,
                        f / Math.pow(d, 3 / 2)
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            ADDRESS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseInt(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseInt(l);
                    var a = 1;
                    if (arguments.length >= 3) {
                        if (a = funcMethods.getFirstValue(arguments[2]),
                            isErrorValue(a))
                            return a;
                        if (!isRealNumber(a))
                            return formula.error.v;
                        a = parseInt(a)
                    }
                    var o = !0;
                    if (arguments.length >= 4 && (o = funcMethods.getCellBoolen(arguments[3]),
                        isErrorValue(o)))
                        return o;
                    if (t <= 0 || l <= 0)
                        return formula.error.v;
                    if ([1, 2, 3, 4].indexOf(a) == -1)
                        return formula.error.v;
                    var s;
                    if (o)
                        switch (l = columnIndexToLetters(l - 1),
                        a) {
                            case 1:
                                s = "$" + l + "$" + t;
                                break;
                            case 2:
                                s = l + "$" + t;
                                break;
                            case 3:
                                s = "$" + l + t;
                                break;
                            case 4:
                                s = l + t;
                                break
                        }
                    else
                        switch (a) {
                            case 1:
                                s = "R" + t + "C" + l;
                                break;
                            case 2:
                                s = "R" + t + "C[" + l + "]";
                                break;
                            case 3:
                                s = "R[" + t + "]C" + l;
                                break;
                            case 4:
                                s = "R[" + t + "]C[" + l + "]";
                                break
                        }
                    if (arguments.length == 5) {
                        var u = funcMethods.getFirstValue(arguments[4]);
                        return isErrorValue(u) ? u : u + "!" + s
                    } else
                        return s
                } catch (f) {
                    var d = f;
                    return d = formula.errorInfo(d),
                        [formula.error.v, d]
                }
            },
            INDIRECT: function () {
                // Validate arg count
                if (arguments.length < this.m[0] || arguments.length > this.m[1]) return formula.error.na;

                // Param type checks
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0]) return formula.error.v;
                }

                // ---------- Local helpers ----------
                function isStr(x) { return typeof x === 'string'; }
                function unquote(s) { if (!isStr(s)) return s; const m = s.match(/^"(.*)"$/); return m ? m[1] : s; }
                function ensureSheetPrefix(refText, baseSheetIndex) {
                    // If ref already includes a sheet, return as is
                    if (isStr(refText) && refText.indexOf('!') > -1) return refText;
                    try {
                        const sheets = getAllSheets() || [];
                        const idx = baseSheetIndex || store.calculateSheetIndex;
                        const sh = sheets.find(x => x.index == idx);
                        if (sh && sh.name) {
                            const quoted = /[^A-Za-z0-9_]/.test(sh.name) ? ("'" + sh.name + "'") : sh.name;
                            return quoted + "!" + refText;
                        }
                    } catch (_) { }
                    return refText;
                }
                function splitTopLevelByComma(s) {
                    const out = []; let cur = '', inQ = false;
                    for (let i = 0; i < s.length; i++) {
                        const ch = s[i];
                        if (ch === '"') { inQ = !inQ; cur += ch; }
                        else if (ch === ',' && !inQ) { out.push(cur.trim()); cur = ''; }
                        else cur += ch;
                    }
                    if (cur.trim()) out.push(cur.trim());
                    return out;
                }
                function normalizeSheetName(s) { const m = s.match(/^'(.*)'$/); return m ? m[1] : s; }
                function listSheetIndicesSpan(sheets, startName, endName) {
                    const byName = {}; for (let i = 0; i < sheets.length; i++) byName[sheets[i].name] = sheets[i].index;
                    const a = byName[startName], b = byName[endName]; if (a == null || b == null) return null;
                    const lo = Math.min(a, b), hi = Math.max(a, b); const arr = [];
                    for (let i = 0; i < sheets.length; i++) { const idx = sheets[i].index; if (idx >= lo && idx <= hi) arr.push(idx); }
                    return arr;
                }
                function colToIndex(col) {
                    let n = 0; for (let i = 0; i < col.length; i++) {
                        const c = col.charCodeAt(i);
                        if (c >= 65 && c <= 90) n = n * 26 + (c - 64);
                        else if (c >= 97 && c <= 122) n = n * 26 + (c - 96);
                    } return n - 1;
                }
                function parseA1Single(tok) {
                    const m = tok.match(/^\$?([A-Za-z]+)\$?(\d+)$/); if (!m) return null;
                    return { r: parseInt(m[2], 10) - 1, c: colToIndex(m[1]) };
                }
                function parseA1Rect(addr) {
                    const parts = addr.split(':');
                    if (parts.length === 1) {
                        const s = parseA1Single(parts[0]); if (!s) return null;
                        return { r0: s.r, c0: s.c, r1: s.r, c1: s.c };
                    } else if (parts.length === 2) {
                        const s1 = parseA1Single(parts[0]), s2 = parseA1Single(parts[1]); if (!s1 || !s2) return null;
                        return { r0: Math.min(s1.r, s2.r), c0: Math.min(s1.c, s2.c), r1: Math.max(s1.r, s2.r), c1: Math.max(s1.c, s2.c) };
                    }
                    return null;
                }
                function parseR1C1Single(tok, baseR, baseC) {
                    const m = tok.match(/^R(\[[-+]?\d+\]|\d+)?C(\[[-+]?\d+\]|\d+)?$/i); if (!m) return null;
                    function idx(token, base) {
                        if (!token) return base;
                        if (token.startsWith('[')) return base + parseInt(token.slice(1, -1), 10);
                        return parseInt(token, 10) - 1;
                    }
                    return { r: idx(m[1], baseR), c: idx(m[2], baseC) };
                }
                function parseR1C1Rect(addr, baseR, baseC) {
                    const parts = addr.split(':');
                    if (parts.length === 1) {
                        const s = parseR1C1Single(parts[0], baseR, baseC); if (!s) return null;
                        return { r0: s.r, c0: s.c, r1: s.r, c1: s.c };
                    } else if (parts.length === 2) {
                        const s1 = parseR1C1Single(parts[0], baseR, baseC), s2 = parseR1C1Single(parts[1], baseR, baseC);
                        if (!s1 || !s2) return null;
                        return { r0: Math.min(s1.r, s2.r), c0: Math.min(s1.c, s2.c), r1: Math.max(s1.r, s2.r), c1: Math.max(s1.c, s2.c) };
                    }
                    return null;
                }

                // Core: convert one (sheet? address) pair to engine token using `nr`
                function buildTokenViaNr(sheetIndex, addressA1) {
                    // We create a textual Ref that `nr` already understands, like: "'Sheet'!A1:B5"
                    // NOTE: addressA1 should be A1 string (e.g., "A1:B5") regardless of input mode;
                    //       R1C1 was resolved to absolute coordinates already when we parsed rect.
                    const fullText = ensureSheetPrefix(addressA1, sheetIndex);
                    try { return getCellData(fullText); } catch (_) { return errorCodes.v; }
                }

                try {
                    // ---------- 1) Read args ----------
                    const refArg = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(refArg)) return refArg;

                    // A1 mode default TRUE (Excel)
                    let a1mode = true;
                    if (arguments.length === 2) {
                        a1mode = funcMethods.getCellBoolen(arguments[1]);
                        if (isErrorValue(a1mode)) return a1mode;
                    }

                    // ---------- 2) Context ----------
                    const sheets = getAllSheets() || [];
                    const curSheetIndex = sheetPosition(store.calculateSheetIndex);
                    const curSheet = sheets[curSheetIndex];
                    const data = curSheet && curSheet.data;

                    // If your engine exposes current formula coord for R1C1 relative refs:
                    const execPos = (typeof store?.execFunctionPos === 'object' && store.execFunctionPos) || null;
                    const baseR = execPos?.r ?? 0;
                    const baseC = execPos?.c ?? 0;

                    // ---------- 3) Prepare text & split areas ----------
                    const refText = ('' + unquote(refArg)).trim();
                    if (!refText) return errorCodes.v;

                    const areaParts = splitTopLevelByComma(refText);
                    const areaTokens = [];

                    for (const partRaw of areaParts) {
                        const part = partRaw.trim();
                        // Separate sheet spec (may be 3D) from address: split by last '!'
                        let addrText = part;
                        let sheetSpec = null; // {type:'single', name} or {type:'span', startName,endName}
                        const excl = part.lastIndexOf('!');
                        if (excl !== -1) {
                            const left = part.slice(0, excl).trim();
                            addrText = part.slice(excl + 1).trim();

                            // Detect 3D span by colon outside quotes
                            let inQ = false, colon = -1;
                            for (let i = 0; i < left.length; i++) {
                                const ch = left[i];
                                if (ch === "'") inQ = !inQ;
                                else if (ch === ':' && !inQ) { colon = i; break; }
                            }
                            if (colon === -1) {
                                sheetSpec = { type: 'single', name: normalizeSheetName(left) };
                            } else {
                                sheetSpec = {
                                    type: 'span',
                                    startName: normalizeSheetName(left.slice(0, colon).trim()),
                                    endName: normalizeSheetName(left.slice(colon + 1).trim())
                                };
                            }
                        }

                        // Parse rectangle in A1 or R1C1
                        let rect;
                        if (a1mode !== false) {
                            rect = parseA1Rect(addrText);
                        } else {
                            rect = parseR1C1Rect(addrText, baseR, baseC);
                        }
                        if (!rect) return formula.error.r;

                        // Turn rect back into canonical A1 text for `nr` builder
                        function toA1(r0, c0) { // 0-based → "A1"
                            function toCol(c) { let x = c + 1, s = ''; while (x > 0) { let m = (x - 1) % 26; s = String.fromCharCode(65 + m) + s; x = (x - 1) / 26 | 0; } return s; }
                            return toCol(c0) + (r0 + 1);
                        }
                        const a1Left = toA1(rect.r0, rect.c0);
                        const a1Right = toA1(rect.r1, rect.c1);
                        const addrA1 = (a1Left === a1Right) ? a1Left : (a1Left + ":" + a1Right);

                        // Build tokens for single/3D sheet specs
                        if (!sheetSpec) {
                            // Current sheet
                            const tok = buildTokenViaNr(curSheetIndex, addrA1);
                            areaTokens.push(tok);
                        } else if (sheetSpec.type === 'single') {
                            const target = sheets.find(s => s.name === sheetSpec.name);
                            if (!target) return formula.error.r;
                            const tok = buildTokenViaNr(target.index, addrA1);
                            areaTokens.push(tok);
                        } else { // span
                            const idxs = listSheetIndicesSpan(sheets, sheetSpec.startName, sheetSpec.endName);
                            if (!idxs || idxs.length === 0) return formula.error.r;
                            for (const si of idxs) {
                                areaTokens.push(buildTokenViaNr(si, addrA1));
                            }
                        }
                    }

                    // If only one area, return that token; if multiple, wrap as "areas" wrapper
                    let token;
                    if (areaTokens.length === 1) {
                        token = areaTokens[0];
                    } else {
                        // Multi-area wrapper; many aggregators iterate areas; if your engine uses a different
                        // shape, you can adapt this to whatever your SUM/COUNT expect (or flatten with nr if supported)
                        token = { type: 'areas', areas: areaTokens };
                    }

                    // ---------- 4) Backward compatibility for single cell ----------
                    // If the token resolves to a 1x1, attach scalar value to token.v
                    (function attachScalarIfSingle() {
                        try {
                            // Try to detect the single-cell case from the `nr` output by probing minimal fields.
                            // If your nr(...) returns {row:[r0,r1], column:[c0,c1], sheetIndex, ...}, read those.
                            const readRect = (tok) => {
                                if (!tok || typeof tok !== 'object') return null;
                                // Common Luckysheet token shapes:
                                //   tok.row: [r0,r1], tok.column: [c0,c1], tok.sheetIndex
                                // or nested: tok.range?.row / tok.range?.column
                                const row = tok.row || tok.range?.row;
                                const col = tok.column || tok.range?.column;
                                const si = (tok.sheetIndex != null) ? tok.sheetIndex
                                    : (tok.i != null ? tok.i
                                        : tok.index);
                                if (row && col && row[0] === row[1] && col[0] === col[1]) {
                                    return { r0: row[0], c0: col[0], si };
                                }
                                return null;
                            };

                            if (token && areaTokens.length === 1) {
                                const rinfo = readRect(token);
                                if (rinfo) {
                                    const sheets2 = getAllSheets() || [];
                                    const sh = sheets2.find(s => s.index === rinfo.si) || curSheet;
                                    const d = sh && sh.data;
                                    if (d && d[rinfo.r0] && d[rinfo.r0][rinfo.c0]) {
                                        let v = d[rinfo.r0][rinfo.c0].v;
                                        if (formula.execFunctionGlobalData != null) {
                                            const ov = formula.execFunctionGlobalData[`${rinfo.r0}_${rinfo.c0}_${rinfo.si}`];
                                            if (ov && ov.v !== undefined) v = ov.v;
                                        }
                                        token.v = v; // keep legacy scalar access
                                    } else {
                                        token.v = 0; // or leave undefined; choose per your engine
                                    }
                                }
                            }
                        } catch (_) { }
                    })();

                    // Optional: mark dynamic INDIRECT targets (for cross-sheet recalc) by stashing them on the token.
                    // Your execFunctionGroup can read token.__targetSheets (if present) and register volatile watchers.
                    (function annotateTargetSheets() {
                        try {
                            const targets = [];
                            const addSheetFromTok = (tok) => {
                                if (!tok || typeof tok !== 'object') return;
                                const si = (tok.sheetIndex != null) ? tok.sheetIndex : (tok.i != null ? tok.i : tok.index);
                                if (si != null) targets.push(si);
                            };
                            if (token?.type === 'areas' && Array.isArray(token.areas)) {
                                token.areas.forEach(addSheetFromTok);
                            } else {
                                addSheetFromTok(token);
                            }
                            if (targets.length > 0) token.__targetSheets = Array.from(new Set(targets));
                        } catch (_) { }
                    })();

                    return token;

                } catch (err) {
                    const a = formula.errorInfo(err);
                    return [formula.error.v, a];
                }
            },
            ROW: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    if (arguments.length == 1) {
                        var t;
                        if (typeOf(arguments[0]) == "array")
                            return formula.error.v;
                        if (typeOf(arguments[0]) == "object" && arguments[0].startCell != null ? t = arguments[0].startCell : t = arguments[0],
                            formula.iscelldata(t)) {
                            var l = formula.getcellrange(t);
                            return l.row[0] + 1
                        } else
                            return formula.error.v
                    } else
                        return window.luckysheetCurrentRow + 1
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            ROWS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    return typeOf(arguments[0]) == "array" ? typeOf(arguments[0][0]) == "array" ? arguments[0].length : 1 : typeOf(arguments[0]) == "object" && arguments[0].startCell != null ? arguments[0].rowl : 1
                } catch (l) {
                    var t = l;
                    return t = formula.errorInfo(t),
                        [formula.error.v, t]
                }
            },
            COLUMN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    if (arguments.length == 1) {
                        var t;
                        if (typeOf(arguments[0]) == "array")
                            return formula.error.v;
                        if (typeOf(arguments[0]) == "object" && arguments[0].startCell != null ? t = arguments[0].startCell : t = arguments[0],
                            formula.iscelldata(t)) {
                            var l = formula.getcellrange(t);
                            return l.column[0] + 1
                        } else
                            return formula.error.v
                    } else
                        return window.luckysheetCurrentColumn + 1
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            COLUMNS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    return typeOf(arguments[0]) == "array" ? typeOf(arguments[0][0]) == "array" ? arguments[0][0].length : arguments[0].length : typeOf(arguments[0]) == "object" && arguments[0].startCell != null ? arguments[0].coll : 1
                } catch (l) {
                    var t = l;
                    return t = formula.errorInfo(t),
                        [formula.error.v, t]
                }
            },
            OFFSET: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    if (!(typeOf(arguments[0]) == "object" && arguments[0].startCell != null))
                        return formula.error.v;
                    var t = arguments[0].startCell;
                    let x = arguments[0].sheetName;
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseInt(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseInt(a);
                    var o = arguments[0].rowl;
                    if (arguments.length >= 4) {
                        if (o = funcMethods.getFirstValue(arguments[3]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseInt(o)
                    }
                    var s = arguments[0].coll;
                    if (arguments.length == 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseInt(s)
                    }
                    if (o < 1 || s < 1)
                        return formula.error.r;
                    var u = formula.getcellrange(t)
                        , d = u.row[0]
                        , f = u.column[0];
                    d += l,
                        f += a;
                    var m = d + o - 1
                        , g = f + s - 1;
                    let C = getAllSheets()
                        , S = sheetPosition(store.calculateSheetIndex)
                        , _ = C[S].data;
                    if (d < 0 || m >= _.length || f < 0 || g >= _[0].length)
                        return formula.error.r;
                    for (var y = [], v = d; v <= m; v++) {
                        for (var k = [], b = f; b <= g; b++)
                            if (formula.execFunctionGlobalData != null && formula.execFunctionGlobalData[v + "_" + b + "_" + store.calculateSheetIndex] != null) {
                                let A = formula.execFunctionGlobalData[v + "_" + b + "_" + store.calculateSheetIndex];
                                A != null ? k.push(A.v) : k.push(0)
                            } else
                                _[v][b] != null && !isRealNull(_[v][b].v) ? k.push(_[v][b].v) : k.push(0);
                        y.push(k)
                    }
                    return {
                        sheetName: x,
                        startCell: rangeToAddress(store.calculateSheetIndex, {
                            row: [d, m],
                            column: [f, g]
                        }),
                        rowl: d,
                        coll: f,
                        data: y
                    }
                } catch (x) {
                    var w = x;
                    return w = formula.errorInfo(w),
                        [formula.error.v, w]
                }
            },
            MATCH: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = arguments[1]
                        , a = []
                        , _rng = null;
                    if (typeOf(l) == "array") {
                        if (typeOf(l[0]) == "array")
                            return funcMethods.isDyadicArr(l) ? formula.error.na : formula.error.v;
                        for (var e = 0; e < l.length; e++)
                            a.push(l[e])
                    } else if (typeOf(l) == "object" && l.startCell != null) {
                        if (l.rowl > 1 && l.coll > 1)
                            return formula.error.na;
                        if (l.data != null)
                            if (typeOf(l.data) == "array")
                                _rng = l;
                            else
                                a.push(l.data.v)
                    }
                    var s = 1;
                    if (arguments.length == 3) {
                        if (s = funcMethods.getFirstValue(arguments[2]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = Math.ceil(parseFloat(s))
                    }
                    if ([-1, 0, 1].indexOf(s) == -1)
                        return formula.error.na;
                    // Exact text match (custom fix): whole-value, case-insensitive, with Excel
                    // wildcards (* ? ~). Previously the lookup text was used as a raw regex
                    // and matched any cell merely containing it.
                    var _wild = typeof t == "string" && /[*?~]/.test(t)
                        , _tl = typeof t == "string" ? t.toLowerCase() : null
                        , _re = null;
                    if (_wild) {
                        for (var _src = "", _esc = !1, _i = 0; _i < t.length; _i++) {
                            var _ch = t[_i];
                            _esc ? (_src += _ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), _esc = !1) : _ch === "~" ? _esc = !0 : _ch === "*" ? _src += "[\\s\\S]*" : _ch === "?" ? _src += "[\\s\\S]" : _src += _ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
                        }
                        _re = new RegExp("^" + _src + "$", "i")
                    }
                    if (_rng) {
                        if (s === 0 && !_wild && (typeof t == "string" || typeof t == "number")) {
                            // O(1) exact match on a pass-cached range: value -> first position.
                            var _dm = formula._passDerived(_rng, "matchExact", function (en) {
                                for (var str = new Map(), num = new Map(), pos = 0, r = 0; r < en.rowl; r++)
                                    for (var c = 0; c < en.coll; c++) {
                                        pos++;
                                        var cell = en.data[r][c]
                                            , v = cell == null || cell.v == null ? "" : cell.v
                                            , k = (v + "").toLowerCase();
                                        str.has(k) || str.set(k, pos);
                                        typeof v == "number" && !num.has(v) && num.set(v, pos)
                                    }
                                return { str: str, num: num }
                            });
                            if (_dm) {
                                var _pos = typeof t == "string" ? _dm.str.get(_tl) : _dm.num.get(t);
                                return _pos === void 0 ? formula.error.na : _pos
                            }
                        }
                        // Keep one entry per cell so positions are not shifted by blank cells,
                        // and keep 0 as 0 (custom fix: blanks used to be dropped, 0 became "").
                        for (var e = 0; e < _rng.data.length; e++)
                            for (var o = 0; o < _rng.data[e].length; o++) {
                                var _c = _rng.data[e][o];
                                a.push(_c == null || _c.v == null ? "" : _c.v)
                            }
                    }
                    for (var u, d, f = 0; f < a.length; f++)
                        if (s === 1) {
                            if (a[f] === t)
                                return f + 1;
                            a[f] < t && (d ? a[f] > d && (u = f + 1,
                                d = a[f]) : (u = f + 1,
                                    d = a[f]))
                        } else if (s === 0) {
                            if (typeof t == "string") {
                                if (_wild ? _re.test(a[f] + "") : (a[f] + "").toLowerCase() === _tl)
                                    return f + 1
                            } else if (a[f] === t)
                                return f + 1
                        } else if (s === -1) {
                            if (a[f] === t)
                                return f + 1;
                            a[f] > t && (d ? a[f] < d && (u = f + 1,
                                d = a[f]) : (u = f + 1,
                                    d = a[f]))
                        }
                    return u || formula.error.na
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            VLOOKUP_: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0]) return formula.error.v;
                }

                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t)) return t;
                    if (t.toString().replace(/\s/g, "") == "") return formula.error.na;

                    var l = arguments[1], a = [];

                    // Build dyadic array (unchanged)
                    if (typeOf(l) == "array") {
                        if (typeOf(l[0]) == "array") {
                            if (!funcMethods.isDyadicArr(l)) return formula.error.v;
                            for (var e = 0; e < l.length; e++) {
                                var row = [];
                                for (var s = 0; s < l[e].length; s++) row.push(l[e][s]);
                                a.push(row);
                            }
                        } else {
                            var row = [];
                            for (var e = 0; e < l.length; e++) row.push(l[e]);
                            a.push(row);
                        }
                    } else if (typeOf(l) == "object" && l.startCell != null) {
                        a = funcMethods.getCellDataDyadicArr(l, "text");
                    } else return formula.error.v;

                    // ===== SUPER FAST USED-RANGE TRIM (FIRST COLUMN ONLY) =====

                    var cacheKey;
                    if (typeOf(l) === "object" && l.startCell != null) {
                        var d0 = l.data;
                        var rlen = (typeOf(d0) === "array") ? d0.length : 1;
                        var clen = (typeOf(d0) === "array" && d0[0]) ? d0[0].length : 1;

                        cacheKey = (l.sheetName || "") + "|" + (l.startCell || "") + "|" + rlen + "|" + clen;
                    } else {
                        cacheKey = null;
                    }

                    if (cacheKey) {
                        var cache = lsState.vlookupCache[cacheKey];
                        if (!cache) {
                            if (a && a.length) {
                                var lastUsed = -1;
                                for (var r = a.length - 1; r >= 0; r--) {
                                    var v = a[r] && a[r][0];
                                    if (v != null && v !== "") { lastUsed = r; break; }
                                }
                                if (lastUsed === -1) return formula.error.na;
                                lsState.vlookupCache[cacheKey] = lastUsed + 1;
                            } else {
                                return formula.error.na;
                            }
                        }
                        a = a.slice(0, lsState.vlookupCache[cacheKey]);
                    } else if (!a || !a.length) {
                        return formula.error.na;
                    }
                    var u = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(u)) return u;
                    if (!isRealNumber(u)) return formula.error.v;
                    u = parseInt(u);

                    var d = !0;
                    if (arguments.length == 4 && (d = funcMethods.getCellBoolen(arguments[3]), isErrorValue(d)))
                        return d;

                    if (u < 1) return formula.error.v;
                    if (u > a[0].length) return formula.error.r;

                    if (d) {
                        a = Br(a, 0, !0);
                        for (var f = 0; f < a.length; f++) {
                            var m = a[f][0], g;

                            if (Pt(t) && Pt(m)) g = sl(t, m);
                            else if (isRealNumber(t) && isRealNumber(m)) g = Ui.default(t).value() - Ui.default(m).value();
                            else if (!isRealNumber(t) && !isRealNumber(m)) g = t.localeCompare(m, "zh");
                            else if (isRealNumber(t)) g = (isRealNumber(m) ? 0 : -1);
                            else g = 1;

                            if (g < 0) return f == 0 ? formula.error.na : a[f - 1][u - 1];
                            if (f == a.length - 1) return a[f][u - 1];
                        }
                    } else {
                        var y = null;
                        for (var f = 0; f < a.length; f++) {
                            if (t.toString() == a[f][0].toString()) { y = f; break; }
                        }
                        return y == null ? formula.error.na : a[y][u - 1];
                    }
                } catch (k) {
                    var v = k;
                    return [formula.error.v, formula.errorInfo(v)];
                }
            },
            VLOOKUP: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0]) return formula.error.v;
                }

                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t)) return t;
                    if (t.toString().replace(/\s/g, "") == "") return formula.error.na;

                    var l = arguments[1], a = [], _fast = null, _sortedAlready = !1;

                    // Build dyadic array (unchanged)
                    if (typeOf(l) == "array") {
                        if (typeOf(l[0]) == "array") {
                            if (!funcMethods.isDyadicArr(l)) return formula.error.v;
                            for (var e = 0; e < l.length; e++) {
                                var row = [];
                                for (var s = 0; s < l[e].length; s++) row.push(l[e][s]);
                                a.push(row);
                            }
                        } else {
                            var row = [];
                            for (var e = 0; e < l.length; e++) row.push(l[e]);
                            a.push(row);
                        }
                    } else if (typeOf(l) == "object" && l.startCell != null) {
                        // Fast path (custom): for a pass-cached range, keep a first-column
                        // text -> first-row hash so exact lookups are O(1) and the table is
                        // not copied per call. Same conversion rules as getCellDataDyadicArr(.., "text").
                        _fast = formula._passDerived(l, "vlookupCol0", function (en) {
                            var map = new Map(), lastUsed = -1, keys = new Array(en.rowl);
                            for (var r = 0; r < en.rowl; r++) {
                                var cell = en.data[r][0], v = cell;
                                typeOf(cell) === "object" && (v = cell.v);
                                v == null && (v = "");
                                keys[r] = v;
                                if (v !== "") lastUsed = r;
                            }
                            for (var r = 0; r <= lastUsed; r++) {
                                var k = keys[r].toString();
                                map.has(k) || map.set(k, r);
                            }
                            return { map: map, lastUsed: lastUsed, en: en };
                        });
                        if (!_fast) a = funcMethods.getCellDataDyadicArr(l, "text");
                    } else return formula.error.v;

                    // ===== SUPER FAST USED-RANGE TRIM (FIRST COLUMN ONLY) =====

                    var cacheKey;
                    if (_fast) {
                        cacheKey = null;
                    } else if (typeOf(l) === "object" && l.startCell != null) {
                        var d0 = l.data;
                        var rlen = (typeOf(d0) === "array") ? d0.length : 1;
                        var clen = (typeOf(d0) === "array" && d0[0]) ? d0[0].length : 1;

                        cacheKey = (l.sheetName || "") + "|" + (l.startCell || "") + "|" + rlen + "|" + clen;
                    } else {
                        cacheKey = null;
                    }

                    if (_fast) {
                        if (_fast.lastUsed === -1) return formula.error.na;
                    } else if (cacheKey) {
                        var cache = lsState.vlookupCache[cacheKey];
                        if (!cache) {
                            if (a && a.length) {
                                var lastUsed = -1;
                                for (var r = a.length - 1; r >= 0; r--) {
                                    var v = a[r] && a[r][0];
                                    if (v != null && v !== "") { lastUsed = r; break; }
                                }
                                if (lastUsed === -1) return formula.error.na;
                                lsState.vlookupCache[cacheKey] = lastUsed + 1;
                            } else {
                                return formula.error.na;
                            }
                        }
                        a = a.slice(0, lsState.vlookupCache[cacheKey]);
                    } else if (!a || !a.length) {
                        return formula.error.na;
                    }
                    var u = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(u)) return u;
                    if (!isRealNumber(u)) return formula.error.v;
                    u = parseInt(u);

                    var d = !0;
                    if (arguments.length == 4 && (d = funcMethods.getCellBoolen(arguments[3]), isErrorValue(d)))
                        return d;

                    if (u < 1) return formula.error.v;
                    if (u > (_fast ? _fast.en.coll : a[0].length)) return formula.error.r;

                    if (_fast) {
                        if (d) {
                            // (custom) sort the table once per pass instead of once per call
                            _fast.sorted || (_fast.sorted = Br(funcMethods.getCellDataDyadicArr(l, "text").slice(0, _fast.lastUsed + 1), 0, !0));
                            a = _fast.sorted;
                            _sortedAlready = !0;
                        } else {
                            var _row = _fast.map.get(t.toString());
                            if (_row === undefined) return formula.error.na;
                            var _cell = _fast.en.data[_row][u - 1], _val = _cell;
                            typeOf(_cell) === "object" && (_val = _cell.v);
                            return _val == null ? "" : _val;
                        }
                    }

                    if (d) {
                        _sortedAlready || (a = Br(a, 0, !0));
                        for (var f = 0; f < a.length; f++) {
                            var m = a[f][0], g;

                            if (Pt(t) && Pt(m)) g = sl(t, m);
                            else if (isRealNumber(t) && isRealNumber(m)) g = Ui.default(t).value() - Ui.default(m).value();
                            else if (!isRealNumber(t) && !isRealNumber(m)) g = t.localeCompare(m, "zh");
                            else if (isRealNumber(t)) g = (isRealNumber(m) ? 0 : -1);
                            else g = 1;

                            if (g < 0) return f == 0 ? formula.error.na : a[f - 1][u - 1];
                            if (f == a.length - 1) return a[f][u - 1];
                        }
                    } else {
                        var y = null;
                        for (var f = 0; f < a.length; f++) {
                            if (t.toString() == a[f][0].toString()) { y = f; break; }
                        }
                        return y == null ? formula.error.na : a[y][u - 1];
                    }
                } catch (k) {
                    var v = k;
                    return [formula.error.v, formula.errorInfo(k)];
                }
            },
            HLOOKUP: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = arguments[0];
                    typeof a == "object" && (a = arguments[0].data,
                        typeOf(a) == "array" ? (a = a[r],
                            typeOf(a) == "array" && (a = a[f])) : a = a.v);
                    var o = arguments[1].data
                        , s = arguments[2]
                        , u = !1;
                    if (arguments.length > 3 && (u = !!arguments[3]),
                        s > o.rowl)
                        return [formula.error.v, "\u7D22\u5F15\u8D85\u8FC7\u4E86\u8303\u56F4\u7684\u957F\u5EA6\uFF0C" + o[0].length];
                    if (s < 1)
                        return [formula.error.v, "\u7D22\u5F15\u5FC5\u987B\u5927\u4E8E1"];
                    // (custom) exact match: the normalised header row is prepared once per pass
                    // instead of once per call
                    var _hd = u ? null : formula._passDerived(arguments[1], "hlookupRow0", function (en) {
                        for (var out = [], c = 0; c < en.data[0].length; c++)
                            out.push(formula.normalizeExcelDate(Oe(0, c, en.data)));
                        return out
                    });
                    if (_hd) {
                        var _na = formula.normalizeExcelDate(a)
                            , _hf = formula._firstEqualIndex(arguments[1], "hlookupIndex", _hd, _na);
                        if (_hf !== void 0)
                            return _hf < 0 ? formula.error.na : Oe(s - 1, _hf, o);
                        for (var f = 0; f < _hd.length; f++)
                            if (formula.acompareb(_hd[f], _na))
                                return Oe(s - 1, f, o);
                        return formula.error.na
                    }
                    for (var d = formula.error.na, f = 0; f < o[0].length; f++) {
                        var m = Oe(0, f, o)
                            , g = Oe(s - 1, f, o);
                        if (u)
                            m.indexOf(a) > -1 && (d = g);
                        else if (formula.acompareb(formula.normalizeExcelDate(m), formula.normalizeExcelDate(a)))
                            return d = g,
                                d
                    }
                    return d
                } catch (v) {
                    var y = v;
                    return y = formula.errorInfo(y),
                        [formula.error.v, y]
                }
            },
            XLOOKUP: function () {
                // Validate arg count like your existing funcs
                if (arguments.length < this.m[0] || arguments.length > this.m[1]) return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0]) return formula.error.v;
                }

                try {
                    // ========= Helpers =========

                    // Convert Excel-style wildcard pattern to RegExp (supports *, ?, ~ escape)
                    function wildcardToRegExp(pattern) {
                        if (pattern == null) return null;
                        var str = pattern.toString();
                        var out = "";
                        var escaping = false;

                        for (var i = 0; i < str.length; i++) {
                            var ch = str[i];
                            if (escaping) {
                                // Literal next char after ~
                                out += ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                                escaping = false;
                            } else {
                                if (ch === "~") {
                                    escaping = true;
                                } else if (ch === "*") {
                                    out += ".*";
                                } else if (ch === "?") {
                                    out += ".";
                                } else {
                                    out += ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                                }
                            }
                        }
                        return new RegExp("^" + out + "$", "i"); // case-insensitive like Excel
                    }

                    // 3-way compare like your VLOOKUP: numbers/dates vs text
                    // Returns: negative if a<b, 0 if equal, positive if a>b
                    function compareValues(a, b) {
                        var aIsNum = isRealNumber(a);
                        var bIsNum = isRealNumber(b);

                        // Treat dates as numbers via Ui.default(...).value() if both are dates
                        if (Pt(a) && Pt(b)) {
                            return Ui.default(a).value() - Ui.default(b).value();
                        }

                        // Numeric compare (numbers or number-like dates)
                        if (aIsNum && bIsNum) {
                            return Ui.default(a).value() - Ui.default(b).value();
                        }

                        // Both non-numeric => locale string compare (case-insensitive)
                        if (!aIsNum && !bIsNum) {
                            var as = (a == null ? "" : a.toString());
                            var bs = (b == null ? "" : b.toString());
                            if (as.localeCompare) {
                                try { return as.localeCompare(bs, "zh", { sensitivity: "base" }); }
                                catch (e) { as = as.toLowerCase(); bs = bs.toLowerCase(); return as < bs ? -1 : (as > bs ? 1 : 0); }
                            } else {
                                as = as.toLowerCase(); bs = bs.toLowerCase();
                                return as < bs ? -1 : (as > bs ? 1 : 0);
                            }
                        }

                        // Mixed types: Excel sorts numbers before text in comparisons
                        if (aIsNum) return (isRealNumber(b) ? 0 : -1);
                        return 1;
                    }

                    // Normalize an argument into a dyadic matrix [[...], ...]
                    function toDyadic(arg, mode /* "text"|"raw" */) {
                        if (typeOf(arg) == "array") {
                            if (typeOf(arg[0]) == "array") {
                                // Already dyadic
                                return arg.map(function (row) { return row.slice(); });
                            } else {
                                // 1D -> single row dyadic
                                return [arg.slice()];
                            }
                        } else if (typeOf(arg) == "object" && arg.startCell != null) {
                            return funcMethods.getCellDataDyadicArr(arg, mode || "text");
                        }
                        return null;
                    }

                    // Detect if a dyadic represents a column vector (n x 1), row vector (1 x n), or matrix
                    function vectorShape(dy) {
                        if (!dy || !dy.length) return { kind: "empty", rows: 0, cols: 0 };
                        var rows = dy.length;
                        var cols = typeOf(dy[0]) == "array" ? dy[0].length : 0;
                        if (rows === 1 && cols >= 1) return { kind: "row", rows: 1, cols: cols };
                        if (cols === 1 && rows >= 1) return { kind: "col", rows: rows, cols: 1 };
                        return { kind: "matrix", rows: rows, cols: cols };
                    }

                    // Read 1D vector values out of dyadic based on shape, also build used-range trim and cache key
                    // (custom) on a pass-cached range the prepared vector is shared by every
                    // XLOOKUP of the pass instead of being rebuilt per call (read-only)
                    function extractVector(arg, argNameForCache) {
                        return formula._passDerived(arg, "xl_" + argNameForCache, function () {
                            var info = extractVectorRaw(arg, argNameForCache);
                            info.shared = !0;
                            return info
                        }) || extractVectorRaw(arg, argNameForCache)
                    }
                    // value -> first/last position for exact matches. Only built when every
                    // value compares the simple way (plain numbers, plain ASCII text, no dates);
                    // returns null otherwise and the normal scan is used.
                    function exactHash(info) {
                        if (info.hash !== void 0)
                            return info.hash;
                        var num = new Map(), str = new Map(), ok = !0;
                        for (var i = 0; i < info.values.length && ok; i++) {
                            var k = exactKey(info.values[i]);
                            if (k === null) { ok = !1; break }
                            var m = k.n ? num : str, e = m.get(k.k);
                            e ? e[1] = i : m.set(k.k, [i, i])
                        }
                        return info.hash = ok ? { num: num, str: str } : null
                    }
                    function exactKey(v) {
                        if (typeof v == "number") {
                            if (v !== v || Pt(v)) return null;
                            var nv = Ui.default(v).value();
                            return typeof nv == "number" && nv === nv ? { n: !0, k: nv } : null
                        }
                        if (typeof v != "string" || !/^[\x00-\x7F]*$/.test(v) || Pt(v)) return null;
                        if (isRealNumber(v)) {
                            var sv = Ui.default(v).value();
                            return typeof sv == "number" && sv === sv ? { n: !0, k: sv } : null
                        }
                        return { n: !1, k: v.toLowerCase() }
                    }
                    function extractVectorRaw(arg, argNameForCache) {
                        var dy = toDyadic(arg, "text");
                        if (!dy) return { error: formula.error.v };

                        var shape = vectorShape(dy);
                        if (shape.kind === "matrix") return { error: formula.error.v };
                        if (shape.kind === "empty") return { error: formula.error.na };

                        // ===== Super-fast used-range trim along the vector's primary dimension =====
                        lsState.xlookupCache = lsState.xlookupCache || {};
                        var cacheKey;

                        if (typeOf(arg) === "object" && arg.startCell != null) {
                            var d0 = arg.data;
                            var rlen = (typeOf(d0) === "array") ? d0.length : 1;
                            var clen = (typeOf(d0) === "array" && d0[0]) ? d0[0].length : 1;
                            cacheKey = (arg.sheetName || "") + "|" + (arg.rowl || 0) + "|" + (arg.coll || 0) + "|" + rlen + "|" + clen + "|" + argNameForCache;
                        } else if (typeOf(arg) === "array") {
                            var rows = (typeOf(arg[0]) === "array") ? arg.length : 1;
                            var cols = (typeOf(arg[0]) === "array") ? (arg[0] ? arg[0].length : 0) : arg.length;
                            cacheKey = "arr|" + rows + "|" + cols + "|" + argNameForCache;
                        } else {
                            return { error: formula.error.v };
                        }

                        var cachedLen = lsState.xlookupCache[cacheKey];
                        if (!cachedLen) {
                            var lastUsed = -1;
                            if (shape.kind === "row") {
                                var row = dy[0];
                                for (var c = row.length - 1; c >= 0; c--) {
                                    var v = row[c];
                                    if (v != null && v !== "") { lastUsed = c; break; }
                                }
                                if (lastUsed === -1) return { error: formula.error.na };
                                cachedLen = lastUsed + 1;
                            } else {
                                for (var r = dy.length - 1; r >= 0; r--) {
                                    var v2 = dy[r] && dy[r][0];
                                    if (v2 != null && v2 !== "") { lastUsed = r; break; }
                                }
                                if (lastUsed === -1) return { error: formula.error.na };
                                cachedLen = lastUsed + 1;
                            }
                            lsState.xlookupCache[cacheKey] = cachedLen;
                        }

                        // Trim
                        if (shape.kind === "row") {
                            dy = [dy[0].slice(0, cachedLen)];
                        } else {
                            dy = dy.slice(0, cachedLen);
                        }

                        // Flatten to values[]
                        var values = [];
                        if (shape.kind === "row") {
                            for (var c2 = 0; c2 < dy[0].length; c2++) values.push(dy[0][c2]);
                        } else {
                            for (var r2 = 0; r2 < dy.length; r2++) values.push(dy[r2][0]);
                        }

                        return { dyadic: dy, shape: vectorShape(dy), values: values, length: values.length };
                    }

                    // Find index by linear search (forward or reverse) with exact, wildcard, or nearest logic
                    function linearFind(values, lookupValue, matchMode, dir /* 1 or -1 */) {
                        var n = values.length;
                        if (matchMode === 2) {
                            // Wildcard (text only)
                            var re = wildcardToRegExp(lookupValue == null ? "" : lookupValue.toString());
                            if (!re) return null;
                            if (dir === 1) {
                                for (var i = 0; i < n; i++) {
                                    var v = values[i];
                                    if (typeOf(v) !== "undefined" && re.test((v == null ? "" : v.toString()))) return i;
                                }
                            } else {
                                for (var i2 = n - 1; i2 >= 0; i2--) {
                                    var v2 = values[i2];
                                    if (typeOf(v2) !== "undefined" && re.test((v2 == null ? "" : v2.toString()))) return i2;
                                }
                            }
                            return null;
                        }

                        // Exact or nearest with linear scan
                        var bestIndex = null;
                        if (dir === 1) {
                            for (var j = 0; j < n; j++) {
                                var cv = values[j];
                                var cmp = compareValues(cv, lookupValue);
                                if (cmp === 0) return j;
                                if (matchMode === -1) { // next smaller => largest <= lookup
                                    if (cmp <= 0) {
                                        if (bestIndex == null || compareValues(values[j], values[bestIndex]) > 0) bestIndex = j;
                                    }
                                } else if (matchMode === 1) { // next larger => smallest >= lookup
                                    if (cmp >= 0) {
                                        if (bestIndex == null || compareValues(values[j], values[bestIndex]) < 0) bestIndex = j;
                                    }
                                }
                            }
                        } else {
                            for (var j2 = n - 1; j2 >= 0; j2--) {
                                var cv2 = values[j2];
                                var cmp2 = compareValues(cv2, lookupValue);
                                if (cmp2 === 0) return j2;
                                if (matchMode === -1) {
                                    if (cmp2 <= 0) {
                                        if (bestIndex == null || compareValues(values[j2], values[bestIndex]) > 0) bestIndex = j2;
                                    }
                                } else if (matchMode === 1) {
                                    if (cmp2 >= 0) {
                                        if (bestIndex == null || compareValues(values[j2], values[bestIndex]) < 0) bestIndex = j2;
                                    }
                                }
                            }
                        }
                        return bestIndex;
                    }

                    // Binary search for sorted arrays (ascending or descending)
                    function binaryFind(values, lookupValue, matchMode, asc /* true for ascending */) {
                        // matchMode cannot be 2 (wildcards) in binary search
                        var n = values.length;
                        var lo = 0, hi = n - 1, exactIndex = null;

                        // Best candidate for nearest modes:
                        var best = null; // index

                        while (lo <= hi) {
                            var mid = (lo + hi) >> 1;
                            var v = values[mid];
                            var cmp = compareValues(v, lookupValue);
                            if (!asc) cmp = -cmp; // adjust for descending

                            if (cmp === 0) { exactIndex = mid; break; }
                            if (cmp < 0) {
                                if (matchMode === -1) { // next smaller
                                    if (best == null || compareValues(values[mid], values[best]) > 0) best = mid;
                                }
                                lo = mid + 1;
                            } else {
                                if (matchMode === 1) { // next larger
                                    if (best == null || compareValues(values[mid], values[best]) < 0) best = mid;
                                }
                                hi = mid - 1;
                            }
                        }

                        if (exactIndex != null) return exactIndex;
                        return best;
                    }

                    // Return a single value or spill an entire row/column based on return_array shape
                    function projectReturn(returnDy, retShape, index, lookupShape) {
                        // ✅ Added bounds checks -> return p.error.r (like #REF!) when out-of-range
                        if (lookupShape.kind === "row") {
                            // lookup index refers to column position
                            if (retShape.kind === "row") {
                                if (index >= returnDy[0].length) return formula.error.r;
                                return returnDy[0][index]; // scalar
                            } else if (retShape.kind === "matrix") {
                                if (!returnDy.length || index >= returnDy[0].length) return formula.error.r;
                                var col = [];
                                for (var r = 0; r < returnDy.length; r++) col.push([returnDy[r][index]]);
                                return col; // spill n x 1
                            } else {
                                return formula.error.v; // orientation mismatch
                            }
                        } else if (lookupShape.kind === "col") {
                            // lookup index refers to row position
                            if (retShape.kind === "col") {
                                if (index >= returnDy.length) return formula.error.r;
                                return returnDy[index][0]; // scalar
                            } else if (retShape.kind === "matrix") {
                                if (index >= returnDy.length) return formula.error.r;
                                return returnDy[index].slice(); // spill 1 x m
                            } else {
                                return formula.error.v; // orientation mismatch
                            }
                        }
                        return formula.error.v;
                    }

                    // ========= Parse Inputs =========

                    // 0) lookup_value
                    var lookupValue = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(lookupValue)) return lookupValue; // propagate error

                    // 1) lookup_array (must be row or column vector)
                    var lookupInfo = extractVector(arguments[1], "lookup_array");
                    if (lookupInfo.error) return lookupInfo.error;

                    // 2) return_array (vector or matrix). ✅ Only orientation must match; lengths can differ.
                    var _retArg = arguments[2];
                    var retDy = formula._passDerived(_retArg, "xl_ret", function () { return toDyadic(_retArg, "text") }) || toDyadic(_retArg, "text");
                    if (!retDy || !retDy.length) return formula.error.v;
                    var retShape = vectorShape(retDy);

                    // ✅ Orientation-only compatibility
                    var orientOk =
                        (lookupInfo.shape.kind === "row" && (retShape.kind === "row" || retShape.kind === "matrix")) ||
                        (lookupInfo.shape.kind === "col" && (retShape.kind === "col" || retShape.kind === "matrix"));
                    if (!orientOk) return formula.error.v;

                    // 3) if_not_found (optional)
                    var ifNotFound = (arguments.length >= 4) ? arguments[3] : formula.error.na;

                    // 4) match_mode (optional) default 0
                    var mm = (arguments.length >= 5) ? funcMethods.getFirstValue(arguments[4]) : 0;
                    if (isErrorValue(mm)) return mm;
                    mm = parseInt(mm, 10);
                    if (isNaN(mm) || [-1, 0, 1, 2].indexOf(mm) === -1) return formula.error.v;

                    // 5) search_mode (optional) default 1
                    var sm = (arguments.length >= 6) ? funcMethods.getFirstValue(arguments[5]) : 1;
                    if (isErrorValue(sm)) return sm;
                    sm = parseInt(sm, 10);
                    if (isNaN(sm) || [-2, -1, 1, 2].indexOf(sm) === -1) return formula.error.v;

                    // Excel semantics: wildcards (match_mode=2) only valid for linear search (1 or -1)
                    if (mm === 2 && (sm === 2 || sm === -2)) return formula.error.v;

                    // ========= Search =========

                    var idx = null;
                    var vals = lookupInfo.values;

                    if (sm === 1 || sm === -1) {
                        var dir = (sm === 1 ? 1 : -1);
                        var _h = (mm === 0 && lookupInfo.shared) ? exactHash(lookupInfo) : null
                            , _k = _h ? exactKey(lookupValue) : null;
                        if (_k !== null) {
                            var _e = (_k.n ? _h.num : _h.str).get(_k.k);
                            idx = _e ? _e[dir === 1 ? 0 : 1] : null
                        } else
                            idx = linearFind(vals, lookupValue, mm, dir);
                    } else {
                        var asc = (sm === 2);
                        idx = binaryFind(vals, lookupValue, mm, asc);
                    }

                    if (idx == null || idx < 0 || idx >= vals.length) {
                        // Not found
                        return (typeof ifNotFound === "undefined" || ifNotFound == null) ? formula.error.na : ifNotFound;
                    }

                    // ========= Project return value(s) =========
                    return projectReturn(retDy, retShape, idx, lookupInfo.shape);

                } catch (err) {
                    return [formula.error.v, formula.errorInfo(err)];
                }
            },
            LOOKUP: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    let k = function (b, w) {
                        return w - b
                    };
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = arguments[0];
                    typeof a == "object" && (a = arguments[0].data,
                        typeOf(a) == "array" ? (a = a[r],
                            typeOf(a) == "array" && (a = a[c])) : a = a.v);
                    var o = arguments[1].data, s, u = formula.error.na;
                    if (o = formula.getRangeArray(o)[0],
                        arguments[2] && (s = arguments[2].data,
                            s = formula.getRangeArray(s)[0]),
                        typeof a == "string")
                        for (var e = 0; e < o.length; e++) {
                            var d = o[e], f;
                            arguments[2] ? (f = s[e],
                                d == a && (u = f)) : formula.acompareb(d, a) && (u = d)
                        }
                    else if (er(a) == "num") {
                        for (var m = [], e = 0; e < o.length; e++) {
                            var d = o[e], f;
                            if (arguments[2]) {
                                if (f = s[e],
                                    d == a)
                                    return u = f,
                                        u;
                                d != a && er(d) == "num" && m.push(d)
                            } else {
                                if (d == a)
                                    return u = d,
                                        u;
                                d != a && er(d) == "num" && m.push(d)
                            }
                        }
                        if (m.length != 0) {
                            m.push(a),
                                m.sort(k);
                            var g = m.indexOf(a);
                            if (g == m.length - 1)
                                return [formula.error.na, "\u627E\u4E0D\u5230\u5BF9\u5E94\u53C2\u6570"];
                            var y = m[g + 1];
                            if (arguments[2]) {
                                var e = o.indexOf(y);
                                u = s[e]
                            } else
                                u = y
                        }
                    }
                    return u
                } catch (k) {
                    var v = k;
                    return v = formula.errorInfo(v),
                        [formula.error.v, v]
                }
            },
            INDEX: function () {
                // Arity guard (keep if your engine manages min/max args in this.m)
                if (arguments.length < this.m[0] || arguments.length > this.m[1]) {
                    return formula.error.na;
                }

                // ---- Helpers -------------------------------------------------------------

                const isNum = (x) => isRealNumber(x);
                const isErr = (x) => isErrorValue(x);
                const toInt = (x) => parseInt(x);

                const isRefObject = (x) => typeOf(x) === "object" && x && x.startCell != null;
                const isArray2D = (x) => typeOf(x) === "array" && x.length > 0 && typeOf(x[0]) === "array";
                const isMultiArea = (x) => typeOf(x) === "array" && x.length > 0 && x.every(isRefObject);

                const isMissing = (idx) => idx >= arguments.length || arguments[idx] === undefined || arguments[idx] === null;

                // Excel-like normalization for whole-row/whole-column textual refs
                function normalizeRefStartCell(ref) {
                    // "C"          → "C1"
                    // "2"          → "A2"
                    // "2:2"        → "A2" (first row in band, anchored to column A)
                    // "C:C"        → "C1" (first col in band, anchored to row 1)
                    if (/^[A-Za-z]+$/.test(ref)) {
                        return ref + "1";
                    } else if (/^\d+$/.test(ref)) {
                        return "A" + ref;
                    } else if (/^\d+:\d+$/.test(ref)) {
                        const r = ref.split(":")[0];
                        return "A" + r;
                    } else if (/^[A-Za-z]+:[A-Za-z]+$/.test(ref)) {
                        const c = ref.split(":")[0];
                        return c + "1";
                    }
                    return ref; // already an A1-style address like "C15"
                }

                // Prepare error-checked accessors for args
                function getFirstValueOrError(arg) {
                    // Mirrors your current semantics: unwrap a value and propagate error if present
                    const v = funcMethods.getFirstValue(arg);
                    if (isErr(v)) return v;
                    return v;
                }

                // ---- Argument pre-validation (softened for reference flexibility) -------

                // Allow arg0 to be: 2D JS array, single reference object, or array of reference objects (multi-area).
                // For other args, keep your validation.
                for (let i = 0; i < arguments.length; i++) {
                    if (i === 0) {
                        const a0 = arguments[0];
                        if (
                            isArray2D(a0) ||
                            isRefObject(a0) ||
                            isMultiArea(a0)
                        ) {
                            continue; // considered valid "shape" for INDEX
                        }
                        // Otherwise, let your existing validation decide (may still allow other array-like data)
                    }
                    const check = formula.errorParamCheck(this.p, arguments[i], i);
                    if (!check[0]) return formula.error.v;
                }

                try {
                    // ---- Determine form: array vs reference (single or multi-area) --------

                    let _gridShared = false;
                    let t = arguments[0];   // array or reference (or multi-area)
                    let refMode = false;    // true => reference form (return reference object)
                    let multiAreas = null;  // holds array of reference objects if multi-area
                    let areaNum = 1;        // default area index (1-based)
                    let selectedRef = null; // selected reference object

                    if (isArray2D(t)) {
                        // Array form: [[...], [...], ...]
                        refMode = false;
                    } else if (isRefObject(t)) {
                        // Single-area reference form
                        refMode = true;
                        selectedRef = t;
                    } else if (isMultiArea(t)) {
                        // Reference form with multiple areas
                        refMode = true;
                        multiAreas = t;

                        // area_num is 4th argument in reference form
                        const areaRawMissing = isMissing(3);
                        if (!areaRawMissing) {
                            const aRaw = getFirstValueOrError(arguments[3]);
                            if (isErr(aRaw)) return aRaw;
                            if (!isNum(aRaw)) return formula.error.v;
                            areaNum = toInt(aRaw);
                        }
                        if (areaNum < 1 || areaNum > multiAreas.length) return formula.error.r;
                        selectedRef = multiAreas[areaNum - 1];
                    } else if (typeOf(t) === "array" && t.length === 0) {
                        // Empty array literal → valid 0x0 (will error out on index)
                        refMode = false;
                    } else {
                        // If not a 2D array or reference object(s), try to coerce as a dyadic array
                        // (keeps backward compatibility with your engine)
                        refMode = false;
                    }

                    // ---- Load the 2D data grid and size (value-typed; do not coerce to "number") ----

                    let grid = [];
                    let rows = 0, cols = 0;
                    let sheetName = null;
                    let startCellAddr = null;
                    let startRow = null, startCol = null;

                    if (!refMode) {
                        // ARRAY FORM
                        // Allow dyadic array literals or coercible arrays; do not force number-only.
                        if (isArray2D(t)) {
                            grid = funcMethods.getDataDyadicArr(t);
                        } else {
                            // If your engine provides a way to coerce general array-like to 2D, call it here.
                            grid = funcMethods.getDataDyadicArr(t);
                        }
                    } else {
                        // REFERENCE FORM
                        // Use "value" to preserve text/number/date as-is
                        // (custom) reuse one converted grid per pass-cached range instead of
                        // copying the whole range for every INDEX call. Shared: read-only.
                        grid = formula._passDerived(selectedRef, "gridValue", function (en) {
                            return funcMethods.getCellDataDyadicArr({ data: en.data }, "value");
                        });
                        _gridShared = !!grid;
                        grid || (grid = funcMethods.getCellDataDyadicArr(selectedRef, "value"));
                        sheetName = selectedRef.sheetName;

                        // Normalize and anchor startCell for whole-row/col references
                        let ref = selectedRef.startCell;
                        ref = normalizeRefStartCell(ref);

                        // Extract anchor position (1-based) from your engine
                        const cr = formula.getcellrange(ref);
                        startRow = cr.row[0];
                        startCol = cr.column[0];

                        startCellAddr = rangeToAddress(store.calculateSheetIndex, { row: [startRow, startRow], column: [startCol, startCol] });
                    }

                    rows = grid.length;
                    cols = rows > 0 ? grid[0].length : 0;

                    // ---- Read indices ------------------------------------------------------

                    // row_num (s) and column_num (u)
                    let sMissing = isMissing(1);
                    let uMissing = isMissing(2);

                    let s, u;

                    if (!sMissing) {
                        const sRaw = getFirstValueOrError(arguments[1]);
                        if (isErr(sRaw)) return sRaw;
                        if (!isNum(sRaw)) return formula.error.v;
                        s = toInt(sRaw);
                    }
                    if (!uMissing) {
                        const uRaw = getFirstValueOrError(arguments[2]);
                        if (isErr(uRaw)) return uRaw;
                        if (!isNum(uRaw)) return formula.error.v;
                        u = toInt(uRaw);
                    }

                    // ---- Excel semantics for omitted and 1D shorthands ---------------------

                    // If array/reference is a single ROW, the two-arg form INDEX(range, k) treats k as column_num.
                    if (rows === 1 && !sMissing && uMissing) {
                        u = s;      // column_num
                        s = 1;      // row_num
                        sMissing = false; uMissing = false;
                    }
                    // If array/reference is a single COLUMN, two-arg form INDEX(range, k) treats k as row_num.
                    else if (cols === 1 && !sMissing && uMissing) {
                        // s is already the row_num; set u = 1
                        u = 1;
                        sMissing = false; uMissing = false;
                    } else {
                        // General omitted semantics:
                        // - Omitted row_num → treat as 0 (entire column) like Excel: INDEX(A1:C3,,2) → col 2
                        // - Omitted column_num → treat as 0 (entire row) like Excel: INDEX(A1:C3,2,) → row 2
                        if (sMissing) s = 0;
                        if (uMissing) u = 0;
                    }

                    // Negative → #VALUE! ; both zero → #VALUE!
                    if (s < 0 || u < 0) return formula.error.v;
                    if (s === 0 && u === 0) return formula.error.v;

                    // ---- Bounds checking and selection ------------------------------------

                    function selectEntireColumnReturn(colIndex1Based) {
                        if (colIndex1Based < 1 || colIndex1Based > cols) return formula.error.r;
                        const dataCol = grid.map(r => r[colIndex1Based - 1]);

                        if (refMode) {
                            // Anchor to first cell of that column within the band
                            const anchorRow = startRow;               // first row in band
                            const anchorCol = startCol + (colIndex1Based - 1);
                            return {
                                sheetName,
                                startCell: rangeToAddress(store.calculateSheetIndex, { row: [anchorRow, anchorRow], column: [anchorCol, anchorCol] }),
                                rowl: anchorRow,
                                coll: anchorCol,
                                data: dataCol
                            };
                        } else {
                            return dataCol; // 1D array (vertical)
                        }
                    }

                    function selectEntireRowReturn(rowIndex1Based) {
                        if (rowIndex1Based < 1 || rowIndex1Based > rows) return formula.error.r;
                        const dataRow = _gridShared ? grid[rowIndex1Based - 1].slice() : grid[rowIndex1Based - 1];

                        if (refMode) {
                            // Anchor to first cell of that row within the band
                            const anchorRow = startRow + (rowIndex1Based - 1);
                            const anchorCol = startCol;               // first col in band
                            return {
                                sheetName,
                                startCell: rangeToAddress(store.calculateSheetIndex, { row: [anchorRow, anchorRow], column: [anchorCol, anchorCol] }),
                                rowl: anchorRow,
                                coll: anchorCol,
                                data: dataRow
                            };
                        } else {
                            return dataRow; // 1D array (horizontal)
                        }
                    }

                    function selectScalarReturn(rowIndex1Based, colIndex1Based) {
                        if (rowIndex1Based < 1 || rowIndex1Based > rows) return formula.error.r;
                        if (colIndex1Based < 1 || colIndex1Based > cols) return formula.error.r;

                        const val = grid[rowIndex1Based - 1][colIndex1Based - 1];

                        if (refMode) {
                            const r = startRow + (rowIndex1Based - 1);
                            const c = startCol + (colIndex1Based - 1);
                            return {
                                sheetName,
                                startCell: rangeToAddress(store.calculateSheetIndex, { row: [r, r], column: [c, c] }),
                                rowl: r,
                                coll: c,
                                data: val
                            };
                        } else {
                            return val;
                        }
                    }

                    // Zero semantics first
                    if (s === 0) {
                        return selectEntireColumnReturn(u);
                    }
                    if (u === 0) {
                        return selectEntireRowReturn(s);
                    }

                    // Scalar case
                    return selectScalarReturn(s, u);

                } catch (ex) {
                    // Ensure engine-friendly error reporting
                    const info = formula.errorInfo(ex);
                    return [formula.error.v, info];
                }
            },
            GETPIVOTDATA: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    return formula.error.v
                } catch (l) {
                    var t = l;
                    return t = formula.errorInfo(t),
                        [formula.error.v, t]
                }
            },
            CHOOSE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    if (t = parseInt(t),
                        t < 1 || t > arguments.length - 1)
                        return formula.error.v;
                    var l = arguments[t];
                    if (typeOf(l) == "array")
                        return typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l) ? formula.error.v : l;
                    if (typeOf(l) == "object" && l.startCell != null) {
                        if (l.data == null)
                            return 0;
                        if (typeOf(l.data) == "array") {
                            var a = funcMethods.getCellDataDyadicArr(l.data, "number");
                            return a
                        } else
                            return isRealNull(l.data.v) ? 0 : l.data.v
                    } else
                        return l
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            HYPERLINK: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    return formula.error.v
                } catch (l) {
                    var t = l;
                    return t = formula.errorInfo(t),
                        [formula.error.v, t]
                }
            },
            TIME: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseInt(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseInt(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    if (a = parseInt(a),
                        t < 0 || t > 32767)
                        return formula.error.nm;
                    if (t > 24 && (t = t % 24),
                        l < 0 || l > 32767)
                        return formula.error.nm;
                    if (a < 0 || a > 32767)
                        return formula.error.nm;
                    var o = (0,
                        j.default)().set({
                            hour: t,
                            minute: l,
                            second: a
                        });
                    return (0,
                        j.default)(o).format("h:mm:ss a")
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            TIMEVALUE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    return isErrorValue(t) ? t : (0,
                        j.default)(t).isValid() ? (3600 * (0,
                            j.default)(t).get("hour") + 60 * (0,
                                j.default)(t).get("minute") + (0,
                                    j.default)(t).get("second")) / 86400 : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            EOMONTH_old_l: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = formula.convertNumberToDate(funcMethods.getCellDate(arguments[0]));
                    if (isErrorValue(t))
                        return t;
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    if (l = parseInt(l),
                        !(0,
                            j.default)(t).isValid())
                        return formula.error.v;
                    var a = (0,
                        j.default)(t).add(l + 1, "months").set("date", 1).subtract(1, "days")
                        , o = generateCellValue((0,
                            j.default)(a).format("YYYY-MM-DD H:mm:ss"))
                        , s = o[2];
                    return s
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
 EOMONTH: function () {
                if (arguments.length < 2) return formula.error.na;

                try {
                     let serial = formula.parseDateToSerial(funcMethods.getCellDate(arguments[0]));
                     let offset = parseInt(funcMethods.getFirstValue(arguments[1]));

                    if (isNaN(offset)) return formula.error.v;
    		    if (serial === null) return formula.error.v;

                    // ✅ Now from here everything works on serial safely

                    const base = Date.UTC(1899, 11, 30) + serial * 86400000;
                    const d = new Date(base);

                    let year = d.getUTCFullYear();
                    let month = d.getUTCMonth();

                    // Move to target month
                    month += offset + 1;

                    // First day of next month
                    const firstNextMonth = Date.UTC(year, month, 1);

                    // Last day of target month
                    const lastDayMillis = firstNextMonth - 86400000;

                    // Convert back to Excel serial
                    const resultSerial = Math.floor(
                        (lastDayMillis - Date.UTC(1899, 11, 30)) / 86400000
                    );

                    return resultSerial;

                } catch (err) {
                    return formula.error.v;
                }
            },

            EOMONTH_: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;

                for (var i = 0; i < arguments.length; i++) {
                    var chk = formula.errorParamCheck(this.p, arguments[i], i);
                    if (!chk[0]) return formula.error.v;
                }

                try {
                    var baseDate = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(baseDate)) return baseDate;

                    var months = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(months)) return months;
                    if (!isRealNumber(months)) return formula.error.v;

                    months = parseInt(months, 10);

                    var d = new Date(baseDate);
                    if (isNaN(d)) return formula.error.v;

                    // ---- EOMONTH logic (native, fast) ----
                    // Move to first day of target month + 1
                    d.setUTCMonth(d.getUTCMonth() + months + 1, 1);
                    // Go back 1 day → last day of desired month
                    d.setUTCDate(0);
                    // Force midnight (Excel requirement)
                    d.setUTCHours(0, 0, 0, 0);

                    // ---- Convert to Excel integer serial ----
                    var excelEpoch = Date.UTC(1899, 11, 30);
                    var serial = Math.floor((d.getTime() - excelEpoch) / 86400000);

                    return serial;

                } catch (err) {
                    var info = formula.errorInfo(err);
                    return [formula.error.v, info];
                }
            },

            EDATE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    if (l = parseInt(l),
                        !(0,
                            j.default)(t).isValid())
                        return formula.error.v;
                    var a = (0,
                        j.default)(t).add(l, "months")
                        , o = generateCellValue((0,
                            j.default)(a).format("YYYY-MM-DD HH:mm:ss"))
                        , s = o[2];
                    return s
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            SECOND: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = (0,
                        j.default)(t).seconds();
                    return l
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            MINUTE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = (0,
                        j.default)(t).minutes();
                    return l
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            HOUR: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = (0,
                        j.default)(t).hours();
                    return l
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            NOW: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    return (0,
                        j.default)().format("YYYY-M-D HH:mm")
                } catch (l) {
                    var t = l;
                    return t = formula.errorInfo(t),
                        [formula.error.v, t]
                }
            },
            NETWORKDAYS: function (start, end, holidays) {
                // Convert LuckySheet cell data to JS Date
                function toDate(v) {
                    if (v == null) return null;

                    // If it is already a JS date number (Excel serial)
                    if (typeof v === "number") {
                        // Excel -> JS, as a local calendar day (no time-zone shift)
                        const u = new Date(Math.round((v - 25569) * 86400000));
                        return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate());
                    }

                    // If formatted string "YYYY-MM-DD"
                    if (typeof v === "string") {
                        const m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(v);
                        if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
                        let d = new Date(v);
                        if (!isNaN(d)) return d;
                    }
                    return null;
                }

                // (custom fix) take the cell's value first; the display text of a date held in a
                // General-format cell is just its serial number as text. Plain numbers and
                // nested functions (TODAY()) are accepted too.
                const rawOf = (x) => (x !== null && typeof x === "object" && x.data !== undefined)
                    ? (x.data == null ? null : (typeof x.data.v === "number" ? x.data.v : (x.data.m || x.data.v)))
                    : x;
                let s = toDate(rawOf(start));
                let e = toDate(rawOf(end));
                if (!s || !e) return formula.error.v;
                if (Math.abs(e - s) > 3660 * 400 * 86400000) return formula.error.nm;

                // Normalize order (Excel behavior)
                if (s > e) {
                    let temp = s;
                    s = e;
                    e = temp;
                }

                // Prepare holidays
                let hset = new Set();
                if (Array.isArray(holidays)) {
                    holidays.forEach(h => {
                        let d = toDate(h);
                        if (d) hset.add(d.toDateString());
                    });
                }

                // Excel-accurate calculation
                let count = 0;
                let d = new Date(s);

                while (d <= e) {
                    let day = d.getDay(); // 0=Sun,6=Sat

                    if (day !== 0 && day !== 6 && !hset.has(d.toDateString())) {
                        count++;
                    }

                    d.setDate(d.getDate() + 1);
                }

                return count;
            },

            NETWORKDAYS_INTL: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = [[], [6, 0], [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], void 0, void 0, void 0, [0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6]]
                        , l = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(a))
                        return a;
                    if (!(0,
                        j.default)(a).isValid())
                        return formula.error.v;
                    var o = t[1];
                    if (arguments.length >= 3 && (o = arguments[2],
                        !(typeof o == "string" && o.length == "7" && /^[0-1]{7}$/g.test(o)))) {
                        if (o = funcMethods.getFirstValue(arguments[2]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        if (o = parseInt(o),
                            o < 1 || o > 7 && o < 11 || o > 17)
                            return formula.error.nm;
                        o = t[o]
                    }
                    var s = [];
                    if (arguments.length == 4 && (s = funcMethods.getCellrangeDate(arguments[3]),
                        isErrorValue(s)))
                        return s;
                    for (var e = 0; e < s.length; e++)
                        if (!(0,
                            j.default)(s[e]).isValid())
                            return formula.error.v;
                    var u = (0,
                        j.default)(a).diff((0,
                            j.default)(l), "days") + 1
                        , d = u
                        , f = (0,
                            j.default)(l);
                    for (e = 0; e < u; e++) {
                        var m = (0,
                            j.default)(f).weekday()
                            , g = !1;
                        typeOf(o) == "array" ? (m === o[0] || m === o[1]) && (g = !0) : (m == 0 && (m = 7),
                            o.charAt(m - 1) == "0" && (g = !0));
                        for (var y = 0; y < s.length; y++)
                            if ((0,
                                j.default)(f).diff((0,
                                    j.default)(s[y]), "days") === 0) {
                                g = !0;
                                break
                            }
                        g && d--,
                            f = (0,
                                j.default)(f).add(1, "days")
                    }
                    return d
                } catch (k) {
                    var v = k;
                    return v = formula.errorInfo(v),
                        [formula.error.v, v]
                }
            },
            ISOWEEKNUM: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    return isErrorValue(t) ? t : (0,
                        j.default)(t).isValid() ? (0,
                            j.default)(t).isoWeeks() : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
   WEEKNUM: function () {
                if (arguments.length < 1 || arguments.length > 2)
                    return formula.error.na;

                try {
                    let serial = formula.parseDateToSerial(funcMethods.getCellDate(arguments[0]));
                    if (serial === null) return formula.error.v;
                    const base = Date.UTC(1899, 11, 30) + serial * 86400000;
                    const d = new Date(base);
                    let returnType = 1;
                    if (arguments.length === 2) {
                        returnType = parseInt(funcMethods.getFirstValue(arguments[1]));
                        if (isNaN(returnType)) return formula.error.v;
                    }
                    if (returnType === 21) {
                        return window.luckysheet_function.ISOWEEKNUM.f(arguments[0]);
                    }
                    const startMap = {
                        1: 0,  // Sunday
                        2: 1,  // Monday
                        11: 1,
                        12: 2,
                        13: 3,
                        14: 4,
                        15: 5,
                        16: 6,
                        17: 0
                    };

                    if (!(returnType in startMap))
                        return formula.error.nm;

                    const weekStart = startMap[returnType];
                    const msPerDay = 86400000;

                    // ✅ Get UTC year start
                    const year = d.getUTCFullYear();
                    const yearStart = Date.UTC(year, 0, 1);

                    // ✅ Day of year start (UTC)
                    const yearStartDay = new Date(yearStart).getUTCDay();

                    // ✅ Shift based on week start
                    const shift = (yearStartDay - weekStart + 7) % 7;

                    // ✅ First week start (UTC)
                    const firstWeekStart = yearStart - shift * msPerDay;

                    // ✅ Calculate week number
                    const weekNumber = Math.floor((base - firstWeekStart) / (7 * msPerDay)) + 1;

                    return weekNumber;

                } catch (err) {
                    return formula.error.v;
                }
            },            

            WEEKDAY_old: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = [[], [1, 2, 3, 4, 5, 6, 7], [7, 1, 2, 3, 4, 5, 6], [6, 0, 1, 2, 3, 4, 5], [], [], [], [], [], [], [], [7, 1, 2, 3, 4, 5, 6], [6, 7, 1, 2, 3, 4, 5], [5, 6, 7, 1, 2, 3, 4], [4, 5, 6, 7, 1, 2, 3], [3, 4, 5, 6, 7, 1, 2], [2, 3, 4, 5, 6, 7, 1], [1, 2, 3, 4, 5, 6, 7]]
                        , l = formula.convertNumberToDateTime(funcMethods.getCellDate(arguments[0]));
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = 1;
                    if (arguments.length == 2) {
                        if (a = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(a))
                            return a;
                        if (!isRealNumber(a))
                            return formula.error.v;
                        a = parseInt(a)
                    }
                    if ([1, 2, 3, 11, 12, 13, 14, 15, 16, 17].indexOf(a) == -1)
                        return formula.error.nm;
                    var o = t[a][(0,
                        j.default)(l).day()];
                    return o
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },

WEEKDAY: function () {
    if (arguments.length < this.m[0] || arguments.length > this.m[1])
        return formula.error.na;

    try {
        // ✅ Step 1: Normalize input
        let serial = formula.parseDateToSerial(funcMethods.getCellDate(arguments[0]));
        if (serial === null) return formula.error.v;

        const EXCEL_EPOCH = Date.UTC(1899, 11, 30);
        const msPerDay = 86400000;

        // ✅ Step 2: Convert to UTC date
        const base = EXCEL_EPOCH + serial * msPerDay;
        const d = new Date(base);

        // ✅ Step 3: Get return type
        let type = 1;
        if (arguments.length === 2) {
            type = parseInt(funcMethods.getFirstValue(arguments[1]));
            if (isNaN(type)) return formula.error.v;
        }

        // ✅ Step 4: Get UTC day (0=Sun ... 6=Sat)
        const day = d.getUTCDay();

        // ✅ Step 5: Excel mappings
        const map = {
            1: [1, 2, 3, 4, 5, 6, 7],      // Sunday=1
            2: [7, 1, 2, 3, 4, 5, 6],      // Monday=1
            3: [6, 0, 1, 2, 3, 4, 5],      // Monday=0
            11: [7, 1, 2, 3, 4, 5, 6],
            12: [6, 7, 1, 2, 3, 4, 5],
            13: [5, 6, 7, 1, 2, 3, 4],
            14: [4, 5, 6, 7, 1, 2, 3],
            15: [3, 4, 5, 6, 7, 1, 2],
            16: [2, 3, 4, 5, 6, 7, 1],
            17: [1, 2, 3, 4, 5, 6, 7]
        };

        if (!(type in map)) return formula.error.nm;

        return map[type][day];

    } catch (err) {
        return formula.error.v;
    }
},


DAY: function () {
    if (arguments.length < this.m[0] || arguments.length > this.m[1])
        return formula.error.na;

    try {
      let serial = formula.parseDateToSerial(funcMethods.getCellDate(arguments[0]));
      if (serial === null) return formula.error.v;
        // ✅ Convert serial → UTC date
        const base = Date.UTC(1899, 11, 30) + serial * 86400000;
        const d = new Date(base);

        // ✅ Return UTC day (no timezone shift)
        return d.getUTCDate();

    } catch (err) {
        return formula.error.v;
    }
},
            
            DAYS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = formula.convertNumberToDateTime(funcMethods.getCellDate(arguments[0]));
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = (0,
                        j.default)(t).diff((0,
                            j.default)(l), "days");
                    return a
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            DAYS360: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = !1;
                    if (arguments.length == 3 && (a = funcMethods.getCellBoolen(arguments[2]),
                        isErrorValue(a)))
                        return a;
                    var o = (0,
                        j.default)(t).month(), s = (0,
                            j.default)(l).month(), u, d;
                    if (a)
                        u = (0,
                            j.default)(t).date() === 31 ? 30 : (0,
                                j.default)(t).date(),
                            d = (0,
                                j.default)(l).date() === 31 ? 30 : (0,
                                    j.default)(l).date();
                    else {
                        var f = (0,
                            j.default)().set({
                                year: (0,
                                    j.default)(t).year(),
                                month: o + 1,
                                date: 0
                            }).date()
                            , m = (0,
                                j.default)().set({
                                    year: (0,
                                        j.default)(l).year(),
                                    month: s + 1,
                                    date: 0
                                }).date();
                        u = (0,
                            j.default)(t).date() === f ? 30 : (0,
                                j.default)(t).date(),
                            (0,
                                j.default)(l).date() === m ? u < 30 ? (s++,
                                    d = 1) : d = 30 : d = (0,
                                        j.default)(l).date()
                    }
                    // (custom fix) 30/360 counts calendar-year difference, not complete years
                    var g = 360 * ((0,
                        j.default)(l).year() - (0,
                            j.default)(t).year()) + 30 * (s - o) + (d - u);
                    return g
                } catch (v) {
                    var y = v;
                    return y = formula.errorInfo(y),
                        [formula.error.v, y]
                }
            },
            DATE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;

                try {
                    let year = parseInt(funcMethods.getFirstValue(arguments[0]));
                    let month = parseInt(funcMethods.getFirstValue(arguments[1]));
                    let day = parseInt(funcMethods.getFirstValue(arguments[2]));

                    if (isNaN(year) || isNaN(month) || isNaN(day))
                        return formula.error.v;

                    // Excel logic: year 0–1899 => add 1900
                    if (year >= 0 && year <= 1899) year += 1900;

                    // JS Date handles overflow automatically:
                    // month 13 → next year, day 32 → next month, etc.
                    let d = new Date(year, month - 1, day);

                    // Check: Date cannot represent <1900 correctly
                    if (d.getFullYear() < 1900)
                        return formula.error.nm;

                    // Format YYYY-MM-DD
                    const yyyy = d.getFullYear();
                    const mm = String(d.getMonth() + 1).padStart(2, '0');
                    const dd = String(d.getDate()).padStart(2, '0');

                    return `${yyyy}-${mm}-${dd}`;
                }
                catch (err) {
                    return [formula.error.v, formula.errorInfo(err)];
                }
            },
            DATEVALUE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    t = typeof t == "number" ? formula.convertNumberToDateTime(t) : t;
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    t = (0,
                        j.default)(t).format("YYYY-MM-DD");
                    var l = generateCellValue(t)[2];
                    return l
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            DATEDIF: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var e = 0; e < arguments.length - 1; e++)
                        if (arguments[e] = funcMethods.getCellDate(arguments[e]),
                            !Pt(arguments[e]))
                            return formula.error.v;
                    var t = (0,
                        j.default)(arguments[0])
                        , l = (0,
                            j.default)(arguments[1])
                        , a = arguments[2]
                        , o = formula.error.v;
                    if (window.luckysheet_function.DAYS.f(l, t) < 0)
                        return formula.error.v;
                    switch (a) {
                        case "Y":
                        case "y":
                            o = l.diff(t, "years", !1);
                            break;
                        case "M":
                        case "m":
                            o = l.diff(t, "months", !1);
                            break;
                        case "D":
                        case "d":
                            o = l.diff(t, "days", !1);
                            break;
                        case "MD":
                        case "md":
                            o = l.format("DD") - t.format("DD");
                            break;
                        case "YM":
                        case "ym":
                            var s = parseInt(t.format("M"))
                                , u = parseInt(l.format("M"));
                            o = s <= u ? u - s : u + 12 - s;
                            break;
                        case "YD":
                        case "yd":
                            let f = `${l.$y}-MM-DD`;
                            var s = generateCellValue(t.format(f))[2]
                                , u = generateCellValue(l.format(f))[2];
                            o = s <= u ? u - s : u + 365 - s;
                            break;
                        default:
                            o = formula.error.v
                    }
                    return o
                } catch (f) {
                    var d = f;
                    return d = formula.errorInfo(d),
                        [formula.error.v, d]
                }
            },
            WORKDAY: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    if (arguments.length == 3)
                        var t = window.luckysheet_function.WORKDAY_INTL.f(arguments[0], arguments[1], 1, arguments[2]);
                    else
                        var t = window.luckysheet_function.WORKDAY_INTL.f(arguments[0], arguments[1], 1);
                    return t
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            WORKDAY_INTL: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = [[], [6, 0], [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], void 0, void 0, void 0, [0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6]]
                        , l = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseInt(a);
                    var o = t[1];
                    if (arguments.length >= 3 && (o = arguments[2],
                        !(typeof o == "string" && o.length == "7" && /^[0-1]{7}$/g.test(o)))) {
                        if (o = funcMethods.getFirstValue(arguments[2]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        if (o = parseInt(o),
                            o < 1 || o > 7 && o < 11 || o > 17)
                            return formula.error.nm;
                        o = t[o]
                    }
                    var s = [];
                    if (arguments.length == 4 && (s = funcMethods.getCellrangeDate(arguments[3]),
                        isErrorValue(s)))
                        return s;
                    for (var e = 0; e < s.length; e++)
                        if (!(0,
                            j.default)(s[e]).isValid())
                            return formula.error.v;
                    for (var u = 0; u < a;) {
                        l = (0,
                            j.default)(l).add(1, "days");
                        var d = (0,
                            j.default)(l).weekday();
                        if (typeOf(o)) {
                            if (d === o[0] || d === o[1])
                                continue
                        } else if (d == 0 && (d = 7),
                            o.charAt(d - 1) == "0")
                            continue;
                        for (var f = 0; f < s.length; f++)
                            if ((0,
                                j.default)(l).diff((0,
                                    j.default)(s[f]), "days") === 0) {
                                u--;
                                break
                            }
                        u++
                    }
                    return (0,
                        j.default)(l).format("YYYY-MM-DD")
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            YEAR: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = formula.convertNumberToDateTime(funcMethods.getCellDate(arguments[0]));
                    return isErrorValue(t) ? t : (0,
                        j.default)(t).isValid() ? (0,
                            j.default)(t).year() : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            YEARFRAC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = 0;
                    if (arguments.length == 3) {
                        if (a = funcMethods.getFirstValue(arguments[2]),
                            isErrorValue(a))
                            return a;
                        if (!isRealNumber(a))
                            return formula.error.v;
                        a = parseInt(a)
                    }
                    if (a < 0 || a > 4)
                        return formula.error.nm;
                    var o = (0,
                        j.default)(t).date(), s = (0,
                            j.default)(t).month() + 1, u = (0,
                                j.default)(t).year(), d = (0,
                                    j.default)(l).date(), f = (0,
                                        j.default)(l).month() + 1, m = (0,
                                            j.default)(l).year(), g;
                    switch (a) {
                        case 0:
                            o === 31 && d === 31 ? (o = 30,
                                d = 30) : o === 31 ? o = 30 : o === 30 && d === 31 && (d = 30),
                                g = (d + f * 30 + m * 360 - (o + s * 30 + u * 360)) / 360;
                            break;
                        case 1:
                            var y = 365;
                            if (u === m || u + 1 === m && (s > f || s === f && o >= d))
                                return (u === m && funcMethods.isLeapYear(u) || funcMethods.feb29Between(t, l) || f === 1 && d === 29) && (y = 366),
                                    (0,
                                        j.default)(l).diff((0,
                                            j.default)(t), "days") / y;
                            var v = m - u + 1
                                , k = ((0,
                                    j.default)().set({
                                        year: m + 1,
                                        month: 0,
                                        date: 1
                                    }) - (0,
                                        j.default)().set({
                                            year: u,
                                            month: 0,
                                            date: 1
                                        })) / 1e3 / 60 / 60 / 24
                                , b = k / v;
                            g = (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days") / b;
                            break;
                        case 2:
                            g = (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days") / 360;
                            break;
                        case 3:
                            g = (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days") / 365;
                            break;
                        case 4:
                            g = (d + f * 30 + m * 360 - (o + s * 30 + u * 360)) / 360;
                            break
                    }
                    return g
                } catch (x) {
                    var w = x;
                    return w = formula.errorInfo(w),
                        [formula.error.v, w]
                }
            },
            TODAY_: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    return (0,
                        j.default)().format("YYYY-MM-DD")
                } catch (l) {
                    var t = l;
                    return t = formula.errorInfo(t),
                        [formula.error.v, t]
                }
            },
            TODAY: function () {
                // Expect exactly 0 arguments
                if (arguments.length < this.m[0] || arguments.length > this.m[1]) {
                    return formula.error.na;
                }

                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0]) return formula.error.v;
                }

                try {
                    // Compute today at local date but use UTC math to avoid TZ/DST drift
                    const now = new Date();
                    const y = now.getFullYear();
                    const m = now.getMonth();   // 0-11
                    const d = now.getDate();    // 1-31

                    // UTC midnight for today
                    const todayUTC = Date.UTC(y, m, d);

                    // Excel 1900 system baseline for DATE -> SERIAL should be 1899-12-31 (day 0)
                    const baseUTC = Date.UTC(1899, 11, 31);

                    // Whole days since 1899-12-31
                    let serial = Math.floor((todayUTC - baseUTC) / 86400000);

                    // Apply Excel's leap-year bug: for dates >= 1900-03-01, bump by +1
                    // 1900-03-01 compared to base:
                    // Days between 1899-12-31 and 1900-03-01 = 60 (Excel says 61 because of the bug)
                    // So when serial >= 60 (i.e., date >= 1900-03-01), add 1
                    if (serial >= 60) serial += 1;

                    return serial;
                } catch (l) {
                    var t = l;
                    t = formula.errorInfo(t);
                    return [formula.error.v, t];
                }
            },
            MONTH: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    return isErrorValue(t) ? t : (0,
                        j.default)(t).isValid() ? (0,
                            j.default)(t).month() + 1 : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            EFFECT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseInt(l),
                        t <= 0 || l < 1 ? formula.error.nm : Math.pow(1 + t / l, l) - 1) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            DOLLAR: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = 2;
                    if (arguments.length == 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    l > 9 && (l = 9);
                    for (var a = "0.", e = 1; e <= l; e++)
                        a += "0";
                    var o = t > 0 ? 1 : -1;
                    return o * Math.floor(Math.abs(t) * Math.pow(10, l)) / Math.pow(10, l)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            DOLLARDE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    if (l = parseInt(l),
                        l < 0)
                        return formula.error.nm;
                    if (l == 0)
                        return formula.error.d;
                    var a = parseInt(t, 10);
                    a += t % 1 * Math.pow(10, Math.ceil(Math.log(l) / Math.LN10)) / l;
                    var o = Math.pow(10, Math.ceil(Math.log(l) / Math.LN2) + 1);
                    return a = Math.round(a * o) / o,
                        a
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            DOLLARFR: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    if (l = parseInt(l),
                        l < 0)
                        return formula.error.nm;
                    if (l == 0)
                        return formula.error.d;
                    var a = parseInt(t, 10);
                    return a += t % 1 * Math.pow(10, -Math.ceil(Math.log(l) / Math.LN10)) * l,
                        a
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            DB: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseInt(o);
                    var s = 12;
                    if (arguments.length == 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseInt(s)
                    }
                    if (t < 0 || l < 0 || a < 0 || o < 0)
                        return formula.error.nm;
                    if (s < 1 || s > 12)
                        return formula.error.nm;
                    if (o > a)
                        return formula.error.nm;
                    if (l >= t)
                        return 0;
                    for (var u = (1 - Math.pow(l / t, 1 / a)).toFixed(3), d = t * u * s / 12, f = d, m = 0, g = o === a ? a - 1 : o, e = 2; e <= g; e++)
                        m = (t - f) * u,
                            f += m;
                    if (o === 1)
                        var y = d;
                    else if (o === a)
                        var y = (t - f) * u;
                    else
                        var y = m;
                    return y
                } catch (k) {
                    var v = k;
                    return v = formula.errorInfo(v),
                        [formula.error.v, v]
                }
            },
            DDB: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseInt(o);
                    var s = 2;
                    if (arguments.length == 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s)
                    }
                    if (t < 0 || l < 0 || a < 0 || o < 0 || s <= 0)
                        return formula.error.nm;
                    if (o > a)
                        return formula.error.nm;
                    if (l >= t)
                        return 0;
                    for (var u = 0, d = 0, e = 1; e <= o; e++)
                        d = Math.min((t - u) * (s / a), t - l - u),
                            u += d;
                    return d
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            RATE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = 0;
                    if (arguments.length >= 4) {
                        if (o = funcMethods.getFirstValue(arguments[3]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseFloat(o)
                    }
                    var s = 0;
                    if (arguments.length >= 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s)
                    }
                    var u = .1;
                    if (arguments.length == 6) {
                        if (u = funcMethods.getFirstValue(arguments[5]),
                            isErrorValue(u))
                            return u;
                        if (!isRealNumber(u))
                            return formula.error.v;
                        u = parseFloat(u)
                    }
                    if (s != 0 && s != 1)
                        return formula.error.nm;
                    for (var d = 1e-6, f = 100, m = 0, g = !1, y = u; m < f && !g;) {
                        var v = Math.pow(y + 1, t)
                            , k = Math.pow(y + 1, t - 1)
                            , b = o + v * a + l * (v - 1) * (y * s + 1) / y
                            , w = t * k * a - l * (v - 1) * (y * s + 1) / Math.pow(y, 2)
                            , x = t * l * k * (y * s + 1) / y + l * (v - 1) * s / y
                            , C = y - b / (w + x);
                        Math.abs(C - y) < d && (g = !0),
                            m++,
                            y = C
                    }
                    return g ? y : formula.error.nm
                } catch (_) {
                    var S = _;
                    return S = formula.errorInfo(S),
                        [formula.error.v, S]
                }
            },
            CUMPRINC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseInt(o);
                    var s = funcMethods.getFirstValue(arguments[4]);
                    if (isErrorValue(s))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    s = parseInt(s);
                    var u = funcMethods.getFirstValue(arguments[5]);
                    if (isErrorValue(u))
                        return u;
                    if (!isRealNumber(u))
                        return formula.error.v;
                    if (u = parseFloat(u),
                        t <= 0 || l <= 0 || a <= 0)
                        return formula.error.nm;
                    if (o < 1 || s < 1 || o > s)
                        return formula.error.nm;
                    if (u != 0 && u != 1)
                        return formula.error.nm;
                    var d = window.luckysheet_function.PMT.f(t, l, a, 0, u)
                        , f = 0;
                    o === 1 && (u === 0 ? f = d + a * t : f = d,
                        o++);
                    for (var e = o; e <= s; e++)
                        u > 0 ? f += d - (window.luckysheet_function.FV.f(t, e - 2, d, a, 1) - d) * t : f += d - window.luckysheet_function.FV.f(t, e - 1, d, a, 0) * t;
                    return f
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            COUPNUM: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseInt(a);
                    var o = 0;
                    if (arguments.length == 4) {
                        var o = funcMethods.getFirstValue(arguments[3]);
                        if (isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseInt(o)
                    }
                    if (a != 1 && a != 2 && a != 4)
                        return formula.error.nm;
                    if (o < 0 || o > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    var s = (0,
                        j.default)(t).date(), u = (0,
                            j.default)(t).month() + 1, d = (0,
                                j.default)(t).year(), f = (0,
                                    j.default)(l).date(), m = (0,
                                        j.default)(l).month() + 1, g = (0,
                                            j.default)(l).year(), y;
                    switch (o) {
                        case 0:
                            s === 31 && f === 31 ? (s = 30,
                                f = 30) : s === 31 ? s = 30 : s === 30 && f === 31 && (f = 30),
                                y = (f + m * 30 + g * 360 - (s + u * 30 + d * 360)) / (360 / a);
                            break;
                        case 1:
                            var v = 365;
                            if (d === g || d + 1 === g && (u > m || u === m && s >= f))
                                return (d === g && funcMethods.isLeapYear(d) || funcMethods.feb29Between(t, l) || m === 1 && f === 29) && (v = 366),
                                    (0,
                                        j.default)(l).diff((0,
                                            j.default)(t), "days") / (v / a);
                            var k = g - d + 1
                                , b = ((0,
                                    j.default)().set({
                                        year: g + 1,
                                        month: 0,
                                        date: 1
                                    }) - (0,
                                        j.default)().set({
                                            year: d,
                                            month: 0,
                                            date: 1
                                        })) / 1e3 / 60 / 60 / 24
                                , w = b / k;
                            y = (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days") / (w / a);
                            break;
                        case 2:
                            y = (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days") / (360 / a);
                            break;
                        case 3:
                            y = (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days") / (365 / a);
                            break;
                        case 4:
                            y = (f + m * 30 + g * 360 - (s + u * 30 + d * 360)) / (360 / a);
                            break
                    }
                    return Math.round(y)
                } catch (C) {
                    var x = C;
                    return x = formula.errorInfo(x),
                        [formula.error.v, x]
                }
            },
            SYD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    return isErrorValue(o) ? o : isRealNumber(o) ? (o = parseInt(o),
                        a == 0 ? formula.error.nm : o < 1 || o > a ? formula.error.nm : (t - l) * (a - o + 1) * 2 / (a * (a + 1))) : formula.error.v
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            TBILLEQ: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    return isErrorValue(a) ? a : isRealNumber(a) ? (a = parseFloat(a),
                        a <= 0 ? formula.error.nm : (0,
                            j.default)(t) - (0,
                                j.default)(l) > 0 ? formula.error.nm : (0,
                                    j.default)(l) - (0,
                                        j.default)(t) > 365 * 24 * 60 * 60 * 1e3 ? formula.error.nm : 365 * a / (360 - a * (0,
                                            j.default)(l).diff((0,
                                                j.default)(t), "days"))) : formula.error.v
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            TBILLYIELD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    return isErrorValue(a) ? a : isRealNumber(a) ? (a = parseFloat(a),
                        a <= 0 ? formula.error.nm : (0,
                            j.default)(t) - (0,
                                j.default)(l) >= 0 ? formula.error.nm : (0,
                                    j.default)(l) - (0,
                                        j.default)(t) > 365 * 24 * 60 * 60 * 1e3 ? formula.error.nm : (100 - a) / a * (360 / (0,
                                            j.default)(l).diff((0,
                                                j.default)(t), "days"))) : formula.error.v
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            TBILLPRICE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    return isErrorValue(a) ? a : isRealNumber(a) ? (a = parseFloat(a),
                        a <= 0 ? formula.error.nm : (0,
                            j.default)(t) - (0,
                                j.default)(l) > 0 ? formula.error.nm : (0,
                                    j.default)(l) - (0,
                                        j.default)(t) > 365 * 24 * 60 * 60 * 1e3 ? formula.error.nm : 100 * (1 - a * (0,
                                            j.default)(l).diff((0,
                                                j.default)(t), "days") / 360)) : formula.error.v
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            PV: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = 0;
                    if (arguments.length >= 4) {
                        if (o = funcMethods.getFirstValue(arguments[3]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseFloat(o)
                    }
                    var s = 0;
                    if (arguments.length >= 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s)
                    }
                    if (s != 0 && s != 1)
                        return formula.error.nm;
                    if (t === 0)
                        var u = -a * l - o;
                    else
                        var u = ((1 - Math.pow(1 + t, l)) / t * a * (1 + t * s) - o) / Math.pow(1 + t, l);
                    return u
                } catch (f) {
                    var d = f;
                    return d = formula.errorInfo(d),
                        [formula.error.v, d]
                }
            },
            ACCRINT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getCellDate(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!(0,
                        j.default)(a).isValid())
                        return formula.error.v;
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseFloat(o);
                    var s = funcMethods.getFirstValue(arguments[4]);
                    if (isErrorValue(s))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    s = parseFloat(s);
                    var u = funcMethods.getFirstValue(arguments[5]);
                    if (isErrorValue(u))
                        return u;
                    if (!isRealNumber(u))
                        return formula.error.v;
                    u = parseInt(u);
                    var d = 0;
                    if (arguments.length >= 7) {
                        if (d = funcMethods.getFirstValue(arguments[6]),
                            isErrorValue(d))
                            return d;
                        if (!isRealNumber(d))
                            return formula.error.v;
                        d = parseInt(d)
                    }
                    var f = !0;
                    if (arguments.length == 8 && (f = funcMethods.getCellBoolen(arguments[7]),
                        isErrorValue(f)))
                        return f;
                    if (o <= 0 || s <= 0)
                        return formula.error.nm;
                    if (u != 1 && u != 2 && u != 4)
                        return formula.error.nm;
                    if (d < 0 || d > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(a) >= 0)
                        return formula.error.nm;
                    var m;
                    if ((0,
                        j.default)(a) - (0,
                            j.default)(l) >= 0 && !f) {
                        var g = (0,
                            j.default)(l).date()
                            , y = (0,
                                j.default)(l).month() + 1
                            , v = (0,
                                j.default)(l).year()
                            , k = (0,
                                j.default)(a).date()
                            , b = (0,
                                j.default)(a).month() + 1
                            , w = (0,
                                j.default)(a).year();
                        switch (d) {
                            case 0:
                                g === 31 && k === 31 ? (g = 30,
                                    k = 30) : g === 31 ? g = 30 : g === 30 && k === 31 && (k = 30),
                                    m = (k + b * 30 + w * 360 - (g + y * 30 + v * 360)) / 360;
                                break;
                            case 1:
                                var x = 365;
                                if (v === w || v + 1 === w && (y > b || y === b && g >= k))
                                    return (v === w && funcMethods.isLeapYear(v) || funcMethods.feb29Between(l, a) || b === 1 && k === 29) && (x = 366),
                                        (0,
                                            j.default)(a).diff((0,
                                                j.default)(l), "days") / x;
                                var C = w - v + 1
                                    , S = ((0,
                                        j.default)().set({
                                            year: w + 1,
                                            month: 0,
                                            date: 1
                                        }) - (0,
                                            j.default)().set({
                                                year: v,
                                                month: 0,
                                                date: 1
                                            })) / 1e3 / 60 / 60 / 24
                                    , _ = S / C;
                                m = (0,
                                    j.default)(a).diff((0,
                                        j.default)(l), "days") / _;
                                break;
                            case 2:
                                m = (0,
                                    j.default)(a).diff((0,
                                        j.default)(l), "days") / 360;
                                break;
                            case 3:
                                m = (0,
                                    j.default)(a).diff((0,
                                        j.default)(l), "days") / 365;
                                break;
                            case 4:
                                m = (k + b * 30 + w * 360 - (g + y * 30 + v * 360)) / 360;
                                break
                        }
                    } else {
                        var g = (0,
                            j.default)(t).date()
                            , y = (0,
                                j.default)(t).month() + 1
                            , v = (0,
                                j.default)(t).year()
                            , k = (0,
                                j.default)(a).date()
                            , b = (0,
                                j.default)(a).month() + 1
                            , w = (0,
                                j.default)(a).year();
                        switch (d) {
                            case 0:
                                g === 31 && k === 31 ? (g = 30,
                                    k = 30) : g === 31 ? g = 30 : g === 30 && k === 31 && (k = 30),
                                    m = (k + b * 30 + w * 360 - (g + y * 30 + v * 360)) / 360;
                                break;
                            case 1:
                                var x = 365;
                                if (v === w || v + 1 === w && (y > b || y === b && g >= k))
                                    return (v === w && funcMethods.isLeapYear(v) || funcMethods.feb29Between(t, a) || b === 1 && k === 29) && (x = 366),
                                        (0,
                                            j.default)(a).diff((0,
                                                j.default)(t), "days") / x;
                                var C = w - v + 1
                                    , S = ((0,
                                        j.default)().set({
                                            year: w + 1,
                                            month: 0,
                                            date: 1
                                        }) - (0,
                                            j.default)().set({
                                                year: v,
                                                month: 0,
                                                date: 1
                                            })) / 1e3 / 60 / 60 / 24
                                    , _ = S / C;
                                m = (0,
                                    j.default)(a).diff((0,
                                        j.default)(t), "days") / _;
                                break;
                            case 2:
                                m = (0,
                                    j.default)(a).diff((0,
                                        j.default)(t), "days") / 360;
                                break;
                            case 3:
                                m = (0,
                                    j.default)(a).diff((0,
                                        j.default)(t), "days") / 365;
                                break;
                            case 4:
                                m = (k + b * 30 + w * 360 - (g + y * 30 + v * 360)) / 360;
                                break
                        }
                    }
                    return s * o * m
                } catch (A) {
                    var T = A;
                    return T = formula.errorInfo(T),
                        [formula.error.v, T]
                }
            },
            ACCRINTM: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseFloat(o);
                    var s = 0;
                    if (arguments.length == 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseInt(s)
                    }
                    if (a <= 0 || o <= 0)
                        return formula.error.nm;
                    if (s < 0 || s > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    var u = (0,
                        j.default)(t).date(), d = (0,
                            j.default)(t).month() + 1, f = (0,
                                j.default)(t).year(), m = (0,
                                    j.default)(l).date(), g = (0,
                                        j.default)(l).month() + 1, y = (0,
                                            j.default)(l).year(), v;
                    switch (s) {
                        case 0:
                            u === 31 && m === 31 ? (u = 30,
                                m = 30) : u === 31 ? u = 30 : u === 30 && m === 31 && (m = 30),
                                v = (m + g * 30 + y * 360 - (u + d * 30 + f * 360)) / 360;
                            break;
                        case 1:
                            var k = 365;
                            if (f === y || f + 1 === y && (d > g || d === g && u >= m))
                                return (f === y && funcMethods.isLeapYear(f) || funcMethods.feb29Between(t, l) || g === 1 && m === 29) && (k = 366),
                                    (0,
                                        j.default)(l).diff((0,
                                            j.default)(t), "days") / k;
                            var b = y - f + 1
                                , w = ((0,
                                    j.default)().set({
                                        year: y + 1,
                                        month: 0,
                                        date: 1
                                    }) - (0,
                                        j.default)().set({
                                            year: f,
                                            month: 0,
                                            date: 1
                                        })) / 1e3 / 60 / 60 / 24
                                , x = w / b;
                            v = (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days") / x;
                            break;
                        case 2:
                            v = (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days") / 360;
                            break;
                        case 3:
                            v = (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days") / 365;
                            break;
                        case 4:
                            v = (m + g * 30 + y * 360 - (u + d * 30 + f * 360)) / 360;
                            break
                    }
                    return o * a * v
                } catch (S) {
                    var C = S;
                    return C = formula.errorInfo(C),
                        [formula.error.v, C]
                }
            },
            COUPDAYBS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseInt(a);
                    var o = 0;
                    if (arguments.length == 4) {
                        if (o = funcMethods.getFirstValue(arguments[3]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseInt(o)
                    }
                    if (a != 1 && a != 2 && a != 4)
                        return formula.error.nm;
                    if (o < 0 || o > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    for (var s, u = Math.ceil((0,
                        j.default)(l).diff((0,
                            j.default)(t), "months") / (12 / a)) + 1, e = 1; e <= u; e++) {
                        var d = (0,
                            j.default)(l).subtract(12 / a * e, "months");
                        if (d <= (0,
                            j.default)(t)) {
                            s = d;
                            break
                        }
                    }
                    var f;
                    switch (o) {
                        case 0:
                            var m = (0,
                                j.default)(s).date()
                                , g = (0,
                                    j.default)(s).month() + 1
                                , y = (0,
                                    j.default)(s).year()
                                , v = (0,
                                    j.default)(t).date()
                                , k = (0,
                                    j.default)(t).month() + 1
                                , b = (0,
                                    j.default)(t).year();
                            m === 31 && v === 31 ? (m = 30,
                                v = 30) : m === 31 ? m = 30 : m === 30 && v === 31 && (v = 30),
                                f = v + k * 30 + b * 360 - (m + g * 30 + y * 360);
                            break;
                        case 1:
                        case 2:
                        case 3:
                            f = (0,
                                j.default)(t).diff((0,
                                    j.default)(s), "days");
                            break;
                        case 4:
                            var m = (0,
                                j.default)(s).date()
                                , g = (0,
                                    j.default)(s).month() + 1
                                , y = (0,
                                    j.default)(s).year()
                                , v = (0,
                                    j.default)(t).date()
                                , k = (0,
                                    j.default)(t).month() + 1
                                , b = (0,
                                    j.default)(t).year();
                            f = v + k * 30 + b * 360 - (m + g * 30 + y * 360);
                            break
                    }
                    return f
                } catch (x) {
                    var w = x;
                    return w = formula.errorInfo(w),
                        [formula.error.v, w]
                }
            },
            COUPDAYS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseInt(a);
                    var o = 0;
                    if (arguments.length == 4) {
                        if (o = funcMethods.getFirstValue(arguments[3]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseInt(o)
                    }
                    if (a != 1 && a != 2 && a != 4)
                        return formula.error.nm;
                    if (o < 0 || o > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    var s;
                    switch (o) {
                        case 0:
                            s = 360 / a;
                            break;
                        case 1:
                            for (var u = Math.ceil((0,
                                j.default)(l).diff((0,
                                    j.default)(t), "months") / (12 / a)) + 1, e = 1; e <= u; e++) {
                                var d = (0,
                                    j.default)(l).subtract(12 / a * e, "months");
                                if (d <= (0,
                                    j.default)(t)) {
                                    var f = (0,
                                        j.default)(l).subtract(12 / a * (e - 1), "months");
                                    s = (0,
                                        j.default)(f).diff((0,
                                            j.default)(d), "days");
                                    break
                                }
                            }
                            break;
                        case 2:
                            s = 360 / a;
                            break;
                        case 3:
                            s = 365 / a;
                            break;
                        case 4:
                            s = 360 / a;
                            break
                    }
                    return s
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            COUPDAYSNC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseInt(a);
                    var o = 0;
                    if (arguments.length == 4) {
                        if (o = funcMethods.getFirstValue(arguments[3]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseInt(o)
                    }
                    if (a != 1 && a != 2 && a != 4)
                        return formula.error.nm;
                    if (o < 0 || o > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    for (var s, u = Math.ceil((0,
                        j.default)(l).diff((0,
                            j.default)(t), "months") / (12 / a)) + 1, e = 1; e <= u; e++) {
                        var d = (0,
                            j.default)(l).subtract(12 / a * e, "months");
                        if (d <= (0,
                            j.default)(t)) {
                            s = (0,
                                j.default)(l).subtract(12 / a * (e - 1), "months");
                            break
                        }
                    }
                    var f;
                    switch (o) {
                        case 0:
                            var m = (0,
                                j.default)(t).date()
                                , g = (0,
                                    j.default)(t).month() + 1
                                , y = (0,
                                    j.default)(t).year()
                                , v = (0,
                                    j.default)(s).date()
                                , k = (0,
                                    j.default)(s).month() + 1
                                , b = (0,
                                    j.default)(s).year();
                            m === 31 && v === 31 ? (m = 30,
                                v = 30) : m === 31 ? m = 30 : m === 30 && v === 31 && (v = 30),
                                f = v + k * 30 + b * 360 - (m + g * 30 + y * 360);
                            break;
                        case 1:
                        case 2:
                        case 3:
                            f = (0,
                                j.default)(s).diff((0,
                                    j.default)(t), "days");
                            break;
                        case 4:
                            var m = (0,
                                j.default)(t).date()
                                , g = (0,
                                    j.default)(t).month() + 1
                                , y = (0,
                                    j.default)(t).year()
                                , v = (0,
                                    j.default)(s).date()
                                , k = (0,
                                    j.default)(s).month() + 1
                                , b = (0,
                                    j.default)(s).year();
                            f = v + k * 30 + b * 360 - (m + g * 30 + y * 360);
                            break
                    }
                    return f
                } catch (x) {
                    var w = x;
                    return w = formula.errorInfo(w),
                        [formula.error.v, w]
                }
            },
            COUPNCD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseInt(a);
                    var o = 0;
                    if (arguments.length == 4) {
                        if (o = funcMethods.getFirstValue(arguments[3]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseInt(o)
                    }
                    if (a != 1 && a != 2 && a != 4)
                        return formula.error.nm;
                    if (o < 0 || o > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    for (var s, u = Math.ceil((0,
                        j.default)(l).diff((0,
                            j.default)(t), "months") / (12 / a)) + 1, e = 1; e <= u; e++) {
                        var d = (0,
                            j.default)(l).subtract(12 / a * e, "months");
                        if (d <= (0,
                            j.default)(t)) {
                            s = (0,
                                j.default)(l).subtract(12 / a * (e - 1), "months");
                            break
                        }
                    }
                    return (0,
                        j.default)(s).format("YYYY-MM-DD")
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            COUPPCD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseInt(a);
                    var o = 0;
                    if (arguments.length == 4) {
                        if (o = funcMethods.getFirstValue(arguments[3]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseInt(o)
                    }
                    if (a != 1 && a != 2 && a != 4)
                        return formula.error.nm;
                    if (o < 0 || o > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    for (var s, u = Math.ceil((0,
                        j.default)(l).diff((0,
                            j.default)(t), "months") / (12 / a)) + 1, e = 1; e <= u; e++) {
                        var d = (0,
                            j.default)(l).subtract(12 / a * e, "months");
                        if (d <= (0,
                            j.default)(t)) {
                            s = d;
                            break
                        }
                    }
                    return (0,
                        j.default)(s).format("YYYY-MM-DD")
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            FV: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = 0;
                    if (arguments.length >= 4) {
                        if (o = funcMethods.getFirstValue(arguments[3]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseFloat(o)
                    }
                    var s = 0;
                    if (arguments.length >= 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s)
                    }
                    if (s != 0 && s != 1)
                        return formula.error.nm;
                    var u;
                    if (t === 0)
                        u = o + a * l;
                    else {
                        var d = Math.pow(1 + t, l);
                        s === 1 ? u = o * d + a * (1 + t) * (d - 1) / t : u = o * d + a * (d - 1) / t
                    }
                    return -u
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            FVSCHEDULE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = arguments[1]
                        , a = [];
                    if (typeOf(l) == "array") {
                        if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                            return formula.error.v;
                        a = a.concat(funcMethods.getDataArr(l, !1))
                    } else
                        typeOf(l) == "object" && l.startCell != null ? a = a.concat(funcMethods.getCellDataArr(l, "number", !1)) : a.push(l);
                    for (var o = [], e = 0; e < a.length; e++) {
                        var s = a[e];
                        if (!isRealNumber(s))
                            return formula.error.v;
                        o.push(parseFloat(s))
                    }
                    for (var u = o.length, d = t, e = 0; e < u; e++)
                        d *= 1 + o[e];
                    return d
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            YIELD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseFloat(o);
                    var s = funcMethods.getFirstValue(arguments[4]);
                    if (isErrorValue(s))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    s = parseFloat(s);
                    var u = funcMethods.getFirstValue(arguments[5]);
                    if (isErrorValue(u))
                        return u;
                    if (!isRealNumber(u))
                        return formula.error.v;
                    u = parseInt(u);
                    var d = 0;
                    if (arguments.length == 7) {
                        if (d = funcMethods.getFirstValue(arguments[6]),
                            isErrorValue(d))
                            return d;
                        if (!isRealNumber(d))
                            return formula.error.v;
                        d = parseInt(d)
                    }
                    if (a < 0)
                        return formula.error.nm;
                    if (o <= 0 || s <= 0)
                        return formula.error.nm;
                    if (u != 1 && u != 2 && u != 4)
                        return formula.error.nm;
                    if (d < 0 || d > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    var f = window.luckysheet_function.COUPNUM.f(t, l, u, d);
                    if (f > 1) {
                        for (var m = 1, g = 0, y = m, e = 1; e <= 100; e++) {
                            var v = window.luckysheet_function.PRICE.f(t, l, a, y, s, u, d);
                            if (Math.abs(v - o) < 1e-6)
                                break;
                            v > o ? g = y : m = y,
                                y = (m + g) / 2
                        }
                        var k = y
                    } else
                        var b = window.luckysheet_function.COUPDAYSNC.f(t, l, u, d)
                            , w = window.luckysheet_function.COUPDAYS.f(t, l, u, d)
                            , x = window.luckysheet_function.COUPDAYBS.f(t, l, u, d)
                            , C = s / 100 + a / u
                            , S = o / 100 + x / w * (a / u)
                            , _ = u * w / b
                            , k = (C - S) / S * _;
                    return k
                } catch (A) {
                    var T = A;
                    return T = formula.errorInfo(T),
                        [formula.error.v, T]
                }
            },
            YIELDDISC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseFloat(o);
                    var s = 0;
                    if (arguments.length == 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseInt(s)
                    }
                    if (a <= 0 || o <= 0)
                        return formula.error.nm;
                    if (s < 0 || s > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    var u = window.luckysheet_function.YEARFRAC.f(t, l, s);
                    return (o / a - 1) / u
                } catch (f) {
                    var d = f;
                    return d = formula.errorInfo(d),
                        [formula.error.v, d]
                }
            },
            NOMINAL: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseInt(l),
                        t <= 0 || l < 1 ? formula.error.nm : (Math.pow(t + 1, 1 / l) - 1) * l) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            XIRR: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !1))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "number", !1)) : l.push(t);
                    for (var a = [], e = 0; e < l.length; e++) {
                        var o = l[e];
                        if (!isRealNumber(o))
                            return formula.error.v;
                        a.push(parseFloat(o))
                    }
                    var s = funcMethods.getCellrangeDate(arguments[1]);
                    if (isErrorValue(s))
                        return s;
                    for (var e = 0; e < s.length; e++)
                        if (!(0,
                            j.default)(s[e]).isValid())
                            return formula.error.v;
                    var u = .1;
                    if (arguments.length == 3) {
                        if (u = funcMethods.getFirstValue(arguments[2]),
                            isErrorValue(u))
                            return u;
                        if (!isRealNumber(u))
                            return formula.error.v;
                        u = parseFloat(u)
                    }
                    for (var d = !1, f = !1, e = 0; e < a.length && (a[e] > 0 && (d = !0),
                        a[e] < 0 && (f = !0),
                        !(d && f)); e++)
                        ;
                    if (!d || !f)
                        return formula.error.nm;
                    if (a.length != s.length)
                        return formula.error.nm;
                    var m = function (S, _, T) {
                        for (var A = T + 1, R = S[0], I = 1; I < S.length; I++)
                            R += S[I] / Math.pow(A, window.luckysheet_function.DAYS.f(_[I], _[0]) / 365);
                        return R
                    }, g = function (S, _, T) {
                        for (var A = T + 1, R = 0, I = 1; I < S.length; I++) {
                            var F = window.luckysheet_function.DAYS.f(_[I], _[0]) / 365;
                            R -= F * S[I] / Math.pow(A, F + 1)
                        }
                        return R
                    }, y = u, v = 1e-10, k, b, w, x = !0;
                    do
                        w = m(a, s, y),
                            k = y - w / g(a, s, y),
                            b = Math.abs(k - y),
                            y = k,
                            x = b > v && Math.abs(w) > v;
                    while (x);
                    return y
                } catch (S) {
                    var C = S;
                    return C = formula.errorInfo(C),
                        [formula.error.v, C]
                }
            },
            MIRR: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !1))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "number", !1)) : l.push(t);
                    for (var a = [], e = 0; e < l.length; e++) {
                        var o = l[e];
                        if (!isRealNumber(o))
                            return formula.error.v;
                        a.push(parseFloat(o))
                    }
                    var s = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(s))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    s = parseFloat(s);
                    var u = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(u))
                        return u;
                    if (!isRealNumber(u))
                        return formula.error.v;
                    u = parseFloat(u);
                    for (var d = a.length, f = [], m = [], e = 0; e < d; e++)
                        a[e] < 0 ? f.push(a[e]) : m.push(a[e]);
                    if (f.length == 0 || m.length == 0)
                        return formula.error.d;
                    var g = -window.luckysheet_function.NPV.f(u, m) * Math.pow(1 + u, d - 1)
                        , y = window.luckysheet_function.NPV.f(s, f) * (1 + s);
                    return Math.pow(g / y, 1 / (d - 1)) - 1
                } catch (k) {
                    var v = k;
                    return v = formula.errorInfo(v),
                        [formula.error.v, v]
                }
            },
            IRR: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !1))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "number", !0)) : l.push(t);
                    for (var a = [], e = 0; e < l.length; e++) {
                        var o = l[e];
                        if (!isRealNumber(o))
                            return formula.error.v;
                        a.push(parseFloat(o))
                    }
                    var s = .1;
                    if (arguments.length == 2) {
                        if (s = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s)
                    }
                    for (var u = [], d = !1, f = !1, e = 0; e < l.length; e++)
                        u[e] = e === 0 ? 0 : u[e - 1] + 365,
                            l[e] > 0 && (d = !0),
                            l[e] < 0 && (f = !0);
                    if (!d || !f)
                        return formula.error.nm;
                    var m = function (S, _, T) {
                        for (var A = T + 1, R = S[0], I = 1; I < S.length; I++)
                            R += S[I] / Math.pow(A, (_[I] - _[0]) / 365);
                        return R
                    }, g = function (S, _, T) {
                        for (var A = T + 1, R = 0, I = 1; I < S.length; I++) {
                            var F = (_[I] - _[0]) / 365;
                            R -= F * S[I] / Math.pow(A, F + 1)
                        }
                        return R
                    }, y = s, v = 1e-10, k, b, w, x = !0;
                    do
                        w = m(a, u, y),
                            k = y - w / g(a, u, y),
                            b = Math.abs(k - y),
                            y = k,
                            x = b > v && Math.abs(w) > v;
                    while (x);
                    return y
                } catch (S) {
                    var C = S;
                    return C = formula.errorInfo(C),
                        [formula.error.v, C]
                }
            },
            NPV: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    for (var l = [], e = 1; e < arguments.length; e++) {
                        var a = arguments[e];
                        if (typeOf(a) == "array") {
                            if (typeOf(a[0]) == "array" && !funcMethods.isDyadicArr(a))
                                return formula.error.v;
                            l = l.concat(funcMethods.getDataArr(a, !0))
                        } else
                            typeOf(a) == "object" && a.startCell != null ? l = l.concat(funcMethods.getCellDataArr(a, "number", !0)) : l.push(a)
                    }
                    for (var o = [], e = 0; e < l.length; e++) {
                        var s = l[e];
                        isRealNumber(s) && o.push(parseFloat(s))
                    }
                    var u = 0;
                    if (o.length > 0)
                        for (var e = 0; e < o.length; e++)
                            u += o[e] / Math.pow(1 + t, e + 1);
                    return u
                } catch (f) {
                    var d = f;
                    return d = formula.errorInfo(d),
                        [formula.error.v, d]
                }
            },
            XNPV: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = arguments[1]
                        , a = [];
                    if (typeOf(l) == "array") {
                        if (typeOf(l[0]) == "array" && !funcMethods.isDyadicArr(l))
                            return formula.error.v;
                        a = a.concat(funcMethods.getDataArr(l, !1))
                    } else
                        typeOf(l) == "object" && l.startCell != null ? a = a.concat(funcMethods.getCellDataArr(l, "number", !1)) : a.push(l);
                    for (var o = [], e = 0; e < a.length; e++) {
                        var s = a[e];
                        if (!isRealNumber(s))
                            return formula.error.v;
                        o.push(parseFloat(s))
                    }
                    var u = funcMethods.getCellrangeDate(arguments[2]);
                    if (isErrorValue(u))
                        return u;
                    for (var e = 0; e < u.length; e++)
                        if (!(0,
                            j.default)(u[e]).isValid())
                            return formula.error.v;
                    if (o.length != u.length)
                        return formula.error.nm;
                    for (var d = 0, e = 0; e < o.length; e++)
                        d += o[e] / Math.pow(1 + t, window.luckysheet_function.DAYS.f(u[e], u[0]) / 365);
                    return d
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            CUMIPMT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseInt(o);
                    var s = funcMethods.getFirstValue(arguments[4]);
                    if (isErrorValue(s))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    s = parseInt(s);
                    var u = funcMethods.getFirstValue(arguments[5]);
                    if (isErrorValue(u))
                        return u;
                    if (!isRealNumber(u))
                        return formula.error.v;
                    if (u = parseFloat(u),
                        t <= 0 || l <= 0 || a <= 0)
                        return formula.error.nm;
                    if (o < 1 || s < 1 || o > s)
                        return formula.error.nm;
                    if (u != 0 && u != 1)
                        return formula.error.nm;
                    var d = window.luckysheet_function.PMT.f(t, l, a, 0, u)
                        , f = 0;
                    o === 1 && u === 0 && (f = -a,
                        o++);
                    for (var e = o; e <= s; e++)
                        u === 1 ? f += window.luckysheet_function.FV.f(t, e - 2, d, a, 1) - d : f += window.luckysheet_function.FV.f(t, e - 1, d, a, 0);
                    return f *= t,
                        f
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            PMT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = 0;
                    if (arguments.length >= 4) {
                        if (o = funcMethods.getFirstValue(arguments[3]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseFloat(o)
                    }
                    var s = 0;
                    if (arguments.length == 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s)
                    }
                    if (s != 0 && s != 1)
                        return formula.error.nm;
                    var u;
                    if (t === 0)
                        u = (a + o) / l;
                    else {
                        var d = Math.pow(1 + t, l);
                        s === 1 ? u = (o * t / (d - 1) + a * t / (1 - 1 / d)) / (1 + t) : u = o * t / (d - 1) + a * t / (1 - 1 / d)
                    }
                    return -u
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            IPMT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseFloat(o);
                    var s = 0;
                    if (arguments.length >= 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s)
                    }
                    var u = 0;
                    if (arguments.length >= 6) {
                        if (u = funcMethods.getFirstValue(arguments[5]),
                            isErrorValue(u))
                            return u;
                        if (!isRealNumber(u))
                            return formula.error.v;
                        u = parseFloat(u)
                    }
                    if (l < 1 || l > a)
                        return formula.error.nm;
                    if (u != 0 && u != 1)
                        return formula.error.nm;
                    var d = window.luckysheet_function.PMT.f(t, a, o, s, u), f;
                    l === 1 ? u === 1 ? f = 0 : f = -o : u === 1 ? f = window.luckysheet_function.FV.f(t, l - 2, d, o, 1) - d : f = window.luckysheet_function.FV.f(t, l - 1, d, o, 0);
                    var m = f * t;
                    return m
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            PPMT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseFloat(o);
                    var s = 0;
                    if (arguments.length >= 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s)
                    }
                    var u = 0;
                    if (arguments.length >= 6) {
                        if (u = funcMethods.getFirstValue(arguments[5]),
                            isErrorValue(u))
                            return u;
                        if (!isRealNumber(u))
                            return formula.error.v;
                        u = parseFloat(u)
                    }
                    if (l < 1 || l > a)
                        return formula.error.nm;
                    if (u != 0 && u != 1)
                        return formula.error.nm;
                    var d = window.luckysheet_function.PMT.f(t, a, o, s, u)
                        , f = window.luckysheet_function.IPMT.f(t, l, a, o, s, u);
                    return d - f
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            INTRATE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseFloat(o);
                    var s = 0;
                    if (arguments.length == 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseInt(s)
                    }
                    if (a <= 0 || o <= 0)
                        return formula.error.nm;
                    if (s < 0 || s > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    var u = (0,
                        j.default)(t).date(), d = (0,
                            j.default)(t).month() + 1, f = (0,
                                j.default)(t).year(), m = (0,
                                    j.default)(l).date(), g = (0,
                                        j.default)(l).month() + 1, y = (0,
                                            j.default)(l).year(), v;
                    switch (s) {
                        case 0:
                            u === 31 && m === 31 ? (u = 30,
                                m = 30) : u === 31 ? u = 30 : u === 30 && m === 31 && (m = 30),
                                v = 360 / (m + g * 30 + y * 360 - (u + d * 30 + f * 360));
                            break;
                        case 1:
                            var k = 365;
                            if (f === y || f + 1 === y && (d > g || d === g && u >= m))
                                return (f === y && funcMethods.isLeapYear(f) || funcMethods.feb29Between(t, l) || g === 1 && m === 29) && (k = 366),
                                    v = k / (0,
                                        j.default)(l).diff((0,
                                            j.default)(t), "days"),
                                    v = (o - a) / a * v,
                                    v;
                            var b = y - f + 1
                                , w = ((0,
                                    j.default)().set({
                                        year: y + 1,
                                        month: 0,
                                        date: 1
                                    }) - (0,
                                        j.default)().set({
                                            year: f,
                                            month: 0,
                                            date: 1
                                        })) / 1e3 / 60 / 60 / 24
                                , x = w / b;
                            v = x / (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days");
                            break;
                        case 2:
                            v = 360 / (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days");
                            break;
                        case 3:
                            v = 365 / (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days");
                            break;
                        case 4:
                            v = 360 / (m + g * 30 + y * 360 - (u + d * 30 + f * 360));
                            break
                    }
                    return v = (o - a) / a * v,
                        v
                } catch (S) {
                    var C = S;
                    return C = formula.errorInfo(C),
                        [formula.error.v, C]
                }
            },
            PRICE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseFloat(o);
                    var s = funcMethods.getFirstValue(arguments[4]);
                    if (isErrorValue(s))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    s = parseFloat(s);
                    var u = funcMethods.getFirstValue(arguments[5]);
                    if (isErrorValue(u))
                        return u;
                    if (!isRealNumber(u))
                        return formula.error.v;
                    u = parseInt(u);
                    var d = 0;
                    if (arguments.length == 7) {
                        if (d = funcMethods.getFirstValue(arguments[6]),
                            isErrorValue(d))
                            return d;
                        if (!isRealNumber(d))
                            return formula.error.v;
                        d = parseInt(d)
                    }
                    if (a < 0 || o < 0)
                        return formula.error.nm;
                    if (s <= 0)
                        return formula.error.nm;
                    if (u != 1 && u != 2 && u != 4)
                        return formula.error.nm;
                    if (d < 0 || d > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    var f = window.luckysheet_function.COUPDAYSNC.f(t, l, u, d)
                        , m = window.luckysheet_function.COUPDAYS.f(t, l, u, d)
                        , g = window.luckysheet_function.COUPDAYBS.f(t, l, u, d)
                        , y = window.luckysheet_function.COUPNUM.f(t, l, u, d);
                    if (y > 1) {
                        for (var v = s / Math.pow(1 + o / u, y - 1 + f / m), k = 0, e = 1; e <= y; e++)
                            k += 100 * a / u / Math.pow(1 + o / u, e - 1 + f / m);
                        var b = 100 * (a / u) * (g / m)
                            , w = v + k - b
                    } else
                        var x = m - g
                            , v = 100 * (a / u) + s
                            , k = o / u * (x / m) + 1
                            , b = 100 * (a / u) * (g / m)
                            , w = v / k - b;
                    return w
                } catch (S) {
                    var C = S;
                    return C = formula.errorInfo(C),
                        [formula.error.v, C]
                }
            },
            PRICEDISC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseFloat(o);
                    var s = 0;
                    if (arguments.length == 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseInt(s)
                    }
                    if (a <= 0 || o <= 0)
                        return formula.error.nm;
                    if (s < 0 || s > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    var u = (0,
                        j.default)(t).date(), d = (0,
                            j.default)(t).month() + 1, f = (0,
                                j.default)(t).year(), m = (0,
                                    j.default)(l).date(), g = (0,
                                        j.default)(l).month() + 1, y = (0,
                                            j.default)(l).year(), v;
                    switch (s) {
                        case 0:
                            u === 31 && m === 31 ? (u = 30,
                                m = 30) : u === 31 ? u = 30 : u === 30 && m === 31 && (m = 30),
                                v = (m + g * 30 + y * 360 - (u + d * 30 + f * 360)) / 360;
                            break;
                        case 1:
                            var k = 365;
                            if (f === y || f + 1 === y && (d > g || d === g && u >= m))
                                return (f === y && funcMethods.isLeapYear(f) || funcMethods.feb29Between(t, l) || g === 1 && m === 29) && (k = 366),
                                    v = (0,
                                        j.default)(l).diff((0,
                                            j.default)(t), "days") / k,
                                    v = o - a * o * v,
                                    v;
                            var b = y - f + 1
                                , w = ((0,
                                    j.default)().set({
                                        year: y + 1,
                                        month: 0,
                                        date: 1
                                    }) - (0,
                                        j.default)().set({
                                            year: f,
                                            month: 0,
                                            date: 1
                                        })) / 1e3 / 60 / 60 / 24
                                , x = w / b;
                            v = (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days") / x;
                            break;
                        case 2:
                            v = (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days") / 360;
                            break;
                        case 3:
                            v = (0,
                                j.default)(l).diff((0,
                                    j.default)(t), "days") / 365;
                            break;
                        case 4:
                            v = (m + g * 30 + y * 360 - (u + d * 30 + f * 360)) / 360;
                            break
                    }
                    return v = o - a * o * v,
                        v
                } catch (S) {
                    var C = S;
                    return C = formula.errorInfo(C),
                        [formula.error.v, C]
                }
            },
            PRICEMAT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getCellDate(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!(0,
                        j.default)(a).isValid())
                        return formula.error.v;
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseFloat(o);
                    var s = funcMethods.getFirstValue(arguments[4]);
                    if (isErrorValue(s))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    s = parseFloat(s);
                    var u = 0;
                    if (arguments.length == 6) {
                        if (u = funcMethods.getFirstValue(arguments[5]),
                            isErrorValue(u))
                            return u;
                        if (!isRealNumber(u))
                            return formula.error.v;
                        u = parseInt(u)
                    }
                    if (o < 0 || s < 0)
                        return formula.error.nm;
                    if (u < 0 || u > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    var d = (0,
                        j.default)(t).date(), f = (0,
                            j.default)(t).month() + 1, m = (0,
                                j.default)(t).year(), g = (0,
                                    j.default)(l).date(), y = (0,
                                        j.default)(l).month() + 1, v = (0,
                                            j.default)(l).year(), k = (0,
                                                j.default)(a).date(), b = (0,
                                                    j.default)(a).month() + 1, w = (0,
                                                        j.default)(a).year(), x;
                    switch (u) {
                        case 0:
                            d == 31 && (d = 30),
                                g == 31 && (g = 30),
                                k == 31 && (k = 30);
                            var C = 360
                                , S = g + y * 30 + v * 360 - (d + f * 30 + m * 360)
                                , _ = g + y * 30 + v * 360 - (k + b * 30 + w * 360)
                                , T = d + f * 30 + m * 360 - (k + b * 30 + w * 360);
                            break;
                        case 1:
                            var A = 365;
                            if (m === v || m + 1 === v && (f > y || f === y && d >= g)) {
                                (m === v && funcMethods.isLeapYear(m) || funcMethods.feb29Between(t, l) || y === 1 && g === 29) && (A = 366);
                                var C = A
                                    , S = (0,
                                        j.default)(l).diff((0,
                                            j.default)(t), "days")
                                    , _ = (0,
                                        j.default)(t).diff((0,
                                            j.default)(a), "days")
                                    , T = (0,
                                        j.default)(l).diff((0,
                                            j.default)(a), "days");
                                return x = (100 + _ / C * o * 100) / (1 + S / C * s) - T / C * o * 100,
                                    x
                            }
                            var R = v - m + 1
                                , I = ((0,
                                    j.default)().set({
                                        year: v + 1,
                                        month: 0,
                                        date: 1
                                    }) - (0,
                                        j.default)().set({
                                            year: m,
                                            month: 0,
                                            date: 1
                                        })) / 1e3 / 60 / 60 / 24
                                , F = I / R
                                , C = F
                                , S = (0,
                                    j.default)(l).diff((0,
                                        j.default)(t), "days")
                                , _ = (0,
                                    j.default)(t).diff((0,
                                        j.default)(a), "days")
                                , T = (0,
                                    j.default)(l).diff((0,
                                        j.default)(a), "days");
                            break;
                        case 2:
                            var C = 360
                                , S = (0,
                                    j.default)(l).diff((0,
                                        j.default)(t), "days")
                                , _ = (0,
                                    j.default)(t).diff((0,
                                        j.default)(a), "days")
                                , T = (0,
                                    j.default)(l).diff((0,
                                        j.default)(a), "days");
                            break;
                        case 3:
                            var C = 365
                                , S = (0,
                                    j.default)(l).diff((0,
                                        j.default)(t), "days")
                                , _ = (0,
                                    j.default)(t).diff((0,
                                        j.default)(a), "days")
                                , T = (0,
                                    j.default)(l).diff((0,
                                        j.default)(a), "days");
                            break;
                        case 4:
                            var C = 360
                                , S = g + y * 30 + v * 360 - (d + f * 30 + m * 360)
                                , _ = g + y * 30 + v * 360 - (k + b * 30 + w * 360)
                                , T = d + f * 30 + m * 360 - (k + b * 30 + w * 360);
                            break
                    }
                    return x = (100 + _ / C * o * 100) / (1 + S / C * s) - T / C * o * 100,
                        x
                } catch (D) {
                    var N = D;
                    return N = formula.errorInfo(N),
                        [formula.error.v, N]
                }
            },
            RECEIVED: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseFloat(o);
                    var s = 0;
                    if (arguments.length == 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s)
                    }
                    if (a <= 0 || o <= 0)
                        return formula.error.nm;
                    if (s < 0 || s > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    var u = (0,
                        j.default)(t).date(), d = (0,
                            j.default)(t).month() + 1, f = (0,
                                j.default)(t).year(), m = (0,
                                    j.default)(l).date(), g = (0,
                                        j.default)(l).month() + 1, y = (0,
                                            j.default)(l).year(), v;
                    switch (s) {
                        case 0:
                            u == 31 && (u = 30),
                                m == 31 && (m = 30);
                            var k = 360
                                , b = m + g * 30 + y * 360 - (u + d * 30 + f * 360);
                            break;
                        case 1:
                            var w = 365;
                            if (f === y || f + 1 === y && (d > g || d === g && u >= m)) {
                                (f === y && funcMethods.isLeapYear(f) || funcMethods.feb29Between(t, l) || g === 1 && m === 29) && (w = 366);
                                var k = w
                                    , b = (0,
                                        j.default)(l).diff((0,
                                            j.default)(t), "days");
                                return v = a / (1 - o * b / k),
                                    v
                            }
                            var x = y - f + 1
                                , C = ((0,
                                    j.default)().set({
                                        year: y + 1,
                                        month: 0,
                                        date: 1
                                    }) - (0,
                                        j.default)().set({
                                            year: f,
                                            month: 0,
                                            date: 1
                                        })) / 1e3 / 60 / 60 / 24
                                , S = C / x
                                , k = S
                                , b = (0,
                                    j.default)(l).diff((0,
                                        j.default)(t), "days");
                            break;
                        case 2:
                            var k = 360
                                , b = (0,
                                    j.default)(l).diff((0,
                                        j.default)(t), "days");
                            break;
                        case 3:
                            var k = 365
                                , b = (0,
                                    j.default)(l).diff((0,
                                        j.default)(t), "days");
                            break;
                        case 4:
                            var k = 360
                                , b = m + g * 30 + y * 360 - (u + d * 30 + f * 360);
                            break
                    }
                    return v = a / (1 - o * b / k),
                        v
                } catch (T) {
                    var _ = T;
                    return _ = formula.errorInfo(_),
                        [formula.error.v, _]
                }
            },
            DISC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseFloat(o);
                    var s = 0;
                    if (arguments.length == 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s)
                    }
                    if (a <= 0 || o <= 0)
                        return formula.error.nm;
                    if (s < 0 || s > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    var u = (0,
                        j.default)(t).date(), d = (0,
                            j.default)(t).month() + 1, f = (0,
                                j.default)(t).year(), m = (0,
                                    j.default)(l).date(), g = (0,
                                        j.default)(l).month() + 1, y = (0,
                                            j.default)(l).year(), v;
                    switch (s) {
                        case 0:
                            u == 31 && (u = 30),
                                m == 31 && (m = 30);
                            var k = 360
                                , b = m + g * 30 + y * 360 - (u + d * 30 + f * 360);
                            break;
                        case 1:
                            var w = 365;
                            if (f === y || f + 1 === y && (d > g || d === g && u >= m)) {
                                (f === y && funcMethods.isLeapYear(f) || funcMethods.feb29Between(t, l) || g === 1 && m === 29) && (w = 366);
                                var k = w
                                    , b = (0,
                                        j.default)(l).diff((0,
                                            j.default)(t), "days");
                                return v = (o - a) / o * (k / b),
                                    v
                            }
                            var x = y - f + 1
                                , C = ((0,
                                    j.default)().set({
                                        year: y + 1,
                                        month: 0,
                                        date: 1
                                    }) - (0,
                                        j.default)().set({
                                            year: f,
                                            month: 0,
                                            date: 1
                                        })) / 1e3 / 60 / 60 / 24
                                , S = C / x
                                , k = S
                                , b = (0,
                                    j.default)(l).diff((0,
                                        j.default)(t), "days");
                            break;
                        case 2:
                            var k = 360
                                , b = (0,
                                    j.default)(l).diff((0,
                                        j.default)(t), "days");
                            break;
                        case 3:
                            var k = 365
                                , b = (0,
                                    j.default)(l).diff((0,
                                        j.default)(t), "days");
                            break;
                        case 4:
                            var k = 360
                                , b = m + g * 30 + y * 360 - (u + d * 30 + f * 360);
                            break
                    }
                    return v = (o - a) / o * (k / b),
                        v
                } catch (T) {
                    var _ = T;
                    return _ = formula.errorInfo(_),
                        [formula.error.v, _]
                }
            },
            NPER: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = 0;
                    if (arguments.length >= 4) {
                        if (o = funcMethods.getFirstValue(arguments[3]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseFloat(o)
                    }
                    var s = 0;
                    if (arguments.length >= 5) {
                        if (s = funcMethods.getFirstValue(arguments[4]),
                            isErrorValue(s))
                            return s;
                        if (!isRealNumber(s))
                            return formula.error.v;
                        s = parseFloat(s)
                    }
                    if (s != 0 && s != 1)
                        return formula.error.nm;
                    var u = l * (1 + t * s) - o * t
                        , d = a * t + l * (1 + t * s);
                    return Math.log(u / d) / Math.log(1 + t)
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            SLN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    return isErrorValue(a) ? a : isRealNumber(a) ? (a = parseFloat(a),
                        a == 0 ? formula.error.d : (t - l) / a) : formula.error.v
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            DURATION: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseFloat(o);
                    var s = funcMethods.getFirstValue(arguments[4]);
                    if (isErrorValue(s))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    s = parseInt(s);
                    var u = 0;
                    if (arguments.length == 6) {
                        if (u = funcMethods.getFirstValue(arguments[5]),
                            isErrorValue(u))
                            return u;
                        if (!isRealNumber(u))
                            return formula.error.v;
                        u = parseInt(u)
                    }
                    if (a < 0 || o < 0)
                        return formula.error.nm;
                    if (s != 1 && s != 2 && s != 4)
                        return formula.error.nm;
                    if (u < 0 || u > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    for (var d = window.luckysheet_function.COUPNUM.f(t, l, s, u), f = 0, m = 0, e = 1; e <= d; e++)
                        f += 100 * (a / s) * e / Math.pow(1 + o / s, e),
                            m += 100 * (a / s) / Math.pow(1 + o / s, e);
                    var g = (f + 100 * d / Math.pow(1 + o / s, d)) / (m + 100 / Math.pow(1 + o / s, d));
                    return g = g / s,
                        g
                } catch (v) {
                    var y = v;
                    return y = formula.errorInfo(y),
                        [formula.error.v, y]
                }
            },
            MDURATION: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellDate(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!(0,
                        j.default)(t).isValid())
                        return formula.error.v;
                    var l = funcMethods.getCellDate(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!(0,
                        j.default)(l).isValid())
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseFloat(a);
                    var o = funcMethods.getFirstValue(arguments[3]);
                    if (isErrorValue(o))
                        return o;
                    if (!isRealNumber(o))
                        return formula.error.v;
                    o = parseFloat(o);
                    var s = funcMethods.getFirstValue(arguments[4]);
                    if (isErrorValue(s))
                        return s;
                    if (!isRealNumber(s))
                        return formula.error.v;
                    s = parseInt(s);
                    var u = 0;
                    if (arguments.length == 6) {
                        if (u = funcMethods.getFirstValue(arguments[5]),
                            isErrorValue(u))
                            return u;
                        if (!isRealNumber(u))
                            return formula.error.v;
                        u = parseInt(u)
                    }
                    if (a < 0 || o < 0)
                        return formula.error.nm;
                    if (s != 1 && s != 2 && s != 4)
                        return formula.error.nm;
                    if (u < 0 || u > 4)
                        return formula.error.nm;
                    if ((0,
                        j.default)(t) - (0,
                            j.default)(l) >= 0)
                        return formula.error.nm;
                    var d = window.luckysheet_function.DURATION.f(t, l, a, o, s, u);
                    return d / (1 + o / s)
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            BIN2DEC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!/^[01]{1,10}$/g.test(t))
                        return formula.error.nm;
                    var l = parseInt(t, 2)
                        , a = t.toString();
                    return a.length === 10 && a.substring(0, 1) === "1" ? parseInt(a.substring(1), 2) - 512 : l
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            BIN2HEX: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = null;
                    if (arguments.length == 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    if (!/^[01]{1,10}$/g.test(t))
                        return formula.error.nm;
                    var a = parseInt(t, 2).toString(16).toUpperCase();
                    return l == null ? a : l < 0 || l < a.length ? formula.error.nm : new Array(l - a.length + 1).join("0") + a
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            BIN2OCT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = null;
                    if (arguments.length == 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    if (!/^[01]{1,10}$/g.test(t))
                        return formula.error.nm;
                    var a = t.toString();
                    if (a.length === 10 && a.substring(0, 1) === "1")
                        return (1073741312 + parseInt(a.substring(1), 2)).toString(8);
                    var o = parseInt(t, 2).toString(8);
                    return l == null ? o : l < 0 || l < o.length ? formula.error.nm : new Array(l - o.length + 1).join("0") + o
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            DEC2BIN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = null;
                    if (arguments.length == 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    if (!/^-?[0-9]{1,3}$/.test(t) || t < -512 || t > 511)
                        return formula.error.nm;
                    if (t < 0)
                        return "1" + new Array(9 - (512 + t).toString(2).length).join("0") + (512 + t).toString(2);
                    var a = parseInt(t, 10).toString(2);
                    return l == null ? a : l < 0 || l < a.length ? formula.error.nm : new Array(l - a.length + 1).join("0") + a
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            DEC2HEX: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = null;
                    if (arguments.length == 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    if (!/^-?[0-9]{1,12}$/.test(t) || t < -549755813888 || t > 549755813887)
                        return formula.error.nm;
                    if (t < 0)
                        return (1099511627776 + t).toString(16).toUpperCase();
                    var a = parseInt(t, 10).toString(16).toUpperCase();
                    return l == null ? a : l < 0 || l < a.length ? formula.error.nm : new Array(l - a.length + 1).join("0") + a
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            DEC2OCT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = null;
                    if (arguments.length == 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    if (!/^-?[0-9]{1,9}$/.test(t) || t < -536870912 || t > 536870911)
                        return formula.error.nm;
                    if (t < 0)
                        return (1073741824 + t).toString(8);
                    var a = parseInt(t, 10).toString(8);
                    return l == null ? a : l < 0 || l < a.length ? formula.error.nm : new Array(l - a.length + 1).join("0") + a
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            HEX2BIN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = null;
                    if (arguments.length == 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    if (!/^[0-9A-Fa-f]{1,10}$/.test(t))
                        return formula.error.nm;
                    var a = t.length === 10 && t.substring(0, 1).toLowerCase() === "f"
                        , o = a ? parseInt(t, 16) - 1099511627776 : parseInt(t, 16);
                    if (o < -512 || o > 511)
                        return formula.error.nm;
                    if (a)
                        return "1" + new Array(9 - (512 + o).toString(2).length).join("0") + (512 + o).toString(2);
                    var s = o.toString(2);
                    return l == null ? s : l < 0 || l < s.length ? formula.error.nm : new Array(l - s.length + 1).join("0") + s
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            HEX2DEC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!/^[0-9A-Fa-f]{1,10}$/.test(t))
                        return formula.error.nm;
                    var l = parseInt(t, 16);
                    return l >= 549755813888 ? l - 1099511627776 : l
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            HEX2OCT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = null;
                    if (arguments.length == 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    if (!/^[0-9A-Fa-f]{1,10}$/.test(t))
                        return formula.error.nm;
                    var a = parseInt(t, 16);
                    if (a > 536870911 && a < 1098974756864)
                        return formula.error.nm;
                    if (a >= 1098974756864)
                        return (a - 1098437885952).toString(8);
                    var o = a.toString(8);
                    return l == null ? o : l < 0 || l < o.length ? formula.error.nm : new Array(l - o.length + 1).join("0") + o
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            OCT2BIN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = null;
                    if (arguments.length == 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    if (!/^[0-7]{1,10}$/.test(t))
                        return formula.error.nm;
                    t = t.toString();
                    var a = t.length === 10 && t.substring(0, 1) === "7"
                        , o = a ? parseInt(t, 8) - 1073741824 : parseInt(t, 8);
                    if (o < -512 || o > 511)
                        return errorCodes.num;
                    if (a)
                        return "1" + new Array(9 - (512 + o).toString(2).length).join("0") + (512 + o).toString(2);
                    var s = o.toString(2);
                    return l == null ? s : l < 0 || l < s.length ? formula.error.nm : new Array(l - s.length + 1).join("0") + s
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            OCT2DEC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!/^[0-7]{1,10}$/.test(t))
                        return formula.error.nm;
                    var l = parseInt(t, 8);
                    return l >= 536870912 ? l - 1073741824 : l
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            OCT2HEX: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = null;
                    if (arguments.length == 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    if (!/^[0-7]{1,10}$/.test(t))
                        return formula.error.nm;
                    var a = parseInt(t, 8);
                    if (a >= 536870912)
                        return "FF" + (a + 3221225472).toString(16).toUpperCase();
                    var o = a.toString(16).toUpperCase();
                    return l == null ? o : l < 0 || l < o.length ? formula.error.nm : new Array(l - o.length + 1).join("0") + o
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            COMPLEX: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseFloat(l);
                    var a = "i";
                    if (arguments.length == 3 && (a = arguments[2].toString()),
                        a != "i" && a != "j")
                        return formula.error.v;
                    if (t === 0 && l === 0)
                        return 0;
                    if (t === 0)
                        return l === 1 ? a : l.toString() + a;
                    if (l === 0)
                        return t.toString();
                    var o = l > 0 ? "+" : "";
                    return t.toString() + o + (l === 1 ? a : l.toString() + a)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            IMREAL: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (t = t.toString(),
                        t.toLowerCase() == "true" || t.toLowerCase() == "false")
                        return formula.error.v;
                    if (t == "0" || ["i", "+i", "1i", "+1i", "-i", "-1i", "j", "+j", "1j", "+1j", "-j", "-1j"].indexOf(t) >= 0)
                        return 0;
                    var l = t.indexOf("+")
                        , a = t.indexOf("-");
                    l === 0 && (l = t.indexOf("+", 1)),
                        a === 0 && (a = t.indexOf("-", 1));
                    var o = t.substring(t.length - 1, t.length)
                        , s = o === "i" || o === "j";
                    return l >= 0 || a >= 0 ? s ? l >= 0 ? isNaN(t.substring(0, l)) || isNaN(t.substring(l + 1, t.length - 1)) ? formula.error.nm : Number(t.substring(0, l)) : isNaN(t.substring(0, a)) || isNaN(t.substring(a + 1, t.length - 1)) ? formula.error.nm : Number(t.substring(0, a)) : formula.error.nm : s ? isNaN(t.substring(0, t.length - 1)) ? formula.error.nm : 0 : isNaN(t) ? formula.error.nm : t
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            IMAGINARY: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (t = t.toString(),
                        t.toLowerCase() == "true" || t.toLowerCase() == "false")
                        return formula.error.v;
                    if (t == "0")
                        return 0;
                    if (["i", "j"].indexOf(t) >= 0)
                        return 1;
                    t = t.replace("+i", "+1i").replace("-i", "-1i").replace("+j", "+1j").replace("-j", "-1j");
                    var l = t.indexOf("+")
                        , a = t.indexOf("-");
                    l === 0 && (l = t.indexOf("+", 1)),
                        a === 0 && (a = t.indexOf("-", 1));
                    var o = t.substring(t.length - 1, t.length)
                        , s = o === "i" || o === "j";
                    return l >= 0 || a >= 0 ? s ? l >= 0 ? isNaN(t.substring(0, l)) || isNaN(t.substring(l + 1, t.length - 1)) ? formula.error.nm : Number(t.substring(l + 1, t.length - 1)) : isNaN(t.substring(0, a)) || isNaN(t.substring(a + 1, t.length - 1)) ? formula.error.nm : -Number(t.substring(a + 1, t.length - 1)) : formula.error.nm : s ? isNaN(t.substring(0, t.length - 1)) ? formula.error.nm : t.substring(0, t.length - 1) : isNaN(t) ? formula.error.nm : 0
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            IMCONJUGATE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    t = t.toString();
                    var l = window.luckysheet_function.IMREAL.f(t);
                    if (isErrorValue(l))
                        return l;
                    var a = window.luckysheet_function.IMAGINARY.f(t);
                    if (isErrorValue(a))
                        return a;
                    var o = t.substring(t.length - 1);
                    return o = o === "i" || o === "j" ? o : "i",
                        a !== 0 ? window.luckysheet_function.COMPLEX.f(l, -a, o) : t
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            IMABS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheet_function.IMREAL.f(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = window.luckysheet_function.IMAGINARY.f(arguments[0]);
                    return isErrorValue(l) ? l : Math.sqrt(Math.pow(t, 2) + Math.pow(l, 2))
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            DELTA: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = 0;
                    if (arguments.length == 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseFloat(l)
                    }
                    return t === l ? 1 : 0
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            IMSUM: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheet_function.IMREAL.f(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = window.luckysheet_function.IMAGINARY.f(arguments[0]);
                    if (isErrorValue(l))
                        return l;
                    for (var a = arguments[0], e = 1; e < arguments.length; e++) {
                        var o = window.luckysheet_function.IMREAL.f(a);
                        if (isErrorValue(o))
                            return o;
                        var s = window.luckysheet_function.IMAGINARY.f(a);
                        if (isErrorValue(s))
                            return s;
                        var u = window.luckysheet_function.IMREAL.f(arguments[e]);
                        if (isErrorValue(u))
                            return u;
                        var d = window.luckysheet_function.IMAGINARY.f(arguments[e]);
                        if (isErrorValue(d))
                            return d;
                        a = window.luckysheet_function.COMPLEX.f(o + u, s + d)
                    }
                    return a
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            IMSUB: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (t = t.toString(),
                        t.toLowerCase() == "true" || t.toLowerCase() == "false")
                        return formula.error.v;
                    var l = window.luckysheet_function.IMREAL.f(t);
                    if (isErrorValue(l))
                        return l;
                    var a = window.luckysheet_function.IMAGINARY.f(t);
                    if (isErrorValue(a))
                        return a;
                    var o = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(o))
                        return o;
                    if (o = o.toString(),
                        o.toLowerCase() == "true" || o.toLowerCase() == "false")
                        return formula.error.v;
                    var s = window.luckysheet_function.IMREAL.f(o);
                    if (isErrorValue(s))
                        return s;
                    var u = window.luckysheet_function.IMAGINARY.f(o);
                    if (isErrorValue(u))
                        return u;
                    var d = t.substring(t.length - 1)
                        , f = o.substring(o.length - 1)
                        , m = "i";
                    return (d === "j" || f === "j") && (m = "j"),
                        window.luckysheet_function.COMPLEX.f(l - s, a - u, m)
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            IMPRODUCT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheet_function.IMREAL.f(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = window.luckysheet_function.IMAGINARY.f(arguments[0]);
                    if (isErrorValue(l))
                        return l;
                    for (var a = arguments[0], e = 1; e < arguments.length; e++) {
                        var o = window.luckysheet_function.IMREAL.f(a);
                        if (isErrorValue(o))
                            return o;
                        var s = window.luckysheet_function.IMAGINARY.f(a);
                        if (isErrorValue(s))
                            return s;
                        var u = window.luckysheet_function.IMREAL.f(arguments[e]);
                        if (isErrorValue(u))
                            return u;
                        var d = window.luckysheet_function.IMAGINARY.f(arguments[e]);
                        if (isErrorValue(d))
                            return d;
                        a = window.luckysheet_function.COMPLEX.f(o * u - s * d, o * d + s * u)
                    }
                    return a
                } catch (m) {
                    var f = m;
                    return f = formula.errorInfo(f),
                        [formula.error.v, f]
                }
            },
            IMDIV: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (t = t.toString(),
                        t.toLowerCase() == "true" || t.toLowerCase() == "false")
                        return formula.error.v;
                    var l = window.luckysheet_function.IMREAL.f(t);
                    if (isErrorValue(l))
                        return l;
                    var a = window.luckysheet_function.IMAGINARY.f(t);
                    if (isErrorValue(a))
                        return a;
                    var o = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(o))
                        return o;
                    if (o = o.toString(),
                        o.toLowerCase() == "true" || o.toLowerCase() == "false")
                        return formula.error.v;
                    var s = window.luckysheet_function.IMREAL.f(o);
                    if (isErrorValue(s))
                        return s;
                    var u = window.luckysheet_function.IMAGINARY.f(o);
                    if (isErrorValue(u))
                        return u;
                    var d = t.substring(t.length - 1)
                        , f = o.substring(o.length - 1)
                        , m = "i";
                    if ((d === "j" || f === "j") && (m = "j"),
                        s === 0 && u === 0)
                        return formula.error.nm;
                    var g = s * s + u * u;
                    return window.luckysheet_function.COMPLEX.f((l * s + a * u) / g, (a * s - l * u) / g, m)
                } catch (v) {
                    var y = v;
                    return y = formula.errorInfo(y),
                        [formula.error.v, y]
                }
            },
            NOT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellBoolen(arguments[0]);
                    return isErrorValue(t) ? t : !t
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            TRUE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    return !0
                } catch (l) {
                    var t = l;
                    return t = formula.errorInfo(t),
                        [formula.error.v, t]
                }
            },
            FALSE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    return !1
                } catch (l) {
                    var t = l;
                    return t = formula.errorInfo(t),
                        [formula.error.v, t]
                }
            },
            AND: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = !0, e = 0; e < arguments.length; e++) {
                        var l = funcMethods.getCellBoolen(arguments[e]);
                        if (isErrorValue(l))
                            return l;
                        if (!l) {
                            t = !1;
                            break
                        }
                    }
                    return t
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            IFERROR: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[1], "text")
                        , l = funcMethods.getFirstValue(arguments[0], "text");
                    return isErrorValue(l) || typeOf(l) === "string" && $.trim(l) === "" ? t : l
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            IF: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getCellBoolen(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(l) && l != errorCodes.d)
                        return l;
                    var a = "";
                    return arguments.length == 3 && (a = funcMethods.getFirstValue(arguments[2], "text"),
                        isErrorValue(a) && a != errorCodes.d) ? a : t ? l : a
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            OR: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = !1, e = 0; e < arguments.length; e++) {
                        var l = funcMethods.getCellBoolen(arguments[e]);
                        if (isErrorValue(l))
                            return l;
                        if (l) {
                            t = !0;
                            break
                        }
                    }
                    return t
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            NE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : t != l
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            EQ: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : t == l
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            GT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseFloat(l),
                        t > l) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            GTE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseFloat(l),
                        t >= l) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            LT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseFloat(l),
                        t < l) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            LTE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseFloat(l),
                        t <= l) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            ADD: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseFloat(l),
                        t + l) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            MINUS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseFloat(l),
                        t - l) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            MULTIPLY: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseFloat(l),
                        t * l) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            DIVIDE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseFloat(l),
                        l == 0 ? formula.error.d : t / l) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            CONCAT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    var l = funcMethods.getFirstValue(arguments[1], "text");
                    return isErrorValue(l) ? l : t + "" + l
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            UNARY_PERCENT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = t / 100;
                    return Math.round(l * 100) / 100
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            CONCATENATE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    for (var t = "", e = 0; e < arguments.length; e++) {
                        var l = funcMethods.getFirstValue(arguments[e], "text");
                        if (isErrorValue(l))
                            return l;
                        t = t + "" + l
                    }
                    return t
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            CODE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    return isErrorValue(t) ? t : t == "" ? formula.error.v : t.charCodeAt(0)
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            CHAR: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseInt(t),
                        t < 1 || t > 255 ? formula.error.v : String.fromCharCode(t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            ARABIC: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    if (t = t.toString().toUpperCase(),
                        !/^M*(?:D?C{0,3}|C[MD])(?:L?X{0,3}|X[CL])(?:V?I{0,3}|I[XV])$/.test(t))
                        return formula.error.v;
                    var l = 0;
                    return t.replace(/[MDLV]|C[MD]?|X[CL]?|I[XV]?/g, function (o) {
                        l += {
                            M: 1e3,
                            CM: 900,
                            D: 500,
                            CD: 400,
                            C: 100,
                            XC: 90,
                            L: 50,
                            XL: 40,
                            X: 10,
                            IX: 9,
                            V: 5,
                            IV: 4,
                            I: 1
                        }[o]
                    }),
                        l
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            ROMAN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    let a = function (o) {
                        var s = [["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"], ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"], ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"], ["", "M", "MM", "MMM"]]
                            , u = s[3][Math.floor(o / 1e3)]
                            , d = s[2][Math.floor(o % 1e3 / 100)]
                            , f = s[1][Math.floor(o % 100 / 10)]
                            , m = s[0][o % 10];
                        return u + d + f + m
                    };
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseInt(t),
                        t == 0 ? "" : t < 1 || t > 3999 ? formula.error.v : a(t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            REGEXEXTRACT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    var l = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(l))
                        return l;
                    var a = t.match(new RegExp(l));
                    return a ? a[a.length > 1 ? a.length - 1 : 0] : null
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            REGEXMATCH: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    var l = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(l))
                        return l;
                    var a = t.match(new RegExp(l));
                    return !!a
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            REGEXREPLACE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    var l = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(l))
                        return l;
                    var a = funcMethods.getFirstValue(arguments[2], "text");
                    return isErrorValue(a) ? a : t.replace(new RegExp(l), a)
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            T: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    return isErrorValue(t) || typeOf(t) == "string" ? t : ""
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            FIXED: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = 2;
                    if (arguments.length >= 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    var a = !1;
                    if (arguments.length == 3 && (a = funcMethods.getCellBoolen(arguments[2]),
                        isErrorValue(a)))
                        return a;
                    if (l > 127)
                        return formula.error.v;
                    var o = a ? "0" : "#,##0";
                    return l <= 0 ? t = Math.round(t * Math.pow(10, l)) / Math.pow(10, l) : l > 0 && (o += "." + new Array(l + 1).join("0")),
                        mt(o, t)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            FIND: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    t = t.toString();
                    var l = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(l))
                        return l;
                    l = l.toString();
                    var a = 1;
                    if (arguments.length == 3) {
                        if (a = funcMethods.getFirstValue(arguments[2]),
                            isErrorValue(a))
                            return a;
                        if (!isRealNumber(a))
                            return formula.error.v;
                        a = parseFloat(a)
                    }
                    if (a < 0 || a > l.length)
                        return formula.error.v;
                    if (t == "")
                        return a;
                    if (l.indexOf(t) == -1)
                        return formula.error.v;
                    var o = l.indexOf(t, a - 1) + 1;
                    return o
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            FINDB: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    t = t.toString();
                    var l = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(l))
                        return l;
                    l = l.toString();
                    var a = 1;
                    if (arguments.length == 3) {
                        if (a = funcMethods.getFirstValue(arguments[2]),
                            isErrorValue(a))
                            return a;
                        if (!isRealNumber(a))
                            return formula.error.v;
                        a = parseFloat(a)
                    }
                    if (a < 0 || a > l.length)
                        return formula.error.v;
                    if (t == "")
                        return a;
                    if (l.indexOf(t) == -1)
                        return formula.error.v;
                    for (var o = l.split(""), s = l.indexOf(t, a - 1), u = 0, e = 0; e < s; e++)
                        /[^\x00-\xff]/g.test(o[e]) ? u += 2 : u += 1;
                    return u
                } catch (f) {
                    var d = f;
                    return d = formula.errorInfo(d),
                        [formula.error.v, d]
                }
            },
            JOIN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    for (var l = [], e = 1; e < arguments.length; e++) {
                        var a = arguments[e];
                        if (typeOf(a) == "array") {
                            if (typeOf(a[0]) == "array" && !funcMethods.isDyadicArr(a))
                                return formula.error.v;
                            l = l.concat(funcMethods.getDataArr(a, !1))
                        } else
                            typeOf(a) == "object" && a.startCell != null ? l = l.concat(funcMethods.getCellDataArr(a, "text", !1)) : l.push(a)
                    }
                    return l.join(t)
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            LEFT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    t = t.toString();
                    var l = 1;
                    if (arguments.length == 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    return l < 0 ? formula.error.v : l >= t.length ? t : l == 0 ? "" : t.substr(0, l)
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            RIGHT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    t = t.toString();
                    var l = 1;
                    if (arguments.length == 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    return l < 0 ? formula.error.v : l >= t.length ? t : l == 0 ? "" : t.substr(-l, l)
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            MID: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    t = t.toString();
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseInt(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    return isErrorValue(a) ? a : isRealNumber(a) ? (a = parseInt(a),
                        l < 1 || a < 0 ? formula.error.v : l > t.length ? "" : l + a > t.length ? t.substr(l - 1, t.length - l + 1) : t.substr(l - 1, a)) : formula.error.v
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            LEN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    return isErrorValue(t) ? t : (t = t.toString(),
                        t.length)
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            LENB: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    return isErrorValue(t) ? t : (t = t.toString(),
                        t.replace(/[^\x00-\xff]/g, "aa").length)
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            LOWER: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    return isErrorValue(t) ? t : (t = t.toString(),
                        t && t.toLowerCase())
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            UPPER: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    return isErrorValue(t) ? t : (t = t.toString(),
                        t && t.toUpperCase())
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            EXACT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    t = t.toString();
                    var l = funcMethods.getFirstValue(arguments[1], "text");
                    return isErrorValue(l) ? l : (l = l.toString(),
                        t === l)
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            REPLACE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    t = t.toString();
                    var l = funcMethods.getFirstValue(arguments[1]);
                    if (isErrorValue(l))
                        return l;
                    if (!isRealNumber(l))
                        return formula.error.v;
                    l = parseInt(l);
                    var a = funcMethods.getFirstValue(arguments[2]);
                    if (isErrorValue(a))
                        return a;
                    if (!isRealNumber(a))
                        return formula.error.v;
                    a = parseInt(a);
                    var o = funcMethods.getFirstValue(arguments[3], "text");
                    return isErrorValue(o) ? o : (o = o.toString(),
                        t.substr(0, l - 1) + o + t.substr(l - 1 + a))
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            REPT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    t = t.toString();
                    var l = funcMethods.getFirstValue(arguments[1]);
                    return isErrorValue(l) ? l : isRealNumber(l) ? (l = parseInt(l),
                        l < 0 ? formula.error.v : (l > 100 && (l = 100),
                            new Array(l + 1).join(t))) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            SEARCH: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    t = t.toString();
                    var l = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(l))
                        return l;
                    l = l.toString();
                    var a = 1;
                    if (arguments.length == 3) {
                        if (a = funcMethods.getFirstValue(arguments[2]),
                            isErrorValue(a))
                            return a;
                        if (!isRealNumber(a))
                            return formula.error.v;
                        a = parseInt(a)
                    }
                    if (a <= 0 || a > l.length)
                        return formula.error.v;
                    var o = l.toLowerCase().indexOf(t.toLowerCase(), a - 1) + 1;
                    return o === 0 ? formula.error.v : o
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            SUBSTITUTE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    t = t.toString();
                    var l = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(l))
                        return l;
                    l = l.toString();
                    var a = funcMethods.getFirstValue(arguments[2], "text");
                    if (isErrorValue(a))
                        return a;
                    a = a.toString();
                    var o = null;
                    if (arguments.length == 4) {
                        if (o = funcMethods.getFirstValue(arguments[3]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseInt(o)
                    }
                    var s = new RegExp(l, "g"), u;
                    if (o == null)
                        u = t.replace(s, a);
                    else {
                        if (o <= 0)
                            return formula.error.v;
                        var d = t.match(s);
                        if (d == null || o > d.length)
                            return t;
                        for (var f = l.length, m = 0, e = 1; e <= o; e++)
                            m = t.indexOf(l, m) + 1;
                        u = t.substring(0, m - 1) + a + t.substring(m - 1 + f)
                    }
                    return u
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            CLEAN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    if (isErrorValue(t))
                        return t;
                    t = t.toString();
                    for (var l = [], e = 0; e < t.length; e++) {
                        var a = t.charCodeAt(e);
                        (/[\u4e00-\u9fa5]/g.test(t.charAt(e)) || a > 31 && a < 127) && l.push(t.charAt(e))
                    }
                    return l.join("")
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            TEXT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1], "text");
                    return isErrorValue(l) ? l : (l = l.toString(),
                        mt(l, t))
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            TRIM: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    return isErrorValue(t) ? t : (t = t.toString(),
                        t.replace(/ +/g, " ").trim())
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            VALUE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    return isErrorValue(t) ? t : (t = t.toString(),
                        generateCellValue(t)[2])
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            PROPER: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    return isErrorValue(t) ? t : (t = t.toString().toLowerCase(),
                        t.replace(/[a-zA-Z]+/g, function (a) {
                            return a.substring(0, 1).toUpperCase() + a.substring(1)
                        }))
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            CONVERT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseFloat(t);
                    var l = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(l))
                        return l;
                    l = l.toString();
                    var a = funcMethods.getFirstValue(arguments[2], "text");
                    if (isErrorValue(a))
                        return a;
                    a = a.toString();
                    for (var o = [["a.u. of action", "?", null, "action", !1, !1, 105457168181818e-48], ["a.u. of charge", "e", null, "electric_charge", !1, !1, 160217653141414e-33], ["a.u. of energy", "Eh", null, "energy", !1, !1, 435974417757576e-32], ["a.u. of length", "a?", null, "length", !1, !1, 529177210818182e-25], ["a.u. of mass", "m?", null, "mass", !1, !1, 910938261616162e-45], ["a.u. of time", "?/Eh", null, "time", !1, !1, 241888432650516e-31], ["admiralty knot", "admkn", null, "speed", !1, !0, .514773333], ["ampere", "A", null, "electric_current", !0, !1, 1], ["ampere per meter", "A/m", null, "magnetic_field_intensity", !0, !1, 1], ["\xE5ngstr\xF6m", "\xC5", ["ang"], "length", !1, !0, 1e-10], ["are", "ar", null, "area", !1, !0, 100], ["astronomical unit", "ua", null, "length", !1, !1, 149597870691667e-25], ["bar", "bar", null, "pressure", !1, !1, 1e5], ["barn", "b", null, "area", !1, !1, 1e-28], ["becquerel", "Bq", null, "radioactivity", !0, !1, 1], ["bit", "bit", ["b"], "information", !1, !0, 1], ["btu", "BTU", ["btu"], "energy", !1, !0, 1055.05585262], ["byte", "byte", null, "information", !1, !0, 8], ["candela", "cd", null, "luminous_intensity", !0, !1, 1], ["candela per square metre", "cd/m?", null, "luminance", !0, !1, 1], ["coulomb", "C", null, "electric_charge", !0, !1, 1], ["cubic \xE5ngstr\xF6m", "ang3", ["ang^3"], "volume", !1, !0, 1e-30], ["cubic foot", "ft3", ["ft^3"], "volume", !1, !0, .028316846592], ["cubic inch", "in3", ["in^3"], "volume", !1, !0, 16387064e-12], ["cubic light-year", "ly3", ["ly^3"], "volume", !1, !0, 846786664623715e-61], ["cubic metre", "m?", null, "volume", !0, !0, 1], ["cubic mile", "mi3", ["mi^3"], "volume", !1, !0, 416818182544058e-5], ["cubic nautical mile", "Nmi3", ["Nmi^3"], "volume", !1, !0, 6352182208], ["cubic Pica", "Pica3", ["Picapt3", "Pica^3", "Picapt^3"], "volume", !1, !0, 758660370370369e-22], ["cubic yard", "yd3", ["yd^3"], "volume", !1, !0, .764554857984], ["cup", "cup", null, "volume", !1, !0, .0002365882365], ["dalton", "Da", ["u"], "mass", !1, !1, 166053886282828e-41], ["day", "d", ["day"], "time", !1, !0, 86400], ["degree", "\xB0", null, "angle", !1, !1, .0174532925199433], ["degrees Rankine", "Rank", null, "temperature", !1, !0, .555555555555556], ["dyne", "dyn", ["dy"], "force", !1, !0, 1e-5], ["electronvolt", "eV", ["ev"], "energy", !1, !0, 1.60217656514141], ["ell", "ell", null, "length", !1, !0, 1.143], ["erg", "erg", ["e"], "energy", !1, !0, 1e-7], ["farad", "F", null, "electric_capacitance", !0, !1, 1], ["fluid ounce", "oz", null, "volume", !1, !0, 295735295625e-16], ["foot", "ft", null, "length", !1, !0, .3048], ["foot-pound", "flb", null, "energy", !1, !0, 1.3558179483314], ["gal", "Gal", null, "acceleration", !1, !1, .01], ["gallon", "gal", null, "volume", !1, !0, .003785411784], ["gauss", "G", ["ga"], "magnetic_flux_density", !1, !0, 1], ["grain", "grain", null, "mass", !1, !0, 647989e-10], ["gram", "g", null, "mass", !1, !0, .001], ["gray", "Gy", null, "absorbed_dose", !0, !1, 1], ["gross registered ton", "GRT", ["regton"], "volume", !1, !0, 2.8316846592], ["hectare", "ha", null, "area", !1, !0, 1e4], ["henry", "H", null, "inductance", !0, !1, 1], ["hertz", "Hz", null, "frequency", !0, !1, 1], ["horsepower", "HP", ["h"], "power", !1, !0, 745.69987158227], ["horsepower-hour", "HPh", ["hh", "hph"], "energy", !1, !0, 2684519538e-3], ["hour", "h", ["hr"], "time", !1, !0, 3600], ["imperial gallon (U.K.)", "uk_gal", null, "volume", !1, !0, .00454609], ["imperial hundredweight", "lcwt", ["uk_cwt", "hweight"], "mass", !1, !0, 50.802345], ["imperial quart (U.K)", "uk_qt", null, "volume", !1, !0, .0011365225], ["imperial ton", "brton", ["uk_ton", "LTON"], "mass", !1, !0, 1016.046909], ["inch", "in", null, "length", !1, !0, .0254], ["international acre", "uk_acre", null, "area", !1, !0, 4046.8564224], ["IT calorie", "cal", null, "energy", !1, !0, 4.1868], ["joule", "J", null, "energy", !0, !0, 1], ["katal", "kat", null, "catalytic_activity", !0, !1, 1], ["kelvin", "K", ["kel"], "temperature", !0, !0, 1], ["kilogram", "kg", null, "mass", !0, !0, 1], ["knot", "kn", null, "speed", !1, !0, .514444444444444], ["light-year", "ly", null, "length", !1, !0, 9460730472580800], ["litre", "L", ["l", "lt"], "volume", !1, !0, .001], ["lumen", "lm", null, "luminous_flux", !0, !1, 1], ["lux", "lx", null, "illuminance", !0, !1, 1], ["maxwell", "Mx", null, "magnetic_flux", !1, !1, 1e-18], ["measurement ton", "MTON", null, "volume", !1, !0, 1.13267386368], ["meter per hour", "m/h", ["m/hr"], "speed", !1, !0, .00027777777777778], ["meter per second", "m/s", ["m/sec"], "speed", !0, !0, 1], ["meter per second squared", "m?s??", null, "acceleration", !0, !1, 1], ["parsec", "pc", ["parsec"], "length", !1, !0, 30856775814671900], ["meter squared per second", "m?/s", null, "kinematic_viscosity", !0, !1, 1], ["metre", "m", null, "length", !0, !0, 1], ["miles per hour", "mph", null, "speed", !1, !0, .44704], ["millimetre of mercury", "mmHg", null, "pressure", !1, !1, 133.322], ["minute", "?", null, "angle", !1, !1, .000290888208665722], ["minute", "min", ["mn"], "time", !1, !0, 60], ["modern teaspoon", "tspm", null, "volume", !1, !0, 5e-6], ["mole", "mol", null, "amount_of_substance", !0, !1, 1], ["morgen", "Morgen", null, "area", !1, !0, 2500], ["n.u. of action", "?", null, "action", !1, !1, 105457168181818e-48], ["n.u. of mass", "m?", null, "mass", !1, !1, 910938261616162e-45], ["n.u. of speed", "c?", null, "speed", !1, !1, 299792458], ["n.u. of time", "?/(me?c??)", null, "time", !1, !1, 128808866778687e-35], ["nautical mile", "M", ["Nmi"], "length", !1, !0, 1852], ["newton", "N", null, "force", !0, !0, 1], ["\u0153rsted", "Oe ", null, "magnetic_field_intensity", !1, !1, 79.5774715459477], ["ohm", "\u03A9", null, "electric_resistance", !0, !1, 1], ["ounce mass", "ozm", null, "mass", !1, !0, .028349523125], ["pascal", "Pa", null, "pressure", !0, !1, 1], ["pascal second", "Pa?s", null, "dynamic_viscosity", !0, !1, 1], ["pferdest\xE4rke", "PS", null, "power", !1, !0, 735.49875], ["phot", "ph", null, "illuminance", !1, !1, 1e-4], ["pica (1/6 inch)", "pica", null, "length", !1, !0, .00035277777777778], ["pica (1/72 inch)", "Pica", ["Picapt"], "length", !1, !0, .00423333333333333], ["poise", "P", null, "dynamic_viscosity", !1, !1, .1], ["pond", "pond", null, "force", !1, !0, .00980665], ["pound force", "lbf", null, "force", !1, !0, 4.4482216152605], ["pound mass", "lbm", null, "mass", !1, !0, .45359237], ["quart", "qt", null, "volume", !1, !0, .000946352946], ["radian", "rad", null, "angle", !0, !1, 1], ["second", "?", null, "angle", !1, !1, 484813681109536e-20], ["second", "s", ["sec"], "time", !0, !0, 1], ["short hundredweight", "cwt", ["shweight"], "mass", !1, !0, 45.359237], ["siemens", "S", null, "electrical_conductance", !0, !1, 1], ["sievert", "Sv", null, "equivalent_dose", !0, !1, 1], ["slug", "sg", null, "mass", !1, !0, 14.59390294], ["square \xE5ngstr\xF6m", "ang2", ["ang^2"], "area", !1, !0, 1e-20], ["square foot", "ft2", ["ft^2"], "area", !1, !0, .09290304], ["square inch", "in2", ["in^2"], "area", !1, !0, 64516e-8], ["square light-year", "ly2", ["ly^2"], "area", !1, !0, 895054210748189e17], ["square meter", "m?", null, "area", !0, !0, 1], ["square mile", "mi2", ["mi^2"], "area", !1, !0, 2589988110336e-6], ["square nautical mile", "Nmi2", ["Nmi^2"], "area", !1, !0, 3429904], ["square Pica", "Pica2", ["Picapt2", "Pica^2", "Picapt^2"], "area", !1, !0, 1792111111111e-17], ["square yard", "yd2", ["yd^2"], "area", !1, !0, .83612736], ["statute mile", "mi", null, "length", !1, !0, 1609.344], ["steradian", "sr", null, "solid_angle", !0, !1, 1], ["stilb", "sb", null, "luminance", !1, !1, 1e-4], ["stokes", "St", null, "kinematic_viscosity", !1, !1, 1e-4], ["stone", "stone", null, "mass", !1, !0, 6.35029318], ["tablespoon", "tbs", null, "volume", !1, !0, 147868e-10], ["teaspoon", "tsp", null, "volume", !1, !0, 492892e-11], ["tesla", "T", null, "magnetic_flux_density", !0, !0, 1], ["thermodynamic calorie", "c", null, "energy", !1, !0, 4.184], ["ton", "ton", null, "mass", !1, !0, 907.18474], ["tonne", "t", null, "mass", !1, !1, 1e3], ["U.K. pint", "uk_pt", null, "volume", !1, !0, .00056826125], ["U.S. bushel", "bushel", null, "volume", !1, !0, .03523907], ["U.S. oil barrel", "barrel", null, "volume", !1, !0, .158987295], ["U.S. pint", "pt", ["us_pt"], "volume", !1, !0, .000473176473], ["U.S. survey mile", "survey_mi", null, "length", !1, !0, 1609.347219], ["U.S. survey/statute acre", "us_acre", null, "area", !1, !0, 4046.87261], ["volt", "V", null, "voltage", !0, !1, 1], ["watt", "W", null, "power", !0, !0, 1], ["watt-hour", "Wh", ["wh"], "energy", !1, !0, 3600], ["weber", "Wb", null, "magnetic_flux", !0, !1, 1], ["yard", "yd", null, "length", !1, !0, .9144], ["year", "yr", null, "time", !1, !0, 31557600]], s = {
                        Yi: ["yobi", 80, 12089258196146292e8, "Yi", "yotta"],
                        Zi: ["zebi", 70, 11805916207174113e5, "Zi", "zetta"],
                        Ei: ["exbi", 60, 1152921504606847e3, "Ei", "exa"],
                        Pi: ["pebi", 50, 1125899906842624, "Pi", "peta"],
                        Ti: ["tebi", 40, 1099511627776, "Ti", "tera"],
                        Gi: ["gibi", 30, 1073741824, "Gi", "giga"],
                        Mi: ["mebi", 20, 1048576, "Mi", "mega"],
                        ki: ["kibi", 10, 1024, "ki", "kilo"]
                    }, u = {
                        Y: ["yotta", 1e24, "Y"],
                        Z: ["zetta", 1e21, "Z"],
                        E: ["exa", 1e18, "E"],
                        P: ["peta", 1e15, "P"],
                        T: ["tera", 1e12, "T"],
                        G: ["giga", 1e9, "G"],
                        M: ["mega", 1e6, "M"],
                        k: ["kilo", 1e3, "k"],
                        h: ["hecto", 100, "h"],
                        e: ["dekao", 10, "e"],
                        d: ["deci", .1, "d"],
                        c: ["centi", .01, "c"],
                        m: ["milli", .001, "m"],
                        u: ["micro", 1e-6, "u"],
                        n: ["nano", 1e-9, "n"],
                        p: ["pico", 1e-12, "p"],
                        f: ["femto", 1e-15, "f"],
                        a: ["atto", 1e-18, "a"],
                        z: ["zepto", 1e-21, "z"],
                        y: ["yocto", 1e-24, "y"]
                    }, d = null, f = null, m = l, g = a, y = 1, v = 1, k, e = 0; e < o.length; e++)
                        k = o[e][2] === null ? [] : o[e][2],
                            (o[e][1] === m || k.indexOf(m) >= 0) && (d = o[e]),
                            (o[e][1] === g || k.indexOf(g) >= 0) && (f = o[e]);
                    if (d === null) {
                        var b = s[l.substring(0, 2)]
                            , w = u[l.substring(0, 1)];
                        l.substring(0, 2) === "da" && (w = ["dekao", 10, "da"]),
                            b ? (y = b[2],
                                m = l.substring(2)) : w && (y = w[1],
                                    m = l.substring(w[2].length));
                        for (var x = 0; x < o.length; x++)
                            k = o[x][2] === null ? [] : o[x][2],
                                (o[x][1] === m || k.indexOf(m) >= 0) && (d = o[x])
                    }
                    if (f === null) {
                        var C = s[a.substring(0, 2)]
                            , S = u[a.substring(0, 1)];
                        a.substring(0, 2) === "da" && (S = ["dekao", 10, "da"]),
                            C ? (v = C[2],
                                g = a.substring(2)) : S && (v = S[1],
                                    g = a.substring(S[2].length));
                        for (var _ = 0; _ < o.length; _++)
                            k = o[_][2] === null ? [] : o[_][2],
                                (o[_][1] === g || k.indexOf(g) >= 0) && (f = o[_])
                    }
                    return d === null || f === null ? formula.error.na : d[3] !== f[3] ? formula.error.na : t * d[6] * y / (f[6] * v)
                } catch (A) {
                    var T = A;
                    return T = formula.errorInfo(T),
                        [formula.error.v, T]
                }
            },
            SUMX2MY2: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !1))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "text", !1)) : l.push(t);
                    var a = arguments[1]
                        , o = [];
                    if (typeOf(a) == "array") {
                        if (typeOf(a[0]) == "array" && !funcMethods.isDyadicArr(a))
                            return formula.error.v;
                        o = o.concat(funcMethods.getDataArr(a, !1))
                    } else
                        typeOf(a) == "object" && a.startCell != null ? o = o.concat(funcMethods.getCellDataArr(a, "text", !1)) : o.push(a);
                    if (l.length != o.length)
                        return formula.error.na;
                    for (var s = [], u = [], e = 0; e < l.length; e++) {
                        var d = l[e]
                            , f = o[e];
                        isRealNumber(d) && isRealNumber(f) && (s.push(parseFloat(d)),
                            u.push(parseFloat(f)))
                    }
                    for (var m = 0, e = 0; e < s.length; e++)
                        m += Math.pow(s[e], 2) - Math.pow(u[e], 2);
                    return m
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            SUMX2PY2: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !1))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "text", !1)) : l.push(t);
                    var a = arguments[1]
                        , o = [];
                    if (typeOf(a) == "array") {
                        if (typeOf(a[0]) == "array" && !funcMethods.isDyadicArr(a))
                            return formula.error.v;
                        o = o.concat(funcMethods.getDataArr(a, !1))
                    } else
                        typeOf(a) == "object" && a.startCell != null ? o = o.concat(funcMethods.getCellDataArr(a, "text", !1)) : o.push(a);
                    if (l.length != o.length)
                        return formula.error.na;
                    for (var s = [], u = [], e = 0; e < l.length; e++) {
                        var d = l[e]
                            , f = o[e];
                        isRealNumber(d) && isRealNumber(f) && (s.push(parseFloat(d)),
                            u.push(parseFloat(f)))
                    }
                    for (var m = 0, e = 0; e < s.length; e++)
                        m += Math.pow(s[e], 2) + Math.pow(u[e], 2);
                    return m
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            SUMXMY2: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !1))
                    } else
                        typeOf(t) == "object" && t.startCell != null ? l = l.concat(funcMethods.getCellDataArr(t, "text", !1)) : l.push(t);
                    var a = arguments[1]
                        , o = [];
                    if (typeOf(a) == "array") {
                        if (typeOf(a[0]) == "array" && !funcMethods.isDyadicArr(a))
                            return formula.error.v;
                        o = o.concat(funcMethods.getDataArr(a, !1))
                    } else
                        typeOf(a) == "object" && a.startCell != null ? o = o.concat(funcMethods.getCellDataArr(a, "text", !1)) : o.push(a);
                    if (l.length != o.length)
                        return formula.error.na;
                    for (var s = [], u = [], e = 0; e < l.length; e++) {
                        var d = l[e]
                            , f = o[e];
                        isRealNumber(d) && isRealNumber(f) && (s.push(parseFloat(d)),
                            u.push(parseFloat(f)))
                    }
                    for (var m = 0, e = 0; e < s.length; e++)
                        m += Math.pow(s[e] - u[e], 2);
                    return m
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            TRANSPOSE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = funcMethods.getDataDyadicArr(t)
                    } else
                        typeOf(t) == "object" && t.startCell != null && (l = funcMethods.getCellDataDyadicArr(t, "number"));
                    return l = l[0].map(function (o, s) {
                        return l.map(function (u) {
                            return u[s]
                        })
                    }),
                        l
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            TREND: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    let R = function (I, F) {
                        for (var N = 0, D = 0, E = 0, P = 0, z = 0; z < I.length; z++)
                            for (var O = 0; O < I[z].length; O++)
                                N += I[z][O],
                                    D += F[z][O],
                                    E += I[z][O] * F[z][O],
                                    P += I[z][O] * I[z][O];
                        var V = I.length * I[0].length
                            , q = N / V
                            , Y = D / V
                            , X = E / V
                            , ee = P / V
                            , te = (X - q * Y) / (ee - q * q)
                            , ce = Y - te * q;
                        return [te, ce]
                    };
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = funcMethods.getDataDyadicArr(t)
                    } else if (typeOf(t) == "object" && t.startCell != null)
                        l = funcMethods.getCellDataDyadicArr(t, "text");
                    else {
                        if (!isRealNumber(t))
                            return formula.error.v;
                        var a = [];
                        a.push(parseFloat(t)),
                            l.push(a)
                    }
                    for (var o = l.length, s = l[0].length, e = 0; e < o; e++)
                        for (var u = 0; u < s; u++) {
                            if (!isRealNumber(l[e][u]))
                                return formula.error.v;
                            l[e][u] = parseFloat(l[e][u])
                        }
                    for (var d = [], e = 1; e <= o; e++)
                        for (var u = 1; u <= s; u++) {
                            var f = (e - 1) * s + u;
                            d.push(f)
                        }
                    if (arguments.length >= 2) {
                        var m = arguments[1];
                        if (d = [],
                            typeOf(m) == "array") {
                            if (typeOf(m[0]) == "array" && !funcMethods.isDyadicArr(m))
                                return formula.error.v;
                            d = funcMethods.getDataDyadicArr(m)
                        } else if (typeOf(m) == "object" && m.startCell != null)
                            d = funcMethods.getCellDataDyadicArr(m, "text");
                        else {
                            if (!isRealNumber(m))
                                return formula.error.v;
                            var a = [];
                            a.push(parseFloat(m)),
                                d.push(a)
                        }
                        for (var e = 0; e < d.length; e++)
                            for (var u = 0; u < d[0].length; u++) {
                                if (!isRealNumber(d[e][u]))
                                    return formula.error.v;
                                d[e][u] = parseFloat(d[e][u])
                            }
                    }
                    var g = d.length
                        , y = d[0].length
                        , v = d;
                    if (arguments.length >= 3) {
                        var k = arguments[2];
                        if (v = [],
                            typeOf(k) == "array") {
                            if (typeOf(k[0]) == "array" && !funcMethods.isDyadicArr(k))
                                return formula.error.v;
                            v = funcMethods.getDataDyadicArr(k)
                        } else if (typeOf(k) == "object" && k.startCell != null)
                            v = funcMethods.getCellDataDyadicArr(k, "text");
                        else {
                            if (!isRealNumber(k))
                                return formula.error.v;
                            var a = [];
                            a.push(parseFloat(k)),
                                v.push(a)
                        }
                        for (var e = 0; e < v.length; e++)
                            for (var u = 0; u < v[0].length; u++) {
                                if (!isRealNumber(v[e][u]))
                                    return formula.error.v;
                                v[e][u] = parseFloat(v[e][u])
                            }
                    }
                    var b = !0;
                    if (arguments.length == 4 && (b = funcMethods.getCellBoolen(arguments[3]),
                        isErrorValue(b)))
                        return b;
                    if (o != g || s != y)
                        return formula.error.r;
                    var w = R(d, l)
                        , x = w[0];
                    if (b)
                        var C = w[1];
                    else
                        var C = 0;
                    for (var S = [], e = 0; e < v.length; e++)
                        for (var u = 0; u < v[e].length; u++) {
                            var _ = v[e][u]
                                , T = x * _ + C;
                            S.push(Math.round(T * 1e9) / 1e9)
                        }
                    return S
                } catch (R) {
                    var A = R;
                    return A = formula.errorInfo(A),
                        [formula.error.v, A]
                }
            },
            FREQUENCY: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = l.concat(funcMethods.getDataArr(t, !0))
                    } else if (typeOf(t) == "object" && t.startCell != null)
                        l = l.concat(funcMethods.getCellDataArr(t, "number", !0));
                    else {
                        if (!isRealNumber(t))
                            return formula.error.v;
                        l.push(t)
                    }
                    for (var a = [], e = 0; e < l.length; e++)
                        isRealNumber(l[e]) && a.push(parseFloat(l[e]));
                    var o = arguments[1]
                        , s = [];
                    if (typeOf(o) == "array") {
                        if (typeOf(o[0]) == "array" && !funcMethods.isDyadicArr(o))
                            return formula.error.v;
                        s = s.concat(funcMethods.getDataArr(o, !0))
                    } else if (typeOf(o) == "object" && o.startCell != null)
                        s = s.concat(funcMethods.getCellDataArr(o, "number", !0));
                    else {
                        if (!isRealNumber(o))
                            return formula.error.v;
                        s.push(o)
                    }
                    for (var u = [], e = 0; e < s.length; e++)
                        isRealNumber(s[e]) && u.push(parseFloat(s[e]));
                    if (a.length == 0 && u.length == 0)
                        return [[0], [0]];
                    if (a.length == 0) {
                        for (var d = [[0]], e = 0; e < u.length; e++)
                            d.push([0]);
                        return d
                    } else {
                        if (u.length == 0)
                            return [[0], [a.length]];
                        u.sort(function (b, w) {
                            return b - w
                        });
                        for (var d = [], e = 0; e < u.length; e++)
                            if (e == 0) {
                                for (var f = 0, m = 0; m < a.length; m++)
                                    a[m] <= u[0] && f++;
                                d.push([f])
                            } else if (e == u.length - 1) {
                                for (var g = 0, y = 0, m = 0; m < a.length; m++)
                                    a[m] <= u[e] && a[m] > u[e - 1] && g++,
                                        a[m] > u[e] && y++;
                                d.push([g]),
                                    d.push([y])
                            } else {
                                for (var f = 0, m = 0; m < a.length; m++)
                                    a[m] <= u[e] && a[m] > u[e - 1] && f++;
                                d.push([f])
                            }
                        return d
                    }
                } catch (k) {
                    var v = k;
                    return v = formula.errorInfo(v),
                        [formula.error.v, v]
                }
            },
            GROWTH: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    let R = function (I, F) {
                        for (var N = 0, D = 0, E = 0, P = 0, z = 0; z < I.length; z++)
                            for (var O = 0; O < I[z].length; O++)
                                N += I[z][O],
                                    D += Math.log(F[z][O]),
                                    E += I[z][O] * Math.log(F[z][O]),
                                    P += I[z][O] * I[z][O];
                        var V = I.length * I[0].length
                            , q = N / V
                            , Y = D / V
                            , X = E / V
                            , ee = P / V
                            , te = (X - q * Y) / (ee - q * q)
                            , ce = Y - te * q;
                        return [Math.exp(te), Math.exp(ce)]
                    };
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = funcMethods.getDataDyadicArr(t)
                    } else if (typeOf(t) == "object" && t.startCell != null)
                        l = funcMethods.getCellDataDyadicArr(t, "text");
                    else {
                        if (!isRealNumber(t))
                            return formula.error.v;
                        var a = [];
                        a.push(parseFloat(t)),
                            l.push(a)
                    }
                    for (var o = l.length, s = l[0].length, e = 0; e < o; e++)
                        for (var u = 0; u < s; u++) {
                            if (!isRealNumber(l[e][u]))
                                return formula.error.v;
                            l[e][u] = parseFloat(l[e][u])
                        }
                    for (var d = [], e = 1; e <= o; e++)
                        for (var u = 1; u <= s; u++) {
                            var f = (e - 1) * s + u;
                            d.push(f)
                        }
                    if (arguments.length >= 2) {
                        var m = arguments[1];
                        if (d = [],
                            typeOf(m) == "array") {
                            if (typeOf(m[0]) == "array" && !funcMethods.isDyadicArr(m))
                                return formula.error.v;
                            d = funcMethods.getDataDyadicArr(m)
                        } else if (typeOf(m) == "object" && m.startCell != null)
                            d = funcMethods.getCellDataDyadicArr(m, "text");
                        else {
                            if (!isRealNumber(m))
                                return formula.error.v;
                            var a = [];
                            a.push(parseFloat(m)),
                                d.push(a)
                        }
                        for (var e = 0; e < d.length; e++)
                            for (var u = 0; u < d[0].length; u++) {
                                if (!isRealNumber(d[e][u]))
                                    return formula.error.v;
                                d[e][u] = parseFloat(d[e][u])
                            }
                    }
                    var g = d.length
                        , y = d[0].length
                        , v = d;
                    if (arguments.length >= 3) {
                        var k = arguments[2];
                        if (v = [],
                            typeOf(k) == "array") {
                            if (typeOf(k[0]) == "array" && !funcMethods.isDyadicArr(k))
                                return formula.error.v;
                            v = funcMethods.getDataDyadicArr(k)
                        } else if (typeOf(k) == "object" && k.startCell != null)
                            v = funcMethods.getCellDataDyadicArr(k, "text");
                        else {
                            if (!isRealNumber(k))
                                return formula.error.v;
                            var a = [];
                            a.push(parseFloat(k)),
                                v.push(a)
                        }
                        for (var e = 0; e < v.length; e++)
                            for (var u = 0; u < v[0].length; u++) {
                                if (!isRealNumber(v[e][u]))
                                    return formula.error.v;
                                v[e][u] = parseFloat(v[e][u])
                            }
                    }
                    var b = !0;
                    if (arguments.length == 4 && (b = funcMethods.getCellBoolen(arguments[3]),
                        isErrorValue(b)))
                        return b;
                    if (o != g || s != y)
                        return formula.error.r;
                    var w = R(d, l)
                        , x = w[0];
                    if (b)
                        var C = w[1];
                    else
                        var C = 1;
                    for (var S = [], e = 0; e < v.length; e++)
                        for (var u = 0; u < v[e].length; u++) {
                            var _ = v[e][u]
                                , T = C * Math.pow(x, _);
                            S.push(Math.round(T * 1e9) / 1e9)
                        }
                    return S
                } catch (R) {
                    var A = R;
                    return A = formula.errorInfo(A),
                        [formula.error.v, A]
                }
            },
            LINEST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    return formula.error.v
                } catch (l) {
                    var t = l;
                    return t = formula.errorInfo(t),
                        [formula.error.v, t]
                }
            },
            LOGEST: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    return formula.error.v
                } catch (l) {
                    var t = l;
                    return t = formula.errorInfo(t),
                        [formula.error.v, t]
                }
            },
            MDETERM: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    let u = function (d, f) {
                        var m, g = new Array;
                        if (f == 1)
                            return m = d[0][0],
                                m;
                        if (f == 2)
                            return m = d[0][0] * d[1][1] - d[0][1] * d[1][0],
                                m;
                        if (f == 3)
                            return m = d[0][0] * d[1][1] * d[2][2] + d[1][0] * d[2][1] * d[0][2] + d[2][0] * d[0][1] * d[1][2] - d[2][0] * d[1][1] * d[0][2] - d[0][0] * d[2][1] * d[1][2] - d[1][0] * d[0][1] * d[2][2],
                                m;
                        m = 0;
                        for (var y = new Array, v = new Array, k = 0; k < f; k++)
                            g[k] = d[k][0] * Math.pow(-1, k + 1 + 1);
                        for (var k = 0; k < f; k++) {
                            v[k] = new Array;
                            for (var b = 0; b < f - 1; b++)
                                v[k][b] = d[k][b + 1]
                        }
                        for (var k = 0; k < f; k++) {
                            for (var b = 0; b < f; b++) {
                                y[b] = new Array;
                                for (var w = 0; w < f - 1; w++)
                                    k > b ? y[b][w] = v[b][w] : k < b && (y[b - 1][w] = v[b][w])
                            }
                            m += g[k] * arguments.callee(y, f - 1)
                        }
                        return m
                    };
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = funcMethods.getDataDyadicArr(t)
                    } else if (typeOf(t) == "object" && t.startCell != null)
                        l = funcMethods.getCellDataDyadicArr(t, "text");
                    else {
                        var a = [];
                        a.push(t),
                            l.push(a)
                    }
                    for (var e = 0; e < l.length; e++)
                        for (var o = 0; o < l[e].length; o++) {
                            if (!isRealNumber(l[e][o]))
                                return formula.error.v;
                            l[e][o] = parseFloat(l[e][o])
                        }
                    return l.length != l[0].length ? formula.error.v : u(l, l.length)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            MINVERSE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = funcMethods.getDataDyadicArr(t)
                    } else if (typeOf(t) == "object" && t.startCell != null)
                        l = funcMethods.getCellDataDyadicArr(t, "text");
                    else {
                        var a = [];
                        a.push(t),
                            l.push(a)
                    }
                    for (var e = 0; e < l.length; e++)
                        for (var o = 0; o < l[e].length; o++) {
                            if (!isRealNumber(l[e][o]))
                                return formula.error.v;
                            l[e][o] = parseFloat(l[e][o])
                        }
                    return l.length != l[0].length ? formula.error.v : $o(l)
                } catch (u) {
                    var s = u;
                    return s = formula.errorInfo(s),
                        [formula.error.v, s]
                }
            },
            MMULT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = funcMethods.getDataDyadicArr(t)
                    } else if (typeOf(t) == "object" && t.startCell != null)
                        l = funcMethods.getCellDataDyadicArr(t, "text");
                    else {
                        var a = [];
                        a.push(t),
                            l.push(a)
                    }
                    for (var e = 0; e < l.length; e++)
                        for (var o = 0; o < l[e].length; o++) {
                            if (!isRealNumber(l[e][o]))
                                return formula.error.v;
                            l[e][o] = parseFloat(l[e][o])
                        }
                    var s = arguments[1]
                        , u = [];
                    if (typeOf(s) == "array") {
                        if (typeOf(s[0]) == "array" && !funcMethods.isDyadicArr(s))
                            return formula.error.v;
                        u = funcMethods.getDataDyadicArr(s)
                    } else if (typeOf(s) == "object" && s.startCell != null)
                        u = funcMethods.getCellDataDyadicArr(s, "text");
                    else {
                        var a = [];
                        a.push(s),
                            u.push(a)
                    }
                    for (var e = 0; e < u.length; e++)
                        for (var o = 0; o < u[e].length; o++) {
                            if (!isRealNumber(u[e][o]))
                                return formula.error.v;
                            u[e][o] = parseFloat(u[e][o])
                        }
                    if (l[0].length != u.length)
                        return formula.error.v;
                    for (var d = l.length, f = u[0].length, m = [], g = 0; g < d; g++) {
                        for (var a = [], y = 0; y < f; y++) {
                            for (var v = 0, n = 0; n < l[0].length; n++)
                                v += l[g][n] * u[n][y];
                            a.push(v)
                        }
                        m.push(a)
                    }
                    return m
                } catch (b) {
                    var k = b;
                    return k = formula.errorInfo(k),
                        [formula.error.v, k]
                }
            },
            SUMPRODUCT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = funcMethods.getDataDyadicArr(t)
                    } else if (typeOf(t) == "object" && t.startCell != null)
                        l = funcMethods.getCellDataDyadicArr(t, "text");
                    else {
                        var a = [];
                        a.push(t),
                            l.push(a)
                    }
                    for (var e = 0; e < l.length; e++)
                        for (var o = 0; o < l[e].length; o++)
                            isRealNumber(l[e][o]) ? l[e][o] = parseFloat(l[e][o]) : l[e][o] = 0;
                    var s = l.length
                        , u = l[0].length;
                    if (arguments.length >= 2)
                        for (var e = 1; e < arguments.length; e++) {
                            var d = arguments[e]
                                , f = [];
                            if (typeOf(d) == "array") {
                                if (typeOf(d[0]) == "array" && !funcMethods.isDyadicArr(d))
                                    return formula.error.v;
                                f = funcMethods.getDataDyadicArr(d)
                            } else if (typeOf(d) == "object" && d.startCell != null)
                                f = funcMethods.getCellDataDyadicArr(d, "text");
                            else {
                                var a = [];
                                a.push(d),
                                    f.push(a)
                            }
                            if (f.length != s || f[0].length != u)
                                return formula.error.v;
                            for (var m = 0; m < s; m++)
                                for (var g = 0; g < u; g++)
                                    isRealNumber(f[m][g]) ? l[m][g] = l[m][g] * parseFloat(f[m][g]) : l[m][g] = 0
                        }
                    for (var y = 0, m = 0; m < s; m++)
                        for (var g = 0; g < u; g++)
                            y += l[m][g];
                    return y
                } catch (k) {
                    var v = k;
                    return v = formula.errorInfo(v),
                        [formula.error.v, v]
                }
            },
            ISFORMULA: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0], l;
                    return typeOf(t) == "object" && t.startCell != null ? t.data == null ? !1 : (typeOf(t.data) == "array" ? l = t.data[0][0] : l = t.data,
                        l != null && l.f != null) : formula.error.v
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            CELL: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0], l;
                    if (typeOf(t) == "array")
                        if (typeOf(t[0]) == "array") {
                            if (!funcMethods.isDyadicArr(t))
                                return formula.error.v;
                            l = t[0][0]
                        } else
                            l = t[0];
                    else if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return formula.error.v;
                        if (typeOf(t.data) == "array")
                            return formula.error.v;
                        if (l = t.data.v,
                            isRealNull(l))
                            return formula.error.v
                    } else
                        l = t;
                    var a = arguments[1], o;
                    if (typeOf(a) == "object" && a.startCell != null)
                        o = a.startCell;
                    else
                        return formula.error.v;
                    if (["address", "col", "color", "contents", "filename", "format", "parentheses", "prefix", "protect", "row", "type", "width"].indexOf(l) == -1)
                        return formula.error.v;
                    var s = getAllSheets()[sheetPosition(store.currentSheetIndex)]
                        , u = formula.getcellrange(o)
                        , d = u.row[0]
                        , f = u.column[0];
                    let y = getAllSheets(), v = sheetPosition(store.calculateSheetIndex), k = y[v].data, b;
                    switch (formula.execFunctionGlobalData != null && formula.execFunctionGlobalData[d + "_" + f + "_" + store.calculateSheetIndex] != null ? b = formula.execFunctionGlobalData[d + "_" + f + "_" + store.calculateSheetIndex].v : k[d][f] != null && k[d][f].v != null && k[d][f].v != "" ? (b = k[d][f],
                        b instanceof Object && (b = b.v)) : b = 0,
                    l) {
                        case "address":
                            return o;
                        case "col":
                            return f + 1;
                        case "color":
                            return 0;
                        case "contents":
                            return b;
                        case "filename":
                            return s.name;
                        case "format":
                            return k[d][f] == null || k[d][f].ct == null ? "G" : k[d][f].ct.fa;
                        case "parentheses":
                            return k[d][f] == null || k[d][f].v == null || k[d][f].v == "" ? 0 : k[d][f].v > 0 ? 1 : 0;
                        case "prefix":
                            return b == 0 ? "" : k[d][f].ht == 0 ? "^" : k[d][f].ht == 1 ? "'" : k[d][f].ht == 2 ? '"' : "";
                        case "protect":
                            return 0;
                        case "row":
                            return d + 1;
                        case "type":
                            return b == 0 ? "b" : "l";
                        case "width":
                            var m = s.config;
                            return m.columnlen != null && f in m.columnlen ? m.columnlen[f] : store.defaultcollen
                    }
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            NA: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    return formula.error.na
                } catch (l) {
                    var t = l;
                    return t = formula.errorInfo(t),
                        [formula.error.v, t]
                }
            },
            ERROR_TYPE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0], l;
                    if (typeOf(t) == "array")
                        if (typeOf(t[0]) == "array") {
                            if (!funcMethods.isDyadicArr(t))
                                return formula.error.v;
                            l = t[0][0]
                        } else
                            l = t[0];
                    else if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return formula.error.na;
                        if (typeOf(t.data) == "array") {
                            if (l = t.data[0][0],
                                l == null || isRealNull(l.v))
                                return formula.error.na;
                            l = l.v
                        } else {
                            if (isRealNull(t.data.v))
                                return formula.error.na;
                            l = t.data.v
                        }
                    } else
                        l = t;
                    var a = {
                        "#NULL!": 1,
                        "#DIV/0!": 2,
                        "#VALUE!": 3,
                        "#REF!": 4,
                        "#NAME?": 5,
                        "#NUM!": 6,
                        "#N/A": 7,
                        "#GETTING_DATA": 8
                    };
                    return l in a ? a[l] : formula.error.na
                } catch (s) {
                    var o = s;
                    return o = formula.errorInfo(o),
                        [formula.error.v, o]
                }
            },
            ISBLANK: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0], l;
                    //return L(t) == "object" && t.startCell != null ? t.data == null : !1
                    if (typeOf(t) == "object" && t.startCell !== null) {
                        if (t.data === null || t.data.v === undefined) {
                            return true;
                        }
                        return false; // or whatever logic you need
                    }

                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            ISERR: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0], l;
                    if (typeOf(t) == "array")
                        if (typeOf(t[0]) == "array") {
                            if (!funcMethods.isDyadicArr(t))
                                return formula.error.v;
                            l = t[0][0]
                        } else
                            l = t[0];
                    else if (typeOf(t) == "object" && t.startCell != null) {
                        if (typeOf(t.data) == "array")
                            return !0;
                        if (t.data == null || isRealNull(t.data.v))
                            return !1;
                        l = t.data.v
                    } else
                        l = t;
                    return ["#VALUE!", "#REF!", "#DIV/0!", "#NUM!", "#NAME?", "#NULL!"].indexOf(l) > -1
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            ISERROR: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0], l;
                    if (typeOf(t) == "array")
                        if (typeOf(t[0]) == "array") {
                            if (!funcMethods.isDyadicArr(t))
                                return formula.error.v;
                            l = t[0][0]
                        } else
                            l = t[0];
                    else if (typeOf(t) == "object" && t.startCell != null) {
                        if (typeOf(t.data) == "array")
                            return !0;
                        if (t.data == null || isRealNull(t.data.v))
                            return !1;
                        l = t.data.v
                    } else
                        l = t;
                    return ["#N/A", "#VALUE!", "#REF!", "#DIV/0!", "#NUM!", "#NAME?", "#NULL!"].indexOf(l) > -1
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            ISLOGICAL: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0], l;
                    if (typeOf(t) == "array")
                        if (typeOf(t[0]) == "array") {
                            if (!funcMethods.isDyadicArr(t))
                                return formula.error.v;
                            l = t[0][0]
                        } else
                            l = t[0];
                    else if (typeOf(t) == "object" && t.startCell != null) {
                        if (typeOf(t.data) == "array" || t.data == null || isRealNull(t.data.v))
                            return !1;
                        l = t.data.v
                    } else
                        l = t;
                    return l.toString().toLowerCase() == "true" || l.toString().toLowerCase() == "false"
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            ISNA: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0], l;
                    if (typeOf(t) == "array")
                        if (typeOf(t[0]) == "array") {
                            if (!funcMethods.isDyadicArr(t))
                                return formula.error.v;
                            l = t[0][0]
                        } else
                            l = t[0];
                    else if (typeOf(t) == "object" && t.startCell != null) {
                        if (typeOf(t.data) == "array" || t.data == null || isRealNull(t.data.v))
                            return !1;
                        l = t.data.v
                    } else
                        l = t;
                    return l.toString() == "#N/A"
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            ISNONTEXT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0], l;
                    if (typeOf(t) == "array")
                        if (typeOf(t[0]) == "array") {
                            if (!funcMethods.isDyadicArr(t))
                                return formula.error.v;
                            l = t[0][0]
                        } else
                            l = t[0];
                    else if (typeOf(t) == "object" && t.startCell != null) {
                        if (typeOf(t.data) == "array" || t.data == null || isRealNull(t.data.v))
                            return !0;
                        l = t.data.v
                    } else
                        l = t;
                    return ["#N/A", "#VALUE!", "#REF!", "#DIV/0!", "#NUM!", "#NAME?", "#NULL!"].indexOf(l) > -1 || l.toString().toLowerCase() == "true" || l.toString().toLowerCase() == "false" ? !0 : !!isRealNumber(l)
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            ISNUMBER: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0], l;
                    if (typeOf(t) == "array")
                        if (typeOf(t[0]) == "array") {
                            if (!funcMethods.isDyadicArr(t))
                                return formula.error.v;
                            l = t[0][0]
                        } else
                            l = t[0];
                    else if (typeOf(t) == "object" && t.startCell != null) {
                        if (typeOf(t.data) == "array" || t.data == null || isRealNull(t.data.v))
                            return !1;
                        l = t.data.v
                    } else
                        l = t;
                    return !!isRealNumber(l)
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            ISREF: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    return typeOf(arguments[0]) == "object" && arguments[0].startCell != null
                } catch (l) {
                    var t = l;
                    return t = formula.errorInfo(t),
                        [formula.error.v, t]
                }
            },
            ISTEXT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0], l;
                    if (typeOf(t) == "array")
                        if (typeOf(t[0]) == "array") {
                            if (!funcMethods.isDyadicArr(t))
                                return formula.error.v;
                            l = t[0][0]
                        } else
                            l = t[0];
                    else if (typeOf(t) == "object" && t.startCell != null) {
                        if (typeOf(t.data) == "array" || t.data == null || isRealNull(t.data.v))
                            return !1;
                        l = t.data.v
                    } else
                        l = t;
                    return ["#N/A", "#VALUE!", "#REF!", "#DIV/0!", "#NUM!", "#NAME?", "#NULL!"].indexOf(l) > -1 || l.toString().toLowerCase() == "true" || l.toString().toLowerCase() == "false" ? !1 : !isRealNumber(l)
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            TYPE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0], l;
                    if (typeOf(t) == "array")
                        return 64;
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (typeOf(t.data) == "array")
                            return 16;
                        if (t.data == null || isRealNull(t.data.v))
                            return 1;
                        l = t.data.v
                    } else
                        l = t;
                    return ["#N/A", "#VALUE!", "#REF!", "#DIV/0!", "#NUM!", "#NAME?", "#NULL!"].indexOf(l) > -1 ? 16 : l.toString().toLowerCase() == "true" || l.toString().toLowerCase() == "false" ? 4 : isRealNumber(l) ? 1 : 2
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            N: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0], l;
                    if (typeOf(t) == "array")
                        if (typeOf(t[0]) == "array") {
                            if (!funcMethods.isDyadicArr(t))
                                return formula.error.v;
                            l = t[0][0]
                        } else
                            l = t[0];
                    else if (typeOf(t) == "object" && t.startCell != null)
                        if (typeOf(t.data) == "array") {
                            if (l = t.data[0][0],
                                l == null || isRealNull(l.v))
                                return 0;
                            l = l.v
                        } else {
                            if (t.data == null || isRealNull(t.data.v))
                                return 0;
                            l = t.data.v
                        }
                    else
                        l = t;
                    return ["#N/A", "#VALUE!", "#REF!", "#DIV/0!", "#NUM!", "#NAME?", "#NULL!"].indexOf(l) > -1 ? l : l.toString().toLowerCase() == "true" || l.toString().toLowerCase() == "false" ? l.toString().toLowerCase() == "true" ? 1 : 0 : isRealNumber(l) ? parseFloat(l) : 0
                } catch (o) {
                    var a = o;
                    return a = formula.errorInfo(a),
                        [formula.error.v, a]
                }
            },
            TO_DATE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        mt("yyyy-mm-dd", t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            TO_PURE_NUMBER: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    return isErrorValue(t) ? t : (0,
                        j.default)(t).isValid() ? generateCellValue(t)[2] : (0,
                            Ui.default)(t).value() == null ? t : (0,
                                Ui.default)(t).value()
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            TO_TEXT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0], "text");
                    return isErrorValue(t) ? t : mt("@", t)
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            TO_DOLLARS: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        mt("$ 0.00", t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            TO_PERCENT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(t) ? t : isRealNumber(t) ? (t = parseFloat(t),
                        mt("0%", t)) : formula.error.v
                } catch (a) {
                    var l = a;
                    return l = formula.errorInfo(l),
                        [formula.error.v, l]
                }
            },
            DGET: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return formula.error.v;
                        l = funcMethods.getCellDataDyadicArr(t, "text")
                    } else
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(a))
                        return a;
                    if (isRealNull(a))
                        return formula.error.v;
                    var o = arguments[2]
                        , s = [];
                    if (typeOf(o) == "object" && o.startCell != null) {
                        if (o.data == null)
                            return formula.error.v;
                        s = funcMethods.getCellDataDyadicArr(o, "text")
                    } else
                        return formula.error.v;
                    if (!isRealNumber(a) && typeOf(a) !== "string")
                        return formula.error.v;
                    var u = funcMethods.findResultIndex(l, s)
                        , d = [];
                    if (typeOf(a) === "string") {
                        var f = funcMethods.findField(l, a);
                        d = funcMethods.rest(l[f])
                    } else
                        d = funcMethods.rest(l[a]);
                    return u.length === 0 ? formula.error.v : u.length > 1 ? formula.error.nm : d[u[0]]
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            DMAX: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return formula.error.v;
                        l = funcMethods.getCellDataDyadicArr(t, "text")
                    } else
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(a))
                        return a;
                    if (isRealNull(a))
                        return formula.error.v;
                    var o = arguments[2]
                        , s = [];
                    if (typeOf(o) == "object" && o.startCell != null) {
                        if (o.data == null)
                            return formula.error.v;
                        s = funcMethods.getCellDataDyadicArr(o, "text")
                    } else
                        return formula.error.v;
                    if (!isRealNumber(a) && typeOf(a) !== "string")
                        return formula.error.v;
                    var u = funcMethods.findResultIndex(l, s)
                        , d = [];
                    if (typeOf(a) === "string") {
                        var f = funcMethods.findField(l, a);
                        d = funcMethods.rest(l[f])
                    } else
                        d = funcMethods.rest(l[a]);
                    for (var m = d[u[0]], e = 1; e < u.length; e++)
                        m < d[u[e]] && (m = d[u[e]]);
                    return m
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            DMIN: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return formula.error.v;
                        l = funcMethods.getCellDataDyadicArr(t, "text")
                    } else
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(a))
                        return a;
                    if (isRealNull(a))
                        return formula.error.v;
                    var o = arguments[2]
                        , s = [];
                    if (typeOf(o) == "object" && o.startCell != null) {
                        if (o.data == null)
                            return formula.error.v;
                        s = funcMethods.getCellDataDyadicArr(o, "text")
                    } else
                        return formula.error.v;
                    if (!isRealNumber(a) && typeOf(a) !== "string")
                        return formula.error.v;
                    var u = findResultIndex(l, s)
                        , d = [];
                    if (typeOf(a) === "string") {
                        var f = findField(l, a);
                        d = rest(l[f])
                    } else
                        d = rest(l[a]);
                    for (var m = d[u[0]], e = 1; e < u.length; e++)
                        m > d[u[e]] && (m = d[u[e]]);
                    return m
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            DAVERAGE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return formula.error.v;
                        l = funcMethods.getCellDataDyadicArr(t, "text")
                    } else
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(a))
                        return a;
                    if (isRealNull(a))
                        return formula.error.v;
                    var o = arguments[2]
                        , s = [];
                    if (typeOf(o) == "object" && o.startCell != null) {
                        if (o.data == null)
                            return formula.error.v;
                        s = funcMethods.getCellDataDyadicArr(o, "text")
                    } else
                        return formula.error.v;
                    if (!isRealNumber(a) && typeOf(a) !== "string")
                        return formula.error.v;
                    var u = funcMethods.findResultIndex(l, s)
                        , d = [];
                    if (typeOf(a) === "string") {
                        var f = funcMethods.findField(l, a);
                        d = funcMethods.rest(l[f])
                    } else
                        d = funcMethods.rest(l[a]);
                    for (var m = 0, e = 0; e < u.length; e++)
                        m += d[u[e]];
                    return u.length === 0 ? formula.error.d : m / u.length
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            DCOUNT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return formula.error.v;
                        l = funcMethods.getCellDataDyadicArr(t, "text")
                    } else
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(a))
                        return a;
                    if (isRealNull(a))
                        return formula.error.v;
                    var o = arguments[2]
                        , s = [];
                    if (typeOf(o) == "object" && o.startCell != null) {
                        if (o.data == null)
                            return formula.error.v;
                        s = funcMethods.getCellDataDyadicArr(o, "text")
                    } else
                        return formula.error.v;
                    if (!isRealNumber(a) && typeOf(a) !== "string")
                        return formula.error.v;
                    var u = funcMethods.findResultIndex(l, s)
                        , d = [];
                    if (typeOf(a) === "string") {
                        var f = funcMethods.findField(l, a);
                        d = funcMethods.rest(l[f])
                    } else
                        d = funcMethods.rest(l[a]);
                    for (var m = [], e = 0; e < u.length; e++)
                        m[e] = d[u[e]];
                    return window.luckysheet_function.COUNT.f.apply(window.luckysheet_function.COUNT, m)
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            DCOUNTA: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return formula.error.v;
                        l = funcMethods.getCellDataDyadicArr(t, "text")
                    } else
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(a))
                        return a;
                    if (isRealNull(a))
                        return formula.error.v;
                    var o = arguments[2]
                        , s = [];
                    if (typeOf(o) == "object" && o.startCell != null) {
                        if (o.data == null)
                            return formula.error.v;
                        s = funcMethods.getCellDataDyadicArr(o, "text")
                    } else
                        return formula.error.v;
                    if (!isRealNumber(a) && typeOf(a) !== "string")
                        return formula.error.v;
                    var u = funcMethods.findResultIndex(l, s)
                        , d = [];
                    if (typeOf(a) === "string") {
                        var f = funcMethods.findField(l, a);
                        d = funcMethods.rest(l[f])
                    } else
                        d = funcMethods.rest(l[a]);
                    for (var m = [], e = 0; e < u.length; e++)
                        m[e] = d[u[e]];
                    return window.luckysheet_function.COUNTA.f.apply(window.luckysheet_function.COUNTA, m)
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            DPRODUCT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return formula.error.v;
                        l = funcMethods.getCellDataDyadicArr(t, "text")
                    } else
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(a))
                        return a;
                    if (isRealNull(a))
                        return formula.error.v;
                    var o = arguments[2]
                        , s = [];
                    if (typeOf(o) == "object" && o.startCell != null) {
                        if (o.data == null)
                            return formula.error.v;
                        s = funcMethods.getCellDataDyadicArr(o, "text")
                    } else
                        return formula.error.v;
                    if (!isRealNumber(a) && typeOf(a) !== "string")
                        return formula.error.v;
                    var u = funcMethods.findResultIndex(l, s)
                        , d = [];
                    if (typeOf(a) === "string") {
                        var f = funcMethods.findField(l, a);
                        d = funcMethods.rest(l[f])
                    } else
                        d = funcMethods.rest(l[a]);
                    for (var m = [], e = 0; e < u.length; e++)
                        m[e] = d[u[e]];
                    m = funcMethods.compact(m);
                    var g = 1;
                    for (e = 0; e < m.length; e++)
                        g *= m[e];
                    return g
                } catch (v) {
                    var y = v;
                    return y = formula.errorInfo(y),
                        [formula.error.v, y]
                }
            },
            DSTDEV: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return formula.error.v;
                        l = funcMethods.getCellDataDyadicArr(t, "text")
                    } else
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(a))
                        return a;
                    if (isRealNull(a))
                        return formula.error.v;
                    var o = arguments[2]
                        , s = [];
                    if (typeOf(o) == "object" && o.startCell != null) {
                        if (o.data == null)
                            return formula.error.v;
                        s = funcMethods.getCellDataDyadicArr(o, "text")
                    } else
                        return formula.error.v;
                    if (!isRealNumber(a) && typeOf(a) !== "string")
                        return formula.error.v;
                    var u = funcMethods.findResultIndex(l, s)
                        , d = [];
                    if (typeOf(a) === "string") {
                        var f = funcMethods.findField(l, a);
                        d = funcMethods.rest(l[f])
                    } else
                        d = funcMethods.rest(l[a]);
                    for (var m = [], e = 0; e < u.length; e++)
                        m[e] = d[u[e]];
                    return m = funcMethods.compact(m),
                        window.luckysheet_function.STDEVA.f.apply(window.luckysheet_function.STDEVA, m)
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            DSTDEVP: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return formula.error.v;
                        l = funcMethods.getCellDataDyadicArr(t, "text")
                    } else
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(a))
                        return a;
                    if (isRealNull(a))
                        return formula.error.v;
                    var o = arguments[2]
                        , s = [];
                    if (typeOf(o) == "object" && o.startCell != null) {
                        if (o.data == null)
                            return formula.error.v;
                        s = funcMethods.getCellDataDyadicArr(o, "text")
                    } else
                        return formula.error.v;
                    if (!isRealNumber(a) && typeOf(a) !== "string")
                        return formula.error.v;
                    var u = funcMethods.findResultIndex(l, s)
                        , d = [];
                    if (typeOf(a) === "string") {
                        var f = funcMethods.findField(l, a);
                        d = funcMethods.rest(l[f])
                    } else
                        d = funcMethods.rest(l[a]);
                    for (var m = [], e = 0; e < u.length; e++)
                        m[e] = d[u[e]];
                    return m = funcMethods.compact(m),
                        window.luckysheet_function.STDEVP.f.apply(window.luckysheet_function.STDEVP, m)
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            DSUM: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return formula.error.v;
                        l = funcMethods.getCellDataDyadicArr(t, "text")
                    } else
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(a))
                        return a;
                    if (isRealNull(a))
                        return formula.error.v;
                    var o = arguments[2]
                        , s = [];
                    if (typeOf(o) == "object" && o.startCell != null) {
                        if (o.data == null)
                            return formula.error.v;
                        s = funcMethods.getCellDataDyadicArr(o, "text")
                    } else
                        return formula.error.v;
                    if (!isRealNumber(a) && typeOf(a) !== "string")
                        return formula.error.v;
                    var u = funcMethods.findResultIndex(l, s)
                        , d = [];
                    if (typeOf(a) === "string") {
                        var f = funcMethods.findField(l, a);
                        d = funcMethods.rest(l[f])
                    } else
                        d = funcMethods.rest(l[a]);
                    for (var m = [], e = 0; e < u.length; e++)
                        m[e] = d[u[e]];
                    m = funcMethods.compact(m);
                    var g = 0;
                    for (e = 0; e < m.length; e++)
                        g += m[e];
                    return g
                } catch (v) {
                    var y = v;
                    return y = formula.errorInfo(y),
                        [formula.error.v, y]
                }
            },
            DVAR: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return formula.error.v;
                        l = funcMethods.getCellDataDyadicArr(t, "text")
                    } else
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(a))
                        return a;
                    if (isRealNull(a))
                        return formula.error.v;
                    var o = arguments[2]
                        , s = [];
                    if (typeOf(o) == "object" && o.startCell != null) {
                        if (o.data == null)
                            return formula.error.v;
                        s = funcMethods.getCellDataDyadicArr(o, "text")
                    } else
                        return formula.error.v;
                    if (!isRealNumber(a) && typeOf(a) !== "string")
                        return formula.error.v;
                    var u = funcMethods.findResultIndex(l, s)
                        , d = [];
                    if (typeOf(a) === "string") {
                        var f = funcMethods.findField(l, a);
                        d = funcMethods.rest(l[f])
                    } else
                        d = funcMethods.rest(l[a]);
                    for (var m = [], e = 0; e < u.length; e++)
                        m[e] = d[u[e]];
                    return m = funcMethods.compact(m),
                        window.luckysheet_function.VAR_S.f.apply(window.luckysheet_function.VAR_S, m)
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            DVARP: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "object" && t.startCell != null) {
                        if (t.data == null)
                            return formula.error.v;
                        l = funcMethods.getCellDataDyadicArr(t, "text")
                    } else
                        return formula.error.v;
                    var a = funcMethods.getFirstValue(arguments[1], "text");
                    if (isErrorValue(a))
                        return a;
                    if (isRealNull(a))
                        return formula.error.v;
                    var o = arguments[2]
                        , s = [];
                    if (typeOf(o) == "object" && o.startCell != null) {
                        if (o.data == null)
                            return formula.error.v;
                        s = funcMethods.getCellDataDyadicArr(o, "text")
                    } else
                        return formula.error.v;
                    if (!isRealNumber(a) && typeOf(a) !== "string")
                        return formula.error.v;
                    var u = funcMethods.findResultIndex(l, s)
                        , d = [];
                    if (typeOf(a) === "string") {
                        var f = funcMethods.findField(l, a);
                        d = funcMethods.rest(l[f])
                    } else
                        d = funcMethods.rest(l[a]);
                    for (var m = [], e = 0; e < u.length; e++)
                        m[e] = d[u[e]];
                    return m = funcMethods.compact(m),
                        window.luckysheet_function.VAR_P.f.apply(window.luckysheet_function.VAR_P, m)
                } catch (y) {
                    var g = y;
                    return g = formula.errorInfo(g),
                        [formula.error.v, g]
                }
            },
            LINESPLINES: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = formula.colorList
                        , s = arguments[0]
                        , u = arguments[1]
                        , d = arguments[2]
                        , f = arguments[3]
                        , m = arguments[4]
                        , g = arguments[5]
                        , y = arguments[6]
                        , v = arguments[7];
                    let R = getAllSheets()
                        , I = sheetPosition(store.calculateSheetIndex)
                        , F = R[I].data;
                    var k = formula.readCellDataToOneArray(s)
                        , b = be.getCellRealSize(F, t, l)
                        , w = b[0]
                        , x = b[1]
                        , C = {};
                    d == null && (d = 1),
                        C.lineWidth = d,
                        C.offsetY = d + 1,
                        C.height = x - (d + 1),
                        C.width = w;
                    var S = function (N, D) {
                        D && (typeof D == "number" && (D > 19 && (D = D % 20),
                            D = o[D]),
                            C[N] = D)
                    };
                    if (u == null && (u = "#2ec7c9"),
                        S("lineColor", u),
                        C.fillColor = 0,
                        f)
                        if (typeof f == "string") {
                            f = f.toLowerCase();
                            var _ = null;
                            f == "min" ? _ = window.luckysheet_function.MIN.f({
                                data: k
                            }) : f == "max" ? _ = window.luckysheet_function.MAX.f({
                                data: k
                            }) : f == "avg" || f == "mean" ? _ = window.luckysheet_function.AVERAGE.f({
                                data: k
                            }) : f == "median" && (_ = window.luckysheet_function.MEDIAN.f({
                                data: k
                            })),
                                _ && (C.normalRangeMin = _,
                                    C.normalRangeMax = _)
                        } else
                            C.normalRangeMin = f,
                                C.normalRangeMax = f;
                    m == null && (m = "#000"),
                        S("normalRangeColor", m),
                        S("maxSpotColor", g),
                        S("minSpotColor", y),
                        v == null && (v = "1.5"),
                        C.spotRadius = v;
                    var T = Kl.init(k, C);
                    return T
                } catch (R) {
                    var A = R;
                    return A = formula.errorInfo(A),
                        [formula.error.v, A]
                }
            },
            AREASPLINES: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = formula.colorList
                        , s = arguments[0]
                        , u = arguments[1]
                        , d = arguments[2]
                        , f = arguments[3]
                        , m = arguments[4]
                        , g = arguments[5]
                        , y = formula.readCellDataToOneArray(s);
                    let T = getAllSheets()
                        , A = sheetPosition(store.calculateSheetIndex)
                        , R = T[A].data;
                    var v = be.getCellRealSize(R, t, l)
                        , k = v[0]
                        , b = v[1]
                        , w = {};
                    f == null && (f = 1),
                        w.lineWidth = f,
                        w.offsetY = f + 1,
                        w.height = b - (f + 1),
                        w.width = k;
                    var x = function (I, F) {
                        F && (typeof F == "number" && (F > 19 && (F = F % 20),
                            F = o[F]),
                            w[I] = F)
                    };
                    if (u == null && (u = "#2ec7c9"),
                        x("lineColor", u),
                        x("fillColor", d),
                        f == null && (f = "1"),
                        w.lineWidth = f,
                        m)
                        if (typeof m == "string") {
                            m = m.toLowerCase();
                            var C = null;
                            m == "min" ? C = window.luckysheet_function.MIN.f({
                                data: y
                            }) : m == "max" ? C = window.luckysheet_function.MAX.f({
                                data: y
                            }) : m == "avg" || m == "mean" ? C = window.luckysheet_function.AVERAGE.f({
                                data: y
                            }) : m == "median" && (C = window.luckysheet_function.MEDIAN.f({
                                data: y
                            })),
                                C && (w.normalRangeMin = C,
                                    w.normalRangeMax = C)
                        } else
                            w.normalRangeMin = m,
                                w.normalRangeMax = m;
                    g == null && (g = "#000"),
                        x("normalRangeColor", g);
                    var S = Kl.init(y, w);
                    return S
                } catch (T) {
                    var _ = T;
                    return _ = formula.errorInfo(_),
                        [formula.error.v, _]
                }
            },
            COLUMNSPLINES: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = formula.colorList
                        , s = arguments[0]
                        , u = formula.readCellDataToOneArray(s);
                    let _ = getAllSheets()
                        , T = sheetPosition(store.calculateSheetIndex)
                        , A = _[T].data;
                    var d = be.getCellRealSize(A, t, l)
                        , f = d[0]
                        , m = d[1]
                        , g = {};
                    g.height = m,
                        g.width = f;
                    var y = function (R, I) {
                        I && (typeof I == "number" && (I > 19 && (I = I % 20),
                            I = o[I]),
                            g[R] = I)
                    }
                        , v = arguments[1]
                        , k = arguments[2]
                        , b = arguments[3]
                        , w = arguments[4];
                    g.type = "column",
                        v == null && (v = "1"),
                        g.barSpacing = v,
                        k == null && (k = "#fc5c5c"),
                        y("barColor", k),
                        b == null && (b = "#97b552"),
                        y("negBarColor", b),
                        w == null || w === !1 || typeof w != "number" ? g.chartRangeMax = void 0 : g.chartRangeMax = w;
                    var x = formula.sparklinesColorMap(arguments);
                    x && (g.colorMap = x);
                    var C = Kl.init(u, g);
                    return C
                } catch (_) {
                    var S = _;
                    return S = formula.errorInfo(S),
                        [formula.error.v, S]
                }
            },
            STACKCOLUMNSPLINES: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = formula.colorList
                        , s = arguments[0]
                        , u = []
                        , d = [];
                    if (s != null && s.data != null && (d = s.data),
                        typeOf(d) == "array")
                        d = formula.getPureValueByData(d);
                    else {
                        if (typeOf(d) == "object")
                            return d = d.v,
                                [d];
                        /\{.*?\}/.test(d) && (d = d.replace(/\{/g, "[").replace(/\}/g, "]")),
                            d = new Function("return " + d)()
                    }
                    var f = arguments[1]
                        , m = d.length;
                    if (f == null || !!f)
                        for (var g = 0; g < d[0].length; g++) {
                            for (var y = "", v = 0; v < d.length; v++)
                                y += d[v][g] + ":";
                            y = y.substr(0, y.length - 1),
                                u.push(y)
                        }
                    else {
                        for (var v = 0; v < d.length; v++) {
                            for (var k = "", g = 0; g < d[0].length; g++)
                                k += d[v][g] + ":";
                            k = k.substr(0, k.length - 1),
                                u.push(k)
                        }
                        var m = d[0].length
                    }
                    let F = getAllSheets()
                        , N = sheetPosition(store.calculateSheetIndex)
                        , D = F[N].data;
                    var b = be.getCellRealSize(D, t, l)
                        , w = b[0]
                        , x = b[1]
                        , C = {};
                    C.height = x,
                        C.width = w;
                    var S = function (E, P) {
                        P && (typeof P == "number" && (P > 19 && (P = P % 20),
                            P = o[P]),
                            C[E] = P)
                    }
                        , _ = arguments[2]
                        , T = arguments[3];
                    C.type = "column",
                        _ == null && (_ = "1"),
                        C.barSpacing = _,
                        T == null || T === !1 || typeof T != "number" ? C.chartRangeMax = void 0 : C.chartRangeMax = T;
                    var A = formula.sparklinesColorMap(arguments, 4);
                    A && (C.colorMap = A);
                    var R = Kl.init(u, C);
                    return R
                } catch (F) {
                    var I = F;
                    return I = formula.errorInfo(I),
                        [formula.error.v, I]
                }
            },
            BARSPLINES: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = formula.colorList
                        , s = arguments[0]
                        , u = formula.readCellDataToOneArray(s);
                    let _ = getAllSheets()
                        , T = sheetPosition(store.calculateSheetIndex)
                        , A = _[T].data;
                    var d = be.getCellRealSize(A, t, l)
                        , f = d[0]
                        , m = d[1]
                        , g = {};
                    g.height = m,
                        g.width = f;
                    var y = function (R, I) {
                        I && (typeof I == "number" && (I > 19 && (I = I % 20),
                            I = o[I]),
                            g[R] = I)
                    }
                        , v = arguments[1]
                        , k = arguments[2]
                        , b = arguments[3]
                        , w = arguments[4];
                    g.type = "bar",
                        v == null && (v = "1"),
                        g.barSpacing = v,
                        k == null && (k = "#fc5c5c"),
                        y("barColor", k),
                        b == null && (b = "#97b552"),
                        y("negBarColor", b),
                        w == null || w === !1 || typeof w != "number" ? g.chartRangeMax = void 0 : g.chartRangeMax = w;
                    var x = formula.sparklinesColorMap(arguments);
                    x && (g.colorMap = x);
                    var C = Kl.init(u, g);
                    return C
                } catch (_) {
                    var S = _;
                    return S = formula.errorInfo(S),
                        [formula.error.v, S]
                }
            },
            STACKBARSPLINES: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = formula.colorList
                        , s = arguments[0]
                        , u = []
                        , d = [];
                    if (s != null && s.data != null && (d = s.data),
                        typeOf(d) == "array")
                        d = formula.getPureValueByData(d);
                    else {
                        if (typeOf(d) == "object")
                            return d = d.v,
                                [d];
                        /\{.*?\}/.test(d) && (d = d.replace(/\{/g, "[").replace(/\}/g, "]")),
                            d = new Function("return " + d)()
                    }
                    var f = arguments[1]
                        , m = d.length;
                    if (f == null || !!f)
                        for (var g = 0; g < d[0].length; g++) {
                            for (var y = "", v = 0; v < d.length; v++)
                                y += d[v][g] + ":";
                            y = y.substr(0, y.length - 1),
                                u.push(y)
                        }
                    else {
                        for (var v = 0; v < d.length; v++) {
                            for (var k = "", g = 0; g < d[0].length; g++)
                                k += d[v][g] + ":";
                            k = k.substr(0, k.length - 1),
                                u.push(k)
                        }
                        var m = d[0].length
                    }
                    let F = getAllSheets()
                        , N = sheetPosition(store.calculateSheetIndex)
                        , D = F[N].data;
                    var b = be.getCellRealSize(D, t, l)
                        , w = b[0]
                        , x = b[1]
                        , C = {};
                    C.height = x,
                        C.width = w;
                    var S = function (E, P) {
                        P && (typeof P == "number" && (P > 19 && (P = P % 20),
                            P = o[P]),
                            C[E] = P)
                    }
                        , _ = arguments[2]
                        , T = arguments[3];
                    C.type = "bar",
                        _ == null && (_ = "1"),
                        C.barSpacing = _,
                        T == null || T === !1 || typeof T != "number" ? C.chartRangeMax = void 0 : C.chartRangeMax = T;
                    var A = formula.sparklinesColorMap(arguments, 4);
                    A && (C.colorMap = A);
                    var R = Kl.init(u, C);
                    return R
                } catch (F) {
                    var I = F;
                    return I = formula.errorInfo(I),
                        [formula.error.v, I]
                }
            },
            DISCRETESPLINES: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = formula.colorList
                        , s = arguments[0]
                        , u = formula.readCellDataToOneArray(s);
                    let C = getAllSheets()
                        , S = sheetPosition(store.calculateSheetIndex)
                        , _ = C[S].data;
                    var d = be.getCellRealSize(_, t, l)
                        , f = d[0]
                        , m = d[1]
                        , g = {};
                    g.height = m,
                        g.width = f;
                    var y = function (T, A) {
                        A && (typeof A == "number" && (A > 19 && (A = A % 20),
                            A = o[A]),
                            g[T] = A)
                    }
                        , v = arguments[1]
                        , k = arguments[2]
                        , b = arguments[3];
                    g.type = "discrete",
                        v == null && (v = 0),
                        g.thresholdValue = v,
                        k == null && (k = "#2ec7c9"),
                        y("lineColor", k),
                        b == null && (b = "#fc5c5c"),
                        y("thresholdColor", b);
                    var w = Kl.init(u, g);
                    return w
                } catch (C) {
                    var x = C;
                    return x = formula.errorInfo(x),
                        [formula.error.v, x]
                }
            },
            TRISTATESPLINES: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = formula.colorList
                        , s = arguments[0]
                        , u = formula.readCellDataToOneArray(s);
                    let _ = getAllSheets()
                        , T = sheetPosition(store.calculateSheetIndex)
                        , A = _[T].data;
                    var d = be.getCellRealSize(A, t, l)
                        , f = d[0]
                        , m = d[1]
                        , g = {};
                    g.height = m,
                        g.width = f;
                    var y = function (R, I) {
                        I && (typeof I == "number" && (I > 19 && (I = I % 20),
                            I = o[I]),
                            g[R] = I)
                    }
                        , v = arguments[1]
                        , k = arguments[2]
                        , b = arguments[3]
                        , w = arguments[4];
                    g.type = "tristate",
                        v == null && (v = "1"),
                        g.barSpacing = v,
                        k == null && (k = "#fc5c5c"),
                        y("barColor", k),
                        b == null && (b = "#97b552"),
                        y("negBarColor", b),
                        w == null && (w = "#999"),
                        y("zeroBarColor", w);
                    var x = formula.sparklinesColorMap(arguments);
                    x && (g.colorMap = x);
                    var C = Kl.init(u, g);
                    return C
                } catch (_) {
                    var S = _;
                    return S = formula.errorInfo(S),
                        [formula.error.v, S]
                }
            },
            PIESPLINES: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = formula.colorList
                        , s = arguments[0]
                        , u = formula.readCellDataToOneArray(s);
                    let S = getAllSheets()
                        , _ = sheetPosition(store.calculateSheetIndex)
                        , T = S[_].data;
                    var d = be.getCellRealSize(T, t, l)
                        , f = d[0]
                        , m = d[1]
                        , g = {};
                    g.height = m,
                        g.width = f;
                    var y = function (A, R) {
                        R && (typeof R == "number" && (R > 19 && (R = R % 20),
                            R = o[R]),
                            g[A] = R)
                    }
                        , v = arguments[1]
                        , k = arguments[2]
                        , b = arguments[3];
                    g.type = "pie",
                        v == null && (v = 0),
                        g.offset = v,
                        k == null && (k = 0),
                        y("borderWidth", k),
                        b == null && (b = "#97b552"),
                        y("borderColor", b);
                    var w = formula.sparklinesColorMap(arguments, 4);
                    w && (g.colorMap = w);
                    var x = Kl.init(u, g);
                    return x
                } catch (S) {
                    var C = S;
                    return C = formula.errorInfo(C),
                        [formula.error.v, C]
                }
            },
            BOXSPLINES: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = formula.colorList
                        , s = arguments[0]
                        , u = formula.readCellDataToOneArray(s);
                    let C = getAllSheets()
                        , S = sheetPosition(store.calculateSheetIndex)
                        , _ = C[S].data;
                    var d = be.getCellRealSize(_, t, l)
                        , f = d[0]
                        , m = d[1]
                        , g = {};
                    g.height = m,
                        g.width = f;
                    var y = function (T, A) {
                        A && (typeof A == "number" && (A > 19 && (A = A % 20),
                            A = o[A]),
                            g[T] = A)
                    }
                        , v = arguments[1]
                        , k = arguments[2]
                        , b = arguments[3];
                    g.type = "box",
                        v == null && (v = 1.5),
                        g.outlierIQR = v,
                        k == null ? k = 0 : y("target", k),
                        b == null && (b = 1.5),
                        y("spotRadius", b);
                    var w = Kl.init(u, g);
                    return w
                } catch (C) {
                    var x = C;
                    return x = formula.errorInfo(x),
                        [formula.error.v, x]
                }
            },
            BULLETSPLINES: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentFunction
                        , o = formula.colorList;
                    let w = getAllSheets()
                        , x = sheetPosition(store.calculateSheetIndex)
                        , C = w[x].data;
                    var s = be.getCellRealSize(C, t, l)
                        , u = s[0]
                        , d = s[1]
                        , f = {};
                    f.height = d,
                        f.width = u;
                    var m = function (S, _) {
                        _ && (typeof _ == "number" && (_ > 19 && (_ = _ % 20),
                            _ = o[_]),
                            f[S] = _)
                    }
                        , g = [];
                    getValues(arguments);
                    var y = formula.getValueByFuncData(arguments[0])
                        , v = formula.getValueByFuncData(arguments[1]);
                    g.push(y),
                        g.push(v);
                    for (var e = 2; e < arguments.length; e++)
                        g.push(formula.getValueByFuncData(arguments[e]));
                    f.type = "bullet";
                    var k = Kl.init(g, f);
                    return k
                } catch (w) {
                    var b = w;
                    return b = formula.errorInfo(b),
                        [formula.error.v, b]
                }
            },
            SORT: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = []
                        , a = 1
                        , o = 1;
                    if (typeOf(t) == "array")
                        if (typeOf(t[0]) == "array") {
                            if (!funcMethods.isDyadicArr(t))
                                return formula.error.v;
                            for (var e = 0; e < t.length; e++) {
                                for (var s = [], u = 0; u < t[e].length; u++) {
                                    var d = t[e][u];
                                    s.push(d)
                                }
                                l.push(s)
                            }
                            a = l.length,
                                o = l[0].length
                        } else {
                            for (var e = 0; e < t.length; e++) {
                                var d = t[e];
                                l.push(d)
                            }
                            a = l.length
                        }
                    else if (typeOf(t) == "object" && t.startCell != null)
                        if (t.data != null)
                            if (typeOf(t.data) == "array") {
                                for (var e = 0; e < t.data.length; e++) {
                                    for (var s = [], u = 0; u < t.data[e].length; u++)
                                        if (t.data[e][u] != null) {
                                            var d = t.data[e][u].v;
                                            isRealNull(d) && (d = 0),
                                                s.push(d)
                                        } else
                                            s.push(0);
                                    l.push(s)
                                }
                                a = l.length,
                                    o = l[0].length
                            } else {
                                var d = t.data.v;
                                isRealNull(d) && (d = 0),
                                    l.push(d)
                            }
                        else
                            l.push(0);
                    else {
                        var d = t;
                        l.push(d)
                    }
                    var f = 1;
                    if (arguments.length >= 2) {
                        if (f = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(f))
                            return f;
                        if (!isRealNumber(f))
                            return formula.error.v;
                        f = parseInt(f)
                    }
                    var m = 1;
                    if (arguments.length >= 3) {
                        if (m = funcMethods.getFirstValue(arguments[2]),
                            isErrorValue(m))
                            return m;
                        if (!isRealNumber(m))
                            return formula.error.v;
                        m = Math.floor(parseFloat(m))
                    }
                    var g = !1;
                    if (arguments.length == 4 && (g = funcMethods.getCellBoolen(arguments[3]),
                        isErrorValue(g)))
                        return g;
                    if (g) {
                        if (f < 1 || f > a)
                            return formula.error.v
                    } else if (f < 1 || f > o)
                        return formula.error.v;
                    if (m != 1 && m != -1)
                        return formula.error.v;
                    var y = function (b, w) {
                        if (typeOf(b) == "array" && (b = b[f - 1]),
                            typeOf(w) == "array" && (w = w[f - 1]),
                            !isNaN(b) && !isNaN(w))
                            return b - w;
                        if (isNaN(b))
                            if (isNaN(w)) {
                                if (b > w)
                                    return 1;
                                if (b < w)
                                    return -1
                            } else
                                return 1;
                        else
                            return -1
                    }
                        , v = function (b, w) {
                            if (typeOf(b) == "array" && (b = b[f - 1]),
                                typeOf(w) == "array" && (w = w[f - 1]),
                                !isNaN(b) && !isNaN(w))
                                return w - b;
                            if (isNaN(b))
                                if (isNaN(w)) {
                                    if (b > w)
                                        return -1;
                                    if (b < w)
                                        return 1
                                } else
                                    return -1;
                            else
                                return 1
                        };
                    return g ? (l = l[0].map(function (b, w) {
                        return l.map(function (x) {
                            return x[w]
                        })
                    }),
                        m == 1 && l.sort(y),
                        m == -1 && l.sort(v),
                        l = l[0].map(function (b, w) {
                            return l.map(function (x) {
                                return x[w]
                            })
                        })) : (m == 1 && l.sort(y),
                            m == -1 && l.sort(v)),
                        l
                } catch (b) {
                    var k = b;
                    return k = formula.errorInfo(k),
                        [formula.error.v, k]
                }
            },
            FILTER: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = funcMethods.getDataDyadicArr(t)
                    } else if (typeOf(t) == "object" && t.startCell != null)
                        l = funcMethods.getCellDataDyadicArr(t, "number");
                    else {
                        var a = [];
                        a.push(parseFloat(t)),
                            l.push(a)
                    }
                    var o = l.length
                        , s = l[0].length
                        , u = arguments[1]
                        , d = []
                        , f = "row";
                    if (typeOf(u) == "array")
                        if (typeOf(u[0]) == "array") {
                            if (!funcMethods.isDyadicArr(u))
                                return formula.error.v;
                            if (u.length > 1 && u[0].length > 1)
                                return formula.error.v;
                            if (u.length > 1) {
                                if (u.length != l.length)
                                    return formula.error.v;
                                f = "row";
                                for (var e = 0; e < u.length; e++) {
                                    var m = u[e][0];
                                    if (typeOf(m) != "boolean")
                                        if (typeOf(m) == "string" && (m.toLowerCase() == "true" || m.toLowerCase() == "false"))
                                            m.toLowerCase() == "true" ? m = !0 : m.toLowerCase() == "false" && (m = !1);
                                        else if (isRealNumber(m))
                                            m = parseFloat(m),
                                                m = m != 0;
                                        else
                                            return formula.error.v;
                                    d.push(m)
                                }
                            }
                            if (u[0].length > 1) {
                                if (u[0].length != l[0].length)
                                    return formula.error.v;
                                f = "col";
                                for (var e = 0; e < u[0].length; e++) {
                                    var m = u[0][e];
                                    if (typeOf(m) != "boolean")
                                        if (typeOf(m) == "string" && (m.toLowerCase() == "true" || m.toLowerCase() == "false"))
                                            m.toLowerCase() == "true" ? m = !0 : m.toLowerCase() == "false" && (m = !1);
                                        else if (isRealNumber(m))
                                            m = parseFloat(m),
                                                m = m != 0;
                                        else
                                            return formula.error.v;
                                    d.push(m)
                                }
                            }
                        } else {
                            if (u.length != l[0].length)
                                return formula.error.v;
                            f = "col";
                            for (var e = 0; e < u.length; e++) {
                                var m = u[e];
                                if (typeOf(m) != "boolean")
                                    if (typeOf(m) == "string" && (m.toLowerCase() == "true" || m.toLowerCase() == "false"))
                                        m.toLowerCase() == "true" ? m = !0 : m.toLowerCase() == "false" && (m = !1);
                                    else if (isRealNumber(m))
                                        m = parseFloat(m),
                                            m = m != 0;
                                    else
                                        return formula.error.v;
                                d.push(m)
                            }
                        }
                    else if (typeOf(u) == "object" && u.data != null && typeOf(u.data) == "array") {
                        if (u.data.length > 1 && u.data[0].length > 1)
                            return formula.error.v;
                        if (u.data.length > 1) {
                            if (u.data.length != l.length)
                                return formula.error.v;
                            f = "row";
                            for (var e = 0; e < u.data.length; e++) {
                                var m = u.data[e][0].v;
                                if (isRealNull(m) && (m = 0),
                                    typeOf(m) != "boolean")
                                    if (typeOf(m) == "string" && (m.toLowerCase() == "true" || m.toLowerCase() == "false"))
                                        m.toLowerCase() == "true" ? m = !0 : m.toLowerCase() == "false" && (m = !1);
                                    else if (isRealNumber(m))
                                        m = parseFloat(m),
                                            m = m != 0;
                                    else
                                        return formula.error.v;
                                d.push(m)
                            }
                        }
                        if (u.data[0].length > 1) {
                            if (u.data[0].length != l[0].length)
                                return formula.error.v;
                            f = "col";
                            for (var e = 0; e < u.data[0].length; e++) {
                                var m = u.data[0][e].v;
                                if (isRealNull(m) && (m = 0),
                                    typeOf(m) != "boolean")
                                    if (typeOf(m) == "string" && (m.toLowerCase() == "true" || m.toLowerCase() == "false"))
                                        m.toLowerCase() == "true" ? m = !0 : m.toLowerCase() == "false" && (m = !1);
                                    else if (isRealNumber(m))
                                        m = parseFloat(m),
                                            m = m != 0;
                                    else
                                        return formula.error.v;
                                d.push(m)
                            }
                        }
                    } else
                        return formula.error.v;
                    var g = "";
                    if (arguments.length == 3 && (g = funcMethods.getFirstValue(arguments[2], "text"),
                        isErrorValue(g)))
                        return g;
                    var y = [];
                    if (f == "row")
                        for (var e = 0; e < l.length; e++)
                            d[e] && y.push(l[e]);
                    else
                        for (var e = 0; e < l.length; e++) {
                            for (var a = [], v = 0; v < l[0].length; v++)
                                d[v] && a.push(l[e][v]);
                            a.length > 0 && y.push(a)
                        }
                    return y.length == 0 ? g : y
                } catch (b) {
                    var k = b;
                    return k = formula.errorInfo(k),
                        [formula.error.v, k]
                }
            },
            UNIQUE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = arguments[0]
                        , l = [];
                    if (typeOf(t) == "array") {
                        if (typeOf(t[0]) == "array" && !funcMethods.isDyadicArr(t))
                            return formula.error.v;
                        l = funcMethods.getDataDyadicArr(t)
                    } else if (typeOf(t) == "object" && t.startCell != null)
                        l = funcMethods.getCellDataDyadicArr(t, "number");
                    else {
                        var a = [];
                        a.push(parseFloat(t)),
                            l.push(a)
                    }
                    var o = !1;
                    if (arguments.length >= 2 && (o = funcMethods.getCellBoolen(arguments[1]),
                        isErrorValue(o)))
                        return o;
                    var s = !1;
                    if (arguments.length == 3 && (s = funcMethods.getCellBoolen(arguments[2]),
                        isErrorValue(s)))
                        return s;
                    if (o) {
                        l = l[0].map(function (k, b) {
                            return l.map(function (w) {
                                return w[b]
                            })
                        });
                        for (var u = {}, d = [], f = [], e = 0; e < l.length; e++) {
                            for (var m = "", g = 0; g < l[e].length; g++)
                                m += l[e][g].toString() + "|||";
                            d.push(m),
                                m in u || (u[m] = 0,
                                    f.push(l[e]))
                        }
                        if (s) {
                            for (var y = [], e = 0; e < d.length; e++)
                                d.indexOf(d[e]) == d.lastIndexOf(d[e]) && y.push(l[e]);
                            return y = y[0].map(function (k, b) {
                                return y.map(function (w) {
                                    return w[b]
                                })
                            }),
                                y
                        } else
                            return f = f[0].map(function (k, b) {
                                return f.map(function (w) {
                                    return w[b]
                                })
                            }),
                                f
                    } else {
                        for (var u = {}, d = [], f = [], e = 0; e < l.length; e++) {
                            for (var m = "", g = 0; g < l[e].length; g++)
                                m += l[e][g].toString() + "|||";
                            d.push(m),
                                m in u || (u[m] = 0,
                                    f.push(l[e]))
                        }
                        if (s) {
                            for (var y = [], e = 0; e < d.length; e++)
                                d.indexOf(d[e]) == d.lastIndexOf(d[e]) && y.push(l[e]);
                            return y
                        } else
                            return f
                    }
                } catch (k) {
                    var v = k;
                    return v = formula.errorInfo(v),
                        [formula.error.v, v]
                }
            },
            RANDARRAY: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = 1;
                    if (arguments.length >= 1) {
                        if (t = funcMethods.getFirstValue(arguments[0]),
                            isErrorValue(t))
                            return t;
                        if (!isRealNumber(t))
                            return formula.error.v;
                        t = parseInt(t)
                    }
                    var l = 1;
                    if (arguments.length == 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    if (t <= 0 || l <= 0)
                        return formula.error.v;
                    for (var a = [], e = 0; e < t; e++) {
                        for (var o = [], s = 0; s < l; s++)
                            o.push(Math.random().toFixed(9));
                        a.push(o)
                    }
                    return a
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            SEQUENCE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = funcMethods.getFirstValue(arguments[0]);
                    if (isErrorValue(t))
                        return t;
                    if (!isRealNumber(t))
                        return formula.error.v;
                    t = parseInt(t);
                    var l = 1;
                    if (arguments.length >= 2) {
                        if (l = funcMethods.getFirstValue(arguments[1]),
                            isErrorValue(l))
                            return l;
                        if (!isRealNumber(l))
                            return formula.error.v;
                        l = parseInt(l)
                    }
                    var a = 1;
                    if (arguments.length >= 3) {
                        if (a = funcMethods.getFirstValue(arguments[2]),
                            isErrorValue(a))
                            return a;
                        if (!isRealNumber(a))
                            return formula.error.v;
                        a = parseFloat(a)
                    }
                    var o = 1;
                    if (arguments.length == 4) {
                        if (o = funcMethods.getFirstValue(arguments[3]),
                            isErrorValue(o))
                            return o;
                        if (!isRealNumber(o))
                            return formula.error.v;
                        o = parseFloat(o)
                    }
                    if (t <= 0 || l <= 0)
                        return formula.error.v;
                    for (var s = [], e = 0; e < t; e++) {
                        for (var u = [], d = 0; d < l; d++) {
                            var f = a + o * (d + l * e);
                            u.push(f)
                        }
                        s.push(u)
                    }
                    return s
                } catch (g) {
                    var m = g;
                    return m = formula.errorInfo(m),
                        [formula.error.v, m]
                }
            },
            EVALUATE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                for (var e = 0; e < arguments.length; e++) {
                    var n = formula.errorParamCheck(this.p, arguments[e], e);
                    if (!n[0])
                        return formula.error.v
                }
                try {
                    var t = window.luckysheetCurrentRow
                        , l = window.luckysheetCurrentColumn
                        , a = window.luckysheetCurrentIndex
                        , o = funcMethods.getFirstValue(arguments[0]).toString();
                    if (isErrorValue(o))
                        return o;
                    o.trim().indexOf("=") != 0 && (o = "=" + o);
                    var s = formula.execstringformula(o, t, l, a);
                    return s[1]
                } catch (d) {
                    var u = d;
                    return u = formula.errorInfo(u),
                        [formula.error.v, u]
                }
            },
            REMOTE: function () {
                if (arguments.length < this.m[0] || arguments.length > this.m[1])
                    return formula.error.na;
                try {
                    let n = window.luckysheetCurrentRow
                        , t = window.luckysheetCurrentColumn
                        , l = window.luckysheetCurrentFunction
                        , a = funcMethods.getFirstValue(arguments[0]);
                    return isErrorValue(a) ? a : (settings.remoteFunction(a, o => {
                        let s = editor.deepCopyFlowData(store.flowdata);
                        formula.execFunctionGroup(n, t, o),
                            s[n][t] = {
                                v: o,
                                f: l
                            },
                            refreshGrid(s, [{
                                row: [n, n],
                                column: [t, t]
                            }])
                    }
                    ),
                        "Loading...")
                } catch (n) {
                    console.log(n);
                    var e = n;
                    return e = formula.errorInfo(e),
                        [formula.error.v, e]
                }
            },
ERLANGC: function () {

                if (arguments.length < 2) return formula.error.na;

                try {
                    let t = [];

                    for (let i = 0; i < arguments.length; i++) {
                        let l = arguments[i];

                        if (Array.isArray(l)) {
                            t = t.concat(funcMethods.getDataArr(l, true));
                        } else if (typeof l === "object" && l.startCell != null) {
                            t = t.concat(funcMethods.getCellDataArr(l, "number", true));
                        } else if (typeof l === "number") {
                            t.push(l);
                        } else if (typeof l === "boolean") {
                            t.push(l ? 1 : 0);
                        } else {
                            return formula.error.v;
                        }
                    }

                    let A = t[0]; // Intensity (Traffic)
                    let N = t[1]; // Servers (Agents)

                    // VBA-like validation
                    if (N < 0 || A < 0) return 0;

                    if (N < A) return formula.error.num;

                    if (N === 0) return formula.error.div0;

                    let B = 1.0;

                    // Erlang B (recursive form)
                    for (let i = 1; i <= N; i++) {
                        B = (A * B) / (i + A * B);
                    }

                    let C = B / (((A / N) * B) + (1 - (A / N)));

                    // MinMax(C, 0, 1)
                    if (C < 0) C = 0;
                    if (C > 1) C = 1;

                    return C;

                } catch (err) {
                    return [formula.error.v, formula.errorInfo(err)];
                }
            },
            FRACTIONALAGENTS: function () {

                if (arguments.length < 4) return formula.error.na;

                try {
                    let t = [];

                    for (let i = 0; i < arguments.length; i++) {
                        let l = arguments[i];

                        if (Array.isArray(l)) {
                            t = t.concat(funcMethods.getDataArr(l, true));
                        } else if (typeof l === "object" && l.startCell != null) {
                            t = t.concat(funcMethods.getCellDataArr(l, "number", true));
                        } else if (typeof l === "number") {
                            t.push(l);
                        } else if (typeof l === "boolean") {
                            t.push(l ? 1 : 0);
                        } else {
                            return formula.error.v;
                        }
                    }

                    let SLA = t[0];
                    let serviceTime = t[1];
                    let callsPerHour = t[2];
                    let AHT = t[3];

                    if (SLA > 1) SLA = 1;

                    let birthRate = callsPerHour;
                    let deathRate = 3600 / AHT;

                    let trafficRate = birthRate / deathRate;

                    let Erlangs = Math.floor(((birthRate * AHT) / 3600) + 0.5);

                    let noAgents = Erlangs < 1 ? 1 : Math.floor(Erlangs);

                    let utilisation = trafficRate / noAgents;

                    // Ensure utilisation < 1
                    while (utilisation >= 1) {
                        noAgents++;
                        utilisation = trafficRate / noAgents;
                    }

                    let SLQueued = 0;
                    let lastSLQ = 0;
                    let maxIterate = noAgents * 100;
                    let maxAccuracy = 0.000001;

                    for (let count = 1; count <= maxIterate; count++) {

                        lastSLQ = SLQueued;
                        utilisation = trafficRate / noAgents;

                        if (utilisation < 1) {

                            let server = noAgents;
                            let C = Yy.ERLANGC(trafficRate, server); // assumed available

                            SLQueued = 1 - C * Math.exp((trafficRate - server) * serviceTime / AHT);

                            if (SLQueued < 0) SLQueued = 0;
                            if (SLQueued > 1) SLQueued = 1;

                            if (SLQueued >= SLA) break;

                            if (SLQueued > (1 - maxAccuracy)) break;
                        }

                        noAgents++;
                    }

                    let noAgentsSng = noAgents;

                    // Fractional interpolation
                    if (SLQueued > SLA) {
                        let oneAgent = SLQueued - lastSLQ;
                        let fract = SLA - lastSLQ;

                        if (oneAgent !== 0) {
                            noAgentsSng = (fract / oneAgent) + (noAgents - 1);
                        }
                    }

                    return noAgentsSng;

                } catch (err) {
                    return [formula.error.v, formula.errorInfo(err)];
                }
            },
		AGENTS: function () {

                if (arguments.length < 4) return formula.error.na;

                try {
                    let t = [];

                    for (let i = 0; i < arguments.length; i++) {
                        let l = arguments[i];

                        if (Array.isArray(l)) {
                            t = t.concat(funcMethods.getDataArr(l, true));
                        } else if (typeof l === "object" && l.startCell != null) {
                            t = t.concat(funcMethods.getCellDataArr(l, "number", true));
                        } else if (typeof l === "number") {
                            t.push(l);
                        } else if (typeof l === "boolean") {
                            t.push(l ? 1 : 0);
                        } else {
                            return formula.error.v;
                        }
                    }

                    let targetSL = t[0];
                    let targetTime = t[1];
 		    let calls = t[2];
  		    let aht = t[3];
                    let interval = t[4] ?? 1800;
                    let A = (calls * aht) / interval;
                    let N = Math.ceil(A);
                    // ensure strictly > A
                    while ((A / N) >= 1) {
                        N++;
                    }

                    let maxIter = N * 100;

                    for (let count = 0; count < maxIter; count++) {

                        let B = 1.0;

                        for (let i = 1; i <= N; i++) {
                            B = (A * B) / (i + A * B);
                        }

                        let C = B / (1 - (A / N) * (1 - B));

                        let SL = 1 - C * Math.exp((A - N) * targetTime / aht);

                        if (SL < 0) SL = 0;

                        if (SL >= targetSL) break;

                        N++;
                    }

                    return N;
                    

                } catch (err) {
                    return [formula.error.v, formula.errorInfo(err)];
                }
            },
        },
            Km = Yy
    }
    );

export { Km, Zm };
