# Repository map

The directories below describe where work belongs. The [repository architecture](../../docs/architecture/repository-architecture.md) explains tracking and distribution. The [module boundary diagram](../../docs/architecture/module-boundaries.md) labels proposed dependencies separately from current implementation.

| Area | What belongs there | First source |
|---|---|---|
| `packages/` | Product-neutral framework inputs, including Theme Core, Design System, blocks, patterns, templates, and utilities | [Package instructions](../../packages/AGENTS.md) and [dependency rules](../../docs/architecture/dependency-rules.md) |
| `themes/` | Presentation products and product-specific settings, including the internal reference theme in `themes/starter/` | [Theme instructions](../../themes/AGENTS.md) and [starter scope](../../themes/starter/AGENTS.md) |
| `plugins/` | Independently installable persistent functionality and companion integrations | [Plugin instructions](../../plugins/AGENTS.md) and [theme/plugin separation](../../docs/architecture/theme-plugin-separation.md) |
| `tools/` | Internal build, scaffolding, packaging, and product validation | [Tool instructions](../../tools/AGENTS.md) and [build-time architecture](../../docs/architecture/build-time-architecture.md) |
| `infrastructure/` and `tests/` | Local/CI environment and repeatable verification | [Infrastructure instructions](../../infrastructure/AGENTS.md) and [test instructions](../../tests/AGENTS.md) |
| `scripts/` | Repository-level setup, including the artifact directory initializer | [Scripts README](../../scripts/README.md) |
| `.agents/` | Agent instructions, procedures, reusable project context, and repository validators | [Governance index](../README.md) |
| `docs/` | Architecture and ADRs, plans, historical audits, and durable verification evidence | [Documentation instructions](../../docs/AGENTS.md) |
| `artifacts/` and `dist/` | Transient evidence and generated ZIP candidates | [Artifact setup](../../scripts/README.md) and [release architecture](../../docs/architecture/release-architecture.md) |

The maintained scaffold includes [`.agents/context/`](README.md) and two Python helpers under `.agents/scripts/` for [Markdown checks](../scripts/check-documents.py) and [theme ZIP inspection](../scripts/check-theme-archive.py). The [structure validator](../scripts/validate-structure.sh) lists the required directories and files.

Some required directories are reserved for future work, such as [`tools/cli/`](../../tools/cli/README.md). Check the [current state](current-state.md) for implementation status. The `artifacts/` and `dist/` directories have scaffold markers. Their generated contents are ignored under [`.gitignore`](../../.gitignore).

Use the closest scoped instructions together with root and applicable ancestors. For example, start a starter-theme change with the root, theme, and starter instructions. For a design-token change, read the [Design System instructions](../../packages/design-system/AGENTS.md) and the [configuration architecture](../../docs/architecture/configuration-architecture.md).
