# Floop · pilot specification

[Problem](PROBLEM.md) · [Design](DESIGN.md) · [Evidence](../PROGRESS.md)

## Required outcomes

| ID | Person | Observable outcome |
| --- | --- | --- |
| F1 | Integrator | Install with one public project identifier, choose a trigger and theme, and see a test report without building a form. |
| F2 | Reporter | Describe a problem in place, optionally add an image, and distinguish a saved draft from a delivered report. |
| F3 | Maintainer | Find the report in the right inbox, change its status, add a private note and send a separate reply. |
| F4 | Reporter | Return without a Floop account to see the reply and status, never internal notes. |
| F5 | Operator | Retire Appwrite without losing existing reports, access restrictions or pending work. |

## Rules that apply across flows

| Rule | Invariant | How to falsify it |
| --- | --- | --- |
| INV-01 · F1, F3 | Only the server grants project access. Public identifiers and client identity claims grant no read permission. | Submit a different workspace ID or switch users and try to retrieve the first user's data. |
| INV-02 · F2 | One operation produces at most one report. Local persistence is not acceptance. | Retry after a lost response, then reuse the same ID with different content. Expect one report and a conflict. |
| INV-03 · F2, F4 | Collect only disclosed context. Attachments remain private and unavailable until cleared. | Decline capture, attempt to open a quarantined image and inspect the receipt for private fields. |
| INV-04 · F3, F4 | Internal notes never enter public replies, notifications or provider messages. | Post a distinctive private note, then inspect each reporter-facing projection. |
| INV-05 · F5 | Migration preserves deletion decisions and pending work. | Restore an older backup and replay deletions before exposure; no deleted item may return. |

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

**Proposed pilot targets, not measured results:** initial loader at most
15 KB gzip, excluding the lazy form; warm click-to-focus p95 under 200 ms;
online text submission to visible inbox p95 under 2 seconds. Record cold
loads separately. Compare 100 submissions per build on the same region,
device profile, dataset and network; report failures alongside latency.
Test 320 px through desktop, keyboard-only use, screen readers, FR/EN,
mobile keyboards and unavailable browser APIs. Record browser versions,
observations and unresolved gaps. The replay cost model does not establish
browser timings or migration readiness.
