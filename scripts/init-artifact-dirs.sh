#!/usr/bin/env bash
set -eu

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
mkdir -p -- "$repo_root/artifacts/"{test-results,coverage,screenshots,build-reports}
