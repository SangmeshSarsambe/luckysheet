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
| `Ai/Providers/ChatClientFactory.cs` | Builds the `IChatClient` for the provider: Fake, OpenAI, and later AzureOpenAI/Anthropic (which give a clear "not implemented" error for now). The client is created on first use, so the site starts even without a key. A missing setting gives an `AiConfigurationException` that names the setting. |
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
