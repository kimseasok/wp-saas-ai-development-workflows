# Prior and current findings

| Prior finding | Status for this verification | Evidence and disposition |
|---|---|---|
| GOV-001 | CLOSED_VERIFIED | The 98-path original tree resolves, the separately requested Phase 00 reports are present, maintained paths and links pass, and the `dist/.gitkeep` marker is tracked. |
| DOC-001 | CLOSED_VERIFIED | The original unsupported claims of closure from missing reports are absent. New evidence now exists, and the inverse stale context statement is tracked separately below. |
| DOC-002 | CLOSED_VERIFIED | Core architecture and test descriptions identify the implemented starter and distinguish future products. |
| GOV-002 | CLOSED_VERIFIED | The governance index and feature/framework workflows require actual owner decisions and independent results where applicable. Role assignment grants no approval. |
| VAL-001 | CLOSED_VERIFIED | Fresh validator tests exercise broken and duplicate heading anchors and positive local-link cases. |
| GATE-001 | CLOSED_VERIFIED | The original Node-manifest and WordPress-environment detection works. A recurrence of inaccurate skip reasons for different tools is tracked as P00V-01. |
| P00-DOC-01 | CLOSED_VERIFIED | The stashed preparer finding about obsolete test-architecture claims has been overtaken by the current testing architecture, which documents the Phase 01R harness and evidence. |
| AUD-P01-001 | OPEN | No valid historical admission was located. A non-passing Phase 00V decision leaves this item open. |

## Current findings

| ID | Severity | Evidence and impact | Closure check |
|---|---|---|---|
| P00V-01, recurrence of GATE-001 | P1, mandatory validation gate | `.agents/scripts/run-quality-gates.sh` lines 61–62 print `toolchain not introduced` for groups that include installed PHPUnit, PHPStan, PHPCS, WPCS, ESLint, Stylelint and Playwright. The baseline is intentionally narrower than `make verify`, but the skip reasons misstate availability and conflict with original Phase 00 §17. Direct executable version checks and the separate verifier are in `toolchain-status.log`. | Preserve the baseline runner's scope and output categories. Report configured tools as outside that runner, with the correct entry point. Add a regression that distinguishes configured checks from absent tools and rerun governance validation. |
| P00V-02 | P3, context freshness | The dated current-state page still says independent candidate evidence and a CI decision are absent from the checkout. Phase 01 audit reports and ADR-0012 are present. Source verification remains possible through the QA index and current source. | Refresh the context and distinguish the historical audit candidate, the Phase 01R developer candidate, and unexecuted hosted CI. |
| P00V-03 | P2, required workflow coverage | `develop-feature.md` lines 14–22 lack explicit pre-implementation test design and a sequenced code review and QA handoff. `create-theme.md` lines 11–19 omit demo-content preparation or disposition. Original §12 defines these stages. | State required stages or link an explicit sequenced handoff. Cover demo preparation where in scope and record its disposition otherwise. Re-run both routing walkthroughs. |

The audit reports these gaps without editing the original source or governance files. [Fresh executions](05-validation-results.md) and [governance index](../../../.agents/README.md)
