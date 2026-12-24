# Infrastructure audit

Quiet Compose validation and startup passed for the pinned database and WordPress services on a fresh project. The web binding was ephemeral loopback port 32769. The database had no published host binding. Both long-running services reported healthy, and WP-CLI operated through its on-demand container. See the [Compose definition](../../../infrastructure/docker/compose.yml).

The first audit invocation enabled the tools profile during an untargeted startup, which started the one-shot CLI container and caused the wait to exit 1. The retry explicitly targeted `db wordpress` and used `run --rm -T cli wp …` for operations. The first retry also caught the builder's expected rejection of an existing output directory. The successful build used fresh scratch destinations. Mailpit and a repository-owned dedicated test service remain absent.

Raw evidence is in `artifacts/phase-01-independent-audit/infrastructure/`. The retained runtime script records the effective commands. The timestamped log records startup, versions, installed ZIP, fixture and teardown. It uses synthetic data and contains no credential values.
