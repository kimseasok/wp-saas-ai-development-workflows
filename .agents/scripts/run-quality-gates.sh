#!/usr/bin/env bash
set -u

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
failed=0
passed=0
blocked=0
not_executed=0
not_applicable=0

run_mandatory() {
  label="$1"; shift
  if "$@"; then printf 'PASSED: %s\n' "$label"; passed=$((passed + 1));
  else printf 'FAILED: %s\n' "$label" >&2; failed=$((failed + 1)); fi
}
require_command() {
  if command -v "$1" >/dev/null 2>&1; then return 0; fi
  printf 'BLOCKED: %s requires %s\n' "$2" "$1" >&2
  blocked=$((blocked + 1))
  return 1
}

defer() { printf 'NOT_EXECUTED: %s\n' "$1"; not_executed=$((not_executed + 1)); }
inapplicable() { printf 'NOT_APPLICABLE: %s\n' "$1"; not_applicable=$((not_applicable + 1)); }

first_configuration() {
  local path
  for path do
    if [[ -f "$repo_root/$path" ]]; then printf '%s\n' "$path"; return 0; fi
  done
  return 1
}

host_availability() {
  if command -v "$1" >/dev/null 2>&1; then printf '%s CLI present' "$1";
  else printf '%s CLI absent on PATH' "$1"; fi
}

report_missing_config() {
  if [[ "$unified_configured" == yes ]]; then
    defer "$1 — $2; make verify requires its product configuration"
  else
    inapplicable "$1 — $2"
  fi
}

report_checkout_tool() {
  local label="$1" executable="$2" config availability
  shift 2
  if ! config=$(first_configuration "$@"); then
    report_missing_config "$label" 'no supported configuration in this checkout'
    return
  fi
  if [[ -x "$repo_root/$executable" ]]; then availability='checkout executable present';
  else availability='checkout executable absent'; fi
  defer "$label — $config; $availability ($executable); $product_entry"
}

printf 'Baseline scope: repository structure, Bash syntax, and credential indicators.\n'

structure_status=0
"$repo_root/.agents/scripts/validate-structure.sh" || structure_status=$?
case "$structure_status" in
  0) printf 'PASSED: repository governance structure\n'; passed=$((passed + 1)) ;;
  2) printf 'BLOCKED: repository governance structure\n' >&2; blocked=$((blocked + 1)) ;;
  *) printf 'FAILED: repository governance structure\n' >&2; failed=$((failed + 1)) ;;
esac

if require_command find 'Bash syntax for repository scripts'; then
  run_mandatory 'Bash syntax for repository scripts' \
    find "$repo_root/.agents/scripts" "$repo_root/scripts" -type f -name '*.sh' -exec bash -c '
      failure=0
      for script do
        bash -n -- "$script" || failure=1
      done
      exit "$failure"
    ' bash {} +
fi

# Ask grep for filenames only and suppress raw diagnostics. No scan file is written.
if require_command grep 'credential indicator scan'; then
  scan_paths="$(cd "$repo_root" || exit 2
  LC_ALL=C grep -rlIE \
  --exclude='*.md' --exclude='*.example' \
  --exclude-dir=.git --exclude-dir=node_modules --exclude-dir=vendor \
  --exclude-dir=dist --exclude-dir=artifacts --exclude-dir=.cache \
  -- '(BEGIN ((RSA|OPENSSH|EC|DSA|ENCRYPTED) )?PRIVATE KEY|aws_secret_access_key[[:space:]]*=|password[[:space:]]*=[[:space:]]*[^[:space:]]+)' . 2>/dev/null)"
  scan_status=$?
  case "$scan_status" in
    0)
      printf 'FAILED: potential credential indicators (paths only)\n' >&2
      while IFS= read -r path; do printf '  %q\n' "$path" >&2; done <<< "$scan_paths"
      failed=$((failed + 1))
      ;;
    1)
      printf 'PASSED: no credential indicators in scanned text files\n'
      passed=$((passed + 1))
      ;;
    *)
      printf 'FAILED: credential scan could not complete (exit %d)\n' "$scan_status" >&2
      failed=$((failed + 1))
      ;;
  esac
fi

# Configuration and executable discovery are inventory only. Product requirements
# and execution outcomes belong to the selected product workflow.
product_entry='run the applicable product workflow separately'
unified_configured=no
if [[ -f "$repo_root/Makefile" && -f "$repo_root/scripts/quality/verify.sh" ]]; then
  unified_configured=yes
  product_entry='run make verify separately'
fi

if config=$(first_configuration composer.json); then
  defer "Composer checks — $config; $(host_availability composer); $product_entry"
else
  report_missing_config 'Composer checks' 'no root composer.json'
fi
node_configs=(package.json)
[[ "$unified_configured" == yes ]] || node_configs+=(tools/validator/package.json)
if config=$(first_configuration "${node_configs[@]}"); then
  package_manager=npm
  [[ ! -f "$repo_root/pnpm-workspace.yaml" ]] || package_manager=pnpm
  defer "Node product checks — $config; $(host_availability node), $(host_availability "$package_manager"); $product_entry"
else
  report_missing_config 'Node product checks' 'no supported package manifest in this checkout'
fi
if config=$(first_configuration infrastructure/docker/compose.yml compose.yaml compose.yml docker-compose.yaml docker-compose.yml); then
  runtime='Compose runtime not probed'
  if [[ "$config" == infrastructure/docker/compose.yml ]]; then
    runtime="$runtime; WP-CLI runs in its Compose service"
  fi
  if command -v docker >/dev/null 2>&1; then docker_status='Docker CLI present';
  else docker_status='Docker CLI absent on PATH'; fi
  defer "WordPress clean-install checks — $config; $docker_status; $runtime; $product_entry"
else
  report_missing_config 'WordPress clean-install checks' 'no supported Compose definition in this checkout'
fi

report_checkout_tool PHPUnit vendor/bin/phpunit phpunit.xml phpunit.xml.dist
report_checkout_tool PHPStan vendor/bin/phpstan phpstan.neon phpstan.neon.dist
report_checkout_tool PHPCS/WPCS vendor/bin/phpcs phpcs.xml phpcs.xml.dist
report_checkout_tool ESLint node_modules/.bin/eslint eslint.config.mjs eslint.config.js eslint.config.cjs
report_checkout_tool Stylelint node_modules/.bin/stylelint stylelint.config.mjs stylelint.config.js stylelint.config.cjs .stylelintrc.json
report_checkout_tool Playwright node_modules/.bin/playwright playwright.config.mjs playwright.config.ts playwright.config.js playwright.config.cjs
defer 'Release package checks — invoke verify-release.sh with the candidate ZIP'

printf 'BASELINE SUMMARY: PASSED=%d FAILED=%d BLOCKED=%d NOT_EXECUTED=%d NOT_APPLICABLE=%d\n' \
  "$passed" "$failed" "$blocked" "$not_executed" "$not_applicable"
if [[ "$failed" -gt 0 ]]; then exit 1; fi
if [[ "$blocked" -gt 0 ]]; then exit 2; fi

