# Independent re-verification handoff

Review the Phase 00R working tree based on `b2fe2f78355382b132cf34f53b42c9481537e674` and its captured source manifest at `artifacts/phase-00-admission-remediation/source-final.sha256`. A separate reviewer should rerun G04 and G06 and confirm the context correction. The previous independent verdict and the Phase 01 admission finding remain historical and open respectively. [Original verdict](../phase-00-admission-verification/08-final-admission-verdict.md)

1. Walk the feature lifecycle from planning through QA, including a code-review rejection and a blocked criterion. Confirm test design precedes implementation. Walk the theme route with and without required demo content.
2. Run `bash .agents/scripts/validate-structure.sh`, `bash .agents/scripts/run-quality-gates.sh` and `python3 -B -m unittest discover -s tests/unit -p 'test_*.py'`. Verify that installed tools are described accurately, the baseline does not execute product suites, and mandatory failures and unavailable baseline prerequisites remain nonzero.
3. Review the exact Phase 01 regression results with `scripts/quality/verify.sh` and the test project scope. If repeating `make verify`, use the established disposable runtime path. Do not target a pre-existing development project.
4. Reconcile the three original findings and issue the new independent Phase 00 decision. If and only if admission passes, evaluate `AUD-P01-001` through the separate Phase 01 re-verification. Phase 02 requires its own authorization and readiness assessment.

[Remediation completion report](../../planning/phase-00-admission-remediation/03-completion-report.md) and [validation results](02-validation-regression-results.md)
