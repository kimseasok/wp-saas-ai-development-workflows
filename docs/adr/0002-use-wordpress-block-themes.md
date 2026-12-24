# ADR-0002: Use Native WordPress Block Themes

- **Date:** 2026-12-24
- **Status:** Proposed

## Context and drivers
Products need Full Site Editing, native customization, Gutenberg interoperability, and lower proprietary runtime burden.
## Alternatives
Classic themes offer legacy compatibility but reduce FSE capability; a custom page builder creates lock-in; hybrid themes increase dual-system complexity.
## Decision
New theme products will use native block themes, `theme.json`, templates, parts, patterns, and core blocks where practical.
## Rationale and trade-offs
Native authoring and ecosystem alignment are favored, accepting a compatibility matrix and Gutenberg evolution work.
## Consequences
Saved-content stability, editor/frontend parity, and WordPress-version testing become mandatory. Custom blocks require justification.
## Validation
Phase 01 starter theme must cleanly activate and support Site Editor journeys on selected versions.

