# Floop

**Did the fix work for the people who reported it?**

Floop helps small product teams collect feedback, discuss it privately and
follow up with the people affected. Reporters can return without creating
an account.

## Three reports, one checkout fix

Imagine three customers reporting the same checkout failure. Engineering
ships a fix. Who can pay now, and who still needs help?

![One customer confirms the fix, one still has the problem and one has yet to reply.](docs/diagrams/outcomes.svg)

We’re exploring how to connect each report to a release and ask each person
whether it worked. Support could keep working in its existing help desk.
Each customer would see only their own conversation.

## What works today

The current Y7 Feedback app accepts reports through a hosted project link.
Teams can review reports, add internal notes and reply privately. The app
uses TypeScript, React and Appwrite.

## What we’re exploring

- An embedded widget that saves reports through connection drops.
- Follow-up after a release, including a possible Frappe Helpdesk integration.
- A TypeScript API backed by PostgreSQL and private image storage.

## Explore the project

[Performance budgets and algorithm choices](docs/PERFORMANCE.md)

[Product brief](docs/PROBLEM.md) · [Research](docs/RESEARCH.md) · [Specification](docs/SPEC.md) · [Design](docs/DESIGN.md) · [Architecture](docs/ARCHITECTURE.md)

[Work plan](TODO.md) · [Progress](PROGRESS.md) · [Documentation map](docs/README.md) · [Engineering instructions](AGENTS.md)
