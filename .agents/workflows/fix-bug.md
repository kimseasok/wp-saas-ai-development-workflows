# Fix Bug Workflow
## Objective
Correct a verified defect with minimal regression risk.
## Applicability
Observed incorrect behavior or reliable external evidence.
## Required Inputs
Reproduction/evidence, expected behavior, affected versions/products, severity.
## Preconditions
Defect is reproduced or evidence is sufficient and uncertainty is stated.
## Responsible Roles
Relevant developer analyzes/fixes; QA independently verifies; specialists review risk.
## Required Skills
Relevant module skill, `code-review`, `wordpress-testing`.
## Execution Stages

1. Capture the affected version, expected behavior, observed behavior and the smallest reproducible case.
2. Trace the root cause and adjacent contracts. Record uncertainty if the problem cannot be reproduced.
3. With implementation authority, add a focused regression case where practical and make the smallest correction. Record pre-fix and post-fix outcomes, or explain why a pre-fix run is unavailable.
4. Verify adjacent behavior and affected products. Hand off the evidence, known limits and user-facing documentation changes.

## Validation Gates
Test fails before/fixed after where practical; code-review and Definition of Done.
## Expected Deliverables
Diagnosis delivers the root-cause note, evidence, impact and limitations. Authorized implementation adds the fix and regression verification.
## Failure Handling
Do not guess a fix; if unreproducible, preserve diagnostics and mark blocked with needed evidence.
## Exit Criteria
For diagnosis, explain the cause or the evidence still needed. For implementation, the original case and relevant regressions pass without boundary violations.

