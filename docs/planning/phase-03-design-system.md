# Phase 03 · Design System plan

**Approved on 2026-12-25.** The maintainer authorized implementation of this scope. The initial scope serves factory developers and starter editors. It centralizes demonstrated design foundations and preserves native styling and standalone operation. The Software Architect owns design, Design System and tooling developers own delivery, and the maintainer owns approval. [Accepted contract](../adr/0014-design-system-contract.md)

## Verified Phase 02 entry

GitHub main and the successful run matched commit acf6be35f65da9b8a8be269487f2816bdb99ec8f. ADR-0013 is Accepted. The 19-path source delta matched the retained manifest. Both reviewed ZIPs and the hosted artifact matched their recorded SHA-256 digests. Hosted JUnit recorded 10 tests and zero failures, errors or skips. The retained independent stock log records checksum verification, installation, native repeat-safe hook dispatch and 10 browser passes. The archive log records two identical builds for each variant. The Phase 02 report traces all five Phase 02 and 48 Phase 01 passes. Runtime and CI evidence was inspected for this planning review. External distribution remains unauthorized. [Phase 02 QA](../qa/phase-02-theme-core.md) · [ADR-0013](../adr/0013-theme-core-setup-contract.md) · [Phase 01 readiness](../qa/phase-01-independent-reverification/03-phase-02-readiness.md) · [Hosted run](https://github.com/kimseasok/wp-saas-ai-development-workflows/actions/runs/51564834039)

## Inventory and proposed native mappings

The internal reference is WordPress 7.2, PHP 8.5 and MariaDB 10.11. Node 22 builds, Ajv validates v1 inputs, and Python packages allowlisted files. Both retained ZIPs and actual build inputs support the inventory below. [Baseline](../adr/0011-phase-01-starter-baseline.md) · [Tokens](../../packages/design-system/tokens.mjs) · [Builder](../../tools/builder/build-starter.mjs) · [Validator](../../tools/validator/validate-starter.mjs) · [Default input](../../themes/starter/starter.json) · [Warm input](../../themes/starter/starter-warm.json)

| Layer | Verified behavior and proposed mapping |
|---|---|
| Palette | Default resolves surface, text and accent to #ffffff, #202631 and #17487d. Warm supplies #fff5e7, #372919 and #783b17. Preserve slug order, labels and the default-palette setting. Map these slots to native color presets for background, foreground, link and button use. There is no demonstrated secondary, muted or border role. |
| Typography | Both builds share system-ui, sans-serif under preset system, body line height 1.6 and heading line height 1.2. Move these native font and typography fields from the builder into shared definitions. Retain WordPress's font-size and weight defaults. Future justified font sizes would map to settings.typography.fontSizes with stable slugs and validated positive lengths. A demonstrated weight would use a validated native typography value. |
| Layout and spacing | Both builds use content width 42rem, wide width 66rem, root inline padding 1.25rem and ordered spacing units rem, %, px. Preserve native layout, root padding and units. Validate positive rem widths with content width no greater than wide, nonnegative padding and finite positive line heights. The starter has no declared spacing scale. A justified future scale would use settings.spacing.spacingSizes with stable slugs and validated lengths. |
| Global and component styles | Shared root and link defaults already live in Design System. Heading and button rules are assembled by the builder. Consolidate the reusable projections and preserve underlined links, heading line height and the button's accent/surface pairing. Neither ZIP defines block-specific settings or styles. Core behavior continues with the existing Theme Core hook. Add native settings.blocks or styles.blocks only for a demonstrated block need. Navigation, group-specific styling, border and radius tokens are outside this slice. |
| Native variation | Both ZIPs emit the same styles/alternate.json titled Warm with #fcf2df, #29241b and #684726. It has shared appearance, layout, spacing, root color and link fields and omits font, heading, button and template-part fields. Preserve this exact field coverage. Put the descriptor with starter product inputs. |
| Product behavior | The starter owns identity, template parts, templates and patterns. Existing integration checks discover the variation and confirm native block support. Browser tests verify Site Editor, a saved Global Styles edit and pattern publishing. Phase 03 adds actual variation selection, save and reload coverage. [Integration suite](../../tests/integration/starter-acceptance.php) · [Browser suite](../../tests/acceptance/starter.spec.mjs) |

The demonstrated reuse is the same design shape across two starter builds and a variation that shares part of that shape. Use one compiler and keep the product palette and variation inputs separate. Preserve configuration v1. Proprietary builders, custom blocks, complete pattern or template libraries, new demo themes, AI-generated designs, remote fonts or configuration, customer runtime settings, CLI expansion, commercial licensing infrastructure and marketplace work are outside scope.

## Architecture and compatibility

The existing Node builder consumes validated product inputs and shared resolution. The Design System returns native base and variation projections. The builder adds product-owned composition and bundles Theme Core. The existing packager creates the standalone ZIP. WordPress owns runtime customization and resolves saved user styles using its native behavior. The build neither reads nor modifies saved user data. [ADR-0014](../adr/0014-design-system-contract.md) · [WordPress style variation behavior](https://developer.wordpress.org/themes/global-settings-and-styles/style-variations/)

Target equivalent native payloads for the initial extraction, allowing serialization changes while requiring byte-identical repeat Phase 03 builds. Compare each candidate to its matching Phase 02 ZIP, including stable slugs and the existing non-design members. Record and obtain approval for any intentional design delta. Preserve Theme Core hook behavior, metadata, activation, native editor and saved customizations. Reassess the original 53 criteria on the candidate.

```mermaid
flowchart LR
  A[Shared foundations] --> C[Design System resolver]
  B[Validated v1 input and starter variation] --> C
  C --> D[Native base and variation JSON]
  D --> E[Existing starter builder]
  F[Product composition and Theme Core] --> E
  E --> G[Existing ZIP packager]
  G --> H[Standalone WordPress theme]
```

Use the WordPress 7.2 schema already identified by Phase 02 as the starting validation reference. Before wiring the gate, confirm its provenance and redistribution terms and choose a digest-pinned provisioned copy available to local and hosted runs. Keep the existing Ajv dependency and avoid falling back to the rolling schema.

## Acceptance and test plan

| Criterion | Required observable result |
|---|---|
| P03-AC-01 | Unit-test defaults, partial override inheritance, both palettes, fixed layout and typography, contrast, reference resolution, preset order, and isolation between successive resolutions. |
| P03-AC-02 | Reject missing final tokens, wrong types or units, null, unknown fields, duplicate collection identifiers, invalid references, insufficient contrast, malformed JSON and unsupported versions. Verify path-specific CLI errors and nonzero status before output creation. An existing target keeps its sentinel bytes. |
| P03-AC-03 | Validate base and variation from both ZIPs against the pinned WordPress 7.2 schema. Confirm native presets, layout, global styles and existing block support on live WordPress. |
| P03-AC-04 | Build both unchanged v1 inputs through the same compiler. Compare design payloads and non-design ZIP members with matching Phase 02 candidates. Confirm distinct palettes, stable identifiers and the common alternate file. |
| P03-AC-05 | Verify discovery of Warm on both ZIPs. Select and save through the native Site Editor, reload, then check effective editor and frontend colors. Start selection cases with fresh user styles. |
| P03-AC-06 | Build and package each input twice in fresh directories. Require byte-identical ZIPs per input, distinct variant hashes, and deterministic member order and metadata. |
| P03-AC-07 | Inspect both finished ZIPs with generic and starter-specific checks. Independently install each exact digest on fresh stock WordPress with no repository mounts, active plugins or runtime build tools. Verify metadata, activation, native setup and cleanup. |
| P03-AC-08 | Retain existing browser tests and add representative computed color, type and width comparisons in editor and frontend at 390px and 1440px, with contrast and keyboard checks. Verify save/reload. In a separate upgrade fixture, save Phase 02 styles and a preset-bearing block, install the reviewed Phase 03 ZIP, and verify stored styles, identifiers and rendering. |
| P03-AC-09 | Record outcomes for each of 48 Phase 01 and five Phase 02 IDs. Keep Phase 02 ZIP comparisons tied to their original Phase 01 references and record any approved design JSON deltas. Preserve standalone activation and the single native hook dispatch. [Phase 01 matrix](../qa/phase-01-remediation/07-acceptance-comparison.md) · [Phase 02 matrix](phase-02-theme-core.md#acceptance-and-test-design) |
| P03-AC-10 | Run baseline and make verify, including locked dependencies, PHP/Node/Python, live WordPress and browser tests. Verify mandatory failure propagation and retained evidence. After publication authorization, verify hosted CI on the reviewed commit and compare artifact digests. Record the source, ZIPs, environment, commands, statuses and cleanup. |

Reuse the existing unit, runtime and browser suites. Keep full operational regression with its mail fixture separate from stock testing of the exact ZIPs. Retain isolated project identities, archive manifests, validation logs, JUnit and targeted browser evidence. [Stock harness](../../tests/integration/verify-starter-zip.sh) · [QA workflow](../../.agents/workflows/run-qa.md)

## Delivery batches

| Batch and owner | Depends on | Objective and affected components | Completion evidence |
|---|---|---|---|
| 1 · Architect and maintainer | Phase 02 entry | Review the inventory, ADR, scope and v1 policy. Record approval and implementation authority. | Architecture review and Definition of Ready. |
| 2 · QA and developers | 1 | Pin the Phase 02 reference and design token, CLI, JSON, ZIP, selection and upgrade fixtures before source changes. | Tests map to P03-AC-01–10. |
| 3 · Design System developer | 2 | Extend the existing package with typed foundations, validation, deterministic resolution and native projections. Document stable identifiers. | Unit evidence for P03-AC-01–03. |
| 4 · Tooling and starter developers | 3 | Wire both starter inputs through the existing validator and builder, move the variation descriptor to the starter and validate generated JSON. Keep the packager and PHP bootstrap boundaries. | CLI failure, both variants and deterministic output checks P03-AC-02–06. |
| 5 · Developers and code reviewer | 4 | Run local verification, both stock installs and upgrade fixtures. Review boundaries and regressions, fix blockers, and freeze the reviewed source and archives. | Developer results P03-AC-07–10 and code-review disposition. |
| 6 · Independent QA and maintainer | 5 | Independently exercise exact ZIPs, variation selection, upgrade and 53 regression IDs. Verify hosted CI after publication authorization. | All ten acceptance results, retained artifacts and independent QA decision. |

## Risks and owner decisions

- **Broken saved styles.** Preserve preset identity and the variation path/title. Include an upgrade fixture with stored customization and preset-bearing content. Keep the Phase 02 reference available if the new candidate is held.
- **Variation drift.** The warm build and the Warm Site Editor variation use distinct palettes. Validate both artifacts and exercise native selection on each. The existing two-heading observation remains a separate non-blocking issue.
- **Unintended dependencies or controls.** Validate at build time, use the native field allowlist and stock WordPress tests, and preserve current editor controls. Keep font resources, external APIs and persistent token storage out of this slice.
- **Owner approval.** Approve ADR-0014, including the unchanged v1 parser and preserved design output, and explicitly authorize implementation. New preset families, intentional style changes and version changes need their own decision if proposed. CI publication and any external distribution have separate authorization gates.

The maintainer approved ADR-0014, v1 compatibility and initial implementation on 2026-12-25. The author reviewed scope, criteria, test ownership, delivery order and pending decisions for DOC-007 readability. [Definition of Ready](../../.agents/checklists/definition-of-ready.md) · [Architecture review checklist](../../.agents/checklists/architecture-review.md)
