// Sort rows of cells, as Excel does: a formula that moves keeps pointing at its own row
// (=A2*B2 moved one row up becomes =A1*B1; $ references stay). keys: [{ i, asc }], the main key
// last (the sort is stable). Used by every sort: toolbar, sort dialog, filter menu and API.
import { Br } from "../modules/056-ia.js";
import { formula } from "../modules/078-Ht.formula-engine.js";

export function sortRows(rows, keys) {
    const from = new Map(rows.map((row, r) => [row, r]));
    const sorted = keys.reduce((list, k) => Br(list, k.i, k.asc), rows.slice());
    sorted.forEach((row, r) => {
        const by = r - from.get(row);
        by && row.forEach(cell => {
            if (cell && cell.f)
                cell.f = "=" + formula.functionCopy(cell.f, by > 0 ? "down" : "up", Math.abs(by))
        })
    });
    return sorted
}
