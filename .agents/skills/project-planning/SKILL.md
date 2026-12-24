---
name: project-planning
description: Turn a product or engineering request into bounded requirements, measurable acceptance criteria, dependencies, risks, and an executable plan before implementation.
---
# Project Planning
## Purpose
Create decision-ready plans without claiming implementation.
## When to Use
New initiatives, unclear requirements, cross-module work, or material scope changes.
## When Not to Use
Pure execution against an approved, current plan.
## Required Context
Business goal, users, current repository state, constraints, owner, and decision deadline.
## Preconditions
Authority to analyze; otherwise mark decisions proposed.
## Required References
Root/scoped instructions, `workflows/develop-feature.md`, architecture/documentation rules, Definition of Ready, and PRD/plan templates.
## Inputs
Request, known exclusions, dependencies, risks, compatibility targets, and evidence.
## Workflow

1. Separate verified facts, assumptions and open decisions. Link each decision to its owner.
2. Define the outcome, affected users, scope and exclusions.
3. Assign stable requirement and acceptance IDs. State the observable outcome and validation method for each.
4. Order delivery by dependencies and identify independent slices that can proceed around blockers.
5. Evaluate Definition of Ready and report the evidence or approval needed for any blocked slice.

## Decision Rules
Prefer the smallest valuable scope; do not convert assumptions into requirements; escalate irreversible or product decisions.
## Implementation Standards
Use stable requirement IDs, explicit statuses, ISO dates, and links to source evidence.
## Validation
Check traceability, measurable criteria, ownership, feasibility, exclusions, and absence of hidden dependencies.
## Expected Outputs
PRD or task brief, implementation plan, decision log, and readiness status.
## Acceptance Criteria
Every in-scope requirement has an owner, validation method, and exit condition; blockers are explicit.
## Failure and Blocker Handling
Continue planning unaffected areas; mark unknowns `BLOCKED` and name the minimum decision or evidence required.

