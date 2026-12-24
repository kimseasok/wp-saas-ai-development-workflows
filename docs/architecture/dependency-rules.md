# Dependency Rules

1. Dependencies point from product-neutral foundations toward composition, never back from foundations to products.
2. `shared-utils` contains only demonstrated cross-package utilities and depends on no higher module.
3. `theme-core` and `design-system` may use `shared-utils` but remain mutually independent unless an ADR changes this.
4. Blocks may consume stable core/design contracts; patterns/templates compose blocks and tokens, not block internals.
5. Optional integrations load conditionally and cannot become a base-package requirement.
6. Tools consume documented public inputs; generated products cannot import tools or repository paths.
7. Plugins cannot depend on an active theme. Themes may recommend plugins and integrate through presence-checked public contracts.
8. External dependencies require purpose, compatibility, license, lock, security, and update policies.

Cycles, hidden filesystem coupling, product imports from shared packages, and undeclared runtime dependencies are mandatory failures. Future automated graph validation should derive boundaries from package manifests once manifests exist.

