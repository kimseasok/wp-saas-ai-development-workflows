#!/usr/bin/env bash
set -euo pipefail

if [[ $# != 2 || ! -r $1 || ! $2 =~ ^[0-9a-f]{64}$ ]]; then
  printf 'Usage: bash tests/integration/verify-starter-zip.sh ZIP SHA256\n' >&2
  exit 2
fi
archive=$(realpath -- "$1")
digest=$2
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
cli sh -ec 'cat > /tmp/starter.zip; printf "%s  %s\n" "$1" /tmp/starter.zip | sha256sum -c -; wp theme install /tmp/starter.zip --activate' sh "$digest" < "$archive"
wp option update wptf_test_run_id "$project"
wp option update wptf_managed_site 1
cli sh -ec 'cat > /tmp/fixture.php; wp eval-file /tmp/fixture.php' < infrastructure/wordpress/seed.php
wp eval 'if ( wp_get_mu_plugins() || get_option( "active_plugins" ) ) { WP_CLI::error( "Expected a stock site without active plugins." ); }'
compose exec -T -w /var/www/html wordpress php < tests/integration/starter-setup-lifecycle.php
cli sh -ec 'cat > /tmp/acceptance.php; wp eval-file /tmp/acceptance.php' < tests/integration/starter-acceptance.php
pnpm exec playwright test
