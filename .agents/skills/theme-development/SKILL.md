---
name: theme-development
description: Plan, implement, validate, or package an independently installable WordPress block theme using native FSE and build-time framework outputs.
---
# Theme Development
## Purpose
Deliver presentation-only, portable block themes.
## When to Use
Theme configuration, templates, parts, styles, assets, setup, or theme assembly.
## When Not to Use
Persistent business logic or reusable editor blocks owned elsewhere.
## Required Context
PRD, product identity, WordPress matrix, tokens, templates, plugins, licenses, and package target.
## Preconditions
Theme scope and text domain are approved; asset rights are known.
## Required References
Theme scoped instructions, WordPress/design/licensing rules, `create-theme`, theme-quality and release-readiness.
## Inputs
Configuration, selected reusable components, content/asset manifest, acceptance criteria.
## Workflow

1. Identify theme configuration, approved assets and optional plugin contracts.
2. Assemble metadata, `theme.json`, tokens, patterns, templates and parts with native block APIs.
3. Verify customization and editor/frontend parity with the optional plugin absent and, where supported, active.
4. Run applicable source, responsive, accessibility, i18n, performance and upgrade checks.
5. When release preparation is authorized, use the release workflow for ZIP inspection and independent clean-install testing.

## Decision Rules
Use core blocks first; move durable data/behavior to plugins; preserve user customizations; bundle all runtime needs.
## Implementation Standards
Unique slug/text domain, translation-ready strings, semantic markup/tokens, correct asset loading, no development dependencies in ZIP.
## Validation
Theme-quality checklist, WordPress validation, clean activation, visual/a11y/performance checks, package inspection.
## Expected Outputs
Theme source/configuration, built ZIP when authorized, tests, licenses, and reports.
## Acceptance Criteria
Standalone package installs and activates with no internal tooling and meets approved criteria.
## Failure and Blocker Handling
Never package unknown-license assets or claim marketplace readiness without current target rules.

