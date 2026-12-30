# Floop · engineering baseline

[Delivery order](TODO.md) · [Requirements](docs/SPEC.md) · [Verification records](docs/verification/README.md)

## Reuse map

| Scope | Existing implementation | Decision for the next release |
| --- | --- | --- |
| F1–F2 | Hosted intake, typed sources, IndexedDB drafts and replay | Preserve v1 decoding. Add v2 single-message intake and indexed selection. |
| F3–F4 | Team workbench, project policies, private retrieval and conversations | Retain visibility rules, replace the session and invalidation adapters. |
| F5 | Release, provider and recovery procedures | Use the existing scenarios as the migration parity suite. |
| F6 | Report history and private replies | Record release invitations and responses separately from ticket state. |
| F7–F8 | Project boundaries and provider adapters | Reuse permission checks for Frappe and reviewed suggestions. |

## Recorded observations

The [source investigation](docs/RESEARCH.md) identifies the contracts to adapt.
The [replay experiment](docs/PERFORMANCE.md#replay-cost-experiment) counted
110, 10,100 and 1,001,000 modeled record reads for 10, 100 and 1,000 reports.
The first queue change is an indexed selection of up to 32 eligible records.
Measure it against the same fixture and record browser timings separately.
