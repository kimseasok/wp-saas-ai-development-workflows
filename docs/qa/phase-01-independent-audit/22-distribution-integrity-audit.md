# Distribution integrity audit

The two default ZIPs were byte-identical. The warm input produced a different ZIP. The default archive passed version, checksum, allowed layout and development-only exclusion checks, and WordPress installed and activated it. The default ZIP's SHA-256 was `73657d9ebd5b72e54c5f2662c34f4e481d260d96657a3fec4efa931b45519fcc` before and after runtime checks.

The seven files all sit under the single `starter/` root. No workspace dependency directory or internal tooling entered the archive. No companion plugin was active during rendering. See the [build instructions](../../../themes/starter/README.md#build-and-inspect) and [runtime evidence location](08-infrastructure-audit.md).
