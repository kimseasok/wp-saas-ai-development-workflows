# Dependency Management Rules

- **DEP-001:** Every dependency MUST have a current purpose, owner, compatible license, and supported version policy. Rationale: supply-chain control.
- **DEP-002:** Versions MUST NOT be chosen arbitrarily; compatibility evidence or an explicitly proposed decision is required. Rationale: reproducibility.
- **DEP-003:** Each package-manager dependency set MUST have a versioned lockfile. CI MUST use the lockfile in frozen or locked mode and fail when the manifest and lockfile disagree. Rationale: deterministic inputs.
- **DEP-004:** Runtime dependencies MUST be minimized and bundled or declared according to product contracts; development packages MUST NOT enter release ZIPs. Rationale: standalone products.
- **DEP-005:** Dependency updates MUST include changelog/advisory/license review and relevant regression tests. Rationale: controlled upgrades.
- **DEP-006:** Circular or undeclared runtime dependencies MUST block release and cannot be waived. Vulnerability dispositions MUST follow [SEC-007](security-standards.md). An unmaintained dependency requires a documented replacement plan and explicit approval from the Software Architect and release owner, provided every mandatory gate still passes. Rationale: reliability and enforceable release boundaries.

