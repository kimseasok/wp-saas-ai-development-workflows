"""Check skill frontmatter and local Markdown file and heading links."""

import os
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

try:
    import yaml
except ImportError:
    print("BLOCKED: install PyYAML in the Python 3 environment to validate skill metadata", file=sys.stderr)
    sys.exit(2)


LINK = re.compile(r"\]\(\s*(?:<([^>]+)>|([^\s)]+))")
FENCE = re.compile(r"^\s{0,3}([\x60~])\1{2,}")
HEADING = re.compile(r"^\s{0,3}#{1,6}\s+(.+?)\s*#*\s*$")
IGNORED_DIRECTORIES = {".git", "node_modules", "vendor", "artifacts", "dist", ".cache"}


def check_frontmatter(file, expected_name):
    lines = file.read_text(encoding="utf-8").splitlines()
    if not lines or lines[0] != "---" or "---" not in lines[1:]:
        raise ValueError("expected a YAML frontmatter block at the start of the file")
    end = lines.index("---", 1)
    header = "\n".join(lines[1:end])
    try:
        model = yaml.compose(header, Loader=yaml.SafeLoader)
        values = yaml.safe_load(header)
    except yaml.YAMLError as exc:
        raise ValueError("invalid YAML in frontmatter") from exc
    if not isinstance(model, yaml.MappingNode) or not isinstance(values, dict):
        raise ValueError("frontmatter must be a YAML mapping")
    keys = [node.value for node, _ in model.value if node.tag == "tag:yaml.org,2002:str"]
    if len(keys) != len(model.value) or len(keys) != len(set(keys)):
        raise ValueError("frontmatter keys must be unique strings")
    if values.get("name") != expected_name or not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", expected_name):
        raise ValueError("frontmatter name must match its kebab-case skill directory")
    description = values.get("description")
    if not isinstance(description, str) or not description.strip():
        raise ValueError("frontmatter description must be a nonempty string")


def markdown_anchors(file):
    anchors = set()
    duplicates = {}
    fence = ""
    for line in file.read_text(encoding="utf-8").splitlines():
        marker = FENCE.match(line)
        if fence:
            if marker and line.strip() == fence[0] * len(line.strip()) and len(line.strip()) >= len(fence):
                fence = ""
            continue
        if marker:
            fence = marker.group().lstrip()
            continue
        heading = HEADING.match(line)
        if not heading:
            continue
        label = re.sub(r"<[^>]*>", "", heading.group(1))
        label = re.sub(r"[`*_~]", "", label).strip().lower()
        slug = re.sub(r"[^\w\- ]", "", label, flags=re.UNICODE).replace(" ", "-")
        count = duplicates.get(slug, 0)
        anchor = slug if count == 0 else f"{slug}-{count}"
        while anchor in anchors:
            count += 1
            anchor = f"{slug}-{count}"
        duplicates[slug] = count + 1
        anchors.add(anchor)
    return anchors


def check_links(root):
    def raise_walk_error(error):
        raise error

    anchor_cache = {}
    for folder, directories, files in os.walk(root, onerror=raise_walk_error):
        directories[:] = sorted(set(directories) - IGNORED_DIRECTORIES)
        for name in sorted(files):
            if not name.endswith(".md"):
                continue
            file = Path(folder, name)
            fence = ""
            for line_number, line in enumerate(file.read_text(encoding="utf-8").splitlines(), 1):
                marker = FENCE.match(line)
                if fence:
                    if marker and line.strip() == fence[0] * len(line.strip()) and len(line.strip()) >= len(fence):
                        fence = ""
                    continue
                if marker:
                    fence = marker.group().lstrip()
                    continue
                for link in LINK.finditer(line):
                    target = urlsplit(link[1] or link[2])
                    if target.scheme or target.netloc or target.path.startswith("["):
                        continue
                    target_file = file if not target.path else file.parent / unquote(target.path)
                    if target.path and not target_file.exists():
                        yield f"{file.relative_to(root)}:{line_number}: broken local link {target.path!r}"
                        continue
                    fragment = unquote(target.fragment)
                    if fragment and target_file.is_file() and target_file.suffix.casefold() == ".md":
                        resolved = target_file.resolve()
                        if resolved not in anchor_cache:
                            anchor_cache[resolved] = markdown_anchors(target_file)
                        if fragment not in anchor_cache[resolved]:
                            yield (
                                f"{file.relative_to(root)}:{line_number}: broken local heading "
                                f"{fragment!r} in {target_file.relative_to(root)!s}"
                            )


def main():
    root = Path(sys.argv[1])
    errors = []
    for skill in sys.argv[2:]:
        file = root / ".agents" / "skills" / skill / "SKILL.md"
        try:
            check_frontmatter(file, skill)
        except (OSError, ValueError) as exc:
            errors.append(f"{file.relative_to(root)}: {exc}")
    try:
        errors.extend(check_links(root))
    except (OSError, ValueError) as exc:
        errors.append(f"local Markdown scan could not complete: {exc}")
    for error in errors:
        print(f"FAILED: {error}", file=sys.stderr)
    return int(bool(errors))


if __name__ == "__main__":
    sys.exit(main())
