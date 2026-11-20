// (custom) Find and Replace matching, Excel rules. No DOM or store access (runs under node:test).
// The dialog is modules/091-Vo.search-replace.js.
//
// Excel behaviour implemented here:
//   - wildcards are always on: * = any run of characters, ? = one character, ~* ~? ~~ = the
//     literal character; every other character (. ( ) [ ] $ ^ + | \ ...) is literal
//   - "Match case" off = case-insensitive
//   - "Match entire cell contents" = the pattern must cover the whole text
//   - a cell's text is its displayed value ("Look in: Values") or, for formula cells, the
//     formula ("Look in: Formulas"); Replace always works on formulas / underlying values
//   - Replace replaces every occurrence in the cell; with "entire cell" it replaces the cell
// Optional (not in Excel): "Regular expression" treats the text as a JavaScript regex.

// pattern source for Excel wildcards
export function wildcardToRegExpSource(text) {
    let out = "";
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === "~" && i + 1 < text.length && "*?~".includes(text[i + 1])) {
            out += "\\" + text[++i];
        } else if (ch === "*") {
            out += "[\\s\\S]*";
        } else if (ch === "?") {
            out += "[\\s\\S]";
        } else {
            out += ch.replace(/[.*+?^${}()|[\]\\\/-]/g, "\\$&");
        }
    }
    return out;
}

// -> { test(text), replace(text, replacement) -> { text, count } } or { error }
export function buildMatcher(text, { regex = false, wholeCell = false, matchCase = false } = {}) {
    if (text == null || text === "") return { error: "empty" };
    let source = regex ? text : wildcardToRegExpSource(text);
    if (wholeCell) source = "^(?:" + source + ")$";
    const flags = matchCase ? "g" : "gi";
    let re;
    try {
        re = new RegExp(source, flags);
        // a pattern that only matches empty text (e.g. "*" alone with nothing else) still
        // matches every cell, like Excel; nothing else to check
    } catch (err) {
        return { error: "regex", message: String(err && err.message || err) };
    }
    const test = s => {
        if (s == null) return false;
        re.lastIndex = 0;
        return re.test(String(s));
    };
    const replace = (s, replacement) => {
        s = s == null ? "" : String(s);
        let count = 0;
        re.lastIndex = 0;
        // a function replacer: "$&", "$1" in the replacement text stay literal (Excel)
        const out = s.replace(re, m => (count++, replacement));
        return { text: out, count };
    };
    return { test, replace };
}

// The text Find compares for a cell.
//   cell: the cell object (or a primitive), display: its displayed text (already worked out
//   by the caller), lookIn: "values" | "formulas"
export function cellSearchText(cell, display, lookIn) {
    if (cell == null) return null;
    if (lookIn === "formulas") {
        if (typeof cell === "object") {
            if (cell.f != null && cell.f !== "") return String(cell.f);
            return rawText(cell, display);
        }
        return String(cell);
    }
    if (display == null || display === "") return null;
    return String(display);
}

// The editable text of a constant cell (what the formula bar shows): numbers unformatted,
// dates/booleans/text as displayed.
export function rawText(cell, display) {
    if (cell == null) return null;
    if (typeof cell !== "object") return String(cell);
    let v = cell.v;
    if (v != null && typeof v === "object") v = v.v;
    if (v == null || v === "") return display == null || display === "" ? null : String(display);
    const t = cell.ct && cell.ct.t;
    if (t === "d" || t === "b") return display != null ? String(display) : String(v);
    if (typeof v === "number") return String(v);
    return String(v);
}

// Order of cells for Find Next: by rows (Excel's default "Search: By Rows").
// matches: [{ r, c }] in any order -> sorted copy
export function sortByRows(matches) {
    return matches.slice().sort((a, b) => a.r - b.r || a.c - b.c);
}

// The match after (or before, with back) position {r, c} in a by-rows list, wrapping around.
// -> index into matches (-1 when empty)
export function nextIndex(matches, r, c, back = false) {
    const n = matches.length;
    if (!n) return -1;
    if (!back) {
        for (let i = 0; i < n; i++) {
            const m = matches[i];
            if (m.r > r || m.r === r && m.c > c) return i;
        }
        return 0;
    }
    for (let i = n - 1; i >= 0; i--) {
        const m = matches[i];
        if (m.r < r || m.r === r && m.c < c) return i;
    }
    return n - 1;
}
