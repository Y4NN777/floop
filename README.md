# Floop

**Did the fix work for the people who reported it?**

Floop helps small web agencies collect feedback, discuss it privately and
follow up with the people affected. Reporters can return without creating
an account.

## Three reports, one checkout fix

Imagine three customers reporting the same checkout failure. Engineering
ships a fix. Who can pay now, and who still needs help?

![One customer confirms the fix, one still has the problem and one has yet to reply.](docs/diagrams/outcomes.svg)

The first Floop release gives small web agencies a private answer for each
report. A maintainer links the reports to a deployed fix. Each person can
retry and answer in their own conversation. A persistent failure goes back
to the team with the affected version attached.

## What works today

The current Y7 Feedback app accepts reports through a hosted project link.
Teams can review reports, add internal notes and reply privately. The app
uses TypeScript, React and Appwrite.

## Release plan

1. **Core release.** Embed the feedback widget, queue reports offline and
   verify fixes through a private, mobile-friendly follow-up page.
2. **Frappe Helpdesk.** Bring the outcome into the support team’s existing
   ticket while Floop tracks each report against a release.
3. **Assisted triage.** Suggest related reports and draft reproduction steps
   for a maintainer to review.

Start with the [product decision](docs/PROBLEM.md) and [delivery order](TODO.md).

## Explore the project

[Performance budgets and algorithm choices](docs/PERFORMANCE.md)

[Product brief](docs/PROBLEM.md) · [Research](docs/RESEARCH.md) · [Specification](docs/SPEC.md) · [Design](docs/DESIGN.md) · [Architecture](docs/ARCHITECTURE.md)

[Work plan](TODO.md) · [Progress](PROGRESS.md) · [Documentation map](docs/README.md) · [Engineering instructions](AGENTS.md)
