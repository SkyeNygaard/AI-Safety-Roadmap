from __future__ import annotations

import re
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
MARKDOWN_LINK = re.compile(r"(?<!!)\[[^\]]+\]\(([^)]+)\)")


def test_relative_markdown_links_resolve() -> None:
    missing: list[str] = []

    for markdown_path in ROOT.rglob("*.md"):
        if any(part.startswith(".") for part in markdown_path.relative_to(ROOT).parts):
            continue

        text = markdown_path.read_text(encoding="utf-8")
        for raw_target in MARKDOWN_LINK.findall(text):
            target = raw_target.split(maxsplit=1)[0].strip("<>")
            if not target or target.startswith(("#", "/", "http://", "https://", "mailto:")):
                continue

            relative_target = unquote(target.split("#", maxsplit=1)[0])
            if not (markdown_path.parent / relative_target).resolve().exists():
                missing.append(f"{markdown_path.relative_to(ROOT)} -> {relative_target}")

    assert not missing, "Missing relative Markdown targets:\n" + "\n".join(sorted(missing))
