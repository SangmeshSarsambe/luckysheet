import { lazyInit } from "./000-runtime-header.js";

    function Jy() {
        HTMLElement.prototype.__defineGetter__("runtimeStyle", Qy),
            window.constructor.prototype.__defineGetter__("event", ev),
            Event.prototype.__defineGetter__("srcElement", tv)
    }
    function Qy() {
        return this.style
    }
    function ev() {
        return f1()
    }
    function tv() {
        return this.target
    }
    function f1() {
        if (document.all)
            return window.event;
        for (var e = f1.caller; e != null;) {
            var n = e.arguments[0];
            if (n) {
                var t = n.constructor;
                if (t.toString().indexOf("Event") != -1)
                    return n
            }
            e = e.caller
        }
        return null
    }
    var m1, p1 = lazyInit(() => {
        m1 = Jy
    }
    );

export { m1, p1 };
