# Planning Prompt

## Objective
Turn the supplied request into a bounded, traceable and executable plan.
## Required context
Take the user's request as the planning input. Record which requirements and decisions are confirmed, proposed, or missing, and identify the owner of each open decision. Load relevant [project context](../context/README.md) and confirm the current state from its sources. Provide the problem, users, desired outcome, constraints, authority, deadline, and known exclusions.
## Applicable workflow
Read [root instructions](../../AGENTS.md), applicable scoped instructions, [project-planning](../skills/project-planning/SKILL.md), [develop-feature](../workflows/develop-feature.md), architecture and documentation rules, and [Definition of Ready](../checklists/definition-of-ready.md). Add architecture-design for structural work.
## Expected outputs
Requirements/acceptance criteria, scope/exclusions, dependencies, risk/decision log, affected modules, staged implementation/validation plan, and readiness verdict.
## Restrictions
Do not implement, invent approvals, select arbitrary dependency versions, or mark assumptions as facts.
## Validation requirements
Apply Definition of Ready; show traceability and explicit `BLOCKED` items with owners.

