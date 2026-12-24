# ADR-0011 · Phase 01 starter baseline

Date 2026-12-24. Status **Adopted for the internal starter**. The implementation exists, but retained independent runtime verification is absent from this checkout. The repository maintainer owns scope decisions, and the Software Architect owns the compatibility and configuration contract. This record does not change the approval status of the original ten architecture proposals.

## Context and drivers

The first implementation slice needs one reproducible reference platform, a portable configuration contract, clear scope boundaries, and a clean-install test path. It should prove build-time composition before introducing commercial products, additional browser targets, or orchestration infrastructure.

## Decision

- Run the reference site using WordPress 7.2.0, its bundled block editor, PHP 8.5 with Apache, and MariaDB 10.11.20. Pin the immutable Official Image references in the [Compose definition](../../infrastructure/docker/compose.yml).
- Use Docker Engine with the Compose plugin. Isolate the site in a project-scoped network and volumes. Publish only the web port on loopback. Use the pinned WP-CLI helper to operate the same installation.
- Use declarative JSON with a versioned JSON Schema Draft 2020-12 and an explicit integer format version. The Product Manager defines the starter scope. The Software Architect leads selection of the exact validator release and lock before implementation of the config pipeline. Begin with product identity, semantic token overrides, and allowlisted pattern/template identifiers. Reject unknown keys, invalid references, and secrets. Keep source paths and executable extensions out of the document. Use the precedence described in [configuration architecture](../architecture/configuration-architecture.md).
- Use `WpThemeFactory\ThemeCore` in internal PHP source and `wptf_` for internal unnamespaced PHP symbols. A generated theme must use product-specific runtime identifiers where needed to avoid collision. The starter slug/text domain is `starter`; reserve `wptf_starter_` for starter globals and `wptf-starter-` for starter asset handles when a prefix is needed.
- Use exactly one reference product and two inputs that vary token/config values. Use core blocks, plain CSS, native block templates, and minimal PHP. No build-time Node, Composer or Gutenberg plugin is required for the first environment slice. Introduce a tool only when a feature needs it and record its supported version and lock at that stage.

## Alternatives and consequences

A broad support matrix would add tests before the first reference installation works. Local host tooling or an unpinned Compose setup would reduce setup effort but make the reference harder to reproduce. YAML and executable PHP configuration add surface area for parsing or execution. Strict versioned JSON creates a deliberate migration cost and provides easier fixtures and validation.

Host publication is loopback-only and uses disposable non-production data. The local development baseline is distinct from a future hosting support policy. License choice, market target, CI provider, and additional browser/performance coverage remain future product decisions.

## Validation

Complete the environment and schema gates before consuming them. Verify the actual versions inside the deployed containers, render two deterministic variants, then independently install, activate and exercise the exact starter ZIP identified by SHA-256. Supersede the matrix by amending this decision and its digest evidence together. Record runtime results under the [QA evidence index](../qa/README.md); implementation status is summarized in [current state](../../.agents/context/current-state.md).
