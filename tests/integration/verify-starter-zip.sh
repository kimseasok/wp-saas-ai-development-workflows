#!/usr/bin/env bash
set -euo pipefail

if [[ ( $# != 2 && $# != 4 ) || ! -r $1 || ! $2 =~ ^[0-9a-f]{64}$ ]]; then
  printf 'Usage: bash tests/integration/verify-starter-zip.sh ZIP SHA256 [BASELINE_ZIP BASELINE_SHA256]\n' >&2
  exit 2
fi
archive=$(realpath -- "$1")
digest=$2
if [[ $# == 4 ]]; then
  [[ -r $3 && $4 =~ ^[0-9a-f]{64}$ ]]
  baseline=$(realpath -- "$3")
  baseline_digest=$4
fi
cd "$(dirname "${BASH_SOURCE[0]}")/../.."
bash .agents/scripts/verify-release.sh "$archive" --checksum "$digest"
python3 -B tools/packager/pack-starter.py --inspect "$archive"

scratch=$(mktemp -d -t wptf-stock.XXXXXXXX)
project="wptf-test-${scratch##*.}"
project=${project,,}
[[ $project =~ ^wptf-test-[a-z0-9]{8}$ ]]
label="label=com.docker.compose.project=$project"
[[ -z $(docker ps -aq --filter "$label") ]]
[[ -z $(docker volume ls -q --filter "$label") ]]
[[ -z $(docker network ls -q --filter "$label") ]]
override="$scratch/stock.yml"
cat > "$override" <<'YAML'
services:
  wordpress:
    volumes: !override
      - site:/var/www/html
  cli:
    volumes: !override
      - site:/var/www/html
YAML

export WPTF_DB_SECRET="$(openssl rand -hex 24)" WPTF_DB_ROOT_SECRET="$(openssl rand -hex 24)"
export WPTF_ADMIN_SECRET="$(openssl rand -hex 24)" WPTF_PORT=0 WPTF_MAIL_PORT=0
export WPTF_TEST_RUN_ID="$project"
compose() {
  docker compose --env-file /dev/null -p "$project" -f infrastructure/docker/compose.yml -f "$override" "$@"
}
cli() { compose run --rm --no-deps -T cli "$@"; }
wp() { cli wp "$@"; }
install_zip() {
  cli sh -ec 'cat > /tmp/starter.zip; printf "%s  %s\n" "$1" /tmp/starter.zip | sha256sum -c -; shift; wp theme install /tmp/starter.zip "$@"' sh "$2" "${@:3}" < "$1"
}
upgrade_fixture() {
  cli sh -ec 'cat > /tmp/design-upgrade.php; wp eval-file /tmp/design-upgrade.php "$1"' sh "$1" < tests/integration/starter-design-upgrade.php
  cli sh -ec 'cat > /tmp/component-upgrade.php; wp eval-file /tmp/component-upgrade.php "$1"' sh "$1" < tests/integration/starter-component-upgrade.php
  node --input-type=module <<'JAVASCRIPT'
import { chromium, expect } from '@playwright/test';

const browser = await chromium.launch(process.env.WPTF_BROWSER_CHANNEL ? { channel: process.env.WPTF_BROWSER_CHANNEL } : {});
try {
  const page = await browser.newPage({ baseURL: process.env.WPTF_TEST_URL });
  const response = await page.goto('/wptf-design-upgrade/');
  expect(response.status()).toBe(200);
  const block = page.getByText('Preset upgrade fixture', { exact: true });
  await expect(block).toHaveClass(/\bhas-accent-color\b/);
  await expect(block).toHaveCSS('color', 'rgb(23, 72, 125)');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(216, 236, 229)');
  await expect(page.getByRole('main').getByRole('heading', { name: 'Saved pattern-derived upgrade heading' })).toBeVisible();
  await expect(page.getByRole('main').getByText('Saved upgrade page template')).toBeVisible();
  await expect(page.getByRole('banner').getByText('Saved upgrade header part')).toBeVisible();
  await page.goto('/wp-login.php');
  await page.locator('#loginform').evaluate((form, password) => {
    form.elements.namedItem('log').value = 'wptf-admin';
    form.elements.namedItem('pwd').value = password;
  }, process.env.WPTF_ADMIN_SECRET);
  await page.locator('#wp-submit').click();
  await expect(page).toHaveURL(/\/wp-admin\//);
  for (const [route, marker] of [
    ['/wp_template/starter//page', 'Saved upgrade page template'],
    ['/wp_template_part/starter//header', 'Saved upgrade header part'],
  ]) {
    await page.goto(`/wp-admin/site-editor.php?p=${encodeURIComponent(route)}&canvas=edit`);
    await expect(page.frameLocator('iframe[name="editor-canvas"]').getByText(marker, { exact: true }))
      .toBeVisible({ timeout: 30_000 });
  }
} finally {
  await browser.close();
}
JAVASCRIPT
  printf 'PASSED: frontend and Site Editor rendered saved upgrade customizations (%s)\n' "$1"
}
trap 'result=$?; compose down --volumes || result=1; rm -f -- "$override"; rmdir -- "$scratch" || result=1; exit "$result"' EXIT

printf 'Starting stock WordPress project %s\n' "$project"
compose config --quiet
compose up -d --wait --wait-timeout 120 db wordpress
for entry in db:database wordpress:site; do
  container=$(compose ps -q "${entry%:*}")
  [[ $(docker inspect --format '{{range .Mounts}}{{println .Type .Name}}{{end}}' "$container") == "volume ${project}_${entry#*:}" ]]
done
binding=$(compose port wordpress 80)
[[ $binding =~ ^127\.0\.0\.1:[0-9]+$ ]]
export WPTF_TEST_URL="http://$binding"

[[ -z $(wp db query 'SHOW TABLES' --skip-column-names) ]]
cli sh -ec 'install_option=admin_password; wp "$@" "--$install_option=$WPTF_ADMIN_SECRET"' sh \
  core install --url="$WPTF_TEST_URL" --title='Starter development' \
  --admin_user=wptf-admin --admin_email=admin@example.invalid --skip-email
wp rewrite structure '/%postname%/'
wp option update wptf_test_run_id "$project"
wp option update wptf_managed_site 1
if [[ -n ${baseline:-} ]]; then
  install_zip "$baseline" "$baseline_digest" --activate
  upgrade_fixture prepare
  install_zip "$archive" "$digest" --force
  upgrade_fixture verify
else
  install_zip "$archive" "$digest" --activate
fi
cli sh -ec 'cat > /tmp/fixture.php; wp eval-file /tmp/fixture.php' < infrastructure/wordpress/seed.php
wp eval 'if ( wp_get_mu_plugins() || get_option( "active_plugins" ) ) { WP_CLI::error( "Expected a stock site without active plugins." ); }'
compose exec -T -w /var/www/html wordpress php < tests/integration/starter-setup-lifecycle.php
cli sh -ec 'cat > /tmp/acceptance.php; wp eval-file /tmp/acceptance.php "$1"' sh "${WPTF_EXPECT_INTRO:-1}" < tests/integration/starter-acceptance.php
pnpm exec playwright test
