# Phase 05 planning handoff

This handoff records the verified Phase 04 baseline and proposes questions for future planning. The maintainer retains approval of Phase 05 scope and contracts. [Phase 04 QA and closure record](../qa/phase-04-pattern-template-libraries.md)

## Verified baseline

- Implementation commit [`cb0561b966b0d93b643650439191d4f163cb7207`](https://github.com/kimseasok/wp-saas-ai-development-workflows/commit/cb0561b966b0d93b643650439191d4f163cb7207) preserves the v1 configuration and builds standalone WordPress block themes through Node assembly and deterministic Python packaging. Theme Core is bundled, and Design System presets and the native Warm variation reach WordPress through native theme JSON.
- The Pattern Library provides Intro and the shared section used by Hero and Call to action. The starter catalog has Intro, Hero, Feature grid, Call to action, and the hidden Not found pattern. The v1 configuration selects only whether to include Intro.
- The Template Library provides the fallback, header, shared shell, and query fragments. The starter ships index, front-page, home, page, single, archive, search, and 404 templates, plus header and footer parts. [Component contract](../adr/0015-pattern-template-library-contract.md)
- The accepted regression baseline is 75 criteria across Phases 01–04. Stock installations, native insertion and editing, and the Phase 03 upgrade verify that preset-bearing content, Global Styles, templates, and template parts survive replacement. [Hosted verification](https://github.com/kimseasok/wp-saas-ai-development-workflows/actions/runs/51723732503)

## Planning questions

1. Identify a concrete product need that the existing native blocks, patterns, templates, and styles cannot already satisfy. Document the smallest reusable component that meets that need.
2. If that need calls for a reusable block or variation, evaluate native alternatives first. Propose stable names, metadata-first registration, editor and frontend parity, accessibility, content compatibility, and standalone packaging checks. [Block Library instructions](../../packages/block-library/AGENTS.md)
3. Trace downstream risks against the verified baseline. Prioritize preset and component identities, native editor behavior, user-saved content, and keeping build tools outside the generated theme.

Expanded public configuration, general catalog discovery, additional commercial patterns, and commercial distribution remain separate scope decisions. The two top-level headings on the starter homepage remain a recorded non-blocking observation.
