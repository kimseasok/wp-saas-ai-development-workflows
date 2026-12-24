---
name: design-system
description: Define and transform semantic design tokens and reusable responsive style primitives for consistent editor and frontend output across distinct themes.
---
# Design System
## Purpose
Provide accessible, configurable design contracts without erasing product identity.
## When to Use
Tokens, scales, style presets, token transforms, or cross-theme visual primitives.
## When Not to Use
One-off product composition or behavior.
## Required Context
Brand/product needs, theme.json capabilities, consumers, browsers, and accessibility targets.
## Preconditions
Semantic token ownership and override model are defined.
## Required References
Design-system instructions, design/architecture rules, `develop-feature`, code/architecture review.
## Inputs
Token proposal, usage inventory, modes, fallback needs, acceptance criteria.
## Workflow

1. Inventory consumers and identify shared semantic decisions and product overrides.
2. Document token types, fallback and precedence before mapping to `theme.json` or CSS.
3. Implement deterministic transforms and record migration for renamed or removed tokens.
4. Check schema errors, missing references, generated output and responsive/editor parity.
5. Verify contrast and distinct results with at least two supported configurations.

## Decision Rules
Consumers use semantic tokens; product values stay outside shared defaults; breaking renames require migration.
## Implementation Standards
Kebab-case token paths, documented units/ranges, accessible defaults, no raw-value duplication where a token exists.
## Validation
Schema/fixture tests, deterministic diff, contrast and visual checks, unused/broken-reference scan.
## Expected Outputs
Token schema/config, transforms, reference docs, migrations, tests.
## Acceptance Criteria
At least two distinct configurations can override tokens safely without modifying shared code.
## Failure and Blocker Handling
Do not encode unapproved brand values or accept a token that obscures accessibility failures.

