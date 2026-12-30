# Floop · product decision

**Give developers a way to collect feedback inside the app they ship and
follow up with the person who sent it.**

The first useful result is a message from a user, visible in the right
project inbox with enough context to reply. A developer can get there
with one script and a project key. The same project can receive feedback
through a hosted link.

## Who uses Floop

These examples show how the workflow changes with the project.

| Context | Example | Product decision |
| --- | --- | --- |
| Computer science student | A classmate tests a course project on a phone and spots a broken form. | Share a hosted link or embed the widget. Let the tester send a message and optional screenshot without creating an account. |
| Freelancer | A client reviews a preview build and asks for a change. | Keep the discussion in that project. Let the client return privately to check the revision. |
| Startup | Early users report a problem during signup after a deployment. | Include the disclosed app version and group related reports. Ask each affected user to retry after rollout. |
| Small business | One person reads feedback on a phone and another works on the fix. | Give authorized project members a shared mobile inbox with separate internal notes and user replies. |
| Tech company | Support handles a ticket while engineering deploys a fix in stages. | Keep correspondence in the connected help desk. Track who received the fix and send each outcome back to the right ticket. |

## When a fix ships

Three people report the same checkout failure. After a release, one can
pay, one still sees an error and one has yet to reply. The developer can
follow up on the remaining error without sharing anyone else’s conversation.

![Three private reports lead to one fix and three distinct outcomes.](diagrams/outcomes.svg)

## Release 1 · private verification

1. The developer installs one script or shares a hosted project link.
2. A user selects a category and writes one message on the affected screen.
   The form saves locally through connection drops and accepts an optional image.
3. A maintainer reviews reports in a responsive inbox, groups related reports
   within a project and confirms which reporter received the fix.
4. The maintainer requests a retry in each eligible private conversation.
   The reporter returns with a reference and separate proof, without an account.
5. The dashboard shows confirmed fixes, persistent failures, people who have
   not tried it and people who have not responded. A persistent failure returns
   to the maintainer with its original context.

Ship a French and English web widget and an installable responsive PWA.
A browser link works for occasional reporters. Maintainers can install the
same app on a phone and review recent reports offline. Keep team edits online
so that permissions and current status are checked before each change.

## Release 2 · Frappe Helpdesk

Frappe owns tickets, assignments, service levels and customer correspondence.
Floop owns in-app evidence, the link to a deployed version and the individual
outcome. Use Frappe as the sole outbound channel for linked tickets.
Unlinked projects use the Floop inbox. Support staff can follow the
verification result in the ticket they already manage.

## Release 3 · assisted triage

Give maintainers a shortlist of related reports with cited evidence and
a draft reproduction checklist. A person approves each link, message or
change to a ticket. Private notes stay with the team.

## Adoption and success

Measure time from project creation to the first real report. Count hosted
links and widget installs separately. For one-off projects, record whether
the tester receives a private reply. For ongoing projects, also measure
repeat use after a subsequent deployment.

For each release, divide confirmed fixes and persistent failures separately
by the number of distinct reports with a delivered invitation. Keep silent
reporters in the denominator. For connected tickets, verify that each answer
reaches the right ticket once.

[Research](RESEARCH.md) · [Acceptance criteria](SPEC.md) · [Delivery order](../TODO.md)
