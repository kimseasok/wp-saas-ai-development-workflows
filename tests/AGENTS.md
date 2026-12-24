# Tests Instructions

Tests verify public behavior without changing production semantics. They MAY consume public contracts and isolated fixtures. They MUST NOT depend on execution order, external production data, or hidden credentials. Names describe behavior and outcomes. Require reproducible setup, cleanup, and traceability to requirements. Use wordpress-testing with run-qa and use [TEST-005](../.agents/rules/testing-standards.md) to translate console output into durable report statuses. Accept only deterministic results, disclosed exclusions, and reproducible evidence.

