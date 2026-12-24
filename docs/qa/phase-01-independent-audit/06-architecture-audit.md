# Architecture audit

The builder consumes configuration, shared tokens, a template, and a pattern before distribution. The ZIP contains standalone WordPress files. Its PHP bootstrap loads a bundled setup file, and native WordPress services own the persisted site state. This matches the scoped build-time and runtime boundaries. [Module boundaries](../../architecture/module-boundaries.md) and [starter guide](../../../themes/starter/README.md)

ADR-0011 covers the current internal starter. Extending the foundation to automated provisioning, a wider template hierarchy, PHP and browser runners, and CI requires evidence for the broader Phase 01 brief. See [Phase 02 prerequisites](25-phase-02-architecture-readiness.md).
