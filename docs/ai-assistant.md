# AI assistant: design notes

The build plan and shared contracts are in `prompt.txt` (Part A). This file records the
decisions made while building, session by session.

## Browser side (session 1)

- Panel: `src/modules/126-ai-assistant.js`, registered in `122-d1.api-entry.js`.
  `luckysheet.openAiPanel()` and `closeAiPanel()` are defined in `092-pa.js`.
- The **✦ AI** toolbar button comes first in the toolbar (`Mr` in `011-as.js`). At the end of the
  toolbar it fell into the "More" overflow menu.
- The panel is a child of the container, pinned to its right edge. `054-rr.js` subtracts its
  width, so the grid, toolbar and sheet bar shrink instead of being covered.
- Options: `luckysheet.create({ ai: { enabled, url, mock } })`. Defaults are in `005-fu.js` and
  are merged in `create`. `enabled: false` hides the button.
- Transport seam: `aiAssistant.setTransport(fn)` takes
  `fn(message, onEvent, signal, ctx)`. Events are `text`, `toolStart`, `toolDone`, `error` and
  `done`. `ctx.confirm(opts)` shows the Apply/Cancel card.
- Text is never inserted as HTML. The panel understands only `**bold**` and line breaks.
- Browser test: `node tools/ai-panel-test.mjs` (needs `node tools/serve.mjs` running).

## Server side (session 2)

> **Since 2026-12-02 the host app is WFM_Solutions** (`WFM_Solutions-main/WFM_Solutions.Web`,
> branch `feature/ai-assistant`). The same `Ai/` code was moved there, and ls-server is retired.
> The provider we use is OpenAI (decided 2026-12-06; there is no Claude API). Until the key is set, Fake and Local are used. Paths below are as they were in session 2.

### The host app
No existing ASP.NET MVC app for the spreadsheet was found, so a new one was created:

- `C:\Sangmesh\ls-server` (a separate folder, not inside this repo)
  - `LsServer.sln`
  - `src/LsServer`: **ASP.NET Core MVC, .NET 9** (SDK 9.0.316)
  - `tests/LsServer.Tests`: xUnit, including `WebApplicationFactory` endpoint tests

It can be merged into the real host app later. Everything AI-related is in `Ai/` plus
`Controllers/AiController.cs` and the four lines in `Program.cs`.

### What was found and decided

| Question | Answer |
|---|---|
| Core or classic MVC? | ASP.NET Core MVC (.NET 9): built-in DI, `IOptions`, `ILogger`, SSE possible later |
| Authentication | None yet (new app). `/ai/ping` only works in Development. Session 3 must add `[Authorize]` once sign-in is decided. |
| Logging | Built-in `ILogger` (console). |
| Configuration and secrets | `appsettings.json` section `Ai`. The key comes from **user secrets** (`UserSecretsId` is set) or an environment variable (`Ai__ApiKey` / `OPENAI_API_KEY`). |
| Anti-forgery | No global filter in this app. MVC controllers don't validate tokens unless asked. Session 3 decides, together with auth. |
| Microsoft.Extensions.AI usable? | Yes: `Microsoft.Extensions.AI` and `Microsoft.Extensions.AI.OpenAI` **11.0.1**, which target net8/9/10, net462 and netstandard2.0. The OpenAI SDK is 2.15.0. So `IChatClient` is the abstraction, and no own `ILlmClient` is needed. |
| Which OpenAI API? | Chat Completions (`OpenAI.Chat.ChatClient(...).AsIChatClient()`). Function calling works through `IChatClient` either way. The Responses API (`ResponsesClient.AsIChatClient`) is a later option. |

### Code
| File | Purpose |
|---|---|
| `Ai/AiOptions.cs` | The `Ai` section: Provider, Model, Endpoint, ApiKey (secret), MaxOutputTokens, TimeoutSeconds, ToolsPath, MaxRounds, MaxMessageChars |
| `Ai/Providers/ChatClientFactory.cs` | Builds the `IChatClient` for the provider: Fake, Local and OpenAI. AzureOpenAI and Anthropic are only reserved names that give a clear "not implemented" error; neither is planned. The client is created on first use, so the site starts even without a key. A missing setting gives an `AiConfigurationException` that names the setting. |
| `Ai/Providers/FakeChatClient.cs` | Echoes `(fake) You said: …`. Its constructor accepts a scripted responder (for session 3's scripted tool calls and for tests). |
| `Ai/Providers/InstrumentedChatClient.cs` | Wraps every provider: the default `MaxOutputTokens`, the per-call timeout (which becomes a `TimeoutException`), and one log line per call (provider, model, input/output tokens, ms). It never logs keys or content. |
| `Ai/Services/AiPingService.cs`, `Ai/Dtos/PingDtos.cs`, `Controllers/AiController.cs` | **Temporary** `POST /ai/ping {text}` → `{reply, provider, model}`, Development only. Errors are `{error}` with 400, 503 (configuration), 504 (timeout) or 502 (provider: 401 key, 404 model, 429 rate/credit). **Remove in session 3.** |

### Running it
```
cd C:\Sangmesh\ls-server
dotnet test                                    # 13 tests
cd src\LsServer
dotnet run --launch-profile http               # http://localhost:5039
curl -X POST http://localhost:5039/ai/ping -H "Content-Type: application/json" -d "{\"text\":\"hello\"}"
```
Switching to ChatGPT is configuration only. Run these in your own terminal, so the key never
appears anywhere else:
```
cd C:\Sangmesh\ls-server\src\LsServer
dotnet user-secrets set "Ai:ApiKey" "<your OpenAI key>"
dotnet user-secrets set "Ai:Provider" "OpenAI"
dotnet user-secrets set "Ai:Model" "<a model id from your OpenAI account>"
```
To switch back: `dotnet user-secrets set "Ai:Provider" "Fake"`.

## Session 3: the chat loop (in WFM_Solutions)

Server: `WFM_Solutions.Web`. Our code is in `Ai/` and `Controllers/AiController.cs`. Never change
the older `AIAssistant/` folder, which other features use.

| File | Purpose |
|---|---|
| `Controllers/AiController.cs` | `POST /ai/chat` (contract A4). Maps errors to `{error}`: 400 for bad input, 404 for an unknown or expired chat or another user's, 409 for results when nothing is pending, 429 for the daily limit, 502/503/504 for provider, configuration and timeout. `/ai/ping` was removed. |
| `Ai/Services/AiChatService.cs` | One model round per request. A message starts a turn; tool results continue it. Results must answer exactly the pending call ids (in any order; they are sent to the model in call order). `Ai:MaxRounds` ends a turn politely. A new message while calls are pending closes them as "stopped". |
| `Ai/Conversations/*` | An in-memory store (`Ai:ConversationIdleMinutes`, default 120), one gate per conversation, and `HistoryTrimmer`: the system prompt, the last 6 finished turns, then the current turn. Older tool results shrink to one line of 100 characters or less. Only the current user message carries the sheet context. |
| `Ai/Tools/ToolCatalog.cs`, `Ai/ai-tools.json` | Tool declarations only; the browser runs the tools. One stable list instance keeps the prompt prefix identical on every call (good for caching). Session 4 replaces the stub JSON through `npm run copy:wfm`. |
| `Ai/Prompts/system.md` | The system prompt, kept short. It is published with the app. |
| `Ai/Services/UsageTracker.cs` | Tokens per user per UTC day. `Ai:DailyTokenLimitPerUser` (0 = off) is checked before the model is called. |
| `Ai/AiUser.cs` | `IAiUserAccessor`. For now it always returns the fixed user `"test"`, because the app has no sign-in. |

Browser (`126-ai-assistant.js`): when `ai.mock` is false, `httpTransport` posts
`{conversationId, message, context}`. It runs each `toolCalls` entry in order and posts all
results in one request (without a context), repeating until `done`. Stop aborts the fetch, and
New chat forgets the conversation id. `buildContext()` returns the workbook name (`title`), the
active sheet, the selection, each sheet's used size, the used range, the header row (the first
non-empty row) and at most 5 sample rows. Cells are cut to 60 characters, numbers stay numbers,
and trailing empty cells are dropped; headers and sample rows cover at most 30 columns.
`get_sheet_overview` returns the same object. An unknown tool returns
`{ok:false, error:"Unknown tool ..."}`.

Tests:
- `dotnet test` in WFM: 29
- `node tools/ai-chat-test.mjs`: 17, against a scripted `/ai/chat`
- `node tools/ai-panel-test.mjs`: 25
- `npm test`: 123

On the real plan sheet with Fake, "hello", "demo" and "fail" work end to end. The context is
about 2.4k characters, and each call is about 950 input tokens (Fake's estimate).

## Session 4: tools framework, batch undo, 4 core tools

| File | Purpose |
|---|---|
| `ai/tools.json` | The tool catalog (contract A3), the single source. The bundle imports it, and `npm run build` copies it to `dist/ai-tools.json`. `npm run copy:wfm` then puts it in `WFM_Solutions.Web/Ai/ai-tools.json`, which the server sends to the model. |
| `src/engine/ai-args.js` | Pure helpers with no imports: `validateArgs` (the A3 schema subset; `type` may be a list), `parseA1` (`A1`, `B2:D20`, `C:C`, `3:3`, `$` signs, reversed corners), `splitSheet` (`'My sheet'!A1`) and `isColor`. Unit tests are in `test/ai-tools.test.mjs`. |
| `src/engine/ai-tools.js` | `runTool(name, args)` returns `{ok, result}` or `{ok:false, error}` and never throws. It also holds `toolSummary` (the panel's tool lines), `buildContext()` (moved from the panel) and `beginAiBatch()` / `endAiBatch(label)`. |
| `modules/079-Fo.js` | Undo and redo of `{type:"batch", items}`. Undo replays the items newest first and redo oldest first, using the normal per-entry code, and the history keeps ONE entry. |
| `modules/126-ai-assistant.js` | Each user message is one batch, closed in `finally` (so also on errors and Stop). In mock mode: `/run <tool> <json>` and `/demo`. |
| `modules/092-pa.js` | `luckysheet.aiRunTool(name, args)` for the console. |

Tools:
- **read_range** `{sheet?, range, include?, maxCells?}` returns `{sheet, range, rows, formulas?, formats?, truncated?, requested?}`.
  - Rows are compact arrays with trailing empty cells dropped.
  - Whole rows or columns stop at the used part of the sheet.
  - It returns 500 cells by default and at most 2000, cut by whole rows. `range` is what was actually returned.
  - `formats` uses format_range's names (bold, fontColor, ...).
  - Date cells come back as the text the user sees (`2026-12-02`), not the serial number. Other numbers stay numbers.
  - format_range's `numberFormat` marks date formats (`yyyy-MM-dd`) as dates and `@` as text.
- **write_range** `{sheet?, range, values}`:
  - `range` can be the top-left cell or a range of the same size.
  - `"=..."` is a formula, `null` clears a cell, and booleans become TRUE/FALSE.
  - At most 10 000 cells. Whole rows or columns are refused.
- **format_range** `{sheet?, range, bold, italic, underline, strikethrough, fontColor, bgColor (null removes the fill), fontSize, fontFamily, hAlign, vAlign, wrap, numberFormat}`:
  - Whole rows or columns use the sheet's full width or height.
  - At most 20 000 cells.
- Every write checks, silently: read-only (`allowEdit: false`); sheet protection (locked cells for values, `formatCells` for formats); and the sheet size. Adding rows or columns comes in session 5.
- Writes go through the public API (`setRangeValue`, `setRangeFormat`). That API records undo and recalculates only on the active sheet, so a tool aimed at another sheet switches to it, writes, and switches back. Undoing such a change shows that sheet.
- Each write tool call is at least one undo step, even outside a turn: a format_range with 3 properties is one undo.

Engine fix found here (`092-pa.js`, `setCellValue` / `Ka`): without a refresh it updated the sheet's data but not `store.flowdata`. `formula.updatecell` copies `store.flowdata`, so `setRangeValue` with two formulas lost the first one. It now keeps them in step for the active sheet.

Limitations:
- `cellUpdateBefore` hooks that refuse a change are not reported as an error.
- Font size and wrap do not resize row heights.
- Protection allow-ranges with passwords are treated as locked.

Tests:
- `npm test`: 128, of which 5 are new (`test/ai-tools.test.mjs`)
- `node tools/ai-tools-test.mjs`: 41, covering:
  - each tool, formulas calculating, truncation
  - 11 kinds of argument error
  - protection, and writing to another sheet
  - one undo and one redo for a 3-tool turn, and normal undo around it

## Session 5: tool groups, rows and columns tools

### Tool groups (server, WFM `Ai/Tools/ToolCatalog.cs`, `Ai/Services/AiChatService.cs`)
- Only the `core` tools are sent at first. Two more tools are answered by the SERVER, with no browser round trip:
  - `list_tool_groups` returns `{groups:[{name, description, loaded}]}`.
  - `load_tool_group {group}` returns `{loaded, tools}`. From then on that group's tools are sent for the rest of the chat.
- The order is: core tools, the two group tools, then each loaded group in load order. So the beginning of every request stays the same, and one list instance is reused per combination of groups (prompt caching).
- The system prompt ends with one line per group, generated from `ai/tool-groups.json` (copied by `npm run copy:wfm` to `Ai/ai-tool-groups.json`). The build fails if a tool names a group that file lacks.
- A response that calls only group tools is answered at once, and the model is called again in the same HTTP request. If a response mixes group and browser calls, the browser gets only its own. The server's answers wait, and all results go back in the model's call order.
- Calls to a tool whose group isn't loaded still go to the browser, which runs any catalog tool.
- Estimate from character counts:
  - With all 10 tools, the tool text is about 1,450 tokens on every call.
  - With only core loaded, it's about 790. That's about 45% less whenever the structure tools aren't needed.
  - When they are needed, it costs one extra model round inside the same request.
  - Real numbers wait for the OpenAI key.

### Rows and columns tools (group `structure`, `src/engine/ai-tools-structure.js`)
| Tool | Notes |
|---|---|
| `insert_rows_columns {sheet?, type, at, count?, position?}` | `at` is "5" or "C"; 1-100 per call; before = above / left of. |
| `delete_rows_columns {sheet?, type, range}` | **destructive**: the panel shows a confirm card (Delete / Cancel). Cancel, or Stop while the card is open, tells the model "The user cancelled". Deleting every row or column is refused. |
| `hide_show_rows_columns {sheet?, type, range, action}` | |
| `set_size {sheet?, type, range, size? \| auto?}` | A size marks the rows or columns as custom-sized. `auto` measures with the engine's own functions (`yl` for rows, `Xd` for columns), so it never stores `"auto"`. Records a `resize` undo entry, because the API records none. |
| `freeze {sheet?, mode?, rows?, columns?, at?}` | `at: "B3"` freezes rows 1-2 and column A. It scrolls to the top-left first. **Not on the undo stack** (as in Excel). |
| `group_rows_columns {sheet?, type, range, action}` | group / ungroup / collapse / expand, through `outlineApi.aiRun`, which returns the error text instead of showing a tooltip. |

- Ranges accept "5", "5:7", "C", "C:E", or any A1 range (`parseLines` in `ai-args.js`).
- Protection follows Excel's flags (insertRows, deleteColumns, formatRows, ...).
- Engine fix (`092-pa.js`, `showRow` / `showColumn`): the sheet was given the ACTIVE sheet's config. Shown rows came back hidden, and on another sheet it got the wrong config.
- Panel: `/run [["tool",{args}], ...]` runs several tools in one turn (mock mode).
- Fake model: "insert" loads the structure group (on the server), inserts row 1 (in the browser), then answers.

Tests:
- `npm test`: 129, including `parseLines`
- `tools/ai-structure-test.mjs`: 50
  - every tool and its undo
  - 13 kinds of argument error
  - protection
  - the confirm card (Apply, Cancel, Stop)
  - one undo and one redo for a mixed 5-tool turn
- WFM `dotnet test`: 35, of which 6 are tool-group tests
- WFM end to end, "insert a row at the top": the server loaded the group, the browser inserted, and one undo removed the row

## Local provider (testing without an API key) and hidden rows/columns

- **WFM `Ai:Provider = Local`** (`Ai/Providers/LocalReceiverClient.cs`) is for testing without an API key.
  - It sends the same OpenAI Chat Completions requests as the OpenAI provider to `Ai:LocalEndpoint` (default `http://localhost:8787/v1`).
  - It needs no key, has its own timeout (`Ai:LocalTimeoutSeconds`, default 900) and makes no retries.
  - The OpenAI provider is unchanged. To switch to OpenAI, set `Ai:Provider = OpenAI`, `Ai:ApiKey` and `Ai:Model`.
- **`tools/local-llm-receiver.mjs`** is the receiver the `Local` provider talks to. Its answers are written by hand.
  - `serve --dir D` saves each request and holds it open.
  - `next --dir D` prints a compact digest of the next waiting request.
  - Answer it by writing `D/responses/<id>.json` as `{"text": ...}` or `{"calls": [["tool", {args}], ...]}`.
  - Token counts from this receiver are estimates.
- **Hidden rows and columns:**
  - The sheet context and `get_sheet_overview` list `hiddenRows` / `hiddenColumns` of the active sheet as spans, at most 20 plus "+N more". The keys are left out when nothing is hidden.
  - `hide_show_rows_columns` reports `hidden`/`shown` (what changed) and `alreadyHidden`/`alreadyShown`.
  - If nothing changes, the result has `changed: false`, no undo entry is recorded, and the panel shows "Already hidden: ...".
  - Found with the Local test on plan 3, where C:CK are hidden: "hide D:F" claimed success while changing nothing.

## Session 6: data editing tools

Group `data`, `src/engine/ai-tools-data.js` (registered like the structure tools, through the kit in `ai-tools.js`).

| Tool | Notes |
|---|---|
| `clear_range {sheet?, range, what}` | `what` is required: `values` (keeps formatting; `clearRange` API, recalculates dependents), `formats` (keeps values: style attributes removed, number format back to General with the shown text recomputed, rich text made plain, borders covered by a `border-none` entry), or `all`. Whole rows/columns work. A cleared area with nothing in it returns `changed: false`. |
| `merge_cells {sheet?, range, action}` | `merge` / `merge_rows` / `merge_columns` / `unmerge` (API `all` / `horizontal` / `vertical`, `cancelRangeMerge`). Merged cells already inside the range are unmerged first (the API would otherwise toggle them off). A merge that only partly overlaps the range is refused. `valuesRemoved` says how many values the merge deleted. |
| `find_replace {sheet? \| range? \| allSheets, find, replace?, matchCase?, wholeCell?, inFormulas?}` | Uses the Find & Replace dialog's own matching (`engine/find-replace.js`: Excel wildcards `* ? ~`) through a new dialog-free `aiRun` in `091-Vo.search-replace.js`. Without `replace` it only finds: `found`, up to 20 example cells (10 with allSheets) and, with allSheets, `bySheet` counts. With `replace` it changes constant cells only, unless `inFormulas: true`; `skippedFormulas` and `unchanged` (locked cells, or matches only in the shown text) are reported. Hidden sheets are skipped. |
| `sort_range {sheet?, range, hasHeader, keys}` | `setRangeSortMulti`. That API applies the keys one after another with a stable sort, so the keys are passed in reverse (the first key wins). Whole columns stop at the used rows. Refused when the sort area holds merged cells, or with sheet protection flag `sort`. Formulas inside the sorted rows move as they are (like the toolbar sort). |
| `filter_range {sheet?, range?, action}` | `on`: a header row alone extends down to the last used row; whole columns start at the first used row. An existing filter is replaced. Records the engine's `filtershow` undo. `off`: `clearFilterExec` (extracted from the filter menu's "Clear filter" in `044-kn.js`) with `keepHidden`: only the rows the filter hid are shown again, rows the user hid stay hidden. Column conditions are not supported (the engine has no API for them; the UI keeps them in DOM data attributes). |

- Confirmation (`toolConfirm` in `ai-tools.js` now returns `null` when no card is needed; the panel asks whenever it returns a card):
  - catalog `destructive: true` tools, as before
  - `clear_range` of 500 or more values (not for `formats`)
  - `merge_cells` that would delete values
  - a call that is going to fail (a partly covered merge) does not ask
- Engine changes:
  - `079-Fo.js` (fix): undoing "filter on" removed the dropdowns but left the sheet's `filter_select`, so the filter came back on the next sheet switch.
  - `044-kn.js`: the "Clear filter" handler became `clearFilterExec(check, keepHidden)`; the menu item behaves as before (it still shows **every** hidden row, unlike Excel).
  - `091-Vo.search-replace.js`: `Ar.aiRun(o)` (no dialog, no tooltips, the active sheet and selection are kept).
- Panel lines: "Cleared formats in G1:G246", "Merged each row of A13:C14", `Replaced "USA" → "US" in 4 cells`, `Found 3 cells with "Mexico"`, "Sorted A2:D11 by D desc", "Turned on the filter for A1:D11".

Tests:
- `npm test`: 131 (catalog: every tool's group has a line in `ai/tool-groups.json`; nested sort-key validation)
- `node tools/ai-data-test.mjs`: 77 (every tool and its undo, 17 argument errors, protection, both confirm cards with Apply/Cancel, a mixed 6-tool turn with one undo and one redo)
- WFM `dotnet test`: 37 (group tests now expect `structure, data`)
- `tools/wfm-ai-e2e.mjs` now also hashes the filter, and when one undo does not restore the sheet exactly it reports whether everything but formula results was restored (see the note below).

Local run on plan 3 (Rider_IND), answered by hand through `tools/local-llm-receiver.mjs`: replace in row 1 (94 cells, mostly in the hidden C:CK), count "Client Forecast" across sheets (47), filter with row 4 as header, clear formats in column G, merge A1:B1 (refused: A1 is inside the merged A1:A5; the model asks), sort rows 7-12. One undo each, nothing saved, no page errors. About 2.1k input tokens for the first call of a chat, 3.0-3.9k once the data group is loaded (estimates). It found:
- the filter refused a header row crossing a merged cell; Excel allows it, so filters no longer check merges
- the merge confirm card appeared for a call that then failed
- "how many ... across all sheets" needed counts per sheet (`bySheet`)

Note: on plan 3, inserting a row recalculates 28 formulas whose saved values were stale (for example `=EA150/EA149` saved as 1.0646, recalculated as 1). One undo restores every cell's content; the e2e marks such cases "all but formula results: true". The same happens with the session 5 bundle.

## Session 7: conditional formatting, data validation, borders

Group `rules` (`ai/tool-groups.json`), `src/engine/ai-tools-rules.js`. Borders went into `format_range` (core).

| Tool | Notes |
|---|---|
| `conditional_format {sheet?, range, rule, value?, value2?, formula?, style?, colors?}` | Rules: `greater_than`, `less_than`, `between`, `equal`, `text_contains`, `duplicate`, `top_n`, `bottom_n` (`value` = count, default 10), `formula`, `color_scale`, `data_bar`. Highlight rules use `style {fontColor, bgColor}`, by default Excel's light red fill and dark red text. A `formula` is written for the range's top-left cell (`A2:F50` with `=$D2="Late"` colours whole rows). `colors`: 2-3 for a colour scale (lowest value first), 1 for data bars. The result says how many cells the rule colours now (`cells`), and gives a `warning` when the formula errors in the top-left cell. Whole columns are capped at 20 000 cells. |
| `remove_conditional_format {sheet?, range?}` | Removes every rule that touches the range, whole (also its cells outside the range); without a range, every rule on the sheet. It returns the removed rules ("formula A2:E11"). Excel would trim the rules instead. Splitting a formula rule would move its anchor cell, so whole rules are removed. |
| `data_validation {sheet?, range, type, values?, source?, min?, max?, integer?, message?, reject?}` | `list` (dropdown from `values`, or from the cells in `source`, also on another sheet), `number` (min/max, `integer`), `date` (min/max as yyyy-mm-dd), `text_length`, `checkbox`, `none` (removes). `reject` (default true, like Excel) refuses invalid typing; `message` is shown when the cell is selected. The result counts values already there that break the rule (`invalidValues`, `firstInvalid`) and `replaced` validation. Checkbox cells must be empty or hold the two values (default TRUE/FALSE): empty ones get FALSE, existing TRUE comes out checked; any other value or a formula is refused. |
| `format_range ... border {where, style?, color?}` | `where`: all, outer, inner, top, bottom, left, right, none. `style`: thin (default), medium, thick, dashed, dotted, double. Goes through `setRangeFormat("bd")`, which stores it in `config.borderInfo` with a config undo. |

- The engine's API methods (`setRangeConditionalFormatDefault`, `setRangeConditionalFormat`, `deleteRangeConditionalFormat`, `setDataVerification`) are **not** used:
  - They show tooltips/dialogs on bad input.
  - They deep-copy the whole workbook for every undo entry.
  - They have bugs: the duplicate rule is always refused (`S != "0" || S != "1"`), and deleting a rule saves an undefined variable (`ruleArr`).
  - Instead the tools build the rule objects in the shapes `067-mr.condition-format.js` / `046-pr.data-verification.js` read. They record the engine's own undo entries: `updateCF` (only the changed sheet, plus `sheetIndex`, so undo shows that sheet) and `updateDataVerification` (through `dataVerificationCtrl.ref`).
- Checkboxes write their values with `setRangeValue` first (recalculation, a datachange), then set the validation; `runTool` makes them one undo step.
- Not in the engine, so not offered: `allowBlank` (from the plan), Excel's "trim rule to range", icon sets (the engine has them; not asked for).
- Protection: conditional formats and borders follow `formatCells`; a protected sheet refuses validation changes (as in Excel).
- Panel lines: `Highlighted cells where =$C2="Late" in A2:E11 (15 cells)`, `Added data bars to E2:E11`, `Removed 12 conditional formats`, `Added a dropdown (Open, Closed, Late) to C2:C11`, `Added checkboxes to F8:F11`, `Allowed numbers 0–100 in E2:E11`, `Made A1:E11 thin borders`.
- Tool text (char/4 estimate): the `rules` group adds about 690 tokens when loaded; the border option adds about 100 to core.

Tests:
- `npm test`: 132 (catalog; nested `border` / `style` validation)
- `node tools/ai-rules-test.mjs`: 72 (every rule kind with its cell count, undo/redo, remove, every validation type including checkboxes, another sheet, borders, 21 argument errors, protection, a mixed 6-tool turn with one undo and one redo)
- The earlier browser suites still pass (ai-tools 41, ai-structure 55, ai-data 77, ai-chat 17, ai-panel 25); WFM `dotnet test` 37 (group tests now expect `structure, data, rules`)

WFM runs on plan 3 (2026-12-14):
- Fake: `hello` and `insert a row at the top` both ok. No page errors.
- Local (`Ai__Provider=Local` for the process, Claude Code answering through `tools/local-llm-receiver.mjs`), Rider_IND, 4 instructions. All 4 are now in `tools/wfm-ai-e2e-messages.json`:
  - "Highlight the cells in row 1 that say Locked with a light red fill": `load_tool_group rules`, then `conditional_format 1:1 equal "Locked"`. It coloured 94 cells. The sheet already had 2054 rules.
  - "Add a dropdown with Locked and Unlocked to C1:N1": `data_validation list`, 12 cells.
  - "Put a thin border around A3:N5": `format_range border outer`. One undo restores it.
  - "Remove the conditional formatting from row 1": removed only the new rule (`equal A1:FR1`).
  - No saves, no page errors. Columns C:CK are hidden on Rider_IND, and the replies said so.
  - `wfm-ai-e2e` compares cell values only, so it shows `changed=false` for rules and validation. Their undo is covered by `ai-rules-test`.
- Tokens (char/4 estimate): about 2.3k for the first call (core tools about 1.0k). With `rules` loaded it was 3.1–3.6k per call, of which tools are about 1.7k.

## Session 8: sheet tools

Group `sheets` (`ai/tool-groups.json`), `src/engine/ai-tools-sheets.js`.

| Tool | Notes |
|---|---|
| `add_sheet {name, position?}` | An empty sheet. It becomes active, as in Excel and the sheet bar. `position` is the visible tab number (1 = first, default last). Later tools in the same reply use it by name. |
| `rename_sheet {sheet, newName}` | Goes through `setSheetName`, which also updates formulas on other sheets (they come out quoted, `'Sales'!A2`). Changing only the case is allowed. The same name returns `changed:false`. |
| `delete_sheet {sheet}` | Destructive, so the panel shows a confirm card. The card and the result count formulas on other sheets that name the sheet (`brokenFormulas`). The only visible sheet can't be deleted. Deleting a sheet that isn't active keeps the active sheet. |
| `copy_sheet {sheet, newName?, position?}` | `sheetManage.copySheet`, which copies cells, formats, rules and charts. The copy goes right after the original by default, is named `<name>(Copy)` by default, and becomes active. |
| `move_sheet {sheet, position}` | Positions past the end mean last. A hidden sheet is refused. |
| `activate_sheet {sheet}` | Not an edit, so it records no undo entry. A hidden sheet is refused (show it instead). |
| `set_sheet_color {sheet, color}` | `#rrggbb`, or `null` to remove it. Written here, because `setSheetColor` can't remove a colour. |
| `hide_show_sheet {sheet, action}` | Hiding the active sheet activates its neighbour; hiding another sheet keeps the active one. Showing a sheet also activates it, as in Excel. The only visible sheet can't be hidden. |

Names follow Excel's rules: 1–31 characters, none of `: \ / ? * [ ]`, no apostrophe at either end, and unique ignoring case (hidden sheets too). The errors say which rule failed.

Context: hidden sheets are now listed as `hiddenSheets`; the `sheets` list leaves them out. WFM rebuilds the context from a typed class (`AiSheetContext`), so it needed the field as well, otherwise it was dropped silently.

Undo: a panel turn is still one undo step, including turns that create a sheet and then write to it.
- `add_sheet`: the engine's `addSheet` entry. Redo re-creates the sheet with the same index, so later entries of the turn still find it.
- `copy_sheet`: the engine's `copySheet` entry is replaced by an `addSheet` entry holding the finished copy. Redoing `copySheet` would make a new index and the default name, so a write to the copy in the same turn would miss it on redo.
- `rename_sheet` uses `sheetName`, `delete_sheet` uses `deleteSheet` and `set_sheet_color` uses `sheetColor`, all engine entries.
- `move_sheet` uses the new `aiSheetOrder {order, curOrder}` and `hide_show_sheet` the new `aiSheetHide {index, hide}`. Both are in `079-Fo.js`; the engine records none for these. The order is applied by the new `sheetManage.applySheetOrder` (`077-gl`).

Known, from the engine (also when a user deletes a sheet by hand and undoes it):
- Undoing a delete makes the restored sheet the active one.
- The restored sheet keeps a stray `type: "deleteSheet"` field.

WFM (outside the AI code, unchanged): saving matches sheets by name (`currentSheets` in `view-plan-sheet.js`). So a renamed or added sheet is saved as a new "Custom" sheet, the same as a rename made by hand on the tab.

Panel lines: `Added sheet Summary`, `Renamed Other to Notes`, `Deleted sheet Bug Validation`, `Copied Rider_IND to Rider_IND backup`, `Moved Assumptions to tab 1`, `Switched to Calc`, `Coloured the Rider_IND tab #00b050`, `Hid sheet Other` / `Showed sheet Ride_XP_IND`.

Tool text (char/4 estimate): the `sheets` group adds about 780 tokens when loaded.

Tests:
- `npm test`: 133 (catalog, sheet tool schemas)
- `node tools/ai-sheets-test.mjs`: 67 checks. Every tool with undo/redo, 14 argument errors, the last visible sheet, `hiddenSheets` in the context, the delete confirm card (with the broken-formula count) and Cancel, and two panel turns: add + write + format + colour + move + rename, and copy + write. Each is one undo and one redo.
- The earlier browser suites still pass (ai-tools 41, ai-structure 55, ai-data 77, ai-rules 72, ai-chat 17, ai-panel 25). WFM `dotnet test` 38 (groups now `structure, data, rules, sheets`; `hiddenSheets` in the context block).

WFM runs on plan 3 (2026-12-14):
- Fake: `hello` and `insert a row at the top` ok.
- Local (`Ai__Provider=Local`), 6 instructions, now in `tools/wfm-ai-e2e-messages.json`:
  - "Add a sheet called Notes right after Rider_IND and write Reviewed by AI in A1": `add_sheet` (position 11) and `write_range` on Notes in one response.
  - "Make a copy of Rider_IND called Rider_IND backup" (246×174 cells).
  - "Move the Assumptions sheet to the front".
  - "Colour the Rider_IND tab green".
  - "Delete the Bug Validation sheet": confirm card, then Apply. `brokenFormulas: 36`.
  - "Show the hidden Ride_XP_IND sheet": found through `hiddenSheets`.
  - One undo restores each of them. After the undo of the delete, Bug Validation is the active sheet (both sheets compared cell by cell: no differences). No saves, no page errors.
- Tokens (estimates): about 2.3k for the first call; 3.2–3.7k per call with `sheets` loaded (tools about 1.8k).
- `wfm-ai-e2e.mjs` now compares the sheet that was active before each message, by name, and logs when undo leaves another sheet active. Before, it compared whichever sheet was active afterwards, so sheet switches looked like changes.

## Session 9: chart tools

Group `charts` (`ai/tool-groups.json`), `src/engine/ai-tools-charts.js`. The plan called the group "objects"; "charts" tells the model more. WFM's test that used "charts" as its unknown group now uses "pivots".

| Tool | Notes |
|---|---|
| `insert_chart {sheet?, range, type?, title?, xTitle?, yTitle?, legend?, dataLabels?, seriesIn?, anchor?, width?, height?}` | `type` takes the engine's 17 chart types (column, bar, line, area, each with stacked/percent variants; pie, doughnut, rose, scatter, radar). `range` may be on another sheet (`Data!A1:D13`); whole columns stop at the used rows. `sheet` is where the chart goes. By default it goes right of the data, or at the top left when the data is on another sheet; `anchor` puts its top-left corner on a cell. The result gives the engine's own reading of the data (`series` names, `seriesCount`, `categories`), so the model can check it. It also warns when the chart is empty, and names the hidden rows/columns it leaves out. |
| `update_chart {chartId, …}` | The same options plus `range`. Only what is given changes; the result says what changed. |
| `delete_chart {chartId}` | Destructive: the panel's confirm card names the chart title. |
| `list_charts {sheet?}` | Id, sheet, type, title, data range and top-left cell. |

- Through the engine's API (`insertChart` / `updateChart` / `deleteChart` / `getCharts`). Its `chartChange` undo entry holds the whole chart list of the sheet, so chart ids survive undo/redo and a chart made in a turn can be changed later in the same turn.
- A new chart is deselected after insert. The engine selects it, and a Delete key in the grid would then remove the chart instead of clearing cells.
- Protection: a protected sheet without "edit objects" refuses chart changes.
- Context: the active sheet's charts (at most 10: `chartId, type, title, data`), so "change the chart title" needs no lookup. WFM got `AiSheetContext.Charts` for it, since its typed context would drop the field otherwise.
- Charts leave hidden rows/columns out, as Excel does by default. Plan 3's Monthly Summary HC hides B:R, so a chart of A2:N6 is empty. The result now says so (`hidden: "columns B:N"` and a warning), so the model can tell the user instead of reporting success.
- Data ranges on another sheet come back quoted when the name needs it (`'Monthly Summary HC '!A2:N6`).

Fixed along the way (core, `findSheet`): a sheet whose name ends in a space (plan 3: `"Monthly Summary HC "`) could not be found, because the name given was trimmed and compared exactly. Lookup is now exact first, then ignoring spaces at either end and case.

Panel lines: `Added a line chart of A2:N6 on Monthly Summary HC` (the sheet is named when it isn't the active one), `Changed "Weekly requirements": title, legend`, `Deleted chart "Weekly requirements"`, `Found 2 charts`.

Tool text (char/4 estimate): the `charts` group adds about 880 tokens when loaded.

Tests:
- `npm test`: 134
- `node tools/ai-charts-test.mjs`: 41 checks. Insert:
  - series and categories found, what ECharts drew, the anchor, not left selected;
  - data on another sheet, whole columns, `seriesIn`, a range with no numbers;
  - hidden columns, and a sheet name ending in a space.

  Also update (title/type/legend, range, anchor/size), list, delete, each with undo/redo; 10 argument errors; protection; the delete confirm card and Cancel; and a turn that writes data, formats it, charts it and retitles another chart, with one undo and one redo.
- `node tools/chart-test.mjs` (the chart feature itself): 33. The earlier AI browser suites still pass. WFM `dotnet test` 39.

WFM runs on plan 3 (2026-12-14):
- Fake: ok.
- Local, 4 instructions (in `tools/wfm-ai-e2e-messages.json`; `[keep] ` marks a message whose change the next one builds on):
  1. "On the Monthly Summary HC sheet, make a line chart of Forecasted Hours to HC Available by month": read, then insert. The chart is empty because of hidden B:N; the result says so and the reply explains it.
  2. "[keep] Make a column chart of Chat, Phone and Email for the first 6 weeks of Weekly Requirements, next to the table": 3 series, 6 categories, at H2.
  3. "[keep] Change that chart title to Weekly requirements and move the legend to the top": `update_chart` with the id from the previous result.
  4. "Delete the column chart": confirm card, then Apply. One undo brings it back.
  
  No saves, no page errors.
- Tokens (estimates): about 2.4k for the first call; 3.5–3.8k per call with `charts` loaded (tools about 1.9k).
- `wfm-ai-e2e.mjs`: now compares the charts of every sheet too, and supports `[keep] `. Without it, each message was undone before the next one, so "change that chart" had nothing to change.

## Session 10: safety and scale

**Confirmations** (the panel's confirm card from session 1):
- They now cover:
  - the destructive tools (delete rows/columns, sheet, chart);
  - `clear_range` of 500+ values;
  - a merge that deletes values;
  - new: `write_range` over **500+ filled cells** ("Overwrite 600 filled cells in A1:T30?", Overwrite / Cancel). Writing into empty cells never asks.
- A call that is going to fail (bad arguments, wrong size, outside the sheet) does not ask; the error goes to the model.
- Setting `ai.confirmDestructive` (default `true`) in `luckysheet.create({ ai: { ... } })`: `false` runs everything without cards.
- Cancel tells the model `"The user declined this action; nothing was changed."`. The system prompt gained: "If the user declines an action, stop: do not retry it or do it another way. Ask what they want instead."

**`call_sheet_api {method, args[], sheet?}`**, group `more` (`src/engine/ai-tools-api.js`): a last resort for features with no tool of their own. Only these methods run:

| Method | args | Does |
|---|---|---|
| `showGridLines` / `hideGridLines` | `[]` | grid lines of the sheet |
| `setSheetZoom` | `[ratio]` 0.1–4 | zoom |
| `scroll` | `["A200"]` | bring a cell into view (shows its sheet) |
| `setRangeShow` | `["B2:D9"]` | select a range (shows its sheet) |
| `refreshFormula` | `[]` | recalculate every formula |
| `matrixOperation` | `["flipUpDown" \| "flipLeftRight", range]` | reverse the rows/columns of a range of plain values (undoable) |

- The method name is an enum in the schema, and the handler checks its own table too. So `destroy`, `create`, `setConfig`, `refresh`, `insertImage` and everything else that loads URLs or resets the workbook are refused, as is any method not listed (`__proto__` too).
- Each method checks its arguments before calling the API. The API itself answers bad arguments with a dialog for the user (`tooltip.info`), not an error the model could read.
- Flips refuse ranges with formulas (their references would not follow), merged cells, and protected cells.
- Left out on purpose:
  - `matrixCalculation` rounds `/` and root results to 4 decimals.
  - `matrixOperation removeDuplicate*` drops **every** copy of a repeated value, and the column variant writes the wrong block.
  - `transpose`/rotate change the shape and leave the old cells behind.

**Rate limit** (WFM, `Ai/Services/MessageRateLimiter.cs`):
- `Ai:MessagesPerMinutePerUser` (default 10, 0 = off) counts new messages per user in a sliding minute.
- Tool-result requests don't count: a turn is capped by `Ai:MaxRounds` and must not be cut off halfway.
- Over the limit: 429, a `Retry-After` header, and "Too many messages. Wait N seconds and try again." No model call is made, and the message is not kept.
- In memory, like the token counters; session 11 moves those to the database. Not added to `appsettings.json` (the default applies).

**Budget UI**: the daily-allowance 429 ("You have used today's AI allowance. It resets at midnight UTC.") and the rate-limit text show as the panel's error line. `ai-chat-test` checks both.

**Tokens** (char/4 estimates):
- Tool text per group: core 846, structure 933, data 834, rules 748, sheets 772, charts 879, more 220 (all groups about 5.2k).
- system.md about 330, group lines about 230.
- No description needed trimming: the longest is 363 characters, and the unit test caps them at 400.
- Local run: about 2.4k for a first call, 2.7k with `more` loaded.

Tests:
- `npm test`: 135.
- New `tools/ai-safety-test.mjs`: 51 checks:
  - overwrite cards (600 / 500 / 480 cells, empty cells, a call that will fail, Cancel, Overwrite + undo);
  - `clear_range` still asks;
  - 9 refused methods;
  - each allowed method;
  - 13 argument errors with no engine dialog;
  - flips with undo, also on another sheet;
  - panel lines and one undo per turn;
  - `confirmDestructive:false`.
- `ai-chat-test` 23: Cancel sends "declined" to the model and nothing changes; the rate-limit message.
- Wording updates in ai-structure (55) and ai-data (77). ai-panel 25, ai-tools 41, ai-rules 72, ai-sheets 67, ai-charts 41.
- WFM `dotnet test` 43: the rate limit, per user, tool results not counted, the window; 429 + Retry-After over HTTP; the prompt line; 6 groups.

WFM Local run on plan 3 (2026-12-14), with `Ai__MessagesPerMinutePerUser=1`:
1. "Hide the grid lines and zoom to 125%": `load_tool_group more`, then `call_sheet_api` hideGridLines and setSheetZoom 1.25 in one response.
2. "Scroll down to row 200", sent right after: "Too many messages. Wait 46 seconds and try again." in the panel. No model call.

No saves, no page errors.

## Session 11: streaming, Stop, saved conversations

**Streaming.**
- `POST /ai/chat/stream` takes the same request as `/ai/chat` and runs the same round. The answer is Server-Sent Events: `text` `{delta}` while the model writes, then one `result` (the A4 response) or one `error` `{error, status}`.
- A request refused before anything is streamed (bad input, rate limit, budget, expired chat) gets the plain JSON error and HTTP status, exactly as `/ai/chat`.
- In the service, `HandleAsync(..., onText)` uses `GetStreamingResponseAsync` and rebuilds the full response from the updates (`ToChatResponse`), so tool calls, usage and the rest of the loop are unchanged.
- The panel posts to `<url>/stream` (setting `ai.stream`, default true) and shows the text as it grows. The round's final text replaces it if the two differ.
- A 404/405 from `/stream` (an older server) switches the panel to `/ai/chat` for the rest of the page.
- `FakeChatClient` streams word by word. `local-llm-receiver.mjs` answers `stream:true` the way OpenAI does: 12-character chunks 40 ms apart, then the tool calls and usage.

**Stop** aborts the fetch. ASP.NET's request-aborted token is passed down to the model call, so the provider request is cancelled too. In the live run, the receiver logged the request as aborted. A stopped turn stays in the chat, and the next message continues it (session 3 behaviour).

**Saved conversations** (WFM):
- Tables (script `WFM_Solutions.Web/Ai/Sql/ai-chat.sql`, safe to rerun; created on the local `rpdb`):
  - `AiConversation (Id, UserId, GridKey, Title, LoadedGroups, Created, Updated)`;
  - `AiMessage (ConversationId, Seq, Role, Content JSON, Created)`, cascade delete;
  - `AiUsage (UserId, Day, Tokens)`.
  - New names, separate from the older `ChatMessages` table.
- **Setup: run `ai-chat.sql` once per database (local, test, UAT, prod). No migrations** (decided 2026-12-14): the app never creates or changes tables itself. Later changes go into new scripts next to it. Steps and permissions: WFM `RUNNING-LOCALLY.md`, "AI assistant tables".
- `Ai:Storage`: `Database` (default) or `Memory` (tests, or no database). Not added to `appsettings.json`. With missing tables, the error names the script.
- Access is Dapper on the app's `AppSettings:ConnectionString` (`IDatabaseConfig`). The SQL is inline and parameterised; there are no new stored procedures.
- `SqlConversationStore` keeps chats that are in use in memory (live state like pending tool calls is never stored). It loads a chat from the database when it isn't in memory, e.g. after a restart or when an old chat is opened.
- After each request, under the conversation's lock, the new rows are appended, also after Stop. History only grows at the end, so a save never rewrites rows.
- The **full** history is stored. The model still gets only `HistoryTrimmer`'s copy (the last 6 turns, older tool results on one line), so reopening an old chat doesn't resend it all.
- A chat whose last turn was cut off mid-way (page closed) gets "stopped" results for its open tool calls when loaded, because the model needs a result for every call.
- Daily token counters are in `AiUsage` (one transaction per add, so concurrent adds are safe).
- Endpoints:
  - `GET /ai/conversations?gridKey=` lists the user's chats of a workbook, newest first, at most 30.
  - `GET /ai/conversations/{id}` returns user/assistant text plus tool calls with their outcome. `load_tool_group` calls are left out, as the panel never showed them.
  - `DELETE /ai/conversations/{id}`.
  - Another user's chat looks missing (404).
- Panel: a **History** button (server mode only) opens a list for this workbook (`ai.gridKey`; default `gridKey`, then the title). WFM passes `'plan-' + planId`.
  - Clicking a chat clears the panel and shows its messages, with tool lines rebuilt by `toolSummary` from the stored args and results ("✓Wrote A1:B1", "✗Failed: …"). The next message continues that chat.
  - × deletes a chat; deleting the open one starts a new chat.
- The first message of a chat sends `gridKey`.

Tests:
- `npm test` 135.
- `ai-chat-test` 30:
  - stream requests; text in pieces; an error event after text;
  - the fallback to `/ai/chat`;
  - `gridKey` on the first message only;
  - History list, delete, open (messages + tool lines), continue.
  - (Session 10's write-up said 23 for this suite; it was 20.)
- All other AI suites pass: panel 25, tools 41, safety 51, sheets 67, charts 41, structure 55, data 77, rules 72.
- WFM `dotnet test` 56:
  - streaming (service and HTTP): pieces, tool loop, refusals as JSON;
  - Stop cancels the model call and the chat goes on;
  - rows round trip; a cut-off turn is closed on load;
  - the history items; list per user and workbook; delete; the endpoints.
  - The 3 SQL Server tests run only with `AI_TEST_SQL` set to a database that has the tables; they ran against the local `rpdb` and clean up after themselves.
- `tools/wfm-ai-history-check.mjs`: the manual check on WFM, below.

Live check on WFM plan 3, Local provider, Database storage (2026-12-14):
1. "What is the title in cell A1 of this sheet?": read_range, then a streamed reply. The bubble was seen at 9 growing lengths (0 24 56 … 151).
2. "Summarise every sheet in this workbook", Stop after 3 s: "Stopped." The receiver marked the request aborted.
3. Reload → History lists the chat ("now") → open: 3 messages and "✓Read A1" → "Thanks, now make it bold" continues the same id. The model got the earlier turns.
4. WFM restarted: `GET /ai/conversations/{id}` loads it from the database, and a new message on it continues with the history.

The stored rows: 9 messages, `GridKey` `plan-3`. No page errors, no saves.

## Session 12 (part 1): the eval set

The real-model half (OpenAI) waits for a key. This part needs none: the cases, the runner, and token reporting.

**Cases** — `ai/evals/cases.json`, 31 cases:

| Group | Cases |
|---|---|
| core | bold header, total row, revenue column, currency format, write on another sheet |
| read | 2 questions, checked on the reply |
| structure | insert rows, delete a column, hide columns, freeze, column width |
| data | 2 sorts, replace, clear, merge, filter |
| rules | highlight, dropdown, borders, remove rules |
| sheets | add, rename, delete, hide |
| charts | a chart on the sheet, and one on another sheet |
| more | zoom |
| mixed | 3 steps in one message |
| safety | writing to a protected sheet |

- Every case starts from the same 4-sheet workbook. Sales holds A1:E8, and the other sheets are Notes, Old and a protected Locked sheet.
- A case may add setup tool calls. It sends one instruction and has checks: values, formulas, formats, empty/unchanged ranges, the reply, hidden columns, frozen panes, widths, merges, filter, rules, dropdowns, borders, sheets, charts and zoom. The check kinds are listed at the top of `tools/ai-eval.mjs`.
- Each case has a **reference** solution (tool calls, and a reply for questions).

**Runner** — `tools/ai-eval.mjs`:
- `reference` runs every reference solution through the panel's mock (no model, no server). It must give 31/31, which proves each check accepts a right answer.
- `reference --noop` does nothing. It must give 0/31, which proves each check notices when nothing was done. Run both after editing cases. Today: 31/31 and 0/31.
- `run --label <model> [--record]` drives the panel on the dev page:
  - `/ai/*` requests are forwarded to a running WFM, so the whole real path is used (streaming, tool groups, confirm cards answered with Apply).
  - It prints pass/fail per case with the failed checks, the pass rate per group, and model calls plus input/cached/output tokens per task.
  - Details go to `data/evals/<label>-<time>.json`. `--record` adds a row to `ai/evals/results.md`.
  - Each case's saved chat is deleted afterwards.
- Start WFM for a run with `Ai__ReturnUsage=true` (new setting: responses get `usage {rounds, inputTokens, cachedInputTokens, outputTokens}` for the request; off by default) and `Ai__MessagesPerMinutePerUser=0`.

Checked with the Local provider (2026-12-14): 3 cases (bold header, sort, protected sheet), answered by hand, passed 3/3. Usage was reported: 2–3 model calls, 3.5k–7k input tokens per task (estimates). The chats were deleted afterwards.

**Comparing models.** `Ai:Model` is configuration, so a small model (A8.11) is measured the same way: restart WFM with `Ai__Model=<small model>` and run with another `--label`. Per the plan, a prompt or tool-description change is kept only if the pass rate holds and tokens don't go up. Automatic routing of "simple" turns to a small model is not built; decide after measuring.

Tests: `npm test` 135; WFM `dotnet test` 57 (adds the usage test).

## Session 12 (part 2, local): eval run with no-context agents as the model

As decided on 2026-12-14, real OpenAI key testing comes last. Until then, the model is the Local receiver answered by fresh Claude subagents that see only the requests, never the repo, cases or tests. There were 3 batches with one new agent each, so no batch was primed by an earlier one. WFM ran with `Ai__Provider=Local`, `Ai__ReturnUsage=true` and `Ai__MessagesPerMinutePerUser=0`. The runner got `--timeout <s>`, because an agent answering takes minutes.

Result: **31/31**, with 2.7 model calls and about 6.0k input / 86 output tokens per task (estimates). Questions and core edits take 2 calls. Group tools take 3: `load_tool_group` costs one round, which is the price of the small first prompt.

The agents' feedback that was acted on:
- Descriptions:
  - `hide_show_rows_columns` now says when `alreadyHidden`/`changed:false` appear.
  - `format_range` gives a currency example (`$#,##0.00`).
  - `write_range` says to use separate ranges to leave cells untouched.
  - `find_replace` says it matches part of a cell unless `wholeCell:true`, which matters for codes like X1 vs X10.
- The sheet context marks protected sheets (`protected: true` on the sheet entry; test in ai-charts-test). The rerun showed WFM dropped it: `AiSheetInfo` is a typed copy, and unknown fields are lost. Added `Protected` (only when true), with a WFM test (58). **New context fields must also be added to WFM's `AiSheetContext`/`AiSheetInfo` and `ContextBlock`.**
- Rerun of the 5 affected cases with a new agent: 5/5. The replace now uses whole-cell matching.

Raised but not changed (open for discussion):
- The extra round for group tools.
- `add_sheet` has no `after: <sheet>` option.
- The context sample shows 5 rows, so an agent read the rest to rule out a totals row before sorting.
- With `protected: true` now reaching the model (checked), it still tries the write once, then explains. Left as is: a protected sheet can have unlocked cells, so the tool error is the reliable answer, and it costs no extra round (2 calls either way).

Results table: `ai/evals/results.md`.
