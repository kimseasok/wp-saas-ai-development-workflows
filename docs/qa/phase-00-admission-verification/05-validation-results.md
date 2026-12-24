# Validation results

Checks executed from the repository root on 2026-12-24 with Bash 5.2.21, Python 3.12.3, PyYAML 6.0.1 and Git 2.43.0. Evidence is retained under ignored `artifacts/phase-00-admission-verification/`.

| Check | Outcome | Evidence filename |
|---|---|---|
| `bash .agents/scripts/validate-structure.sh` | Exit 0. Required paths, nonempty files, skill metadata and Markdown links/anchors passed. | `structure.log` |
| `bash .agents/scripts/run-quality-gates.sh` | Exit 0. Three baseline gates passed and six product/toolchain sets were skipped by the baseline runner. | `quality.log` |
| `python3 -B -m unittest discover -v -s tests/unit -p 'test_*.py'` | Exit 0. Twenty tests passed, including 17 validator cases and three packager cases. | `python-regressions.log` |
| Quiet Compose config with synthetic credential inputs | Exit 0. Parsed the current Compose file and tools profile without printing expanded configuration or starting containers. | `compose-config.log` |
| `composer validate --no-check-publish` | Exit 0 with the existing no-license declaration warning. | `composer-config.log` |
| `go run github.com/rhysd/actionlint/cmd/actionlint@v1.7.12 .github/workflows/phase-01-verification.yml` | Exit 0. Static workflow validation passed. | `workflow-config.log` |
| `verify-release.sh` on retained starter ZIP with explicit version and digest | Exit 0. Version 0.1.0 and digest `682bd565fff1cb0cf3d05759d5fe843530b78cde2dc53c398b8f4a4513b8a538` match and archive inspection passed. | `pack-inspection.log` |
| `bash .agents/scripts/verify-release.sh` without an artifact | Expected exit 2 with `BLOCKED`. | `release-no-input.log` |
| `git check-ignore` on representative inputs and artifacts | Exit 0. Local configuration, dependency caches and generated work are ignored. The example environment file is eligible for tracking. | `ignore.log` |

The existing regression suite uses temporary fixtures to exercise malformed metadata, missing paths and heading anchors, scanner failure, credential-output redaction, Bash syntax errors, and invalid release archives and checksums. It did not alter implementation files to induce failures. A path-only committed-content scan found no credential indicators within the baseline scan's scope. These scans are scoped indicator checks.

Full product runtime, licensing approval, compatibility and external publication are outside Phase 00 admission. No WordPress service was started. The baseline runner's stale toolchain wording is recorded in [findings reconciliation](06-findings-reconciliation.md).
