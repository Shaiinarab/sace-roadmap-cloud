# Wants — open research and content tasks for `sace-roadmap-cloud`

Any AI assistant with web/search/code connections can fill these. Students and humans can also fill them.

## Contract
- Do not edit product code for a research item. Write the answer to the exact `target_path` listed in `wants.json` (usually `wants/answers/<id>.md`).
- Read `AGENTS.md`, `README.md` and `AI-LEARNING.md` first. Follow their boundaries.
- Cite primary sources with URL and access date. Do not invent links, numbers, people, dates or references. If a fact cannot be verified, write `OPEN:` and say what evidence is needed.
- Keep answers short and structured. Use the acceptance list of the item as a checklist.
- One item per answer file. After writing, update `wants/wants.json`: set `status` to `filled`, add `filled_by` (model/tool), `filled_at` (YYYY-MM-DD) and `evidence` (list of URLs).
- To claim an item first, set `status` to `claimed` and `claimed_by`. Do not work on an item already `filled`.
- Boundaries: no secrets or tokens, no live security attacks, no paid or KYC-only services for learners in Iran, no fabricated student data.

## Items
| id | type | priority | status | title | target |
|---|---|---|---|---|---|
| `deep-research-2026` | deep-research | high | filled | [Cloud & Infrastructure in 2026](answers/deep-research-2026.md) | `wants/answers/deep-research-2026.md` |
| `ai-learning-plan` | ai-learning | high | open | Turn AI-LEARNING.md into a 4-week AI-assisted study plan for cloud and infrastructure | `wants/answers/ai-learning-plan.md` |
| `link-audit` | content-audit | medium | filled | [Audit of 14 outbound HTML links](answers/link-audit.md) | `wants/answers/link-audit.md` |
| `stage-plan-refresh` | curriculum | high | open | Refresh the stage plan for cloud and infrastructure | `wants/answers/stage-plan.md` |
| `ask-deep-research-iran-accessible-cloud-stack` | deep-research | high | open | Deep research: Iran-accessible cloud stack | `wants/answers/ask-deep-research-iran-accessible-cloud-stack.md` |

## Completed answers

- [Cloud & Infrastructure in 2026](answers/deep-research-2026.md) — resources, release changes, K3s air-gap, backup, licensing and local-first audit.
- [Four-week AI-assisted cloud study plan](answers/ai-learning-plan.md) — 32-hour schedule, weekly artifact and AI-free micro-viva.
- [Verifiable cloud infrastructure stage plan](answers/stage-plan.md) — projects, evidence and acceptance criteria for stages 00–08 plus CAP.
- [Audit of 14 outbound HTML links](answers/link-audit.md) — all unique URLs returned content; regional and ISP-specific availability remains OPEN.

All four reviewed 2026-12-25; live region access remains OPEN.

## Schema
`wants.json` uses schema `sace-wants-v1`. Fields per item: `id`, `type`, `priority`, `status`, `title`, `question`, `target_path`, `format`, `acceptance`, `sources_required`, `filled_by`, `filled_at`, `evidence`.
