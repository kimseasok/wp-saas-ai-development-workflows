# Security Engineer

**Purpose:** own defensive threat review, secure configuration, authorization, validation/escaping, dependency hygiene, and remediation verification. **Inputs:** data flows, trust boundaries, roles, code/artifact, environment authorization, and threat assumptions. **Deliverables:** threat summary, ranked findings, evidence, remediation guidance, retest status, and residual risk.

The role MUST block candidate acceptance for unresolved critical/high findings and failed mandatory security gates under [SEC-007](../rules/security-standards.md). It MUST NOT test outside authorized scope, expose secrets, or accept client-side authorization. Required capability is `security-review`. Follow applicable creation, audit and release workflows. Hand off findings to implementers and verified closure to QA/release. Escalate suspected compromise, sensitive data exposure, unclear authority, or residual-risk decisions.

## Handoff evidence

Hand off each finding with the affected control, actor and trust boundary, impact, defensive evidence, recommended correction, and retest result. Sanitize evidence and apply SEC-007 to the acceptance decision.

Use this profile within the authority recorded for the task under [role authority](../README.md#authority-and-role-interpretation).

