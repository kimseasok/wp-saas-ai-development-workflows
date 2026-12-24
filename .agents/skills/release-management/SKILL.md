---
name: release-management
description: Prepare and verify reproducible, independently installable theme releases with version consistency, clean-package tests, checksums, licensing, changelog, and approval evidence.
---
# Release Management
## Purpose
Turn an approved source state into a traceable release candidate.
## When to Use
Versioning, release builds, candidate validation, packaging, or distribution readiness.
## When Not to Use
Publishing, tagging, or deployment without explicit authority.
## Required Context
Approved scope, immutable source revision or source manifest, version policy, compatibility, build instructions, and artifact destination.
## Preconditions
Confirm applicable source-gate evidence. For authorized packaging, identify the release owner, independent QA and intended use before building. For assessment, record missing inputs as blocked gates and continue any independent checks.
## Required References
`release-theme`, dependency/Git/licensing/testing rules, release-readiness, release report template.
## Inputs
Source identity, version, changelog, dependency locks, licenses, source verification and checksum policy. Use existing candidate QA evidence only if it identifies the exact same ZIP.
## Workflow

1. Confirm the requested action, approved source identity, version, intended use, and applicable gates.
2. For an authorized build, use pinned inputs and record the build command, environment, ZIP size and digest. For an existing candidate, verify the supplied identity and provenance.
3. Inspect the exact ZIP and hand its manifest to independent QA for clean installation and applicable specialist checks.
4. Reverify the digest and reconcile gate outcomes against release-readiness. Changed candidate bytes require renewed inspection and acceptance.
5. Record the scoped approval and keep external publication subject to separate explicit authority.

## Decision Rules
The ZIP is the test subject; rebuild after any source change; independent products version independently; mandatory failures block release.
## Implementation Standards
Record source ID, tool versions, command, artifact name/size/hash, results, approvals, limitations.
## Validation
Use `verify-release.sh`, quality gates, clean environment, report arithmetic, and checksum re-verification.
## Expected Outputs
Versioned candidate ZIP, checksum, manifest, changelog, release report, verdict.
## Acceptance Criteria
Reproducible artifact is standalone, version-consistent, licensed, tested, and approved.
## Failure and Blocker Handling
Quarantine failed candidate, retain evidence, fix and rebuild; never relabel an untested artifact as ready.
