# Runtime compatibility audit

The pinned starter environment reported WordPress 7.2, PHP 8.5.14, MariaDB 10.11.20 and WP-CLI 3.0.1 during the audit. Node 22.21.1 ran the build and Node suite. npm 11.19.0 reproduced the five-package validator install from its lock in a scratch directory. See the [adopted baseline](../../adr/0011-phase-01-starter-baseline.md) and [runtime evidence](08-infrastructure-audit.md).

Host Composer and pnpm versions establish tool availability. The required project workspaces, PHPUnit compatibility, Playwright compatibility and broader support matrix remain unverified.
