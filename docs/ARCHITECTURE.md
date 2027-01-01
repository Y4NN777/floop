# Floop · software architecture

**Release 1 architecture.** [Investigation](RESEARCH.md) records the
baseline. [Design](DESIGN.md) owns semantics; [work plan](../TODO.md) owns order.

## Components and boundaries

![Widget, hosted form and dashboard call the Hono API. It uses private storage and PostgreSQL, with an outbox worker for notifications.](diagrams/architecture.svg)

| Area | Reuse | New work |
| --- | --- | --- |
| Widget | Intake vocabulary and behavior tests | Lazy TypeScript Web Component, scoped styles, loader and typed JS API. Use the same element in HTML and React. |
| Web | React/Vite, translations, hosted intake, retrieval and `WorkbenchPage` | Responsive layouts, installation preview and clear offline states. |
| Offline | `OfflineIntake.ts`, `OfflineIntakeReplay.ts` and `OfflineStore.ts` as starting points | Extract browser-only logic; verify actual image bytes survive reload. Replace slug-only project scoping with stable project and user boundaries. |
| API | `packages/domain` rules and portable use cases in `functions/api/src/capabilities` | Hono routes, runtime validation, Drizzle migrations and PostgreSQL adapters. Keep vendor clients outside domain code. |
| Identity | Workspace membership and project access rules | Better Auth sessions instead of Appwrite JWT creation in `AdministrationSession.ts`; update gateway callers. |
| Files | Attachment policies and scanning behavior | Private Cloudflare R2 storage through the S3 API, short-lived upload grants, quarantine and authorized downloads. |
| Updates | Existing query invalidation behavior | Replace Appwrite Realtime in `NotificationInvalidation.ts` with server-sent events and cursor-based refresh. |
| Operations | Recovery scenarios, evidence requirements and useful tests | Replace Functions deployment, provisioning, scheduled jobs, backup/restore and provider-specific CI checks. |

The replacement adapters port these demonstrated capabilities module by
module, using the [preserved behavior matrix](SPEC.md#behavior-preserved-through-migration-f5)
as the parity suite:

| Existing module group | Port decision |
| --- | --- |
| Intake envelope, abuse counters, `proof-crypto.ts` | Reuse the policies; reimplement storage in PostgreSQL with the same transaction guarantees. |
| Conversation lifecycle and projection stores | Port lifecycle states, history and note/reply separation unchanged. |
| Outbox worker, SMTP senders, notification recipient resolution | Move delivery behind the outbox table; keep durable attempts and idempotent events. |
| Source connections and provider synchronization (issue, state, messages, verification tokens, reconciliation) | Keep provider adapters and consent checks; repoint persistence at PostgreSQL control-plane tables. |
| Privacy cleanup and purge repositories | Port anonymization, soft deletion, 30-day purge and provider cleanup jobs. |
| Exceptional-access grants and audit (control-plane tables) | Port approval, one-hour expiry, scope enforcement and audit trail. |
| Recovery artifact, backup/restore tooling, Azure object repository | Reimplement inventory, encryption, deletion replay and restore drill against PostgreSQL and R2. |
| Intelligence capability and provenance | Reuse workspace-scoped queries; reimplement projections in PostgreSQL. |

## Deployment decision

Run a Hono API and an outbox worker on Node in the PostgreSQL region.
Use Drizzle migrations, Better Auth sessions and private R2 objects. Keep
React/Vite for the hosted form and installable dashboard. Deliver an async
Web Component with Shadow DOM, lazy form code and normal HTTP caching on
the host. The hosted PWA caches its own shell. Only promise offline entry
once the required assets are available.

The PostgreSQL transaction covers intake, deduplication and scheduling.
Keep network calls to other providers outside that transaction so delivery
latency cannot delay the reporter’s receipt.

## Interfaces

| Operation | Boundary and result |
| --- | --- |
| Read embed configuration | Public identifier → enabled categories, theme and limits only. No membership data. |
| Submit | Versioned command plus operation ID → receipt, validation error, conflict or retryable failure. |
| Follow up | Reference and separate proof → reporter projection only. Never pass proof in a URL. |
| Triage | Authenticated session and server-derived membership → scoped page, reply or status change. |
| Refresh | Authorized event stream signals invalidation. Fetch changes by cursor; refetch the scoped view if the cursor expired. |

Cache at most 50 summaries per account and project in IndexedDB for
offline review. Exclude attachments, notes and message bodies. Require
online authorization for writes and purge summaries on access denial.

## Project configuration

Create a project with a hosted URL and public embed key. Both intake paths
write to the same inbox. Accept reports before any release or integration
exists. Store the disclosed build version as optional context. A maintainer
confirms rollout per report before issuing a verification request.
Resolve the outbound channel per linked report so projects in the same
workspace can use different support workflows.

## Contracts and storage

- **F2.** POST /v2/projects/{key}/reports accepts operation ID, category,
  message, labels, disclosed context and one optional staged image ID.
  Validate [v2 limits](SPEC.md#intake-and-follow-up-rules) server-side.
  Return 201 on creation, 200 on authorized replay, 409 on conflict and
  422 on invalid content. Preserve v1 parsing for existing routes and queued
  commands. Store the source version with every report.
- **F6.** Scope releases by project and version. Enforce uniqueness on
  (project, report, release) for verification rows. Use composite foreign
  keys to keep both sides in the same project. Check the maintainer-confirmed rollout
  before dispatch. Freeze the delivery channel. Deduplicate invitations by
  verification ID. In release 1, count delivery when the thread write is committed. In release 2,
  count it after provider confirmation.
- **Responses.** POST /v2/verifications/{id}/responses verifies the report
  proof and accepts an operation ID, expected revision and one of fixed,
  persistent or not_tried. Deduplicate before rejecting a stale revision.
  Append the event and update the projection atomically. Persistent failures
  return to review in that transaction. Group delivered rows by release and
  latest answer, treating a null response as awaiting reply. Index by
  project, release and outcome.

## Persistence and concurrency

Apply the [performance plan](PERFORMANCE.md) to queue selection, image
processing and inbox pagination. Check bounded memory as well as latency.

- Persist a stable operation ID and payload digest with the draft. Retry on
  reconnect or the next widget load, not on a promise of background execution
  after the tab closes. Namespace by environment, stable project ID and reporter session.
  Expire drafts and queued content seven days after the last user edit.
  Check expiry before reading or sending. Purge expired data on startup and
  while active. Clear prior local state on account switch or explicit logout.
  Delete accepted payloads and blobs immediately.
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

## Integration boundaries

**Release 2.** The server-side Frappe adapter maps a project and report to
one ticket through a workspace-scoped connection. Keep credentials server-side.
Deliver the request through Frappe only. Record the provider reference and
write the version and response back as an agent-visible update keyed by
response event ID. Reconcile uncertain writes before retrying. Pause delivery
for human review when the outcome cannot be established. Revocation stops
queued writes. Exercise the adapter against a disposable Frappe instance.

**Release 3.** Give the assistant a read-only projection of authorized report
text, approved context and release metadata for one project. Require source
references in each draft. Execute approved actions through the same commands
as manual changes, recheck permissions and record the reviewer.

## Transition

**Migration safety:** preserve IDs, slug redirects, timestamps, status history,
proof verification and attachment ownership. Map team accounts by verified identity and
require a fresh Better Auth sign-in at cutover.
Do not run both notification workers against the same events. Before new
writes, rollback can restore old routing. After new writes, freeze intake
and reconcile the delta before reverting; never point clients at stale data.
Remove Appwrite SDKs, config, workflows and credentials only after parity.
Deleting hosted resources or backups requires a separate explicit decision.
