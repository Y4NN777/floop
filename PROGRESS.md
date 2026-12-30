# Floop · evidence status

The [work plan](TODO.md) describes the target. This table distinguishes source
inspection from behavior demonstrated on the proposed stack.

| Requirement | Existing evidence from source inspection | Missing proof | Increment |
| --- | --- | --- | --- |
| F1 | Hosted project entry exists. | Independent HTML and React installs, scoped styles, fallback. | 2 |
| F2 | Browser draft storage and intake replay exist. | Image reload and lost receipt on the new path. | 2–3 |
| F3 | Workbench, session and refresh code exist. | New session boundaries and scoped reconnect. | 2–4 |
| F4 | Hosted retrieval and conversation components exist. | Private reply without note leakage on the new API. | 3 |
| F5 | Release and recovery procedures exist for Appwrite. | Inventory, parity rehearsal, rollback and cutover authorization. | 1, 4–5 |

The [replay experiment](docs/PERFORMANCE.md#replay-cost-experiment) models
quadratic record reads. Real browser timing and peak memory remain unmeasured.

No target behavior is marked verified. See [investigation](docs/RESEARCH.md)
for source locations and [verification](docs/verification/README.md) for how
to record the next observation.
