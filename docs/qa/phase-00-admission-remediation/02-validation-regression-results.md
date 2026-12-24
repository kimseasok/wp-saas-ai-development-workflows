# Validation regression results

The baseline inventory now shows the configured PHP and browser checks as deferred, with separate checkout executable availability. It names the Compose execution path for WP-CLI without probing runtime readiness. The current checkout's baseline exited 0 with three passes, ten product or candidate checks marked `NOT_EXECUTED`, and zero failures or blockers. Structure and local references passed. The full Python suite passed 27 of 27 tests, including 20 existing tests and seven new regressions.

| Coverage | Evidence |
|---|---|
| Installed/configured tool and intentional deferment | A fixture supplies a PHP executable that would write a marker if invoked. The runner reports it and leaves the marker absent. |
| Missing prerequisite and absent optional configuration | A controlled PATH omits the mandatory scanner and expects `BLOCKED` with exit 2. A checkout without optional PHPStan configuration reports `NOT_APPLICABLE`. The same missing configuration is deferred when the separate verifier requires it. |
| Passing and failing execution | Existing cases exercise positive exit 0 and negative exit 1 for missing required files, Bash syntax, scanner failure and actual indicators. The existing missing-PyYAML regression expects exit 2. |
| Container path and actual checkout | A Docker shim would write a marker if invoked. The runner describes the declared Compose service without calling the shim. The actual working-tree test checks installed toolchain reporting. |
| Regression sensitivity | Both selected capability tests failed on the original runner before the implementation change. The original hardcoded messages appear in `regressions-red.log`. |

Evidence is under ignored `artifacts/phase-00-admission-remediation/`. The principal command logs are `baseline-final.log`, `python-final.log` and `unified.log`. The baseline scope and exit semantics are documented in the [governance index](../../../.agents/README.md#validator-usage).

## Phase 01 regression

`make verify` exited 0 in isolated Compose project `wptf-test-afu1rxoz`. The unified verifier passed locked dependency setup, lint, static analysis, 27 Python tests, 11 Node tests, one PHPUnit test, 26 live WordPress assertions, Mailpit capture, and ten Playwright tests. It verified that fixture edits survived restart and rerun. The starter ZIP SHA-256 was `682bd565fff1cb0cf3d05759d5fe843530b78cde2dc53c398b8f4a4513b8a538`, matching previous Phase 01R evidence. The project containers, network and volumes were removed. This was local developer verification.
