---
name: security-review
description: Perform defensive review of WordPress trust boundaries, authorization, CSRF, validation, escaping, storage, file handling, dependencies, secrets, and privacy.
---
# Security Review
## Purpose
Identify and verify remediation of exploitable or unsafe behavior in authorized scope.
## When to Use
Input/output, REST/AJAX/admin actions, permissions, files, SQL, dependencies, configuration, or release changes.
## When Not to Use
Offensive testing or exploit development. Use defensive inspection and scoped control verification.
## Required Context
Threat surface, actors, data sensitivity, deployment model, code/artifact, and authorization.
## Preconditions
Testing scope and environment authorization are clear.
## Required References
Security rules, applicable implementation workflow, code-review/release checklists.
## Inputs
Data flows, endpoints/hooks, roles, dependencies, configuration, tests.
## Workflow

1. Map assets, trusted actors, entry points, privileges and data flows.
2. Trace validations and server-side authorization through representative handlers and safe fixtures.
3. Review storage, output escaping, file/URL boundaries, dependencies, secrets, logging and error defaults.
4. Record affected control, impact and narrowly scoped evidence. Keep credentials and sensitive data out of the report.
5. Recommend remediation and verify authorized fixes. Apply SEC-007 to acceptance and residual risk.

## Decision Rules
Server-side authorization is mandatory; validate allowlists before sanitize; escape at output; use least privilege and fail closed.
## Implementation Standards
Findings include the affected control, scenario, impact, minimally necessary evidence, and recommended fix. Use synthetic test data.
## Validation
Targeted negative tests, static checks, permission matrix, secret scan, and remediation retest.
## Expected Outputs
Threat summary, severity-ranked findings, evidence, remediation status, residual risk.
## Acceptance Criteria
No unresolved critical/high issue for release and all security criteria have evidence.
## Failure and Blocker Handling
Stop unsafe testing, preserve minimal evidence, and escalate immediately. Mark an applicable check `BLOCKED` when a missing dependency or authorization prevents it, and `NOT_EXECUTED` only when it was intentionally not attempted; record the reason.

