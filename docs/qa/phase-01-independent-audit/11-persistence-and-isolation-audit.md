# Persistence and isolation audit

The audit used verified fresh projects named `wptf-audit-awjfhl9b-retry` and `wptf-audit-awjfhl9b-browser`, each with its own site, database and network. After stop and start, WP-CLI confirmed the installation, the starter remained active, and the fixture retained its ID. Cleanup removed the audit scopes, including the initial startup attempt. The existing development projects remained running.

This demonstrates project-level isolation for audit execution. The repository's required developer/test data separation and guarded reset workflow are still missing. A repository-owned test lifecycle and sequential clean reruns are required for acceptance.
