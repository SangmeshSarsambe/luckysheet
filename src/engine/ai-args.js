// AI assistant: pure helpers for the tool runner (engine/ai-tools.js). No imports, so the
// unit tests (test/ai-tools.test.mjs) load this file directly.
//   validateArgs(schema, args)  the JSON Schema subset of prompt.txt A3
//   parseA1(text)               "B2:D20", "C:C", "3:3", "A1", optional $ and 'Sheet'! prefix
//   a1Of / rangeText            back to text
//   splitSheet(text)            "'My sheet'!A1:B2" -> { sheet: "My sheet", range: "A1:B2" }
//   isColor(text)               #rrggbb (or #rgb)

const MAX_ROWS = 1048576, MAX_COLS = 16384;

function typeName(v) {
    if (v === null) return "null";
    if (Array.isArray(v)) return "array";
    if (typeof v === "number") return Number.isInteger(v) ? "integer" : "number";
    return typeof v
}

function typeOk(want, v) {
    const t = typeName(v);
    return t === want || (want === "number" && t === "integer")
}

function show(v) {
    const s = JSON.stringify(v);
    return s === undefined ? String(v) : s.length > 40 ? s.slice(0, 37) + "..." : s
}

// Returns null when args match the schema, else one error message for the model.
// Supported: type (string or list), properties, required, enum, items, minimum, maximum,
// additionalProperties (false only).
export function validateArgs(schema, args, path = "") {
    if (!schema || typeof schema !== "object")
        return null;
    const at = path || "arguments";
    if (schema.type !== undefined) {
        const types = Array.isArray(schema.type) ? schema.type : [schema.type];
        if (!types.some(t => typeOk(t, args)))
            return `${at} must be ${types.join(" or ")}, not ${typeName(args)}.`
    }
    if (schema.enum && !schema.enum.includes(args))
        return `${at} must be one of ${schema.enum.map(e => JSON.stringify(e)).join(", ")}, not ${show(args)}.`;
    if (typeof args === "number") {
        if (schema.minimum !== undefined && args < schema.minimum)
            return `${at} must be at least ${schema.minimum}.`;
        if (schema.maximum !== undefined && args > schema.maximum)
            return `${at} must be at most ${schema.maximum}.`
    }
    if (Array.isArray(args) && schema.items) {
        for (let i = 0; i < args.length; i++) {
            const e = validateArgs(schema.items, args[i], `${path || "value"}[${i}]`);
            if (e) return e
        }
    }
    if (args && typeof args === "object" && !Array.isArray(args)) {
        const props = schema.properties || {};
        for (const k of schema.required || [])
            if (args[k] === undefined)
                return `Missing "${path ? path + "." : ""}${k}".`;
        for (const k of Object.keys(args)) {
            if (!Object.prototype.hasOwnProperty.call(props, k)) {
                if (schema.additionalProperties === false)
                    return `Unknown argument "${path ? path + "." : ""}${k}". Allowed: ${Object.keys(props).join(", ") || "none"}.`;
                continue
            }
            if (args[k] === undefined)
                continue;
            const e = validateArgs(props[k], args[k], path ? path + "." + k : k);
            if (e) return e
        }
    }
    return null
}

export function columnNumber(letters) {
    let n = 0;
    for (const ch of letters.toUpperCase())
        n = n * 26 + (ch.charCodeAt(0) - 64);
    return n - 1
}

export function columnLetters(c) {
    let s = "";
    for (c = c + 1; c > 0; c = Math.floor((c - 1) / 26))
        s = String.fromCharCode(65 + (c - 1) % 26) + s;
    return s
}

export function a1Of(r, c) {
    return columnLetters(c) + (r + 1)
}

// { row:[r0,r1], column:[c0,c1] } -> "A1:B2" ("A1" for one cell)
export function rangeText(rg) {
    const a = a1Of(rg.row[0], rg.column[0]), b = a1Of(rg.row[1], rg.column[1]);
    return a === b ? a : a + ":" + b
}

// "'My sheet'!A1:B2" / "Data!A1" / "A1" -> { sheet, range }
export function splitSheet(text) {
    const s = String(text).trim();
    const at = s.lastIndexOf("!");
    if (at < 0)
        return { sheet: null, range: s };
    let sheet = s.slice(0, at).trim();
    if (sheet.length > 1 && sheet[0] === "'" && sheet[sheet.length - 1] === "'")
        sheet = sheet.slice(1, -1).replace(/''/g, "'");
    return { sheet, range: s.slice(at + 1).trim() }
}

const CELL = /^\$?([A-Za-z]{1,3})\$?([0-9]{1,7})$/, COL = /^\$?([A-Za-z]{1,3})$/, ROW = /^\$?([0-9]{1,7})$/;

// A1 text (no sheet) -> { row:[r0,r1] | null, column:[c0,c1] | null } or null when invalid.
// row null = whole columns ("C:E"), column null = whole rows ("3:5"). Corners are sorted.
export function parseA1(text) {
    if (typeof text !== "string")
        return null;
    const parts = text.trim().split(":");
    if (parts.length > 2 || !parts[0])
        return null;
    const [p, q = p] = parts;
    let m1 = CELL.exec(p), m2 = CELL.exec(q);
    if (m1 && m2) {
        const r = [+m1[2] - 1, +m2[2] - 1].sort((x, y) => x - y), c = [columnNumber(m1[1]), columnNumber(m2[1])].sort((x, y) => x - y);
        return r[0] < 0 || r[1] >= MAX_ROWS || c[1] >= MAX_COLS ? null : { row: r, column: c }
    }
    if (parts.length === 2) {
        m1 = COL.exec(p), m2 = COL.exec(q);
        if (m1 && m2) {
            const c = [columnNumber(m1[1]), columnNumber(m2[1])].sort((x, y) => x - y);
            return c[1] >= MAX_COLS ? null : { row: null, column: c }
        }
        m1 = ROW.exec(p), m2 = ROW.exec(q);
        if (m1 && m2) {
            const r = [+m1[1] - 1, +m2[1] - 1].sort((x, y) => x - y);
            return r[0] < 0 || r[1] >= MAX_ROWS ? null : { row: r, column: null }
        }
    }
    return null
}

export function isColor(v) {
    return typeof v === "string" && /^#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})$/.test(v)
}

// Rows or columns named in text, for the structure tools.
// type "rows": "5", "5:7", or any A1 range ("A5:D7" -> its rows)
// type "columns": "C", "C:E", or any A1 range ("C1:E9" -> its columns)
// -> [first, last] (0-based) or null
export function parseLines(type, text) {
    if (typeof text !== "string")
        return null;
    const t = text.trim();
    if (type === "rows") {
        if (ROW.test(t)) {
            const r = +ROW.exec(t)[1] - 1;
            return r >= 0 && r < MAX_ROWS ? [r, r] : null
        }
        const rg = parseA1(t);
        return rg && rg.row ? rg.row : null
    }
    if (type === "columns") {
        if (COL.test(t)) {
            const c = columnNumber(COL.exec(t)[1]);
            return c < MAX_COLS ? [c, c] : null
        }
        const rg = parseA1(t);
        return rg && rg.column ? rg.column : null
    }
    return null
}

// text for [first, last]: rows "5:7" / "5", columns "C:E" / "C"
export function linesText(type, span) {
    const f = type === "rows" ? i => String(i + 1) : columnLetters;
    return span[0] === span[1] ? f(span[0]) : f(span[0]) + ":" + f(span[1])
}

// Row or column indices (any order, 0-based) as spans: [2,3,4,9] -> ["C:E", "J"] (columns).
// At most `limit` spans; a last entry "+N more" says how many were left out.
export function spansText(type, indices, limit = 20) {
    const sorted = [...new Set(indices.map(Number).filter(i => Number.isInteger(i) && i >= 0))].sort((a, b) => a - b);
    const spans = [];
    for (const i of sorted) {
        const last = spans[spans.length - 1];
        last && i === last[1] + 1 ? last[1] = i : spans.push([i, i])
    }
    const out = spans.slice(0, limit).map(s => linesText(type, s));
    spans.length > limit && out.push("+" + (spans.length - limit) + " more");
    return out
}
