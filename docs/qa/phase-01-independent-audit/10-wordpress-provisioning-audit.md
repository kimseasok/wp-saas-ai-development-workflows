# WordPress provisioning audit

WP-CLI found the fresh database uninstalled, and explicit `wp core install` succeeded. Two invocations of [starter-smoke.php](../../../tests/integration/starter-smoke.php) left one synthetic fixture with the expected title and content. The first pre-install CLI probe emitted a WordPress `HTTP_HOST` warning without preventing installation.

The audit supplied the install and activation sequence. The repository does not expose the brief's idempotent initialization workflow or its required fixture set. The fixture's repeatability therefore establishes only the starter smoke behavior. See the [runtime log location](08-infrastructure-audit.md).
