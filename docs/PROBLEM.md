# Floop · product brief

## Did the fix work for the person who reported it?

Imagine three customers reporting a checkout failure. Support has three
private conversations. Engineering ships one change. Two customers can now
pay, but the third still fails on an older app version. Can the team spot
that exception without asking everyone to repeat their story?

**Product hypothesis.** Floop could connect each original report to the
change intended to address it, then ask the person to verify the outcome
in context. Success means finding the remaining failure while preserving
three separate conversations. We have yet to establish how often teams
face this problem or whether they would install another tool to solve it.

## Where Floop fits alongside a help desk

![Three customers report a checkout issue. After one release, one confirms the fix, one still needs help and one has yet to respond.](diagrams/outcomes.svg)

| Participant | Job in the proposed workflow |
| --- | --- |
| Reporter | Describe what failed once, choose what to share, then answer “Fixed”, “Still happening” or “I haven’t tried”. |
| Support team | Keep the ticket, assignment, SLA and customer correspondence in Frappe Helpdesk. See which customers still need help. |
| Developer | Review related reports for the same project, compare affected versions and link a deployed change. |
| Floop | Preserve the original evidence through disconnection, connect reports to changes and track each private response separately. |

For a freelancer without a help desk, a small Floop inbox provides the
reply path. For a team with one, asking staff to manage a second queue
would undermine the reason to adopt Floop. Test the existing-queue workflow
manually before building a connector. Frappe is a candidate for that test.

## A report should survive the trip

A freelancer ships two client apps. A user finds a broken checkout on a
train. Today the user may leave the app to report it, lose the draft, or
never hear back. The freelancer needs enough context to act without asking
the user to recreate the problem or exposing it to the other client.

A hosted form is useful when an app cannot embed a script. A chat message
is quick but leaves the developer to reconstruct the project, context and
outcome. Floop should give both paths the same private conversation.

## Who benefits

Start with freelancers and small product teams running web applications.
The integrator sets up a project; a reporter can stay anonymous; an assigned
maintainer acts on reports. An operator manages availability without routine
access to customer messages.

## Where to start looking for users

Start with small agencies maintaining several client web apps. Look for
teams that recently handled multiple reports of one bug and can walk us
through the last release. Include teams already using Frappe and a solo
maintainer who handles requests directly. The first adoption signal is a
team choosing to repeat the workflow on its next release. See the
[field experiment](RESEARCH.md#field-experiment).

## Mobile use

People reporting a problem should be able to stay inside the app they
already use. Start on mobile web. If reports originate in native apps,
test an embedded SDK. If maintainers repeatedly miss urgent follow-ups
away from a laptop, test a companion app for them. These are different
needs. Ask which one occurred on the last incident before choosing either.

## Scope

**First release:** web applications, one framework-independent embed, a
hosted alternative, and a responsive FR/EN inbox. Keep existing project links
working. Start with offline submission and read-only cached inbox content
where authorized. Offline team mutations need conflict rules and are not
part of the first release.

**Not required for the first demo:** native SDKs, new provider integrations,
voting, AI classification, billing or a form builder. Existing provider
sync, privacy requests and recovery workflows cannot silently disappear at
production cutover. Inventory actual usage before deciding what to port.

## Success

Ask a developer unfamiliar with Floop to install the widget without building
a form. Have a reporter submit from a phone with a network interruption.
The maintainer should receive one actionable report, and the reporter should
find the answer without an account. Record time, assistance and failures,
not just completed sessions. See the [acceptance criteria](SPEC.md).
