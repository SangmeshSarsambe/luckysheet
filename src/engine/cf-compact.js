// Merge copies of the same conditional formatting rule.
//
// Paste copies every rule of the copied cells as a new rule, and fill-drag adds one small area
// per drag, so a sheet that is extended week by week ends up with thousands of copies of the same
// few rules (plan 3: 85,000 rules, 1.4 million one-cell areas, 137 MB). Each copy costs memory and
// time on every redraw.
//
// compactConditionalFormats(rules) returns an equivalent, shorter list, or null when nothing
// changes. Equivalent means every cell gets exactly the same colours:
// - Only per-cell rules are merged (type "default" whose condition looks at the cell alone:
//   greaterThan, lessThan, equal, textContains, betweenness, occurrenceDate). Rules that depend on
//   their whole range (top 10, duplicates, averages, colour scales, data bars, icons) and formula
//   rules (anchored at each area's top-left cell) are kept as they are.
// - The engine applies the rules in order and the last matching rule wins a cell. A cell's result
//   depends only on the order of the different rules covering it, each counted at its last copy.
//   The new list contains every cell's order in turn. A merged rule may appear more than once when
//   cells need it at different places (grey, dark, grey); a rule that is not merged appears once,
//   and when that is impossible the list is returned unchanged (null).
// - The cells of each merged rule are joined into rectangles.

const PER_CELL = new Set(["greaterThan", "lessThan", "equal", "textContains", "betweenness", "occurrenceDate"]);
const MAX_CELLS = 5e6;          // cells covered by all rules together; above that, leave the sheet alone
const W = 1 << 20;              // cell id = row * W + column (columns < 2^20)

function stable(v) {
    if (Array.isArray(v))
        return "[" + v.map(stable).join(",") + "]";
    if (v && typeof v === "object")
        return "{" + Object.keys(v).sort().map(k => JSON.stringify(k) + ":" + stable(v[k])).join(",") + "}";
    return JSON.stringify(v === undefined ? null : v)
}

const validArea = x => x && Array.isArray(x.row) && Array.isArray(x.column) &&
    Number.isInteger(x.row[0]) && Number.isInteger(x.row[1]) && Number.isInteger(x.column[0]) && Number.isInteger(x.column[1]) &&
    x.row[0] >= 0 && x.row[0] <= x.row[1] && x.column[0] >= 0 && x.column[0] <= x.column[1] && x.column[1] < W;

export function isPerCellRule(r) {
    return !!r && r.type === "default" && PER_CELL.has(r.conditionName) && Array.isArray(r.cellrange) && r.cellrange.every(validArea)
}

// the rule without its cells: two rules with the same key are the same rule
export function ruleKey(r) {
    return stable({ type: r.type, conditionName: r.conditionName, conditionRange: r.conditionRange || [], conditionValue: r.conditionValue || [], format: r.format || {} })
}

// cell ids -> rectangles: runs along each row, then runs with the same columns stacked down
export function toRectangles(cells) {
    const byRow = new Map();
    for (const id of cells) {
        const r = Math.floor(id / W), c = id - r * W;
        let a = byRow.get(r);
        a || byRow.set(r, a = []);
        a.push(c)
    }
    const rows = [...byRow.keys()].sort((a, b) => a - b);
    const open = new Map(), out = [];
    for (const r of rows) {
        const cols = byRow.get(r).sort((a, b) => a - b);
        const runs = [];
        for (let i = 0; i < cols.length; i++) {
            if (i && cols[i] === cols[i - 1])
                continue;
            const last = runs[runs.length - 1];
            last && cols[i] === last[1] + 1 ? last[1] = cols[i] : runs.push([cols[i], cols[i]])
        }
        const seen = new Set();
        for (const [c0, c1] of runs) {
            const k = c0 + ":" + c1, rect = open.get(k);
            seen.add(k);
            if (rect && rect.row[1] === r - 1)
                rect.row[1] = r;
            else {
                const n = { row: [r, r], column: [c0, c1] };
                out.push(n);
                open.set(k, n)
            }
        }
    }
    return out.sort((a, b) => a.row[0] - b.row[0] || a.column[0] - b.column[0])
}

export function compactConditionalFormats(rules) {
    if (!Array.isArray(rules) || rules.length < 2)
        return null;
    // one id per distinct rule; rules that are not merged keep an id of their own
    const ids = new Map(), keyOf = [], firstAt = [];
    let mergeable = false;
    for (let i = 0; i < rules.length; i++) {
        const k = isPerCellRule(rules[i]) ? ruleKey(rules[i]) : "#" + i;
        let id = ids.get(k);
        if (id == null) {
            ids.set(k, id = ids.size);
            firstAt.push(i)
        } else
            mergeable = true;
        keyOf.push(id)
    }
    if (!mergeable)
        return null;
    const n = ids.size;
    // per cell: the rules covering it, in the order of their last copy (a Map keeps insertion order)
    let total = 0;
    for (const r of rules)
        for (const x of (Array.isArray(r && r.cellrange) ? r.cellrange : []))
            if (validArea(x) && (total += (x.row[1] - x.row[0] + 1) * (x.column[1] - x.column[0] + 1)) > MAX_CELLS)
                return null;
    const perCell = new Map(), cellsOf = Array.from({ length: n }, () => null);
    for (let i = 0; i < rules.length; i++) {
        const id = keyOf[i], areas = Array.isArray(rules[i] && rules[i].cellrange) ? rules[i].cellrange : [];
        const merged = isPerCellRule(rules[i]);
        merged && !cellsOf[id] && (cellsOf[id] = new Set());
        for (const x of areas) {
            if (!validArea(x))
                continue;
            for (let r = x.row[0]; r <= x.row[1]; r++)
                for (let c = x.column[0]; c <= x.column[1]; c++) {
                    const cell = r * W + c;
                    let m = perCell.get(cell);
                    m || perCell.set(cell, m = new Map());
                    m.delete(id);
                    m.set(id, i);
                }
        }
    }
    // cells with the same rule order share a "signature"
    const sigs = new Map();
    for (const [cell, m] of perCell) {
        const seq = [...m.keys()], k = seq.join(",");
        let g = sigs.get(k);
        g || sigs.set(k, g = { seq, cells: [], at: 0 });
        g.cells.push(cell)
    }
    const groups = [...sigs.values()];
    // how many signatures still need each rule that must stay a single rule (not merged)
    const single = id => !cellsOf[id];
    const pending = new Array(n).fill(0);
    for (const g of groups)
        for (const id of g.seq)
            single(id) && pending[id]++;
    // build the new list: a sequence of rules in which each signature's order appears in turn.
    // A merged rule may appear more than once (grey, dark, grey); a single rule only once, so it is
    // placed only when every signature that has it is ready for it. Each step takes the rule most
    // cells are waiting for.
    const steps = [];       // [id, groups that advanced]
    let open = groups.length;
    while (open) {
        const weight = new Map();
        for (const g of groups)
            if (g.at < g.seq.length) {
                const id = g.seq[g.at];
                weight.set(id, (weight.get(id) || 0) + g.cells.length)
            }
        let best = -1, bestW = -1;
        for (const [id, w] of weight) {
            if (single(id)) {
                let ready = 0;
                for (const g of groups)
                    g.at < g.seq.length && g.seq[g.at] === id && ready++;
                if (ready < pending[id])
                    continue
            }
            if (w > bestW || (w === bestW && firstAt[id] < firstAt[best]))
                best = id, bestW = w
        }
        if (best < 0)
            return null;   // a single rule is needed at different places by different cells: leave the list as it is
        const moved = [];
        for (const g of groups)
            if (g.at < g.seq.length && g.seq[g.at] === best) {
                g.at++;
                moved.push(g);
                g.at === g.seq.length && open--
            }
        steps.push([best, moved])
    }
    if (steps.length >= rules.length)
        return null;
    const out = [];
    for (const [id, moved] of steps) {
        const first = rules[firstAt[id]];
        if (single(id)) {
            out.push(first);
            continue
        }
        const cells = [];
        for (const g of moved)
            for (const c of g.cells)
                cells.push(c);
        out.push({ ...JSON.parse(JSON.stringify(first)), cellrange: toRectangles(cells) })
    }
    return out
}

// the conditional formats of every sheet, merged in place; returns how many rules were saved
export function compactSheets(sheets) {
    let saved = 0;
    for (const s of sheets || []) {
        const before = s && s.luckysheet_conditionformat_save;
        const after = compactConditionalFormats(before);
        if (after) {
            saved += before.length - after.length;
            s.luckysheet_conditionformat_save = after
        }
    }
    return saved
}
