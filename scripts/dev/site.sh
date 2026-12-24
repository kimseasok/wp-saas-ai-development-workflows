#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../.."
root=$PWD
project=wp-saas-dev
environment="${WPTF_ENV_FILE:-$root/.env}"
compose() {
  docker compose --env-file "$environment" -p "$project" -f infrastructure/docker/compose.yml "$@"
}
wp() { compose run --rm --no-deps -T cli wp "$@"; }
wp_file() {
  local source=$1
  shift
  compose run --rm --no-deps -T -v "$source:/tmp/wptf-input.${source##*.}:ro" cli wp "$@"
}
site_binding() {
  local binding
  binding=$(compose port wordpress 80)
  [[ "$binding" =~ ^127\.0\.0\.1:[0-9]+$ ]] || {
    printf 'Expected one loopback WordPress binding, got %s\n' "$binding" >&2
    return 1
  }
  printf 'http://%s\n' "$binding"
}
start() {
  compose config --quiet
  compose up -d --wait --wait-timeout 120 db wordpress mailpit
  site_binding
}
initialize() {
  local url zip scratch state
  url=$(site_binding)
  state=$(wp db query 'SHOW TABLES' --skip-column-names)
  if ! wp core is-installed --url="$url"; then
    if [[ -n "$state" ]]; then
      printf 'Refusing to install over a non-empty database without a verified WordPress installation.\n' >&2
      return 1
    fi
    # WP-CLI prompt mode echoes reconstructed arguments in non-interactive logs.
    # Expand the secret only in the disposable CLI process and avoid prompt mode.
    compose run --rm --no-deps -T cli sh -ec 'test -n "$WPTF_ADMIN_SECRET"; install_option=admin_password; wp "$@" "--$install_option=$WPTF_ADMIN_SECRET"' sh \
      core install --url="$url" --title='Starter development' \
      --admin_user=wptf-admin --admin_email=admin@example.invalid --skip-email
    wp option update wptf_managed_site 1
    wp rewrite structure '/%postname%/'
  fi
  if [[ $(wp option get home) != "$url" ]]; then
    printf 'Site URL differs from the current binding. Reuse the previous port or migrate the URL explicitly.\n' >&2
    return 1
  fi
  local existing_theme
  existing_theme=$(wp theme list --field=name)
  if ! grep -Fxq starter <<< "$existing_theme"; then
    scratch=$(mktemp -d -t wptf-starter.XXXXXXXX)
    (
      trap 'rm -f -- "$scratch/starter.zip"; rm -r -- "$scratch/theme" 2>/dev/null || true; rmdir -- "$scratch"' EXIT
      chmod 755 "$scratch"
      node tools/builder/build-starter.mjs themes/starter/starter.json "$scratch/theme"
      zip="$scratch/starter.zip"
      python3 -B tools/packager/pack-starter.py "$scratch/theme" "$zip"
      bash .agents/scripts/verify-release.sh "$zip"
      python3 -B tools/packager/pack-starter.py --inspect "$zip"
      if [[ "$project" == wptf-test-* ]]; then
        mkdir -p artifacts/phase-01-remediation/candidates
        cp -- "$zip" "artifacts/phase-01-remediation/candidates/$project.zip"
      fi
      wp_file "$zip" theme install /tmp/wptf-input.zip
    )
  fi
  if [[ $(wp option get stylesheet) != starter ]]; then
    wp theme activate starter
  fi
}
seed() { wp_file "$root/infrastructure/wordpress/seed.php" eval-file /tmp/wptf-input.php; }

case "${1:-}" in
  config) compose config --quiet ;;
  up) start ;;
  down) compose down ;;
  restart) compose stop db wordpress mailpit; start ;;
  status) compose ps ;;
  logs) compose logs --tail 100 db wordpress mailpit ;;
  init) initialize ;;
  seed) seed ;;
  test-integration|test-e2e|test-runtime)
    mode=$1
    scratch=$(mktemp -d -t wptf-test.XXXXXXXX)
    project="wptf-test-${scratch##*.}"
    project=${project,,}
    environment="$scratch/.env"
    [[ "$project" =~ ^wptf-test-[a-z0-9]{8}$ ]]
    [[ -z $(docker ps -aq --filter "label=com.docker.compose.project=$project") ]]
    [[ -z $(docker volume ls -q --filter "label=com.docker.compose.project=$project") ]]
    [[ -z $(docker network ls -q --filter "label=com.docker.compose.project=$project") ]]
    export WPTF_DB_SECRET="$(openssl rand -hex 24)" WPTF_DB_ROOT_SECRET="$(openssl rand -hex 24)"
    export WPTF_ADMIN_SECRET="$(openssl rand -hex 24)" WPTF_PORT=0 WPTF_MAIL_PORT=0
    export WPTF_TEST_RUN_ID="$project"
    touch "$environment"
    trap 'result=$?; compose down --volumes || result=1; rm -f -- "$environment"; rmdir -- "$scratch"; exit "$result"' EXIT
    printf 'Starting isolated test project %s\n' "$project"
    start
    for entry in db:database wordpress:site; do
      service=${entry%:*}
      volume=${entry#*:}
      container=$(compose ps -q "$service")
      [[ $(docker inspect --format '{{range .Mounts}}{{if eq .Type "volume"}}{{println .Name}}{{end}}{{end}}' "$container") == "${project}_$volume" ]]
    done
    printf 'Verified separate site and database volumes for %s\n' "$project"
    export WPTF_TEST_URL="$(site_binding)"
    # Docker can choose a different port on restart when the requested port is 0.
    # Retain the assigned port for the rest of this isolated run.
    export WPTF_PORT="${WPTF_TEST_URL##*:}"
    initialize
    wp option update wptf_test_run_id "$project"
    seed
    fixture_id=$(wp post list --name=wptf-post-one --post_type=post --field=ID)
    [[ "$fixture_id" =~ ^[0-9]+$ ]]
    # The isolation and ownership checks above precede all test-only writes.
    wp post meta add "$fixture_id" wptf_persistence_probe "$project"
    wp post update "$fixture_id" --post_excerpt='Disposable preservation probe'
    compose stop db wordpress mailpit
    start
    [[ $(site_binding) == "$WPTF_TEST_URL" ]]
    [[ $(wp option get wptf_test_run_id) == "$project" ]]
    initialize
    seed
    [[ $(wp post list --name=wptf-post-one --post_type=post --field=ID) == "$fixture_id" ]]
    [[ $(wp post meta get "$fixture_id" wptf_persistence_probe) == "$project" ]]
    [[ $(wp post get "$fixture_id" --field=post_excerpt) == 'Disposable preservation probe' ]]
    printf 'Verified fixture identity and edited content after restart and repeated setup\n'
    if [[ $mode != test-e2e ]]; then
      compose exec -T -w /var/www/html wordpress php < "$root/tests/integration/starter-setup-lifecycle.php"
      wp_file "$root/tests/integration/starter-acceptance.php" eval-file /tmp/wptf-input.php
      mail_binding=$(compose port mailpit 8025)
      [[ "$mail_binding" =~ ^127\.0\.0\.1:[0-9]+$ ]]
      wp eval 'if ( ! wp_mail( "audit@example.invalid", "Starter test capture", "Synthetic local message" ) ) { WP_CLI::error( "Mail capture failed." ); }'
      curl --fail --silent --show-error --max-time 10 "http://$mail_binding/api/v1/messages" | node --input-type=module -e '
        import { readFileSync } from "node:fs";
        const data = JSON.parse(readFileSync(0, "utf8"));
        if (!data.messages.some(message => message.Subject === "Starter test capture")) process.exit(1);
        console.log("PASSED: Mailpit captured the synthetic WordPress message");
      '
    fi
    if [[ $mode != test-integration ]]; then
      pnpm exec playwright test
    fi
    ;;
  *) printf 'Usage: bash scripts/dev/site.sh {config|up|down|restart|status|logs|init|seed|test-integration|test-e2e|test-runtime}\n' >&2; exit 2 ;;
esac
