# Eval results (node tools/ai-eval.mjs run --record)

Tokens from the Local provider are estimates (characters / 4); only a real model reports real ones and cached tokens.

| Date | Label | Passed | Model calls / task | Input / cached / output tokens per task | Groups |
|---|---|---|---|---|---|
| 2026-12-14 11:32 | local-agent (Local receiver answered by 3 no-context Claude subagents, 3 batches) | 31/31 (100%) | 2.7 | 6034 / - / 86 | core 5/5, read 2/2, structure 5/5, data 6/6, rules 4/4, sheets 4/4, charts 2/2, more 1/1, mixed 1/1, safety 1/1 |
| 2026-12-14 11:43 | local-agent-tuned (after the description/context fixes; the 5 affected cases only) | 5/5 (100%) | 2.4 | 5002 / - / 75 | core 2/2, structure 1/1, data 1/1, safety 1/1 |
| 2026-12-14 11:51 | local-agent-protected (after the WFM context fix; protected-sheet + a control) | 2/2 (100%) | 2 | 3531 / - / 63 | core 1/1, safety 1/1 |
