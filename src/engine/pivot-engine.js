// (custom) Pivot table engine: groups the source records and aggregates them in one pass.
//
// Replaces the old string-concatenation engine, which:
//   - built group keys by gluing labels together with no separator ("a"+"bc" == "ab"+"c"),
//     so different groups were silently merged
//   - crashed when sorting a field by a value with column fields present, or by a value
//     whose total was missing
//   - counted blank cells and skipped zeros in COUNTA, treated "12abc" as 12, summed the
//     years of date cells, and never computed VAR (the type was renamed to "let")
//   - did (rows+1)*(columns+1)*values string joins/splits per record and kept every value
//     of every group in memory
//
// This module has no DOM or store access, so it runs under node:test. The UI module
// (modules/059-on.pivot-table.js) turns the result into sheet cells.
//
//   pivotCompute(source, cfg, text) -> layout
//     source: array of rows of cells (row 0 = header, skipped); cells are null, primitives
//             or { v, m, ct } objects
//     cfg:    { row: [field], column: [field], values: [value], showType: "column"|"row",
//               hidden: { [sourceRow]: any } }
//             field = { index, order: null|"asc"|"desc"|"default", orderby: "self"|"<value#>",
//                       stastic: "0"|"1" (subtotals) }
//             value = { index, sumtype, fullname }
//     text:   { sum: grand-total label, blank: label of blank items }

const NUMERIC_TEXT = /^\s*[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?\s*$/;

// display text of a cell ("" when blank)
export function pivotCellText(cell) {
    if (cell == null) return "";
    if (typeof cell !== "object") return String(cell);
    if (cell.m != null && cell.m !== "") return String(cell.m);
    let v = cell.v;
    if (v != null && typeof v === "object") v = v.v;
    if (v == null || v === "") {
        // rich text cell
        const s = cell.ct && cell.ct.t === "inlineStr" && Array.isArray(cell.ct.s) ? cell.ct.s : null;
        if (s) {
            let out = "";
            for (let i = 0; i < s.length; i++) if (s[i] && s[i].v != null) out += s[i].v;
            return out;
        }
        return "";
    }
    return String(v);
}

export function pivotCellRaw(cell) {
    if (cell == null || typeof cell !== "object") return cell == null ? null : cell;
    let v = cell.v;
    if (v != null && typeof v === "object") v = v.v;
    return v;
}

// number of a cell, or null when it is not numeric (text, blank, boolean, error)
export function pivotCellNumber(cell) {
    const v = pivotCellRaw(cell);
    if (typeof v === "number") return Number.isFinite(v) ? v : null;
    if (typeof v === "string" && NUMERIC_TEXT.test(v)) {
        // text explicitly formatted as text ("@") is not a number
        if (cell && typeof cell === "object" && cell.ct && cell.ct.fa === "@") return null;
        const n = parseFloat(v);
        return Number.isFinite(n) ? n : null;
    }
    return null;
}

const STAT_NEEDS = {
    COUNTUNIQUE: "set",
    MEDIAN: "list",
};
const VARIANCE_TYPES = { STDEV: 1, STDEVP: 1, VAR: 1, VARP: 1, let: 1 };

function newAcc(sumtype) {
    const a = { n: 0, sum: 0, min: Infinity, max: -Infinity, counta: 0, prod: 1, mean: 0, m2: 0, set: null, list: null };
    const need = STAT_NEEDS[sumtype];
    if (need === "set") a.set = new Set();
    else if (need === "list") a.list = [];
    return a;
}

function round15(x) {
    if (typeof x !== "number" || !Number.isFinite(x) || Number.isInteger(x)) return x;
    return Number(x.toPrecision(15));
}

export function pivotResult(a, sumtype) {
    switch (sumtype) {
        case "COUNT": return a.n;
        case "COUNTA": return a.counta;
        case "COUNTUNIQUE": return a.set ? a.set.size : 0;
        case "AVERAGE": return a.n === 0 ? "#DIV/0!" : round15(a.sum / a.n);
        case "MAX": return a.n === 0 ? 0 : a.max;
        case "MIN": return a.n === 0 ? 0 : a.min;
        case "PRODUCT": return a.n === 0 ? 0 : round15(a.prod);
        case "MEDIAN": {
            const l = a.list;
            if (!l || l.length === 0) return "#NUM!";
            l.sort((x, y) => x - y);
            const h = l.length >> 1;
            return round15(l.length % 2 ? l[h] : (l[h - 1] + l[h]) / 2);
        }
        case "STDEV": return a.n < 2 ? "#DIV/0!" : round15(Math.sqrt(a.m2 / (a.n - 1)));
        case "STDEVP": return a.n === 0 ? "#DIV/0!" : round15(Math.sqrt(a.m2 / a.n));
        case "VAR": case "let": return a.n < 2 ? "#DIV/0!" : round15(a.m2 / (a.n - 1));
        case "VARP": return a.n === 0 ? "#DIV/0!" : round15(a.m2 / a.n);
        case "SUM": default: return round15(a.sum);
    }
}

// ---------------------------------------------------------------- group trees

function makeNode(parent, label, raw, depth, seq) {
    return { parent, label, raw, depth, seq, id: -1, kids: null, list: null, isBlank: label === "", ct: null };
}

function childOf(node, text, raw, seqRef, cell) {
    if (node.kids == null) { node.kids = new Map(); node.list = []; }
    let c = node.kids.get(text);
    if (c === undefined) {
        c = makeNode(node, text, raw, node.depth + 1, seqRef.n++);
        // number format of a numeric item (dates keep their format)
        if (raw != null && cell != null && typeof cell === "object" && cell.ct) c.ct = cell.ct;
        node.kids.set(text, c);
        node.list.push(c);
    }
    return c;
}

const collator = typeof Intl !== "undefined" ? new Intl.Collator(undefined, { numeric: true, sensitivity: "base" }) : null;
const cmpText = (a, b) => (collator ? collator.compare(a, b) : a < b ? -1 : a > b ? 1 : 0);

// ascending order of item labels: numbers, then text, blank last
function cmpSelf(a, b) {
    const an = typeof a.raw === "number", bn = typeof b.raw === "number";
    if (an && bn) return a.raw - b.raw || cmpText(a.label, b.label);
    if (an !== bn) return an ? -1 : 1;
    return cmpText(a.label, b.label);
}

function sortTree(root, fields, totalOf) {
    const stack = [root];
    while (stack.length) {
        const node = stack.pop();
        if (!node.list) continue;
        const f = fields[node.depth] || {};
        const order = f.order == null ? "asc" : f.order;
        const byVal = f.orderby != null && f.orderby !== "self" && f.orderby !== "" ? parseInt(f.orderby, 10) : -1;
        if (order === "default") {
            node.list.sort((a, b) => a.seq - b.seq);
        } else {
            const sign = order === "desc" ? -1 : 1;
            let cmp;
            if (byVal >= 0 && totalOf(byVal) != null) {
                const tv = totalOf(byVal);
                cmp = (a, b) => {
                    const x = tv(a), y = tv(b);
                    const xn = typeof x === "number", yn = typeof y === "number";
                    if (xn && yn) return (x - y) * sign || a.seq - b.seq;
                    if (xn !== yn) return xn ? -1 : 1; // missing / error totals last
                    return a.seq - b.seq;
                };
            } else {
                cmp = (a, b) => {
                    if (a.isBlank !== b.isBlank) return a.isBlank ? 1 : -1; // blank item last
                    return cmpSelf(a, b) * sign || a.seq - b.seq;
                };
            }
            node.list.sort(cmp);
        }
        for (let i = 0; i < node.list.length; i++) stack.push(node.list[i]);
    }
}

// lines of an axis in display order: { node, kind: "item"|"sub"|"grand" }
function axisLines(root, fields, nFields) {
    const out = [];
    if (nFields === 0) {
        out.push({ node: root, kind: "grand" });
        return out;
    }
    const walk = node => {
        for (let i = 0; i < node.list.length; i++) {
            const c = node.list[i];
            if (c.depth >= nFields || !c.list) {
                out.push({ node: c, kind: "item" });
            } else {
                walk(c);
                const f = fields[c.depth - 1] || {};
                if (f.stastic == null || String(f.stastic) !== "0") out.push({ node: c, kind: "sub" });
            }
        }
    };
    if (root.list) walk(root);
    out.push({ node: root, kind: "grand" });
    return out;
}

function pathOf(node) {
    const p = [];
    for (let n = node; n && n.depth > 0; n = n.parent) p.push(n);
    return p.reverse();
}

// ---------------------------------------------------------------- compute

export function pivotCompute(source, cfg, text) {
    const rowF = (cfg && cfg.row) || [], colF = (cfg && cfg.column) || [], vals = (cfg && cfg.values) || [];
    const hidden = (cfg && cfg.hidden) || null;
    const sumLabel = text && text.sum != null ? text.sum : "Total";
    const blankLabel = text && text.blank != null ? text.blank : "(blank)";
    const R = rowF.length, C = colF.length, V = vals.length;
    const empty = { cells: [], rows: 0, cols: 0, headerRows: 0, labelCols: 0, rowLines: [], colLines: [], valueOnRows: false, matches: () => false, records: 0 };
    if (!Array.isArray(source) || source.length === 0 || (R === 0 && C === 0 && V === 0)) return empty;

    const width = source[0] ? source[0].length : 0;
    const seq = { n: 0 };
    const rowRoot = makeNode(null, "", null, 0, seq.n++), colRoot = makeNode(null, "", null, 0, seq.n++);
    const rowIdx = rowF.map(f => +f.index), colIdx = colF.map(f => +f.index), valIdx = vals.map(v => +v.index);
    const types = vals.map(v => v.sumtype || "SUM");
    const needVar = types.map(t => VARIANCE_TYPES[t] === 1);
    const needProd = types.map(t => t === "PRODUCT");

    // accumulators: one array of V per (row node, column node) pair; nodes get ids lazily
    const accs = new Map();
    let nextId = 0;
    const idOf = n => (n.id < 0 ? (n.id = nextId++) : n.id);
    idOf(rowRoot); idOf(colRoot);
    const BIG = 4294967296; // 2^32: ids stay far below
    const getAccs = (rn, cn) => {
        const k = rn.id * BIG + cn.id;
        let a = accs.get(k);
        if (a === undefined) {
            a = new Array(V);
            for (let i = 0; i < V; i++) a[i] = newAcc(types[i]);
            accs.set(k, a);
        }
        return a;
    };

    const rowPath = new Array(R + 1), colPath = new Array(C + 1);
    rowPath[0] = rowRoot; colPath[0] = colRoot;
    const numBuf = new Array(V), textBuf = new Array(V);
    let records = 0;

    const usedIdx = rowIdx.concat(colIdx, valIdx);
    const rowIsEmpty = row => {
        for (let i = 0; i < usedIdx.length; i++) if (pivotCellText(row[usedIdx[i]]) !== "") return false;
        for (let c = 0; c < row.length; c++) if (pivotCellText(row[c]) !== "") return false;
        return true;
    };

    for (let r = 1; r < source.length; r++) {
        if (hidden != null && hidden[r] != null) continue;
        const row = source[r];
        if (row == null || rowIsEmpty(row)) continue;
        records++;
        let node = rowRoot;
        for (let i = 0; i < R; i++) {
            const cell = row[rowIdx[i]];
            node = childOf(node, pivotCellText(cell), pivotCellNumber(cell), seq, cell);
            idOf(node);
            rowPath[i + 1] = node;
        }
        node = colRoot;
        for (let i = 0; i < C; i++) {
            const cell = row[colIdx[i]];
            node = childOf(node, pivotCellText(cell), pivotCellNumber(cell), seq, cell);
            idOf(node);
            colPath[i + 1] = node;
        }
        if (V === 0) {
            for (let i = 0; i <= R; i++) for (let j = 0; j <= C; j++) getAccs(rowPath[i], colPath[j]);
            continue;
        }
        for (let k = 0; k < V; k++) {
            const cell = row[valIdx[k]];
            numBuf[k] = pivotCellNumber(cell);
            textBuf[k] = pivotCellText(cell);
        }
        for (let i = 0; i <= R; i++) {
            const rn = rowPath[i];
            for (let j = 0; j <= C; j++) {
                const as = getAccs(rn, colPath[j]);
                for (let k = 0; k < V; k++) {
                    const a = as[k], x = numBuf[k], t = textBuf[k];
                    if (t !== "") {
                        a.counta++;
                        if (a.set) a.set.add(x != null ? "n" + x : "s" + t);
                    }
                    if (x == null) continue;
                    a.n++;
                    a.sum += x;
                    if (x < a.min) a.min = x;
                    if (x > a.max) a.max = x;
                    if (needProd[k]) a.prod *= x;
                    if (needVar[k]) { const d = x - a.mean; a.mean += d / a.n; a.m2 += d * (x - a.mean); }
                    if (a.list) a.list.push(x);
                }
            }
        }
    }

    // null when no record falls in that row/column pair (the cell stays empty)
    const result = (rn, cn, k) => {
        if (rn.id < 0 || cn.id < 0) return null;
        const as = accs.get(rn.id * BIG + cn.id);
        if (as === undefined) return null;
        if (as.res === undefined) as.res = new Array(V);
        if (as.res[k] === undefined) as.res[k] = pivotResult(as[k], types[k]);
        return as.res[k];
    };

    // sort each axis; "sort by value" uses the item's total over the other axis
    sortTree(rowRoot, rowF, k => (k < V ? n => result(n, colRoot, k) : null));
    sortTree(colRoot, colF, k => (k < V ? n => result(rowRoot, n, k) : null));

    const valueOnRows = V >= 2 && cfg.showType === "row";
    const rowLines0 = axisLines(rowRoot, rowF, R), colLines0 = axisLines(colRoot, colF, C);
    const rowLines = [], colLines = [];
    if (valueOnRows) { for (const l of rowLines0) for (let k = 0; k < V; k++) rowLines.push({ ...l, value: k }); }
    else for (const l of rowLines0) rowLines.push({ ...l, value: V > 0 ? 0 : -1 });
    if (!valueOnRows && V > 0) { for (const l of colLines0) for (let k = 0; k < V; k++) colLines.push({ ...l, value: k }); }
    else for (const l of colLines0) colLines.push({ ...l, value: -1 });
    // no column fields and no values: the row labels are all there is
    if (C === 0 && V === 0) colLines.length = 0;

    const valueHeaderRow = !valueOnRows && V > 0 && (V >= 2 || C === 0);
    let headerRows = C + (valueHeaderRow ? 1 : 0);
    if (headerRows === 0 && (R > 0 || valueOnRows)) headerRows = 1;
    let labelCols = R + (valueOnRows ? 1 : 0);
    if (labelCols === 0 && C > 0) labelCols = 1;

    const totalText = name => (/^[\x00-\x7f]/.test(sumLabel) ? name + " " + sumLabel : name + sumLabel);
    const itemLabel = n => (n.isBlank ? blankLabel : n.label);
    // label cell: { v (text), raw (number of a numeric item), ct (its format), bold }
    const axisLabel = (line, depth) => {
        if (line.kind === "grand") return depth === 0 ? { v: sumLabel, bold: true } : null;
        const node = line.node;
        if (depth + 1 > node.depth) return null;
        const p = depth + 1 === node.depth ? node : pathOf(node)[depth];
        if (line.kind === "sub" && p === node) return { v: totalText(itemLabel(node)), bold: true };
        return { v: itemLabel(p), raw: p.isBlank ? null : p.raw, ct: p.ct };
    };

    const nRows = headerRows + rowLines.length, nCols = labelCols + colLines.length;
    const cells = new Array(nRows);
    for (let r = 0; r < nRows; r++) cells[r] = new Array(nCols).fill(null);

    // column header
    for (let j = 0; j < colLines.length; j++) {
        const line = colLines[j], c = labelCols + j;
        for (let d = 0; d < C; d++) {
            const l = axisLabel(line, d);
            if (l) cells[d][c] = { ...l, header: true };
        }
        if (valueHeaderRow) cells[C][c] = { v: vals[line.value].fullname, header: true, bold: true };
        else if (C === 0 && headerRows > 0) cells[0][c] = { v: sumLabel, header: true, bold: true };
    }
    // corner: the value's name when it has no header row of its own; field names when there are no column fields
    if (C > 0 && V === 1 && !valueOnRows) cells[0][0] = { v: vals[0].fullname, header: true, bold: true };
    if (C === 0 && headerRows > 0) {
        for (let i = 0; i < R; i++) cells[headerRows - 1][i] = { v: rowF[i].name != null ? String(rowF[i].name) : "", header: true, bold: true };
    }
    // row labels and values
    for (let i = 0; i < rowLines.length; i++) {
        const line = rowLines[i], r = headerRows + i;
        for (let d = 0; d < R; d++) {
            const l = axisLabel(line, d);
            if (l) cells[r][d] = l;
        }
        if (valueOnRows) cells[r][R] = { v: vals[line.value].fullname, bold: line.kind !== "item" };
        else if (R === 0 && labelCols > 0) cells[r][0] = { v: sumLabel, bold: true };
        for (let j = 0; j < colLines.length; j++) {
            const cl = colLines[j];
            const k = valueOnRows ? line.value : cl.value;
            if (k < 0) continue;
            const res = result(line.node, cl.node, k);
            if (res == null) continue;
            cells[r][labelCols + j] = { v: res, value: k, total: line.kind !== "item" || cl.kind !== "item" };
        }
    }

    // a data cell's records: the item labels of its row and column must match
    const matches = (rIdx, cIdx) => {
        const rl = rowLines[rIdx - headerRows], cl = colLines[cIdx - labelCols];
        if (!rl || !cl) return null;
        const rp = pathOf(rl.node), cp = pathOf(cl.node);
        return row => {
            for (let i = 0; i < rp.length; i++) if (pivotCellText(row[rowIdx[i]]) !== rp[i].label) return false;
            for (let i = 0; i < cp.length; i++) if (pivotCellText(row[colIdx[i]]) !== cp[i].label) return false;
            return true;
        };
    };

    return { cells, rows: nRows, cols: nCols, headerRows, labelCols, rowLines, colLines, valueOnRows, matches, records, width };
}

// Column types for choosing the default summary (SUM for numbers, COUNTA otherwise):
// a column is "num" when most of its first non-blank values are numbers.
export function pivotColumnTypes(source, limit = 200) {
    const out = {};
    if (!Array.isArray(source) || !source[0]) return out;
    const width = source[0].length;
    for (let c = 0; c < width; c++) {
        let num = 0, other = 0, date = 0;
        for (let r = 1; r < source.length && num + other < limit; r++) {
            const cell = source[r] && source[r][c];
            if (pivotCellText(cell) === "") continue;
            if (cell && typeof cell === "object" && cell.ct && cell.ct.t === "d") date++;
            if (pivotCellNumber(cell) != null) num++; else other++;
        }
        out[String(c)] = date > 0 && date >= num / 2 ? "date" : num > 0 && num >= other ? "num" : "string";
    }
    return out;
}
