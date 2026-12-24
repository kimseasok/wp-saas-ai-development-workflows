# Acceptance comparison

The original independent result was 15 passed, 15 failed, 12 blocked and six not executed, with 44.30% weighted readiness and five P1 and one P2 findings. The developer comparison preserves all 48 criterion IDs and does not recalculate independent readiness. [Original traceability](../phase-01-independent-audit/02-requirements-traceability.md)

| Metric | Independent baseline | Developer result |
|---|---:|---:|
| Passed | 15 | 48 |
| Failed | 15 | 0 |
| Blocked | 12 | 0 |
| Not executed | 6 | 0 |
| Not applicable | 0 | 0 |

The 48 acceptance criteria do not include the independent Phase 00 admission gate. That gate remains blocked. Hosted execution is separately unverified from the local script equivalent.

| ID | Original | Current | Expected outcome | Corrective verification and actual result | Finding |
|---|---|---|---|---|---|
| P01-ENV-001 | FAILED | PASSED | Environment configuration is documented. | Private .env example, loopback port choices and setup documented. [Infrastructure](02-infrastructure-verification.md) and [isolation](04-test-isolation-verification.md) | AUD-P01-002 |
| P01-ENV-002 | PASSED | PASSED | Docker Compose configuration is valid. | Wrapper ran Compose config --quiet before startup. [Infrastructure](02-infrastructure-verification.md) and [isolation](04-test-isolation-verification.md) | AUD-P01-002 |
| P01-ENV-003 | FAILED | PASSED | Required containers start successfully. | Database, WordPress and Mailpit became healthy. WP-CLI remained on demand. [Infrastructure](02-infrastructure-verification.md) and [isolation](04-test-isolation-verification.md) | AUD-P01-002 |
| P01-ENV-004 | PASSED | PASSED | Database becomes ready. | Database health and the successful WP-CLI query established readiness. [Infrastructure](02-infrastructure-verification.md) and [isolation](04-test-isolation-verification.md) | AUD-P01-002 |
| P01-ENV-005 | PASSED | PASSED | WordPress becomes reachable. | HTTP routes returned expected WordPress responses. [Infrastructure](02-infrastructure-verification.md) and [isolation](04-test-isolation-verification.md) | AUD-P01-002 |
| P01-ENV-006 | PASSED | PASSED | WP-CLI executes successfully. | WP-CLI installed, activated and queried the starter. [Infrastructure](02-infrastructure-verification.md) and [isolation](04-test-isolation-verification.md) | AUD-P01-002 |
| P01-ENV-007 | PASSED | PASSED | WordPress installation succeeds. | Fresh empty database passed core install. [Infrastructure](02-infrastructure-verification.md) and [isolation](04-test-isolation-verification.md) | AUD-P01-002 |
| P01-ENV-008 | FAILED | PASSED | Initialization is idempotent. | Repeated initialize kept the installation and the same administrator. [Infrastructure](02-infrastructure-verification.md) and [isolation](04-test-isolation-verification.md) | AUD-P01-002 |
| P01-ENV-009 | FAILED | PASSED | Fixture creation is repeatable. | Two seed runs retained one fixture per slug and an existing edited excerpt. [Infrastructure](02-infrastructure-verification.md) and [isolation](04-test-isolation-verification.md) | AUD-P01-002 |
| P01-ENV-010 | PASSED | PASSED | Development data survives normal service restart. | Stop/start preserved the install marker, fixture ID and edited excerpt. [Infrastructure](02-infrastructure-verification.md) and [isolation](04-test-isolation-verification.md) | AUD-P01-002 |
| P01-ENV-011 | PASSED | PASSED | Sensitive local configuration is excluded from Git. | Ignore rules and the baseline scan passed. Prompt-mode output was redacted. [Infrastructure](02-infrastructure-verification.md) and [isolation](04-test-isolation-verification.md) | AUD-P01-002 |
| P01-ENV-012 | FAILED | PASSED | Test data is isolated from development data. | Mount ownership was verified before writes and cleanup targeted the unique test project. [Infrastructure](02-infrastructure-verification.md) and [isolation](04-test-isolation-verification.md) | AUD-P01-002 |
| P01-THM-001 | PASSED | PASSED | Theme is detected by WordPress. | WordPress discovered the installed exact candidate. [WordPress](03-wordpress-verification.md) | AUD-P01-003 |
| P01-THM-002 | PASSED | PASSED | Theme metadata is valid. | Version, name and text domain passed package and live assertions. [WordPress](03-wordpress-verification.md) | AUD-P01-003 |
| P01-THM-003 | PASSED | PASSED | Theme activation succeeds. | WP-CLI activated the exact built ZIP. [WordPress](03-wordpress-verification.md) | AUD-P01-003 |
| P01-THM-004 | PASSED | PASSED | Theme is recognized as a block theme. | Live wp_is_block_theme() confirmed native block theme detection. [WordPress](03-wordpress-verification.md) | AUD-P01-003 |
| P01-THM-005 | NOT_EXECUTED | PASSED | theme.json is valid for the selected baseline. | Both generated JSON documents passed the release-specific WordPress 7.2 schema. WordPress loaded Global Styles and the variation. [WordPress](03-wordpress-verification.md) | AUD-P01-003 |
| P01-THM-006 | FAILED | PASSED | Required templates render. | Eight source templates passed live API checks and eight representative routes rendered. [WordPress](03-wordpress-verification.md) | AUD-P01-003 |
| P01-THM-007 | FAILED | PASSED | Template parts render. | Both parts loaded via the template API and rendered as landmarks. [WordPress](03-wordpress-verification.md) | AUD-P01-003 |
| P01-THM-008 | PASSED | PASSED | Native patterns are registered. | Intro, hero, feature grid and call-to-action registered and contained native groups. [WordPress](03-wordpress-verification.md) | AUD-P01-003 |
| P01-THM-009 | NOT_EXECUTED | PASSED | At least one pattern is usable in the editor. | Playwright inserted a registered native pattern and edited its heading in the canvas. [WordPress](03-wordpress-verification.md) | AUD-P01-003 |
| P01-THM-010 | NOT_EXECUTED | PASSED | Site Editor opens successfully. | Playwright selected the page template and waited for visible editable content. [WordPress](03-wordpress-verification.md) | AUD-P01-003 |
| P01-THM-011 | NOT_EXECUTED | PASSED | Native customization persists. | The native Global Styles record persisted after reload and changed the frontend background. [WordPress](03-wordpress-verification.md) | AUD-P01-003 |
| P01-THM-012 | NOT_EXECUTED | PASSED | Representative mobile and desktop layouts work. | Playwright checked eight routes at 390px and 1440px. Homepage captures and keyboard checks extend the baseline. [WordPress](03-wordpress-verification.md) | AUD-P01-003 |
| P01-THM-013 | PASSED | PASSED | Theme works without a companion plugin. | No companion plugin was active during live integration and rendering. [WordPress](03-wordpress-verification.md) | AUD-P01-003 |
| P01-THM-014 | NOT_EXECUTED | PASSED | No unresolved blocking application runtime errors exist. | Playwright checked uncaught errors during representative frontend and editor journeys; no blocker remained in the completed journeys. [WordPress](03-wordpress-verification.md) | AUD-P01-003 |
| P01-TOOL-001 | FAILED | PASSED | Composer configuration is valid. | Composer manifest validation passed with the repository-license warning retained. [Quality gates](06-quality-gate-results.md) | AUD-P01-004 |
| P01-TOOL-002 | BLOCKED | PASSED | PHP dependencies are reproducible. | Composer installed the recorded lock and checked platform requirements. [Quality gates](06-quality-gate-results.md) | AUD-P01-004 |
| P01-TOOL-003 | FAILED | PASSED | pnpm workspace is valid. | The pnpm workspace included the validator and installed with the frozen lock. [Quality gates](06-quality-gate-results.md) | AUD-P01-004 |
| P01-TOOL-004 | BLOCKED | PASSED | JavaScript dependencies are reproducible. | Frozen resolution and successful Node browser tooling execution verified the locked workspace. [Quality gates](06-quality-gate-results.md) | AUD-P01-004 |
| P01-TOOL-005 | FAILED | PASSED | Development commands are documented and functional. | Setup, lifecycle, testing and verification commands are documented. The verifier exercised the actual lifecycle functions. [Quality gates](06-quality-gate-results.md) | AUD-P01-006 |
| P01-TOOL-006 | BLOCKED | PASSED | Coding-standard checks execute. | WPCS through PHPCS, PHP syntax, ESLint and Stylelint ran. [Quality gates](06-quality-gate-results.md) | AUD-P01-004 |
| P01-TOOL-007 | BLOCKED | PASSED | Static analysis executes where applicable. | PHPStan ran against runtime PHP with versioned static stubs. [Quality gates](06-quality-gate-results.md) | AUD-P01-004 |
| P01-TOOL-008 | BLOCKED | PASSED | Quality gate returns accurate exit statuses. | The unified gate ran all stages. Earlier runtime failures returned nonzero. [Quality gates](06-quality-gate-results.md) | AUD-P01-004 |
| P01-TEST-001 | BLOCKED | PASSED | PHPUnit harness executes. | PHPUnit ran the native setup test and one assertion. [Tests](05-automated-test-results.md) | AUD-P01-004 |
| P01-TEST-002 | BLOCKED | PASSED | WordPress integration tests execute. | Live WordPress integration assertions exercised the installed ZIP. [Tests](05-automated-test-results.md) | AUD-P01-004 |
| P01-TEST-003 | BLOCKED | PASSED | Playwright tests execute. | Playwright ran frontend, editor and pattern behavior on the disposable site. [Tests](05-automated-test-results.md) | AUD-P01-004 |
| P01-TEST-004 | FAILED | PASSED | Required test fixtures are deterministic. | Fixture counts, IDs and preserved content passed after repeated setup. [Tests](05-automated-test-results.md) | AUD-P01-004 |
| P01-TEST-005 | BLOCKED | PASSED | Test failures are detected and reported. | The first Playwright failure returned exit 1 after cleanup; baseline negative-path tests passed. [Tests](05-automated-test-results.md) | AUD-P01-004 |
| P01-TEST-006 | BLOCKED | PASSED | Test evidence is retained. | Logs, candidate ZIP, JUnit XML, homepage and failure screenshots were retained in ignored evidence paths. [Tests](05-automated-test-results.md) | AUD-P01-004 |
| P01-TEST-007 | BLOCKED | PASSED | Tests do not destructively modify development data. | Separate project volumes were checked before test writes; previously running development projects remained present. [Tests](05-automated-test-results.md) | AUD-P01-004 |
| P01-TEST-008 | BLOCKED | PASSED | Repeated test execution succeeds without undocumented reset steps. | Two separate developer runs of `make verify` passed startup, provisioning, tests and cleanup. [Tests](05-automated-test-results.md) | AUD-P01-004 |
| P01-DOC-001 | FAILED | PASSED | Getting-started instructions are complete. | The repository documents prerequisites and the setup-to-verification path. [Implementation record](../../planning/phase-01-remediation/04-implementation-record.md) | AUD-P01-006 |
| P01-DOC-002 | FAILED | PASSED | Environment configuration is documented. | Example configuration documents private inputs and safe bindings. [Implementation record](../../planning/phase-01-remediation/04-implementation-record.md) | AUD-P01-002 |
| P01-DOC-003 | FAILED | PASSED | Development and testing commands are documented. | Make targets and test behavior are documented. [Implementation record](../../planning/phase-01-remediation/04-implementation-record.md) | AUD-P01-006 |
| P01-DOC-004 | PASSED | PASSED | Architecture documentation reflects implementation. | Testing architecture and ADR-0012 describe the implemented boundaries and tooling. [Implementation record](../../planning/phase-01-remediation/04-implementation-record.md) | AUD-P01-006 |
| P01-DOC-005 | FAILED | PASSED | CI foundation is configured and its verification status is recorded. | The GitHub Actions definition passed actionlint and uses the locally verified command. Hosted execution is recorded as pending. [Implementation record](../../planning/phase-01-remediation/04-implementation-record.md) | AUD-P01-005 |
| P01-DOC-006 | PASSED | PASSED | Known limitations and deferred functionality are documented. | Remediation reports distinguish provider, product and independent verification limitations. [Implementation record](../../planning/phase-01-remediation/04-implementation-record.md) | AUD-P01-006 |
