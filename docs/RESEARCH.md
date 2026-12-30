# Engineering investigation

Source review at [e57077e](https://github.com/Y4NN777/floop/tree/e57077ef4e3875f9a66b74b53b14d9d07e8c6643).

## Decisions from the existing code

| Observation | Decision | Check |
| --- | --- | --- |
| The v1 suggestion and review types require additional fields. | Preserve the v1 parser and add single-message v2 intake. | Replay an old draft and submit each new category. |
| Offline intake uses a slug and reads the scoped queue. | Use stable project IDs, indexed selection and seven-day retention. | Rename a project, switch accounts and simulate expiry. |
| Session and notification adapters depend on Appwrite. | Use Better Auth and event streams with cursor refresh. | Revoke membership during reconnect. |
| Release and recovery jobs span multiple providers. | Rehearse migration before switching traffic. | Compare restored files, records, permissions, jobs and deletion history. |

## Validated product decisions carried forward

The pre-refactor product requirements validated 21 decisions (PD-001 to
PD-021) with the evidence indexed in [progress](../PROGRESS.md). Floop keeps
them unless this table says otherwise.

| Decision area | Status in Floop |
| --- | --- |
| Workspace isolation, project slugs with redirects, fixed maintainer roles | Unchanged. |
| Accountless retrieval, conversation, lifecycle history and reopening | Unchanged. |
| Reporter-visible messages separate from internal notes | Unchanged. |
| Structured `bug`, `suggestion`, `review` types with required fields | Evolves: the v2 widget accepts one message for any category; the v1 structured parser is preserved for existing data and clients. |
| Intentional context only; no hidden fingerprinting or surveillance | Unchanged. |
| Attachment policy (types, 10 MB, five per submission, content validation) | Unchanged for the hosted flow; the v2 widget stages one optional image. |
| In-product and email notifications | Unchanged. |
| Anonymization, soft deletion, 30-day purge, audited restoration | Unchanged. |
| Abuse rate limits with HTTP 429 | Unchanged. |
| Exceptional access: independent approval, one hour, audited | Unchanged. |
| Daily backups, 30-day retention, RPO 24 h, RTO 4 h | Unchanged as objectives; the implementation moves to PostgreSQL and R2. |
| GitHub/GitLab.com optional connections with consent before public publication | Unchanged. Frappe Helpdesk is added in release 2 as a support-desk integration, not a replacement. |
| Explicit non-goals: no identity provider, no community voting, no autonomous AI actions, no unconsented publication, no reading of undisclosed client data | Unchanged. Release 3 assistance produces reviewed drafts only. |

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
