# Contributing

1. Read root and nearest scoped `AGENTS.md`, then route the task through `.agents/README.md`.
2. Confirm Definition of Ready; record significant decisions as proposed ADRs.
3. Preserve existing changes and keep work focused. Use feature/fix/docs/test/refactor-style commit subjects when a Git repository is configured.
4. Implement within module boundaries; do not add dependencies without purpose, compatibility, license, and lock strategy.
5. Run `.agents/scripts/run-quality-gates.sh` and relevant tests. Report unavailable checks instead of implying they passed.
6. Apply code review and Definition of Done; retain durable reports under `docs/` and transient evidence in CI or `artifacts/`.

Do not commit secrets, dependency directories, build caches, or distributions. Do not commit, push, tag, publish, deploy, or submit externally without authorization. Architecture changes require an ADR. The repository license is unresolved, so contributions require owner guidance before external redistribution.

