# System Overview

**Status:** Foundation established and a minimal internal starter slice implemented. The generalized factory, companion plugins, commercial products, and public release process remain proposed.

The Theme Factory will convert validated product configuration and reusable source modules into independently installable WordPress themes and plugins. Internal tooling is a build concern; WordPress never loads the monorepo at product runtime.

```mermaid
flowchart LR
  Team[Developers and AI-assisted workflows] --> Repo[Internal monorepo]
  Repo --> Build[Build-time tools]
  Build --> Theme[Standalone theme ZIP]
  Build --> Plugin[Standalone plugin ZIP]
  Theme --> WP[Customer WordPress]
  Plugin --> WP
  WP --> Editor[Site Editor / Gutenberg]
  Marketplace[Marketplace or distribution channel] -. explicit release .-> Theme
  Marketplace -. explicit release .-> Plugin
```

Core qualities are reproducibility, native WordPress compatibility, clear theme/plugin separation, product independence, accessible design, secure defaults, and evidence-based releases. The Phase 01 starter exercises configuration, build, packaging, and a local environment; independent exact-ZIP QA is still required before an internal handoff.

## AI-assisted lifecycle

```mermaid
flowchart LR
  Request --> Route[Read AGENTS; select skill/workflow]
  Route --> Ready[Definition of Ready]
  Ready --> Design[Design and ADR]
  Design --> Implement
  Implement --> Review[Code and specialist review]
  Review --> QA
  QA --> Done[Definition of Done]
  Done --> Release[Release workflow when authorized]
```

