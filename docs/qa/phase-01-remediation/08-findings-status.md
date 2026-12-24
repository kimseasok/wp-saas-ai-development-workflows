# Findings status

| Original ID | Developer status | Evidence for re-verification |
|---|---|---|
| AUD-P01-001 | BLOCKED | The missing Phase 00 admission verdict requires a separate reviewer. |
| AUD-P01-002 | READY_FOR_REVERIFICATION | Long-running development services, repeated provisioning, fixtures, restart and isolated cleanup exercised on a real site. |
| AUD-P01-003 | READY_FOR_REVERIFICATION | Native hierarchy, exact candidate activation, visible editor, saved Global Styles, route rendering and editable pattern verified. |
| AUD-P01-004 | READY_FOR_REVERIFICATION | Locked workspace installs and all required local test and quality stages executed. Initial negative outcomes propagated. |
| AUD-P01-005 | READY_FOR_REVERIFICATION | GitHub Actions is pinned, actionlint passed, and local equivalent executed. Hosted run evidence is pending. |
| AUD-P01-006 | READY_FOR_REVERIFICATION | Corrected WP-CLI call form and lifecycle use the commands exercised during isolated verification. |

Five original findings have corrective implementations and developer results. No original finding was already resolved, and no new issue remains open from the developer run. During remediation three new issues surfaced and were corrected: non-interactive prompt output contained a disposable secret, an ephemeral binding changed on restart, and the editor probe used incorrect API and locator assumptions. See the [implementation record](../../planning/phase-01-remediation/04-implementation-record.md) and [acceptance comparison](07-acceptance-comparison.md).
