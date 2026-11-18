// (custom) the places in the engine that charts must hear about call these. The chart module
// (modules/075-Io.js) fills them in when it loads; until then they do nothing. Kept in its
// own file so the grid, undo and sheet modules need not import the chart module.
export const chartHooks = {
    // the grid was redrawn: a cell in a chart's range may have changed
    redraw() {},
    // row heights, column widths or zoom changed
    relayout() {},
    // the grid scrolled (frozen panes clip charts)
    scroll() {},
    // a sheet became the current one
    showSheet(sheetIndex) {},
    // rows/columns were inserted or deleted: { type, sheetIndex, index, count }
    rowCol(op) {},
    // undo/redo of a row/column change: chart ranges as recorded on the history entry
    restoreRanges(snapshot) {},
    // undo/redo of a chart change
    applyHistory(entry, which) {},
    // a chart is selected (keyboard Delete removes it)
    hasSelection() { return false; },
    deleteSelected() {},
    deselect() {},
    // the charts of a sheet for its copy (new ids; ranges on the sheet point at the copy)
    copyCharts(sheet, newIndex) {
        return (sheet && sheet.chart || []).map(c => {
            const n = JSON.parse(JSON.stringify(c));
            n.chart_id = "chart_" + Math.random().toString(36).slice(2, 10) + "_" + Date.now();
            n.sheetIndex = newIndex;
            const r = n.chartOptions && n.chartOptions.range;
            r && r.sheetIndex == sheet.index && (r.sheetIndex = newIndex);
            return n;
        });
    },
    // the workbook is being destroyed
    destroy() {},
};
