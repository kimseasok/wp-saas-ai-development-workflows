# ADR-0013 · Bundle Theme Core setup in the starter

**Accepted on 2026-12-24.** Following the architecture review, the maintainer confirmed approval of the revised contract and authorized implementation of the initial Theme Core scope. The Software Architect owns the design. [Phase 02 Theme Core plan](../planning/phase-02-theme-core.md)

## Context and decision

The starter already bundles a reusable function that enables native block styles. Its builder also embeds the WordPress hook registration in the generated entry point. Move that registration into the bundled Theme Core setup module and leave the product entry point responsible for loading and calling the module. This creates one place to define the setup behavior and preserves the starter's current WordPress hook, priority and theme support. The [Phase 01 baseline](0011-phase-01-starter-baseline.md) remains the compatibility target.

```mermaid
flowchart LR
    A[Validated starter configuration] --> B[Starter builder]
    C[Theme Core PHP source] --> B
    B --> D[Standalone starter ZIP]
    D --> E[Installed functions.php]
    E --> F[Installed inc/setup.php]
    F --> G[Native WordPress setup hook]
```

| Boundary | Accepted contract |
|---|---|
| Theme Core source | `packages/theme-core/setup.php` exposes `register_theme_setup(): void` in `WpThemeFactory\ThemeCore`. The function takes no arguments. It registers the existing `enable_block_styles` helper on `after_setup_theme` at priority `10`. In the generated starter, preserve the exact callback string `\WpThemeFactory\Starter\enable_block_styles`, including its leading backslash. Repeating registration before the hook fires leaves one callback entry by using the same identity and priority. WordPress's hook registry is the only registration state. The helper requests `wp-block-styles` when the hook runs. |
| Build and package | Consume the declared PHP source and validated starter configuration. Before creating output, fail with a nonzero exit and a diagnostic identifying the source or contract if the file is missing or unreadable, or the expected namespace declaration occurs zero times or more than once. Replace the single declaration with `WpThemeFactory\Starter`. Refuse an existing output directory. Generated PHP lint, a bootstrap-callability check, and a starter-specific check that the finished ZIP contains nonempty `functions.php` and `inc/setup.php` are required for candidate acceptance. |
| Installed theme | The generated `functions.php` guards WordPress entry, loads `__DIR__ . '/inc/setup.php'` with `require_once`, and invokes the product-namespaced bootstrap before `after_setup_theme` fires. Calling the bootstrap after that hook fires is outside its supported lifecycle. Independent QA installs the inspected ZIP on stock WordPress after verifying the expected SHA-256 immediately before installation. The WordPress runtime receives only the ZIP as theme input and runs without repository or test-plugin mounts. |
| Versions and dependencies | Retain starter configuration format v1 and the existing archive structure. Theme Core has no dependency on product code or tooling. The builder consumes the package and the starter inputs. The installed theme depends on WordPress and files in its own ZIP. This internal contract has one consumer and is governed by the starter's build and release history. |

## Alternatives and consequences

Keeping hook registration in the builder retains the existing small implementation but leaves setup ownership split. A common runtime plugin could centralize delivery, but would make activation depend on a separately installed product. Bundled Theme Core consolidates setup ownership and requires rebuilding each consumer to deliver a future shared fix.

The bootstrap accepts no user-controlled paths, changes no stored data and performs no network calls. Configuration validation and the fixed generated namespace remain at build time. The installed entry uses a package-local absolute include. Theme logic adds no new assets, queries, admin actions or plugin dependencies. Source-read and namespace-declaration failures stop before output creation. A refused existing output directory stays intact. For a failed runtime candidate, keep the previously verified Phase 01 artifact and rebuild after correction. No schema, theme slug, or database migration is planned.

## Verification and approval

P02-AC-01 verifies hook timing, repeat calls, and native support. P02-AC-02 and P02-AC-03 verify the build contract, deterministic package contents, and failure behavior. P02-AC-04 verifies the exact archive with runtime isolation and editor and frontend coverage. P02-AC-05 ties evidence for all 48 Phase 01 cases to the reviewed candidate. The accepted contract incorporates the architecture review's required changes. The author checked the lifecycle, failure conditions, evidence boundaries, and approval wording for DOC-007 readability. [Acceptance matrix](../planning/phase-02-theme-core.md#acceptance-and-test-design) · [Architecture review checklist](../../.agents/checklists/architecture-review.md)
