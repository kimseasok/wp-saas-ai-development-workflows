# Phase 00 architecture decisions

- **Status:** Complete inventory; decisions retain their recorded ADR status
- **Reviewed:** 2026-12-24
- **Decision authority:** Repository maintainer

## Outcome

Phase 00 establishes a build-time, configuration-driven monorepo whose generated themes and plugins are independently installable. Themes own presentation; plugins own persistent business behavior. Shared packages remain product-neutral, tools remain development-only, and generated products must not import the monorepo at runtime.

The ten requested decisions remain **Proposed** because no separate owner approval is recorded. Their presence documents direction; it does not convert proposals into approved architecture.

## Decision inventory

| ADR | Decision | Status | Phase 00 consequence |
|---|---|---|---|
| [0001](../../adr/0001-use-monorepo.md) | Use a monorepo | Proposed | Shared inputs, products, tools, tests, and infrastructure can evolve with explicit boundaries. |
| [0002](../../adr/0002-use-wordpress-block-themes.md) | Use WordPress block themes | Proposed | Native FSE, `theme.json`, templates, parts, patterns, and core blocks are the presentation baseline. |
| [0003](../../adr/0003-use-build-time-framework.md) | Use a build-time framework | Proposed | Commercial distributions cannot depend on internal source or tooling at runtime. |
| [0004](../../adr/0004-separate-theme-and-plugin.md) | Separate theme and plugin responsibilities | Proposed | Persistent behavior belongs in independently installable plugins. |
| [0005](../../adr/0005-configuration-driven-generation.md) | Use configuration-driven generation | Proposed | Inputs require schemas, versioning, validation, and deterministic transforms. |
| [0006](../../adr/0006-use-native-gutenberg-patterns.md) | Prefer native Gutenberg patterns | Proposed | Native capabilities precede proprietary equivalents. |
| [0007](../../adr/0007-design-token-architecture.md) | Use semantic design tokens | Proposed | Shared token semantics support distinct product configuration without copied designs. |
| [0008](../../adr/0008-independent-product-versioning.md) | Version products independently | Proposed | Themes and plugins can release without a monorepo-wide product version. |
| [0009](../../adr/0009-generated-artifact-testing.md) | Test generated artifacts | Proposed | Source tests alone cannot establish release readiness; the exact ZIP needs acceptance evidence. |
| [0010](../../adr/0010-ai-engineering-governance.md) | Use repository-local AI engineering governance | Proposed | Skills, workflows, rules, and gates are versioned alongside source. |

[ADR-0011](../../adr/0011-phase-01-starter-baseline.md) is a later decision adopted for the internal starter. It is not part of the requested Phase 00 decision set and does not approve a commercial compatibility matrix.

## Boundary model

| Boundary | Owner | Allowed direction | Prohibited coupling |
|---|---|---|---|
| `packages/` | Shared framework inputs | May depend on lower-level product-neutral packages | Products, build tools, or product-specific policy |
| `tools/` | Build-time automation | May consume packages and product configuration | Inclusion in a product runtime |
| `themes/` | Presentation products | May consume generated/bundled presentation inputs and optional plugin contracts | Persistent business data or internal monorepo runtime imports |
| `plugins/` | Persistent behavior | May expose explicit WordPress integration contracts | Theme-dependent operation |
| `infrastructure/` and `tests/` | Development and verification | May exercise source and generated artifacts | Distribution inside product ZIPs |
| `dist/` | Candidate distributions | Contains generated standalone archives | Development dependencies, credentials, or source tooling |

See [module boundaries](../../architecture/module-boundaries.md) and [dependency rules](../../architecture/dependency-rules.md) for the maintained normative model.

## Open decisions

The following choices remain outside Phase 00 approval and require their named owner before they constrain commercial products:

- Repository and product licensing policy: repository maintainer with legal/product review.
- Commercial WordPress, PHP, browser, and hosting compatibility matrix: Product Manager and Software Architect.
- Named marketplace and its current rules: Product Manager and Release Engineer.
- CI provider and remote release process: repository maintainer and Release Engineer.
- Public support, upgrade, and deprecation policy: Product Manager.

These decisions do not block the initialization foundation. They do block claims about commercial, marketplace, or production readiness.

## Architecture review result

**PASSED for Phase 00 scope.** Responsibilities are separated, dependency direction is explicit and acyclic by policy, proposals are visibly provisional, and no runtime tooling dependency was introduced by this closure. Runtime and exact-candidate verification remain future product gates.

