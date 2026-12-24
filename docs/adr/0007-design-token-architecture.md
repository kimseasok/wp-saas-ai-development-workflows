# ADR-0007: Use Layered Semantic Design Tokens

- **Date:** 2026-12-24
- **Status:** Proposed

## Context and drivers
Shared components need consistency while commercial themes require distinct identities and accessible defaults.
## Alternatives
Hardcoded styles cause duplication; primitive-only tokens leak implementation values; component-local themes hinder global composition.
## Decision
Use layered primitive, semantic, component, and product-alias tokens transformed to `theme.json` and CSS custom properties.
## Rationale and trade-offs
Safe product overrides and semantic consumption outweigh schema and mapping complexity.
## Consequences
Token naming, type/range validation, fallbacks, contrast checks, deprecation, and editor/frontend parity are mandatory. Brand values remain product configuration.
## Validation
At least two product identities must render shared components accessibly without shared-code changes.

