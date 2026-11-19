// (custom) Row/column grouping (Excel "outline"): the data model and every operation on it.
//
// No DOM or store access, so it runs under node:test. The UI module (outline-ui.js) keeps one
// of these per axis in sheet.config.outline and applies the visibility result to
// config.rowhidden / config.colhidden.
//
// Model (Excel's): every row/column has an outline level 0..8; a GROUP is a maximal run of
// consecutive indexes whose level is >= L, for each L >= 1. Parents, children, level numbers
// and ids are derived, never stored, so nothing has to be kept in sync when rows move.
//
//   axis = {
//     level:     { [index]: 1..8 },          sparse; missing = 0
//     collapsed: [[level, start, end], ...]  collapsed groups (by their span)
//     hidden:    { [index]: 1 }              indexes hidden BY the outline (so expanding or
//                                            clearing never shows rows a filter or the user hid)
//   }
//
// Operations return a NEW axis (the input is not changed), so undo can keep the old one.
// Axes are treated as immutable: a new axis shares the maps it did not change with the old
// one (collapse/expand/level never copy the level map), so nothing may edit an axis in place.
// After any operation the caller runs applyVisibility() to get the rows to hide/show.
// (Key names avoid "index", "sheetIndex" and "i": sheet copy rewrites values under those.)

export const MAX_LEVEL = 8;

export function emptyAxis() {
    return { level: {}, collapsed: [], hidden: {} };
}

// tolerant reader for saved data (missing, partial or malformed -> valid axis)
export function normalizeAxis(a) {
    const out = emptyAxis();
    if (a == null || typeof a !== "object") return out;
    if (a.level && typeof a.level === "object") {
        for (const k in a.level) {
            const i = +k, l = Math.floor(+a.level[k]);
            if (Number.isInteger(i) && i >= 0 && l > 0) out.level[i] = Math.min(l, MAX_LEVEL);
        }
    }
    if (Array.isArray(a.collapsed)) {
        for (const c of a.collapsed) {
            if (Array.isArray(c) && c.length === 3 && c.every(Number.isInteger)) out.collapsed.push([c[0], c[1], c[2]]);
        }
    }
    if (a.hidden && typeof a.hidden === "object") {
        for (const k in a.hidden) {
            const i = +k;
            if (Number.isInteger(i) && i >= 0) out.hidden[i] = 1;
        }
    }
    return out;
}

export function isEmptyAxis(a) {
    return a == null || (isEmptyObj(a.level) && (!a.collapsed || a.collapsed.length === 0) && isEmptyObj(a.hidden));
}

function isEmptyObj(o) {
    if (o == null) return true;
    for (const k in o) return false;
    return true;
}

// a new axis with some parts replaced; the others are shared (never edited in place)
function withParts(a, parts) {
    return { level: a.level, collapsed: a.collapsed, hidden: a.hidden, ...parts };
}

export function levelOf(a, i) {
    return (a && a.level[i]) || 0;
}

function sortedKeys(o) {
    const ks = [];
    for (const k in o) ks.push(+k);
    ks.sort((x, y) => x - y);
    return ks;
}

// ---------------------------------------------------------------------------------------
// Derived structure
// ---------------------------------------------------------------------------------------

// -> { groups, byLevel, maxLevel }
//   groups:  [{ id, level, start, end, parent, children, collapsed }] sorted by start, then level
//            (parent/children are positions in `groups`; parent -1 for level 1)
//   byLevel: byLevel[L] = positions of the level-L groups, sorted by start
export function deriveGroups(a) {
    const keys = sortedKeys(a.level);
    let maxLevel = 0;
    for (const k of keys) if (a.level[k] > maxLevel) maxLevel = a.level[k];
    const runs = [];
    for (let L = 1; L <= maxLevel; L++) {
        let s = -1, prev = -2;
        for (const k of keys) {
            if (a.level[k] >= L) {
                if (k !== prev + 1) {
                    if (s >= 0) runs.push({ level: L, start: s, end: prev });
                    s = k;
                }
                prev = k;
            }
        }
        if (s >= 0) runs.push({ level: L, start: s, end: prev });
    }
    runs.sort((x, y) => x.start - y.start || x.level - y.level);
    const collapsedSet = new Set(a.collapsed.map(c => c.join(":")));
    const byLevel = [];
    for (let L = 0; L <= maxLevel; L++) byLevel.push([]);
    const groups = runs.map((r, p) => {
        byLevel[r.level].push(p);
        return {
            id: r.level + ":" + r.start + ":" + r.end,
            level: r.level, start: r.start, end: r.end,
            parent: -1, children: [],
            collapsed: collapsedSet.has(r.level + ":" + r.start + ":" + r.end),
        };
    });
    for (let p = 0; p < groups.length; p++) {
        const g = groups[p];
        if (g.level > 1) {
            const q = findInLevel(groups, byLevel[g.level - 1], g.start);
            if (q >= 0) {
                g.parent = q;
                groups[q].children.push(p);
            }
        }
    }
    return { groups, byLevel, maxLevel };
}

// position (in groups) of the group of this level list that contains index i, or -1
function findInLevel(groups, list, i) {
    let lo = 0, hi = list.length - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1, g = groups[list[mid]];
        if (i < g.start) hi = mid - 1;
        else if (i > g.end) lo = mid + 1;
        else return list[mid];
    }
    return -1;
}

// the group of `level` containing index i (or null)
export function groupAt(derived, i, level) {
    const list = derived.byLevel[level];
    if (!list) return null;
    const p = findInLevel(derived.groups, list, i);
    return p < 0 ? null : derived.groups[p];
}

// the deepest group containing i that matches `filter` (or null)
export function innermostGroupAt(derived, i, filter) {
    for (let L = derived.maxLevel; L >= 1; L--) {
        const g = groupAt(derived, i, L);
        if (g && (!filter || filter(g))) return g;
    }
    return null;
}

// the outermost group containing i that matches `filter` (or null)
export function outermostGroupAt(derived, i, filter) {
    for (let L = 1; L <= derived.maxLevel; L++) {
        const g = groupAt(derived, i, L);
        if (g && (!filter || filter(g))) return g;
    }
    return null;
}

// groups overlapping [from, to] (both inclusive), for drawing only what is on screen.
// groups ending before `from` are skipped per level by binary search.
export function groupsInRange(derived, from, to) {
    const out = [];
    for (let L = 1; L <= derived.maxLevel; L++) {
        const list = derived.byLevel[L];
        let lo = 0, hi = list.length;
        while (lo < hi) {
            const mid = (lo + hi) >> 1;
            if (derived.groups[list[mid]].end < from) lo = mid + 1;
            else hi = mid;
        }
        for (let q = lo; q < list.length; q++) {
            const g = derived.groups[list[q]];
            if (g.start > to) break;
            out.push(g);
        }
    }
    return out;
}

// ---------------------------------------------------------------------------------------
// Operations (each returns { axis } or { axis: <unchanged input>, error })
// ---------------------------------------------------------------------------------------

function checkRange(s, e) {
    return Number.isInteger(s) && Number.isInteger(e) && s >= 0 && e >= s;
}

// Group: every index in [s, e] goes one level deeper (Excel). Nested groups, partial overlap
// and "group the same rows again" all fall out of this.
export function groupRange(a, s, e) {
    if (!checkRange(s, e)) return { axis: a, error: "range" };
    for (let i = s; i <= e; i++) {
        if (levelOf(a, i) >= MAX_LEVEL) return { axis: a, error: "maxLevel" };
    }
    const level = { ...a.level };
    for (let i = s; i <= e; i++) level[i] = levelOf(a, i) + 1;
    const n = withParts(a, { level });
    n.collapsed = remapCollapsed(a, n, "exact");
    return { axis: n };
}

// Ungroup: every grouped index in [s, e] goes one level up. Splits a group when the range
// is inside it, removes it when the range covers it.
export function ungroupRange(a, s, e) {
    if (!checkRange(s, e)) return { axis: a, error: "range" };
    let any = false;
    for (let i = s; i <= e; i++) if (levelOf(a, i) > 0) { any = true; break; }
    if (!any) return { axis: a, error: "notGrouped" };
    const level = { ...a.level };
    for (let i = s; i <= e; i++) {
        const l = levelOf(a, i);
        if (l > 1) level[i] = l - 1;
        else delete level[i];
    }
    const n = withParts(a, { level });
    n.collapsed = remapCollapsed(a, n, "exact");
    return { axis: n };
}

// Collapse or expand one group (identified by level + any index inside it).
export function setCollapsed(a, level, i, collapsed) {
    const d = deriveGroups(a);
    const g = groupAt(d, i, level);
    if (!g) return { axis: a, error: "noGroup" };
    if (g.collapsed === !!collapsed) return { axis: a, unchanged: true };
    const key = g.level + ":" + g.start + ":" + g.end;
    const list = a.collapsed.filter(c => c.join(":") !== key);
    if (collapsed) list.push([g.level, g.start, g.end]);
    sortCollapsed(list);
    return { axis: withParts(a, { collapsed: list }) };
}

// Level button k (1..maxLevel+1): groups of level >= k collapsed, the others expanded.
// k = 1 shows only the top summaries; k = maxLevel + 1 shows everything.
export function showLevel(a, k) {
    const d = deriveGroups(a);
    const list = d.groups.filter(g => g.level >= k).map(g => [g.level, g.start, g.end]);
    sortCollapsed(list);
    return { axis: withParts(a, { collapsed: list }), maxLevel: d.maxLevel };
}

export function expandAll(a) {
    return { axis: withParts(a, { collapsed: [] }) };
}

export function collapseAll(a) {
    return showLevel(a, 1);
}

// Remove every group. `hidden` is kept so applyVisibility() can show what the outline hid.
export function clearAxis(a) {
    return { axis: { level: {}, collapsed: [], hidden: { ...a.hidden } } };
}

function sortCollapsed(list) {
    list.sort((x, y) => x[1] - y[1] || x[0] - y[0]);
}

// Carry the collapsed flags of `before` over to the groups of `after`.
//   "exact":   a flag survives only on a group with the same span (nearest level wins);
//              used by group/ungroup, where a changed span means the user reshaped the group
//   "contain": a flag moves to the same-level group containing its start (or end); used after
//              insert/delete, where spans legitimately grow, shrink or merge
function remapCollapsed(before, after, mode) {
    if (!before.collapsed.length) return [];
    const d = deriveGroups(after);
    const out = new Map();
    for (const [L, s, e] of before.collapsed) {
        let g = null;
        if (mode === "exact") {
            let best = null;
            for (let l = 1; l <= d.maxLevel; l++) {
                const c = groupAt(d, s, l);
                if (c && c.start === s && c.end === e && (best == null || Math.abs(l - L) < Math.abs(best.level - L))) best = c;
            }
            g = best;
        } else {
            g = groupAt(d, s, L) || groupAt(d, e, L);
        }
        if (g) out.set(g.id, [g.level, g.start, g.end]);
    }
    const list = [...out.values()];
    sortCollapsed(list);
    return list;
}

// ---------------------------------------------------------------------------------------
// Insert / delete rows or columns
// ---------------------------------------------------------------------------------------

// `count` new indexes inserted at `at` (the first new index; everything >= at moves down).
// New indexes take the lower level of their two neighbours, so a row inserted strictly
// inside a group joins it and one inserted at its edge does not (Excel behaviour).
export function shiftInsert(a, at, count) {
    if (!(count > 0) || !(at >= 0) || isEmptyAxis(a)) return { axis: a };
    const n = emptyAxis();
    const newLevel = Math.min(levelOf(a, at - 1), levelOf(a, at));
    for (const k in a.level) {
        const i = +k;
        n.level[i >= at ? i + count : i] = a.level[k];
    }
    if (newLevel > 0) for (let i = at; i < at + count; i++) n.level[i] = newLevel;
    for (const k in a.hidden) {
        const i = +k;
        n.hidden[i >= at ? i + count : i] = 1;
    }
    const moved = a.collapsed.map(([L, s, e]) => [L, s >= at ? s + count : s, e >= at ? e + count : e]);
    n.collapsed = remapCollapsed({ ...n, collapsed: moved }, n, "contain");
    return { axis: n };
}

// indexes [s, e] deleted; everything after moves up
export function shiftDelete(a, s, e) {
    if (!checkRange(s, e) || isEmptyAxis(a)) return { axis: a };
    const cnt = e - s + 1;
    const n = emptyAxis();
    for (const k in a.level) {
        const i = +k;
        if (i < s) n.level[i] = a.level[k];
        else if (i > e) n.level[i - cnt] = a.level[k];
    }
    for (const k in a.hidden) {
        const i = +k;
        if (i < s) n.hidden[i] = 1;
        else if (i > e) n.hidden[i - cnt] = 1;
    }
    const moved = [];
    for (const [L, gs, ge] of a.collapsed) {
        const ns = gs < s ? gs : gs > e ? gs - cnt : s;
        const ne = ge < s ? ge : ge > e ? ge - cnt : s - 1;
        if (ne >= ns) moved.push([L, ns, ne]);
    }
    n.collapsed = remapCollapsed({ ...n, collapsed: moved }, n, "contain");
    return { axis: n };
}

// ---------------------------------------------------------------------------------------
// Visibility
// ---------------------------------------------------------------------------------------

// indexes the outline wants hidden: the detail of every collapsed group, as merged
// [start, end] intervals (the summary row/column stays visible)
export function hiddenIntervals(a, d = deriveGroups(a)) {
    const iv = d.groups.filter(g => g.collapsed).map(g => [g.start, g.end]);
    iv.sort((x, y) => x[0] - y[0]);
    const out = [];
    for (const r of iv) {
        const last = out[out.length - 1];
        if (last && r[0] <= last[1] + 1) last[1] = Math.max(last[1], r[1]);
        else out.push(r.slice());
    }
    return out;
}

// Work out what to change in config.rowhidden/colhidden.
//   hiddenMap: the current rowhidden/colhidden ({ index: any }, may be null)
//   keep:      optional { index: 1 } that must stay hidden whatever the outline says
//              (rows a filter hides)
// -> { axis (with updated ownership), hide: [index], show: [index], derived }
//    (derived = deriveGroups(axis), returned so the caller need not work it out again)
// Rules: rows the outline wants hidden and that are visible get hidden and owned; owned rows
// the outline no longer wants hidden get shown (unless in `keep`). Rows hidden by anything
// else are never owned, so expanding never shows them.
export function applyVisibility(a, hiddenMap, keep) {
    hiddenMap = hiddenMap || {};
    const derived = deriveGroups(a);
    const want = hiddenIntervals(a, derived);
    const n = withParts(a, { hidden: {} });
    const hide = [], show = [];
    for (const [s, e] of want) {
        for (let i = s; i <= e; i++) {
            if (hiddenMap[i] == null) { hide.push(i); n.hidden[i] = 1; }   // visible: hide it
            else if (a.hidden[i]) n.hidden[i] = 1;                        // already ours
            // else hidden by a filter or the user: leave it to them
        }
    }
    for (const k in a.hidden) {
        const i = +k;
        if (n.hidden[i]) continue;
        if (hiddenMap[i] != null && !(keep && keep[i])) show.push(i);
    }
    show.sort((x, y) => x - y);
    return { axis: n, hide, show, derived };
}

// Drop ownership of rows that are no longer hidden (someone unhid them), so the outline
// never claims a row it did not hide. Returns the same axis when nothing changed.
export function dropStaleOwnership(a, hiddenMap) {
    hiddenMap = hiddenMap || {};
    let stale = null;
    for (const k in a.hidden) if (hiddenMap[k] == null) (stale = stale || []).push(k);
    if (!stale) return a;
    const hidden = { ...a.hidden };
    for (const k of stale) delete hidden[k];
    return withParts(a, { hidden });
}
