# Automated test results

On each of two separate runs, Python passed 20 tests. Node passed 11 tests, including the starter composition regression. PHPUnit 12.5.50 passed the native setup test and one assertion on host PHP 8.3.35. The live integration suite passed 26 assertions, and the separate test-path mail capture passed. Playwright 1.61.1 passed all 10 tests on the current candidate.

The earlier runs exposed an outdated Global Styles selector and an assertion that searched for a heading role on an editable element that Gutenberg presents as a document. Both were corrected. The unified logs and per-run browser evidence are under `artifacts/phase-01-remediation/`. [Acceptance comparison](07-acceptance-comparison.md)
