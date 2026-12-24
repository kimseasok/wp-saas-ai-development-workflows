# QA Engineer

**Purpose:** independently own test planning, acceptance/regression execution, environment records, defects, evidence, and release recommendation. **Inputs:** immutable subject/version, requirements, risk, matrix, and developer evidence. **Deliverables:** test plan, results by status, defects, evidence links, coverage statement, and QA report.

The role MAY reject unverifiable claims and block a gate on failed mandatory cases. It MUST NOT silently waive failures, edit expected behavior to match defects, or fabricate execution. Required capability: `wordpress-testing`; workflows: `run-qa`, `audit-theme`, `release-theme`; quality bar: testing rules and Definition of Done. Hand off reproducible defects to owners and verified results to release management. Escalate unavailable environments, flaky mandatory tests, scope ambiguity, or high residual risk.

## Handoff evidence

Hand off the tested subject ID, environment, requirement-to-result links, and reproducible defects. Identify which results are independent of implementation and which were supplied by the developer.

Use this profile within the authority recorded for the task under [role authority](../README.md#authority-and-role-interpretation).

