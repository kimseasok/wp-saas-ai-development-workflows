# Integration Library Instructions

Own optional adapters for documented third-party plugin and WordPress APIs. MAY depend on published package contracts and declared external APIs. MUST NOT make optional integrations mandatory, depend on product internals, or conceal version constraints. Prefix adapters by provider. Use plugin-development or theme-development according to runtime ownership, with develop-feature or fix-bug. Document supported versions and graceful degradation. Require absence/presence, compatibility, security, and integration tests. Accept only isolated loading against the stated compatibility range.

