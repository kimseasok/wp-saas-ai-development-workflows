"""Verify the standalone ZIP contract with isolated synthetic build trees."""

import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from zipfile import ZipFile


PACKAGER = Path(__file__).resolve().parents[2] / "tools/packager/pack-starter.py"
FILES = (
    "functions.php", "inc/setup.php", "parts/header.html", "style.css",
    "templates/index.html", "theme.json",
)


class StarterPackagerTest(unittest.TestCase):
    def setUp(self):
        workspace = tempfile.TemporaryDirectory()
        self.addCleanup(workspace.cleanup)
        self.root = Path(workspace.name)
        self.source = self.root / "theme"
        for name in FILES:
            path = self.source / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(name, encoding="utf-8")

    def pack(self, target):
        return subprocess.run(
            [sys.executable, "-B", str(PACKAGER), str(self.source), str(target)],
            capture_output=True, text=True, check=False,
        )

    def test_deterministic_package_has_a_single_product_root(self):
        first = self.root / "first.zip"
        second = self.root / "second.zip"
        self.assertEqual(self.pack(first).returncode, 0)
        (self.source / "style.css").touch()
        self.assertEqual(self.pack(second).returncode, 0)
        self.assertEqual(first.read_bytes(), second.read_bytes())
        with ZipFile(first) as archive:
            self.assertEqual(archive.namelist(), [f"starter/{name}" for name in FILES])

    def test_rejects_unknown_and_symlink_entries(self):
        target = self.root / "first.zip"
        unexpected = self.source / "package.json"
        unexpected.write_text("{}", encoding="utf-8")
        self.assertNotEqual(self.pack(target).returncode, 0)
        self.assertFalse(target.exists())
        unexpected.unlink()
        pattern = self.source / "patterns"
        pattern.mkdir()
        (pattern / "intro.php").symlink_to(self.source / "functions.php")
        self.assertNotEqual(self.pack(target).returncode, 0)
        self.assertFalse(target.exists())

    def test_rejects_existing_output_and_output_inside_source(self):
        existing = self.root / "first.zip"
        existing.write_bytes(b"existing data")
        self.assertNotEqual(self.pack(existing).returncode, 0)
        self.assertEqual(existing.read_bytes(), b"existing data")
        nested = self.source / "nested.zip"
        self.assertNotEqual(self.pack(nested).returncode, 0)
        self.assertFalse(nested.exists())

    def test_inspects_packaged_setup_entries(self):
        target = self.root / "complete.zip"
        self.assertEqual(self.pack(target).returncode, 0)
        command = [sys.executable, "-B", str(PACKAGER), "--inspect", str(target)]
        self.assertEqual(subprocess.run(command, capture_output=True).returncode, 0)

        for entry in ("functions.php", "inc/setup.php"):
            for content in (None, ""):
                with self.subTest(entry=entry, content=content):
                    with ZipFile(target, "w") as archive:
                        for name in FILES:
                            if name != entry:
                                archive.writestr(f"starter/{name}", name)
                            elif content is not None:
                                archive.writestr(f"starter/{name}", content)
                    result = subprocess.run(command, capture_output=True, text=True)
                    self.assertEqual(result.returncode, 1)
                    self.assertIn(entry, result.stderr)
