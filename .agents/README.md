# AI Engineering Governance

This directory holds engineering instructions and [reusable project context](context/README.md). Use the [current repository map](context/repository-map.md) to find where work belongs. The [Phase 00 scaffold (historical)](structure.md) records the original layout.

Repository-compatible skills are discovered under `skills/`. Load context, roles, workflows, rules, checklists, templates, and prompts through the root/scoped instructions or at the operator's direction.

## Task routing

| Task | Primary skill | Workflow | Core rules | Quality gate |
|---|---|---|---|---|
| Plan work | [project-planning](skills/project-planning/SKILL.md) | [develop-feature](workflows/develop-feature.md) | architecture, documentation | [definition-of-ready](checklists/definition-of-ready.md) |
| Design architecture | [architecture-design](skills/architecture-design/SKILL.md) | [create-framework](workflows/create-framework.md) or [refactor-module](workflows/refactor-module.md) | architecture, dependencies | [architecture-review](checklists/architecture-review.md) |
| Create theme | [theme-development](skills/theme-development/SKILL.md) | [create-theme](workflows/create-theme.md) | WordPress, design, licensing | [theme-quality](checklists/theme-quality.md) |
| Create block | [block-development](skills/block-development/SKILL.md) | [create-block](workflows/create-block.md) | WordPress, coding | [code-review](checklists/code-review.md) |
| Create pattern | [pattern-development](skills/pattern-development/SKILL.md) | [create-pattern](workflows/create-pattern.md) | WordPress, design | [theme-quality](checklists/theme-quality.md) |
| Design tokens | [design-system](skills/design-system/SKILL.md) | [develop-feature](workflows/develop-feature.md) | design, architecture | [code-review](checklists/code-review.md) |
| Create plugin | [plugin-development](skills/plugin-development/SKILL.md) | [create-plugin](workflows/create-plugin.md) | WordPress, security | [code-review](checklists/code-review.md) |
| Fix a bug | relevant module skill | [fix-bug](workflows/fix-bug.md) | testing, coding | [definition-of-done](checklists/definition-of-done.md) |
| Review changes | [code-review](skills/code-review/SKILL.md) plus specialist review | applicable workflow | all applicable | [code-review](checklists/code-review.md) |
| Run QA | [wordpress-testing](skills/wordpress-testing/SKILL.md) | [run-qa](workflows/run-qa.md) | testing | [definition-of-done](checklists/definition-of-done.md) |
| Audit a theme | relevant review skills | [audit-theme](workflows/audit-theme.md) | security, performance, accessibility, licensing | [theme-quality](checklists/theme-quality.md) and named-market rules if applicable |
| Assess a named marketplace | [marketplace-compliance](skills/marketplace-compliance/SKILL.md) | [audit-theme](workflows/audit-theme.md) | licensing, WordPress, testing | [marketplace-readiness](checklists/marketplace-readiness.md) |
| Validate release | [release-management](skills/release-management/SKILL.md) | [release-theme](workflows/release-theme.md) | dependencies, licensing, Git | [release-readiness](checklists/release-readiness.md) |
| Maintain agent governance | [architecture-design](skills/architecture-design/SKILL.md) | [governance maintenance](#governance-maintenance) | architecture, documentation, Git; coding/testing when scripts change | [architecture-review](checklists/architecture-review.md) and Definition of Done |
| Correct a literal typo or existing link | no separate skill | [documentation-only corrections](#documentation-only-corrections) | [documentation](rules/documentation-standards.md) | Verify edited text and affected links |

## How to use the system

1. Read root and each applicable scoped `AGENTS.md` from parent to target.
2. Read the relevant [context pages](context/README.md) and verify facts against the linked decision, source file, or test evidence.
3. Select a primary skill from the table and read it completely. Add specialist review skills according to risk.
4. Enter the referenced workflow at the stage authorized by the request. For a plan, return the readiness result. For a review or verification, return findings and evidence. For an authorized change, implement and verify against its exit criteria. Use the checklist to evaluate each applicable gate.
5. Instantiate documents from `templates/` when the task warrants an artifact. Use `prompts/` as concise task entry points.
6. Run scripts from the repository root. `validate-structure.sh` checks governance and required context files. `run-quality-gates.sh` runs the baseline gates and inventories separate product checks. `verify-release.sh` validates a supplied ZIP.

## Authority and role interpretation

Roles are responsibility profiles, not identities, approvals, or automatically available sub-agents. A task may assign one person or agent several roles, but the handoffs and independent-review requirements still apply where the workflow requires independence.

- The request and applicable repository policy define authority. A role file cannot expand it.
- “Owns,” “approves,” and “confirms” name the accountable decision role. Record actual approval evidence or mark the decision `BLOCKED`; do not simulate a missing owner.
- Planning, review, verification, release preparation, and publishing are separate actions. Do not infer permission for the next action from permission for the previous one.
- Use the smallest set of roles and skills that covers the task. Add a specialist only when the affected risk or workflow requires it.
- Handoffs identify the subject, requirements, source or artifact identity, evidence, unresolved findings, and the next decision owner. Where independent review is required, record the reviewer and separate their result from the implementer's verification.

## Source-of-truth order

Use the narrowest applicable instruction without allowing it to waive a repository-wide mandate. When documents disagree, stop only the disputed action and report the conflict.

1. The user request defines the desired outcome and authorized action.
2. Root and scoped `AGENTS.md` files define repository and path constraints.
3. Rules define normative engineering requirements; ADRs define decision status and consequences.
4. Skills define how to perform a capability; workflows define ordering, ownership, handoffs, and gates.
5. Checklists measure readiness or completion; templates and prompts help capture work but do not create requirements.
6. Context pages and READMEs summarize current facts and must point to implementation, decisions, or executed evidence.

Contributions MUST keep names and references synchronized, avoid duplicated policy, include validation evidence, and update `structure.md` only through an explicit governance decision. New skills need valid frontmatter, clear triggers, ordered execution, validation, outputs, blockers, and reusable scope. Roles describe responsibility and handoffs; they do not register sub-agents automatically.

The required-path arrays in [validate-structure.sh](scripts/validate-structure.sh) cover the original scaffold and maintained additions, including `context/`. Update the validator, routing, and architecture alongside approved structural changes. Changes to `structure.md` itself require an explicit governance change. The [artifact setup script](../scripts/init-artifact-dirs.sh) recreates transient output subfolders when needed.

## Documentation-only corrections

For a typo, spelling, or repair of an existing link with unchanged meaning, read the applicable instructions, make the focused correction, and verify the edited text or link. Escalate to the standard route if the correction changes a requirement, rule, public contract, setup step, or behavior.

## Governance maintenance

Use this route for changes to root/scoped agent instructions, `.agents/` content, or governance validators.

1. Inventory affected instructions and references, including scoped `AGENTS.md` files and the validator required-path lists.
2. Identify the single owner document for each normative statement. Prefer links over copying policy into roles, workflows, prompts, or templates.
3. Assess authority, task routing, precedence, handoffs, status vocabulary, failure behavior, and whether the change alters an approved architecture decision.
4. Use `architecture-design` for structural or cross-module changes and `project-planning` when scope or acceptance criteria are unclear. Use `code-review` and proportionate tests when a script changes.
5. Update routing, context, validators, tests, and durable documentation together. Do not edit the preserved `structure.md` baseline without an explicit governance decision.
6. Run the structure validator, governance regression tests, and quality gates. Record pre-existing failures separately from regressions introduced by the change.

Exit requires resolvable references, synchronized routing, honest current-state claims, passing applicable gates, and no role or workflow that implies authority the operator did not grant.

## Validator usage

- [validate-structure.sh](scripts/validate-structure.sh) requires Bash, Python 3.9+ and PyYAML 6.x. It checks the maintained scaffold, exact skill YAML frontmatter, and local Markdown file and heading-anchor links. It is not a full CommonMark parser and does not validate external URLs.
- [run-quality-gates.sh](scripts/run-quality-gates.sh) runs structure, per-file Bash syntax and text credential indicator scanning. It exits 0 when those baseline checks pass, 1 on failure, or 2 when a mandatory prerequisite is missing and no baseline check failed. The scan excludes Markdown, examples, installed dependencies, caches and generated artifacts. It prints paths without match contents.
- The baseline runner reports configured product checks as `NOT_EXECUTED` regardless of whether their checkout executables are present. It reports capability and configuration separately. An absent configuration stays `NOT_EXECUTED` when the unified verifier requires it. `NOT_APPLICABLE` is reserved for an unconfigured optional check outside that verifier. The baseline neither tests product tool binaries nor probes Docker runtime readiness. WP-CLI uses the declared Compose service. Run `make verify` for applicable Phase 01 checks in the checkout that provides it. Statuses use [TEST-005](rules/testing-standards.md).
- [verify-release.sh](scripts/verify-release.sh) requires Bash, Python 3.9+ and `sha256sum`. Run it on an existing block-theme ZIP, optionally with `--version 1.0.0` and `--checksum SHA256`. It validates archive integrity and a single theme directory, checks the starter block-theme files and headers, rejects known development metadata, tools, source maps and unsafe member types, and reports the SHA-256. Inputs or tools missing yield exit 2, failures exit 1, and passing package inspection exits 0. Independent QA still verifies the exact ZIP on clean WordPress.

