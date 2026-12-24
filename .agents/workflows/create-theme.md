# Create Theme Workflow

## Objective and applicability

Assemble an independently installable WordPress block theme for a defined internal or commercial scope.

## Inputs and preconditions

Ready product or starter requirements, text domain, supported environment, design direction, optional plugin requirements, and asset rights. Use theme-development and design-system, with pattern/block and specialist skills as applicable.

## Execution stages and ownership

1. Product defines scope and target and records whether demo content applies. If it does not, record `NOT_APPLICABLE` with the reason. An internal starter can rely on deterministic development fixtures without shipping a commercial demo. Design and Architecture select tokens, patterns, templates, optional plugin contracts and user-customization criteria. Record any material decisions and pass architecture review where applicable.
2. WordPress and Frontend engineers implement configuration and assets, test source behavior, and document licensing and build inputs. Verify the theme works without an optional plugin. Pass applicable code-review and source quality gates.
3. **Prepare applicable demo content before building the candidate.** Product and Design specify pages, representative posts and custom content, navigation, native patterns and approved images or other assets with license evidence. Developers prepare deterministic fixtures and document installation or import prerequisites and steps. Define how QA will verify rendering and navigation in a clean environment.
4. For authorized candidate preparation, follow [release-theme](release-theme.md) to build, hash and inspect. QA independently verifies the exact ZIP using [audit-theme](audit-theme.md). When demo content applies, verify the documented setup and representative demo rendering and navigation before release approval. Record that evidence or the justified `NOT_APPLICABLE` decision with the release owner's scoped decision. Apply marketplace checks for a named target. Otherwise, hand off verified source work and state which candidate checks remain pending.

## Validation and exit

Deliver approved source/configuration, asset inventory and test evidence. For authorized candidate preparation, also deliver the candidate manifest and independent exact-ZIP evidence. Failed licensing, installation, security, or mandatory compatibility blocks acceptance. Preserve the candidate identity throughout the review.

