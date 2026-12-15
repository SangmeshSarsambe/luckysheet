// Memory limit for undo steps that keep a whole sheet grid: row/column insert and delete, deleted
// cells. Size is estimated from the number of cells (26 MB measured on a 390,000-cell sheet).
const MAX_MB = 200, BYTES_PER_CELL = 67;

function entryCells(entry) {
    if (entry.type === "batch")
        return entry.items.reduce((n, item) => n + entryCells(item), 0);
    return (entry.type === "addRC" || entry.type === "delRC" || entry.type === "deleteCell") && entry.data && entry.data[0]
        ? entry.data.length * entry.data[0].length : 0
}

// Drops the oldest steps once the limit is passed. Undo runs in order, so everything older than a
// dropped step goes with it. The newest step always stays.
export function trimUndoHistory(history) {
    let bytes = 0;
    for (let i = history.length - 1; i >= 0; i--) {
        bytes += entryCells(history[i]) * BYTES_PER_CELL;
        if (bytes > MAX_MB * 1e6)
            return void history.splice(0, Math.min(i + 1, history.length - 1))
    }
}
