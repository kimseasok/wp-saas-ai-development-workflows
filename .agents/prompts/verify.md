# Verification Prompt

## Objective
Independently verify the named implementation or artifact against requirements.
## Required context
Use [project context](../context/README.md) to locate the relevant compatibility and evidence sources. Provide the immutable version or hash, acceptance criteria, actual environment, test plan, known risks, and developer evidence.
## Applicable workflow
Read [wordpress-testing](../skills/wordpress-testing/SKILL.md), [run-qa](../workflows/run-qa.md), [testing rules](../rules/testing-standards.md), [Definition of Done](../checklists/definition-of-done.md), and applicable specialist skills and checklists. Before using prior evidence, match it to the exact subject and environment.
## Expected outputs
Environment record, requirement/case results, evidence references, defects, coverage, limitations, and GO/CONDITIONAL_GO/NO_GO recommendation.
## Restrictions
Keep the approved expectations fixed. Record any new acceptance decision with its owner before changing a case. Identify checks that could not be performed independently and distinguish available evidence from execution.
## Validation requirements
Report `PASSED`, `FAILED`, `BLOCKED`, `NOT_APPLICABLE`, and `NOT_EXECUTED` totals that reconcile.

