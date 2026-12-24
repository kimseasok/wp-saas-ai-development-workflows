# Create Framework Workflow
## Objective
Add or change reusable build-time framework capability with stable boundaries.
## Applicability
Shared packages, schemas, generators, or cross-product contracts.
## Required Inputs
Ready requirements, technical design, consumers, compatibility and migration constraints.
## Preconditions
Scope and proposed boundaries have recorded decisions from authorized owners, or the undecided portions remain `BLOCKED`. Assigning Product Manager or Software Architect responsibilities does not itself supply approval.
## Responsible Roles
Architect owns design; relevant developers implement; QA verifies; Security reviews risky surfaces.
## Required Skills
`project-planning`, `architecture-design`, relevant implementation and review skills.
## Execution Stages

1. Record current consumers and link proposed contracts, dependency direction, and migration in the design or ADR. Obtain required decisions from the owners.
2. Add consumer fixtures for the public input/output contract. Implement reusable build-time capability and keep product overrides in product directories.
3. Verify deterministic output and test supported migration paths. Inspect generated products for workspace imports and internal tooling.
4. Hand off the versioned contract, affected consumers, evidence and updated documentation.

## Validation Gates
Definition of Ready; architecture-review before implementation; code-review and Definition of Done before merge readiness.
## Expected Deliverables
Design, ADR, implementation, tests, migration/usage docs, evidence.
## Failure Handling
Stop dependency cycles, runtime tool coupling, or breaking contracts without migration; report owner and options.
## Exit Criteria
Approved contract is reusable, deterministic, documented, tested, and has no product/runtime dependency.

