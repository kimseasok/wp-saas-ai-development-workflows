# Architecture Rules

Applies to every module and generated product.

- **ARCH-001 — Build-time composition:** Framework packages and tools MUST primarily compose products at build time; generated themes and plugins MUST operate without access to this monorepo. Rationale: standalone distribution.
- **ARCH-002 — Theme/plugin boundary:** Themes MUST own presentation; persistent data and business behavior MUST reside in plugins. Rationale: behavior survives theme changes.
- **ARCH-003 — Explicit boundaries:** Modules MUST expose documented contracts and MUST NOT reach into another module's internals. Rationale: independent evolution.
- **ARCH-004 — Acyclic direction:** Dependencies MUST be explicit, minimal, unidirectional, and cycle-free. Shared packages MUST NOT depend on products or tools. Neither a release exception nor time pressure waives this boundary. Rationale: deterministic builds.
- **ARCH-005 — Reuse and overrides:** Reusable capability SHOULD precede duplication; product-specific configuration/overrides MUST remain outside shared framework code. Rationale: reuse without product coupling.
- **ARCH-006 — Runtime minimalism:** Product runtimes MUST bundle required code and SHOULD minimize third-party/runtime dependencies. Rationale: reliability and performance.
- **ARCH-007 — Configuration-driven products:** Generation MUST use validated, versioned configuration and deterministic transforms. Rationale: reproducibility.
- **ARCH-008 — Decisions:** Material boundary, contract, storage, compatibility, or dependency choices MUST have an ADR and migration/validation plan. Rationale: traceability.

