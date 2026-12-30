# Floop documentation

Use [7SWE](https://github.com/MF-Open-Space/7SWE-TF) iteratively. A failing
check can change the design; a misunderstood user need can change the spec.
These documents describe the proposed next release, not a second deployed system.

| Question | Where the answer belongs |
| --- | --- |
| Frame: who benefits and why? | [Problem](PROBLEM.md) |
| What must hold in success and failure? | [Specification](SPEC.md) |
| Design: how do people and systems interact? | [System design](DESIGN.md) |
| Where does the software enforce those rules? | [Architecture](ARCHITECTURE.md) |
| What does each operation cost? | [Performance and resource budgets](PERFORMANCE.md) |
| What supports or challenges that choice? | [Investigation](RESEARCH.md) |
| Build: what is the next reversible change? | [Work plan](../TODO.md) |
| Verify: what has actually been demonstrated? | [Progress](../PROGRESS.md) and [verification records](verification/README.md) |

The existing deployment still uses the [release](runbooks/production-release.md)
and [recovery](runbooks/recovery.md) procedures and the [sensitive data
decision](architecture/ADR-004-application-sensitive-data-envelopes.md).
Do not apply these procedures to the proposed backend. [Previous release
evidence](evidence/day-5-g5.md) does not prove replacement parity.

For previous requirement IDs and retired plans, consult the
[pre-refactor snapshot](https://github.com/Y4NN777/floop/tree/e57077ef4e3875f9a66b74b53b14d9d07e8c6643/docs).
The new pilot scope does not repeal existing production guarantees.
