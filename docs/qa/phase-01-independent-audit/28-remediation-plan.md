# Remediation plan

| Sequence | Owner | Work and exit evidence |
|---|---|---|
| R01 | Maintainer and independent reviewer | Resolve the Phase 00 entry decision against an identified revision and record any conditions. |
| R02 | DevOps and WordPress engineers | Implement repeatable initialization, fixtures, guarded cleanup, and test isolation. Retest against two fresh scopes and confirm development data is untouched. |
| R03 | WordPress engineer and QA | Complete native template and pattern scope. Independently install the exact ZIP and verify frontend, editor, saved customizations, responsive behavior and accessibility. |
| R04 | Tooling engineer and QA | Add locked workspaces and executable PHP, WordPress integration and Playwright suites, then prove repeatability and failure propagation through the unified command. |
| R05 | Maintainer and CI owner | Select the CI environment. Run locked jobs and retain sanitized evidence, including failed job artifacts. |
| R06 | Documentation owner | Correct WP-CLI examples and run the documented fresh-clone walkthrough. |

See [finding-level closure checks](26-findings-register.md). Retest changed code and the exact package before repeating the [readiness scorecard](27-readiness-scorecard.md).
