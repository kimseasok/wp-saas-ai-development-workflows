# Proposed technology stack

- **Status:** Proposed for the factory; adopted versions apply only where an ADR says so
- **Reviewed:** 2026-12-24
- **Decision authority:** Repository maintainer with Product Manager and Software Architect

## Purpose

This document records the intended technology categories for the WordPress Theme Factory without introducing dependencies or claiming an untested compatibility matrix. A tool becomes required only through an approved ADR, package manifest, supported-version policy, and executed compatibility evidence.

## Product and framework technologies

| Area | Proposed technology | Intended use | Phase 00 position |
|---|---|---|---|
| Server language | PHP 8.2 or newer | Theme/plugin PHP and WordPress integration | Minimum remains subject to the commercial compatibility matrix. The internal starter uses the separate ADR-0011 baseline. |
| CMS | WordPress block themes and Full Site Editing | Standalone presentation products | Prefer current native WordPress APIs and supported core behavior. |
| Editor | Gutenberg Block API and native blocks | Blocks, patterns, editor components, templates, and parts | Add custom blocks only when native blocks cannot meet approved requirements. |
| Theme configuration | `theme.json` | Settings, styles, presets, and editor/frontend consistency | Treat generated configuration as a versioned product contract. |
| Browser language | TypeScript | Typed editor and tooling code where justified | No root toolchain is introduced in Phase 00. |
| Editor UI | React through WordPress packages | Gutenberg editor components | Use WordPress-provided compatibility boundaries rather than a separate runtime React copy. |
| Styling | Native CSS and CSS custom properties | Runtime styling and semantic token output | Use PostCSS only where an approved transform provides current value. |
| PHP dependencies | Composer | Development and PHP package dependency management | Introduce with a lockfile and approved version/license policy when a package requires it. |
| JavaScript workspace | pnpm Workspaces | Monorepo JavaScript package management | Deferred until multiple packages justify a root workspace; require a committed lockfile. |
| Gutenberg builds | WordPress Scripts | WordPress-specific block/editor builds | Prefer for supported Gutenberg conventions when custom blocks are authorized. |
| Standalone builds | Vite | Appropriate development tools and isolated asset pipelines | Use only where it does not duplicate WordPress Scripts or create runtime coupling. |

## Development, test, and release technologies

| Area | Proposed technology | Gate before adoption |
|---|---|---|
| Local environment | Docker Compose and WP-CLI | Pin images/tools, document cleanup, and verify the supported environment. |
| PHP verification | PHPUnit, PHPStan, PHP_CodeSniffer, and WordPress Coding Standards | Approve PHP/WordPress compatibility and lock development dependencies. |
| Frontend verification | ESLint and Stylelint | Approve TypeScript/CSS configuration and lock the toolchain. |
| Browser acceptance | Playwright | Define supported browsers, viewports, fixtures, and retained evidence. |
| Accessibility | axe-core plus manual keyboard/semantics checks | Approve accessibility target and test cases; automated scans never replace manual review. |
| Performance | Lighthouse CI plus named budgets | Approve pages, device/network profile, budgets, and evidence retention. |
| Continuous integration | GitHub Actions or GitLab CI | Select from the actual repository hosting and security/retention requirements. |

## Adopted internal-starter baseline

[ADR-0011](../adr/0011-phase-01-starter-baseline.md) adopts WordPress 7.2.0, PHP 8.5 with Apache, MariaDB 10.11, WP-CLI 3.0.1, Node 22 for build tools, declarative JSON, and JSON Schema Draft 2020-12 for the internal starter. Those choices do not establish minimum commercial support or require every proposed tool above.

## Decision rules

- Do not add a dependency solely to complete the scaffold.
- Verify compatibility, maintenance status, security posture, and license before selecting a version.
- Commit the appropriate lockfile with each package-manager manifest.
- Keep development and build dependencies out of commercial ZIP files.
- Prefer native WordPress/Gutenberg capability over proprietary duplication.
- Record material version, provider, or toolchain choices in an ADR with migration and validation requirements.

## Open decisions

The commercial WordPress/PHP matrix, root workspace manager, build-tool split, browser matrix, CI provider, accessibility target, performance budgets, and dependency update policy remain Proposed. The relevant owner must approve each choice before it becomes a release requirement.

