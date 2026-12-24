# Theme Quality Checklist

**Applies:** built theme candidate; evidence MUST identify ZIP hash and clean WordPress environment.

- [ ] **[M]** ZIP contains valid `style.css`, `theme.json`, `templates/index.html`, metadata/version/text domain, and no extra wrapper directory error.
- [ ] **[M]** Exact ZIP installs/activates on clean supported WordPress without PHP errors, notices, missing assets, or internal tooling.
- [ ] **[M]** Editor and frontend evidence covers applicable templates, parts, navigation, patterns, responsive layouts, and saved user customization after a relevant update.
- [ ] **[M]** Strings use the correct text domain; RTL/localization implications are tested as scoped.
- [ ] **[M]** Manual keyboard, focus, reflow, contrast, structure, and automated accessibility checks have evidence.
- [ ] **[M]** Performance budgets and conditional/minimal asset loading pass.
- [ ] **[M]** Security checks and plugin absence/presence behavior pass; no persistent business logic is in the theme.
- [ ] **[M]** All code/assets/fonts/images have distribution rights and notices.
- [ ] **[M]** The package passes the [ZIP verifier](../README.md#validator-usage), excludes development metadata, build tools, and source maps, and has been independently reviewed for unexpected secrets, dependencies, and tooling that name-based checks cannot identify.

Any failed mandatory item blocks theme-quality. Marketplace acceptance is not implied.

