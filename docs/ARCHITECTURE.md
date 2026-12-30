# Floop — software architecture

**Target, not current runtime.** [Investigation](RESEARCH.md) records the
baseline. [Design](DESIGN.md) owns semantics; [work plan](../TODO.md) owns order.

## Components and boundaries

```text
Customer site                         Floop
  async loader → Web Component ──────→ public intake ──┐
  project-scoped IndexedDB queue                       │
                                      hosted form ────┤
                                      private lookup ─┤ Hono / Node
  React dashboard ── session + API + event stream ─────┘
                                         │
                               existing domain policies
                                         │
                        PostgreSQL + outbox ── worker → notifications
                        private object store ← staged image uploads
```

| Area | Reuse | New work |
| --- | --- | --- |
| Widget | Intake vocabulary and behavior tests | Lazy TypeScript Web Component, scoped styles, loader and typed JS API. Add React bindings only when needed. |
| Web | React/Vite, translations, hosted intake, retrieval and `WorkbenchPage` | Responsive layouts, installation preview and clear offline states. |
| Offline | `OfflineIntake.ts`, `OfflineIntakeReplay.ts` and `OfflineStore.ts` as starting points | Extract browser-only logic; verify actual image bytes survive reload. Replace slug-only project scoping with stable project and user boundaries. |
| API | `packages/domain` rules and portable use cases in `functions/api/src/capabilities` | Hono routes, runtime validation, Drizzle migrations and PostgreSQL adapters. Keep vendor clients outside domain code. |
| Identity | Workspace membership and project access rules | Better Auth sessions instead of Appwrite JWT creation in `AdministrationSession.ts`; update gateway callers. |
| Files | Attachment policies and scanning behavior | Private S3-compatible storage, short-lived upload grants, quarantine and authorized downloads. |
| Updates | Existing query invalidation behavior | Replace Appwrite Realtime in `NotificationInvalidation.ts` with server-sent events and cursor-based refresh. |
| Operations | Recovery scenarios, evidence requirements and useful tests | Replace Functions deployment, provisioning, scheduled jobs, backup/restore and provider-specific CI checks. |

**Why this split?** One TypeScript API and a worker keep deployment simpler
than per-feature services. SQL transactions let intake, deduplication and
notification scheduling succeed together. This adds responsibility for
sessions, migrations, backup and worker reliability. It does not guarantee
lower latency. Measure before claiming a speedup. A full rewrite would also
discard working rules and tests; keeping Appwrite would avoid migration but
would retain the dependency we intend to remove.

## Interfaces

| Operation | Boundary and result |
| --- | --- |
| Read embed configuration | Public identifier → enabled categories, theme and limits only. No membership data. |
| Submit | Versioned command plus operation ID → receipt, validation error, conflict or retryable failure. |
| Follow up | Reference and separate proof → reporter projection only. Never pass proof in a URL. |
| Triage | Authenticated session and server-derived membership → scoped page, reply or status change. |
| Refresh | Authorized event stream signals invalidation. Fetch changes by cursor; refetch the scoped view if the cursor expired. |

## Persistence and concurrency

- Persist a stable operation ID and payload digest with the draft. Retry on
  reconnect or the next widget load, not on a promise of background execution
  after the tab closes. Namespace by environment, project and reporter session.
  On shared devices, never replay a previous user's queue as the next user.
  The host page can read its own storage: Shadow DOM isolates styling, not data.
  Offer hosted entry for sensitive feedback.
- Stage images privately. Refresh expired grants, verify size and content,
  scan before release, and clean up abandoned objects. Do not claim an image
  arrived if only text did. Preserve a failed draft for explicit correction.
- In one transaction, enforce uniqueness on project and operation ID, write
  the feedback, attachment references and outbox event. A matching retry
  returns the original outcome to the authorized submitter; a changed payload
  conflicts. The operation ID alone never grants read access.

Enforce uniqueness in PostgreSQL, not a process-local cache. Workers retry
using stable event IDs. If a downstream result is unknown, reconcile before
redelivery. Keep storage grants short-lived and out of persistent drafts.

## Transition

**Migration safety:** preserve IDs, slug redirects, timestamps, status history,
proof verification and attachment ownership. Verify account migration support;
if credentials cannot transfer safely, require reauthentication or a reset.
Do not run both notification workers against the same events. Before new
writes, rollback can restore old routing. After new writes, freeze intake
and reconcile the delta before reverting; never point clients at stale data.
Remove Appwrite SDKs, config, workflows and credentials only after parity.
Deleting hosted resources or backups requires a separate explicit decision.
