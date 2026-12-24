# Release Readiness Checklist

**Applies:** each independently versioned internal or external theme or plugin candidate. Block themes follow [release-theme](../workflows/release-theme.md). Plugin candidates require a documented package inspection and acceptance procedure appropriate to their contract before release readiness can pass. Scope compatibility, upgrade, and specialist cases to approved requirements. Marketplace verification is mandatory only for a named target.

- [ ] **[M]** Approved source revision or approved local source manifest identifies the inputs. Product/version, compatibility, date, and release owner agree across metadata, changelog, and documentation.
- [ ] **[M]** Locked dependencies and clean, documented build reproduce the candidate.
- [ ] **[M]** Production ZIP structure and contents pass the applicable package inspection and exclude development-only files. Block-theme candidates use `verify-release.sh`. Plugin candidates use their documented package inspection procedure.
- [ ] **[M]** Independent QA evidence identifies the exact ZIP by SHA-256 and records clean install and activation, applicable upgrade and regression cases, and results for the approved compatibility matrix.
- [ ] **[M]** Applicable security, accessibility, performance, theme-quality and licensing checks pass. For a named marketplace, the [marketplace checklist](marketplace-readiness.md) has passing evidence for the same candidate hash.
- [ ] **[M]** Changelog, user/developer docs, license/attribution inventory, known limitations, and support notes are complete.
- [ ] **[M]** Artifact manifest includes filename, size, SHA-256, source ID, build command/tools, and evidence links.
- [ ] **[M]** No unresolved critical/high finding or failed mandatory gate remains. Any permitted medium/low security risks are recorded per [SEC-007](../rules/security-standards.md). Verify the candidate hash again and record approval scoped to internal handoff or external release.
- [ ] **[R]** Rollback, support monitoring, and announcement plan exist.

Failure of any applicable mandatory item blocks release. Publishing/tagging/submission is a separate authorized action.
