import { lazyInit } from "./000-runtime-header.js";
import { Ze, store } from "./002-Ze.store.js";
import { Dt, Mt, de } from "./003-Mt.js";
import { getLocale, vt } from "./010-vt.locale-index.js";
import { Kt, editor } from "./026-Kt.flowdata-control.js";
import { getDataBySelection, Oe, Yt } from "./030-Yt.js";
import { tooltip, el } from "./066-el.dialogs.js";
import { qa, selection } from "./068-qa.selection-copy-paste.js";
import { Il, typeOf, ht, columnIndexToLetters, rt } from "./099-ht.js";

    function wm() {
        let e = getLocale().drag;
        $("#luckysheet-copy-json-head").click(function (t) {
            if ($("body .luckysheet-cols-menu").hide(),
                rt(),
                store.luckysheet_select_save.length > 1) {
                de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                return
            }
            if (store.config.merge != null) {
                let o = !1;
                for (let s = 0; s < store.luckysheet_select_save.length; s++) {
                    let u = store.luckysheet_select_save[s].row[0]
                        , d = store.luckysheet_select_save[s].row[1]
                        , f = store.luckysheet_select_save[s].column[0]
                        , m = store.luckysheet_select_save[s].column[1];
                    if (o = Dt(store.config, u, d, f, m),
                        o)
                        break
                }
                if (o) {
                    de() ? alert(e.noPartMerge) : tooltip.info(e.noPartMerge, "");
                    return
                }
            }
            let l = getDataBySelection(store.luckysheet_select_save[0])
                , a = [];
            if (l.length != 0) {
                if (l.length == 1) {
                    let o = {};
                    for (let s = 0; s < l[0].length; s++)
                        o[Oe(0, s, l)] = "";
                    a.push(o)
                } else
                    for (let o = 1; o < l.length; o++) {
                        let s = {};
                        for (let u = 0; u < l[0].length; u++)
                            Oe(0, u, l) == null ? s[""] = Oe(o, u, l) : s[Oe(0, u, l)] = Oe(o, u, l);
                        a.push(s)
                    }
                selection.copybyformat(t, JSON.stringify(a))
            }
        }),
            $("#luckysheet-copy-json-nohead").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                if (store.config.merge != null) {
                    let s = !1;
                    for (let u = 0; u < store.luckysheet_select_save.length; u++) {
                        let d = store.luckysheet_select_save[u].row[0]
                            , f = store.luckysheet_select_save[u].row[1]
                            , m = store.luckysheet_select_save[u].column[0]
                            , g = store.luckysheet_select_save[u].column[1];
                        if (s = Dt(store.config, d, f, m, g),
                            s)
                            break
                    }
                    if (s) {
                        de() ? alert(e.noPartMerge) : tooltip.info(e.noPartMerge, "");
                        return
                    }
                }
                let l = getDataBySelection(store.luckysheet_select_save[0])
                    , a = [];
                if (l.length == 0)
                    return;
                let o = store.luckysheet_select_save[0].column[0];
                for (let s = 0; s < l.length; s++) {
                    let u = {};
                    for (let d = 0; d < l[0].length; d++)
                        u[columnIndexToLetters(d + o)] = Oe(s, d, l);
                    a.push(u)
                }
                selection.copybyformat(t, JSON.stringify(a))
            }),
            $("#luckysheet-copy-array1").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                if (store.config.merge != null) {
                    let o = !1;
                    for (let s = 0; s < store.luckysheet_select_save.length; s++) {
                        let u = store.luckysheet_select_save[s].row[0]
                            , d = store.luckysheet_select_save[s].row[1]
                            , f = store.luckysheet_select_save[s].column[0]
                            , m = store.luckysheet_select_save[s].column[1];
                        if (o = Dt(store.config, u, d, f, m),
                            o)
                            break
                    }
                    if (o) {
                        de() ? alert(e.noPartMerge) : tooltip.info(e.noPartMerge, "");
                        return
                    }
                }
                let l = getDataBySelection(store.luckysheet_select_save[0])
                    , a = [];
                if (l.length != 0) {
                    for (let o = 0; o < l.length; o++)
                        for (let s = 0; s < l[0].length; s++)
                            a.push(Oe(o, s, l));
                    selection.copybyformat(t, JSON.stringify(a))
                }
            }),
            $("#luckysheet-copy-array2").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                if (store.config.merge != null) {
                    let o = !1;
                    for (let s = 0; s < store.luckysheet_select_save.length; s++) {
                        let u = store.luckysheet_select_save[s].row[0]
                            , d = store.luckysheet_select_save[s].row[1]
                            , f = store.luckysheet_select_save[s].column[0]
                            , m = store.luckysheet_select_save[s].column[1];
                        if (o = Dt(store.config, u, d, f, m),
                            o)
                            break
                    }
                    if (o) {
                        de() ? alert(e.noPartMerge) : tooltip.info(e.noPartMerge, "");
                        return
                    }
                }
                let l = getDataBySelection(store.luckysheet_select_save[0])
                    , a = [];
                if (l.length != 0) {
                    for (let o = 0; o < l.length; o++) {
                        let s = [];
                        for (let u = 0; u < l[0].length; u++)
                            s.push(Oe(o, u, l));
                        a.push(s)
                    }
                    selection.copybyformat(t, JSON.stringify(a))
                }
            }),
            $("#luckysheet-copy-arraymore-confirm").click(function (t) {
                if (t.target.nodeName === "INPUT")
                    return;
                if ($("body .luckysheet-cols-menu").hide(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                if (store.config.merge != null) {
                    let m = !1;
                    for (let g = 0; g < store.luckysheet_select_save.length; g++) {
                        let y = store.luckysheet_select_save[g].row[0]
                            , v = store.luckysheet_select_save[g].row[1]
                            , k = store.luckysheet_select_save[g].column[0]
                            , b = store.luckysheet_select_save[g].column[1];
                        if (m = Dt(store.config, y, v, k, b),
                            m)
                            break
                    }
                    if (m) {
                        de() ? alert(e.noPartMerge) : tooltip.info(e.noPartMerge, "");
                        return
                    }
                }
                let l = getDataBySelection(store.luckysheet_select_save[0])
                    , a = [];
                if (l.length == 0)
                    return;
                for (let m = 0; m < l.length; m++)
                    for (let g = 0; g < l[0].length; g++)
                        a.push(l[m][g]);
                let o = $("#luckysheet-copy-arraymore-row").val()
                    , s = $("#luckysheet-copy-arraymore-col").val();
                if (o == "" && s == "") {
                    selection.copybyformat(t, JSON.stringify(a)),
                        $("body .luckysheet-cols-menu").hide();
                    return
                }
                if (o == "" ? o = 1 : (o = parseInt(o),
                    o == null && (o = 1)),
                    s == "" ? s = 1 : (s = parseInt(s),
                        s == null && (s = 1)),
                    o.toString() == "NaN" || s.toString() == "NaN") {
                    de() ? alert(e.inputCorrect) : tooltip.info(e.inputCorrect, "");
                    return
                }
                if (o < 1 || s < 1) {
                    de() ? alert(e.notLessOne) : tooltip.info(e.notLessOne, "");
                    return
                }
                let u = a.length
                    , d = 0
                    , f = [];
                for (let m = 0; m < o; m++) {
                    let g = [];
                    for (let y = 0; y < s; y++)
                        if (g.push(a[d++]),
                            d >= u) {
                            selection.copybyformat(t, JSON.stringify(f)),
                                $("body .luckysheet-cols-menu").hide();
                            return
                        }
                    f.push(g)
                }
                selection.copybyformat(t, JSON.stringify(f))
            }),
            $("#luckysheet-copy-diagonal").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                if (store.config.merge != null) {
                    let s = !1;
                    for (let u = 0; u < store.luckysheet_select_save.length; u++) {
                        let d = store.luckysheet_select_save[u].row[0]
                            , f = store.luckysheet_select_save[u].row[1]
                            , m = store.luckysheet_select_save[u].column[0]
                            , g = store.luckysheet_select_save[u].column[1];
                        if (s = Dt(store.config, d, f, m, g),
                            s)
                            break
                    }
                    if (s) {
                        de() ? alert(e.noPartMerge) : tooltip.info(e.noPartMerge, "");
                        return
                    }
                }
                let l = getDataBySelection(store.luckysheet_select_save[0])
                    , a = [];
                if (l.length == 0)
                    return;
                let o = l[0].length;
                for (let s = 0; s < l.length && !(s >= o); s++)
                    a.push(l[s][s]);
                selection.copybyformat(t, JSON.stringify(a))
            }),
            $("#luckysheet-copy-antidiagonal").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                if (store.config.merge != null) {
                    let s = !1;
                    for (let u = 0; u < store.luckysheet_select_save.length; u++) {
                        let d = store.luckysheet_select_save[u].row[0]
                            , f = store.luckysheet_select_save[u].row[1]
                            , m = store.luckysheet_select_save[u].column[0]
                            , g = store.luckysheet_select_save[u].column[1];
                        if (s = Dt(store.config, d, f, m, g),
                            s)
                            break
                    }
                    if (s) {
                        de() ? alert(e.noPartMerge) : tooltip.info(e.noPartMerge, "");
                        return
                    }
                }
                let l = getDataBySelection(store.luckysheet_select_save[0])
                    , a = [];
                if (l.length == 0)
                    return;
                let o = l[0].length;
                for (let s = 0; s < l.length && !(s >= o); s++)
                    a.push(l[s][o - s - 1]);
                selection.copybyformat(t, JSON.stringify(a))
            }),
            $("#luckysheet-copy-diagonaloffset").click(function (t) {
                if (t.target.nodeName === "INPUT")
                    return;
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                if (store.config.merge != null) {
                    let u = !1;
                    for (let d = 0; d < store.luckysheet_select_save.length; d++) {
                        let f = store.luckysheet_select_save[d].row[0]
                            , m = store.luckysheet_select_save[d].row[1]
                            , g = store.luckysheet_select_save[d].column[0]
                            , y = store.luckysheet_select_save[d].column[1];
                        if (u = Dt(store.config, f, m, g, y),
                            u)
                            break
                    }
                    if (u) {
                        de() ? alert(e.noPartMerge) : tooltip.info(e.noPartMerge, "");
                        return
                    }
                }
                let l = getDataBySelection(store.luckysheet_select_save[0])
                    , a = [];
                if (l.length == 0)
                    return;
                let o = l[0].length
                    , s = parseInt($("#luckysheet-copy-diagonaloffset-value").val());
                if (s.toString() == "NaN") {
                    de() ? alert(e.inputCorrect) : tooltip.info(e.inputCorrect, "");
                    return
                }
                if (s < 0) {
                    de() ? alert(e.offsetColumnLessZero) : tooltip.info(e.offsetColumnLessZero, "");
                    return
                }
                s == null && (s = 1);
                for (let u = 0; u < l.length && !(u + s >= o); u++)
                    a.push(l[u][u + s]);
                selection.copybyformat(t, JSON.stringify(a))
            }),
            $("#luckysheet-copy-boolvalue").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                if (store.config.merge != null) {
                    let o = !1;
                    for (let s = 0; s < store.luckysheet_select_save.length; s++) {
                        let u = store.luckysheet_select_save[s].row[0]
                            , d = store.luckysheet_select_save[s].row[1]
                            , f = store.luckysheet_select_save[s].column[0]
                            , m = store.luckysheet_select_save[s].column[1];
                        if (o = Dt(store.config, u, d, f, m),
                            o)
                            break
                    }
                    if (o) {
                        de() ? alert(e.noPartMerge) : tooltip.info(e.noPartMerge, "");
                        return
                    }
                }
                let l = getDataBySelection(store.luckysheet_select_save[0])
                    , a = [];
                if (l.length != 0) {
                    for (let o = 0; o < l.length; o++) {
                        let s = [];
                        for (let u = 0; u < l[0].length; u++) {
                            let d = !1, f;
                            typeOf(l[o][u]) == "object" ? f = l[o][u].v : f = l[o][u],
                                f == null || f == "" ? d = !1 : (f = parseInt(f),
                                    f == null || f > 0 ? d = !0 : d = !1),
                                s.push(d)
                        }
                        a.push(s)
                    }
                    selection.copybyformat(t, JSON.stringify(a))
                }
            }),
            $("#luckysheet-matrix-turn-up").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                let l = getDataBySelection(store.luckysheet_select_save[0]);
                if (l.length == 0)
                    return;
                let a = [];
                for (let o = l.length - 1; o >= 0; o--) {
                    let s = [];
                    for (let u = 0; u < l[0].length; u++) {
                        let d = "";
                        l[o] != null && l[o][u] != null && (d = l[o][u]),
                            s.push(d)
                    }
                    a.push(s)
                }
                editor.controlHandler(a)
            }),
            $("#luckysheet-matrix-turn-left").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                let l = getDataBySelection(store.luckysheet_select_save[0]);
                if (l.length == 0)
                    return;
                let a = [];
                for (let o = 0; o < l.length; o++) {
                    let s = [];
                    for (let u = l[0].length - 1; u >= 0; u--) {
                        let d = "";
                        l[o] != null && l[o][u] != null && (d = l[o][u]),
                            s.push(d)
                    }
                    a.push(s)
                }
                editor.controlHandler(a)
            }),
            $("#luckysheet-matrix-turn-cw").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                let l = getDataBySelection(store.luckysheet_select_save[0]);
                if (l.length == 0)
                    return;
                let a = [];
                for (let o = 0; o < l[0].length; o++) {
                    let s = [];
                    for (let u = l.length - 1; u >= 0; u--) {
                        let d = "";
                        l[u] != null && l[u][o] != null && (d = l[u][o]),
                            s.push(d)
                    }
                    a.push(s)
                }
                editor.controlHandlerD(a)
            }),
            $("#luckysheet-matrix-turn-anticw").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                let l = getDataBySelection(store.luckysheet_select_save[0]);
                if (l.length == 0)
                    return;
                let a = [];
                for (let o = l[0].length - 1; o >= 0; o--) {
                    let s = [];
                    for (let u = 0; u < l.length; u++) {
                        let d = "";
                        l[u] != null && l[u][o] != null && (d = l[u][o]),
                            s.push(d)
                    }
                    a.push(s)
                }
                editor.controlHandlerD(a)
            }),
            $("#luckysheet-matrix-turn-trans").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                let l = getDataBySelection(store.luckysheet_select_save[0]);
                if (l.length == 0)
                    return;
                let a = [];
                for (let o = 0; o < l[0].length; o++) {
                    let s = [];
                    for (let u = 0; u < l.length; u++) {
                        let d = "";
                        l[u] != null && l[u][o] != null && (d = l[u][o]),
                            s.push(d)
                    }
                    a.push(s)
                }
                editor.controlHandlerD(a)
            });
        let n = function (t, l) {
            if (t == 0)
                return 0;
            let a, o;
            for (a = t,
                o = (l - 1) * a / l + t / (Math.pow(a, l - 1) * l); Math.abs(o - a) > 1e-6;)
                a = o,
                    o = (l - 1) * a / l + t / (Math.pow(a, l - 1) * l);
            return o
        };
        $("#luckysheet-matrix-cal-confirm").click(function (t) {
            if (t.target.nodeName === "INPUT" || t.target.nodeName === "SELECT")
                return;
            if ($("body .luckysheet-cols-menu").hide(),
                rt(),
                store.luckysheet_select_save.length > 1) {
                de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                return
            }
            let l = getDataBySelection(store.luckysheet_select_save[0]);
            if (l.length == 0)
                return;
            let a = $("#luckysheet-matrix-cal-type").val()
                , o = parseInt($("#luckysheet-matrix-cal-value").val());
            if (o.toString() == "NaN") {
                de() ? alert(e.inputCorrect) : tooltip.info(e.inputCorrect, "");
                return
            }
            o == null && (o = 2);
            let s = [];
            for (let u = 0; u < l.length; u++) {
                let d = [];
                for (let f = 0; f < l[0].length; f++) {
                    let m = "";
                    l[u] != null && l[u][f] != null && (m = l[u][f],
                        parseInt(m) != null && l[u][f].ct != null && l[u][f].ct.t == "n" && (a == "minus" ? m.v = m.v - o : a == "multiply" ? m.v = m.v * o : a == "divided" ? m.v = Il(m.v / o, 4) : a == "power" ? m.v = Math.pow(m.v, o) : a == "root" ? o == 2 ? m.v = Il(Math.sqrt(m.v), 4) : o == 3 && Math.cbrt ? m.v = Il(Math.cbrt(m.v), 4) : m.v = Il(n(m.v, o), 4) : a == "log" ? m.v = Il(Math.log(m.v) * 1e4 / Math.log(Math.abs(o)), 4) : m.v = m.v + o,
                            m.v == null ? m.m = "" : m.m = m.v.toString())),
                        d.push(m)
                }
                s.push(d)
            }
            editor.controlHandler(s)
        }),
            $("#luckysheet-matrix-delezero-row").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                let l = getDataBySelection(store.luckysheet_select_save[0]);
                if (l.length == 0)
                    return;
                let a = []
                    , o = l[0].length;
                for (let s = 0; s < l.length; s++) {
                    let u = []
                        , d = !0
                        , f = !0;
                    for (let g = 0; g < o; g++) {
                        let y = "";
                        if (l[s] != null && l[s][g] != null) {
                            if (y = l[s][g],
                                (y.v == "0" || y.v == 0) && d)
                                continue;
                            d = !1
                        }
                        u.push(y)
                    }
                    let m = [];
                    if (u.length == o)
                        m = u;
                    else {
                        for (let y = u.length - 1; y >= 0; y--) {
                            let v = "";
                            if (u[y] != null) {
                                if (v = u[y],
                                    (v.v == "0" || v.v == 0) && f)
                                    continue;
                                f = !1
                            }
                            m.unshift(v)
                        }
                        let g = o - m.length;
                        for (let y = 0; y < g; y++)
                            m.push("")
                    }
                    a.push(m)
                }
                editor.controlHandler(a)
            }),
            $("#luckysheet-matrix-delezero-column").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                let l = getDataBySelection(store.luckysheet_select_save[0]);
                if (l.length == 0)
                    return;
                let a = []
                    , o = l.length
                    , s = l[0].length;
                for (let d = 0; d < s; d++) {
                    let f = []
                        , m = !0
                        , g = !0;
                    for (let v = 0; v < o; v++) {
                        let k = "";
                        if (l[v] != null && l[v][d] != null) {
                            if (k = l[v][d],
                                (k.v == "0" || k.v == 0) && m)
                                continue;
                            m = !1
                        }
                        f.push(k)
                    }
                    let y = [];
                    if (f.length == o)
                        y = f;
                    else {
                        for (let k = f.length - 1; k >= 0; k--) {
                            let b = "";
                            if (f[k] != null) {
                                if (b = f[k],
                                    (b.v == "0" || b.v == 0) && g)
                                    continue;
                                g = !1
                            }
                            y.unshift(b)
                        }
                        let v = o - y.length;
                        for (let k = 0; k < v; k++)
                            y.push("")
                    }
                    a.push(y)
                }
                let u = [];
                for (let d = 0; d < a[0].length; d++) {
                    let f = [];
                    for (let m = 0; m < a.length; m++) {
                        let g = "";
                        a[m] != null && a[m][d] != null && (g = a[m][d]),
                            f.push(g)
                    }
                    u.push(f)
                }
                editor.controlHandler(u)
            }),
            $("#luckysheet-matrix-delerpt-row").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                let l = getDataBySelection(store.luckysheet_select_save[0]);
                if (l.length == 0)
                    return;
                let a = []
                    , o = l[0].length;
                for (let s = 0; s < l.length; s++) {
                    let u = []
                        , d = {};
                    for (let m = 0; m < o; m++) {
                        let g = null;
                        l[s] != null && l[s][m] != null && (g = l[s][m],
                            g.v in d || (d[g.v] = []),
                            d[g.v].push(g))
                    }
                    for (let m = 0; m < o; m++) {
                        let g = null;
                        l[s] != null && l[s][m] != null && (g = l[s][m],
                            d[g.v].length == 1 && u.push(g))
                    }
                    let f = o - u.length;
                    for (let m = 0; m < f; m++)
                        u.push(null);
                    a.push(u)
                }
                editor.controlHandler(a)
            }),
            $("#luckysheet-matrix-delerpt-column").click(function (t) {
                if ($("body .luckysheet-cols-menu").hide(),
                    rt(),
                    store.luckysheet_select_save.length > 1) {
                    de() ? alert(e.noMulti) : tooltip.info(e.noMulti, "");
                    return
                }
                let l = getDataBySelection(store.luckysheet_select_save[0]);
                if (l.length == 0)
                    return;
                let a = []
                    , o = l.length
                    , s = l[0].length;
                for (let d = 0; d < s; d++) {
                    let f = []
                        , m = {};
                    for (let y = 0; y < o; y++) {
                        let v = null;
                        l[y] != null && l[y][d] != null && (v = l[y][d],
                            v.v in m || (m[v.v] = []),
                            m[v.v].push(v))
                    }
                    for (let y = 0; y < o; y++) {
                        let v = null;
                        l[y] != null && l[y][d] != null && (v = l[y][d],
                            m[v.v].length == 1 && f.push(v))
                    }
                    a1 = f;
                    let g = o - a1.length;
                    for (let y = 0; y < g; y++)
                        a1.push(null);
                    a.push(a1)
                }
                let u = [];
                for (let d = 0; d < a[0].length; d++) {
                    let f = [];
                    for (let m = 0; m < a.length; m++) {
                        let g = null;
                        a[m] != null && a[m][d] != null && (g = a[m][d]),
                            f.push(g)
                    }
                    u.push(f)
                }
                editor.controlHandler(u)
            })
    }
    var xm = lazyInit(() => {
        qa();
        ht();
        Mt();
        Yt();
        el();
        Kt();
        vt();
        Ze()
    }
    );

export { wm, xm };
