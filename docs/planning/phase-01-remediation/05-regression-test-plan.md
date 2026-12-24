# Regression test plan

| Tests | Related requirements | Expected behavior |
|---|---|---|
| Baseline, Python and Node suites, PHPUnit | TOOL-005–008, TEST-001/005 | Existing tests remain green. The build includes all native templates and the theme setup registers native block styles. |
| Isolated Compose and live WordPress | ENV-002–012, THM-001–008, TEST-002/004/007/008 | Configuration passes, pinned services start, fixtures survive restart with edits and stable IDs, and candidate activation and native APIs work. |
| Playwright fixture routes and editor | THM-009–014, TEST-003/005/006 | Front and archive routes work at two widths. An editable template is visible, user styles survive reload and affect the frontend, and native pattern blocks can be inserted and edited. |
| Unified gates | TOOL-001–008, DOC-005 | Dependency locks resolve, lint and analysis run, and a failing stage returns a nonzero exit. Remote CI execution is tracked separately. |

The Phase 01 criterion IDs remain unchanged. See the [comparison](../../qa/phase-01-remediation/07-acceptance-comparison.md).
