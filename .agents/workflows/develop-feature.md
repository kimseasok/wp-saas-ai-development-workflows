# Develop Feature Workflow
## Objective
Move a feature from evidence-based requirements to verified, documented completion.
## Applicability
Any non-trivial product or framework feature; scale artifacts to risk.
## Required Inputs
Problem, users, scope, criteria, dependencies, current implementation.
## Preconditions
Definition of Ready is evaluated against recorded evidence. Required product decisions are approved by an authorized owner or marked `BLOCKED`; naming the Product Manager role is not approval evidence.
## Responsible Roles
Product requirements; Architect design; developers implementation; reviewers/QA verification.
## Required Skills
`project-planning`, relevant implementation, `code-review`, `wordpress-testing`, specialist reviews by risk.
## Execution Stages

1. **Discover requirements.** The Product Manager records the problem, users, constraints and intended outcome.
2. **Agree on scope and acceptance.** Record exclusions, approved decisions, and measurable criteria with stable IDs. Evaluate Definition of Ready at the applicable planning boundary.
3. **Design the change.** The Architect and developers identify affected contracts, module boundaries, dependencies, risks and applicable architecture decisions.
4. **Plan implementation.** Developers order the work by dependency and identify changed modules, deliverables and verification checkpoints. Keep blocked slices separate from authorized work.
5. **Design tests before implementation.** Developers and QA map criteria to expected behavior, case IDs, test levels, fixtures, environment prerequisites, failure and edge cases, and expected evidence. For trivial or low-risk work, a brief verification note in the task is sufficient.
6. **Implement and add automated tests.** Developers make the authorized change and add the planned tests or record a justified disposition under the testing rules.
7. **Verify as the developer.** Run applicable source and regression checks. Fix failures and rerun affected cases before requesting review. Record blocked checks with their missing prerequisite and owner.
8. **Hand off for code review.** Give the reviewer the diff, changed files, implementation artifacts, criteria, developer test results and known limitations. The reviewer checks contracts, regression risk and evidence, then records findings and a disposition against the code-review checklist. Rejected changes return to implementation and developer verification.
9. **Hand off to QA after review.** Provide the tested source revision or artifact identity, criteria, test cases, fixtures, environment, review status, known issues and required evidence. Resolve blocking review findings before QA acceptance. Document nonblocking findings and any authorized disposition.
10. **Execute acceptance and regression tests.** QA uses the named environment and records criterion outcomes and evidence. Route failures back to the owning stage. Keep any blocked mandatory criterion open and identify the missing input and its owner.
11. **Obtain independent verification where required.** Follow the governing workflow or approved risk decision. Record the reviewer and their separate evidence. Trivial changes follow their applicable proportionate route.
12. **Document and assess readiness.** Update user, developer and contract documentation as applicable and reconcile the evidence with Definition of Done. Treat release or distribution as a separately authorized stage. A failed, blocked or unresolved mandatory gate prevents acceptance or release.

## Validation Gates
Definition of Ready; architecture-review when structural; code-review; Definition of Done.
## Expected Deliverables
Requirements/plan as needed, implementation, tests, docs, evidence, residual risks.
## Failure Handling
Return to the owning stage; do not advance past mandatory failures or unclear acceptance criteria.
## Exit Criteria
All criteria trace to passing evidence and limitations are disclosed.

