.PHONY: setup up down restart status logs init seed lint analyze test test-unit test-integration test-e2e verify verify-relayframe

setup:
	node tools/validator/provision-theme-schema.mjs
	composer install --no-interaction --prefer-dist
	pnpm install --frozen-lockfile
	pnpm exec playwright install chromium

up down restart status logs init seed test-integration test-e2e:
	bash scripts/dev/site.sh $@

lint analyze verify:
	bash scripts/quality/verify.sh $@

test-unit:
	bash scripts/quality/verify.sh unit

verify-relayframe:
	bash scripts/quality/verify.sh relayframe

test: test-unit
	bash scripts/dev/site.sh test-runtime
