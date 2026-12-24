# Testing Standards

- **TEST-001:** Acceptance criteria MUST be testable and trace to test cases/evidence. Rationale: objective completion.
- **TEST-002:** Changes MUST receive proportionate unit, integration, acceptance, and behavioral regression coverage; omitted levels require rationale. Rationale: layered confidence.
- **TEST-003:** Theme/plugin candidates MUST be tested on a clean supported WordPress environment; the exact generated ZIP MUST receive acceptance testing. Rationale: release fidelity.
- **TEST-004:** Test environments, data, tool versions, and cleanup MUST be reproducible. Rationale: diagnosable results.
- **TEST-005:** Reports MUST distinguish `PASSED`, `FAILED`, `BLOCKED`, `NOT_APPLICABLE`, and `NOT_EXECUTED`; unexecuted checks MUST NOT be called passed. Rationale: evidence integrity.

  Console `SKIPPED` is an execution message. In durable reports use `NOT_APPLICABLE` when the check is genuinely out of scope, `BLOCKED` when a missing input or dependency prevents an applicable check, and `NOT_EXECUTED` when a runnable check was intentionally not attempted. Record the reason for every non-executed case, and identify the missing prerequisite and its owner for each blocker.
- **TEST-006:** Mandatory failures MUST NOT be bypassed or hidden. Flaky mandatory tests are failures until resolved or formally dispositioned. Rationale: gate integrity.
- **TEST-007:** Security, accessibility, performance, visual, compatibility, upgrade, i18n, and licensing verification MUST be added when affected. Rationale: complete product risk coverage.

