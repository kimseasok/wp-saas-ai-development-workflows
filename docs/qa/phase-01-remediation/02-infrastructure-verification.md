# Infrastructure verification

Disposable startup verified the pinned database, WordPress and Mailpit health checks. Explicit service selection kept WP-CLI out of the long-running service set. Separate audit projects exercised clean installation and package activation. Sanitized run evidence is stored under `artifacts/phase-01-remediation/`.

The successful local path retained the same WordPress URL after recreation and captured one synthetic WordPress message through Mailpit. The test suite checked the exact package hash `682bd565fff1cb0cf3d05759d5fe843530b78cde2dc53c398b8f4a4513b8a538` before installation.

An early prompt-mode run exposed its disposable secret in transient diagnostics. The stored log was redacted and the project cleaned up. The wrapper now supplies the install input inside the CLI process without prompt output.
