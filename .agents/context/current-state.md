# Current state

Reviewed on 2026-12-24 against the files present in this workspace. Recheck the relevant source and executed evidence before using this snapshot to describe a later checkout.

| State | Project context | Source or evidence |
|---|---|---|
| Implemented | Repository-local governance, context, validators, scoped instructions, reusable skills, roles, workflows, rules, checklists, templates, and prompts are present. | [Governance index](../README.md) and [structure validator](../scripts/validate-structure.sh) |
| Implemented | The local Compose definition, starter v1 schema/configurations, token and theme inputs, builder, deterministic packager, and ZIP inspector are present. | [Starter build](../../themes/starter/README.md), [local environment](../../infrastructure/README.md), and [configuration architecture](../../docs/architecture/configuration-architecture.md) |
| Adopted for the internal starter | The selected baseline is WordPress 7.2.0, PHP 8.5 with Apache, MariaDB 10.11, WP-CLI 3.0.1, Node 22 for build tools, declarative JSON, and JSON Schema Draft 2020-12. Exact container digests and the validator dependency are pinned in source. | [ADR-0011](../../docs/adr/0011-phase-01-starter-baseline.md), [Compose definition](../../infrastructure/docker/compose.yml), and [validator manifest](../../tools/validator/package.json) |
| Historical independent QA | The Phase 01 audit covers the then-current starter and recorded `NO_GO`. Its runtime and ZIP evidence apply to that candidate. | [Historical Phase 01 audit](../../docs/qa/phase-01-independent-audit/30-final-audit-report.md) |
| Current developer verification | Phase 01R reported 48 passing acceptance criteria and two passing `make verify` runs for the remediated starter. That is developer evidence for the identified remediated candidate. | [Phase 01R verification](../../docs/qa/phase-01-remediation/01-remediation-verification.md) |
| Independent Phase 00 admission | The re-verification after Phase 00R recorded `GO`. The Phase 01 reviewer closed admission finding `AUD-P01-001`. | [Phase 00 re-verification](../../docs/qa/phase-00-admission-remediation/05-independent-reverification.md) |
| Independent Phase 01 re-verification | All 48 acceptance criteria passed for the named candidate. Phase 02 remains `NO_GO` pending hosted CI evidence for `AUD-P01-005`. | [Phase 01 re-verification](../../docs/qa/phase-01-independent-reverification/02-independent-verdict.md) |

The original ten ADRs remain proposals. [ADR-0011](../../docs/adr/0011-phase-01-starter-baseline.md) applies to the internal starter. [ADR-0012](../../docs/adr/0012-phase-01-remediation-tooling.md) records the GitHub Actions decision and local verification tooling. The workflow has local developer verification evidence. Hosted execution remains unverified. Commercial support, marketplace targets, repository licensing and additional browsers remain open.

For governance changes, use the [governance-maintenance route](../README.md#governance-maintenance) and [quality gates](../../README.md#validation). For product readiness, rely only on executed outcomes for the named environment and candidate. Synthetic ZIP tests verify validator behavior; they are not clean-install evidence.
