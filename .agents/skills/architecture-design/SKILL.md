---
name: architecture-design
description: Design or review module boundaries, contracts, dependency direction, build/runtime separation, and architecture decisions for cross-cutting or structural changes.
---
# Architecture Design
## Purpose
Produce coherent, testable technical designs and ADRs.
## When to Use
New modules, public contracts, dependency changes, generators, storage, or cross-product concerns.
## When Not to Use
An internal change that preserves approved contracts and boundaries.
## Required Context
Approved requirements, current architecture, consumers, compatibility, security, performance, and release constraints.
## Preconditions
Requirements are ready or gaps are explicitly recorded.
## Required References
Architecture documents/rules, dependency rules, `create-framework` or `refactor-module`, and architecture-review checklist.
## Inputs
Requirements, diagrams/code, dependency inventory, alternatives, and constraints.
## Workflow

1. Trace requirements and identify consumers and affected boundaries.
2. Compare viable options and state which constraints drive the recommendation.
3. Document the contract, ownership, dependency direction, compatibility and failure behavior.
4. Keep proposed decisions visibly provisional and link the actual approval when recorded.
5. Map transitions and rollback to validation cases and hand off to implementation only when authorized.

## Decision Rules
Prefer native WordPress, build-time composition, explicit contracts, acyclic dependencies, and reversible decisions.
## Implementation Standards
Diagrams reflect status; contracts define ownership, inputs, outputs, errors, and versioning.
## Validation
Run architecture review, dependency checks, threat considerations, compatibility analysis, and requirement traceability.
## Expected Outputs
Technical design, diagrams, ADRs, dependency impact, and validation plan.
## Acceptance Criteria
Boundaries and consequences are unambiguous; no circular/runtime tool dependency is introduced.
## Failure and Blocker Handling
Do not approve a design with unknown critical consumers or authority; document options and decision owner.

