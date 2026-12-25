#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../.."

lint() {
  bash .agents/scripts/run-quality-gates.sh
  find packages infrastructure/wordpress tests -type f -name '*.php' -print0 | xargs -0 -r -n1 php -l
  vendor/bin/phpcs
  pnpm exec eslint packages tools themes tests playwright.config.mjs
  local generated
  generated=$(mktemp -d -t wptf-quality.XXXXXXXX)
  (
    trap 'rm -r -- "$generated"' EXIT
    node tools/builder/build-starter.mjs themes/starter/starter.json "$generated/theme"
    find "$generated/theme" -type f -name '*.php' -print0 | xargs -0 -r -n1 php -l
    pnpm exec stylelint --stdin --stdin-filename style.css < "$generated/theme/style.css"
    python3 -B tools/packager/pack-starter.py "$generated/theme" "$generated/starter.zip"
    bash .agents/scripts/verify-release.sh "$generated/starter.zip" --version 0.1.0
    python3 -B tools/packager/pack-starter.py --inspect "$generated/starter.zip"
  )
}

unit() {
  python3 -B -m unittest discover -s tests/unit -p 'test_*.py'
  node --test tests/unit/*.test.mjs
  vendor/bin/phpunit
}

case "${1:-}" in
  lint) lint ;;
  analyze) vendor/bin/phpstan analyse --no-progress ;;
  unit) unit ;;
  verify)
    node tools/validator/provision-theme-schema.mjs
    composer validate --no-check-publish
    composer install --no-interaction --prefer-dist
    composer check-platform-reqs
    pnpm install --frozen-lockfile
    lint
    vendor/bin/phpstan analyse --no-progress
    unit
    bash scripts/dev/site.sh test-runtime
    ;;
  *) printf 'Usage: bash scripts/quality/verify.sh {lint|analyze|unit|verify}\n' >&2; exit 2 ;;
esac
