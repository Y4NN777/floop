# Engineering investigation

Source review at [e57077e](https://github.com/Y4NN777/floop/tree/e57077ef4e3875f9a66b74b53b14d9d07e8c6643).
Observations below are not runtime evidence or requirements.

| Observation | Consequence | Experiment before committing to the detail |
| --- | --- | --- |
| `packages/domain/src/feedback.ts` requires a rationale for suggestions. The supplied popup has one text box. | The widget cannot simply forward one string for every type. | Compare a conditional reason field with a versioned single-message submission; measure abandonment and usefulness to maintainers. |
| `apps/web/src/OfflineIntake.ts` scopes public drafts by environment and slug and queues a command with a digest. | A renamed project or shared device can complicate replay. | Reload with an image, rename the project, change user and retry. Verify bytes and ownership independently. |
| `apps/web/src/AdministrationSession.ts` creates Appwrite JWTs. The web client also has a notification invalidation adapter. | Replacing storage alone does not remove the backend dependency. | Test sign-in, session expiry, revocation and missed events against a disposable project. |
| The delivery scripts include production release, recovery and provider checks. | A passing local intake demo is insufficient to retire the old deployment. | Inventory active jobs, rehearse a restore and compare outcomes before cutover. |

## Decision record

- **Direction:** reuse TypeScript behavior, build an independent widget and
  move off Appwrite. A complete rewrite discards working policies and tests.
- **Proposed:** Hono on Node, Drizzle/PostgreSQL, Better Auth and private
  S3-compatible storage. Confirm session migration and operational cost.
- **Open:** initial bundle budget, safe draft retention on shared devices,
  and the form contract. Compare the current hosted flow under the same
  conditions; a framework change alone establishes no performance benefit.

## Product comparison

Public product materials reviewed 2026-12-30. These describe advertised
capabilities. We have not tested the products or established exclusivity.

| Source | What it documents | Implication for Floop |
| --- | --- | --- |
| [Frappe Helpdesk](https://github.com/frappe/helpdesk#key-features) | Agent and customer portals, SLAs, assignment rules, knowledge base and saved replies. | Keep service operations in the help desk. Check the actual deployment and permissions before proposing an API contract. |
| [Sentry Feedback](https://docs.sentry.io/product/feedback/) | In-app reports can include screenshots and associated replay. | Test whether the developer gets enough context to act, beyond a screenshot. |
| [Userback widget](https://userback.io/feature/feedback-widget/) and [MCP](https://userback.io/feature/mcp-integration/) | Visual reporting and access to feedback from AI assistants. | A widget and an AI connector alone give teams little reason to switch. |
| [Canny Changelog](https://canny.io/features/product-changelog) | Subscribers can receive updates when a team publishes a change. | Measure whether asking about the actual outcome reveals unresolved cases beyond release announcements. |

The open question is whether a team can cheaply verify outcomes across
private reports, versions and its existing tools. Compare against its best
existing setup, including templates or a simple help desk automation.

## Field experiment

1. **Recruit.** Invite five maintainers through existing client relationships
   and Frappe implementer communities. Ask each to show the last repeated
   bug from initial contact to release, using redacted examples. Record how
   they knew who was affected, who retried and what remained unresolved.
2. **Check the need.** If fewer than two teams can show a missed follow-up
   or expensive manual reconciliation, revisit the audience before building.
   Ask teams with working automations to demonstrate them.
3. **Run a manual pilot.** With two willing teams, use their normal ticket
   tools. Link related reports to a release manually. Have support invite
   eligible reporters to retry via their existing private channel. Compare
   with a similar recent release. Record staff minutes per report, eligible
   reporters, replies, confirmed fixes, persistent issues and unknowns.
4. **Decide.** Continue if both teams voluntarily repeat on a second release
   and can show a missed failure found or less follow-up work. Ask who would
   pay for continued use. If existing tools perform equally well, narrow the
   problem or stop the connector. A small pilot informs the next experiment,
   not a market-size estimate.

These are proposed decision thresholds. No interviews, outreach, connector
test or pilot results have been recorded.

## Documentation precedents

[Bridge](https://github.com/Y4NN777/7orchbridge) separates domain views from
software architecture. [Tak](https://github.com/Y4NN777/tak) separates work
remaining from progress. [Orchestrator](https://github.com/Y4NN777/7codagents-orch)
separates investigation from normative requirements and observed results.
