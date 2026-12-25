# Builder

Contains the starter builder that validates one product configuration and assembles standalone theme files into a new output directory. General multi-product assembly and asset compilation remain planned.

Run `make setup` once to provision the checksum-pinned [WordPress 7.2 schema](https://schemas.wp.org/wp/7.2/theme.json) and locked tools. The builder validates `theme.json` and `styles/alternate.json` against that local schema before creating output. Absent or mismatched schema data and invalid design input produce a nonzero exit. The generated WordPress theme needs no copy of the schema or build tools. [Schema pin](../validator/wordpress-theme-schema.mjs) · [Design System contract](../../docs/adr/0014-design-system-contract.md)

