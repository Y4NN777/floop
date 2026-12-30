# Engineering investigation

Source review at [e57077e](https://github.com/Y4NN777/floop/tree/e57077ef4e3875f9a66b74b53b14d9d07e8c6643).

## Decisions from the existing code

| Observation | Decision | Check |
| --- | --- | --- |
| The v1 suggestion and review types require additional fields. | Preserve the v1 parser and add single-message v2 intake. | Replay an old draft and submit each new category. |
| Offline intake uses a slug and reads the scoped queue. | Use stable project IDs, indexed selection and seven-day retention. | Rename a project, switch accounts and simulate expiry. |
| Session and notification adapters depend on Appwrite. | Use Better Auth and event streams with cursor refresh. | Revoke membership during reconnect. |
| Release and recovery jobs span multiple providers. | Rehearse migration before switching traffic. | Compare restored files, records, permissions, jobs and deletion history. |

## Product comparison

Public product materials reviewed 2026-12-30. The comparison uses each vendor’s published capabilities.

| Source | What it documents | Implication for Floop |
| --- | --- | --- |
| [Frappe Helpdesk](https://github.com/frappe/helpdesk#key-features) | Agent and customer portals, SLAs, assignment rules, knowledge base and saved replies. | Keep service operations in the help desk. Verify connector permissions during setup. |
| [Sentry Feedback](https://docs.sentry.io/product/feedback/) | In-app reports can include screenshots and associated replay. | Test whether the developer gets enough context to act, beyond a screenshot. |
| [Userback widget](https://userback.io/feature/feedback-widget/) and [MCP](https://userback.io/feature/mcp-integration/) | Visual reporting and access to feedback from AI assistants. | Tie suggestions to evidence and keep approval with the maintainer. |
| [Canny Changelog](https://canny.io/features/product-changelog) | Subscribers can receive updates when a team publishes a change. | Measure whether asking about the actual outcome reveals unresolved cases beyond release announcements. |

## Field experiment

Use the [project contexts](PROBLEM.md#who-uses-floop) to select a task
that fits the participant’s own project. Record the entry point, time to
first report and any step that required help.

- For a student demo, watch a tester submit from a phone and retrieve the reply.
- For a freelance review, check that the client can return to the correct
  preview discussion while another client’s project stays private.
- For a startup deployment, follow a report through a retry on the next build.
- For a small business, observe the handoff from the person reading the
  inbox to the person replying. Check that internal notes stay private.
- For a tech company using Frappe, trace a linked ticket through a staged
  rollout and reconcile the response against the original ticket in release 2.

Evaluate each task against its own [success measure](PROBLEM.md#adoption-and-success).
Record the point of abandonment and the participant’s explanation.

## Documentation precedents

[Bridge](https://github.com/Y4NN777/7orchbridge) separates domain views from
software architecture. [Tak](https://github.com/Y4NN777/tak) separates work
remaining from progress. [Orchestrator](https://github.com/Y4NN777/7codagents-orch)
separates investigation from normative requirements and observed results.
