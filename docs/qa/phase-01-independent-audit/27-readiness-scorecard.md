# Readiness scorecard

The weighted verified readiness score is **44.30%**. Each domain below lists its verification cases. For each domain, credit equals its weight multiplied by its passed-case fraction. Blocked, failed, and unexecuted cases receive zero credit. No domain weight was redistributed. These domain cases include audit controls alongside product acceptance, so their denominator differs from the 48-case traceability matrix.

| Domain | Weight | Passed | Failed | Blocked | Not executed | Weighted points | Cases |
|---|---:|---:|---:|---:|---:|---:|---|
| Governance and architectural integrity | 8% | 1 | 0 | 1 | 0 | 4.00 | Structure and boundaries pass. Independent admission is blocked. |
| Runtime and dependency compatibility | 7% | 2 | 0 | 2 | 0 | 3.50 | Pinned service and Node runtime checks pass. Required PHP and browser/workspace matrices are blocked. |
| Docker Compose infrastructure | 10% | 2 | 1 | 0 | 0 | 6.67 | Config and baseline startup pass. Required service topology fails. |
| Configuration and environment safety | 5% | 2 | 1 | 0 | 0 | 3.33 | Loopback and secret exclusion pass. The required example configuration fails. |
| WordPress provisioning | 10% | 1 | 2 | 0 | 0 | 3.33 | Fresh install passes. Initialization and required fixtures fail. |
| Persistence and test isolation | 10% | 2 | 1 | 0 | 0 | 6.67 | Restart and audit-owned project isolation pass. Repository test isolation fails. |
| Starter theme and template rendering | 10% | 4 | 2 | 0 | 1 | 5.71 | Detection, metadata, activation, and block theme pass. Schema check unexecuted. Template and part coverage fail. |
| Gutenberg and Site Editor | 10% | 1 | 0 | 0 | 3 | 2.50 | Pattern registration passes. Inserter, Site Editor and customization unexecuted. |
| Responsive behavior and accessibility | 5% | 1 | 0 | 0 | 1 | 2.50 | The one-route browser overflow check passed. The accessibility baseline was unexecuted. |
| Automated testing | 10% | 2 | 0 | 4 | 0 | 3.33 | Python and Node suites pass. Required PHP, integration, Playwright and repeatable lifecycle blocked. |
| Quality gates and CI | 7% | 1 | 1 | 2 | 0 | 1.75 | Baseline gate passes. Specialist tooling and unified gate blocked. CI configuration fails. |
| Developer experience and documentation | 3% | 1 | 2 | 0 | 0 | 1.00 | Limitations documented. Setup guide and command surface fail. |
| Phase 02 readiness | 5% | 0 | 0 | 1 | 0 | 0.00 | Mandatory prerequisites remain blocked. |

| Acceptance metric | Result |
|---|---:|
| Applicable and mandatory criteria | 48 |
| Passed | 15 |
| Failed | 15 |
| Blocked | 12 |
| Not executed | 6 |
| Not applicable | 0 |
| Execution coverage, including static verification | 30/48 (62.50%) |
| Verified acceptance pass rate | 15/48 (31.25%) |
| Mandatory acceptance completion | 15/48 (31.25%) |

Automated execution is reported separately. Python passed 20 tests, Node passed 10 tests, and the existing live WordPress smoke script passed twice. See [acceptance case evidence](02-requirements-traceability.md).
