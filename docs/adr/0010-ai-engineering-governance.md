# ADR-0010: Use Repository-Local AI Engineering Governance

- **Date:** 2026-12-24
- **Status:** Proposed

## Context and drivers
Human and AI contributors need consistent task routing, boundaries, evidence, and release restraint across a complex factory.
## Alternatives
Root instructions alone are concise but underspecified; external-only prompts drift from code; fully automated autonomous roles imply unsupported capabilities.
## Decision
Maintain root/scoped `AGENTS.md` plus repository-local skills, roles, workflows, rules, checklists, templates, prompts, and validators under `.agents/`.
## Rationale and trade-offs
Contextual, versionable guidance outweighs maintenance overhead, provided policy has single owners and validation prevents drift.
## Consequences
Agents must explicitly load custom files; roles do not auto-register. Structural changes require review, synchronized references, and validator updates.
## Validation
Run structure/frontmatter/link checks and periodically execute representative planning, implementation, review, QA, and release scenarios.
