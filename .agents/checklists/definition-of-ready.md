# Definition of Ready

**Applies:** before material implementation. `[M]` is mandatory; `[R]` recommended. Evidence is a linked PRD/task/design or recorded decision.

- [ ] **[M]** Problem, target users, desired outcome, owner, and priority are stated.
- [ ] **[M]** In-scope behavior and explicit exclusions are defined.
- [ ] **[M]** Acceptance criteria are measurable and each has a validation method.
- [ ] **[M]** Affected modules/products and required dependencies are identified.
- [ ] **[M]** Security, privacy, accessibility, performance, compatibility, licensing, and data risks are assessed as applicable.
- [ ] **[M]** Each architecture decision or contract required for the implementation slice has recorded approval. Proposals identify an owner, the missing decision, and the affected slice.
- [ ] **[M]** Required environments, permissions, content/assets, and prerequisites exist.
- [ ] **[R]** Delivery stages, estimates, rollout/migration, and evidence locations are planned.

Completion requires every applicable mandatory item checked. A missing item is `BLOCKED`, with the evidence/decision owner recorded; implementation MUST NOT begin where the gap changes safe design.

