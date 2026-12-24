# WordPress Standards

Applies to themes, plugins, blocks, patterns, templates, and integrations.

- **WP-001:** Native WordPress/Gutenberg APIs and core blocks MUST be preferred when they meet requirements; WordPress core MUST NOT be modified. Rationale: compatibility.
- **WP-002:** Blocks MUST use correct metadata registration, unique namespaces, compatible editor/frontend assets, and migrations/deprecations for saved-content changes. Rationale: content integrity.
- **WP-003:** Themes MUST remain presentation-only. Plugin functionality MUST operate independently of the active theme. Themes that use an optional plugin MUST handle its absence through the documented integration contract. Rationale: portability.
- **WP-004:** User-visible strings MUST be translation-ready with the product text domain; slugs, handles, options, hooks, and PHP symbols MUST be uniquely prefixed/namespaced. Rationale: ecosystem coexistence.
- **WP-005:** Code MUST preserve user-customized content/settings and define safe activation, upgrade, deactivation, and uninstall behavior. Rationale: prevent data loss.
- **WP-006:** Assets MUST be registered/enqueued through WordPress, conditionally loaded where practical, and versioned consistently. Rationale: correctness/performance.
- **WP-007:** Supported WordPress/PHP versions MUST be documented and tested; unsupported assumptions MUST NOT be presented as verified. Rationale: honest compatibility.

