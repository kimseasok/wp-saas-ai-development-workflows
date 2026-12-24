#!/usr/bin/env bash
set -u

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
failures=0
passes=0

pass() { printf 'PASSED: %s\n' "$1"; passes=$((passes + 1)); }
fail() { printf 'FAILED: %s\n' "$1" >&2; failures=$((failures + 1)); }

required_dirs=(
  .agents/context .agents/skills .agents/roles .agents/workflows .agents/rules .agents/checklists .agents/templates .agents/prompts .agents/scripts
  packages/theme-core packages/design-system packages/block-library packages/pattern-library packages/template-library packages/integration-library packages/demo-engine packages/shared-utils
  themes/starter plugins/theme-companion plugins/demo-importer tools/cli tools/scaffolder tools/builder tools/validator tools/packager
  tests/unit tests/integration tests/acceptance tests/visual tests/performance infrastructure/docker infrastructure/wordpress
  docs/architecture docs/adr docs/planning docs/development docs/testing docs/standards docs/features docs/qa docs/releases
  scripts artifacts dist
)

required_files=(
  AGENTS.md README.md CONTRIBUTING.md SECURITY.md .gitignore .editorconfig .gitattributes .agents/README.md .agents/structure.md
  .agents/context/README.md .agents/context/project-overview.md .agents/context/repository-map.md .agents/context/current-state.md
  packages/AGENTS.md packages/theme-core/AGENTS.md packages/design-system/AGENTS.md packages/block-library/AGENTS.md packages/pattern-library/AGENTS.md packages/template-library/AGENTS.md packages/integration-library/AGENTS.md
  themes/AGENTS.md themes/starter/AGENTS.md plugins/AGENTS.md tools/AGENTS.md tests/AGENTS.md infrastructure/AGENTS.md docs/AGENTS.md
  docs/architecture/system-overview.md docs/architecture/repository-architecture.md docs/architecture/module-boundaries.md docs/architecture/dependency-rules.md docs/architecture/build-time-architecture.md docs/architecture/runtime-architecture.md docs/architecture/theme-plugin-separation.md docs/architecture/configuration-architecture.md docs/architecture/testing-architecture.md docs/architecture/release-architecture.md
  docs/adr/0001-use-monorepo.md docs/adr/0002-use-wordpress-block-themes.md docs/adr/0003-use-build-time-framework.md docs/adr/0004-separate-theme-and-plugin.md docs/adr/0005-configuration-driven-generation.md docs/adr/0006-use-native-gutenberg-patterns.md docs/adr/0007-design-token-architecture.md docs/adr/0008-independent-product-versioning.md docs/adr/0009-generated-artifact-testing.md docs/adr/0010-ai-engineering-governance.md docs/adr/0011-phase-01-starter-baseline.md
  docs/planning/README.md docs/qa/README.md
  .agents/scripts/check-documents.py .agents/scripts/check-theme-archive.py scripts/init-artifact-dirs.sh
)

skills=(project-planning architecture-design theme-development block-development pattern-development design-system plugin-development wordpress-testing code-review security-review performance-review accessibility-review marketplace-compliance release-management)
roles=(product-manager software-architect ui-ux-designer wordpress-developer frontend-developer qa-engineer security-engineer release-engineer)
workflows=(create-framework create-theme create-block create-pattern create-plugin develop-feature fix-bug refactor-module run-qa audit-theme release-theme)
rules=(architecture coding-standards wordpress-standards dependency-management design-standards testing-standards security-standards documentation-standards git-standards licensing-standards)
checklists=(definition-of-ready definition-of-done architecture-review code-review theme-quality marketplace-readiness release-readiness)
templates=(prd technical-design implementation-plan adr task test-plan qa-report audit-report release-report)
prompts=(plan implement review verify release)
scripts=(validate-structure run-quality-gates verify-release)

for item in "${required_dirs[@]}"; do
  [[ -d "$repo_root/$item" ]] || fail "missing directory $item"
done
for item in "${skills[@]}"; do required_files+=(".agents/skills/$item/SKILL.md"); done
for item in "${roles[@]}"; do required_files+=(".agents/roles/$item.md"); done
for item in "${workflows[@]}"; do required_files+=(".agents/workflows/$item.md"); done
for item in "${rules[@]}"; do required_files+=(".agents/rules/$item.md"); done
for item in "${checklists[@]}"; do required_files+=(".agents/checklists/$item.md"); done
for item in "${templates[@]}"; do required_files+=(".agents/templates/$item.md"); done
for item in "${prompts[@]}"; do required_files+=(".agents/prompts/$item.md"); done
for item in "${scripts[@]}"; do required_files+=(".agents/scripts/$item.sh"); done

for item in "${required_files[@]}"; do
  [[ -f "$repo_root/$item" && -s "$repo_root/$item" ]] || fail "missing or empty required file $item"
done

if command -v python3 >/dev/null 2>&1 && [[ -f "$repo_root/.agents/scripts/check-documents.py" ]]; then
  document_status=0
  python3 "$repo_root/.agents/scripts/check-documents.py" "$repo_root" "${skills[@]}" || document_status=$?
  if [[ "$document_status" -eq 2 && "$failures" -eq 0 ]]; then exit 2; fi
  [[ "$document_status" -eq 0 ]] || fail 'skill frontmatter or local Markdown link validation'
elif [[ "$failures" -eq 0 ]]; then
  printf 'BLOCKED: Python 3 is required for document validation\n' >&2
  exit 2
fi

if [[ "$failures" -eq 0 ]]; then
  pass "required structure, skill metadata, non-empty files, and local Markdown links"
  printf 'SUMMARY: %d passed checks; 0 failures\n' "$passes"
  exit 0
fi
printf 'SUMMARY: %d passed checks; %d failures\n' "$passes" "$failures" >&2
exit 1

