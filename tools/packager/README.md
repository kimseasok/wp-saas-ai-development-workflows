# Packager

Contains the deterministic starter ZIP packager with an allowlisted runtime file set and new-output protection. General manifest generation and multi-product packaging remain planned.

Inspect a generated starter ZIP with the generic release checker and the starter-specific setup check. The latter requires one nonempty copy of each setup PHP file.

```bash
bash .agents/scripts/verify-release.sh path/to/starter.zip
python3 -B tools/packager/pack-starter.py --inspect path/to/starter.zip
```

For standalone QA, use the inspected ZIP and its expected SHA-256 with `bash tests/integration/verify-starter-zip.sh ZIP SHA256`. The script requires the repository's test prerequisites and installs the ZIP on an isolated stock WordPress site. [Phase 02 verification plan](../../docs/planning/phase-02-theme-core.md#acceptance-and-test-design)

