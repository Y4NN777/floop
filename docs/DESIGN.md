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

## 3. Functional view

1. **Install.** Project settings show a copyable script and a live preview.
   Offer a floating launcher, an inline card like the reference, or an
   existing button calling `Floop.open()`. Show reply estimates only when
   backed by actual response data. Provide a hosted link if scripts are blocked.
2. **Compose.** Open a focused dialog on desktop and a full-height sheet on
   narrow screens. Use category buttons, a labelled text field and counter,
   then image upload, paste and optional screen capture. Keep the action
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

**A real contract mismatch:** `packages/domain/src/feedback.ts` requires a
problem for bugs, proposal and rationale for suggestions, and experience and
appreciation for reviews. The reference uses one text area for every category.
For the pilot, map Bug to problem and reveal short follow-up fields for
suggestions and reviews. Treat UX and Performance as optional labels, not
new lifecycle types. Never fabricate a rationale. If one field is essential,
version the intake contract and test both payloads before changing validation.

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

## Exploration: support, engineering and verification

This scenario extends the [product hypothesis](PROBLEM.md) beyond the pilot
requirements. It is a design to test, not a commitment to an integration.

1. Support keeps each customer ticket in Frappe. A maintainer links reports
   within one project to a suspected issue. A mistaken link can be removed
   without merging conversations or changing the original reports.
2. An assistant may suggest related reports, cite the evidence for a match,
   flag missing version information and draft a reproduction checklist.
   Treat report text as untrusted data. Limit suggestions to authorized
   material, omit internal notes and require human review before linking,
   messaging, publishing or changing a ticket.
3. Engineering records which release reached which users. A merged change
   alone is insufficient. If rollout or contact permission is unknown,
   wait rather than sending a misleading prompt.
4. Support chooses one channel per reporter. Ask whether the problem still
   occurs on the affected screen. A reply applies to that report and release
   only. Silence and “haven’t tried” remain unknown. A persistent failure
   returns to the maintainer with the new observation and original context.

Track ticket status, deployment and reporter confirmation independently.
Never close a ticket automatically from a release event. If synchronization
fails, show the pending handoff and reconcile by report, release and channel
before retrying. A ticket reference alone must never expose another report.

Test first with fictional data: three tickets, one release, one confirmed
fix, one persistent failure and one silent reporter. Repeat the release
event. Expect three distinct outcomes, no duplicate prompts and no shared
private correspondence. Validate Frappe capabilities separately.

## 7. Deployment

The widget executes on a third-party origin; the hosted form and dashboard
run on Floop-controlled origins. Ship independently versioned clients against
a compatible intake contract. Keep old clients usable during rollout and
test a queued old-format draft against the next server before promotion.
