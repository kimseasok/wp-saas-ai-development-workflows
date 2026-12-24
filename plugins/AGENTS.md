# Plugins Instructions

Plugins own persistent business functionality, data, capabilities, jobs, and integrations. They MAY consume shared utilities through bundled or explicit contracts; MUST NOT depend on an active theme or monorepo tooling. Use unique namespaces, prefixes, capability/nonce checks, migrations, uninstall policy, and translation domains. Require unit, WordPress integration, activation/deactivation, upgrade, security, and clean-install tests. Use `plugin-development`/`create-plugin`; pass code review and Definition of Done.

