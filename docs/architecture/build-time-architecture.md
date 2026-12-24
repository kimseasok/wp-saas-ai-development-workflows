# Build-Time Architecture

**Status:** Starter slice implemented; the generalized multi-product framework remains proposed. The current slice includes a versioned starter schema, validator, builder, deterministic packager, and package inspector.

```mermaid
flowchart LR
  Config[Validated product configuration] --> Scaffold[Scaffolder]
  Packages[Reusable packages] --> Assemble[Builder/assembler]
  Scaffold --> Assemble
  Assets[Approved product assets/content] --> Assemble
  Assemble --> Validate[Source/generated validator]
  Validate --> Test[Pre-package source and assembly tests]
  Test --> Package[Production packager]
  Package --> ZIP[Versioned ZIP + manifest + checksum]
  ZIP --> Inspect[Package inspection against the manifest]
  Inspect --> Accept[Independent acceptance of this exact ZIP]
```

Each stage must use explicit versioned inputs, deterministic ordering, actionable failures, and no ambient secrets. The builder bundles required runtime material and keeps products independent of the monorepo. After packaging, bind the manifest, inspection and independent clean-install acceptance to the same SHA-256. A changed ZIP requires new inspection and acceptance. Cache keys must cover all relevant inputs and cache use requires verified output equivalence.

