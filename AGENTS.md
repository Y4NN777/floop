# AGENTS.md · Engineering Contract

These repository-wide instructions govern implementation. A design proposal
does not authorize implementation, deployment or deletion.

## Read before changing behavior

Start with [current evidence](PROGRESS.md) and the [work plan](TODO.md).
Use the [product brief](docs/PROBLEM.md) for intent, [specification](docs/SPEC.md)
for acceptance, [system design](docs/DESIGN.md) for behavior and
[architecture](docs/ARCHITECTURE.md) for implementation boundaries.
[Research](docs/RESEARCH.md) is not a requirement. Record observed results
in [verification](docs/verification/README.md).

Apply the Appwrite-specific boundaries below to the existing runtime.
For the isolated replacement use the [release architecture](docs/ARCHITECTURE.md)
and [resource budgets](docs/PERFORMANCE.md). Keep the same domain, privacy,
authorization and release checks across the migration.

## Solo trunk-based development

Keep `main` releasable. Start each small, reversible change from the latest
`main` and integrate it the same day when possible. Isolate unfinished work
behind a separate entry point or a disabled feature.

- Verify the destination is `Y4NN777/floop`. Use the configured Git identity.
  Never commit credentials, environment files, transcripts or generated output.
- GitHub currently requires a PR. Use a short branch such as `task/widget`
  or `docs/design` and target `main` directly. Never use `devin/`.
  Describe the outcome and checks. Add risks and rollback when relevant.
- Keep commits focused. Update the branch if the trunk moves. Squash or
  rebase after **Quality gate** and **Browser gate** pass on the current
  revision. GitHub requires zero reviewer approvals. Merge only when authorized.
- If repository rules permit direct pushes, the owner may integrate verified
  changes directly. Keep history linear. Never force-push or delete `main`,
  or bypass required checks.

## Verification

Run the smallest relevant check locally. For example, run
`pnpm --filter @y7-feedback/web test` for web behavior. Check documentation
links for prose changes. Install with `pnpm install --frozen-lockfile` when
dependencies change.

CI handles formatting, lint, dead code, types, tests with coverage, build,
ClamAV, security scanning, browser scenarios and the deployed preview.
Keep authorization, proof, idempotency, lifecycle and attachment acceptance
policies at 100% branch coverage and changed production modules at 90%
branch and statement coverage or higher.

Use the PR and CI results for routine changes. For release, migration or
recovery claims, follow the [verification protocol](docs/verification/README.md).
Use real non-production services for integration claims. Verify parity,
backups, restore and rollback before cutover. Production writes, deletions
and deployments require explicit authorization.

## Implementation boundaries

- `packages/domain` contains pure domain values, policies, commands, results,
  and ports. It imports no React, Appwrite SDK, provider SDK, browser API, or
  framework runtime.
- `functions/*` owns trusted orchestration and adapters. Every protected read or
  mutation derives Workspace/Project scope server-side before data access.
- `apps/web` owns interaction and projections. It performs no direct domain
  write to TablesDB or Storage; direct Appwrite use is limited to Auth session
  handling and authorized Realtime invalidation.
- Appwrite is authoritative. Browser cache, IndexedDB, and UI state never claim
  server acceptance.
- Provider adapters translate provider details at the boundary; GitHub/GitLab
  concepts do not leak into the core domain.

### TypeScript

- Enable the strict TypeScript family, including unchecked-index and exact
  optional-property checks.
- Do not use `any`. Boundary data begins as `unknown` and is parsed into a
  validated type.
- Model commands and results with discriminated unions; make invalid states
  difficult to represent.
- Use opaque/branded identifiers where accidental cross-ID use is possible.
- Inject clock, ID, random, hashing, storage, and provider behavior through
  explicit ports so tests remain deterministic.
- Use UTC ISO-8601 timestamps at external boundaries.
- Exhaustively handle unions. A default branch must fail closed, not silently
  accept a new state.
- Keep modules cohesive and public exports deliberate. Avoid circular imports
  and cross-layer relative imports.

### React and browser code

- Use semantic HTML before ARIA; every control has an accessible name and
  keyboard behavior.
- Keep FR/EN strings in typed message catalogs, not duplicated inside feature
  components.
- Preserve form state during locale changes.
- Never use color alone to convey state.
- Support 320 CSS pixels without horizontal content loss.
- TanStack Query owns remote projections; React owns transient render state;
  IndexedDB owns versioned drafts/outbox where specified.
- Never place Access Proofs in URLs, analytics, error reports, Cache Storage, or
  implicit persistent browser storage.
- Avoid effect-driven derived state and unstable list keys.

### Trusted API and security

- Parse and validate every request at the boundary before authorization or
  persistence.
- Authenticate or validate proof, derive scope, authorize action, then access
  data in that order.
- Return typed, stable, non-disclosing errors mapped to documented `ERR-*`
  outcomes.
- Require idempotency keys for retryable mutations and payload-hash conflicts
  for key reuse.
- Use transactions for facts that must become visible atomically.
- Use structured logging with allow-listed fields; redact by construction rather
  than by best-effort string replacement.
- Never log contact data, external identifiers, Access Proofs, Internal Notes,
  Attachment content/URLs, credentials, or provider tokens.
- Keep secrets server-only and prohibit secret-bearing `VITE_*` variables.
- Deny by default when identity, scope, audience, provider authority, or grant
  state cannot be verified.
- Separate private notes from reporter replies. Keep attachment storage
  private and validate content before granting access.
- Pin CI actions and review production dependency changes.
