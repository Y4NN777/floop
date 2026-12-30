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

1. Invite five maintainers through agency contacts and Frappe implementers.
   Trace a recent repeated bug from intake to release using redacted examples.
2. Select two agencies with recurring reports and two upcoming releases.
   Record staff time per report and persistent failures found through their
   current support process, including existing automation.
3. Walk through the workflow manually, then use isolated Floop projects for
   the pilot. Count unique delivered requests and all four outcomes per release.
4. Apply the [adoption rule](PROBLEM.md#adoption-and-success). Review each
   onboarding drop with the agency lead and record a concrete improvement.

## Documentation precedents

[Bridge](https://github.com/Y4NN777/7orchbridge) separates domain views from
software architecture. [Tak](https://github.com/Y4NN777/tak) separates work
remaining from progress. [Orchestrator](https://github.com/Y4NN777/7codagents-orch)
separates investigation from normative requirements and observed results.
