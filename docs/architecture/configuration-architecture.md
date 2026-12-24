# Configuration Architecture

**Status:** Starter v1 implemented. General configuration principles remain proposed. [ADR-0011](../adr/0011-phase-01-starter-baseline.md) selects declarative JSON and JSON Schema Draft 2020-12. The [schema](../../tools/validator/starter-v1.schema.json) deliberately constrains the starter to one product, an allowlisted template and pattern, and three semantic color tokens.

Product configuration should declare identity, versions, compatibility, feature selection, tokens, patterns/templates, integrations, demo content references, build options, and package exclusions. It must not contain secrets or executable arbitrary code.

Configuration requires a versioned machine-readable schema, strict unknown-key handling, safe defaults, cross-field validation, normalized deterministic output, actionable path-specific errors, and migrations between schema versions. Precedence should be explicit: framework defaults → reusable preset → product configuration → approved build override. Runtime user customizations are not build inputs and must not be overwritten during upgrades.

Generated files should include provenance without leaking local paths. Phase 01 must pin a compatible validator and verify at least two distinct configurations before treating the abstraction as stable.

The internal starter uses the [Ajv Draft 2020-12 API](https://ajv.js.org/json-schema.html#draft-2020-12-breaking) at 8.20.0, locked with its transitive dependencies under `tools/validator`. The validator and assembly tools run on Node 22 at build time. They validate schema and contrast before any files are written. Product values override the three Design System defaults. The builder assembles the fixed allowlisted inputs, generates theme.json, and compiles Theme Core setup into the starter namespace. The Python packager writes fixed ZIP metadata and ships only allowlisted runtime files. The internal artifact has no reference back to the workspace.

