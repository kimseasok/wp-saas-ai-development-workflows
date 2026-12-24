# Release Theme Workflow

## Objective

Build and verify one immutable block-theme candidate, with approval scoped to its intended use.

## Applicability

Internal candidates including the Phase 01 starter, and commercial or theme-directory distributions.

## Required inputs and preconditions

Approved source scope, source revision or approved local source manifest, product and version, target, licensing inventory, relevant locks, and compatibility matrix. Identify release owner and independent QA before producing the candidate. Resolve blocking source findings and pass applicable source quality gates before packaging.

## Roles and skills

The Release Engineer uses release-management to build and inspect. QA uses wordpress-testing to verify. Specialists review applicable risks. The release owner accepts internal handoff or authorizes distribution separately. Use marketplace-compliance only for a named target.

## Execution stages

For assessment of an existing ZIP, start from its supplied source/build manifest and applicable source-gate evidence. If a prerequisite is missing, mark the affected gate `BLOCKED` and continue permitted independent checks with a verified artifact identity. Building or rebuilding requires authorization for candidate preparation.

1. **Release Engineer — build and identify:** validate version/changelog and locked inputs. Produce the production ZIP once. Capture its SHA-256, source identity, size, command and environment in the candidate manifest.
2. **Release Engineer — inspect:** run verify-release.sh with the expected version and digest. Stop at any mandatory failure. Give QA the exact ZIP and manifest.
3. **QA and specialist reviewers — verify:** run audit-theme on the exact inspected ZIP. Collect clean install/activation and applicable upgrade, compatibility, visual, accessibility, security, performance and licensing evidence. Use marketplace-readiness only for a named target.
4. **Release Engineer and release owner — accept:** recheck the digest, reconcile evidence against release-readiness, record outstanding allowed risks and obtain the scoped approval. A rebuild or modified ZIP returns to stage 1. A previous artifact’s QA cannot approve a different hash.
5. **Authorized release owner — distribute if requested:** tagging, pushing, marketplace submission and external publication require separate explicit authorization.

## Validation and exit

Mandatory gates are source quality, package inspection, independent exact-ZIP QA and release-readiness. For named markets the marketplace checklist supplies input to the final release decision. For the internal starter the exit is a verified local handoff, with no marketplace check. Retain the ZIP, manifest, evidence and report with their common identity.
