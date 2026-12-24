# Theme Core

Theme Core owns the starter's native block-style setup. `register_theme_setup(): void` registers `after_setup_theme` at priority `10`. Call it during theme loading, before that hook fires. The callback identity stays fixed across repeated calls, so WordPress stores a single registration.

The builder rewrites the source namespace from `WpThemeFactory\ThemeCore` to `WpThemeFactory\Starter` and bundles the PHP at `inc/setup.php` in the starter. The installed theme loads it from its own ZIP. [Setup contract](../../docs/adr/0013-theme-core-setup-contract.md) · [Module boundaries](../../docs/architecture/module-boundaries.md)

