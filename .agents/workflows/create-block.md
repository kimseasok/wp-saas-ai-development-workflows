# Create Block Workflow
## Objective
Deliver a justified, reusable Gutenberg block without content breakage.
## Applicability
New block or material block API/serialization change.
## Required Inputs
User need, UX, attributes, rendering model, namespace, compatibility and migration requirements.
## Preconditions
Core block/composition alternative rejected with rationale.
## Responsible Roles
Product scope; Architect contract; WordPress/Frontend developers; Designer; QA.
## Required Skills
`block-development`, `accessibility-review`, `code-review`, `wordpress-testing`.
## Execution Stages

1. Record the core-block alternative, acceptance cases, and block name, attributes, supports and rendering contract.
2. Add saved-content fixtures when serialization changes. Implement metadata, editor/render behavior, assets and any supported deprecations.
3. Test saved and newly inserted blocks, including invalid-content recovery avoidance, editor/frontend parity and applicable transforms.
4. Record supported versions, migration behavior, accessibility evidence and unresolved review findings in the handoff.

## Validation Gates
WordPress/coding/security rules; code-review; Definition of Done.
## Expected Deliverables
Block metadata/source, tests, migration notes, docs, evidence.
## Failure Handling
Invalid content, inaccessible controls, or unhandled saved-markup changes prevent progression.
## Exit Criteria
Block works across supported editor/frontend contexts with stable content.

