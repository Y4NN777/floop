# Verification records

Start from a [specific expectation](../SPEC.md). Use a disposable host and
two isolated test workspaces. Prefer deterministic tests for policy and
retry behavior. Use real non-production services for storage, auth,
delivery and recovery claims.

For each run record requirement and invariant IDs, revision, environment,
preconditions, exact action or command, expected and observed outcomes,
failures, skipped checks, limitations and a sanitized evidence link.
Update [progress](../../PROGRESS.md) only for behavior the run demonstrates.

For example, a successful browser submission is not proof of deduplication:
drop the response after commit, replay the same operation, count persisted
reports and inspect the downstream event count. Test a conflicting payload
separately. Never include access proofs, raw reports or credentials.
