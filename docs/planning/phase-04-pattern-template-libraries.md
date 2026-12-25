# Phase 04 · Pattern and Template Libraries plan

**Accepted on 2026-12-25.** The maintainer explicitly approved ADR-0015 and authorized implementation of the initial scope. This internal starter slice is for factory developers and Site Editor users. It establishes reusable ownership and native composition without changing the starter v1 contract. The Software Architect owns the design, pattern and template developers own delivery, and the maintainer owns approval. [Accepted ADR](../adr/0015-pattern-template-library-contract.md)

## Phase 03 entry verification

GitHub main and the successful hosted run match commit 102ddbcab8d6ae501f910a3c2174d372295cd569. Both ADRs are Accepted. All 22 recorded source-delta paths matched the local Phase 03 manifest. The reviewed default and warm ZIPs matched their recorded digests, and extracted component members were identical across the two designs. The hosted archive matched its digest and its JUnit recorded 11 tests with zero failures, errors or skips. Independent logs record both stock installs, upgrade persistence and a full run with 28 Python tests, 17 Node tests, two PHPUnit tests with three assertions and 27 live WordPress assertions. The Phase 03 report records 48/48 Phase 01, 5/5 Phase 02 and 10/10 Phase 03. These results apply to the identified source and archives. The local branch has existing overlays. Local planning checks and current source comparisons do not replace the retained runtime evidence. [Phase 03 QA](../qa/phase-03-design-system.md) · [Phase 02 QA](../qa/phase-02-theme-core.md) · [Theme Core ADR](../adr/0013-theme-core-setup-contract.md) · [Design System ADR](../adr/0014-design-system-contract.md) · [Hosted run](https://github.com/kimseasok/wp-saas-ai-development-workflows/actions/runs/51713537658)

## Current components and extraction decisions

A separate blob comparison matched 16 component, configuration, build, and QA files against the published Phase 03 tree. The planning review checked retained QA evidence and ran repository baseline checks. Phase 04 runtime results have their own record. [Phase 04 verification](../qa/phase-04-pattern-template-libraries.md)

Internal IDs below are proposed unless the existing source already uses that name. Native identities are drawn from the accepted ZIP. Header and footer are required by every existing template. Template shells use constrained group layout. No current component sets an explicit palette or font preset slug; the native global design provides those styles. [Starter composition](../../themes/starter/composition.mjs) · [Builder](../../tools/builder/build-starter.mjs) · [Shared patterns](../../packages/pattern-library/) · [Shared templates](../../packages/template-library/)

| Existing output and ID | Actual source and behavior | Phase 04 ownership |
|---|---|---|
| patterns/intro.php · starter/intro | Shared intro PHP uses group, heading and paragraph and existing slug/text-domain substitution. Only v1-selectable pattern. | Shared reusable pattern intro, preserve its text and metadata. |
| patterns/hero.php · starter/hero | Starter renderer emits constrained group, heading and paragraph. | Extract reusable section structure as section-copy. Keep starter copy and hero binding product-owned. |
| patterns/call-to-action.php · starter/call-to-action | Same renderer and block structure as hero, with different heading and body. | Second consumer of section-copy. Keep starter copy and registered identity. No new CTA behavior. |
| patterns/feature-grid.php · starter/feature-grid | Starter renderer adds columns and column blocks with authored copy. | Retain as a product component. Revisit structural extraction with another demonstrated columns consumer. |
| patterns/not-found.php · starter/not-found | Product heading, paragraph and labelled native search, hidden from inserter. | Retain as product-owned and required by the 404 route. |
| templates/index.html · index | Shared index source uses native inherited Query, linked post title, full post content and previous/next pagination. Builder appends the footer. | Shared fallback; resolve both parts explicitly. Keep its query behavior distinct from list-excerpt routes. |
| templates/front-page.html · front-page | Starter shell renders native post title and content. | Candidate for shared shell and singular-body extraction with product route binding. |
| templates/page.html · page | Same title/content body. | Use the shared shell and singular body at the existing native destination. |
| templates/single.html · single | Same title/content body. | Use the shared shell and singular body at the existing native destination. |
| templates/home.html · home | Starter shell with native query title using archive type and inherited excerpt list with numbered pagination. | Extract shared query body; retain product route/title binding. |
| templates/archive.html · archive | Same native archive title and inherited excerpt list as home. | Use shared shell and query body at the existing destination. |
| templates/search.html · search | Native search title and inherited excerpt list. | Use shared shell and query body; retain the search-title binding. |
| templates/404.html · 404 | Starter shell references starter/not-found. Its dynamic search field is in the pattern. | Share shell; preserve the required product pattern edge and native 404 response. |
| parts/header.html · header | Shared group and level-one native site-title block. | Shared part with starter metadata. Preserve existing markup. The Phase 03 duplicate-heading observation remains separately tracked. |
| parts/footer.html · footer | Starter emits a centered level-zero site title. | Keep product-owned in this slice. A single use does not justify extraction. Validate it as a required native part. |

Use standard WordPress IDs for all native filenames and retain header/footer title and area. The starter uses native identity blocks and does not currently define a navigation block or menu to generalize. Verify existing native behavior rather than introducing an assumed navigation feature. Pattern groups and template shells inherit global colors, font and spacing. Where a future approved component needs a deliberate accent or font, use the existing native preset references for surface, text, accent or system and verify both palettes. Explicit values are suitable only when a documented component geometry cannot use the existing layout/spacing primitives. This slice adds no token scales or licensed asset inputs.

## Scope and component flow

Build-time catalog sources and a fixed starter binding are sufficient. Keep v1 unchanged. Existing default and warm inputs both select intro. A valid v1 fixture with patterns empty exercises a second component selection while retaining all built-ins. A scratch internal binding uses the shared section structure with distinct product copy and reused template shell/query fixtures to test expanded composition without shipping another theme or widening the selector. [Configuration trade-offs and dependency contract](../adr/0015-pattern-template-library-contract.md)

```mermaid
flowchart LR
  C[Existing v1 validator and starter bindings] --> R[Scoped build-time resolver]
  P[Pattern Library and product patterns] --> R
  T[Template Library and product parts] --> R
  D[Design System output] --> R
  R --> B[Existing Node builder]
  H[Bundled Theme Core] --> B
  B --> Z[Existing Python ZIP packager]
  Z --> W[Native WordPress discovery and editing]
```

The representative pattern set is intro, hero and CTA, using existing constrained, editorial native blocks and straightforward heading and paragraph structure. Allow narrow-screen wrapping, preserve contrast and focus behavior, and use no remote assets. Feature grid remains a regression consumer, and the internal 404 pattern remains required. A second hero, pricing, FAQ, testimonials and a broader catalog follow demonstrated needs of the first SaaS theme. Pricing would be editable content with no transactional logic. The approximately 20-pattern long-term idea is a planning reference. It establishes no Phase 04 gate. No additional template route is needed. All eight are already used by the verified starter. Custom blocks, editors, remote catalogs, commercial themes, demo import and runtime services are outside this slice.

## Acceptance and test design

| Criterion | Test and observable result |
|---|---|
| P04-AC-01 | Resolve shared intro, section-copy, fallback, shell and query sources from the packages. Assert product-owned copy, bindings, metadata and route intent remain product-owned. Check that build-only sources stay outside ZIPs. |
| P04-AC-02 | Unit-test deterministic selection and dependency validation over both starter configurations, empty intro selection and a scratch expanded binding. Validate declared and emitted template/part/pattern references, native blocks and typed preset usage. |
| P04-AC-03 | Builder negatives cover unknown or duplicate IDs, missing source, invalid metadata, missing/omitted prerequisites, unsupported blocks, invalid presets, conflicting paths and unresolved placeholders. Verify nonzero status with actionable diagnostics before output creation. Refuse existing targets and retain sentinel bytes. |
| P04-AC-04 | Re-run v1 schema and parser fixtures, including previous rejections and raw duplicate-key behavior. Both existing files build unchanged. Empty patterns omits only intro. Preset values and identities, alternate variation, native headers and Theme Core PHP remain compatible. |
| P04-AC-05 | Render intro, hero and CTA on both palettes. Verify native parsing, headings, effective style and readable contrast at 390px and 1440px, with retained keyboard/accessibility baseline. Validate output against matching Phase 03 members and document any approved intentional difference. |
| P04-AC-06 | Verify eight native template destinations, both parts and theme.json metadata. Check the native hierarchy and dynamic queries through existing fixture routes, template/part registry assertions, and the hidden but resolvable not-found pattern. |
| P04-AC-07 | Use the existing pattern browser case and add actual inserter discovery for a shared pattern. Insert, edit, publish, reopen and verify frontend markup. Confirm v1 excludes intro from the inserter only when unselected; preserve built-in pattern visibility. |
| P04-AC-08 | Save a native template customization and a native template-part customization in Site Editor; reopen both and verify rendered frontend changes. Exercise generated identity separately on a fresh uncustomized site. |
| P04-AC-09 | Build each input twice, compare bytes per pair, inspect both ZIPs with the existing generic and starter checks, and independently install each by verified digest on stock WordPress without repository or test-plugin mounts. Confirm cleanup and the repeat-safe hook. |
| P04-AC-10 | In a disposable upgrade fixture install the exact Phase 03 ZIP first. Save edited pattern-derived and preset-bearing content, Global Styles, a template and a part. Verify native entities and computed frontend evidence before and after installing the Phase 04 ZIP. Preserve IDs, saved records and editability. |
| P04-AC-11 | Record a disposition and matching current evidence for all 48 Phase 01, five Phase 02 and ten Phase 03 IDs. Cover stable design and native variants, prior setup and package protections and required runtime behavior. |
| P04-AC-12 | Pass baseline and make verify, including mandatory new source and runtime checks in the existing CI command path. After separate publication authorization verify hosted run and retained digest-matched artifacts. Record review disposition, source, ZIP identities, tests and cleanup. |

Use existing Node component fixtures, Python ZIP tests, WordPress integration and Playwright suites. Use the existing exact ZIP/upgrade wrapper as the starting point for the saved component fixture. Record before/after native post content, template entity identity including starter//page, part identity including starter//header, and saved Global Styles. Exercise frontend markers that distinguish the saved revisions from the shipped templates. Compare active theme metadata and recheck editor access. Keep backups and the Phase 03 ZIP as the rollback reference. [Stock harness](../../tests/integration/verify-starter-zip.sh) · [Integration suite](../../tests/integration/starter-acceptance.php) · [Browser suite](../../tests/acceptance/starter.spec.mjs) · [Phase 01 matrix](../qa/phase-01-remediation/07-acceptance-comparison.md) · [Phase 02 matrix](phase-02-theme-core.md#acceptance-and-test-design) · [Phase 03 matrix](phase-03-design-system.md#acceptance-and-test-plan)

## Batches after approval

| Batch and owner | Depends on | Scope and completion evidence |
|---|---|---|
| 1 · Architect and maintainer | Verified entry | Review this inventory, choose v1 option A, confirm initial extraction boundaries and approve ADR and implementation. Complete readiness and architecture review. |
| 2 · QA and developers | 1 | Freeze both Phase 03 ZIP identities and prepare unit/invalid catalog, native component, responsive and saved-template/part upgrade fixtures. Assign cases to P04-AC-01–12 before editing sources. |
| 3 · Pattern and template developers | 2 | Formalize the existing intro, index and header sources, extract the shared hero/CTA section and repeated template shell and query bodies. Keep feature, 404 and footer ownership with the starter. Verify fixture and markup comparisons for P04-AC-01, 05–06. |
| 4 · Tooling and starter developers | 3 | Add the scoped resolver to the Node build path, validate dependencies and names, connect fixed starter bindings and the optional intro. Use the current ZIP packager and preserve its allowlist and directory protections. Check P04-AC-02–04 and deterministic output. |
| 5 · Developers and code reviewer | 4 | Run the full developer suite, both stock installs, inserter and Site Editor persistence, and the upgrade fixture. Review source, dependencies and evidence, resolve blocking findings and freeze the reviewed source and ZIPs. Check P04-AC-05–11 locally. |
| 6 · Independent QA and maintainer | 5 | Verify the exact archives and regression ledger independently. With publication authorization, verify hosted CI and retained artifacts. Close P04-AC-01–12 only on evidence. |

## Risks and owner decisions

Native hierarchy differences can change public routing or post content. Preserve the distinct fallback versus excerpt queries, validate the hidden 404 dependency, and test exact HTTP status and fixture content. Prevent saved customization loss by preserving runtime identities and checking native persistence across replacement. Guard against build dependency leakage with the existing package allowlist, exact stock installs and preflight paths. The two-heading observation is outside the extraction scope and remains visible in QA. The maintainer approved ADR-0015, v1 option A and the initial implementation scope. Any public schema change, new themed assets, new token scales, additional product, migration, or publication requires its own decision. The author reviewed component inventory, traceability, sequence and open decisions for DOC-007 readability. [Architecture review checklist](../../.agents/checklists/architecture-review.md) · [Definition of Ready](../../.agents/checklists/definition-of-ready.md)
