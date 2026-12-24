# Phase 01 recommendations

- **Status:** Proposed
- **Prepared:** 2026-12-24
- **Decision owner:** Repository maintainer with Product Manager and Software Architect

## Recommendation

Treat Phase 01 as a reconciliation and verification phase for the existing internal starter slice. Do not rebuild the starter, schema, token inputs, builder, packager, or Compose definition without first comparing them to approved requirements and executed evidence.

No Phase 01 implementation or external action is authorized by this document.

## Proposed scope

1. **Local development environment:** verify the pinned Compose environment from a clean state, document startup/cleanup, and retain WordPress and tool versions with execution evidence.
2. **Starter block theme:** build the existing starter configuration, inspect the exact ZIP, install and activate it on clean WordPress, and verify editor/frontend behavior.
3. **Theme Core foundations:** formalize the current setup input as an explicit, versioned contract with focused PHP and integration tests.
4. **Design System foundations:** approve semantic token ownership, schema constraints, CSS custom-property mapping, contrast requirements, and product override rules.
5. **Configuration schema:** validate migration/versioning behavior, invalid-input diagnostics, determinism, and compatibility with alternate starter configuration.
6. **Initial framework tests:** execute configuration, build, package, archive-safety, WordPress smoke, accessibility, visual, and performance checks proportionately to the approved starter acceptance criteria.

## Entry decisions

Before implementation or release-oriented verification, owners should decide:

- The exact Phase 01 product outcome and exclusions.
- Supported WordPress, PHP, Node, browser, database, and hosting matrix for the internal starter.
- Whether ADR-0001 through ADR-0010 are approved, revised, or retained as proposals.
- Repository and distributable licensing policy.
- CI provider and retained evidence strategy.
- Accessibility target, performance budgets, and browser/viewport coverage.

The current starter-specific technical baseline is recorded in [ADR-0011](../../adr/0011-phase-01-starter-baseline.md); it does not resolve the commercial policy decisions above.

## Proposed acceptance criteria

| ID | Criterion | Evidence |
|---|---|---|
| P01-AC-001 | A clean environment starts reproducibly with pinned inputs and documented cleanup | Command log and environment inventory |
| P01-AC-002 | Both starter configurations validate, build deterministically, and produce standalone ZIPs | Hash comparison, build log, archive inspection |
| P01-AC-003 | The exact ZIP installs and activates on clean supported WordPress | QA report tied to checksum |
| P01-AC-004 | Site Editor and frontend render the intended templates, pattern, tokens, and assets consistently | Screenshots and manual/automated cases |
| P01-AC-005 | Theme Core and configuration contracts have focused unit/integration coverage and actionable invalid-input errors | Test results and contract documentation |
| P01-AC-006 | Required keyboard, contrast, reflow, reduced-motion, and semantic checks pass | Accessibility report |
| P01-AC-007 | Approved performance budgets are measured and met on named pages and environment | Performance report |
| P01-AC-008 | No internal tool, development dependency, secret, unsafe archive member, or monorepo runtime import enters the ZIP | Release validator and package audit |

## Suggested delivery order

1. Approve the Phase 01 task brief, compatibility matrix, and unresolved decisions.
2. Reproduce the local environment and existing automated tests.
3. Review current starter contracts and close only evidence-backed gaps.
4. Build and inspect deterministic candidate archives.
5. Run clean-install, editor/frontend, accessibility, visual, and performance verification.
6. Update architecture and ADR status only when actual owner decisions are recorded.
7. Produce a QA report and readiness recommendation for the exact candidate.

## Risks

- Existing source may look complete while lacking independent runtime evidence.
- Approving versions by convention rather than compatibility results could create unsupported claims.
- Treating synthetic ZIP tests as clean-install evidence would overstate readiness.
- Choosing a marketplace before retrieving its current authoritative rules could create false compliance claims.

## Exit condition

Phase 01 should exit only when approved acceptance criteria trace to executed evidence for the exact environment and artifact. Publishing, deployment, marketplace submission, tagging, or remote release remains separately authorized work.
