# Phase 02 Theme Core verification

**Independent decision on 2026-12-24 · Phase 02 accepted for the initial Theme Core scope.** `/root/independent_admission` cleared the code review and verified all five Phase 02 criteria and all 48 Phase 01 regression criteria. The subject was GitHub commit `acf6be35f65da9b8a8be269487f2816bdb99ec8f`, tree `c0b829ea33b20e412eccf736b0ccbec04e00f197`. The maintainer accepted ADR-0013, authorized implementation, and authorized publication of the reviewed 19-file source change. [Accepted contract](../adr/0013-theme-core-setup-contract.md) · [Phase 02 plan](../planning/phase-02-theme-core.md)

## Candidate identity and results

The reviewed source delta is relative to `8260c4c5f17111d3045efc59e85b4a1f1aa20c64`. The source-delta manifest SHA-256 is `2bcafb47c6a9a7bd62d62b5f4c64a61f52ee33807b7be097663cb8ed59febc4d`. The candidates are internal starter version `0.1.0` on WordPress 7.2, PHP 8.5, and MariaDB 10.11. All build and runtime checks distinguish the candidate by digest.

| Configuration | Archive SHA-256 |
|---|---|
| `starter.json` | `6d180026da92bb2702c07f7adddc9aeba457cf8828197f6c4d5702eb425987b7` |
| `starter-warm.json` | `38d82cea1c4cf8c50e11111ca837288b75be1ffd5713964b12f5e47c7b47df57` |

Local logs and archives are under `artifacts/phase-02-theme-core/`.

| Phase 02 criterion | Result and evidence |
|---|---|
| P02-AC-01 · Native setup | `PASSED`. PHPUnit confirmed the repeat-call registration arguments. The installed bootstrap dispatched the existing callback once at priority `10` after two registrations through WordPress's hook implementation. Live integration confirmed active native block styles. See `verify-1.log` and `independent-stock.log`. |
| P02-AC-02 · Deterministic standalone bundle | `PASSED`. Both variants rebuilt twice to identical bytes for each input. All 18 members outside setup were identical to the matching Phase 01 ZIP. The reviewer checked the packaged PHP, generated namespace, and exact installed entry point. Both variants passed the WordPress 7.2 schema for `theme.json` and the alternate style. See `archive-regression.log`, `independent-archive-regression.log`, and `wordpress-theme-schema.log`. |
| P02-AC-03 · Failure behavior | `PASSED`. Unit tests verified missing and unreadable setup source, zero or multiple namespace matches, existing target refusal, and missing or empty setup entries in the finished ZIP. The reviewer verified that an incorrect expected checksum exits before Docker startup. See `verify-1.log` and `independent-schema-negative.log`. |
| P02-AC-04 · Exact ZIP installation | `PASSED`. The reviewer checked the default SHA-256 before activation in `wptf-test-fafd6ln4`, verified the owned WordPress volume with no repository or test-plugin mounts, and ran the live WordPress and browser suites. All 10 browser tests passed. The run removed its containers, volumes, and network. See `independent-stock.log`. |
| P02-AC-05 · Regression and retained evidence | `PASSED`. The developer and independent `make verify` runs exited 0. Both passed 28 Python tests, 12 Node tests, two PHPUnit tests and all 10 browser tests. Fresh locked `make setup` passed on the staged publication source. The reviewer verified the hosted job and retained artifact. See `verify-1.log`, `independent-make-verify.log`, `setup-reviewed-source.log`, and the hosted evidence below. |

The first developer stock test detected incorrect home and blog fixture routing. The harness now sets the existing managed-site marker before seeding. The retry passed all 10 browser tests against the same ZIP. See `stock-developer.log`, `stock-developer-retry.log`, and `developer-cleanup.log`.

## Phase 01 regression trace

The original acceptance IDs remain the reference for these regression outcomes. The reviewer recorded 48 `PASSED`, with zero `FAILED`, `BLOCKED`, `NOT_EXECUTED` or `NOT_APPLICABLE` in this matrix. [Phase 01 acceptance matrix](phase-01-remediation/07-acceptance-comparison.md)

| Original IDs | Candidate evidence |
|---|---|
| P01-ENV-001–007 | Documented private environment and loopback selection, Compose validation, healthy services, WP-CLI, and fresh WordPress installation in both full verifier runs. Stock verification also installed WordPress on a fresh database. |
| P01-ENV-008–012 | Repeated initialization and seed, fixture preservation across restart, credential-indicator baseline, project ownership checks, and cleanup evidence. |
| P01-THM-001–004 | Recognized and activated the digest-verified ZIP with the expected slug, text domain and version. |
| P01-THM-005–008 | Verified the WordPress 7.2 schemas for both ZIPs, native templates and parts, and pattern registration. |
| P01-THM-009–014 | Verified native pattern publishing and reload, Site Editor, persistent Global Styles, eight frontend routes at both viewport sizes, absence of active plugins on stock WordPress, and the existing uncaught error checks. |
| P01-TOOL-001–007 | Fresh locked setup, documented targets, Composer platform requirements, pnpm frozen lockfile, coding standards and PHPStan in the full verifier. |
| P01-TOOL-008 and P01-TEST-005 | A malformed Bash fixture in a disposable checkout caused `make verify` to exit 2 before Docker startup. The first stock fixture failure also propagated and retained browser evidence. See `required-check-negative.log` and `stock-developer.log`. |
| P01-TEST-001–004 | PHPUnit, live WordPress and Playwright passed. Repeated fixture creation preserved one fixture per slug. The real WordPress hook test confirmed single dispatch after repeat registration. |
| P01-TEST-006–008 | Retained logs, ZIPs, JUnit and screenshots. Developer, independent and hosted runs used separately owned Compose projects and cleaned up. A second local full verification succeeded without a reset. |
| P01-DOC-001–006 | Checked setup and environment documentation, command coverage, the implementation against ADR-0013, hosted status and verification evidence, and documented limitations. |

## Hosted evidence

GitHub Actions run `51564834039`, job `159368703955`, passed on `acf6be35f65da9b8a8be269487f2816bdb99ec8f`. Its verifier built and installed the same default SHA-256 as the stock test. It passed all 10 browser tests and removed its disposable project. Artifact `17758892496` contained the verifier log, JUnit, and desktop and mobile screenshots. The download matched GitHub's SHA-256 `1278def6188216d845c0331aaff01230cb062160bbe45ca49b68f008f90851e0`. The JUnit report recorded zero failures, errors or skips. [Passing GitHub Actions run](https://github.com/kimseasok/wp-saas-ai-development-workflows/actions/runs/51564834039)

The reviewer independently confirmed the hosted evidence and project cleanup in `independent-hosted-evidence.log` and `independent-cleanup-source.log`. The Phase 01 two-heading observation remains non-blocking. This decision covers internal engineering acceptance. Commercial distribution and marketplace approval are separate decisions. The author checked the scope, traceability, status wording and evidence links for DOC-007 readability.
