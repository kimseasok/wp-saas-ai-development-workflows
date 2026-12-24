# Documentation Standards

- **DOC-001:** Durable docs MUST identify scope, owner or decision authority, status, and last meaningful date when time-sensitive. Rationale: usability.
- **DOC-002:** Proposed, implemented, verified, deprecated, and blocked states MUST be distinguished; test claims MUST cite executed evidence and identify the version or artifact tested. Rationale: accuracy.
- **DOC-003:** Architecture/behavior/configuration/public contract changes MUST update affected docs in the same change; decisions require ADRs. Rationale: synchronization.
- **DOC-004:** Local links MUST be relative and resolvable; filenames use kebab-case except conventional names. Rationale: portability.
- **DOC-005:** Normative policy SHOULD have one owner document and be referenced elsewhere rather than copied. Rationale: consistency.
- **DOC-006:** Secrets, personal data, proprietary customer content, and unsupported compliance claims MUST NOT appear in docs/evidence. Rationale: privacy/legal safety.

## Human readability

**DOC-007.** All human-facing project documents MUST be readable by their intended audience. This applies across the repository and to distributed documentation, including READMEs, policies, agent instructions, prompts, templates, reports, and written handoffs.

- Put the purpose, outcome, or decision near the top. Use descriptive headings when the reader needs to navigate several topics.
- Use plain language. Define unfamiliar terms and abbreviations on first use, or link to their authoritative definition. Use the same term for the same concept.
- For instructions, state applicable prerequisites, where to start, steps in execution order, and how to recognize success. Identify which steps are required, optional, or conditional where the distinction matters.
- For reports and handoffs, make the conclusion, its supporting evidence, any limitation or blocker, and the next action clear. Include the decision owner when a decision is pending.
- Check the document in its intended format. Links, lists, code examples, and tables must make sense in context. Label examples and placeholders so readers can distinguish them from commands or values they can use as written.

For each new or changed document, the author MUST read the affected content as the intended audience, including any surrounding sections needed to understand the change. The reviewer MUST confirm that the applicable criteria are met and record the scope and outcome with the change evidence. For a literal typo or existing-link correction, verify the edited text or link in context under the documentation-only route. Where a workflow requires independent review, follow that requirement. Automated structure and link checks provide supporting evidence. They cannot satisfy the readability review by themselves.

