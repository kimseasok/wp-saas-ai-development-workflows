# Testing Architecture

```mermaid
flowchart LR
  Req[Requirements] --> Unit[Unit: transforms/helpers]
  Unit --> Integration[Integration: WordPress/modules]
  Integration --> Build[Generate production ZIP]
  Build --> Accept[Clean install and acceptance]
  Accept --> Specialist[Visual / a11y / performance / security]
  Specialist --> Compat[Compatibility and upgrade matrix]
  Compat --> Report[QA/release evidence]
```

Source tests provide fast feedback, but release confidence centers on the generated artifact. Fixtures must include saved block content, configurations, optional integration states, and upgrades as applicable. Environments and test data must be reproducible and isolated. Evidence identifies the exact source/artifact and reports all status categories.

Phase 01R uses locked host tools for Python, Node and PHPUnit source tests and a fresh Compose project for live WordPress and Playwright checks. The test wrapper validates volume ownership before writes and retains the candidate ZIP and browser artifacts under the ignored evidence directory. The same local verification command is used by the GitHub Actions job. See the [test guide](../../tests/README.md) and [Phase 01R evidence](../qa/phase-01-remediation/README.md). Full visual regression, axe, Lighthouse and broader compatibility remain outside the implemented baseline.

