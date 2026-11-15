# Name map

Names in the original bundle were minified. This table lists every shared name that has
been given a readable one, so old line references and notes can still be traced.
Names not listed here still carry their original short name.

| Original | Now | Defined in | What it is |
|---|---|---|---|
| `lt` | `columnIndexToLetters` | `modules/099-ht.js` | 27 -> "AB" |
| `cl` | `columnLettersToIndex` | `modules/099-ht.js` | "AB" -> 27 |
| `ja` | `compareWith` | `modules/074-Li.formula-runtime-helpers.js` | Evaluates binary operators between values, ranges and arrays (window.luckysheet_compareWith) |
| `Xe` | `dataVerificationCtrl` | `modules/046-pr.data-verification.js` | Data validation |
| `ll` | `dropCell` | `modules/052-Zs.drop-cell-autofill.js` | Autofill (drag-fill) |
| `we` | `editor` | `modules/026-Kt.flowdata-control.js` | Grid copy helpers (deepCopyFlowData) and bulk value writes |
| `Me` | `errorCodes` | `modules/003-Mt.js` | The spreadsheet error strings (#VALUE!, #N/A, ...) |
| `p` | `formula` | `modules/078-Ht.formula-engine.js` | The formula engine object: parsing, execfunction, recalculation, calc chain, dependency index |
| `W` | `freeze` | `modules/053-Hl.freeze.js` | Frozen rows/columns |
| `M` | `funcMethods` | `modules/072-Ni.js` | Helpers used by the built-in functions to read arguments |
| `it` | `generateCellValue` | `modules/038-Al.js` | Detects the type/format of a typed value: returns [display text, cell type, value] |
| `Ft` | `getAllSheets` | `modules/013-Et.store-getters.js` | Returns the array of all sheet objects |
| `wc` | `getArrayData` | `modules/074-Li.formula-runtime-helpers.js` | Parses an array literal such as {1,2;3,4} (window.luckysheet_getarraydata) |
| `nr` | `getCellData` | `modules/074-Li.formula-runtime-helpers.js` | Reads a cell or range for a formula (window.luckysheet_getcelldata) |
| `zl` | `getCellFormula` | `modules/030-Yt.js` | Returns the formula text of a cell |
| `O2` | `getCellObject` | `modules/030-Yt.js` | Returns the live cell object of a cell on any sheet |
| `Nt` | `getDataBySelection` | `modules/030-Yt.js` | Returns the cells of a selection |
| `Q` | `getLocale` | `modules/010-vt.locale-index.js` | Returns the active language strings |
| `la` | `getRangeData` | `modules/030-Yt.js` | Copies the cells of a range out of a grid (with spilled values overlaid) |
| `Tc` | `getSpecialReference` | `modules/074-Li.formula-runtime-helpers.js` | Structured/special reference support (window.luckysheet_getSpecialReference) |
| `qn` | `getValues` | `modules/074-Li.formula-runtime-helpers.js` | Unwraps a list of formula arguments in place (window.luckysheet_getValue) |
| `xc` | `indirectCheck` | `modules/074-Li.formula-runtime-helpers.js` | INDIRECT support (window.luckysheet_indirect_check) |
| `_c` | `indirectCheckReturn` | `modules/074-Li.formula-runtime-helpers.js` | INDIRECT support (window.luckysheet_indirect_check_return) |
| `t1` | `initFunctionList` | `modules/119-l1.js` | Registers the built-in functions (window.luckysheet_function) |
| `H` | `isErrorValue` | `modules/003-Mt.js` | True for spreadsheet error values such as #N/A |
| `fe` | `isRealNull` | `modules/003-Mt.js` | True for null, undefined or blank |
| `B` | `isRealNumber` | `modules/003-Mt.js` | True for numbers and numeric strings |
| `kl` | `lazyCommonJs` | `modules/000-runtime-header.js` | Bundle runtime: lazy CommonJS-style module wrapper |
| `Ie` | `lazyInit` | `modules/000-runtime-header.js` | Bundle runtime: runs a module's start-up code once, on first call |
| `Je` | `methods` | `modules/049-Pl.js` | Lifecycle helpers and hook dispatch (createHookFunction, destroy) |
| `Cc` | `offsetCheck` | `modules/074-Li.formula-runtime-helpers.js` | OFFSET support (window.luckysheet_offset_check) |
| `Ua` | `parseData` | `modules/074-Li.formula-runtime-helpers.js` | Unwraps a formula argument to a plain value (window.luckysheet_parseData) |
| `_t` | `preciseCalc` | `modules/074-Li.formula-runtime-helpers.js` | Decimal-safe + - * / % (window.luckysheet_calcADPMM) |
| `ul` | `publicApi` | `modules/122-d1.api-entry.js` | The object exposed as the global `luckysheet` |
| `bt` | `rangeToAddress` | `modules/013-Et.store-getters.js` | Range object -> address text such as Sheet1!A1:B2 |
| `gc` | `recalcChangedRanges` | `modules/063-Gt.refresh-undo.js` | Recalculates everything that depends on the given ranges |
| `He` | `redrawGrid` | `modules/063-Gt.refresh-undo.js` | Repaints the visible canvas |
| `Bn` | `refreshAfterRowColChange` | `modules/063-Gt.refresh-undo.js` | Applies the result of inserting or deleting rows/columns and re-evaluates the sheet's formulas |
| `Ye` | `refreshGrid` | `modules/063-Gt.refresh-undo.js` | Applies changed cells of a range, records undo, recalculates and redraws |
| `Yl` | `refreshGridAll` | `modules/063-Gt.refresh-undo.js` | Applies a whole new grid (resize, row/column changes, full data change) |
| `Aa` | `refreshRange` | `modules/063-Gt.refresh-undo.js` | Applies a new grid for a range change and records undo |
| `xt` | `selection` | `modules/068-qa.selection-copy-paste.js` | Copy, cut and paste handlers |
| `ne` | `server` | `modules/065-Jt.server-sync.js` | Collaboration/back-end sync (saveParam, history, websocket) |
| `Wn` | `setAllSheets` | `modules/014-Sn.store-setters.js` | Replaces the array of all sheet objects |
| `At` | `setCellValue` | `modules/039-fr.js` | Writes a value or cell object into a grid at (row, column), formatting it |
| `me` | `settings` | `modules/001-Sl.config.js` | luckysheet.config: options passed to create() plus the custom engine flags |
| `ve` | `sheetManage` | `modules/077-gl.sheet-manage.js` | Sheet management: create, switch, copy, delete, build grid from celldata |
| `K` | `sheetPosition` | `modules/013-Et.store-getters.js` | Sheet index (id) -> position in the sheets array |
| `tt` | `showSelectionHighlight` | `modules/093-Xt.js` | Redraws the selection boxes |
| `h` | `store` | `modules/002-Ze.store.js` | Global state: current sheet grid (flowdata), all sheets (luckysheetfile), selection, undo/redo stacks |
| `U` | `tooltip` | `modules/066-el.dialogs.js` | Dialogs and info/confirm pop-ups |
| `L` | `typeOf` | `modules/099-ht.js` | Type name of a value: string, number, array, object, null, ... |
