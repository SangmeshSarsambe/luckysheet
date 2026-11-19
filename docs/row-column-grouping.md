# Row and column grouping (outline)

Excel-style grouping of rows and columns: up to 8 nested levels, +/- buttons, level buttons,
Expand/Collapse all, Clear outline, toolbar and right-click menus, Alt+Shift+Right/Left,
undo/redo, saved with the sheet.

## How it is built

| File | What it does |
|---|---|
| `src/engine/outline-model.js` | The model and every rule, with no DOM or store access (unit-tested under node). |
| `src/modules/125-outline.js` | Drawing the strips, mouse, level buttons, menus, shortcuts, applying changes, undo/redo, API. |
| `src/engine/outline-hooks.js` | Empty hooks the core calls; the outline module fills them in at start-up (same pattern as `chart-hooks.js`). |

The feature reuses the engine's own mechanisms instead of adding parallel ones:

- **Hiding** goes through `config.rowhidden` / `config.colhidden`, the same maps "Hide rows" and
  the filter use, so drawing, scrolling, selection, copy, export and formulas see grouped rows as
  hidden with no change to them. Nothing is hidden with CSS.
- **The outline strip** is made by widening `store.rowHeaderWidth` / `store.columnHeaderHeight`
  (set in one place, `034-Ti.js`), so every position in the engine (grid, freeze, scrollbars,
  editor, hit-testing) moves with it. The strip is drawn on the header canvas.
- **Storage** is `sheet.config.outline`. Saving (`toJson`, `getAllSheets`), sheet copy,
  collaboration (`saveParam("cg")`) and undo of row/column insert/delete (which restore the
  whole config) carry it with no extra code.

## Data model (Excel's)

```js
sheet.config.outline = {
  rows: {
    level:     { "5": 1, "6": 2, ... },   // outline level 1..8 per row; missing = 0
    collapsed: [[1, 5, 12], ...],         // collapsed groups: [level, first, last]
    hidden:    { "6": 1, ... }            // rows hidden BY the outline
  },
  cols: { ... same ... },
  summaryBelow: true, summaryRight: true  // optional; Excel's defaults
}
```

- A **group** is a run of consecutive rows whose level is >= L. Parents, children, level numbers
  and ids are worked out from the levels, never stored, so they cannot get out of sync after
  inserts, deletes or undo.
- **Group** raises the level of every selected row by one; **Ungroup** lowers it. Nesting,
  partial overlap and splitting a group all follow from that, as in Excel.
- **Collapse** hides the detail rows; the summary row (below the group) stays visible. Expanding
  a parent keeps a collapsed child collapsed.
- **`hidden`** records which rows the outline hid. Expanding or clearing shows only those, and
  never rows a filter hides, so rows hidden by the user or a filter stay hidden.
- Sheets saved before this feature have no `outline` key and load unchanged.

## Using it

**Mouse:** the strip left of the row numbers / above the column letters. `-` collapses, `+`
expands, a click on a bracket collapses that group, the numbered buttons in the corner show
outline levels (1 = top summaries only).

**Toolbar:** "Group / outline" drop-down (Group rows, Group columns, Ungroup rows, Ungroup
columns, Expand group, Collapse group, Expand all, Collapse all, Clear outline). Hidden with
`showtoolbarConfig: { outline: false }`.

**Right-click:** row header menu has the row actions, column header menu the column actions,
the cell menu has Group/Ungroup rows/columns. Items that do not apply to the selection are
greyed out. Hidden with `cellRightClickConfig: { outline: false }`.

**Keyboard:** Alt+Shift+Right groups the selection, Alt+Shift+Left ungroups it (columns when
whole columns are selected, rows otherwise).

**API** (`luckysheet.*`, the current sheet unless `{ order }` is given):

```js
luckysheet.groupRows(start, end, { order })        // 0-based, inclusive; true/false
luckysheet.ungroupRows(start, end, { order })
luckysheet.groupColumns(start, end, { order })
luckysheet.ungroupColumns(start, end, { order })
luckysheet.collapseGroup('row' | 'column', index, level?, { order })   // index: any row in the group or its summary row
luckysheet.expandGroup('row' | 'column', index, level?, { order })
luckysheet.setOutlineLevel('row' | 'column', level, { order })          // Excel's level buttons
luckysheet.expandAllGroups(type?, { order })       // type omitted: rows and columns
luckysheet.collapseAllGroups(type?, { order })
luckysheet.clearOutline(type?, { order })
luckysheet.getOutline({ order })   // { rows: { maxLevel, groups: [{ level, start, end, collapsed }] }, cols: ... }
```

Errors (9th level, nothing grouped to ungroup, ...) show a message and return `false`.
A protected sheet allows grouping only where it allows formatting rows/columns (Excel).

## Changes to existing engine files

Each is a single hook call or a few lines, marked `(custom)`:

| File | Change | Why |
|---|---|---|
| `034-Ti.js` | header width/height + strip size | room for the strips; the whole layout follows |
| `061-Fi.js` | numbers/letters drawn beside the strip; strip drawn | the strips live on the header canvas |
| `109-Mm.js` | a mousedown on the strip is not a row/column selection | +/- clicks |
| `047-sa.js` | `shiftConfig` before insert/delete rows/columns is applied | groups move with rows |
| `079-Fo.js` | `outlineChange` undo/redo entries | undo/redo of grouping |
| `077-gl.sheet-manage.js` | `showSheet` on sheet switch | each sheet has its own strip size |
| `044-kn.js` | `reapply` where the filter rewrites `rowhidden`; clearing the filter now sends the real `rowhidden` to the server instead of `{}` | the filter replaced every hidden row, so collapsed groups opened |
| `065-Jt.server-sync.js` | relayout when `colhidden` or `outline` arrives from another user | collaboration |
| `098-nl.menu-button.js` | `exportExcel` in the three Excel exporters | outline levels in .xlsx |
| `011-as.js` | the toolbar button | toolbar |
| `092-pa.js`, `122-d1.api-entry.js` | API methods, start-up | API |
| `006`–`009` locale files | `outline` strings (en, zh, es, zh-TW) | menus |
| `src/index.hooks.js` (test build only) | `__internals.outline` | tests |

## Tests

| Command | What |
|---|---|
| `npm test` | 40 unit tests of the model (`test/outline.test.mjs`) plus the existing suite |
| `node tools/outline-test.mjs [--shot]` | 99 browser checks: mouse, menus, keyboard, nesting, levels, undo/redo, insert/delete, sheet switch/copy, save/load, rows+columns, filter, sort, merges, formulas, zoom, protection, Excel export, 50,000 rows and 600 columns |
| `node tools/outline-real.mjs [sheet]` | the real workbook (`data/sheets`): timing, no value changes, no recalculation |

Measured (headless Edge): collapse/expand all on 50,000 rows 16-19 ms, 600 columns 2-5 ms;
on the real "Actuals" sheet (2,409 x 162, 16,738 formulas) every action 9-26 ms with zero
recalculations and no cell change.

## Bringing it into the host app

1. `npm run build`
2. Copy `dist/luckysheet.umd.js` over `lib/luckysheet/js/luckysheet.umd.js` in the host app
   (bump its `?v=` in `index.html`).
3. Nothing else is required: no new CSS or script files. To hide the toolbar button or the menu
   items, use `showtoolbarConfig.outline` / `cellRightClickConfig.outline` in `luckysheet.create`.
4. If the back end stores sheet `config` key by key, make sure it keeps the new `outline` key
   (it arrives as `saveParam("cg", ..., { k: "outline" })`, like `rowhidden`).

## Known limitations

- **SUBTOTAL 101-111** does not skip hidden rows in this engine (for any kind of hidden row);
  grouping does not change that. Plain `SUBTOTAL(9, ...)`, `SUM`, etc. are unaffected.
- **Excel import** is not part of this engine (the host imports .xlsx), so outline levels in an
  imported file are not read yet. Export writes them.
- **Excel export** writes levels and hidden rows, but not the `collapsed` flag of the summary
  row; Excel opens collapsed groups with their rows hidden and the button may show `-`.
- A row unhidden with "Unhide rows" inside a collapsed group stays visible until the next
  grouping action, which hides it again.
- **Summary above / left** (`summaryBelow: false`) is supported by the model and drawing but has
  no menu option yet.
- Creating groups through the API costs about 3-6 ms per call on large sheets (each call
  refreshes the layout); a batch API would help if thousands are created at once.
- No "Auto outline" (groups from formulas) and no "Settings" dialog.
