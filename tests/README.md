# Tests

From the repository root, run `make setup` to provision the checksum-pinned WordPress schema in `.cache/`, install locked Composer and pnpm dependencies, and install the Chromium build selected by Playwright. Docker Engine, Compose, OpenSSL, Python with PyYAML, Node 22.21.1, pnpm 10.34.7, and PHP 8.3 through 8.5 with PHPUnit's required extensions are used by the local workflow. If Chromium reports missing system libraries, install the dependencies described by Playwright or use a compatible installed Chrome with `WPTF_BROWSER_CHANNEL=chrome`.

| Command | Coverage and side effects |
|---|---|
| `make test-unit` | Python validator and packager tests, Node configuration and package composition tests, and the PHPUnit setup test. |
| `make test-integration` | Clean WordPress install, restart and fixture-preservation checks, and live WP-CLI assertions. |
| `make test-e2e` | Same disposable provisioning and Playwright frontend and editor tests. |
| `make test` | Unit suites followed by one disposable integration and browser run. |
| `make lint` and `make analyze` | Baseline checks, PHP syntax, WPCS, ESLint, CSS lint, archive checks, and PHPStan. |
| `make verify` | Validates and installs the locks, runs lint, analysis and unit checks, then runs both runtime layers. A failed command returns nonzero. |

Use the wrappers for runtime tests. They create and remove an isolated `wptf-test-*` project and publish only on loopback. JUnit and failure screenshots are written under ignored `artifacts/phase-01-remediation/`. GitHub Actions uses the same verifier. Review the [remediation evidence](../docs/qa/phase-01-remediation/README.md) for the latest recorded results.

For exact archive acceptance, run `bash tests/integration/verify-starter-zip.sh ZIP SHA256`. Set `WPTF_EXPECT_INTRO=0` for an archive built with an empty v1 pattern selection. To exercise an upgrade on the same isolated WordPress installation, append `BASELINE_ZIP BASELINE_SHA256`. For Phase 04, use the verified Phase 03 ZIP as the baseline. The upgrade fixture saves and verifies native Global Styles, preset-bearing and pattern-derived content, and template and part customizations before and after replacement. The acceptance suite also exercises the native inserter and saves and reopens template and part edits through the Site Editor. [Phase 04 evidence](../docs/qa/phase-04-pattern-template-libraries.md)

### Internal Relayframe prototype

Run `make verify-relayframe` after `make setup`. It checks the descriptor, builds and compares two ZIPs, lints generated PHP and product CSS, and runs the exact ZIP in two disposable WordPress environments, including a same-slug upgrade. The starter still runs through `make verify` and its existing stock and upgrade cases. To also run the optional Firefox and WebKit responsive and keyboard smoke in a local environment with both Playwright engines installed, set `WPTF_RELAYFRAME_CROSS_BROWSER=1`. [Product commands and asset notes](../themes/relayframe-saas/README.md) · [Verification record](../docs/qa/phase-05-first-saas-theme.md)
