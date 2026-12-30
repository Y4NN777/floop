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

## Documentation precedents

[Bridge](https://github.com/Y4NN777/7orchbridge) separates domain views from
software architecture. [Tak](https://github.com/Y4NN777/tak) separates work
remaining from progress. [Orchestrator](https://github.com/Y4NN777/7codagents-orch)
separates investigation from normative requirements and observed results.
