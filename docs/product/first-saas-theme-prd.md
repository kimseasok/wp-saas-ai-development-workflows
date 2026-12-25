# First SaaS theme product requirements

**Approved for internal implementation · 2026-12-25.** Product owner and approval authority: maintainer. The proposed first slice is an internal commercial prototype of **Relayframe SaaS**, a provisional name pending brand clearance. This document defines product requirements. The [implementation plan](../planning/phase-05-first-saas-theme.md) defines validation and sequencing, and the [accepted product contract](../adr/0016-commercial-product-contract.md) defines build and ownership boundaries.

## Audience and positioning

The primary buyer hypothesis is a small B2B SaaS or AI product team with a site editor who needs to explain the product, compare plans, and direct visitors to a demo or trial. Software companies, technology agencies, B2B services and digital-product businesses are secondary fits. The agency homepage also gives an implementer a way to present services and evidence without maintaining a separate theme.

The product proposition is a publisher-owned editing workflow: install a standard WordPress block theme, assemble recognizable SaaS pages, and change branding in the Site Editor. Proposed selling points are three editorial homepage compositions, readable plan comparisons, native branding, and a portable blog. Validate the audience and proposition with the maintainer and representative site owners before selecting launch messaging. Demand, willingness to pay, and competitor differentiation have not been established.

## Product requirements

| ID | Outcome |
|---|---|
| P05-PR-01 | A site owner can install a single ZIP on stock WordPress and activate an original product with its own identity. The starter remains a separately buildable reference. |
| P05-PR-02 | An editor can assemble any of the three homepage compositions and create product, pricing, company, contact and FAQ pages using editable native content. Include a concise setup guide for assigning a static homepage, choosing its template, and wiring conversion links. |
| P05-PR-03 | The Site Editor can change palette, typography, header navigation and footer links. Offer the light default and alternate dark and brand presets. Page authors can insert and edit all proposed patterns with ordinary block controls. |
| P05-PR-04 | A publisher can create posts and use the native blog index, single, archive, search and missing-page flows. Conversion destinations and copy are editable. A contact page provides contact links and optional business details. |
| P05-PR-05 | A later same-slug ZIP replacement preserves saved pages, navigation, preset-bearing blocks, Global Styles and customized templates/parts. The package does not seed, reset or migrate customer data on activation or upgrade. |
| P05-PR-06 | Approved pages and patterns meet measurable accessibility, responsive and frontend budget checks in the [technical plan](../planning/phase-05-first-saas-theme.md). Keep text translation-ready, use original or cleared assets, and include provenance and applicable notices in candidate evidence. |

Assumptions for approval: one product and one navigation model, WordPress 7.2 with PHP 8.5 for the prototype, links to owner-supplied demo or trial destinations, static pricing, and documentation-led setup. Site content, real plan details, approved brand, contact destinations, licensed media, supported release versions and distribution channel are owner inputs. Use neutral fictional fixture copy with no invented endorsements, production URLs or implied product integrations.

## Page inventory

The classification describes content layouts. Features, pricing, company and contact are editable WordPress pages using the normal Page template. Homepage options use a single opt-in Landing template. FAQ is an editable section that authors can also publish as a standalone page. Activation does not create pages or assign a static front page.

| Candidate | Scope | Role |
|---|---|---|
| SaaS homepage | MVP_REQUIRED | Enterprise composition is the default recommendation. |
| AI startup homepage | MVP_REQUIRED | Dark-ready alternative composition. |
| Technology company homepage | MVP_REQUIRED | Agency-oriented alternative composition. |
| Product features | MVP_REQUIRED | Page with the benefits and integration sections. |
| Pricing | MVP_REQUIRED | Editable static plans, billing periods and outbound CTA links. |
| About | MVP_REQUIRED | Page with editorial intro and credibility/project sections. |
| Contact | MVP_REQUIRED | Page with user-supplied contact links, hours or next steps. |
| FAQ | MVP_REQUIRED | Native Details section, composable as its own page. |
| Integrations | OPTIONAL | A Page assembled from the included integration grid. A searchable directory is outside the slice. |
| Customer stories | OPTIONAL | Ordinary pages or posts using the project section. Proof content must come from the site owner. |
| Blog index | MVP_REQUIRED | Posts-page hierarchy using the native query. |
| Single blog post | MVP_REQUIRED | Title, content and editorial metadata. |
| Categories and archives | MVP_REQUIRED | Contextual title and inherited query with pagination and empty state. |
| Search | MVP_REQUIRED | Search form and native search results, including no results. |
| Static content | MVP_REQUIRED | Reusable Page template. |
| 404 | MVP_REQUIRED | WordPress status, clear error title, and route recovery. |
| Changelog | DEFERRED | Ordinary posts/category remain a feasible later substitute. |
| Documentation landing page | DEFERRED | Validate a documentation journey before promising layouts. |
| Product use cases | OPTIONAL | Compose a Page from the included benefits and CTA. |
| Team | DEFERRED | Add a dedicated layout only with a demonstrated editorial need. |
| Careers | DEFERRED | No job listings or application workflows. |

The eight generated template destinations are `index`, `home`, `page`, `single`, `archive`, `search`, `404`, and selectable `landing`. There is one editable `header` and one editable `footer`. The Landing template renders the page's content as the primary heading source, so homepage recipes can supply an H1. Ordinary pages render their Post Title through the Page template, so section inserts start at H2. On a stock posts-front site, verify that native blog/fallback rendering survives without a designated marketing page. [WordPress template hierarchy](https://developer.wordpress.org/themes/templates/template-hierarchy/)

## Visual directions

| Direction | Composition and hierarchy | Component needs |
|---|---|---|
| A · Enterprise SaaS | Light canvas, strong editorial grid, one primary demo CTA, and an original schematic dashboard beside the headline. Feature row, integration grid, static plans and final CTA follow in reading order. | Dashboard hero, benefits, integrations, pricing, CTA. Trust comes from clear product evidence and owner-supplied facts. |
| B · AI startup | Dark-first palette, shorter display headline, compact capability cards and a framed example of inputs and outputs. Contrast and typography provide emphasis. | AI hero, benefits, FAQ and CTA. The demonstration is a labeled static example with editable core blocks. |
| C · Technology agency | Warm-neutral canvas, split services hero and a project grid with summary and outcome fields. The contact CTA follows the portfolio. | Agency hero, project teasers, benefits, editorial intro and CTA. Team can be introduced with normal prose before designing a dedicated pattern. |

All three use the same templates and can use any approved palette. At narrow widths, place copy and CTA before media in document order, then stack columns. The header presents site identity, core Navigation and one optional CTA with a safe unconfigured state. The footer presents identity, navigation or utility links, and editable supporting text. Provide visible hover and focus, useful empty and no-results states, and examples for long names, prices and navigation labels. Scope artwork to original schematic UI and simple decorative shapes made with native layout.

## Proposed pattern catalog

The product needs 13 public entries: three landing compositions, three interchangeable heroes, and seven supporting sections. One adapted 404 recovery fragment stays hidden. IDs below are local names before binding to the product slug. Presets: S = surface, T = text, A = accent, F = system font, and G = proposed product spacing presets. Every entry requires native parsing, insert/edit/save/reopen, mobile/tablet/desktop previews, and editor/frontend parity. A composition inserts independent native content.

| ID | Purpose and native blocks | Presets and narrow behavior | Editable content, access and verification | Ownership |
|---|---|---|---|---|
| `home-enterprise` | Full enterprise Landing recipe. Group and native blocks from hero-dashboard, benefits, integration-grid, pricing-plans and conversion-cta. | S/T/A/F/G. Stack hero and grids in source order. | Edit all sections. Assert one H1, CTA order and saved landing page after reload. | Product. Composed from approved source sections at build time. |
| `home-ai` | Full AI Landing recipe. Group and native blocks from hero-ai, benefits, faq-disclosures and conversion-cta. | S/T/A/F/G. Move example below the lead. | Edit example and questions. Verify headings, keyboard disclosures and dark contrast. | Product. Static fictional example. |
| `home-agency` | Full agency Landing recipe. Group and native blocks from hero-agency, intro, benefits, project-teasers and conversion-cta. | S/T/A/F/G. Collapse projects to one column. | Edit services, projects and links. Verify focus follows reading order and no claim is prefilled as fact. | Product. |
| `hero-dashboard` | Enterprise lead. Group, Columns, Heading, Paragraph, Buttons and Button. | S/T/A/F/G. Lead and action above schematic. | Edit headline, action and schematic text. Insert as H2 on ordinary pages, promote to H1 in the Landing recipe. Verify content order and link name. | Product. Original native schematic. |
| `hero-ai` | Capability lead. Group, Columns, Heading, Paragraph, List, List Item and Buttons/Button. | S/T/A/F/G. Stack example; wrap long sample strings. | Edit fictional input/output and action. Verify headings, contrast and clipping. | Product. |
| `hero-agency` | Services lead. Group, Columns, Heading, Paragraph and Buttons/Button. | S/T/A/F/G. Text before visual region. | Edit proposition, supporting services and CTA. Assert one named primary action in the hero. | Product. |
| `intro` | Editorial introduction. Group, Heading and Paragraph. | S/T/F. Single fluid column. | Edit heading and body. Verify translation-ready strings and repeat insertion. | Reuse Phase 04 shared Intro source unchanged, with product slug and text-domain bindings. |
| `benefits` | Scannable benefits. Group, Columns, Column, Heading and Paragraph. | S/T/F/G. Stack cards naturally; no equal-height requirement. | Edit each label and explanation. Verify long text and heading hierarchy. | Product adaptation of the Feature grid idea. Preserve starter's source and identity. |
| `pricing-plans` | Compare up to three editable static tiers. Group, Columns/Column, Heading, Paragraph, List/List Item and Buttons/Button. | S/T/A/F/G. Stack tiers; show amount and period together. | Edit price, period, features and CTA. Verify reading order, long prices and disabled/unconfigured link treatment. | Product. No currency logic or billing. |
| `faq-disclosures` | Native FAQ. Group, Heading, Details and Paragraph. | S/T/A/F/G. Details bodies reflow. | Edit summaries and answers. Verify keyboard toggling, visible focus and no dependence on an exclusive accordion. | Product. Evaluate a shared extract when another product needs it. |
| `conversion-cta` | Final next step. Group, Heading, Paragraph and Buttons/Button. | S/T/A/F/G. Let multiple buttons wrap. | Edit action label, route and supporting copy. Verify named links and contrast. | Product wrapper, optionally reusing shared section-copy for heading and copy before adding buttons. |
| `integration-grid` | Curated examples. Group, Columns/Column, Heading, Paragraph and optional Image. | S/T/F/G. Stack cards; respect media dimensions. | Edit names, logos or text alternatives. Verify alt treatment and zero remote requests. | Product. Start with text-only examples until assets clear review. |
| `project-teasers` | Agency evidence. Group, Columns/Column, Heading, Paragraph and optional Image. | S/T/A/F/G. Stack cards in logical order. | Edit summary, outcomes and links. Verify placeholder neutrality, text wrapping and media alternatives. | Product. |
| `not-found` | Supporting fragment used by the 404 template. Group, Heading, Paragraph and Search. | S/T/F. Fluid search control. | Editor can customize the 404 template. Verify native error status, labeled search and hidden inserter registration. | Product-bound adaptation. Outside the 13 public entries. |

The existing shared fallback, shared query and Section copy are extraction inputs. Use the fallback and query source unchanged only where inspection confirms that the product needs the same structure. The starter Hero and Call to action identities remain specific to the starter. The starter header lacks Navigation, and the product header and footer therefore own their compositions. Shared ownership of new sections can follow a proven second consumer.

## Asset and distribution policy

Use system fonts for the prototype. Prefer native schematic layouts over embedded dashboard images. Use fictitious examples and original simple decorative marks. Owner-approved photography, illustrations or icons can enter only with provenance. Demo-only media stays in internal previews. Neutral text-only examples remain available when no asset has distribution clearance.

Record creator, origin, version and checksum, permission to distribute and modify, attribution, intended bundle/demo use, and alt-text treatment for every non-core asset. Preserve source and approvals. Optimize cleared bitmaps to appropriate dimensions and modern formats, declare dimensions, and lazy-load supporting images. Reserve any eager image for a measured primary visual. Treat external fonts, proprietary screenshots, scraped logos, and generated media with unclear rights as ineligible until reviewed. Confirm GPL compatibility and applicable notices before distribution. If the maintainer selects the WordPress.org Theme Directory, assess its current requirements against the final artifact. Each other named marketplace needs its own check. [Project licensing rules](../../.agents/rules/licensing-standards.md) · [WordPress.org Theme Directory requirements](https://make.wordpress.org/themes/handbook/review/required/)

Commerce, forms with storage, lead tracking, customer accounts, external integrations, auto-import, directory search, custom blocks, companion plugins, a public product schema, and external distribution are outside the prototype. The measurable workflow and artifact gates are in the [implementation plan](../planning/phase-05-first-saas-theme.md).
