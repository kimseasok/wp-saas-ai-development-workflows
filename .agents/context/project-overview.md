# Project overview

The WordPress Theme Factory is an internal repository for composing independently installable WordPress block themes and companion plugins from reusable build-time modules. Its intended workflow serves maintainers and contributors working on source, generated products, and verification. The [system overview](../../docs/architecture/system-overview.md) describes the intended system and its implementation status.

- **Factory and product.** Internal packages and tools assemble a product at build time. The resulting theme or plugin has a standalone WordPress runtime. See [build-time architecture](../../docs/architecture/build-time-architecture.md) and [runtime architecture](../../docs/architecture/runtime-architecture.md).
- **Theme and companion plugin.** A theme owns presentation such as templates, patterns, styles, and assets. Persistent data and functionality that should survive a theme switch belong in a plugin. See [theme and plugin separation](../../docs/architecture/theme-plugin-separation.md).
- **Starter and commercial products.** The starter is the first internal reference theme used to exercise the local environment, configuration, and packaging flow. It contains one native template, a template part, a core-block pattern, and semantic tokens. See the [starter README](../../themes/starter/README.md) and [ADR-0011](../../docs/adr/0011-phase-01-starter-baseline.md).
- **Candidate and release.** A candidate is the exact ZIP identified by its SHA-256, manifest, and source identity. Inspection and QA refer to that ZIP. Scoped approval is a separate step, with external distribution requiring its own authorization. See [release-theme](../workflows/release-theme.md).

For current evidence of what exists, read [current state](current-state.md). For a proposed module or dependency, start with the [repository map](repository-map.md) and confirm the decision status before using a proposed contract.
