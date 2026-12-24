---
name: performance-review
description: Measure and review WordPress frontend, editor, server, asset, and build performance against explicit budgets using reproducible comparisons.
---
# Performance Review
## Purpose
Prevent measurable regressions and identify high-impact bottlenecks.
## When to Use
Asset, rendering, query, editor, build, or release changes with performance impact.
## When Not to Use
When no stable subject/environment exists; first establish a measurable baseline.
## Required Context
User journeys, devices/network, dataset, baseline, budgets, and artifact version.
## Preconditions
Comparable environment and warm/cold-cache policy are defined.
## Required References
Coding/design/testing rules, `run-qa` or `audit-theme`, theme/release checklist.
## Inputs
URLs/scenarios, package, budgets, baseline evidence, profiling tools.
## Workflow

1. Agree on user journeys, budgets and representative data, device, network and cache states.
2. Capture repeatable baseline and candidate measurements in the same conditions.
3. Inspect assets, queries, rendering and editor responsiveness for the measured regressions.
4. Report metric, budget, run count, median and spread. Retest after authorized optimizations.
5. Explain limitations and identify any comparison that is invalid because the environment or subject changed.

## Decision Rules
Measure before optimizing; user-facing metrics outrank synthetic microbenchmarks; do not trade accessibility/correctness for speed.
## Implementation Standards
Record environment/tool versions, median and variance, cache state, and explicit budgets.
## Validation
Lighthouse/field-equivalent checks when available, asset budgets, query/build timing, before/after evidence.
## Expected Outputs
Performance report, findings, evidence, budget verdict, remediation plan.
## Acceptance Criteria
Mandatory budgets pass for the agreed scope. Record any authorized change to the scope or budget before retesting, with impact and owner.
## Failure and Blocker Handling
Mark incomparable or unavailable measurements `BLOCKED`; never infer a pass from source inspection.

