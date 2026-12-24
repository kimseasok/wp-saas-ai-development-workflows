# ADR-0008: Version Products Independently

- **Date:** 2026-12-24
- **Status:** Proposed

## Context and drivers
Themes/plugins have different consumers, changes, approval timelines, and distribution channels.
## Alternatives
Lockstep monorepo versions simplify coordination but force unrelated releases; date-only versions are less semantically informative; unversioned artifacts are untraceable.
## Decision
Each distributable theme/plugin will have its own semantic version and changelog; internal packages may adopt a separate policy later.
## Rationale and trade-offs
Release autonomy outweighs compatibility-matrix and automation complexity.
## Consequences
Metadata, ZIP name, changelog, manifest, upgrade tests, and integration compatibility must agree per product.
## Validation
Release validator must detect version mismatches; CI must build only affected products without assuming lockstep.

