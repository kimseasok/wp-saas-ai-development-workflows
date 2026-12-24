# WordPress integration audit

Two live WP-CLI smoke invocations confirmed activation, block-theme detection, the bundled setup feature, and pattern parsing and insertion. The audit used a fresh WordPress database and the same package hash as the distribution report. [Smoke source](../../../tests/integration/starter-smoke.php)

A general integration runner, representative fixtures, dedicated test lifecycle and automatic test setup are absent. See the [persistence and isolation audit](11-persistence-and-isolation-audit.md).
