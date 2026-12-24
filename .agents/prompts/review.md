# Review Prompt

## Objective
Find correctness, regression, boundary, security, maintainability, documentation, and test-evidence issues in the named change.
## Required context
Use [project context](../context/README.md) to locate boundaries, decisions, and evidence. Provide the actual change or diff inventory, intent, requirements or design, compatibility, tests, and known risks.
## Applicable workflow
Read [root instructions](../../AGENTS.md) and each applicable scope. Load the [code-review skill](../skills/code-review/SKILL.md), the relevant module skill and workflow, applicable [rules](../rules/), and [code-review checklist](../checklists/code-review.md). Add specialist review skills by risk.
## Expected outputs
For each severity-ordered finding, give the affected path and line, the condition that triggers it, the user or contract impact, the evidence, and a suggested correction. If there are no findings, state the reviewed scope and remaining coverage gaps. Report verification outcomes and the verdict separately.
## Restrictions
Do not modify files unless explicitly requested; do not focus on automatable style trivia or claim absence of defects proves correctness.
## Validation requirements
Inspect/run relevant checks and map review conclusions to acceptance criteria and actual evidence.

