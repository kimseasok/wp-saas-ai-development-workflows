# Phase 00 agent capability matrix

- **Status:** Complete
- **Reviewed:** 2026-12-24
- **Authority note:** Roles describe responsibility and handoff; they do not create approvals or executable sub-agents.

Use this matrix after reading the root and applicable scoped `AGENTS.md` files. The maintained [task-routing table](../../../.agents/README.md#task-routing) is the operational index.

| Task category | Responsible role | Primary skill | Workflow | Core rules | Required checklist | Expected deliverable |
|---|---|---|---|---|---|---|
| Requirements and planning | Product Manager | [project-planning](../../../.agents/skills/project-planning/SKILL.md) | [develop-feature](../../../.agents/workflows/develop-feature.md) | Architecture, documentation | [Definition of Ready](../../../.agents/checklists/definition-of-ready.md) | PRD, bounded plan, acceptance criteria |
| Cross-module architecture | Software Architect | [architecture-design](../../../.agents/skills/architecture-design/SKILL.md) | [create-framework](../../../.agents/workflows/create-framework.md) | Architecture, dependencies | [Architecture review](../../../.agents/checklists/architecture-review.md) | Technical design, ADR, contract |
| Theme creation | WordPress Developer with UI/UX Designer | [theme-development](../../../.agents/skills/theme-development/SKILL.md) | [create-theme](../../../.agents/workflows/create-theme.md) | WordPress, design, licensing | [Theme quality](../../../.agents/checklists/theme-quality.md) | Installable block theme and evidence |
| Gutenberg block | Frontend and WordPress Developers | [block-development](../../../.agents/skills/block-development/SKILL.md) | [create-block](../../../.agents/workflows/create-block.md) | WordPress, coding, security | [Code review](../../../.agents/checklists/code-review.md) | Registered block, assets, tests, migration notes |
| Pattern | UI/UX Designer and WordPress Developer | [pattern-development](../../../.agents/skills/pattern-development/SKILL.md) | [create-pattern](../../../.agents/workflows/create-pattern.md) | WordPress, design | [Theme quality](../../../.agents/checklists/theme-quality.md) | Portable pattern and visual evidence |
| Template assembly | WordPress Developer | [theme-development](../../../.agents/skills/theme-development/SKILL.md) | [create-theme](../../../.agents/workflows/create-theme.md) | WordPress, design | [Theme quality](../../../.agents/checklists/theme-quality.md) | Templates/parts and editor/frontend checks |
| Design tokens | UI/UX Designer and Frontend Developer | [design-system](../../../.agents/skills/design-system/SKILL.md) | [develop-feature](../../../.agents/workflows/develop-feature.md) | Design, architecture | [Code review](../../../.agents/checklists/code-review.md) | Token contract, configuration, visual cases |
| Companion plugin | WordPress Developer | [plugin-development](../../../.agents/skills/plugin-development/SKILL.md) | [create-plugin](../../../.agents/workflows/create-plugin.md) | WordPress, security, licensing | [Code review](../../../.agents/checklists/code-review.md) | Independent plugin, lifecycle behavior, tests |
| Bug fix | Relevant developer | Relevant module skill | [fix-bug](../../../.agents/workflows/fix-bug.md) | Coding, testing | [Definition of Done](../../../.agents/checklists/definition-of-done.md) | Reproduction, root cause, minimal fix, regression evidence |
| Code review | Reviewer | [code-review](../../../.agents/skills/code-review/SKILL.md) | Applicable delivery workflow | All affected rules | [Code review](../../../.agents/checklists/code-review.md) | Findings with severity, evidence, disposition |
| WordPress QA | QA Engineer | [wordpress-testing](../../../.agents/skills/wordpress-testing/SKILL.md) | [run-qa](../../../.agents/workflows/run-qa.md) | Testing, WordPress | [Definition of Done](../../../.agents/checklists/definition-of-done.md) | Test execution record and release recommendation |
| Security review | Security Engineer | [security-review](../../../.agents/skills/security-review/SKILL.md) | Applicable workflow | Security, dependencies | Applicable code/theme/release checklist | Threat-focused findings and verification |
| Performance review | QA Engineer and Frontend Developer | [performance-review](../../../.agents/skills/performance-review/SKILL.md) | [audit-theme](../../../.agents/workflows/audit-theme.md) | Design, testing | [Theme quality](../../../.agents/checklists/theme-quality.md) | Measurements, budget findings, evidence |
| Accessibility review | QA Engineer and UI/UX Designer | [accessibility-review](../../../.agents/skills/accessibility-review/SKILL.md) | [audit-theme](../../../.agents/workflows/audit-theme.md) | Design, testing | [Theme quality](../../../.agents/checklists/theme-quality.md) | Automated/manual findings and evidence |
| Marketplace assessment | Release Engineer | [marketplace-compliance](../../../.agents/skills/marketplace-compliance/SKILL.md) | [audit-theme](../../../.agents/workflows/audit-theme.md) | Licensing, WordPress, testing | [Marketplace readiness](../../../.agents/checklists/marketplace-readiness.md) | Dated named-market assessment |
| Release preparation | Release Engineer | [release-management](../../../.agents/skills/release-management/SKILL.md) | [release-theme](../../../.agents/workflows/release-theme.md) | Dependencies, licensing, Git | [Release readiness](../../../.agents/checklists/release-readiness.md) | Exact candidate, checksums, report, verdict |
| Governance maintenance | Software Architect | [architecture-design](../../../.agents/skills/architecture-design/SKILL.md) | [Governance maintenance](../../../.agents/README.md#governance-maintenance) | Architecture, documentation, Git | [Architecture review](../../../.agents/checklists/architecture-review.md) and [Definition of Done](../../../.agents/checklists/definition-of-done.md) | Synchronized instructions, validator, tests, evidence |

## Handoff standard

Every handoff identifies the subject, requirement or acceptance IDs, source revision or artifact identity, executed evidence, unresolved findings, and the next decision owner. Where a workflow requires independent review, the reviewer result remains distinct from implementer verification.

