# Phase 06 readiness handoff

**Readiness: READY_FOR_PLANNING.** Phase 05 closed at 90/90. The proposed Phase 06 direction is commercial product refinement and customer experience. The maintainer owns planning scope, priorities and any later implementation or distribution approval.

## Phase 05 baseline

Relayframe SaaS 0.1.0 is an internal WordPress block-theme prototype. The independently reviewed source is the Phase 04 closure plus the frozen 26-file overlay at implementation commit `1ae5e5840af2177060b92123a64fec1228136d82`. The independently reviewed verifier-only successor is `57ef37d30a055fd20197bd5ddf0e24d963d68731`. The independently reviewed ZIP SHA-256 is `1e1724eb427d3ad02a203b7c5e391895d52aee9a13f340a80cd2fa60a82887d5`. The advisory product quality score is **79/100**. [Phase 05 closure and acceptance](../qa/phase-05-final-closure.md)

## Existing product and framework capabilities

- The factory composes native WordPress inputs through a closed internal product descriptor, deterministic assembly and a standalone ZIP. The original Starter v1 parser and approved Starter output bytes provide the regression reference. [Accepted build contract](../adr/0016-commercial-product-contract.md)
- Theme Core bundles theme setup. Design System provides native palette and style settings, system typography and named section and cluster spacing. The shared libraries provide Introduction, a reusable native layout shell and query inputs.
- Relayframe includes three homepage recipes, 13 public patterns, a hidden 404 recovery pattern, eight templates, native header and footer parts, and three style choices. It supports native page editing, Navigation and Global Styles. Its pricing is static and FAQ uses core disclosure blocks. [Product guide](../../themes/relayframe-saas/README.md)
- The verified same-slug replacement preserved saved posts and pages, presets, Navigation, Global Styles, templates and parts on the stock WordPress 7.2 and PHP 8.5 test baseline. New planning should trace proposed changes against those guarantees and keep runtime distributions independent of the source checkout.

## Customer experience and commercial preparation

1. **First-run experience.** Document and test the journey from ZIP activation to choosing a landing recipe, setting the homepage and Posts page, and configuring navigation. Decide whether customers need a more guided experience. Preserve WordPress-native editing and ownership of their content.
2. **Production copy and CTAs.** Replace illustrative product claims, example pricing and generic proof with approved material. Supply real Contact and primary CTA destinations and verify keyboard and mobile journeys.
3. **Localization and accessibility.** RF05-R03 remains open under the approved English-only prototype scope. Plan a translation path for the fixed strings and verify a non-English installation before localized release claims. Include desktop and iOS Safari, representative assistive technology and production-media responsive checks.
4. **Brand and distributable assets.** Resolve the final name and brand, the asset inventory and rights, attribution, and packaging licenses. The prototype uses system fonts and editable native mockups. Future media, fonts, screenshots and demo assets need explicit clearance.
5. **Support and upgrade planning.** Define supported WordPress and PHP versions, guidance for first-time and existing sites, and the customer-facing upgrade and rollback instructions. Retain a reproducible package and exact candidate evidence for any later release.

## Maintainer decisions

Confirm the first customer and sales journey, the intended onboarding experience, content and branding owners, supported locales and browser/assistive-technology coverage, and ownership of licensing and release approvals. Define the Phase 06 scope against the verified baseline before accepting new architecture decisions or authorizing implementation.
