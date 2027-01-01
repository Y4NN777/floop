# Floop · engineering baseline

[Delivery order](TODO.md) · [Requirements](docs/SPEC.md) · [Verification records](docs/verification/README.md)

## What the existing work demonstrates

These capabilities exist in the current TypeScript/React/Appwrite codebase
and have real-service evidence indexed in [day-5 G5](docs/evidence/day-5-g5.md)
(status `DONE` at `main` `029175e`). The Floop redesign reuses them rather
than starting over.

| Capability | Implementation | Demonstrated evidence |
| --- | --- | --- |
| Structured intake | `functions/api/src/capabilities/intake`, hosted intake in `apps/web` | G3 composed team workflows |
| Accountless access | reference plus separate proof, `proof-crypto.ts` | direct-access isolation tests, G3 |
| Conversation and lifecycle | `appwrite-conversation-lifecycle-store`, projection store | `APPWRITE_G3_CONVERSATION_LIFECYCLE_PASSED` |
| Maintainer workbench | `WorkbenchPage.tsx`, desktop and 320 px matrix | `APPWRITE_G3_WORKBENCH_PASSED` |
| Notifications | scoped feed, Realtime invalidation, outbox worker, SMTP | Day 3 index, `verify:mail` |
| Attachments | private storage, content validation, antivirus service | `verify:appwrite:attachments` |
| Source connections | GitHub/GitLab OAuth, selection, refresh, isolation, disconnect | Day 3 `TASK-SRC-002` evidence |
| Issue synchronization | one active issue per report, bidirectional state and message sync | provider matrices, runs [34721260550](https://github.com/Y4NN777/y7-feedback-mngt-system/actions/runs/34721260550) and [34729440154](https://github.com/Y4NN777/y7-feedback-mngt-system/actions/runs/34729440154) |
| Product intelligence | workspace-scoped intelligence capability with provenance | `verify:appwrite:intelligence` |
| Privacy and deletion | anonymization, soft deletion, 30-day purge, provider cleanup | `verify:appwrite:privacy` |
| Abuse bounds | rate limits with HTTP 429 | `verify:appwrite:abuse` |
| Exceptional access | independently approved one-hour scoped grants with audit | `APPWRITE_G4_PLATFORM_ACCESS_PASSED` |
| Offline and PWA | IndexedDB drafts, outbox replay, installable shell | `verify:pwa:offline` |
| Backup and recovery | encrypted artifacts, deletion replay before exposure, restore drill | `RECOVERY_G5_PASSED`, drill RPO 4 s and RTO 3 s against the 24 h / 4 h objectives |

## Reuse decisions for the next release

| Scope | Decision |
| --- | --- |
| F1–F2 | Preserve v1 decoding. Add v2 single-message intake and indexed offline selection. |
| F3–F4 | Retain visibility rules, notes/replies separation and lifecycle history; replace the session and invalidation adapters. |
| F5 | Use the [preserved behavior matrix](docs/SPEC.md#behavior-preserved-through-migration-f5) as the migration parity suite. |
| F6 | Record release invitations and responses separately from ticket state. |
| F7–F8 | Reuse permission and consent checks for Frappe and reviewed suggestions. |

## Recorded observations

The [source investigation](docs/RESEARCH.md) identifies the contracts to adapt.
The [replay experiment](docs/PERFORMANCE.md#replay-cost-experiment) counted
110, 10,100 and 1,001,000 modeled record reads for 10, 100 and 1,000 reports.
The first queue change is an indexed selection of up to 32 eligible records.
Measure it against the same fixture and record browser timings separately.
