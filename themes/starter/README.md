# Starter Theme

Internal Phase 01 reference for the [adopted WordPress/PHP baseline](../../docs/adr/0011-phase-01-starter-baseline.md). The builder packages the native template hierarchy, shared header and footer, editable patterns and a Warm style variation. The alternate input selects the same product with different token values.

## Build and inspect

Use Node 22, pnpm 10.34.7, and Python 3.9 or newer. Run from the repository root.

```bash
pnpm install --frozen-lockfile
node tools/validator/provision-theme-schema.mjs
node --test tests/unit/starter-config.test.mjs
node tools/validator/validate-starter.mjs themes/starter/starter.json
node tools/builder/build-starter.mjs themes/starter/starter.json dist/starter
python3 -B tools/packager/pack-starter.py dist/starter dist/starter-0.1.0.zip
.agents/scripts/verify-release.sh dist/starter-0.1.0.zip --version 0.1.0
python3 -B tools/packager/pack-starter.py --inspect dist/starter-0.1.0.zip
```

Build destinations must be new. Use distinct scratch directories to compare separate builds or the warm variant. The ZIP is deterministic and contains the standalone theme files. Install the ZIP on a fresh instance of the [local environment](../../infrastructure/README.md) and retain the SHA-256 with the evidence.

## Configuration and assets

JSON v1 allows the fixed starter identity, the `index` template, the optional `intro` pattern, and three semantic hex color overrides. Defaults come from the Design System. Replace the surface and both foreground colors together when needed to preserve at least 4.5:1 text and link contrast. The warm build input sets a separate base palette from the `Warm` Site Editor variation bundled in both ZIPs. WordPress stores Site Editor changes independently from these build inputs. [Design System contract](../../docs/adr/0014-design-system-contract.md)

The theme contains project-authored templates, pattern markup, setup and token values. It uses bundled WordPress blocks and the system font stack. It includes no external fonts, media, or runtime packages. The root license decision remains with the repository owner. The [internal acceptance route](../../.agents/workflows/release-theme.md) governs handoff.

## Changelog

- **0.1.0** — Initial internal reference theme and two deterministic palette configurations.

