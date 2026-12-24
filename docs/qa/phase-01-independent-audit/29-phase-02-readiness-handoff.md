# Phase 02 readiness handoff

**BLOCKED.** The maintainer owns the Phase 00 admission decision. Phase 01 owners must close the environment, starter, testing, and CI findings before independent re-verification.

Supply the approved scope and evidence for the entry gate, the exact candidate hash, an isolated environment and test fixture contract, and results for the 48 Phase 01 criteria. The independent reviewer must repeat the affected checks, confirm the mandatory gates, and record a new verdict.

The verified reference is WordPress 7.2, PHP 8.5.14, MariaDB 10.11.20, and WP-CLI 3.0.1. Reproduce with `docker compose` using a unique project, validated private inputs, and explicit `db wordpress` startup targets. Run WP-CLI with `run --rm -T cli wp`, and preserve the exact ZIP checksum through installation. The repository's reusable source checks are `python3 -B -m unittest discover -s tests/unit -p 'test_*.py'`, `node --test tests/unit/starter-config.test.mjs`, and `.agents/scripts/run-quality-gates.sh`.

The current archive and package boundary can inform Phase 02 design after authorization. Extract theme setup behind the existing bundled PHP boundary. Keep configuration validation in build tooling and retain runtime checks for hook registration, plugin-independent rendering, and the generated artifact's independence. Put persistent functionality in a companion plugin under an explicit contract. Prove these outcomes before expanding Theme Core ownership. [Architecture assessment](25-phase-02-architecture-readiness.md) and [remediation plan](28-remediation-plan.md)
