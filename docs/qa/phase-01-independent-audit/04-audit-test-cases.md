# Audit test cases

| Case | Procedure | Expected outcome | Evidence |
|---|---|---|---|
| A01 | Check available local refs and the Phase 00 handoff, then run the baseline gate | A reviewed entry decision and intact structure | [Governance](05-governance-verification.md) |
| A02 | Validate Compose, start the pinned services on an ephemeral loopback port, and inspect service versions and bindings | Healthy services with private database networking | [Infrastructure](08-infrastructure-audit.md) |
| A03 | Check WP-CLI install state, install into fresh volumes, then run the fixture twice | Fresh install and one stable fixture | [Provisioning](10-wordpress-provisioning-audit.md) |
| A04 | Stop and restart the same disposable project and recheck install, theme and fixture | Identical state after restart | [Persistence](11-persistence-and-isolation-audit.md) |
| A05 | Build default twice and warm once, compare ZIPs, validate checksum and activate the exact default ZIP | Deterministic artifact and active block theme | [Distribution](22-distribution-integrity-audit.md) |
| A06 | Request the fixture URL and inspect header, main and fixture content; attempt viewport captures | Rendered fixture at the audited route | [Rendering](13-template-rendering-audit.md) |
| A07 | Run existing Python and Node suites and compare required test runners with repository entry points | Test results report failures and harness gaps explicitly | [Testing](16-unit-testing-audit.md) |
| A08 | Inspect development guide, lockfiles, source contracts and CI paths | Procedures work from a clean checkout, and tools are reproducible | [Developer experience](23-developer-experience-audit.md) |

The [traceability matrix](02-requirements-traceability.md) gives the resulting acceptance status by original ID.
