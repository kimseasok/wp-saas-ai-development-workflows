# Test reproducibility audit

A fresh temporary directory accepted the existing validator manifest and lock via `npm ci --offline --ignore-scripts --no-audit --no-fund` with npm 11.19.0, exiting 0 and installing five packages from cache. Existing Python and Node tests passed. [Unit test audit](16-unit-testing-audit.md)

The audit-owned Compose project supplies isolation for this run. A repo-owned command that provisions, verifies, and tears down the required execution layers repeatedly is still needed. Composer and pnpm workspace lock verification remain blocked by missing manifests.
