# Git and Change Management Standards

- **GIT-001:** Inspect and preserve existing user changes, including untracked files. Leave unrelated changes intact. Rationale: ownership.
- **GIT-002:** Diffs/commits SHOULD be focused and reviewable; commit messages SHOULD state an imperative outcome and context. Rationale: traceability.
- **GIT-003:** Secrets, dependency directories, temporary evidence, and unnecessary generated artifacts MUST NOT be committed. Rationale: security/repository health.
- **GIT-004:** Destructive history/worktree commands MUST NOT run without explicit authorization and exact target verification. Rationale: recoverability.
- **GIT-005:** Commits, pushes, tags, remote releases, marketplace submission, publishing, and deployment require explicit authorization. Rationale: external side effects.
- **GIT-006:** Significant architecture changes MUST link an ADR; generated distributions SHOULD link source revision/build evidence rather than be committed unless policy explicitly requires it. Rationale: provenance.

