# Audit plan

Review the explicit Phase 01 brief against the current repository and the narrower [ADR-0011 starter decision](../../adr/0011-phase-01-starter-baseline.md). Compare repository state before and after. Build a fresh ZIP from two identical inputs and a second configuration, verify its digest, then exercise installation and restart in a uniquely named Compose project. Run available source suites and compare each required workflow and harness to its actual entry point.

The independent verdict requires evidence for every mandatory gate. The audit continues with runnable checks when a missing feature or approval blocks another check. [Case methods](04-audit-test-cases.md) and [status definitions](../../../.agents/rules/testing-standards.md)

| Audit domains | Gates | Preconditions and expected evidence |
|---|---|---|
| AUD-01 governance, AUD-02 boundaries | G01, G10 | Identified source and retained decision history. Verify authorized entry and standalone module directions. |
| AUD-03 versions, AUD-04 Compose, AUD-05 configuration | G02 | Pinned images and fresh project scope. Verify config parsing, runtime versions, health and network bindings. Check locked toolchain setup where present. |
| AUD-06 provisioning, AUD-07 persistence and isolation | G03, G04 | Empty audit-owned storage and generated credentials. Verify fresh initialization, stable fixtures, restart persistence and cleanup within scope. |
| AUD-08 theme structure, AUD-09 rendering, AUD-10 editor, AUD-11 responsive and accessibility | G05, G06 | Digest-identified ZIP and disposable WordPress. Check native recognition, template and pattern behavior, browser rendering and saved customization. Record gaps where a journey or full matrix cannot run. |
| AUD-12 PHP, AUD-13 integration, AUD-14 browser testing | G07 | Actual repository runners and fixtures. Execute available suites and record missing test entry points. |
| AUD-15 quality, AUD-16 CI, AUD-17 distribution | G08, G05 | Executable checks and candidate. Verify failure propagation, CI definition and archive reproducibility. |
| AUD-18 developer experience, AUD-19 Phase 02 architecture | G09, G10 | Developer instructions and observed results. Walk through existing entry points, record discrepancies and identify the evidence required before Theme Core extraction. |
