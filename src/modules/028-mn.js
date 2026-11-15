import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";

    function xr(e) {
        let n;
        if (document.createRange)
            if (e.innerHTML != e.innerText || e.innerHTML == "")
                e.focus(),
                    n = window.getSelection(),
                    n.selectAllChildren(e),
                    n.collapseToEnd();
            else {
                let t = e.innerText.length;
                n = document.createRange(),
                    n.selectNodeContents(e),
                    n.setStart(e.childNodes[0], t),
                    n.collapse(!0);
                let l = window.getSelection();
                l.removeAllRanges(),
                    l.addRange(n)
            }
        else
            document.selection && (n = document.body.createTextRange(),
                n.moveToElementText(e),
                n.collapse(!1),
                n.select())
    }
    function _r(e) {
        e.target.classList && (e.target.classList.contains("luckysheet-cols-rows-shift-left") || e.target.classList.contains("luckysheet-cols-rows-shift-right")) || !$(e.target).hasClass("luckysheet-mousedown-cancel") && $(e.target).filter("[class*='sp-palette']").length == 0 && $(e.target).filter("[class*='sp-thumb']").length == 0 && $(e.target).filter("[class*='sp-']").length == 0 && ($("#luckysheet-rightclick-menu").hide(),
            $("#luckysheet-cols-h-hover").hide(),
            $("#luckysheet-cols-menu-btn").hide(),
            $("#luckysheet-sheet-list, #luckysheet-rightclick-sheet-menu, #luckysheet-user-menu").hide(),
            $("body > .luckysheet-filter-menu, body > .luckysheet-filter-submenu, body > .luckysheet-cols-menu").hide(),
            store.luckysheet_cols_menu_status = !1)
    }
    function Md(e) {
        if (window.getSelection) {
            let n = document.createRange();
            n.selectNodeContents(e),
                n.startContainer && po(n.startContainer) && (window.getSelection().removeAllRanges(),
                    window.getSelection().addRange(n))
        } else if (document.selection) {
            let n = document.body.createTextRange();
            n.moveToElementText(e),
                n.select()
        }
    }
    function Fd(e) {
        if (window.getSelection) {
            let t = document.createRange();
            var n = e.firstChild;
            t.setStart(n, 0),
                t.setEnd(n, n.length),
                t.startContainer && po(t.startContainer) && (window.getSelection().removeAllRanges(),
                    window.getSelection().addRange(t))
        } else if (document.selection) {
            let t = document.body.createTextRange();
            t.moveToElementText(e),
                t.select()
        }
    }
    function Ed(e, n) {
        if (window.getSelection) {
            let a = document.createRange();
            var t = e.firstChild
                , l = n.firstChild;
            a.setStart(t, 0),
                a.setEnd(l, l.length),
                a.startContainer && po(a.startContainer) && (window.getSelection().removeAllRanges(),
                    window.getSelection().addRange(a))
        }
    }
    function Nd(e, n) {
        if (window.getSelection) {
            let l = document.createRange();
            var t = e.firstChild;
            n > t.length ? n = t.length : n < 0 && (n = 0),
                l.setStart(t, n),
                l.collapse(!0),
                l.startContainer && po(l.startContainer) && (window.getSelection().removeAllRanges(),
                    window.getSelection().addRange(l))
        }
    }
    function po(e) {
        return e === document.body ? !1 : document.body.contains(e)
    }
    var mn = lazyInit(() => {
        Ze()
    }
    );

export { Ed, Fd, Md, Nd, _r, mn, xr };
