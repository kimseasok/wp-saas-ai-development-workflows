# WordPress Theme Factory Agent Instructions

## Purpose and principles

This monorepo will produce independently installable WordPress block themes and companion plugins through build-time composition. Prefer native WordPress and Gutenberg APIs. Themes own presentation; plugins own persistent business behavior. Generated products MUST NOT depend on this monorepo at runtime.

## Operating procedure

Classify the request and stay within its authorized scope. Planning, review, implementation, release preparation, and publishing are separate actions. A plan or review request authorizes analysis and relevant read-only checks. If a request combines actions, apply the gates and evidence requirements for each. Repository roles identify responsibilities and decision owners. They grant no approval, credentials, external authority, or permission to create additional agents.

## Route the work

Start by identifying the requested action, target paths or artifact, and the expected outcome. For planning, review, or verification, use the same scoped instructions and routing sources to determine the evidence needed. Keep any implementation or release work within the authorization provided.

Before making a change:

1. Read this file and every applicable scoped `AGENTS.md` from parent to target. Scoped instructions refine parent rules within their path. Repository-wide mandates still apply. Resolve conflicts before taking the disputed action.
2. Use the [project context index](.agents/context/README.md) to find relevant facts and verify them against source, decisions, or executed evidence.
3. Use the [governance index](.agents/README.md#task-routing) to select and read the required skill, workflow, rules, and checklists. For work that spans modules, identify each affected boundary and the required module-specific verification.
4. Inspect the current implementation and user changes. Assess the impact on affected modules, product artifacts, security, compatibility, documentation, and tests. Make the smallest coherent change and preserve unrelated edits.

Changes to `AGENTS.md`, `.agents/`, or the governance validators use the governance-maintenance route in [`.agents/README.md`](.agents/README.md#governance-maintenance). Treat rule, gate, role-authority, workflow, and validator changes as material governance changes rather than documentation-only corrections.

A literal typo, spelling, or existing-link correction that leaves requirements, rules, and behavior intact may use the [documentation-only route](.agents/README.md#documentation-only-corrections) without loading unrelated context or selecting a skill and delivery workflow. Read every applicable scoped instruction and verify the edited text or link.

## Repository boundaries

- `packages/`: reusable build inputs; no product-specific policy.
- `themes/`: independently distributable presentation products.
- `plugins/`: independently distributable persistent functionality.
- `tools/`: build-time automation; never a product runtime dependency.
- `tests/`: cross-module verification; source-local tests MAY live beside code later.
- `infrastructure/`: reproducible development/CI environment definitions.
- `docs/` holds durable knowledge. `.agents/` holds permanent AI engineering instructions, reusable context, and governance tooling.
- `artifacts/` holds transient execution evidence. `dist/` holds generated commercial packages.

Use a system temporary directory for disposable scratch files. The repository defines no scratch-file convention under `.agents/runtime/`. Generated dependencies, transient evidence, and build products MUST follow [`.gitignore`](.gitignore). Approved release reports and durable evidence MAY be versioned.

Dependencies MUST follow [module boundaries](docs/architecture/module-boundaries.md), remain acyclic, and use explicit contracts. Product overrides belong in product directories, not shared packages.

## Mandatory engineering rules

Follow all files in `.agents/rules/`. Use readable, typed PHP where useful; WordPress naming, escaping, sanitization, capability, nonce, i18n, and asset APIs; semantic tokens; accessible responsive output; and minimal JavaScript. Never hardcode credentials, modify WordPress core, add unapproved licenses/assets, fabricate validation, or bypass a mandatory failure.

Apply the [human readability rule](.agents/rules/documentation-standards.md#human-readability) to all human-facing documents, including agent instructions and handoffs. Record the required review outcome before declaring the document change complete.

Update durable documentation and ADRs for architectural decisions. Commits, pushes, publishing, deployment, and destructive Git commands require explicit authorization under the [Git rules](.agents/rules/git-standards.md).

## Quality gates and definition of done

For repository changes, run [the baseline quality gates](.agents/scripts/run-quality-gates.sh) plus the applicable module and package checks. The baseline runner covers repository structure, Bash syntax, and credential indicators. Run product and release checks separately when required by the workflow. Theme/package changes require clean-install and generated-artifact checks before release. Tests MUST trace to acceptance criteria and cover changed behavior proportionately.

A change is done only when the applicable [Definition of Done](.agents/checklists/definition-of-done.md) and module acceptance criteria are satisfied. Report changed paths, checks and commands, outcomes, evidence, and residual risks. Use [TEST-005](.agents/rules/testing-standards.md) to distinguish passed, failed, blocked, out-of-scope, and intentionally unexecuted checks. A baseline pass confirms only the checks that ran and passed. Tie release evidence to the exact candidate when a release workflow applies.

If requirements, authority, dependencies, or safe validation are missing, mark the affected activity `BLOCKED`, continue independent work, and request the minimum decision or input needed.

