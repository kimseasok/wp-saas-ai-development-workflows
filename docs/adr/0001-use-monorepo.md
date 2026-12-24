# ADR-0001: Use a Monorepo

- **Date:** 2026-12-24
- **Status:** Proposed

## Context and drivers
Shared packages, product sources, tools, tests, and governance must evolve coherently while products release independently. Traceable cross-module changes and reuse are priorities.
## Alternatives
Separate repositories improve isolation but complicate atomic contract changes; a single deployable application repository contradicts independent products; ad hoc copying accelerates drift.
## Decision
Use one internal monorepo with explicit module boundaries and independent product versions/builds.
## Rationale and trade-offs
Atomic changes and shared tooling outweigh repository size and governance complexity. Boundaries must be enforced to prevent a distributed monolith.
## Consequences
Workspace tooling and CI can be centralized; products must never infer shared runtime deployment or synchronized versions. Ownership and affected-path checks will be needed.
## Validation
Phase 01 should prove independent starter-theme build/test and dependency-boundary checks.

