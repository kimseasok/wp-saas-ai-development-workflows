---
name: plugin-development
description: Implement standalone WordPress companion plugins for persistent functionality, data, capabilities, integrations, and lifecycle behavior.
---
# Plugin Development
## Purpose
Keep business behavior portable across themes and safe through lifecycle events.
## When to Use
Data storage, APIs, roles/capabilities, jobs, imports, or functionality that must survive theme changes.
## When Not to Use
Pure presentation or build-only automation.
## Required Context
Functional requirements, data model, lifecycle, permissions, privacy, integrations, and compatibility.
## Preconditions
Theme/plugin separation confirmed; migration and uninstall policy defined.
## Required References
Plugin instructions, WordPress/security rules, `create-plugin`, code-review and Definition of Done.
## Inputs
Contracts, schemas, roles, endpoints/hooks, failure behavior, acceptance criteria.
## Workflow

1. Define public contracts, stored data, role requirements and lifecycle ownership.
2. Design repeatable migrations and explicit data-retention rules before changing the schema.
3. Implement native APIs with server-side authorization, validation, sanitization and context-specific escaping.
4. Verify activation, upgrade, deactivation and authorized uninstall on supported versions. Exercise permission denial and migration failure with synthetic data.
5. Confirm operation with a different active theme and retain evidence for the exact package when applicable.

## Decision Rules
Least privilege; no theme dependency; preserve user data by default unless explicit uninstall consent.
## Implementation Standards
Prepared queries, explicit errors, privacy-aware logs, localized strings, conditional asset loading.
## Validation
PHP/static/coding checks; unit, integration, lifecycle, authorization, and clean-install tests.
## Expected Outputs
Plugin source, contracts, migrations, tests, documentation, package evidence.
## Acceptance Criteria
Independent activation/deactivation succeeds without data loss, privilege bypass, or theme dependency.
## Failure and Blocker Handling
Block data/auth changes without approved migration, recovery, and permission models.

