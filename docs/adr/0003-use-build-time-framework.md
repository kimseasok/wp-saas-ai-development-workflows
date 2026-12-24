# ADR-0003: Use a Build-Time Framework

- **Date:** 2026-12-24
- **Status:** Proposed

## Context and drivers
Commercial themes must install independently without internal repository/tool access and should minimize runtime coupling.
## Alternatives
A shared runtime plugin reduces duplication but becomes a mandatory dependency; remote runtime services create availability/privacy risk; manual copying is irreproducible.
## Decision
Compose and compile framework capabilities primarily at build time, bundling required product runtime code/assets.
## Rationale and trade-offs
Standalone reliability outweighs larger artifacts and the need to rebuild products for shared fixes.
## Consequences
Deterministic generation, provenance, product-specific versioning, and generated-artifact tests are required; tools cannot leak into ZIPs.
## Validation
Build the same starter configuration twice and compare normalized output; install ZIP without monorepo/development dependencies.

