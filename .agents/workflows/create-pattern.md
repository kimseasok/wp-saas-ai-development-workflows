# Create Pattern Workflow
## Objective
Create a portable, editable, responsive and licensed block pattern.
## Applicability
New/revised reusable content composition.
## Required Inputs
Purpose, layout, target themes, block/token inventory, content and assets.
## Preconditions
Asset rights and required block availability confirmed.
## Responsible Roles
Designer owns composition; WordPress Developer markup; QA verifies.
## Required Skills
`pattern-development`, `design-system`, `accessibility-review`.
## Execution Stages

1. Define the intended journey, editable regions, available blocks and token contracts for target themes.
2. Verify asset rights and implement namespaced markup with representative content.
3. Insert and edit the pattern in supported contexts. Verify responsive and keyboard behavior, contrast and the expected fallback when an optional dependency is absent.
4. Hand off preview and insertion evidence, the dependency and asset inventory, and usage constraints.

## Validation Gates
Design/WordPress/licensing rules and theme-quality checklist.
## Expected Deliverables
Pattern, metadata, preview evidence, license/usage notes.
## Failure Handling
Replace unknown assets and stop on parser recovery or unavailable required blocks.
## Exit Criteria
Pattern inserts cleanly and remains coherent/editable in supported themes.

