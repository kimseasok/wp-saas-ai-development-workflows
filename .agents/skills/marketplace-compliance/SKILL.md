---
name: marketplace-compliance
description: Assess a theme package against an explicitly named marketplace's current submission, code, licensing, documentation, and packaging requirements.
---
# Marketplace Compliance
## Purpose
Produce evidence-based readiness without assuming generic rules are current.
## When to Use
Preparing or auditing a distribution for a named marketplace or WordPress directory.
## When Not to Use
No target or current authoritative requirements are available.
## Required Context
Target marketplace, requirement version/date, package, product claims, assets, dependencies, docs.
## Preconditions
Current authoritative criteria have been obtained and their source recorded.
## Required References
Licensing/WordPress/security rules, `audit-theme`, marketplace and release checklists.
## Inputs
Final candidate ZIP, current rules, license inventory, test/release evidence.
## Workflow

1. Capture the named marketplace, date and authoritative rules. Record the ZIP digest.
2. Map mandatory requirements to artifact evidence and the applicable test or target tool.
3. Inspect package content, metadata, behavior, licensing, accessibility, documentation and claims.
4. Run target validators where required. Link independent clean-install evidence for the same digest.
5. Classify gaps and revalidate changed candidates. Report readiness separately from any submission decision.

## Decision Rules
Target-specific current rules govern; unknown or stale rules cannot pass; no guarantee of marketplace acceptance.
## Implementation Standards
Each conclusion cites requirement, evidence, artifact version, and status.
## Validation
Package inspection, target validator, clean install, license inventory, and release evidence.
## Expected Outputs
Compliance matrix, audit report, blockers, remediation status, readiness verdict.
## Acceptance Criteria
All mandatory current requirements have passing evidence and no prohibited content remains.
## Failure and Blocker Handling
If current rules cannot be verified, return `BLOCKED`, not compliant; do not submit without explicit authorization.

