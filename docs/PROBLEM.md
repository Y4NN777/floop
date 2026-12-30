# Floop — product brief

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
