"""Package a standalone starter build with deterministic ZIP metadata."""

import argparse
from pathlib import Path
from zipfile import ZIP_STORED, BadZipFile, ZipFile, ZipInfo


REQUIRED = {
    "functions.php",
    "inc/setup.php",
    "parts/header.html",
    "style.css",
    "templates/index.html",
    "theme.json",
}
OPTIONAL = {
    "parts/footer.html",
    "patterns/call-to-action.php",
    "patterns/feature-grid.php",
    "patterns/hero.php",
    "patterns/intro.php",
    "patterns/not-found.php",
    "styles/alternate.json",
    "templates/404.html",
    "templates/archive.html",
    "templates/front-page.html",
    "templates/home.html",
    "templates/page.html",
    "templates/search.html",
    "templates/single.html",
}

RELAYFRAME_FILES = {
    "functions.php", "inc/setup.php", "style.css", "theme.json", "readme.txt",
    "parts/header.html", "parts/footer.html",
    "styles/modern-dark.json", "styles/alternative-brand.json",
    *(
        f"templates/{slug}.html"
        for slug in ("index", "home", "page", "single", "archive", "search", "404", "landing")
    ),
    *(
        f"patterns/{slug}.php"
        for slug in (
            "home-enterprise", "home-ai", "home-agency", "hero-dashboard", "hero-ai", "hero-agency",
            "intro", "benefits", "pricing-plans", "faq-disclosures", "conversion-cta", "integration-grid",
            "project-teasers", "not-found",
        )
    ),
}


def inspect_setup(archive_path, root="starter"):
    with ZipFile(archive_path) as archive:
        entries = archive.infolist()
        if root == "relayframe-saas":
            expected = sorted(f"{root}/{name}" for name in RELAYFRAME_FILES)
            if archive.namelist() != expected or any(not entry.file_size for entry in entries):
                raise ValueError("Relayframe ZIP has missing, unexpected, empty, duplicate or unordered runtime entries")
        for name in (f"{root}/functions.php", f"{root}/inc/setup.php"):
            matches = [entry for entry in entries if entry.filename == name]
            if len(matches) != 1 or not matches[0].file_size:
                raise ValueError(f"expected exactly one nonempty ZIP entry: {name}")


def pack(source, target, root="starter"):
    if root not in {"starter", "relayframe-saas"}:
        raise ValueError("unsupported archive root")
    files = set()
    for path in source.rglob("*"):
        if path.is_symlink() or not (path.is_dir() or path.is_file()):
            raise ValueError("theme tree must contain only directories and regular files")
        if path.is_file():
            files.add(path.relative_to(source).as_posix())
    required, optional = (REQUIRED, OPTIONAL) if root == "starter" else (RELAYFRAME_FILES, set())
    if not required <= files <= required | optional:
        raise ValueError("theme tree contains missing or unexpected runtime files")
    if target.suffix != ".zip" or target.resolve().is_relative_to(source.resolve()):
        raise ValueError("output must be a new ZIP outside the theme tree")

    with ZipFile(target, "x") as archive:
        for name in sorted(files):
            member = ZipInfo(f"{root}/{name}", (1980, 1, 1, 0, 0, 0))
            member.create_system = 3
            member.external_attr = 0o100644 << 16
            archive.writestr(member, (source / name).read_bytes(), compress_type=ZIP_STORED)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--inspect", action="store_true", help="check setup files in an existing starter ZIP")
    parser.add_argument("--relayframe", action="store_true", help="use the Relayframe runtime file and archive root policy")
    parser.add_argument("source", type=Path, help="theme build directory or ZIP to inspect")
    parser.add_argument("output", type=Path, nargs="?", help="new ZIP path when packaging")
    arguments = parser.parse_args()
    root = "relayframe-saas" if arguments.relayframe else "starter"
    if arguments.inspect == (arguments.output is not None):
        parser.error("use SOURCE OUTPUT to package or --inspect ZIP to inspect setup files")
    try:
        if arguments.inspect:
            inspect_setup(arguments.source, root)
            print(f"PASSED: {root} ZIP contains both setup files")
        else:
            pack(arguments.source, arguments.output, root)
    except (BadZipFile, OSError, ValueError) as error:
        parser.exit(1, f"FAILED: {error}\n")
