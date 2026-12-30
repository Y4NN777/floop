# Floop

**Collect feedback inside your app and find out whether the fix worked.**

Floop is for computer science students, freelancers and developers at
startups, small businesses and tech companies. Share a project link for
a class demo, embed a widget in a client preview or collect feedback
directly in a live product. Reports go to the project inbox, where you
can reply privately. Reporters can return without a Floop account.

## Three reports, one checkout fix

Imagine three customers reporting the same checkout failure. Engineering
ships a fix. Who can pay now, and who still needs help?

![One customer confirms the fix, one still has the problem and one has yet to reply.](docs/diagrams/outcomes.svg)

In the first release, a maintainer links the reports to a deployed fix.
Each person can retry and answer in their own conversation. A persistent failure goes back
to the team with the affected version attached.

## What works today

The current Y7 Feedback app is built with TypeScript, React and Appwrite.
Reporters submit structured bug, suggestion and review reports in French or
English through hosted project links, attach evidence files and receive a
reference plus a separate proof to return without an account. They can follow
the status, reply, and request deletion.

Teams work in a workspace-scoped workbench where internal notes stay separate
from reporter-visible replies, lifecycle history and reopening are preserved,
and product intelligence groups reports within a workspace. In-product and
email notifications, content-validated private attachments, anonymization and
soft deletion with a 30-day purge, audited exceptional access, abuse rate
limits and tested backup and recovery procedures are implemented. GitHub and
GitLab.com issues can mirror a report's visible state and conversation, with
explicit reporter consent before anything reaches a public repository.

Verified capabilities and evidence are indexed in
[progress](PROGRESS.md) and the [day-5 release evidence](docs/evidence/day-5-g5.md).

## Release plan

1. **Core release.** Embed the feedback widget, queue reports offline and
   verify fixes through a private, mobile-friendly follow-up page.
2. **Frappe Helpdesk.** Bring the outcome into the support team’s existing
   ticket while Floop tracks each report against a release.
3. **Assisted triage.** Suggest related reports and draft reproduction steps
   for human review.

Start with the [product decision](docs/PROBLEM.md) and [delivery order](TODO.md).

## Explore the project

[Performance budgets and algorithm choices](docs/PERFORMANCE.md)

[Product brief](docs/PROBLEM.md) · [Research](docs/RESEARCH.md) · [Specification](docs/SPEC.md) · [Design](docs/DESIGN.md) · [Architecture](docs/ARCHITECTURE.md)

[Work plan](TODO.md) · [Progress](PROGRESS.md) · [Documentation map](docs/README.md) · [Engineering instructions](AGENTS.md)
