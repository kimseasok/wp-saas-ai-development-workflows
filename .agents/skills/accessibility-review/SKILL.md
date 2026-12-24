---
name: accessibility-review
description: Review theme, block, pattern, and editor experiences for semantic, keyboard, focus, contrast, labeling, motion, and assistive-technology accessibility.
---
# Accessibility Review
## Purpose
Verify accessible authoring and consumption across representative journeys.
## When to Use
UI, styles, content structure, interactive behavior, or release audits.
## When Not to Use
As an automated-only assertion of conformance.
## Required Context
Journeys, target standard, components, browsers/AT matrix, and known limitations.
## Preconditions
Runnable UI or inspectable markup/styles and representative content exist.
## Required References
Design/WordPress/testing rules, `run-qa` or `audit-theme`, theme-quality.
## Inputs
URLs/build, designs, interaction states, token values, acceptance criteria.
## Workflow

1. Identify the approved standard, user journeys, UI states and browser/assistive technology scope.
2. Check semantics, keyboard paths, focus order and visibility, reflow, contrast, motion and error handling.
3. Collect automated findings as supporting evidence and conduct scoped manual assistive-technology tests.
4. Record the affected journey, criterion, state, observable evidence and user impact.
5. Retest fixes against the same journeys and disclose unexecuted coverage.

## Decision Rules
Native semantics first; keyboard parity is mandatory; automated tools never replace manual checks.
## Implementation Standards
Findings cite criterion, user impact, reproduction, and suggested remediation without unnecessary ARIA.
## Validation
Manual keyboard/reflow/contrast plus automated scan and applicable AT evidence.
## Expected Outputs
Accessibility report, evidence, defects, residual limitations, verdict.
## Acceptance Criteria
No unresolved release-blocking accessibility issue and all mandatory journeys have manual evidence.
## Failure and Blocker Handling
Mark unavailable AT testing explicitly; do not claim conformance beyond executed scope.

