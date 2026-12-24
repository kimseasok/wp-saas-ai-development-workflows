# Repository Architecture

**Status:** Directory boundaries established; the starter configuration/build/package slice and local Compose environment are implemented. Most reserved packages, plugins, and general-purpose tools remain future work.

| Area | Durable responsibility | Distribution status |
|---|---|---|
| `.agents/`, `AGENTS.md` | permanent AI engineering governance and reusable project context | internal only |
| `packages/` | reusable framework source inputs | internal; compiled/copied selectively |
| `themes/` | product configuration/source | built ZIP is distributed |
| `plugins/` | persistent functionality products | built ZIP is distributed |
| `tools/` | scaffolding/build/validation/package automation | internal only |
| `tests/`, `infrastructure/` | development and CI verification | internal only |
| `docs/` | architecture, decisions, plans, reports | internal unless selected docs ship |
| `artifacts/` | transient execution evidence | CI/local, ignored by default |
| `dist/` | generated production candidates | ignored by default; release system retains |

Permanent instructions and meaningful docs should be version controlled. Dependencies, secrets, local WordPress state, caches, raw coverage, screenshots, and generated ZIPs are ignored. Approved QA/release reports may be versioned under `docs/`; bulky evidence belongs in CI artifacts with stable references.

[Agent context](../../.agents/context/README.md) indexes project purpose, repository boundaries, and current state for reuse across tasks. The linked architecture, decisions, plans, and verification records remain the sources for those facts.

[ADR-0011](../adr/0011-phase-01-starter-baseline.md) defines the reference platform. The validator has a locked Node manifest; introduce other package manifests with their first consumer and a reviewed version strategy. The local Compose configuration and its documented inputs provide the initial environment definition.

Permanent scaffold folders carry a README or tracked marker. The four ignored `artifacts/` subfolders are created by [the artifact setup script](../../scripts/init-artifact-dirs.sh) or their producers. The structure gate accepts a clean checkout before transient output creation.

