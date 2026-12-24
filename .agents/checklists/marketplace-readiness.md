# Marketplace Readiness Checklist

**Applies:** only to a named marketplace with current authoritative rules and a fixed candidate ZIP.

- [ ] **[M]** Marketplace, rules URL/version/date, candidate version/hash, and reviewer are recorded.
- [ ] **[M]** Every mandatory target requirement maps to its authoritative rule, test or inspection, result, and evidence for the candidate hash in a traceability matrix.
- [ ] **[M]** Target validators/review tools execute successfully or are reported blocked.
- [ ] **[M]** Theme/plugin responsibility, metadata, code, security, i18n, accessibility, demo/import behavior, and docs meet target rules.
- [ ] **[M]** Asset/dependency licenses, attribution, screenshots, names, claims, and trademarks are verified.
- [ ] **[M]** Independent theme-quality evidence passes for the same ZIP, with no unresolved critical/high finding. Send the target evidence to release-readiness as an input.
- [ ] **[R]** Reviewer notes and likely manual-review questions have responses.

Stale/missing rules, an unidentified artifact, or an unexecuted mandatory validator yields `BLOCKED`, never compliant. Submission still requires explicit authorization.

