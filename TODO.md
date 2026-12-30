# Floop · delivery order

The first deliverable is one real text report from a plain HTML page to an
isolated project inbox. Each increment builds on the preceding row. Keep
the current hosted flow available through migration rehearsal.

| Order | Scope and decision | Completion check |
| --- | --- | --- |
| 1 · F1–F3 | Build the TypeScript widget, v2 text intake, Hono API, PostgreSQL transaction, Better Auth session and one inbox view in a test environment. | Install on HTML and React hosts. Submit one message per category. Verify one receipt, one inbox row and denial from a second project. |
| 2 · F2–F4 | Add indexed offline replay, image staging, hosted fallback, private retrieval, replies and the responsive FR/EN PWA. | Reload offline, lose a receipt, reconnect and verify one report with its image. Pass the [performance budgets](docs/PERFORMANCE.md) and 320 px checks. |
| 3 · F6 | Link reports to a deployed release. Deliver private retry requests, per-report responses and a follow-up queue. | Exercise all four outcomes. Replay the release event and confirm one invitation per eligible report. |
| 4 · F5 | Port existing provider jobs, retention, privacy, exceptional-access and recovery controls. Build the parity matrix from the [preserved behavior table](docs/SPEC.md#behavior-preserved-through-migration-f5) and rehearse the migration with a restored copy. | Compare every row of the parity matrix: counts, deletion history, proofs, file checksums, permissions, provider links, audit entries and pending jobs. Exercise rollback before and after a new write. |
| 5 · Release 1 | Exercise hosted demos, client previews, shared inboxes and release checks on isolated projects. Apply the [cutover procedure](docs/ARCHITECTURE.md#transition) after parity and owner approval. | Verify old routes and queued submissions on the new stack. Record time to first report and the outcome for each project context. |
| 6 · F7 · Release 2 | Ship the Frappe connector for linked projects. | Verify one private handoff per invitation, recovery from a lost acknowledgment and correct behavior after disconnection. |
| 7 · F8 · Release 3 | Add evidence-based suggestions for human review. | Dismiss a suggestion without side effects. Verify explicit approval and isolation using two projects. |

Start with the first report in step 1 using the [field protocol](docs/RESEARCH.md#field-experiment).
Use the [verification record](docs/verification/README.md) for each increment
and link results from [progress](PROGRESS.md).
