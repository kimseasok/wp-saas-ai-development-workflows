# Design System

Owns the starter's shared palette, typography, layout, spacing, and native style projection. Starter v1 can override only `surface`, `text` and `accent`. Omitted values inherit the shared defaults, and invalid fields, references and color contrast stop the build. The base projection includes the `system` font preset, heading and button styles. The variation projection inherits from the effective base and emits the established subset of settings and styles.

The starter owns its template metadata and its `Warm` variation descriptor. The warm starter build is a separate palette input. WordPress applies and saves variations through the Site Editor using its normal Global Styles behavior. The builder writes native JSON, and the package itself stays in the development repository. New preset scales and block styles are deferred until a consumer requires them. [Accepted contract](../../docs/adr/0014-design-system-contract.md)

