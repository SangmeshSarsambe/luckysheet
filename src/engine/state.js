    // Engine-owned cache state (custom).
    // These used to be ad-hoc properties on `window`. The engine now reads and writes
    // lsState directly; the old window names remain as aliases (same object, read/write)
    // so existing host code and console debugging keep working.
    //   lsState.cellDataCache     window.luckysheet_getcelldata_cache      per-formula cell/range reads
    //   lsState.vlookupCache      window.__VLOOKUP_CACHE                   used-range sizes for VLOOKUP
    //   lsState.xlookupCache      window.__XLOOKUP_CACHE                   used-range sizes for XLOOKUP
    //   lsState.compiledFormulas  window.__compiledFormulaCache            compiled formula functions
    //   lsState.dependentSheets   window.luckysheet_dependentsheets_cache  which sheets depend on which
    //   lsState.sheetRefRegex     window.__lsSheetRefRegexCache            per-sheet-name regexes
    var lsState = {
        cellDataCache: null,
        vlookupCache: {},
        xlookupCache: {},
        compiledFormulas: null,
        dependentSheets: null,
        sheetRefRegex: null,
        // > 0 while a whole grid is being swapped in (undo/redo, full refreshes): the
        // "skip formulas whose inputs did not change" shortcut is not safe then, because the
        // swapped-in cells already hold their old values
        noPrune: 0,
        // > 0 while an AI turn is recording its undo steps (beginAiBatch in ai-tools.js)
        aiBatchDepth: 0
    };
    // Drops every engine cache. Safe to call at any time between recalculations.
    function lsResetCaches() {
        lsState.cellDataCache = null;
        lsState.vlookupCache = {};
        lsState.xlookupCache = {};
        lsState.compiledFormulas && lsState.compiledFormulas.clear();
        lsState.dependentSheets = null;
        lsState.sheetRefRegex = null;
    }
    (function () {
        if (typeof window == "undefined")
            return;
        var alias = {"luckysheet_getcelldata_cache":"cellDataCache","__VLOOKUP_CACHE":"vlookupCache","__XLOOKUP_CACHE":"xlookupCache","__compiledFormulaCache":"compiledFormulas","luckysheet_dependentsheets_cache":"dependentSheets","__lsSheetRefRegexCache":"sheetRefRegex"};
        Object.keys(alias).forEach(function (name) {
            var key = alias[name];
            try {
                Object.defineProperty(window, name, {
                    configurable: !0,
                    enumerable: !0,
                    get: function () {
                        return lsState[key]
                    },
                    set: function (v) {
                        lsState[key] = v
                    }
                })
            } catch (err) { }
        })
    }
    )();

export { lsResetCaches, lsState };
