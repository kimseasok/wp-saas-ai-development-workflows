# Implementation record

| Area | Changed behavior | Entry point |
|---|---|---|
| Local setup | Starts WordPress, MariaDB and Mailpit and provisions the starter and deterministic fixtures. | [Infrastructure guide](../../../infrastructure/README.md) |
| Test isolation | Uses a fresh project and volume names, verifies mounts before test writes, and checks fixture state across restart. | [Site wrapper](../../../scripts/dev/site.sh) |
| Starter | Adds the native template hierarchy, footer, patterns and a style variation to the standalone build. | [Starter composition](../../../themes/starter/composition.mjs) and [builder](../../../tools/builder/build-starter.mjs) |
| Tooling | Adds Composer and pnpm locks and runs PHPUnit, PHPStan, PHPCS, ESLint, Stylelint, live integration and Playwright. | [Test commands](../../../tests/README.md) |
| CI | Invokes the local verifier and retains browser test results. | [GitHub Actions](../../../.github/workflows/phase-01-verification.yml) |

The original independent audit remains the historical comparison. Remediation choices and trade-offs are recorded in [ADR-0012](../../adr/0012-phase-01-remediation-tooling.md).

The remediation added 43 files, including the root manifests and locks, CI workflow, three root test configurations and lint configs, local/test scripts, the starter composition and tests, ADR-0012, and the planning and QA evidence sets. It modified 10 existing files across the root, testing architecture, QA index, infrastructure, Theme Core setup documentation, starter guide, and build/package tools. This count excludes the pre-existing planning-index edit and previously untracked Phase 00 and Phase 01 reports.
