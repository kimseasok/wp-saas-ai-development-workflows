# Coding Standards

Applies to source, tests, and scripts; language-specific tools refine these rules.

- **CODE-001:** Code MUST optimize for readability, explicit intent, and the smallest coherent design; dead/speculative code MUST NOT be added. Rationale: maintainability.
- **CODE-002:** Functions/classes/modules SHOULD be focused; abstractions MUST have current reuse or boundary value. Rationale: avoid accidental complexity.
- **CODE-003:** PHP SHOULD use appropriate scalar/return/property typing compatible with the matrix; public contracts MUST be explicit. Rationale: predictable behavior.
- **CODE-004:** Dependencies SHOULD be injected when it improves testing or lifecycle control; global state MUST be minimized. Rationale: isolation.
- **CODE-005:** Names MUST follow language/WordPress conventions and unique project namespaces; errors MUST be handled or propagated explicitly at the responsible boundary, preserving enough context for diagnosis without exposing sensitive inputs. Rationale: diagnosability.
- **CODE-006:** User-facing failures MUST be safe and actionable; logs MUST exclude secrets and unnecessary personal data. Rationale: security/privacy.
- **CODE-007:** Applicable formatter, linter, static analysis, syntax, and test checks MUST pass; unavailable checks MUST be reported. Rationale: honest quality gates.

