// (custom) The places in the engine that row/column grouping (the outline) must hear about
// call these. The outline module (modules/125-outline.js) fills them in when it loads; until
// then they do nothing, so the grid, undo and row/column modules need not import it.
export const outlineHooks = {
    // width (px) of the outline strip left of the row headers / height above the column headers
    rowGutter() { return 0; },
    colGutter() { return 0; },
    // the row headers were drawn on ctx (CSS px): scrollTop, visible height, y offset of the
    // first header row, first and last visible row index
    drawRows(ctx, scrollTop, height, offsetTop, first, last) {},
    // the same for the column headers: scrollLeft, visible width, x offset, first/last column
    drawCols(ctx, scrollLeft, width, offsetLeft, first, last) {},
    // mousedown on the row / column headers; true when the outline strip took it
    rowHeaderMouseDown(event) { return false; },
    colHeaderMouseDown(event) { return false; },
    // rows/columns are being inserted or deleted; `config` is the sheet's NEW config (a copy
    // the caller owns) and is updated in place: { type, index, count, filter }
    shiftConfig(config, op) {},
    // a filter rewrote config.rowhidden (in place, before it is stored): hide the rows of
    // collapsed groups again; never shows a row
    reapply(config) {},
    // Excel export (ExcelJS worksheet, sheet object): write outline levels
    exportExcel(worksheet, sheet) {},
    // undo/redo of an outline change
    applyHistory(entry, which) {},
    // a sheet became the current one (its outline strip may have a different size)
    showSheet(sheetIndex) {},
};
