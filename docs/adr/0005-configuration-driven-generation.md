# ADR-0005: Use Configuration-Driven Generation

- **Date:** 2026-12-24
- **Status:** Proposed

## Context and drivers
Multiple distinct themes need repeatable composition without forks of shared source.
## Alternatives
Manual assembly is flexible but error-prone; code forks isolate products but duplicate fixes; unrestricted scripts are difficult to validate securely.
## Decision
Use versioned, validated declarative product configuration as the primary generation input.
## Rationale and trade-offs
Reproducibility and scale outweigh schema/migration maintenance and limits on arbitrary customization.
## Consequences
Strict schemas, precedence, migrations, deterministic transforms, safe defaults, and product-layer escape hatches are needed. Secrets are prohibited.
## Validation
Generate two visually distinct starter configurations and verify schema errors and stable repeated output.

