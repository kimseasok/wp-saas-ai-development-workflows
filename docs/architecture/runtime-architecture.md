# Runtime Architecture

**Status:** Theme runtime demonstrated by the generated internal starter; companion-plugin runtime remains proposed. No public product release exists.

```mermaid
flowchart TD
  WP[WordPress core] --> Theme[Generated block theme]
  WP --> Plugin[Companion plugin]
  Theme --> ThemeJSON[theme.json / templates / parts / patterns]
  Theme --> Assets[compiled CSS/minimal JS]
  Plugin --> APIs[hooks / REST / admin / data]
  Theme -. public hooks and presence checks .-> Plugin
  Tools[Internal tools/packages] -. MUST NOT load .-> WP
```

The theme controls presentation, editor configuration, templates, and theme assets. The plugin controls persistent data/business behavior and survives theme changes. Optional integrations fail gracefully. Runtime code uses WordPress lifecycle, capability, nonce, sanitization/validation, escaping, i18n, caching, and asset APIs. No Composer/Node development tree or internal generator is assumed on a customer site.

