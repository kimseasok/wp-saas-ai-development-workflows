# Implementation Prompt

## Objective
Implement the approved scope as the smallest coherent, tested change.
## Required context
Use [project context](../context/README.md) to locate target paths, scope instructions, and compatibility sources. Provide the ready task, design or ADRs, current user changes, and acceptance criteria. Inspect the actual files before changing them.
## Applicable workflow
Read [root instructions](../../AGENTS.md) and all applicable scoped instructions from parent to target. Use the [routing index](../README.md#task-routing) to load the implementation skill, workflow, rules and review gates. Check [Definition of Done](../checklists/definition-of-done.md) at handoff.
## Expected outputs
Report each acceptance criterion with its changed path and verification result. Include applicable tests, migrations, and documentation. If a criterion is blocked, give the reason, the smallest missing input or decision, and the unaffected work completed.
## Restrictions
Preserve user work; do not expand scope, install speculative dependencies, weaken gates, publish, or fabricate results.
## Validation requirements
Run applicable quality gates and tests; identify the tested revision/artifact. Preserve console `SKIPPED` messages in command output, but translate them to `NOT_APPLICABLE`, `BLOCKED`, or `NOT_EXECUTED` with reasons in durable evidence under TEST-005.

