# Governance and instruction routing

The root instructions identify the request type, scope, instructions, context, skills, workflow, verification, and handoff. Scoped files extend the root using module boundaries. The governance index separates a role's responsibility from operator approval. The ready/done checklists require actual authority and verification evidence at the applicable stages.

The skill review checked triggers, inputs, ordered execution, evidence outputs and blocker handling. Role files identify owner-specific controls and escalation. Workflow files define stage order, gates and failure behavior. Rule sets distinguish requirements from guidance. Checklist items can be evaluated against evidence. Templates have fields for source identity, responsibilities, acceptance criteria, outcomes and blockers according to their purpose. The five prompts route users to policies and preserve scoped authority.

## Scenario checks

These are instruction-routing walkthroughs. They do not constitute implementation, release approval, or Phase 01 acceptance.

| Scenario | Starting scope and route | Roles and decision/evidence |
|---|---|---|
| Develop a block theme | `themes/AGENTS.md` → theme-development and create-theme | Product owner defines scope, Designer and Architect choose approved presentation inputs, WordPress Developer builds, QA checks exact candidate through theme-quality when applicable. |
| Implement shared PHP | `packages/AGENTS.md` → Theme Core scope → architecture-design and create-framework or refactor-module | Architect checks contract and dependency direction; developer documents consumers; QA checks source and standalone output. Architecture review precedes implementation of a new contract. |
| Add a Gutenberg pattern | `packages/pattern-library/AGENTS.md` → pattern-development and create-pattern | Designer and WordPress Developer check native blocks, assets, token and translation rules. QA verifies insertion and editing with theme-quality. |
| Add an integration test | `tests/AGENTS.md` → wordpress-testing and run-qa | QA traces stable criteria to deterministic isolated data and TEST-005 statuses. Definition of Done requires evidence for scope and environment. |
| Fix a framework defect | Affected module instructions → module skill and fix-bug | Developer reproduces, isolates root cause, adds focused regression, and hands outcomes to code review and QA. |
| Execute a code review | Review prompt → code-review and applicable delivery workflow | Reviewer checks boundaries, evidence and findings against code-review. Review scope confers no implementation or publication authority. |
| Prepare a product release | Release prompt → release-management and release-theme | Release Engineer ties source and package hash to manifest and inspection. QA independently verifies that hash. Release-readiness results and publishing authority stay distinct. |

The Phase 01R reports demonstrate practical use of case IDs, an exact ZIP digest, separate source and runtime evidence, and scoped Docker cleanup. This is documentary corroboration. Phase 00V independently reran source-side checks and read-only ZIP inspection only. [Phase 01R verification](../phase-01-remediation/01-remediation-verification.md) and [validation results](05-validation-results.md)
