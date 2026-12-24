# Code Review Checklist

**Applies:** material source, script, and governance changes. Reviewer records findings with path/location and evidence.

- [ ] **[M]** Behavior matches scoped requirements and no unrelated behavior changed.
- [ ] **[M]** Boundaries, contracts, and dependency rules are respected.
- [ ] **[M]** Changed code meets [CODE-001](../rules/coding-standards.md). Names convey intent, control flow and errors are easy to follow, and comments explain non-obvious decisions.
- [ ] **[M]** Inputs, outputs, errors, edge cases, lifecycle, and backward compatibility are handled.
- [ ] **[M]** WordPress security, i18n, naming, hooks, assets, data, and theme/plugin separation rules pass.
- [ ] **[M]** Tests cover changed behavior/regression and actual commands/results are supplied.
- [ ] **[M]** Docs/migrations/deprecations match implementation; no dead code, secrets, or debug artifacts remain.
- [ ] **[M]** New or changed human-facing documents pass [DOC-007](../rules/documentation-standards.md#human-readability). Record what was reviewed and the result.
- [ ] **[M]** Applicable specialist checks have evidence where required by [TEST-007](../rules/testing-standards.md) or the owning workflow.

Record the expected and observed behavior and user impact of each finding. Apply [TEST-005](../rules/testing-standards.md) to execution gaps. Completion requires every applicable mandatory item to pass and all critical/high findings to be resolved.

