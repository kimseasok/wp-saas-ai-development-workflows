# Finding reconciliation

Baseline `b2fe2f7` with pre-existing documentation changes. The historical audit recorded 15 passed, 15 failed, 12 blocked, and 6 unexecuted cases across 48 requirements, with 44.30% weighted readiness and five P1 and one P2 findings. Production inputs matched the audited revision when remediation began. [Historical scorecard](../../qa/phase-01-independent-audit/27-readiness-scorecard.md)

| Finding | Original gap and current cause | Status at discovery | Closure evidence |
|---|---|---|---|
| AUD-P01-001 · P1 | Independent admission was expected. The archived handoff says the decision was pending, and the final report is absent from available refs. | BLOCKED | Independent verdict for identified inputs and any conditions. |
| AUD-P01-002 · P1 | The tools profile starts the CLI helper in an untargeted `up`. The documented workflow requires manual setup and lacks repository-owned test isolation. | CONFIRMED | Named service startup, repeated provisioning, separate databases, and ownership-limited cleanup. |
| AUD-P01-003 · P1 | ZIP contains index, header and one pattern. The editor capture occurred after shell mounting without a usable-canvas assertion. | CONFIRMED | Required native files, visible template editing, save and reload, matching frontend and native pattern insertion. |
| AUD-P01-004 · P1 | Existing Python and Node suites and live smoke cover the narrow starter. Workspace locks, test harnesses and unified tooling are absent. | CONFIRMED | Locked setup runs real PHP, WordPress and browser assertions, and propagates failed checks. |
| AUD-P01-005 · P1 | No CI definition or remote was present. The maintainer selected GitHub Actions for remediation. | CONFIRMED | Provider workflow invokes equivalent local commands and retains diagnostic evidence. |
| AUD-P01-006 · P2 | Compose replaces the CLI image default command when bare subcommands are passed. The guide lacked explicit `wp`. | CONFIRMED | Reproduce the documented wrapper and command paths on a clean site. |

Finding dependencies and verification methods are mapped in the [remediation plan](02-remediation-plan.md). Closure remains the independent reviewer's decision.
