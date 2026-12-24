# ADR-0009: Test Generated Production Artifacts

- **Date:** 2026-12-24
- **Status:** Proposed

## Context and drivers
Source tests cannot detect missing/extra package files, incorrect metadata, build transforms, or clean-site failures.
## Alternatives
Source-only testing is fast but incomplete; smoke-testing unpackaged directories differs from distribution; manual checks alone are inconsistent.
## Decision
Treat the exact production ZIP and checksum as mandatory release test subjects on clean WordPress installations.
## Rationale and trade-offs
Release fidelity outweighs slower acceptance pipelines and environment cost.
## Consequences
Build precedes acceptance; any rebuild invalidates artifact-specific evidence; package inspection, install, activation, upgrade, and specialist gates are retained.
## Validation
Intentionally malformed fixture ZIPs should fail validator checks; a real Phase 01 candidate must pass clean installation.

