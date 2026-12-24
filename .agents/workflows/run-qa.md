# Run QA Workflow
## Objective
Independently verify a named build against traceable requirements.
## Applicability
Feature, regression, milestone, or candidate validation.
## Required Inputs
Immutable version/artifact, criteria, matrix, test plan, environment and known risks.
## Preconditions
Subject is deployable/testable and developer checks are supplied or absence noted.
## Responsible Roles
QA owns execution/report; developers triage; specialists execute domain checks.
## Required Skills
`wordpress-testing` plus security, accessibility and performance reviews as scoped.
## Execution Stages

1. Confirm the immutable subject and case expectations. Record WordPress/PHP/tool versions and the fixtures needed to reproduce results.
2. Execute applicable functional, regression, compatibility and specialist cases and retain evidence for observable expectations.
3. Classify each case using TEST-005. Record defects and independently retest affected cases on an identified new subject after fixes.
4. Reconcile results with the acceptance criteria and report the impact of each failed, blocked or unexecuted mandatory check.

## Validation Gates
Each result is recorded and totals reconcile. A failed, blocked, or unexecuted applicable mandatory case prevents a passing recommendation.
## Expected Deliverables
Test results, defects, evidence, QA report and verdict.
## Failure Handling
Mark unavailable cases blocked/unexecuted and quantify release impact.
## Exit Criteria
Every planned case has a status and evidence or explicit blocker.

