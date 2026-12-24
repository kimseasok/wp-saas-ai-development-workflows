# Unit testing audit

`python3 -B -m unittest discover -s tests/unit -p 'test_*.py'` passed 20 tests in 3.215 seconds. The suite checks validators and deterministic packaging. `node --test tests/unit/starter-config.test.mjs` passed 10 tests in about 0.20 seconds, covering distinct palettes, malformed inputs, unsupported references, and insufficient contrast. Both commands ran from the repository root on 2026-12-24 and exited 0. [Test inventory](../../../tests/README.md)

PHPUnit bootstrap, configuration, Composer dependencies, and PHP unit cases are absent. The two passed suites provide baseline feedback for their languages. PHP unit execution remains blocked.
