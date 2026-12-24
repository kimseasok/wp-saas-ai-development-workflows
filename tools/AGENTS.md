# Tools Instructions

Tools own deterministic scaffolding, building, validation, and packaging. They MAY read documented configuration and package sources; MUST NOT become product runtime dependencies or modify files outside explicit targets. Commands use kebab-case, support non-interactive CI, validate inputs, and fail nonzero with actionable errors. Require unit/fixture/idempotency and failure-path tests. Use `architecture-design` plus `develop-feature`; acceptance requires reproducible output and safe dry-run behavior where mutation is material.

