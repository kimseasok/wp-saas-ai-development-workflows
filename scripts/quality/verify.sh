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

relayframe() (
  local scratch descriptor candidate baseline starter_archive digest starter_digest
  scratch=$(mktemp -d -t wptf-relayframe.XXXXXXXX)
  trap 'rm -r -- "$scratch"' EXIT
  descriptor=themes/relayframe-saas/product.json
  candidate="$scratch/relayframe-saas.zip"
  baseline="$scratch/relayframe-test-baseline.zip"
  starter_archive="$scratch/starter.zip"

  node tools/validator/validate-relayframe.mjs "$descriptor"
  for repeat in first second; do
    node tools/builder/build-starter.mjs --relayframe "$descriptor" "$scratch/$repeat"
    python3 -B tools/packager/pack-starter.py --relayframe "$scratch/$repeat" "$scratch/$repeat.zip"
  done
  diff -qr "$scratch/first" "$scratch/second"
  cmp "$scratch/first.zip" "$scratch/second.zip"
  cp "$scratch/first.zip" "$candidate"
  digest=$(sha256sum "$candidate" | cut -d ' ' -f 1)
  find "$scratch/first" -type f -name '*.php' -print0 | xargs -0 -r -n1 php -l
  pnpm exec stylelint --stdin --stdin-filename style.css < "$scratch/first/style.css"

  node --input-type=module -e '
    import { readFileSync, writeFileSync } from "node:fs";
    const config = JSON.parse(readFileSync(process.argv[1], "utf8"));
    writeFileSync(process.argv[2], JSON.stringify({ ...config, version: "0.0.9" }));
  ' "$descriptor" "$scratch/baseline.json"
  node tools/builder/build-starter.mjs --relayframe "$scratch/baseline.json" "$scratch/baseline"
  # Version 0.0.9 is an internal fixture, with a genuine difference in shipped default content.
  sed -i 's/Keep complex launches on track\./Previous pilot headline/' "$scratch/baseline/patterns/hero-dashboard.php"
  python3 -B tools/packager/pack-starter.py --relayframe "$scratch/baseline" "$baseline"
  node tools/builder/build-starter.mjs themes/starter/starter.json "$scratch/starter"
  python3 -B tools/packager/pack-starter.py "$scratch/starter" "$starter_archive"
  starter_digest=6d180026da92bb2702c07f7adddc9aeba457cf8828197f6c4d5702eb425987b7
  printf '%s  %s\n' "$starter_digest" "$starter_archive" | sha256sum -c -
  bash tests/integration/verify-starter-zip.sh --relayframe "$candidate" "$digest"
  WPTF_SWITCH_STARTER_ZIP="$starter_archive" WPTF_SWITCH_STARTER_SHA="$starter_digest" \
    bash tests/integration/verify-starter-zip.sh --relayframe "$candidate" "$digest" "$baseline" "$(sha256sum "$baseline" | cut -d ' ' -f 1)"
)

case "${1:-}" in
  lint) lint ;;
  analyze) vendor/bin/phpstan analyse --no-progress ;;
  unit) unit ;;
  relayframe) relayframe ;;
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
  *) printf 'Usage: bash scripts/quality/verify.sh {lint|analyze|unit|verify|relayframe}\n' >&2; exit 2 ;;
esac
