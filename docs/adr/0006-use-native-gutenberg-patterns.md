# ADR-0006: Prefer Native Gutenberg Patterns

- **Date:** 2026-12-24
- **Status:** Proposed

## Context and drivers
Reusable layouts should remain editable, portable, and compatible with the Site Editor.
## Alternatives
Custom blocks offer control but add JS/API maintenance; template-only layouts are less reusable; proprietary builders cause lock-in.
## Decision
Use native registered block patterns composed primarily of core blocks; add custom blocks only for unmet behavior.
## Rationale and trade-offs
Lower maintenance and content portability outweigh reduced bespoke control.
## Consequences
Patterns need token-based styling, valid markup, asset licensing, insertion/editing tests, and required-block declarations.
## Validation
Representative patterns must parse and insert without recovery, remain editable, and pass responsive/accessibility checks.

