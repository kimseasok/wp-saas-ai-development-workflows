# Architecture Review Checklist

**Applies:** new modules/contracts, cross-module dependencies, data models, generators, and material refactors.

- [ ] **[M]** Requirements trace to components/contracts and a current diagram.
- [ ] **[M]** Build-time, theme runtime, plugin runtime, infrastructure, and artifact responsibilities are separated.
- [ ] **[M]** Dependency direction is explicit, acyclic, minimal, and respects scoped instructions.
- [ ] **[M]** Product-specific behavior stays outside shared packages; generated products are standalone.
- [ ] **[M]** Interfaces define ownership, versioning, errors, configuration validation, and compatibility.
- [ ] **[M]** Security/privacy, performance, failure/recovery, migration, and testing are addressed.
- [ ] **[M]** Alternatives/trade-offs and proposed ADR status are recorded.
- [ ] **[R]** Reversibility, observability, and deprecation strategy are documented.

For each public contract change, link the affected consumers and a migration or compatibility test. Record the ADR status and actual approval separately from the proposed design. Any cycle, runtime tool dependency, unclear data owner, or unmitigated critical risk fails review.

