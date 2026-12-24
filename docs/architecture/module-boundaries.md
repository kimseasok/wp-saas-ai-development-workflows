# Module Boundaries

**Status:** Proposed contracts; directories established.

```mermaid
flowchart TD
  Utils[shared-utils] --> Core[theme-core]
  Utils --> Design[design-system]
  Design --> Blocks[block-library]
  Core --> Blocks
  Design --> Patterns[pattern-library]
  Blocks --> Patterns
  Patterns --> Templates[template-library]
  Blocks --> Templates
  Core --> Integrations[integration-library]
  Packages[Packages above] --> Tools[build tools consume]
  Config[theme product config] --> Tools
  Tools --> Generated[generated theme/plugin]
```

Arrows mean “may be consumed by,” not current implementation. Packages never depend on themes, plugins, or tools. Tools may consume packages and configuration but must not be bundled as runtime dependencies. Themes may receive compiled/copied package output. Plugins remain standalone and communicate through documented WordPress hooks/APIs, never theme internals.

`demo-engine` requires design before placement in the graph: build-time demo preparation may be a package; persistent imports belong to `plugins/demo-importer`. New cross-boundary dependencies require architecture review and possibly an ADR.

