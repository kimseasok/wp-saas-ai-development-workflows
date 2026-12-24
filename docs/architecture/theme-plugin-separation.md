# Theme and Plugin Separation

Use the “theme switch” test: if users should retain data or capability after activating another theme, it belongs in a plugin.

| Theme owns | Plugin owns |
|---|---|
| `theme.json`, global styles, templates/parts | custom data/schema and migrations |
| presentation patterns and product visual identity | roles/capabilities, business rules, jobs |
| theme supports and presentation assets | REST/AJAX/admin workflows and imports |
| optional styling of documented plugin output | integrations that must survive theme changes |

Themes may recommend a companion plugin and conditionally style or call its public contract. They must render safely when it is absent. Plugins must use neutral default markup/styles and operate under another theme. Activation must not silently create destructive content; import actions need explicit user consent, capability/nonce validation, idempotency, and recovery behavior.

