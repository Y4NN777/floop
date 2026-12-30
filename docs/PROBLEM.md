# Floop · product decision

**Help small web agencies find out whose problem survived a release.**

An agency maintains several client applications. Three customers report
checkout failures. A developer ships a fix. One customer can now pay,
one still sees an error and one has yet to reply. The agency needs to
follow up with the right person without mixing client data or asking the
customer to explain the problem again.

![Three private reports lead to one fix and three distinct outcomes.](diagrams/outcomes.svg)

## First customer and first job

Sell to the agency lead who owns support across several client projects.
Start with agencies that regularly receive repeat bug reports. A freelancer
can use the same workflow with one project. The unit of value is a report
whose outcome the team can trace to a specific release.

## Release 1 · private verification

1. The developer installs one script or shares a hosted project link.
2. A user selects a category and writes one message on the affected screen.
   The form saves locally through connection drops and accepts an optional image.
3. A maintainer reviews reports in a responsive inbox, groups related reports
   within a project and records the version that reached each reporter.
4. The maintainer requests a retry in each eligible private conversation.
   The reporter returns with a reference and separate proof, without an account.
5. The dashboard shows confirmed fixes, persistent failures, people who have
   yet to try and people who have yet to respond. A persistent failure returns
   to the maintainer with its original context.

Ship a French and English web widget and an installable responsive PWA.
A browser link works for occasional reporters. Maintainers can install the
same app on a phone and review recent reports offline. Keep team edits online
so that permissions and current status are checked before each change.

## Release 2 · Frappe Helpdesk

Frappe owns tickets, assignments, service levels and customer correspondence.
Floop owns in-app evidence, the link to a deployed version and the individual
outcome. Use Frappe as the sole outbound channel for linked tickets.
Independent teams keep the Floop inbox. This lets an agency add verification
without requiring support staff to monitor two queues.

## Release 3 · assisted triage

Give maintainers a shortlist of related reports with cited evidence and
a draft reproduction checklist. A person approves each link, message or
change to a ticket. Private notes stay with the team.

## Adoption and success

Recruit five maintainers through agency contacts and Frappe implementers.
Run the first two pilots with teams that can show a recent repeated bug.
Use a real release as the onboarding task. Count installation, first report,
first verification request and repeat use on the following release.

Measure confirmed fixes and persistent failures separately, each divided by
all distinct reports with a delivered invitation for that release. Keep silent reporters in the
denominator. Expand outreach after both pilot teams repeat the workflow and
each finds a missed failure or reduces staff time per report against its
previous release. Otherwise improve the step with the largest drop in use.

[Research](RESEARCH.md) · [Acceptance criteria](SPEC.md) · [Delivery order](../TODO.md)
