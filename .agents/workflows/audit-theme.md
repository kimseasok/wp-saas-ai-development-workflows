# Audit Theme Workflow

## Objective

Assess the exact candidate across applicable quality, security, accessibility, performance, licensing, and target compliance checks.

## Applicability

Internal candidate QA, pre-release review, named-market preparation, and periodic audits.

## Required inputs

Candidate ZIP and SHA-256 manifest, source identity, compatibility matrix, licenses and docs. For a named marketplace, include its current authoritative requirements.

## Preconditions and roles

The Release Engineer supplies an immutable candidate and inspection results. QA verifies the identity and owns independent verification. Security, accessibility, and performance reviewers execute their respective applicable cases. Use theme-development, wordpress-testing and the relevant review skills. Use marketplace-compliance only for a named marketplace.

## Execution stages

1. QA verifies the candidate hash, expected product version and clean environment before installation. Map cases to acceptance criteria and record applicable target requirements. Stop the affected checks if the subject and manifest differ.
2. QA installs and activates that ZIP on clean WordPress, checks the editor and frontend, and executes required compatibility and regression cases. Reviewers collect specialist evidence tied to the same hash.
3. QA evaluates theme-quality. For a named marketplace, map each required target rule and evaluate marketplace-readiness for the same candidate. For an internal-only candidate, record marketplace-readiness as NOT_APPLICABLE.
4. QA records findings, results and verdict evidence. Reverify the hash before accepting or handing off. A changed candidate returns to Release Engineering for inspection and renewed acceptance.

## Validation and exit

Return a theme audit report with the ZIP identity, environment, test results, finding severity, and authority for any allowed exceptions. Unknown identity, failed mandatory checks, high/critical findings, or missing current rules for a selected target block the applicable handoff. Final release approval belongs to release-theme.

