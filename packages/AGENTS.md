# Packages Instructions

Reusable packages provide product-neutral source inputs. They MAY depend on lower-level `shared-utils` and documented peer contracts, MUST remain acyclic, and MUST NOT depend on `themes/`, `plugins/`, `tools/`, or product configuration. Use kebab-case package names, namespaced PHP/TypeScript, public contract documentation, unit tests, and integration tests for cross-package behavior. Use `architecture-design` plus the relevant implementation skill and `develop-feature`/`refactor-module`; pass architecture review and Definition of Done.

