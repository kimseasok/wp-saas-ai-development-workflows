# Agent governance review — 2026-12-24

- **Status:** Closed. All six findings verified in the local working tree on 2026-12-24.
- **Reviewer:** Codex
- **Decision authority:** Repository maintainer
- **Scope:** All 128 Markdown files present at audit start, plus governance validators and their regression tests
- **Method:** Read the root instructions first; inventory every Markdown file; review scoped instructions, context, skills, roles, workflows, rules, checklists, templates, prompts, architecture, ADRs, and module documentation; compare status claims with source files; run repository validators before and after changes.

## Executive summary

The audit recorded six findings. The structure gate required missing historical documents, live links referenced absent evidence or plans, and status pages misstated the available implementation and verification. Role language could imply approval, heading anchors lacked validation, and quality-gate messages overlooked existing Node and WordPress environment definitions.

The remediation keeps the existing governance architecture. It adds an explicit governance-maintenance route and authority model, replaces unsupported current-state claims with source-backed status, aligns module and architecture documentation with the implemented starter slice, updates the required-path contract, and adds heading-anchor regression coverage.

## Coverage

| Family | Files reviewed | Result |
|---|---:|---|
| Root and scoped `AGENTS.md` | 15 | Root routing was strong; governance maintenance and action/authority boundaries were missing and are now explicit. |
| Skills | 14 | All skills have valid frontmatter and the required execution sections. Security-review status handling was aligned with TEST-005. |
| Roles | 8 | Responsibilities and handoffs are useful. Central authority guidance now prevents role selection from being treated as approval or automatic agent activation. |
| Workflows | 11 | Lifecycle coverage is complete. Feature/framework preconditions now require recorded owner decisions instead of implied role confirmation. |
| Rules and checklists | 17 | Normative identifiers and mandatory gates are coherent; no requirement was weakened. |
| Templates and prompts | 14 | Templates cover planning through release. The implementation prompt now translates console skips into durable TEST-005 statuses. |
| Agent index, context, and preserved structure | 6 | Context routing is useful; current-state claims were rewritten to remove links to absent evidence. The preserved Phase 00 structure baseline was not changed. |
| Architecture documents and ADRs | 21 | Boundaries remain coherent. Status labels and ADR-0011 references were updated to distinguish the implemented starter slice from proposed general capabilities. |
| Root/module policies and READMEs | 22 | Stale “reserved/not implemented” claims and missing planning/audit links were corrected where source implementation exists. |

## Findings and dispositions

| ID | Severity | Finding | Evidence | Disposition |
|---|---|---|---|---|
| GOV-001 | High | The mandatory structure gate failed on eight absent historical Phase 00 documents, two absent documentation directories, an absent `dist/` placeholder, and broken live links. | Initial `validate-structure.sh` and quality-gate output | Replaced obsolete required paths with maintained planning/QA indexes, added a local `dist/.gitkeep` eligible for version control, and repaired live links. |
| DOC-001 | High | Current context claimed historical closure and developer verification from reports not present in the checkout. | Former `.agents/context/current-state.md` links | Replaced with workspace-verifiable implementation status and explicitly recorded missing independent product QA evidence. |
| DOC-002 | Medium | Architecture and module READMEs said the builder, schema, package tooling, tests, and theme-core/design-system inputs were unimplemented despite present source. | Source under `tools/`, `packages/`, `tests/`, and `infrastructure/` | Updated status language without claiming unexecuted runtime verification or public release readiness. |
| GOV-002 | Medium | Role and workflow wording could be read as an automatic approval or authority grant. | Feature/framework preconditions and mixed role closing language | Added central authority/role interpretation and changed affected preconditions to require recorded authorized decisions. |
| VAL-001 | Medium | Document validation checked local files but not Markdown heading anchors. | Former `check-documents.py` behavior | Added heading extraction, duplicate-heading handling, anchor checks, and a regression test. |
| GATE-001 | Low | Quality-gate skip messages incorrectly said no Node manifest or WordPress environment existed. | Former `run-quality-gates.sh` path checks | Detect the nested validator manifest and Compose definition and describe the runner boundary accurately. |

## Closure evidence

| Finding | Status | Basis for closure |
|---|---|---|
| GOV-001 | Closed | Structure validation passed with the [planning index](../planning/README.md), [QA index](README.md), and local `dist/.gitkeep`. Git reports the placeholder as untracked. |
| DOC-001 | Closed | The [current-state page](../../.agents/context/current-state.md) links to implementation and explicitly records that independent candidate QA evidence is absent from this checkout. |
| DOC-002 | Closed | The [build architecture](../architecture/build-time-architecture.md) and [test inventory](../../tests/README.md) distinguish the implemented starter slice from future work. The schema, tools, shared inputs, and tests referenced in the review are present. |
| GOV-002 | Closed | The [role guidance](../../.agents/README.md#authority-and-role-interpretation), [feature workflow](../../.agents/workflows/develop-feature.md), and [framework workflow](../../.agents/workflows/create-framework.md) require recorded decisions from authorized owners. |
| VAL-001 | Closed | The expanded [validator regression](../../tests/unit/test_validators.py) reproduced a collision with an existing numbered heading before the fix. After the fix it rejects missing fragments and accepts the correct duplicate-heading anchor in both same-file and cross-file links. |
| GATE-001 | Closed | The [quality runner](../../.agents/scripts/run-quality-gates.sh) recognized the nested Node manifest and Compose definition. The regression suite asserts both messages. |

The closure checks ran against the local working tree using Bash 5.2.21 and Python 3.12.3. `validate-structure.sh` passed, the full Python unit suite passed all 20 tests, and `run-quality-gates.sh` reported 3 passes, 0 failures, and 0 blocked. The six console skips cover Composer, Node product checks, WordPress clean-install, PHP specialist tooling, frontend/browser specialist tooling, and release package checks. All six are `NOT_APPLICABLE` to this governance closure.

## Architecture and risk assessment

No module dependency, runtime contract, product behavior, license policy, or release authority changed. The preserved `.agents/structure.md` baseline remains untouched. The validator contract changed only to match maintained files and to detect more documentation defects. The main compatibility risk is anchor-slug approximation; repository headings and links use simple CommonMark headings covered by the regression test, while the validator documentation explicitly states that it is not a full CommonMark parser.

No security, accessibility, marketplace, clean-install, or product-release claim is created by this review. Product QA remains outside the evidence available in this checkout.

## Validation

| Check | Status | Outcome |
|---|---|---|
| Initial structure validation | FAILED | Established the pre-existing missing-path and broken-link baseline. |
| Initial quality gates | FAILED | Failed only because the structure validation failed; Bash syntax and credential indicator scan passed. |
| Post-change structure validation | PASSED | Required structure, skill metadata, non-empty maintained files, and local Markdown file/heading links passed. |
| Governance validator regression suite | PASSED | `python3 -B -m unittest discover -s tests/unit -p 'test_validators.py'` ran 17 tests successfully. |
| Full Python unit suite | PASSED | `python3 -B -m unittest discover -s tests/unit -p 'test_*.py'` ran 20 tests successfully. |
| Repository quality gates | PASSED | Structure, Bash syntax, and credential indicator scan passed; six unavailable/out-of-scope product toolchains were reported as console `SKIPPED`. |

## Residual limitations

- External URLs are not validated by the local document checker.
- The checker intentionally does not implement all CommonMark or GitHub rendering extensions.
- The audit establishes governance/document consistency, not starter-theme runtime or release readiness.
- Repository licensing, public support, marketplace target, CI provider, and independent product QA remain owner decisions or future evidence.
