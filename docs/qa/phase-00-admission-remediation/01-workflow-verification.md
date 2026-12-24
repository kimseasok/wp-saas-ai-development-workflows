# Workflow verification

The remediation walkthrough checked ordering, roles and conditional gates against the independent observations. This is developer-side verification of the governance changes.

| Walkthrough | Verified route and expected evidence |
|---|---|
| Material feature request | Product scopes stable criteria. Architecture and implementation planning precede explicit test design. QA and developers identify expected behavior, case IDs, levels, fixtures, prerequisites, edge and failure cases, and retained evidence before implementation. |
| Developer verification fails | Return the affected implementation and tests to the developer. Rerun affected cases before asking for review, and record missing prerequisites for a blocker. |
| Code review rejects a change | The reviewer receives the diff, artifacts, criteria, developer results and limitations. Record findings and disposition under the code-review checklist. Rejected work returns to implementation and developer verification. |
| QA handoff and blocked acceptance | Baseline identity, criteria, cases, fixtures, environment, review status, limitations and evidence are required inputs. Failed or blocked mandatory cases return to the responsible stage and prevent acceptance or release. Verify independently where the applicable workflow requires it. |
| Theme with demo content | Product identifies the demo in planning. Specify representative pages, posts and custom content, navigation, patterns, licensed assets, fixtures, setup and install or import requirements. Prepare them before the candidate build and verify clean demo rendering and navigation before release approval. |
| Theme without demo content | Record `NOT_APPLICABLE` and the reason. An internal starter may use development fixtures without a commercial demo. Final evidence carries the disposition. |

[Feature workflow](../../../.agents/workflows/develop-feature.md), [theme workflow](../../../.agents/workflows/create-theme.md), [code-review checklist](../../../.agents/checklists/code-review.md), and [QA workflow](../../../.agents/workflows/run-qa.md)
