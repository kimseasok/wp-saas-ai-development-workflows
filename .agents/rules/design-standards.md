# Design Standards

- **DES-001:** Shared styling MUST use semantic design tokens with documented fallbacks; raw values SHOULD NOT be duplicated when a token applies. Rationale: configurable consistency.
- **DES-002:** Typography, spacing, color, motion, and layout scales MUST be coherent, responsive, and editor/frontend consistent. Rationale: predictable authoring.
- **DES-003:** Text/UI contrast, focus indication, keyboard use, zoom/reflow, reduced motion, and semantic structure MUST meet approved accessibility criteria. Rationale: inclusive use.
- **DES-004:** JavaScript MUST be omitted when HTML/CSS/native blocks satisfy the interaction. Rationale: performance/resilience.
- **DES-005:** Commercial themes MUST achieve distinct identities through configuration/product layers, not copied proprietary layouts, code, or assets. Rationale: legal and product integrity.
- **DES-006:** Designs MUST specify applicable loading, empty, error, hover, focus, active, disabled, narrow, wide, and content-extreme states. Identify whether each state is owned by a token, component, or product. Rationale: implementable UX.

