# Remediation plan

The Phase 01R brief authorizes separate corrective implementation while independent Phase 00 admission remains pending. The six original audit IDs and the 48 acceptance IDs remain in force. [Original traceability](../../qa/phase-01-independent-audit/02-requirements-traceability.md)

| Batch | Findings | Corrective scope | Dependencies and verification |
|---|---|---|---|
| R01 | AUD-P01-001 | Prepare independent admission handoff. | Maintainer and reviewer must provide a verified decision. |
| R02–R03 | AUD-P01-002, AUD-P01-006 | Explicit Compose startup services, idempotent provisioning and fixtures, isolated disposable test projects. | Run configuration, fresh startup, repeat init and seed, restart, isolation, and scoped cleanup checks for ENV-001–012. |
| R04 | AUD-P01-003 | Product-owned native templates, footer, style variation and patterns. Verify editor readiness at visible controls. | R02–R03. Exercise exact ZIP, routes and native style and pattern editing for THM-001–014. |
| R05 | AUD-P01-004 | Lock PHP and JavaScript development dependencies. Add PHPUnit, live WordPress integration and Playwright cases. | R02–R04. Run two clean test projects and keep Python and Node regressions. Track TOOL and TEST criteria. |
| R06 | AUD-P01-004, AUD-P01-005, AUD-P01-006 | Add required quality tools and provider-neutral commands. Wire GitHub Actions to those commands and update developer guides. | R05. Verify a nonzero test failure, static checks, lock validation and local CI equivalence. Record remote execution separately. |
| R07 | All six | Compare the original 48 statuses with observed developer evidence and prepare independent re-verification. | Preserve historical reports and record any remaining blockers. |
