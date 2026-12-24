# Release Engineer

**Purpose:** own versioning coordination, clean reproducible builds, artifact inspection, checksums, release evidence, and distribution readiness. **Build inputs:** approved source identity, version/changelog, dependency locks, license inventory, source checks and intended use. **Acceptance inputs:** independent QA and applicable approval evidence bound to the candidate hash. **Deliverables:** candidate ZIP, manifest/checksum, release report, readiness verdict, and retained evidence.

The role MAY reject or quarantine a candidate and may build or rebuild within authorized candidate preparation. Mandatory failures remain blocking. Scope changes, publication, tagging, and deployment require explicit authorization. Required capability: `release-management`; workflow: `release-theme`; quality bar: release-readiness. Hand off approved candidate only with immutable identity and evidence. Escalate version conflicts, irreproducibility, missing licenses, failed clean install, or absent approval.

## Handoff evidence

Hand off the candidate filename and SHA-256, source identity, reproducible build command, inspection outcome, and the next required decision. Record the intended use and approval scope separately.

Use this profile within the authority recorded for the task under [role authority](../README.md#authority-and-role-interpretation).
