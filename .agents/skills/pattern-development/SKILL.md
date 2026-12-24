---
name: pattern-development
description: Create or review reusable WordPress block patterns that are editable, responsive, accessible, licensed, and portable across generated themes.
---
# Pattern Development
## Purpose
Deliver content compositions using native blocks and semantic tokens.
## When to Use
Reusable page sections, starter layouts, or product-selectable compositions.
## When Not to Use
Structural site templates or behavior requiring a custom block/plugin.
## Required Context
Journey, target themes, content placeholders, categories, tokens, and asset rights.
## Preconditions
Block availability and asset licensing are confirmed.
## Required References
Pattern scoped instructions, design/WordPress/licensing rules, `create-pattern`, theme-quality.
## Inputs
Layout spec, block inventory, token mapping, responsive/a11y criteria.
## Workflow

1. Define the journey, editable regions and target contexts.
2. Map core blocks and shared tokens, and confirm the rights and availability of required assets.
3. Author namespaced markup and use representative translatable content.
4. Insert and edit the pattern in supported themes. Verify responsive behavior, keyboard order and optional-integration fallback.
5. Document the dependencies, asset rights, usage and evidence.

## Decision Rules
No fixed production URLs, hidden behavior, proprietary copied layouts, or unnecessary locked content.
## Implementation Standards
Valid block comments, translatable metadata, meaningful headings, alt-text guidance, minimal inline values.
## Validation
Parse without recovery, insert without error, visual/a11y checks, license inventory.
## Expected Outputs
Pattern source, preview/evidence, asset record, and usage notes.
## Acceptance Criteria
Pattern remains editable and visually coherent in supported contexts without product-only dependencies.
## Failure and Blocker Handling
Replace or remove assets with unclear rights; block release if essential blocks are unavailable.

