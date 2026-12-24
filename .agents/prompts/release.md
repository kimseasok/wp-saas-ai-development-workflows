# Release Preparation Prompt

## Objective
Build or assess a reproducible standalone release candidate without publishing it.
## Required context
Use [project context](../context/README.md) to identify product scope and compatibility. Provide the approved source identity and version, intended use, locks, changelog, license inventory, source-check evidence, and artifact destination. For an existing candidate, provide its manifest and evidence for its exact ZIP.
## Applicable workflow
Read [release-management](../skills/release-management/SKILL.md), [release-theme](../workflows/release-theme.md), applicable dependency/licensing/Git/testing rules, and [release-readiness](../checklists/release-readiness.md).
## Expected outputs
Candidate ZIP (if authorized to build), checksum/manifest, package inspection, gate results, release report, blockers, and verdict.
## Restrictions
Do not tag, push, publish, deploy, or submit without separate explicit authorization; rebuild after any source change.
## Validation requirements
State whether the task is an assessment of an existing ZIP or an authorized candidate build. For a build, run source gates and record the new digest. For assessment, confirm the supplied ZIP and source manifest identity and assess existing source-gate evidence. Inspect the exact ZIP with `verify-release.sh` and require independent clean-environment QA for that digest. Include marketplace evidence for a named target. Record all outcomes.
