# Create Plugin Workflow
## Objective
Deliver standalone persistent WordPress functionality with safe lifecycle behavior.
## Applicability
Companion plugins, data, integrations, jobs, endpoints, or capabilities.
## Required Inputs
Requirements, data/permission model, APIs, compatibility, migration/uninstall policy.
## Preconditions
Theme/plugin separation and Definition of Ready approved.
## Responsible Roles
Architect contracts; WordPress Developer implementation; Security review; QA verification.
## Required Skills
`plugin-development`, `security-review`, `wordpress-testing`, `code-review`.
## Execution Stages

1. Record data ownership, public interfaces, capabilities, lifecycle and retention decisions before implementing storage.
2. Implement native APIs and authorization. Cover denied access, invalid input, repeatable upgrade, and recovery from a partial failure.
3. Exercise activation, upgrade, deactivation and the approved uninstall behavior. Repeat representative behavior with an unrelated active theme.
4. Hand off public contract docs and tested package identity where applicable, with independent QA and security evidence.

## Validation Gates
Architecture review for public/data contracts; code-review; Definition of Done.
## Expected Deliverables
Plugin source/package, schema/migrations, tests, API/admin docs, evidence.
## Failure Handling
Data-loss, privilege bypass, missing recovery, or theme coupling blocks acceptance.
## Exit Criteria
Plugin operates independently and safely through supported lifecycle paths.

