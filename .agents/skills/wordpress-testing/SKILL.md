---
name: wordpress-testing
description: Design and execute reproducible WordPress unit, integration, acceptance, visual, accessibility, performance, and generated-package tests with traceable evidence.
---
# WordPress Testing
## Purpose
Independently verify requirements and report honest status.
## When to Use
Test planning, regression, QA, compatibility, clean installation, or package acceptance.
## When Not to Use
To substitute unexecuted checks with inspection claims.
## Required Context
Build/version, requirements, matrix, environment, fixtures, risks, and previous results.
## Preconditions
Test subject and evidence location are immutable/identified.
## Required References
Tests instructions, testing rules, `run-qa`, Definition of Done, test-plan/QA templates.
## Inputs
Artifact or source revision, test cases, environments, data, expected outcomes.
## Workflow

1. Identify the immutable subject, environment, approved matrix and evidence destination.
2. Map requirements to cases with observable outcomes. Include negative and regression cases where affected.
3. Prepare reproducible fixtures and record the commands, tool versions and observed results.
4. Mark every case using TEST-005. For a changed build, identify the new subject and repeat affected cases.
5. Reconcile totals, report missing coverage and give a recommendation supported by the recorded outcomes.

## Decision Rules
Risk determines depth; generated ZIP is the release test subject; flaky tests are failures until dispositioned.
## Implementation Standards
Independent cases, deterministic cleanup, no production credentials/data, accessible evidence references.
## Validation
Review logs, environment metadata, requirement coverage, defect reproduction, and report arithmetic.
## Expected Outputs
Test plan, results/evidence, defects, QA report, and recommendation.
## Acceptance Criteria
Every mandatory case has an honest result and reproducible evidence; exclusions have owners.
## Failure and Blocker Handling
Never downgrade failures silently; mark unavailable environments `BLOCKED` and quantify impact.

