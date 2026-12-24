# Definition of Done

**Applies:** before declaring any change complete. Evidence is command output, report, review, or updated document.

- [ ] **[M]** Approved functionality is implemented and every acceptance criterion has passing evidence.
- [ ] **[M]** Applicable syntax, format, static, unit, integration, regression, and acceptance checks pass; unavailable checks are disclosed.
- [ ] **[M]** Required security, accessibility, performance, compatibility, i18n, licensing, and clean-install checks pass.
- [ ] **[M]** Code review findings are resolved or dispositioned by an authorized owner under the applicable rule. No unresolved critical/high finding or failed mandatory gate remains. Apply [SEC-007](../rules/security-standards.md) for security findings.
- [ ] **[M]** Public contracts, architecture/ADR, user/developer docs, changelog, and migrations are updated where affected.
- [ ] **[M]** The [DOC-007 readability review](../rules/documentation-standards.md#human-readability) is recorded for new or changed human-facing documents and handoffs. Resolve readability findings before marking the applicable item complete.
- [ ] **[M]** Diff is focused, contains no secrets/unwanted generated files, and preserves user changes.
- [ ] **[M]** Evidence identifies the tested revision or artifact and environment. Every check is accounted for under [TEST-005](../rules/testing-standards.md), with a reason for non-execution.
- [ ] **[R]** Follow-ups are tracked with owner and impact rather than hidden in prose.

Any unchecked applicable mandatory item prevents Done. Report the failure/blocker and return to its owning workflow stage.

