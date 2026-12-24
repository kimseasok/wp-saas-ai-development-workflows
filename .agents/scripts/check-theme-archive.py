"""Validate a block-theme ZIP without extracting it."""

import json
import os
import re
import stat
import subprocess
import sys
import zipfile


REQUIRED_FILES = ("style.css", "theme.json", "templates/index.html")
DEVELOPMENT_DIRS = {
    ".git", ".github", ".gitlab", ".agents", ".cache", ".idea", ".vscode", ".pnpm-store",
    "__pycache__", "node_modules", "vendor", "tests", "coverage", "artifacts", "tools", "scripts",
}
DEVELOPMENT_FILES = {name.casefold() for name in (
    ".gitignore", ".gitattributes", ".gitmodules", ".gitkeep", ".editorconfig",
    ".npmrc", ".yarnrc", ".yarnrc.yml", "AGENTS.md", "Makefile", "Dockerfile",
    "package.json", "package-lock.json", "npm-shrinkwrap.json", "bun.lock", "bun.lockb",
    "pnpm-lock.yaml", "pnpm-workspace.yaml", "yarn.lock", "composer.json", "composer.lock",
    "compose.yml", "compose.yaml", "docker-compose.yml", "docker-compose.yaml",
    "phpunit.xml", "phpunit.xml.dist", "phpstan.neon", "phpstan.neon.dist", "phpcs.xml",
    "phpcs.xml.dist", "tsconfig.json", "jsconfig.json", "eslint.config.js", ".gitlab-ci.yml",
)}
DEVELOPMENT_PREFIXES = (
    ".env", ".eslint", ".stylelint", "vite.config.", "webpack.config.", "rollup.config.",
    "postcss.config.", "tailwind.config.", "playwright.config.", "vitest.config.", "tsconfig.",
)
DEVELOPMENT_SUFFIXES = (".map", ".pem", ".key", ".p12", ".pfx", ".sh")


def inspect_entries(archive):
    files = {}
    roots = set()
    seen = set()
    for entry in archive.infolist():
        name = entry.orig_filename
        parts = name.removesuffix("/").split("/")
        if (
            "\\" in name or ":" in name or any(ord(char) < 32 or ord(char) == 127 for char in name)
            or any(part in ("", ".", "..") for part in parts)
        ):
            raise ValueError("unsafe ZIP member name")
        if len(parts) == 1 and not entry.is_dir():
            raise ValueError("ZIP must contain exactly one top-level theme directory")
        key = "/".join(parts).casefold()
        if key in seen:
            raise ValueError("duplicate ZIP member name")
        seen.add(key)
        mode = stat.S_IFMT(entry.external_attr >> 16) if entry.create_system == 3 else 0
        if mode not in (0, stat.S_IFDIR if entry.is_dir() else stat.S_IFREG):
            raise ValueError("ZIP members must be regular files or directories")
        roots.add(parts[0])
        inside = parts[1:]
        directories = inside if entry.is_dir() else inside[:-1]
        basename = inside[-1] if inside else ""
        if any(directory.casefold() in DEVELOPMENT_DIRS for directory in directories) or (
            not entry.is_dir() and (
                basename.casefold() in DEVELOPMENT_FILES
                or basename.casefold().startswith(DEVELOPMENT_PREFIXES)
                or basename.casefold().endswith(DEVELOPMENT_SUFFIXES)
            )
        ):
            raise ValueError("package contains development-only files/directories")
        if not entry.is_dir():
            files["/".join(inside)] = entry
    if len(roots) != 1:
        raise ValueError("ZIP must contain exactly one top-level theme directory")
    return files


def inspect_theme(archive, expected_version):
    files = inspect_entries(archive)
    for name in REQUIRED_FILES:
        if name not in files or not files[name].file_size:
            raise ValueError(f"missing or empty required theme file {name}")
    theme_json = json.loads(archive.read(files["theme.json"]))
    if not isinstance(theme_json, dict):
        raise ValueError("theme.json must contain a JSON object")
    with archive.open(files["style.css"]) as stylesheet:
        headers = stylesheet.read(8192).decode("utf-8-sig")
    version = None
    for field in ("Theme Name", "Text Domain", "Version"):
        header = re.search(rf"^[ \t/*#@]*{field}:[ \t]*(.*)$", headers, re.IGNORECASE | re.MULTILINE)
        value = re.sub(r"\s*\*/.*$", "", header[1].strip()) if header else ""
        if not value:
            raise ValueError(f"style.css has no {field} header")
        if field == "Version":
            version = value
    if expected_version and version != expected_version:
        raise ValueError("style.css version does not match expected version")
    if archive.testzip() is not None:
        raise ValueError("ZIP integrity check failed")
    print("PASSED: required theme files, ZIP integrity, and development-only exclusion check")
    print(f"PASSED: theme version {version!r}")


def checksum(theme_file):
    result = subprocess.run(["sha256sum"], stdin=theme_file, capture_output=True, check=False)
    match = re.fullmatch(rb"([a-f0-9]{64})[ \t]+-\n?", result.stdout)
    if result.returncode != 0 or not match:
        raise ValueError("unable to calculate a valid SHA-256 digest")
    theme_file.seek(0)
    return match[1].decode("ascii")


def file_identity(file_stat):
    return file_stat.st_dev, file_stat.st_ino, file_stat.st_size, file_stat.st_mtime_ns, file_stat.st_ctime_ns


if __name__ == "__main__":
    try:
        path, expected_version, expected_checksum = sys.argv[1:]
        with open(path, "rb") as theme_file:
            original = file_identity(os.fstat(theme_file.fileno()))
            digest = checksum(theme_file)
            if expected_checksum and expected_checksum != digest:
                raise ValueError(f"checksum mismatch (actual {digest})")
            with zipfile.ZipFile(theme_file) as theme_zip:
                inspect_theme(theme_zip, expected_version)
            if original != file_identity(os.stat(path)):
                raise ValueError("artifact changed during validation")
        print(f"PASSED: SHA-256 {digest}")
    except (OSError, ValueError, RuntimeError, zipfile.BadZipFile, NotImplementedError) as exc:
        print(f"FAILED: {exc}", file=sys.stderr)
        sys.exit(1)
