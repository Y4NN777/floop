# Floop · work plan

Read [progress](PROGRESS.md) and the [specification](docs/SPEC.md) before
starting. This is a proposal, not authorization to deploy or delete data.

## Next: test the product hypothesis

Use the [field experiment](docs/RESEARCH.md#field-experiment) to learn how
teams verify fixes today. Compare a manual follow-up through their current
help desk with the [proposed workflow](docs/DESIGN.md#exploration-support-engineering-and-verification).
Keep the connector, agent actions and native app as options until a repeated
need emerges. Record counterexamples as well as positive observations.

## Establish the technical baseline

Measure the host page, queue, image memory and inbox using the
[performance plan](docs/PERFORMANCE.md). Compare indexed replay with the
existing scans before deciding whether to change the schema.

**First design decision:** should a suggestion require a reason, or should
every category accept one message like the reference? Prototype both with
the same feedback example before finalizing the data contract.

For one disposable project record the existing request, visible states,
retry outcome and receipt without collecting real user data. Compare the
candidate against that baseline. Resolve the current Appwrite-specific
engineering rules before changing the runtime.

## Reversible increments

| Order | Deliverable | Exit evidence and rollback |
| --- | --- | --- |
| 1 | Inventory active routes, Appwrite collections, identities, files, scheduled work and integrations. Baseline the hosted flow. | Map each dependency to an owner and test. No production writes. |
| 2 | In a separate test environment, connect a plain HTML host to the new API, PostgreSQL and one signed-in inbox. Start with text. | One test report reaches one project; another project's member is denied. Disable the pilot route to roll back. |
| 3 | Add offline replay, images and the hosted follow-up flow. | Demonstrate offline reload, lost acknowledgment and a private reply. Keep the old hosted route available. |
| 4 | Adapt the existing dashboard and worker; rehearse migration on a restored copy. | Reconcile records, files, permissions, queues and provider links. Prove restore before routing traffic. |
| 5 | Cut over only after owner approval. | Pause writes, drain jobs, copy final changes, reconcile and switch routing. Keep the old system read-only through the agreed recovery window. |

Review [migration safety](docs/ARCHITECTURE.md) before any cutover.
Record results in [verification](docs/verification/README.md), not here.
