---
name: block-development
description: Build or change Gutenberg blocks, variations, and deprecations with metadata-first registration and editor/frontend parity.
---
# Block Development
## Purpose
Create reusable, accessible Gutenberg behavior without corrupting saved content.
## When to Use
New custom blocks or changes to attributes, edit/save/render, styles, variations, or migrations.
## When Not to Use
A core block, pattern, or theme configuration can satisfy the requirement.
## Required Context
User need, content model, namespace, rendering mode, supported WordPress versions, and migration needs.
## Preconditions
Core-block alternative assessed; ownership and API are approved.
## Required References
Block scoped instructions, WordPress/coding/testing rules, `create-block`, code-review.
## Inputs
UX spec, block contract, attributes, examples, token contract, acceptance criteria.
## Workflow

1. Confirm ownership and document why core blocks or composition cannot meet the need.
2. Define metadata, attributes, supports, context and the saved-content or rendering contract.
3. Implement accessible editor and frontend behavior and register assets through WordPress.
4. For serialization changes, retain a saved-content fixture and verify it opens without recovery. Test any supported migration and a fresh insertion.
5. Validate rendering, transforms where supported, keyboard use, responsive output and the approved compatibility matrix.

## Decision Rules
Prefer core blocks/composition; use dynamic rendering only when server state is required; never silently rewrite user content.
## Implementation Standards
Metadata registration, unique namespace, minimal JS, localized strings, escaped dynamic output.
## Validation
Metadata/schema, JS/PHP checks, editor tests, frontend tests, a11y, backward-content fixtures.
## Expected Outputs
Block source, metadata, tests, migration notes, and usage docs.
## Acceptance Criteria
No console/PHP errors, invalid-block warnings, inaccessible controls, or undocumented compatibility breaks.
## Failure and Blocker Handling
Block breaking schema changes until a migration/deprecation strategy is approved.

