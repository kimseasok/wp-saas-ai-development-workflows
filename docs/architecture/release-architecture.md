# Release Architecture

**Status:** Process established; no product release exists.

```mermaid
flowchart LR
  Approved[Approved source/version] --> Clean[Clean locked build]
  Clean --> Candidate[ZIP plus SHA-256 and provenance]
  Candidate --> Inspect[Inspect exact ZIP against its manifest]
  Inspect --> Install[Clean install/upgrade]
  Install --> Gates[Independent QA and applicable specialist checks]
  Gates --> Report[Verified hash and release report]
  Report --> Approval[Authorized internal or external acceptance]
  Approval -. separate authorization .-> Publish[Publish/submit]
```

Each theme/plugin versions independently. A revision change requires a newly identified candidate. Required provenance includes product/version, source revision or source manifest, build command/tool versions, dependencies, artifact size/SHA-256, test environments, results, licenses, approvals, and limitations. Attach current named-market evidence only where a marketplace is selected. For the starter, acceptance is a verified internal handoff. Retain artifacts in the approved evidence system. `dist/` is an ignored local staging area.

Publishing, marketplace submission, tagging, remote releases, and deployment are external actions requiring explicit authorization.
