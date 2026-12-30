# Floop · system design

[Specification](SPEC.md) · [Architecture](ARCHITECTURE.md)

## 1. Context

The customer controls the host page. Floop owns submission, private follow-up
and the team inbox. Both hosted and embedded forms address the same project.
An external issue is an optional downstream copy, not the feedback record.

## 2. Domain

A workspace owns projects and membership. A project owns feedback. Each
report preserves its original source, optional context, attachments,
messages and state history. Reporter attribution is not an access grant.
Categories describe what was reported; status describes what the team did.
The existing lifecycle states, history and reopening behavior are preserved;
the [migration parity matrix](SPEC.md#behavior-preserved-through-migration-f5)
lists every carried-over behavior the redesign must not regress.

## 3. Functional view

1. **Install.** Project settings show a copyable script and a live preview.
   Offer a floating launcher, an inline card or an
   existing button calling `Floop.open()`. Show reply estimates only when
   backed by actual response data. Provide a hosted link if scripts are blocked.
2. **Compose.** Open a focused dialog on desktop and a full-height sheet on
   narrow screens. Use category buttons, a labelled text field and counter,
   then single-image upload, paste and optional screen capture. Keep the action
   reachable above the mobile keyboard. Restore focus and preserve the draft
   on close or language change.
3. **Review.** Show image previews with remove controls and disclose the
   context being sent. Screen capture requires a user action and permission;
   denial leaves upload and text available. Never capture the page silently.
4. **Send.** Show “Saved on this device” only after local persistence.
   “Received” requires a server receipt. Offer retry, cancellation of pending
   drafts and an explicit way to save the private follow-up details.
5. **Triage.** Desktop uses an inbox and detail pane; mobile opens a detail
   screen and restores the list position on return. Separate “Reply to user”
   from “Add internal note” with explicit labels and different submit actions.

## 4. Behavior

![The widget queues a saved draft, retries with the same ID and marks it received only after a server receipt.](diagrams/delivery.svg)

- Keep `draft → queued → sending → received` separate from the team's
  `received → under_review → awaiting_reporter → resolved → closed` workflow.
  A retryable failure returns to queued; validation failures need user action.
  If storage is blocked or full, keep the text visible and warn before closing.

If a connection drops after acceptance, the client retries the original
operation. The server reconciles it instead of inserting a second report.
Only an explicit user correction starts a new operation after rejection.

## 5. Information

The v2 form defaults to Bug and offers Feature request and Review. The
message is the only required text field. Accept 1 to 2,000 Unicode code
points after trimming. UX, Performance and Content quality are labels.
Map Feature request to the suggestion type. A reason and additional review
details are optional. Preserve submitted text verbatim alongside labels.

Decode legacy requests with the v1 schema, including required suggestion
rationale and review appreciation. Store the source version and render both
shapes. A v2 report never needs a fabricated v1 field.

## 6. Trust and visibility

- A public embed key selects a project; it cannot read feedback or authorize
  a user. Resolve the workspace on the server. Validate project configuration,
  restrict browser origins, rate-limit intake and enforce upload quotas.
  Treat browser-supplied identity as unverified. Omit URL parameters, fragments,
  arbitrary page content and personal details by default.
- A reference alone cannot retrieve a report. Require separate proof; keep
  it out of URLs, logs and automatic browser persistence. Project members
  receive scoped updates only. On stream interruption, fetch missed changes
  from the last cursor. Clear private caches on logout and partition by account.

## Release verification

A maintainer links reports from one project to a deployed release and
confirms who received it. A report can be checked against multiple releases.
Each report and release pair has one invitation. Record the selected channel
before delivery.

| Event | Per-report state | Team action |
| --- | --- | --- |
| Invitation delivered | Awaiting reply | Show the request in the private thread. |
| Reporter selects “I haven’t tried” | Not tried | Keep the same request available. |
| Reporter selects “Fixed” | Confirmed | Record the version and time. |
| Reporter selects “Still happening” | Persistent | Return the report to review with its evidence. |

A later answer updates the current outcome and preserves its history. A
new release starts a separate check. Team status and ticket status change
independently. Silence counts as awaiting reply. Show all four counts even
when a category is empty.

**Release 1.** Deliver the request by writing it to the Floop thread. Do not
send an external message. Present the private return instructions at submission. On return, verify the reference and proof
before showing the affected version and the three answer buttons.

**Release 2.** Route linked tickets through Frappe only. Support sends the
request through the existing conversation. The reporter uses the private
Floop page to record the answer. Return the outcome and version to the linked
ticket. Show a failed handoff to the maintainer for reconciliation.

**Release 3.** Suggest related reports from the same authorized project.
Cite each source and distinguish the reporter’s words from the draft. Treat
submitted text as data. Require human approval and a fresh permission check
for each external action. Dismissing a draft has no external effect.

## 7. Deployment

The widget executes on a third-party origin; the hosted form and dashboard
run on Floop-controlled origins. Ship independently versioned clients against
a compatible intake contract. Keep old clients usable during rollout and
test a queued old-format draft against the next server before promotion.
