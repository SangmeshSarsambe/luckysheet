import { lazyInit } from "./000-runtime-header.js";
import { Eo, Rc, jn } from "./080-Rc.js";
import { Ac, Po } from "./081-Ac.js";
import { Dc, Lo, Mc, or, ql } from "./082-Mc.js";
import { Bi, Fc, Oi, Vf, Wt, jl, sr } from "./083-Vf.js";
import { Hi, Nc, Vi } from "./084-Nc.js";
import { Gf, Oo, Pc, Uf, cr, jf, zo } from "./085-Gf.js";
import { Wf } from "./086-Wf.js";

    function Np(e, n) {
        let t = {
            config: Object.assign(Object.assign({}, jn), Tl.defaultConfig),
            l10n: Po
        };
        t.parseDate = zo({
            config: t.config,
            l10n: t.l10n
        }),
            t._handlers = [],
            t.pluginElements = [],
            t.loadedPlugins = [],
            t._bind = k,
            t._setHoursFromDate = g,
            t._positionCalendar = Ue,
            t.changeMonth = ee,
            t.changeYear = he,
            t.clear = te,
            t.close = ce,
            t._createElement = Wt,
            t.destroy = se,
            t.isEnabled = J,
            t.jumpToDate = x,
            t.open = ae,
            t.redraw = gt,
            t.set = Ge,
            t.setDate = Qe,
            t.toggle = De;
        function l() {
            t.utils = {
                getDaysInMonth(Z = t.currentMonth, re = t.currentYear) {
                    return Z === 1 && (re % 4 == 0 && re % 100 != 0 || re % 400 == 0) ? 29 : t.l10n.daysInMonth[Z]
                }
            }
        }
        function a() {
            t.element = t.input = e,
                t.isOpen = !1,
                qe(),
                Pe(),
                ke(),
                ge(),
                l(),
                t.isMobile || _(),
                w(),
                (t.selectedDates.length || t.config.noCalendar) && (t.config.enableTime && g(t.config.noCalendar ? t.latestSelectedDateObj : void 0),
                    Zl(!1)),
                s();
            let Z = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
            !t.isMobile && Z && Ue(),
                Ce("onReady")
        }
        function o(Z) {
            return Z.bind(t)
        }
        function s() {
            let Z = t.config;
            Z.weekNumbers === !1 && Z.showMonths === 1 || Z.noCalendar !== !0 && window.requestAnimationFrame(function () {
                if (t.calendarContainer !== void 0 && (t.calendarContainer.style.visibility = "hidden",
                    t.calendarContainer.style.display = "block"),
                    t.daysContainer !== void 0) {
                    let re = (t.days.offsetWidth + 1) * Z.showMonths;
                    t.daysContainer.style.width = re + "px",
                        t.calendarContainer.style.width = re + (t.weekWrapper !== void 0 ? t.weekWrapper.offsetWidth : 0) + "px",
                        t.calendarContainer.style.removeProperty("visibility"),
                        t.calendarContainer.style.removeProperty("display")
                }
            })
        }
        function u(Z) {
            if (t.selectedDates.length === 0) {
                let ye = t.config.minDate === void 0 || cr(new Date, t.config.minDate) >= 0 ? new Date : new Date(t.config.minDate.getTime())
                    , Te = Oo(t.config);
                ye.setHours(Te.hours, Te.minutes, Te.seconds, ye.getMilliseconds()),
                    t.selectedDates = [ye],
                    t.latestSelectedDateObj = ye
            }
            Z !== void 0 && Z.type !== "blur" && Un(Z);
            let re = t._input.value;
            m(),
                Zl(),
                t._input.value !== re && t._debouncedChange()
        }
        function d(Z, re) {
            return Z % 12 + 12 * or(re === t.l10n.amPM[1])
        }
        function f(Z) {
            switch (Z % 24) {
                case 0:
                case 12:
                    return 12;
                default:
                    return Z % 12
            }
        }
        function m() {
            if (t.hourElement === void 0 || t.minuteElement === void 0)
                return;
            let Z = (parseInt(t.hourElement.value.slice(-2), 10) || 0) % 24
                , re = (parseInt(t.minuteElement.value, 10) || 0) % 60
                , ye = t.secondElement !== void 0 ? (parseInt(t.secondElement.value, 10) || 0) % 60 : 0;
            t.amPM !== void 0 && (Z = d(Z, t.amPM.textContent));
            let Te = t.config.minTime !== void 0 || t.config.minDate && t.minDateHasTime && t.latestSelectedDateObj && cr(t.latestSelectedDateObj, t.config.minDate, !0) === 0;
            if (t.config.maxTime !== void 0 || t.config.maxDate && t.maxDateHasTime && t.latestSelectedDateObj && cr(t.latestSelectedDateObj, t.config.maxDate, !0) === 0) {
                let Le = t.config.maxTime !== void 0 ? t.config.maxTime : t.config.maxDate;
                Z = Math.min(Z, Le.getHours()),
                    Z === Le.getHours() && (re = Math.min(re, Le.getMinutes())),
                    re === Le.getMinutes() && (ye = Math.min(ye, Le.getSeconds()))
            }
            if (Te) {
                let Le = t.config.minTime !== void 0 ? t.config.minTime : t.config.minDate;
                Z = Math.max(Z, Le.getHours()),
                    Z === Le.getHours() && re < Le.getMinutes() && (re = Le.getMinutes()),
                    re === Le.getMinutes() && (ye = Math.max(ye, Le.getSeconds()))
            }
            y(Z, re, ye)
        }
        function g(Z) {
            let re = Z || t.latestSelectedDateObj;
            re && y(re.getHours(), re.getMinutes(), re.getSeconds())
        }
        function y(Z, re, ye) {
            t.latestSelectedDateObj !== void 0 && t.latestSelectedDateObj.setHours(Z % 24, re, ye || 0, 0),
                !(!t.hourElement || !t.minuteElement || t.isMobile) && (t.hourElement.value = ql(t.config.time_24hr ? Z : (12 + Z) % 12 + 12 * or(Z % 12 == 0)),
                    t.minuteElement.value = ql(re),
                    t.amPM !== void 0 && (t.amPM.textContent = t.l10n.amPM[or(Z >= 12)]),
                    t.secondElement !== void 0 && (t.secondElement.value = ql(ye)))
        }
        function v(Z) {
            let re = sr(Z)
                , ye = parseInt(re.value) + (Z.delta || 0);
            (ye / 1e3 > 1 || Z.key === "Enter" && !/[^\d]/.test(ye.toString())) && he(ye)
        }
        function k(Z, re, ye, Te) {
            if (re instanceof Array)
                return re.forEach(Ke => k(Z, Ke, ye, Te));
            if (Z instanceof Array)
                return Z.forEach(Ke => k(Ke, re, ye, Te));
            Z.addEventListener(re, ye, Te),
                t._handlers.push({
                    remove: () => Z.removeEventListener(re, ye)
                })
        }
        function b() {
            Ce("onChange")
        }
        function w() {
            if (t.config.wrap && ["open", "close", "toggle", "clear"].forEach(re => {
                Array.prototype.forEach.call(t.element.querySelectorAll(`[data-${re}]`), ye => k(ye, "click", t[re]))
            }
            ),
                t.isMobile) {
                dt();
                return
            }
            let Z = Dc(Fe, 50);
            if (t._debouncedChange = Dc(b, Ep),
                t.daysContainer && !/iPhone|iPad|iPod/i.test(navigator.userAgent) && k(t.daysContainer, "mouseover", re => {
                    t.config.mode === "range" && oe(sr(re))
                }
                ),
                k(window.document.body, "keydown", pe),
                !t.config.inline && !t.config.static && k(window, "resize", Z),
                window.ontouchstart !== void 0 ? k(window.document, "touchstart", ue) : k(window.document, "mousedown", ue),
                k(window.document, "focus", ue, {
                    capture: !0
                }),
                t.config.clickOpens === !0 && (k(t._input, "focus", t.open),
                    k(t._input, "click", t.open)),
                t.daysContainer !== void 0 && (k(t.monthNav, "click", Qa),
                    k(t.monthNav, ["keyup", "increment"], v),
                    k(t.daysContainer, "click", st)),
                t.timeContainer !== void 0 && t.minuteElement !== void 0 && t.hourElement !== void 0) {
                let re = ye => sr(ye).select();
                k(t.timeContainer, ["increment"], u),
                    k(t.timeContainer, "blur", u, {
                        capture: !0
                    }),
                    k(t.timeContainer, "click", C),
                    k([t.hourElement, t.minuteElement], ["focus", "click"], re),
                    t.secondElement !== void 0 && k(t.secondElement, "focus", () => t.secondElement && t.secondElement.select()),
                    t.amPM !== void 0 && k(t.amPM, "click", ye => {
                        u(ye),
                            b()
                    }
                    )
            }
            t.config.allowInput && k(t._input, "blur", le)
        }
        function x(Z, re) {
            let ye = Z !== void 0 ? t.parseDate(Z) : t.latestSelectedDateObj || (t.config.minDate && t.config.minDate > t.now ? t.config.minDate : t.config.maxDate && t.config.maxDate < t.now ? t.config.maxDate : t.now)
                , Te = t.currentYear
                , Ke = t.currentMonth;
            try {
                ye !== void 0 && (t.currentYear = ye.getFullYear(),
                    t.currentMonth = ye.getMonth())
            } catch (Le) {
                Le.message = "Invalid date supplied: " + ye,
                    t.config.errorHandler(Le)
            }
            re && t.currentYear !== Te && (Ce("onYearChange"),
                E()),
                re && (t.currentYear !== Te || t.currentMonth !== Ke) && Ce("onMonthChange"),
                t.redraw()
        }
        function C(Z) {
            let re = sr(Z);
            ~re.className.indexOf("arrow") && S(Z, re.classList.contains("arrowUp") ? 1 : -1)
        }
        function S(Z, re, ye) {
            let Te = Z && sr(Z)
                , Ke = ye || Te && Te.parentNode && Te.parentNode.firstChild
                , Le = St("increment");
            Le.delta = re,
                Ke && Ke.dispatchEvent(Le)
        }
        function _() {
            let Z = window.document.createDocumentFragment();
            if (t.calendarContainer = Wt("div", "flatpickr-calendar"),
                t.calendarContainer.tabIndex = -1,
                !t.config.noCalendar) {
                if (Z.appendChild(O()),
                    t.innerContainer = Wt("div", "flatpickr-innerContainer"),
                    t.config.weekNumbers) {
                    let { weekWrapper: ye, weekNumbers: Te } = X();
                    t.innerContainer.appendChild(ye),
                        t.weekNumbers = Te,
                        t.weekWrapper = ye
                }
                t.rContainer = Wt("div", "flatpickr-rContainer"),
                    t.rContainer.appendChild(q()),
                    t.daysContainer || (t.daysContainer = Wt("div", "flatpickr-days"),
                        t.daysContainer.tabIndex = -1),
                    D(),
                    t.rContainer.appendChild(t.daysContainer),
                    t.innerContainer.appendChild(t.rContainer),
                    Z.appendChild(t.innerContainer)
            }
            t.config.enableTime && Z.appendChild(V()),
                jl(t.calendarContainer, "rangeMode", t.config.mode === "range"),
                jl(t.calendarContainer, "animate", t.config.animate === !0),
                jl(t.calendarContainer, "multiMonth", t.config.showMonths > 1),
                t.calendarContainer.appendChild(Z);
            let re = t.config.appendTo !== void 0 && t.config.appendTo.nodeType !== void 0;
            if ((t.config.inline || t.config.static) && (t.calendarContainer.classList.add(t.config.inline ? "inline" : "static"),
                t.config.inline && (!re && t.element.parentNode ? t.element.parentNode.insertBefore(t.calendarContainer, t._input.nextSibling) : t.config.appendTo !== void 0 && t.config.appendTo.appendChild(t.calendarContainer)),
                t.config.static)) {
                let ye = Wt("div", "flatpickr-wrapper");
                t.element.parentNode && t.element.parentNode.insertBefore(ye, t.element),
                    ye.appendChild(t.element),
                    t.altInput && ye.appendChild(t.altInput),
                    ye.appendChild(t.calendarContainer)
            }
            !t.config.static && !t.config.inline && (t.config.appendTo !== void 0 ? t.config.appendTo : window.document.body).appendChild(t.calendarContainer)
        }
        function T(Z, re, ye, Te) {
            let Ke = J(re, !0)
                , Le = Wt("span", "flatpickr-day " + Z, re.getDate().toString());
            return Le.dateObj = re,
                Le.$i = Te,
                Le.setAttribute("aria-label", t.formatDate(re, t.config.ariaDateFormat)),
                Z.indexOf("hidden") === -1 && cr(re, t.now) === 0 && (t.todayDateElem = Le,
                    Le.classList.add("today"),
                    Le.setAttribute("aria-current", "date")),
                Ke ? (Le.tabIndex = -1,
                    rl(re) && (Le.classList.add("selected"),
                        t.selectedDateElem = Le,
                        t.config.mode === "range" && (jl(Le, "startRange", t.selectedDates[0] && cr(re, t.selectedDates[0], !0) === 0),
                            jl(Le, "endRange", t.selectedDates[1] && cr(re, t.selectedDates[1], !0) === 0),
                            Z === "nextMonthDay" && Le.classList.add("inRange")))) : Le.classList.add("flatpickr-disabled"),
                t.config.mode === "range" && ml(re) && !rl(re) && Le.classList.add("inRange"),
                t.weekNumbers && t.config.showMonths === 1 && Z !== "prevMonthDay" && ye % 7 == 1 && t.weekNumbers.insertAdjacentHTML("beforeend", "<span class='flatpickr-day'>" + t.config.getWeek(re) + "</span>"),
                Ce("onDayCreate", Le),
                Le
        }
        function A(Z) {
            Z.focus(),
                t.config.mode === "range" && oe(Z)
        }
        function R(Z) {
            let re = Z > 0 ? 0 : t.config.showMonths - 1
                , ye = Z > 0 ? t.config.showMonths : -1;
            for (let Te = re; Te != ye; Te += Z) {
                let Ke = t.daysContainer.children[Te]
                    , Le = Z > 0 ? 0 : Ke.children.length - 1
                    , ut = Z > 0 ? Ke.children.length : -1;
                for (let ct = Le; ct != ut; ct += Z) {
                    let zt = Ke.children[ct];
                    if (zt.className.indexOf("hidden") === -1 && J(zt.dateObj))
                        return zt
                }
            }
        }
        function I(Z, re) {
            let ye = Z.className.indexOf("Month") === -1 ? Z.dateObj.getMonth() : t.currentMonth
                , Te = re > 0 ? t.config.showMonths : -1
                , Ke = re > 0 ? 1 : -1;
            for (let Le = ye - t.currentMonth; Le != Te; Le += Ke) {
                let ut = t.daysContainer.children[Le]
                    , ct = ye - t.currentMonth === Le ? Z.$i + re : re < 0 ? ut.children.length - 1 : 0
                    , zt = ut.children.length;
                for (let Bt = ct; Bt >= 0 && Bt < zt && Bt != (re > 0 ? zt : -1); Bt += Ke) {
                    let ol = ut.children[Bt];
                    if (ol.className.indexOf("hidden") === -1 && J(ol.dateObj) && Math.abs(Z.$i - Bt) >= Math.abs(re))
                        return A(ol)
                }
            }
            t.changeMonth(Ke),
                F(R(Ke), 0)
        }
        function F(Z, re) {
            let ye = G(document.activeElement || document.body)
                , Te = Z !== void 0 ? Z : ye ? document.activeElement : t.selectedDateElem !== void 0 && G(t.selectedDateElem) ? t.selectedDateElem : t.todayDateElem !== void 0 && G(t.todayDateElem) ? t.todayDateElem : R(re > 0 ? 1 : -1);
            Te === void 0 ? t._input.focus() : ye ? I(Te, re) : A(Te)
        }
        function N(Z, re) {
            let ye = (new Date(Z, re, 1).getDay() - t.l10n.firstDayOfWeek + 7) % 7
                , Te = t.utils.getDaysInMonth((re - 1 + 12) % 12, Z)
                , Ke = t.utils.getDaysInMonth(re, Z)
                , Le = window.document.createDocumentFragment()
                , ut = t.config.showMonths > 1
                , ct = ut ? "prevMonthDay hidden" : "prevMonthDay"
                , zt = ut ? "nextMonthDay hidden" : "nextMonthDay"
                , Bt = Te + 1 - ye
                , ol = 0;
            for (; Bt <= Te; Bt++,
                ol++)
                Le.appendChild(T(ct, new Date(Z, re - 1, Bt), Bt, ol));
            for (Bt = 1; Bt <= Ke; Bt++,
                ol++)
                Le.appendChild(T("", new Date(Z, re, Bt), Bt, ol));
            for (let Ll = Ke + 1; Ll <= 42 - ye && (t.config.showMonths === 1 || ol % 7 != 0); Ll++,
                ol++)
                Le.appendChild(T(zt, new Date(Z, re + 1, Ll % Ke), Ll, ol));
            let vr = Wt("div", "dayContainer");
            return vr.appendChild(Le),
                vr
        }
        function D() {
            if (t.daysContainer === void 0)
                return;
            Oi(t.daysContainer),
                t.weekNumbers && Oi(t.weekNumbers);
            let Z = document.createDocumentFragment();
            for (let re = 0; re < t.config.showMonths; re++) {
                let ye = new Date(t.currentYear, t.currentMonth, 1);
                ye.setMonth(t.currentMonth + re),
                    Z.appendChild(N(ye.getFullYear(), ye.getMonth()))
            }
            t.daysContainer.appendChild(Z),
                t.days = t.daysContainer.firstChild,
                t.config.mode === "range" && t.selectedDates.length === 1 && oe()
        }
        function E() {
            if (t.config.showMonths > 1 || t.config.monthSelectorType !== "dropdown")
                return;
            let Z = function (re) {
                return t.config.minDate !== void 0 && t.currentYear === t.config.minDate.getFullYear() && re < t.config.minDate.getMonth() ? !1 : !(t.config.maxDate !== void 0 && t.currentYear === t.config.maxDate.getFullYear() && re > t.config.maxDate.getMonth())
            };
            t.monthsDropdownContainer.tabIndex = -1,
                t.monthsDropdownContainer.innerHTML = "";
            for (let re = 0; re < 12; re++) {
                if (!Z(re))
                    continue;
                let ye = Wt("option", "flatpickr-monthDropdown-month");
                ye.value = new Date(t.currentYear, re).getMonth().toString(),
                    ye.textContent = Hi(re, t.config.shorthandCurrentMonth, t.l10n),
                    ye.tabIndex = -1,
                    t.currentMonth === re && (ye.selected = !0),
                    t.monthsDropdownContainer.appendChild(ye)
            }
        }
        function P() {
            let Z = Wt("div", "flatpickr-month"), re = window.document.createDocumentFragment(), ye;
            t.config.showMonths > 1 || t.config.monthSelectorType === "static" ? ye = Wt("span", "cur-month") : (t.monthsDropdownContainer = Wt("select", "flatpickr-monthDropdown-months"),
                t.monthsDropdownContainer.setAttribute("aria-label", t.l10n.monthAriaLabel),
                k(t.monthsDropdownContainer, "change", ut => {
                    let ct = sr(ut)
                        , zt = parseInt(ct.value, 10);
                    t.changeMonth(zt - t.currentMonth),
                        Ce("onMonthChange")
                }
                ),
                E(),
                ye = t.monthsDropdownContainer);
            let Te = Bi("cur-year", {
                tabindex: "-1"
            })
                , Ke = Te.getElementsByTagName("input")[0];
            Ke.setAttribute("aria-label", t.l10n.yearAriaLabel),
                t.config.minDate && Ke.setAttribute("min", t.config.minDate.getFullYear().toString()),
                t.config.maxDate && (Ke.setAttribute("max", t.config.maxDate.getFullYear().toString()),
                    Ke.disabled = !!t.config.minDate && t.config.minDate.getFullYear() === t.config.maxDate.getFullYear());
            let Le = Wt("div", "flatpickr-current-month");
            return Le.appendChild(ye),
                Le.appendChild(Te),
                re.appendChild(Le),
                Z.appendChild(re),
            {
                container: Z,
                yearElement: Ke,
                monthElement: ye
            }
        }
        function z() {
            Oi(t.monthNav),
                t.monthNav.appendChild(t.prevMonthNav),
                t.config.showMonths && (t.yearElements = [],
                    t.monthElements = []);
            for (let Z = t.config.showMonths; Z--;) {
                let re = P();
                t.yearElements.push(re.yearElement),
                    t.monthElements.push(re.monthElement),
                    t.monthNav.appendChild(re.container)
            }
            t.monthNav.appendChild(t.nextMonthNav)
        }
        function O() {
            return t.monthNav = Wt("div", "flatpickr-months"),
                t.yearElements = [],
                t.monthElements = [],
                t.prevMonthNav = Wt("span", "flatpickr-prev-month"),
                t.prevMonthNav.innerHTML = t.config.prevArrow,
                t.nextMonthNav = Wt("span", "flatpickr-next-month"),
                t.nextMonthNav.innerHTML = t.config.nextArrow,
                z(),
                Object.defineProperty(t, "_hidePrevMonthArrow", {
                    get: () => t.__hidePrevMonthArrow,
                    set(Z) {
                        t.__hidePrevMonthArrow !== Z && (jl(t.prevMonthNav, "flatpickr-disabled", Z),
                            t.__hidePrevMonthArrow = Z)
                    }
                }),
                Object.defineProperty(t, "_hideNextMonthArrow", {
                    get: () => t.__hideNextMonthArrow,
                    set(Z) {
                        t.__hideNextMonthArrow !== Z && (jl(t.nextMonthNav, "flatpickr-disabled", Z),
                            t.__hideNextMonthArrow = Z)
                    }
                }),
                t.currentYearElement = t.yearElements[0],
                al(),
                t.monthNav
        }
        function V() {
            t.calendarContainer.classList.add("hasTime"),
                t.config.noCalendar && t.calendarContainer.classList.add("noCalendar");
            let Z = Oo(t.config);
            t.timeContainer = Wt("div", "flatpickr-time"),
                t.timeContainer.tabIndex = -1;
            let re = Wt("span", "flatpickr-time-separator", ":")
                , ye = Bi("flatpickr-hour", {
                    "aria-label": t.l10n.hourAriaLabel
                });
            t.hourElement = ye.getElementsByTagName("input")[0];
            let Te = Bi("flatpickr-minute", {
                "aria-label": t.l10n.minuteAriaLabel
            });
            if (t.minuteElement = Te.getElementsByTagName("input")[0],
                t.hourElement.tabIndex = t.minuteElement.tabIndex = -1,
                t.hourElement.value = ql(t.latestSelectedDateObj ? t.latestSelectedDateObj.getHours() : t.config.time_24hr ? Z.hours : f(Z.hours)),
                t.minuteElement.value = ql(t.latestSelectedDateObj ? t.latestSelectedDateObj.getMinutes() : Z.minutes),
                t.hourElement.setAttribute("step", t.config.hourIncrement.toString()),
                t.minuteElement.setAttribute("step", t.config.minuteIncrement.toString()),
                t.hourElement.setAttribute("min", t.config.time_24hr ? "0" : "1"),
                t.hourElement.setAttribute("max", t.config.time_24hr ? "23" : "12"),
                t.hourElement.setAttribute("maxlength", "2"),
                t.minuteElement.setAttribute("min", "0"),
                t.minuteElement.setAttribute("max", "59"),
                t.minuteElement.setAttribute("maxlength", "2"),
                t.timeContainer.appendChild(ye),
                t.timeContainer.appendChild(re),
                t.timeContainer.appendChild(Te),
                t.config.time_24hr && t.timeContainer.classList.add("time24hr"),
                t.config.enableSeconds) {
                t.timeContainer.classList.add("hasSeconds");
                let Ke = Bi("flatpickr-second");
                t.secondElement = Ke.getElementsByTagName("input")[0],
                    t.secondElement.value = ql(t.latestSelectedDateObj ? t.latestSelectedDateObj.getSeconds() : Z.seconds),
                    t.secondElement.setAttribute("step", t.minuteElement.getAttribute("step")),
                    t.secondElement.setAttribute("min", "0"),
                    t.secondElement.setAttribute("max", "59"),
                    t.secondElement.setAttribute("maxlength", "2"),
                    t.timeContainer.appendChild(Wt("span", "flatpickr-time-separator", ":")),
                    t.timeContainer.appendChild(Ke)
            }
            return t.config.time_24hr || (t.amPM = Wt("span", "flatpickr-am-pm", t.l10n.amPM[or((t.latestSelectedDateObj ? t.hourElement.value : t.config.defaultHour) > 11)]),
                t.amPM.title = t.l10n.toggleTitle,
                t.amPM.tabIndex = -1,
                t.timeContainer.appendChild(t.amPM)),
                t.timeContainer
        }
        function q() {
            t.weekdayContainer ? Oi(t.weekdayContainer) : t.weekdayContainer = Wt("div", "flatpickr-weekdays");
            for (let Z = t.config.showMonths; Z--;) {
                let re = Wt("div", "flatpickr-weekdaycontainer");
                t.weekdayContainer.appendChild(re)
            }
            return Y(),
                t.weekdayContainer
        }
        function Y() {
            if (!t.weekdayContainer)
                return;
            let Z = t.l10n.firstDayOfWeek
                , re = [...t.l10n.weekdays.shorthand];
            Z > 0 && Z < re.length && (re = [...re.splice(Z, re.length), ...re.splice(0, Z)]);
            for (let ye = t.config.showMonths; ye--;)
                t.weekdayContainer.children[ye].innerHTML = `
      <span class='flatpickr-weekday'>
        ${re.join("</span><span class='flatpickr-weekday'>")}
      </span>
      `
        }
        function X() {
            t.calendarContainer.classList.add("hasWeeks");
            let Z = Wt("div", "flatpickr-weekwrapper");
            Z.appendChild(Wt("span", "flatpickr-weekday", t.l10n.weekAbbreviation));
            let re = Wt("div", "flatpickr-weeks");
            return Z.appendChild(re),
            {
                weekWrapper: Z,
                weekNumbers: re
            }
        }
        function ee(Z, re = !0) {
            let ye = re ? Z : Z - t.currentMonth;
            ye < 0 && t._hidePrevMonthArrow === !0 || ye > 0 && t._hideNextMonthArrow === !0 || (t.currentMonth += ye,
                (t.currentMonth < 0 || t.currentMonth > 11) && (t.currentYear += t.currentMonth > 11 ? 1 : -1,
                    t.currentMonth = (t.currentMonth + 12) % 12,
                    Ce("onYearChange"),
                    E()),
                D(),
                Ce("onMonthChange"),
                al())
        }
        function te(Z = !0, re = !0) {
            if (t.input.value = "",
                t.altInput !== void 0 && (t.altInput.value = ""),
                t.mobileInput !== void 0 && (t.mobileInput.value = ""),
                t.selectedDates = [],
                t.latestSelectedDateObj = void 0,
                re === !0 && (t.currentYear = t._initialDate.getFullYear(),
                    t.currentMonth = t._initialDate.getMonth()),
                t.config.enableTime === !0) {
                let { hours: ye, minutes: Te, seconds: Ke } = Oo(t.config);
                y(ye, Te, Ke)
            }
            t.redraw(),
                Z && Ce("onChange")
        }
        function ce() {
            t.isOpen = !1,
                t.isMobile || (t.calendarContainer !== void 0 && t.calendarContainer.classList.remove("open"),
                    t._input !== void 0 && t._input.classList.remove("active")),
                Ce("onClose")
        }
        function se() {
            t.config !== void 0 && Ce("onDestroy");
            for (let Z = t._handlers.length; Z--;)
                t._handlers[Z].remove();
            if (t._handlers = [],
                t.mobileInput)
                t.mobileInput.parentNode && t.mobileInput.parentNode.removeChild(t.mobileInput),
                    t.mobileInput = void 0;
            else if (t.calendarContainer && t.calendarContainer.parentNode)
                if (t.config.static && t.calendarContainer.parentNode) {
                    let Z = t.calendarContainer.parentNode;
                    if (Z.lastChild && Z.removeChild(Z.lastChild),
                        Z.parentNode) {
                        for (; Z.firstChild;)
                            Z.parentNode.insertBefore(Z.firstChild, Z);
                        Z.parentNode.removeChild(Z)
                    }
                } else
                    t.calendarContainer.parentNode.removeChild(t.calendarContainer);
            t.altInput && (t.input.type = "text",
                t.altInput.parentNode && t.altInput.parentNode.removeChild(t.altInput),
                delete t.altInput),
                t.input && (t.input.type = t.input._type,
                    t.input.classList.remove("flatpickr-input"),
                    t.input.removeAttribute("readonly")),
                ["_showTimeInput", "latestSelectedDateObj", "_hideNextMonthArrow", "_hidePrevMonthArrow", "__hideNextMonthArrow", "__hidePrevMonthArrow", "isMobile", "isOpen", "selectedDateElem", "minDateHasTime", "maxDateHasTime", "days", "daysContainer", "_input", "_positionElement", "innerContainer", "rContainer", "monthNav", "todayDateElem", "calendarContainer", "weekdayContainer", "prevMonthNav", "nextMonthNav", "monthsDropdownContainer", "currentMonthElement", "currentYearElement", "navigationCurrentMonth", "selectedDateElem", "config"].forEach(Z => {
                    try {
                        delete t[Z]
                    } catch (re) { }
                }
                )
        }
        function ie(Z) {
            return t.config.appendTo && t.config.appendTo.contains(Z) ? !0 : t.calendarContainer.contains(Z)
        }
        function ue(Z) {
            if (t.isOpen && !t.config.inline) {
                let re = sr(Z)
                    , ye = ie(re)
                    , Te = re === t.input || re === t.altInput || t.element.contains(re) || Z.path && Z.path.indexOf && (~Z.path.indexOf(t.input) || ~Z.path.indexOf(t.altInput))
                    , Ke = Z.type === "blur" ? Te && Z.relatedTarget && !ie(Z.relatedTarget) : !Te && !ye && !ie(Z.relatedTarget)
                    , Le = !t.config.ignoredFocusElements.some(ut => ut.contains(re));
                Ke && Le && (t.timeContainer !== void 0 && t.minuteElement !== void 0 && t.hourElement !== void 0 && t.input.value !== "" && t.input.value !== void 0 && u(),
                    t.close(),
                    t.config && t.config.mode === "range" && t.selectedDates.length === 1 && (t.clear(!1),
                        t.redraw()))
            }
        }
        function he(Z) {
            if (!Z || t.config.minDate && Z < t.config.minDate.getFullYear() || t.config.maxDate && Z > t.config.maxDate.getFullYear())
                return;
            let re = Z
                , ye = t.currentYear !== re;
            t.currentYear = re || t.currentYear,
                t.config.maxDate && t.currentYear === t.config.maxDate.getFullYear() ? t.currentMonth = Math.min(t.config.maxDate.getMonth(), t.currentMonth) : t.config.minDate && t.currentYear === t.config.minDate.getFullYear() && (t.currentMonth = Math.max(t.config.minDate.getMonth(), t.currentMonth)),
                ye && (t.redraw(),
                    Ce("onYearChange"),
                    E())
        }
        function J(Z, re = !0) {
            var ye;
            let Te = t.parseDate(Z, void 0, re);
            if (t.config.minDate && Te && cr(Te, t.config.minDate, re !== void 0 ? re : !t.minDateHasTime) < 0 || t.config.maxDate && Te && cr(Te, t.config.maxDate, re !== void 0 ? re : !t.maxDateHasTime) > 0)
                return !1;
            if (!t.config.enable && t.config.disable.length === 0)
                return !0;
            if (Te === void 0)
                return !1;
            let Ke = !!t.config.enable
                , Le = (ye = t.config.enable) !== null && ye !== void 0 ? ye : t.config.disable;
            for (let ut = 0, ct; ut < Le.length; ut++) {
                if (ct = Le[ut],
                    typeof ct == "function" && ct(Te))
                    return Ke;
                if (ct instanceof Date && Te !== void 0 && ct.getTime() === Te.getTime())
                    return Ke;
                if (typeof ct == "string") {
                    let zt = t.parseDate(ct, void 0, !0);
                    return zt && zt.getTime() === Te.getTime() ? Ke : !Ke
                } else if (typeof ct == "object" && Te !== void 0 && ct.from && ct.to && Te.getTime() >= ct.from.getTime() && Te.getTime() <= ct.to.getTime())
                    return Ke
            }
            return !Ke
        }
        function G(Z) {
            return t.daysContainer !== void 0 ? Z.className.indexOf("hidden") === -1 && Z.className.indexOf("flatpickr-disabled") === -1 && t.daysContainer.contains(Z) : !1
        }
        function le(Z) {
            Z.target === t._input && (t.selectedDates.length > 0 || t._input.value.length > 0) && !(Z.relatedTarget && ie(Z.relatedTarget)) && t.setDate(t._input.value, !0, Z.target === t.altInput ? t.config.altFormat : t.config.dateFormat)
        }
        function pe(Z) {
            let re = sr(Z)
                , ye = t.config.wrap ? e.contains(re) : re === t._input
                , Te = t.config.allowInput
                , Ke = t.isOpen && (!Te || !ye)
                , Le = t.config.inline && ye && !Te;
            if (Z.keyCode === 13 && ye) {
                if (Te)
                    return t.setDate(t._input.value, !0, re === t.altInput ? t.config.altFormat : t.config.dateFormat),
                        re.blur();
                t.open()
            } else if (ie(re) || Ke || Le) {
                let ut = !!t.timeContainer && t.timeContainer.contains(re);
                switch (Z.keyCode) {
                    case 13:
                        ut ? (Z.preventDefault(),
                            u(),
                            Tt()) : st(Z);
                        break;
                    case 27:
                        Z.preventDefault(),
                            Tt();
                        break;
                    case 8:
                    case 46:
                        ye && !t.config.allowInput && (Z.preventDefault(),
                            t.clear());
                        break;
                    case 37:
                    case 39:
                        if (!ut && !ye) {
                            if (Z.preventDefault(),
                                t.daysContainer !== void 0 && (Te === !1 || document.activeElement && G(document.activeElement))) {
                                let zt = Z.keyCode === 39 ? 1 : -1;
                                Z.ctrlKey ? (Z.stopPropagation(),
                                    ee(zt),
                                    F(R(1), 0)) : F(void 0, zt)
                            }
                        } else
                            t.hourElement && t.hourElement.focus();
                        break;
                    case 38:
                    case 40:
                        Z.preventDefault();
                        let ct = Z.keyCode === 40 ? 1 : -1;
                        t.daysContainer && re.$i !== void 0 || re === t.input || re === t.altInput ? Z.ctrlKey ? (Z.stopPropagation(),
                            he(t.currentYear - ct),
                            F(R(1), 0)) : ut || F(void 0, ct * 7) : re === t.currentYearElement ? he(t.currentYear - ct) : t.config.enableTime && (!ut && t.hourElement && t.hourElement.focus(),
                                u(Z),
                                t._debouncedChange());
                        break;
                    case 9:
                        if (ut) {
                            let zt = [t.hourElement, t.minuteElement, t.secondElement, t.amPM].concat(t.pluginElements).filter(ol => ol)
                                , Bt = zt.indexOf(re);
                            if (Bt !== -1) {
                                let ol = zt[Bt + (Z.shiftKey ? -1 : 1)];
                                Z.preventDefault(),
                                    (ol || t._input).focus()
                            }
                        } else
                            !t.config.noCalendar && t.daysContainer && t.daysContainer.contains(re) && Z.shiftKey && (Z.preventDefault(),
                                t._input.focus());
                        break;
                    default:
                        break
                }
            }
            if (t.amPM !== void 0 && re === t.amPM)
                switch (Z.key) {
                    case t.l10n.amPM[0].charAt(0):
                    case t.l10n.amPM[0].charAt(0).toLowerCase():
                        t.amPM.textContent = t.l10n.amPM[0],
                            m(),
                            Zl();
                        break;
                    case t.l10n.amPM[1].charAt(0):
                    case t.l10n.amPM[1].charAt(0).toLowerCase():
                        t.amPM.textContent = t.l10n.amPM[1],
                            m(),
                            Zl();
                        break
                }
            (ye || ie(re)) && Ce("onKeyDown", Z)
        }
        function oe(Z) {
            if (t.selectedDates.length !== 1 || Z && (!Z.classList.contains("flatpickr-day") || Z.classList.contains("flatpickr-disabled")))
                return;
            let re = Z ? Z.dateObj.getTime() : t.days.firstElementChild.dateObj.getTime()
                , ye = t.parseDate(t.selectedDates[0], void 0, !0).getTime()
                , Te = Math.min(re, t.selectedDates[0].getTime())
                , Ke = Math.max(re, t.selectedDates[0].getTime())
                , Le = !1
                , ut = 0
                , ct = 0;
            for (let zt = Te; zt < Ke; zt += Uf.DAY)
                J(new Date(zt), !0) || (Le = Le || zt > Te && zt < Ke,
                    zt < ye && (!ut || zt > ut) ? ut = zt : zt > ye && (!ct || zt < ct) && (ct = zt));
            for (let zt = 0; zt < t.config.showMonths; zt++) {
                let Bt = t.daysContainer.children[zt];
                for (let ol = 0, vr = Bt.children.length; ol < vr; ol++) {
                    let Ll = Bt.children[ol]
                        , Zr = Ll.dateObj.getTime()
                        , ei = ut > 0 && Zr < ut || ct > 0 && Zr > ct;
                    if (ei) {
                        Ll.classList.add("notAllowed"),
                            ["inRange", "startRange", "endRange"].forEach(ti => {
                                Ll.classList.remove(ti)
                            }
                            );
                        continue
                    } else if (Le && !ei)
                        continue;
                    ["startRange", "inRange", "endRange", "notAllowed"].forEach(ti => {
                        Ll.classList.remove(ti)
                    }
                    ),
                        Z !== void 0 && (Z.classList.add(re <= t.selectedDates[0].getTime() ? "startRange" : "endRange"),
                            ye < re && Zr === ye ? Ll.classList.add("startRange") : ye > re && Zr === ye && Ll.classList.add("endRange"),
                            Zr >= ut && (ct === 0 || Zr <= ct) && jf(Zr, ye, re) && Ll.classList.add("inRange"))
                }
            }
        }
        function Fe() {
            t.isOpen && !t.config.static && !t.config.inline && Ue()
        }
        function ae(Z, re = t._positionElement) {
            if (t.isMobile === !0) {
                if (Z) {
                    Z.preventDefault();
                    let Te = sr(Z);
                    Te && Te.blur()
                }
                t.mobileInput !== void 0 && (t.mobileInput.focus(),
                    t.mobileInput.click()),
                    Ce("onOpen");
                return
            } else if (t._input.disabled || t.config.inline)
                return;
            let ye = t.isOpen;
            t.isOpen = !0,
                ye || (t.calendarContainer.classList.add("open"),
                    t._input.classList.add("active"),
                    Ce("onOpen"),
                    Ue(re)),
                t.config.enableTime === !0 && t.config.noCalendar === !0 && t.config.allowInput === !1 && (Z === void 0 || !t.timeContainer.contains(Z.relatedTarget)) && setTimeout(() => t.hourElement.select(), 50)
        }
        function Ne(Z) {
            return re => {
                let ye = t.config[`_${Z}Date`] = t.parseDate(re, t.config.dateFormat)
                    , Te = t.config[`_${Z === "min" ? "max" : "min"}Date`];
                ye !== void 0 && (t[Z === "min" ? "minDateHasTime" : "maxDateHasTime"] = ye.getHours() > 0 || ye.getMinutes() > 0 || ye.getSeconds() > 0),
                    t.selectedDates && (t.selectedDates = t.selectedDates.filter(Ke => J(Ke)),
                        !t.selectedDates.length && Z === "min" && g(ye),
                        Zl()),
                    t.daysContainer && (gt(),
                        ye !== void 0 ? t.currentYearElement[Z] = ye.getFullYear().toString() : t.currentYearElement.removeAttribute(Z),
                        t.currentYearElement.disabled = !!Te && ye !== void 0 && Te.getFullYear() === ye.getFullYear())
            }
        }
        function qe() {
            let Z = ["wrap", "weekNumbers", "allowInput", "allowInvalidPreload", "clickOpens", "time_24hr", "enableTime", "noCalendar", "altInput", "shorthandCurrentMonth", "inline", "static", "enableSeconds", "disableMobile"]
                , re = Object.assign(Object.assign({}, JSON.parse(JSON.stringify(e.dataset || {}))), n)
                , ye = {};
            t.config.parseDate = re.parseDate,
                t.config.formatDate = re.formatDate,
                Object.defineProperty(t.config, "enable", {
                    get: () => t.config._enable,
                    set: Le => {
                        t.config._enable = Ee(Le)
                    }
                }),
                Object.defineProperty(t.config, "disable", {
                    get: () => t.config._disable,
                    set: Le => {
                        t.config._disable = Ee(Le)
                    }
                });
            let Te = re.mode === "time";
            if (!re.dateFormat && (re.enableTime || Te)) {
                let Le = Tl.defaultConfig.dateFormat || jn.dateFormat;
                ye.dateFormat = re.noCalendar || Te ? "H:i" + (re.enableSeconds ? ":S" : "") : Le + " H:i" + (re.enableSeconds ? ":S" : "")
            }
            if (re.altInput && (re.enableTime || Te) && !re.altFormat) {
                let Le = Tl.defaultConfig.altFormat || jn.altFormat;
                ye.altFormat = re.noCalendar || Te ? "h:i" + (re.enableSeconds ? ":S K" : " K") : Le + ` h:i${re.enableSeconds ? ":S" : ""} K`
            }
            Object.defineProperty(t.config, "minDate", {
                get: () => t.config._minDate,
                set: Ne("min")
            }),
                Object.defineProperty(t.config, "maxDate", {
                    get: () => t.config._maxDate,
                    set: Ne("max")
                });
            let Ke = Le => ut => {
                t.config[Le === "min" ? "_minTime" : "_maxTime"] = t.parseDate(ut, "H:i:S")
            }
                ;
            Object.defineProperty(t.config, "minTime", {
                get: () => t.config._minTime,
                set: Ke("min")
            }),
                Object.defineProperty(t.config, "maxTime", {
                    get: () => t.config._maxTime,
                    set: Ke("max")
                }),
                re.mode === "time" && (t.config.noCalendar = !0,
                    t.config.enableTime = !0),
                Object.assign(t.config, ye, re);
            for (let Le = 0; Le < Z.length; Le++)
                t.config[Z[Le]] = t.config[Z[Le]] === !0 || t.config[Z[Le]] === "true";
            Eo.filter(Le => t.config[Le] !== void 0).forEach(Le => {
                t.config[Le] = Lo(t.config[Le] || []).map(o)
            }
            ),
                t.isMobile = !t.config.disableMobile && !t.config.inline && t.config.mode === "single" && !t.config.disable.length && !t.config.enable && !t.config.weekNumbers && /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
            for (let Le = 0; Le < t.config.plugins.length; Le++) {
                let ut = t.config.plugins[Le](t) || {};
                for (let ct in ut)
                    Eo.indexOf(ct) > -1 ? t.config[ct] = Lo(ut[ct]).map(o).concat(t.config[ct]) : typeof re[ct] == "undefined" && (t.config[ct] = ut[ct])
            }
            re.altInputClass || (t.config.altInputClass = _e().className + " " + t.config.altInputClass),
                Ce("onParseConfig")
        }
        function _e() {
            return t.config.wrap ? e.querySelector("[data-input]") : e
        }
        function Pe() {
            typeof t.config.locale != "object" && typeof Tl.l10ns[t.config.locale] == "undefined" && t.config.errorHandler(new Error(`flatpickr: invalid locale ${t.config.locale}`)),
                t.l10n = Object.assign(Object.assign({}, Tl.l10ns.default), typeof t.config.locale == "object" ? t.config.locale : t.config.locale !== "default" ? Tl.l10ns[t.config.locale] : void 0),
                Vi.K = `(${t.l10n.amPM[0]}|${t.l10n.amPM[1]}|${t.l10n.amPM[0].toLowerCase()}|${t.l10n.amPM[1].toLowerCase()})`,
                Object.assign(Object.assign({}, n), JSON.parse(JSON.stringify(e.dataset || {}))).time_24hr === void 0 && Tl.defaultConfig.time_24hr === void 0 && (t.config.time_24hr = t.l10n.time_24hr),
                t.formatDate = Pc(t),
                t.parseDate = zo({
                    config: t.config,
                    l10n: t.l10n
                })
        }
        function Ue(Z) {
            if (typeof t.config.position == "function")
                return void t.config.position(t, Z);
            if (t.calendarContainer === void 0)
                return;
            Ce("onPreCalendarPosition");
            let re = Z || t._positionElement
                , ye = Array.prototype.reduce.call(t.calendarContainer.children, (li, ts) => li + ts.offsetHeight, 0)
                , Te = t.calendarContainer.offsetWidth
                , Ke = t.config.position.split(" ")
                , Le = Ke[0]
                , ut = Ke.length > 1 ? Ke[1] : null
                , ct = re.getBoundingClientRect()
                , zt = window.innerHeight - ct.bottom
                , Bt = Le === "above" || Le !== "below" && zt < ye && ct.top > ye
                , ol = window.pageYOffset + ct.top + (Bt ? -ye - 2 : re.offsetHeight + 2);
            if (jl(t.calendarContainer, "arrowTop", !Bt),
                jl(t.calendarContainer, "arrowBottom", Bt),
                t.config.inline)
                return;
            let vr = window.pageXOffset + ct.left
                , Ll = !1
                , Gi = !1;
            ut === "center" ? (vr -= (Te - ct.width) / 2,
                Ll = !0) : ut === "right" && (vr -= Te - ct.width,
                    Gi = !0),
                jl(t.calendarContainer, "arrowLeft", !Ll && !Gi),
                jl(t.calendarContainer, "arrowCenter", Ll),
                jl(t.calendarContainer, "arrowRight", Gi);
            let Zr = window.document.body.offsetWidth - (window.pageXOffset + ct.right)
                , ei = vr + Te > window.document.body.offsetWidth
                , ti = Zr + Te > window.document.body.offsetWidth;
            if (jl(t.calendarContainer, "rightMost", ei),
                !t.config.static)
                if (t.calendarContainer.style.top = `${ol}px`,
                    !ei)
                    t.calendarContainer.style.left = `${vr}px`,
                        t.calendarContainer.style.right = "auto";
                else if (!ti)
                    t.calendarContainer.style.left = "auto",
                        t.calendarContainer.style.right = `${Zr}px`;
                else {
                    let li = ze();
                    if (li === void 0)
                        return;
                    let ts = window.document.body.offsetWidth
                        , y1 = Math.max(0, ts / 2 - Te / 2)
                        , v1 = ".flatpickr-calendar.centerMost:before"
                        , k1 = ".flatpickr-calendar.centerMost:after"
                        , b1 = li.cssRules.length
                        , w1 = `{left:${ct.left}px;right:auto;}`;
                    jl(t.calendarContainer, "rightMost", !1),
                        jl(t.calendarContainer, "centerMost", !0),
                        li.insertRule(`${v1},${k1}${w1}`, b1),
                        t.calendarContainer.style.left = `${y1}px`,
                        t.calendarContainer.style.right = "auto"
                }
        }
        function ze() {
            let Z = null;
            for (let re = 0; re < document.styleSheets.length; re++) {
                let ye = document.styleSheets[re];
                try {
                    ye.cssRules
                } catch (Te) {
                    continue
                }
                Z = ye;
                break
            }
            return Z != null ? Z : et()
        }
        function et() {
            let Z = document.createElement("style");
            return document.head.appendChild(Z),
                Z.sheet
        }
        function gt() {
            t.config.noCalendar || t.isMobile || (E(),
                al(),
                D())
        }
        function Tt() {
            t._input.focus(),
                window.navigator.userAgent.indexOf("MSIE") !== -1 || navigator.msMaxTouchPoints !== void 0 ? setTimeout(t.close, 0) : t.close()
        }
        function st(Z) {
            Z.preventDefault(),
                Z.stopPropagation();
            let re = ut => ut.classList && ut.classList.contains("flatpickr-day") && !ut.classList.contains("flatpickr-disabled") && !ut.classList.contains("notAllowed")
                , ye = Fc(sr(Z), re);
            if (ye === void 0)
                return;
            let Te = ye
                , Ke = t.latestSelectedDateObj = new Date(Te.dateObj.getTime())
                , Le = (Ke.getMonth() < t.currentMonth || Ke.getMonth() > t.currentMonth + t.config.showMonths - 1) && t.config.mode !== "range";
            if (t.selectedDateElem = Te,
                t.config.mode === "single")
                t.selectedDates = [Ke];
            else if (t.config.mode === "multiple") {
                let ut = rl(Ke);
                ut ? t.selectedDates.splice(parseInt(ut), 1) : t.selectedDates.push(Ke)
            } else
                t.config.mode === "range" && (t.selectedDates.length === 2 && t.clear(!1, !1),
                    t.latestSelectedDateObj = Ke,
                    t.selectedDates.push(Ke),
                    cr(Ke, t.selectedDates[0], !0) !== 0 && t.selectedDates.sort((ut, ct) => ut.getTime() - ct.getTime()));
            if (m(),
                Le) {
                let ut = t.currentYear !== Ke.getFullYear();
                t.currentYear = Ke.getFullYear(),
                    t.currentMonth = Ke.getMonth(),
                    ut && (Ce("onYearChange"),
                        E()),
                    Ce("onMonthChange")
            }
            if (al(),
                D(),
                Zl(),
                !Le && t.config.mode !== "range" && t.config.showMonths === 1 ? A(Te) : t.selectedDateElem !== void 0 && t.hourElement === void 0 && t.selectedDateElem && t.selectedDateElem.focus(),
                t.hourElement !== void 0 && t.hourElement !== void 0 && t.hourElement.focus(),
                t.config.closeOnSelect) {
                let ut = t.config.mode === "single" && !t.config.enableTime
                    , ct = t.config.mode === "range" && t.selectedDates.length === 2 && !t.config.enableTime;
                (ut || ct) && Tt()
            }
            b()
        }
        let yt = {
            locale: [Pe, Y],
            showMonths: [z, s, q],
            minDate: [x],
            maxDate: [x],
            clickOpens: [() => {
                t.config.clickOpens === !0 ? (k(t._input, "focus", t.open),
                    k(t._input, "click", t.open)) : (t._input.removeEventListener("focus", t.open),
                        t._input.removeEventListener("click", t.open))
            }
            ]
        };
        function Ge(Z, re) {
            if (Z !== null && typeof Z == "object") {
                Object.assign(t.config, Z);
                for (let ye in Z)
                    yt[ye] !== void 0 && yt[ye].forEach(Te => Te())
            } else
                t.config[Z] = re,
                    yt[Z] !== void 0 ? yt[Z].forEach(ye => ye()) : Eo.indexOf(Z) > -1 && (t.config[Z] = Lo(re));
            t.redraw(),
                Zl(!0)
        }
        function Se(Z, re) {
            let ye = [];
            if (Z instanceof Array)
                ye = Z.map(Te => t.parseDate(Te, re));
            else if (Z instanceof Date || typeof Z == "number")
                ye = [t.parseDate(Z, re)];
            else if (typeof Z == "string")
                switch (t.config.mode) {
                    case "single":
                    case "time":
                        ye = [t.parseDate(Z, re)];
                        break;
                    case "multiple":
                        ye = Z.split(t.config.conjunction).map(Te => t.parseDate(Te, re));
                        break;
                    case "range":
                        ye = Z.split(t.l10n.rangeSeparator).map(Te => t.parseDate(Te, re));
                        break;
                    default:
                        break
                }
            else
                t.config.errorHandler(new Error(`Invalid date supplied: ${JSON.stringify(Z)}`));
            t.selectedDates = t.config.allowInvalidPreload ? ye : ye.filter(Te => Te instanceof Date && J(Te, !1)),
                t.config.mode === "range" && t.selectedDates.sort((Te, Ke) => Te.getTime() - Ke.getTime())
        }
        function Qe(Z, re = !1, ye = t.config.dateFormat) {
            if (Z !== 0 && !Z || Z instanceof Array && Z.length === 0)
                return t.clear(re);
            Se(Z, ye),
                t.latestSelectedDateObj = t.selectedDates[t.selectedDates.length - 1],
                t.redraw(),
                x(void 0, re),
                g(),
                t.selectedDates.length === 0 && t.clear(!1),
                Zl(re),
                re && Ce("onChange")
        }
        function Ee(Z) {
            return Z.slice().map(re => typeof re == "string" || typeof re == "number" || re instanceof Date ? t.parseDate(re, void 0, !0) : re && typeof re == "object" && re.from && re.to ? {
                from: t.parseDate(re.from, void 0),
                to: t.parseDate(re.to, void 0)
            } : re).filter(re => re)
        }
        function ge() {
            t.selectedDates = [],
                t.now = t.parseDate(t.config.now) || new Date;
            let Z = t.config.defaultDate || ((t.input.nodeName === "INPUT" || t.input.nodeName === "TEXTAREA") && t.input.placeholder && t.input.value === t.input.placeholder ? null : t.input.value);
            Z && Se(Z, t.config.dateFormat),
                t._initialDate = t.selectedDates.length > 0 ? t.selectedDates[0] : t.config.minDate && t.config.minDate.getTime() > t.now.getTime() ? t.config.minDate : t.config.maxDate && t.config.maxDate.getTime() < t.now.getTime() ? t.config.maxDate : t.now,
                t.currentYear = t._initialDate.getFullYear(),
                t.currentMonth = t._initialDate.getMonth(),
                t.selectedDates.length > 0 && (t.latestSelectedDateObj = t.selectedDates[0]),
                t.config.minTime !== void 0 && (t.config.minTime = t.parseDate(t.config.minTime, "H:i")),
                t.config.maxTime !== void 0 && (t.config.maxTime = t.parseDate(t.config.maxTime, "H:i")),
                t.minDateHasTime = !!t.config.minDate && (t.config.minDate.getHours() > 0 || t.config.minDate.getMinutes() > 0 || t.config.minDate.getSeconds() > 0),
                t.maxDateHasTime = !!t.config.maxDate && (t.config.maxDate.getHours() > 0 || t.config.maxDate.getMinutes() > 0 || t.config.maxDate.getSeconds() > 0)
        }
        function ke() {
            if (t.input = _e(),
                !t.input) {
                t.config.errorHandler(new Error("Invalid input element specified"));
                return
            }
            t.input._type = t.input.type,
                t.input.type = "text",
                t.input.classList.add("flatpickr-input"),
                t._input = t.input,
                t.config.altInput && (t.altInput = Wt(t.input.nodeName, t.config.altInputClass),
                    t._input = t.altInput,
                    t.altInput.placeholder = t.input.placeholder,
                    t.altInput.disabled = t.input.disabled,
                    t.altInput.required = t.input.required,
                    t.altInput.tabIndex = t.input.tabIndex,
                    t.altInput.type = "text",
                    t.input.setAttribute("type", "hidden"),
                    !t.config.static && t.input.parentNode && t.input.parentNode.insertBefore(t.altInput, t.input.nextSibling)),
                t.config.allowInput || t._input.setAttribute("readonly", "readonly"),
                t._positionElement = t.config.positionElement || t._input
        }
        function dt() {
            let Z = t.config.enableTime ? t.config.noCalendar ? "time" : "datetime-local" : "date";
            t.mobileInput = Wt("input", t.input.className + " flatpickr-mobile"),
                t.mobileInput.tabIndex = 1,
                t.mobileInput.type = Z,
                t.mobileInput.disabled = t.input.disabled,
                t.mobileInput.required = t.input.required,
                t.mobileInput.placeholder = t.input.placeholder,
                t.mobileFormatStr = Z === "datetime-local" ? "Y-m-d\\TH:i:S" : Z === "date" ? "Y-m-d" : "H:i:S",
                t.selectedDates.length > 0 && (t.mobileInput.defaultValue = t.mobileInput.value = t.formatDate(t.selectedDates[0], t.mobileFormatStr)),
                t.config.minDate && (t.mobileInput.min = t.formatDate(t.config.minDate, "Y-m-d")),
                t.config.maxDate && (t.mobileInput.max = t.formatDate(t.config.maxDate, "Y-m-d")),
                t.input.getAttribute("step") && (t.mobileInput.step = String(t.input.getAttribute("step"))),
                t.input.type = "hidden",
                t.altInput !== void 0 && (t.altInput.type = "hidden");
            try {
                t.input.parentNode && t.input.parentNode.insertBefore(t.mobileInput, t.input.nextSibling)
            } catch (re) { }
            k(t.mobileInput, "change", re => {
                t.setDate(sr(re).value, !1, t.mobileFormatStr),
                    Ce("onChange"),
                    Ce("onClose")
            }
            )
        }
        function De(Z) {
            if (t.isOpen === !0)
                return t.close();
            t.open(Z)
        }
        function Ce(Z, re) {
            if (t.config === void 0)
                return;
            let ye = t.config[Z];
            if (ye !== void 0 && ye.length > 0)
                for (let Te = 0; ye[Te] && Te < ye.length; Te++)
                    ye[Te](t.selectedDates, t.input.value, t, re);
            Z === "onChange" && (t.input.dispatchEvent(St("change")),
                t.input.dispatchEvent(St("input")))
        }
        function St(Z) {
            let re = document.createEvent("Event");
            return re.initEvent(Z, !0, !0),
                re
        }
        function rl(Z) {
            for (let re = 0; re < t.selectedDates.length; re++)
                if (cr(t.selectedDates[re], Z) === 0)
                    return "" + re;
            return !1
        }
        function ml(Z) {
            return t.config.mode !== "range" || t.selectedDates.length < 2 ? !1 : cr(Z, t.selectedDates[0]) >= 0 && cr(Z, t.selectedDates[1]) <= 0
        }
        function al() {
            t.config.noCalendar || t.isMobile || !t.monthNav || (t.yearElements.forEach((Z, re) => {
                let ye = new Date(t.currentYear, t.currentMonth, 1);
                ye.setMonth(t.currentMonth + re),
                    t.config.showMonths > 1 || t.config.monthSelectorType === "static" ? t.monthElements[re].textContent = Hi(ye.getMonth(), t.config.shorthandCurrentMonth, t.l10n) + " " : t.monthsDropdownContainer.value = ye.getMonth().toString(),
                    Z.value = ye.getFullYear().toString()
            }
            ),
                t._hidePrevMonthArrow = t.config.minDate !== void 0 && (t.currentYear === t.config.minDate.getFullYear() ? t.currentMonth <= t.config.minDate.getMonth() : t.currentYear < t.config.minDate.getFullYear()),
                t._hideNextMonthArrow = t.config.maxDate !== void 0 && (t.currentYear === t.config.maxDate.getFullYear() ? t.currentMonth + 1 > t.config.maxDate.getMonth() : t.currentYear > t.config.maxDate.getFullYear()))
        }
        function Ot(Z) {
            return t.selectedDates.map(re => t.formatDate(re, Z)).filter((re, ye, Te) => t.config.mode !== "range" || t.config.enableTime || Te.indexOf(re) === ye).join(t.config.mode !== "range" ? t.config.conjunction : t.l10n.rangeSeparator)
        }
        function Zl(Z = !0) {
            t.mobileInput !== void 0 && t.mobileFormatStr && (t.mobileInput.value = t.latestSelectedDateObj !== void 0 ? t.formatDate(t.latestSelectedDateObj, t.mobileFormatStr) : ""),
                t.input.value = Ot(t.config.dateFormat),
                t.altInput !== void 0 && (t.altInput.value = Ot(t.config.altFormat)),
                Z !== !1 && Ce("onValueUpdate")
        }
        function Qa(Z) {
            let re = sr(Z)
                , ye = t.prevMonthNav.contains(re)
                , Te = t.nextMonthNav.contains(re);
            ye || Te ? ee(ye ? -1 : 1) : t.yearElements.indexOf(re) >= 0 ? re.select() : re.classList.contains("arrowUp") ? t.changeYear(t.currentYear + 1) : re.classList.contains("arrowDown") && t.changeYear(t.currentYear - 1)
        }
        function Un(Z) {
            Z.preventDefault();
            let re = Z.type === "keydown"
                , ye = sr(Z)
                , Te = ye;
            t.amPM !== void 0 && ye === t.amPM && (t.amPM.textContent = t.l10n.amPM[or(t.amPM.textContent === t.l10n.amPM[0])]);
            let Ke = parseFloat(Te.getAttribute("min"))
                , Le = parseFloat(Te.getAttribute("max"))
                , ut = parseFloat(Te.getAttribute("step"))
                , ct = parseInt(Te.value, 10)
                , zt = Z.delta || (re ? Z.which === 38 ? 1 : -1 : 0)
                , Bt = ct + ut * zt;
            if (typeof Te.value != "undefined" && Te.value.length === 2) {
                let ol = Te === t.hourElement
                    , vr = Te === t.minuteElement;
                Bt < Ke ? (Bt = Le + Bt + or(!ol) + (or(ol) && or(!t.amPM)),
                    vr && S(void 0, -1, t.hourElement)) : Bt > Le && (Bt = Te === t.hourElement ? Bt - Le - or(!t.amPM) : Ke,
                        vr && S(void 0, 1, t.hourElement)),
                    t.amPM && ol && (ut === 1 ? Bt + ct === 23 : Math.abs(Bt - ct) > ut) && (t.amPM.textContent = t.l10n.amPM[or(t.amPM.textContent === t.l10n.amPM[0])]),
                    Te.value = ql(Bt)
            }
        }
        return a(),
            t
    }
    function Xa(e, n) {
        let t = Array.prototype.slice.call(e).filter(a => a instanceof HTMLElement)
            , l = [];
        for (let a = 0; a < t.length; a++) {
            let o = t[a];
            try {
                if (o.getAttribute("data-fp-omit") !== null)
                    continue;
                o._flatpickr !== void 0 && (o._flatpickr.destroy(),
                    o._flatpickr = void 0),
                    o._flatpickr = Np(o, n || {}),
                    l.push(o._flatpickr)
            } catch (s) {
                console.error(s)
            }
        }
        return l.length === 1 ? l[0] : l
    }
    var Ep, Tl, Bo, Lc = lazyInit(() => {
        Rc();
        Ac();
        Mc();
        Vf();
        Gf();
        Nc();
        Wf();
        Ep = 300;
        typeof HTMLElement != "undefined" && typeof HTMLCollection != "undefined" && typeof NodeList != "undefined" && (HTMLCollection.prototype.flatpickr = NodeList.prototype.flatpickr = function (e) {
            return Xa(this, e)
        }
            ,
            HTMLElement.prototype.flatpickr = function (e) {
                return Xa([this], e)
            }
        );
        Tl = function (e, n) {
            return typeof e == "string" ? Xa(window.document.querySelectorAll(e), n) : e instanceof Node ? Xa([e], n) : Xa(e, n)
        }
            ;
        Tl.defaultConfig = {};
        Tl.l10ns = {
            en: Object.assign({}, Po),
            default: Object.assign({}, Po)
        };
        Tl.localize = e => {
            Tl.l10ns.default = Object.assign(Object.assign({}, Tl.l10ns.default), e)
        }
            ;
        Tl.setDefaults = e => {
            Tl.defaultConfig = Object.assign(Object.assign({}, Tl.defaultConfig), e)
        }
            ;
        Tl.parseDate = zo({});
        Tl.formatDate = Pc({});
        Tl.compareDates = cr;
        typeof jQuery != "undefined" && typeof jQuery.fn != "undefined" && (jQuery.fn.flatpickr = function (e) {
            return Xa(this, e)
        }
        );
        Date.prototype.fp_incr = function (e) {
            return new Date(this.getFullYear(), this.getMonth(), this.getDate() + (typeof e == "string" ? parseInt(e, 10) : e))
        }
            ;
        typeof window != "undefined" && (window.flatpickr = Tl);
        Bo = Tl
    }
    );

export { Bo, Lc };
