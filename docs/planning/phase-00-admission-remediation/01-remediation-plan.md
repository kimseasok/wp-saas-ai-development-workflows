# Phase 00R remediation plan

The starting point is `main` at `b2fe2f78355382b132cf34f53b42c9481537e674` with existing Phase 00 and Phase 01 overlays. The latest independent admission review recorded 25 passing criteria out of 26, seven passing gates, and three findings. This task corrects those findings and prepares a separate re-verification. [Independent findings](../../qa/phase-00-admission-verification/06-findings-reconciliation.md)

| Finding | Reproduced cause | Corrective work and developer acceptance |
|---|---|---|
| P00V-01 · P1 | Baseline runner unconditionally says configured PHP and JavaScript check groups were never introduced. | Separate configuration, executable availability and execution. Keep three baseline checks and send product checks to `make verify`. Exercise present, absent, deferred, container, passed, failed and blocked cases. |
| P00V-03 · P2 | Feature workflow groups test, review and QA activity too broadly. Theme workflow lacks a demo decision. | Sequence test design, developer checks, code review and QA. Require demo preparation and candidate verification when applicable or justified `NOT_APPLICABLE`. Walk the feature and theme routes against the existing roles and gates. |
| P00V-02 · P3 | Current context retains a statement that historical QA and CI decisions are absent. | Link the historical audit, current developer evidence and pending independent review separately. Record the GitHub Actions decision and hosted execution status. Verify references and the historical audit fingerprint. |

The runner is part of the Phase 01 unified verification path. Run its regressions against the faulty and corrected versions, then run a complete `make verify` in a disposable project. Preserve the existing worktree overlays and reports. The handoff owns no independent admission authority.
