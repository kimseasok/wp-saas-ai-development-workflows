---
name: code-review
description: Review a focused change for correctness, regressions, boundary violations, maintainability, tests, security, and documentation before acceptance.
---
# Code Review
## Purpose
Find actionable defects and verify change readiness.
## When to Use
Material implementation and governance changes, including instructions, gates, and validators.
## When Not to Use
As a replacement for specialist security, accessibility, performance, or QA review.
## Required Context
Change diff/inventory, requirements, design, applicable instructions, and test evidence.
## Preconditions
Review target is identified and unrelated user changes are distinguishable.
## Required References
Coding/testing rules, applicable scoped instructions/workflow, code-review and Definition of Done checklists.
## Inputs
Files/diff, acceptance criteria, tests, known risks, compatibility matrix.
## Workflow

1. Confirm scope, criteria and the baseline for comparison.
2. For governance, trace entry points through roles, rules, workflows, checklists and templates. For implementation, trace changed behavior and consumers through failure and compatibility paths.
3. Match each material risk to a verification case and inspect the actual execution evidence. For changed prose, apply [DOC-007](../../rules/documentation-standards.md#human-readability) from the intended reader's perspective and record the result.
4. Report severity, location, triggering condition, impact, evidence and remediation for each finding.
5. Verify authorized fixes and disclose coverage gaps and residual risks.

## Decision Rules
Prioritize correctness and user impact; do not invent style findings already automated; absence of findings is not proof of correctness.
## Implementation Standards
Findings are specific, reproducible, scoped, and distinguish mandatory from optional.
## Validation
Run or inspect applicable gates; verify each acceptance criterion and unresolved finding status.
## Expected Outputs
Ordered findings, questions, test gaps, residual risks, and verdict.
## Acceptance Criteria
No unresolved critical/high finding; mandatory evidence exists; changed public contracts are documented.
## Failure and Blocker Handling
State review coverage limits and withhold approval if essential context or execution evidence is unavailable.

