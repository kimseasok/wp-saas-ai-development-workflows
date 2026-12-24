# ADR-0012 · Phase 01 remediation tooling

Date 2026-12-24. Adopted for development and verification within the Phase 01R scope. The repository maintainer selected GitHub Actions during remediation. Independent Phase 00 admission remains pending.

Use the pinned WordPress runtime in [ADR-0011](0011-phase-01-starter-baseline.md) and a separate host toolchain for PHP and JavaScript verification. PHPUnit 12 is compatible with PHP 8.3 and newer. Composer locks PHPUnit, WordPress Coding Standards, PHPStan and WordPress and WP-CLI stubs. Node 22.21.1 and pnpm 10.34.7 run the workspace and pinned Playwright Chromium. The previous validator npm lock remains available for standalone validator use.

Provision long-running WordPress, MariaDB and Mailpit explicitly and invoke WP-CLI as a helper. Use a fixed development project and a fresh generated project, credentials and volumes for each runtime test. Verify the mounts before test writes and clean only the generated project on exit.

The alternative of sharing the developer database would reduce startup time but would allow test changes to escape their fixture scope. Separate long-running test containers would add maintenance overhead. The chosen model reuses pinned definitions and creates clean state per run. The starter ZIP remains independent from Composer, Node, Mailpit and the test environment.

GitHub Actions invokes the same `make verify` as local development. A local pass can verify the command path. GitHub-hosted execution requires evidence from an actual run.
