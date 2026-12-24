"""Package a standalone starter build with deterministic ZIP metadata."""

import argparse
from pathlib import Path
from zipfile import ZIP_STORED, ZipFile, ZipInfo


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


def pack(source, target):
    files = set()
    for path in source.rglob("*"):
        if path.is_symlink() or not (path.is_dir() or path.is_file()):
            raise ValueError("theme tree must contain only directories and regular files")
        if path.is_file():
            files.add(path.relative_to(source).as_posix())
    if not REQUIRED <= files <= REQUIRED | OPTIONAL:
        raise ValueError("theme tree contains missing or unexpected runtime files")
    if target.suffix != ".zip" or target.resolve().is_relative_to(source.resolve()):
        raise ValueError("output must be a new ZIP outside the theme tree")

    with ZipFile(target, "x") as archive:
        for name in sorted(files):
            member = ZipInfo(f"starter/{name}", (1980, 1, 1, 0, 0, 0))
            member.create_system = 3
            member.external_attr = 0o100644 << 16
            archive.writestr(member, (source / name).read_bytes(), compress_type=ZIP_STORED)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    arguments = parser.parse_args()
    try:
        pack(arguments.source, arguments.output)
    except (OSError, ValueError) as error:
        parser.exit(1, f"FAILED: {error}\n")
