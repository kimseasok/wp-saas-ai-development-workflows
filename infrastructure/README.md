# Infrastructure

The local starter runs WordPress on Apache with MariaDB and Mailpit. WP-CLI is an on-demand helper. Images are pinned by digest in the [Compose definition](docker/compose.yml). The [starter baseline](../docs/adr/0011-phase-01-starter-baseline.md) records the WordPress runtime versions.

## Start the disposable site

From the repository root, copy [`.env.example`](../.env.example) to a private, ignored `.env` and fill its three secrets with distinct generated values. Alternatively set `WPTF_ENV_FILE` to a private file outside the repository. Keep the same credentials and ports across restarts. Shell environment values take precedence over the file.

```bash
make setup
bash scripts/dev/site.sh config
make up
make init
make seed
```

`make up` starts and waits for the three long-running services. `make init` installs an empty database, builds and installs the starter if absent, and activates it. The initial local user is `wptf-admin`. `make seed` adds missing fixtures by slug and initializes the front and posts page settings on a newly managed site. Existing fixture content and administrator credentials are preserved on reruns.

WordPress defaults to `http://127.0.0.1:8088` and Mailpit to `http://127.0.0.1:8025`. Use `WPTF_PORT` and `WPTF_MAIL_PORT` for conflicts. The database is accessible only on the Compose network. The development-only mail hook sends mail to Mailpit and stays outside the starter package.

## Verify and reset

```bash
make status
make logs
make restart
docker compose --env-file .env -p wp-saas-dev -f infrastructure/docker/compose.yml run --rm --no-deps -T cli wp core is-installed
make down
```

`make restart` and `make down` preserve `wp-saas-dev` volumes. A previous project named `wp-saas-phase01` uses its own separate storage. If initialization reports a URL mismatch, restart on the original port or explicitly migrate the URL. A change to local source requires a fresh test project or deliberate reinstall of a new candidate on the development site.

`make test-integration`, `make test-e2e`, and `make verify` allocate fresh `wptf-test-*` projects with generated credentials and check the project-owned mounts before test writes. They remove only that project's containers, network, and volumes on exit. The development wrapper exposes no destructive reset command. See [test commands](../tests/README.md).

