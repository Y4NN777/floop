# Floop · release specification

[Problem](PROBLEM.md) · [Design](DESIGN.md) · [Evidence](../PROGRESS.md)

## Required outcomes

| ID | Person | Observable outcome |
| --- | --- | --- |
| F1 | Integrator | Install with one public project identifier, choose a trigger and theme, and see a test report without building a form. |
| F2 | Reporter | Describe a problem in place, optionally add an image, and distinguish a saved draft from a delivered report. |
| F3 | Maintainer | Find the report in the right inbox, change its status, add a private note and send a separate reply. |
| F4 | Reporter | Return without a Floop account to see the reply and status, never internal notes. |
| F5 | Operator | Retire Appwrite without losing existing reports, access restrictions or pending work. |

For F3, cache the last authorized page of up to 50 report summaries per
account and project. Label offline data with its last sync time. Require
a connection for edits. Clear cached summaries on logout, account switch
or access denial. Test offline reopening and permission loss on reconnect.

## Acceptance by project context

| Scenario | Expected result |
| --- | --- |
| Student demo · F1, F2, F4 | Submit from a hosted link on a phone. Retrieve a reply with proof. Complete the flow without configuring a release or help desk. |
| Freelance preview · F2, F4 | Collect feedback in two client projects. A reference and proof from one project cannot open the other discussion. |
| Startup rollout · F6 | Link two reports to one fix. After the maintainer confirms rollout for the first reporter, only that report receives an invitation. The second stays pending until the maintainer confirms its rollout. |
| Small business · F3, F4 | One team member records an internal note from a phone. A second replies from desktop. The reporter sees only the reply. |
| Tech company · F6, F7 | Link two tickets to separate reports for one fix. A persistent failure on one ticket leaves the other ticket’s outcome unchanged. |

## Release verification and integrations

| ID | Release | Acceptance test |
| --- | --- | --- |
| F6 | 1 | Invite four reporters for one deployed version. Record Fixed, Still happening and Not tried, leaving one silent. Expect one of each state and one report returned to review. A duplicate release event sends zero additional requests. |
| F7 | 2 | Link a Frappe ticket and lose the delivery acknowledgment. Reconcile the original invitation before retrying. Verify one outbound channel and one ticket update for the answer. |
| F8 | 3 | Suggest related reports from a two-project fixture. Cite only authorized evidence. Reject the draft and verify zero writes to either project or provider. |

## Rules that apply across flows

| Rule | Invariant | How to falsify it |
| --- | --- | --- |
| INV-01 · F1, F3 | Only the server grants project access. Public identifiers and client identity claims grant no read permission. | Submit a different workspace ID or switch users and try to retrieve the first user's data. |
| INV-02 · F2 | One operation produces at most one report. Local persistence is not acceptance. | Retry after a lost response, then reuse the same ID with different content. Expect one report and a conflict. |
| INV-03 · F2, F4 | Collect only disclosed context. Attachments remain private and unavailable until cleared. | Decline capture, attempt to open a quarantined image and inspect the receipt for private fields. |
| INV-04 · F3, F4 | Internal notes never enter public replies, notifications or provider messages. | Post a distinctive private note, then inspect each reporter-facing projection. |
| INV-05 · F5 | Migration preserves deletion decisions and pending work. | Restore an older backup and replay deletions before exposure; no deleted item may return. |

## Intake and follow-up rules

- F2 accepts one trimmed message of 1 to 2,000 Unicode code points for Bug,
  Feature request or Review. Reject blank text and 2,001 code points. The v2
  form accepts a suggestion without a reason. Preserve the v1 validator.
- F2 accepts one optional image up to 10 MiB. Persist local drafts and unsent
  items for up to seven days from the last user edit. Show the expiry before
  saving. On expiry purge local content and stop replay. Clear the previous
  identity’s local data on explicit logout or account switch.
- F6 requires the maintainer to confirm rollout for each report before requesting a retry. An
  undelivered request stays outside the response denominator. Each delivered
  report counts once per release using its latest answer.
- F7 keeps ticket ownership and customer messaging in Frappe for linked
  tickets. A disconnected connector pauses delivery until reconciled.
- F8 limits assistant output to reviewable drafts. Internal notes and
  cross-project evidence are excluded.

## Behavior preserved through migration (F5)

The migration rehearsal compares each row between the Appwrite deployment
and its replacement on a restored copy. The baseline is the
[existing evidence](../PROGRESS.md#what-the-existing-work-demonstrates).

| Capability | Behavior to preserve |
| --- | --- |
| Project routing | Globally unique slugs; historical slugs redirect after a rename. |
| Reporter access | Reference plus separate proof; denial reveals nothing about existence; no account required. |
| Conversation | Reporter-visible replies stay separate from internal notes; lifecycle history and reopening survive migration. |
| Notifications | In-product scoped feed and email with durable delivery attempts. |
| Attachments | JPEG, PNG, WebP, GIF, PDF, TXT and CSV only; at most 10 MB per file and five files per submission; content validated; private storage; the v2 widget form itself stages one optional image. |
| Provider sync | GitHub/GitLab.com connections chosen by the Workspace Owner; one active linked issue per report; bidirectional state and reporter-visible conversation; explicit reporter consent before publication to a public repository; internal notes, proofs, identifiers and attachments never synchronized. |
| Intelligence | Workspace-scoped filtering, grouping and comparison with provenance. |
| Privacy | Immediate anonymization when required; immediate soft deletion; audited restoration before purge after 30 days; no restoration after purge. |
| Abuse bounds | 60 requests/min/IP, 10 submissions/min/IP, 20 uploaded files/min/IP, 30 feedback/hour/identity/project; excess receives HTTP 429. |
| Exceptional access | Independently approved, justified, resource-scoped grants of at most one hour, audited, with post-incident review for critical use; no standing operator access. |
| Recovery | Daily encrypted backups retained 30 days; deletion replay before exposure; objectives RPO 24 h and RTO 4 h. |

## Acceptance examples

| ID | Given / when | Required observation |
| --- | --- | --- |
| F1 | Embed on plain HTML and React with conflicting CSS, then open twice | One dialog, no host style changes, no duplicate listeners. |
| F2 | Submit offline with an image, reload, reconnect and drop the first response | A queued state survives; exactly one report and one image appear. |
| F2 | Deny capture or exhaust storage | Text remains editable; no false success or silent attachment loss. |
| F3 | Reconnect after missed events or switch workspace | Catch up without duplicates; no previous workspace content appears. |
| F4 | Try reference alone, then valid proof after a reply and a note | First request denied; second shows the reply but not the note. |
| F5 | Rehearse restore with renamed projects, pending jobs and private files | Old links resolve; counts, file checksums and access checks match; no duplicate emails. |

| Additional case | Expected result |
| --- | --- |
| F1 · Host blocks embedding | A direct project link still opens the correct project. |
| F2 · Switch FR/EN with a draft at 320 px | Text survives, controls remain labelled and usable without horizontal scrolling. |
| F3 · Maintainer replies and resolves | The list and detail converge on the same status after reconnect. |
| F4 · Another report's proof is supplied | No content or existence information is disclosed. |

## Quality targets

Use the [resource budgets](PERFORMANCE.md) for transfer, memory, storage,
algorithmic complexity and benchmark conditions.

**Release 1 acceptance thresholds** · initial loader at most
15 KB gzip, excluding the lazy form; warm click-to-focus p95 under 200 ms;
online text submission to visible inbox p95 under 2 seconds. Record cold
loads separately. Compare 100 submissions per build on the same region,
device profile, dataset and network; report failures alongside latency.
Test 320 px through desktop, keyboard-only use, screen readers, FR/EN,
mobile keyboards and unavailable browser APIs. Record browser versions,
observations and failure counts in the verification record.
