# WordPress Theme Factory

WordPress Theme Factory is an internal monorepo for assembling independently installable WordPress block themes and companion plugins from reusable build-time components.

## Choose your workflow

| I want to… | Start here | What to verify |
|---|---|---|
| Contribute a change | Read [AGENTS.md](AGENTS.md) and [CONTRIBUTING.md](CONTRIBUTING.md), then pick a workflow from the [task routing index](.agents/README.md#task-routing). | Run the [baseline checks](#validation) and the tests relevant to your change. Record the results in your handoff. |
| Build the starter theme | Follow [Build and inspect](themes/starter/README.md#build-and-inspect) from the repository root. You’ll need Node 22, npm, and Python 3.9+. | The build produces `dist/starter-0.1.0.zip` and the package verifier reports its SHA-256. |
| Develop or test the starter | Follow [local setup](infrastructure/README.md#start-the-disposable-site) with Docker Engine, Compose, Node 22, pnpm, PHP 8.3+, and Composer. | `make verify` runs the source checks and the clean-install integration and browser tests. |

## Phase 01 status

The internal starter and its local development and verification workflows are available. Phase 01R developer evidence, remaining blockers, and the admission decision are tracked in the [remediation report](docs/planning/phase-01-remediation/06-completion-report.md).

## Architecture

- `packages/` — reusable product-neutral inputs.
- `themes/` — standalone presentation products, including the Phase 01 starter build inputs.
- `plugins/` — standalone persistent functionality.
- `tools/` — build-time scaffolding, build, validation, and packaging.
- `tests/` and `infrastructure/` — reproducible verification and local/CI environments.
- `.agents/` and `AGENTS.md` — permanent AI-assisted engineering instructions.
- `docs/` — durable architecture, decisions, plans, QA, and release knowledge.
- `artifacts/` and `dist/` — transient evidence and generated distributions (ignored by default).

See the [system overview](docs/architecture/system-overview.md) for how the build assembles products and the [repository map](.agents/context/repository-map.md) for where changes belong.

## Internal starter baseline

The adopted starter baseline uses pinned WordPress 7.2.0, the bundled block editor, PHP 8.5, MariaDB 10.11, Docker Compose, and WP-CLI. Node 22 validates configuration and assembles the theme, and Python packages it. See [ADR-0011](docs/adr/0011-phase-01-starter-baseline.md) for the internal compatibility decision and [the Compose definition](infrastructure/docker/compose.yml) for the pinned images.

## Validation

Run these checkout checks from the repository root with Bash, Python 3.9+, and PyYAML 6.x available to `python3`.

```bash
.agents/scripts/run-quality-gates.sh
python3 -B -m unittest discover -s tests/unit -p 'test_*.py'
```

The baseline runner checks repository structure, local Markdown links, Bash syntax, and credential indicators. The Python suite covers the governance validators and starter packager. See [validator usage](.agents/README.md#validator-usage) for exit statuses and the [starter guide](themes/starter/README.md#build-and-inspect) for Node configuration tests.

Run `make setup` and `make verify` for the complete local Phase 01 command path. The [test guide](tests/README.md) describes the individual checks and the isolation rules.

### Inspect a built ZIP

After building the documented starter candidate, run this command with `sha256sum` available:

```bash
.agents/scripts/verify-release.sh dist/starter-0.1.0.zip --version 0.1.0
```

Package inspection checks the archive and reports its digest. For candidate acceptance, independently install and exercise that exact ZIP in clean WordPress and retain the results under the [QA evidence index](docs/qa/README.md).

## Licensing

The repository license decision remains open. See the [licensing rules](.agents/rules/licensing-standards.md) for distribution and third-party asset requirements.

