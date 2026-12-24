"""Exercise public repository validators with disposable inputs."""

import hashlib
import os
import shlex
import shutil
import subprocess
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[2]
SCRIPTS = Path(".agents/scripts")
HAS_GREP = shutil.which("grep")


class ValidatorTests(unittest.TestCase):
    def setUp(self):
        self._temp = tempfile.TemporaryDirectory(prefix="wp-saas-validator-")
        self.addCleanup(self._temp.cleanup)
        self.sandbox = Path(self._temp.name)

    def copy_repository(self):
        destination = self.sandbox / "repo"
        shutil.copytree(
            ROOT, destination, ignore=shutil.ignore_patterns(".git", "__pycache__", "node_modules", "vendor")
        )
        return destination

    def invoke(self, root, validator, *arguments, expected=0, message=None, env=None):
        result = subprocess.run(
            [root / SCRIPTS / (validator + ".sh"), *arguments],
            cwd=root,
            env=env,
            capture_output=True,
            text=True,
            check=False,
        )
        combined = result.stdout + result.stderr
        self.assertEqual(result.returncode, expected, combined)
        if message:
            self.assertIn(message, combined)
        return combined

    def mock_tool(self, name, body):
        bin_dir = self.sandbox / "bin"
        bin_dir.mkdir(exist_ok=True)
        shim = bin_dir / name
        shim.write_text(f"#!/usr/bin/env bash\n{body}\n", encoding="utf-8")
        shim.chmod(0o755)
        return {**os.environ, "PATH": f"{bin_dir}:{os.environ['PATH']}"}

    def package(self, *, add=None, remove=None, name="candidate.zip"):
        contents = {
            "starter/style.css": "/*\nTheme Name: Test starter\nText Domain: starter\nVersion: 1.2.3\n*/\n",
            "starter/theme.json": '{"version": 3}\n',
            "starter/templates/index.html": "<!-- wp:paragraph --><p>Test</p><!-- /wp:paragraph -->\n",
        }
        contents.update(add or {})
        if remove:
            del contents[remove]
        artifact = self.sandbox / name
        with zipfile.ZipFile(artifact, "w") as archive:
            for path, content in contents.items():
                archive.writestr(path, content)
        return artifact

    def test_structure_clean_and_required_path_errors(self):
        repo = self.copy_repository()
        self.invoke(repo, "validate-structure")
        directory = repo / "tests/acceptance"
        directory.rename(self.sandbox / "acceptance")
        self.invoke(repo, "validate-structure", expected=1, message="missing directory tests/acceptance")
        (self.sandbox / "acceptance").rename(directory)
        role = repo / ".agents/roles/product-manager.md"
        role.unlink()
        self.invoke(repo, "validate-structure", expected=1, message="missing or empty required file")
        role.touch()
        self.invoke(repo, "validate-structure", expected=1, message="missing or empty required file")

    def test_structure_yaml_rejection(self):
        repo = self.copy_repository()
        skill = repo / ".agents/skills/project-planning/SKILL.md"
        cases = {
            "unclosed sequence": "---\nname: project-planning\ndescription: [unclosed\n---\n",
            "body keys": "---\n---\n# Body\nname: project-planning\ndescription: Body only\n",
            "duplicate": "---\nname: project-planning\ndescription: one\ndescription: two\n---\n",
            "empty": "---\nname: project-planning\ndescription: '   '\n---\n",
            "non-scalar": "---\nname: project-planning\ndescription: [one, two]\n---\n",
            "missing description": "---\nname: project-planning\n---\n",
        }
        for label, bad_document in cases.items():
            with self.subTest(label=label):
                skill.write_text(bad_document, encoding="utf-8")
                self.invoke(repo, "validate-structure", expected=1, message=str(skill.relative_to(repo)))

    def test_structure_requires_project_context_pages(self):
        repo = self.copy_repository()
        overview = repo / ".agents/context/project-overview.md"
        original = overview.read_bytes()
        overview.unlink()
        self.invoke(
            repo, "validate-structure", expected=1,
            message="missing or empty required file .agents/context/project-overview.md",
        )
        overview.write_bytes(b"")
        self.invoke(
            repo, "validate-structure", expected=1,
            message="missing or empty required file .agents/context/project-overview.md",
        )
        overview.write_bytes(original)
        self.invoke(repo, "validate-structure")

    def test_structure_uses_real_multiline_yaml(self):
        repo = self.copy_repository()
        skill = repo / ".agents/skills/project-planning/SKILL.md"
        skill.write_text("---\nname: project-planning\ndescription: >-\n  A multiline description\n---\n", encoding="utf-8")
        self.invoke(repo, "validate-structure")

    def test_structure_broken_local_link(self):
        repo = self.copy_repository()
        (repo / "fixture.md").write_text("[test](missing-local-file.md)\n", encoding="utf-8")
        self.invoke(repo, "validate-structure", expected=1, message="broken local link")

    def test_structure_broken_local_heading(self):
        repo = self.copy_repository()
        target = repo / "target.md"
        target.write_text(
            "# Existing heading\n# Existing heading-1\n# Existing heading\n"
            "[same file](#existing-heading-2)\n",
            encoding="utf-8",
        )
        fixture = repo / "fixture.md"
        fixture.write_text("[test](target.md#missing-heading)\n", encoding="utf-8")
        self.invoke(repo, "validate-structure", expected=1, message="broken local heading")
        fixture.write_text("[test](target.md#existing-heading-2)\n", encoding="utf-8")
        self.invoke(repo, "validate-structure")

    def test_structure_missing_yaml_is_blocked(self):
        env = self.mock_tool("python3", f'exec {shlex.quote(sys.executable)} -S "$@"')
        self.invoke(ROOT, "validate-structure", expected=2, message="BLOCKED: install PyYAML", env=env)
        self.invoke(ROOT, "run-quality-gates", expected=2, message="BLOCKED=1", env=env)

    def test_quality_baseline_and_mandatory_failure(self):
        repo = self.copy_repository()
        output = self.invoke(repo, "run-quality-gates", message="BASELINE SUMMARY: PASSED=3 FAILED=0 BLOCKED=0")
        self.assertIn("NOT_EXECUTED: Node product checks", output)
        self.assertIn("NOT_EXECUTED: WordPress clean-install checks", output)
        (repo / ".agents/roles/product-manager.md").unlink()
        self.invoke(repo, "run-quality-gates", expected=1, message="FAILED: repository governance structure")

    def test_quality_detects_configured_executable_without_running_it(self):
        repo = self.copy_repository()
        (repo / "phpunit.xml.dist").touch()
        tool = repo / "vendor/bin/phpunit"
        tool.parent.mkdir(parents=True)
        marker = self.sandbox / "phpunit-ran"
        tool.write_text(f"#!/usr/bin/env bash\nprintf ran > {shlex.quote(str(marker))}\n", encoding="utf-8")
        tool.chmod(0o755)
        output = self.invoke(repo, "run-quality-gates")
        self.assertRegex(output, r"NOT_EXECUTED: PHPUnit .*checkout executable present")
        self.assertNotIn("PASSED: PHPUnit", output)
        self.assertFalse(marker.exists())

    def test_quality_configured_external_check_is_deferred_when_checkout_tool_is_absent(self):
        repo = self.copy_repository()
        (repo / "playwright.config.mjs").touch()
        output = self.invoke(repo, "run-quality-gates")
        self.assertRegex(output, r"NOT_EXECUTED: Playwright .*checkout executable absent")
        self.assertNotIn("BLOCKED: Playwright", output)

    def test_quality_missing_mandatory_scanner_is_blocked(self):
        bin_dir = self.sandbox / "baseline-bin"
        bin_dir.mkdir()
        for command in ("bash", "dirname", "find", "python3"):
            (bin_dir / command).symlink_to(shutil.which(command))
        output = self.invoke(
            ROOT, "run-quality-gates", expected=2,
            env={**os.environ, "PATH": str(bin_dir)},
        )
        self.assertIn("BLOCKED: credential indicator scan requires grep", output)
        self.assertNotIn("PASSED: no credential indicators", output)

    def test_quality_unconfigured_optional_check_is_not_applicable(self):
        repo = self.copy_repository()
        (repo / "Makefile").unlink(missing_ok=True)
        for config in ("phpstan.neon", "phpstan.neon.dist"):
            (repo / config).unlink(missing_ok=True)
        self.invoke(repo, "run-quality-gates", message="NOT_APPLICABLE: PHPStan — no supported configuration in this checkout")

    def test_quality_required_product_configuration_does_not_become_not_applicable(self):
        repo = self.copy_repository()
        (repo / "Makefile").touch()
        verifier = repo / "scripts/quality/verify.sh"
        verifier.parent.mkdir(exist_ok=True)
        verifier.touch()
        for config in ("phpstan.neon", "phpstan.neon.dist"):
            (repo / config).unlink(missing_ok=True)
        output = self.invoke(repo, "run-quality-gates")
        self.assertIn("NOT_EXECUTED: PHPStan — no supported configuration in this checkout; make verify requires its product configuration", output)
        self.assertNotIn("NOT_APPLICABLE: PHPStan", output)

    def test_quality_reports_container_execution_without_probing_docker(self):
        repo = self.copy_repository()
        marker = self.sandbox / "docker-ran"
        env = self.mock_tool("docker", f"printf ran > {shlex.quote(str(marker))}")
        output = self.invoke(repo, "run-quality-gates", env=env)
        self.assertIn("WP-CLI runs in its Compose service", output)
        self.assertIn("Docker CLI present; Compose runtime not probed", output)
        self.assertFalse(marker.exists())

    def test_quality_actual_product_inventory_reports_each_configured_check(self):
        output = self.invoke(ROOT, "run-quality-gates")
        checks = {
            "PHPUnit": "phpunit.xml.dist",
            "PHPStan": "phpstan.neon.dist",
            "PHPCS/WPCS": "phpcs.xml.dist",
            "ESLint": "eslint.config.mjs",
            "Stylelint": "stylelint.config.mjs",
            "Playwright": "playwright.config.mjs",
        }
        for check, config in checks.items():
            if (ROOT / config).is_file():
                with self.subTest(check=check):
                    self.assertIn(f"NOT_EXECUTED: {check} — {config}", output)
        self.assertNotIn("toolchain not introduced", output)

    def test_quality_detects_later_shell_syntax_error(self):
        repo = self.copy_repository()
        (repo / "scripts/zzz-fixture.sh").write_text("#!/usr/bin/env bash\nif true\n", encoding="utf-8")
        self.invoke(repo, "run-quality-gates", expected=1, message="FAILED: Bash syntax")

    def test_quality_prints_paths_without_credential_values(self):
        repo = self.copy_repository()
        (repo / "fixture.conf").write_text("password" + "=AUDIT_FIXTURE_VALUE\n", encoding="utf-8")
        output = self.invoke(repo, "run-quality-gates", expected=1, message="./fixture.conf")
        self.assertNotIn("AUDIT_FIXTURE_VALUE", output)

    def test_quality_scan_error_is_not_a_pass(self):
        env = self.mock_tool("grep",
            'if [[ "$1" == "-rlIE" ]]; then exit 2; fi\n'
            f'exec {shlex.quote(HAS_GREP)} "$@"')
        output = self.invoke(ROOT, "run-quality-gates", expected=1, message="credential scan could not complete", env=env)
        self.assertNotIn("PASSED: no credential indicators", output)

    def test_release_handles_missing_or_invalid_artifacts(self):
        self.invoke(ROOT, "verify-release", expected=2, message="no release artifact")
        self.invoke(ROOT, "verify-release", self.sandbox / "missing.zip", expected=2, message="does not exist")
        bad_zip = self.sandbox / "corrupt.zip"
        bad_zip.write_bytes(b"not a ZIP file")
        self.invoke(ROOT, "verify-release", bad_zip, expected=1, message="not a zip file")
        bad_extension = self.sandbox / "readme.txt"
        bad_extension.touch()
        self.invoke(ROOT, "verify-release", bad_extension, expected=1, message="must be a .zip")

    def test_release_accepts_valid_theme_and_expected_identity(self):
        artifact = self.package(name="candidate with spaces.zip", add={"starter/assets/site.css": "body {}"})
        digest = hashlib.sha256(artifact.read_bytes()).hexdigest()
        self.invoke(ROOT, "verify-release", artifact, "--version", "1.2.3", "--checksum", digest.upper(), message=digest)
        self.invoke(ROOT, "verify-release", artifact, message=digest)

    def test_release_checks_version_and_digest(self):
        artifact = self.package()
        self.invoke(ROOT, "verify-release", artifact, "--version", "2.0.0", expected=1, message="version does not match")
        self.invoke(ROOT, "verify-release", artifact, "--checksum", "0" * 64, expected=1, message="checksum mismatch")
        self.invoke(ROOT, "verify-release", artifact, "--checksum", "", expected=2, message="64-digit")

    def test_release_checks_theme_layout_and_files(self):
        artifact = self.package(remove="starter/templates/index.html")
        self.invoke(ROOT, "verify-release", artifact, expected=1, message="missing or empty required theme file")
        artifact = self.package(add={"other/README.txt": "fixture"})
        self.invoke(ROOT, "verify-release", artifact, expected=1, message="exactly one top-level")
        artifact = self.package(add={"starter/theme.json": "[]"})
        self.invoke(ROOT, "verify-release", artifact, expected=1, message="JSON object")
        artifact = self.package(add={"starter/style.css": "/*\nTheme Name: Test\nVersion: 1.2.3\n*/"})
        self.invoke(ROOT, "verify-release", artifact, expected=1, message="no Text Domain header")

    def test_release_rejects_known_development_material(self):
        for path in ("node_modules/demo.txt", "tools/build.sh", "package.json", "composer.json", "assets/style.css.map"):
            with self.subTest(path=path):
                artifact = self.package(add={f"starter/{path}": "fixture"})
                self.invoke(ROOT, "verify-release", artifact, expected=1, message="development-only")

    def test_release_fails_on_failed_or_invalid_checksum_tool(self):
        artifact = self.package()
        for body in ("exit 1", "exit 0", "printf 'not-a-digest\\n'"):
            with self.subTest(body=body):
                env = self.mock_tool("sha256sum", body)
                output = self.invoke(ROOT, "verify-release", artifact, expected=1, message="valid SHA-256", env=env)
                self.assertNotIn("PASSED: SHA-256", output)


if __name__ == "__main__":
    unittest.main()
