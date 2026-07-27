"""Download the public papers declared in resources/catalog.json."""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import shutil
import sys
import urllib.request
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parents[1]
CATALOG_PATH = ROOT / "resources" / "catalog.json"
PAPER_DIR = ROOT / "resources" / "papers"


def sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def load_catalog() -> list[dict[str, Any]]:
    catalog = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
    papers = catalog.get("papers")
    if not isinstance(papers, list):
        raise ValueError("catalog must contain a papers list")
    return papers


def fetch(url: str, destination: Path, *, force: bool) -> None:
    if destination.exists() and destination.stat().st_size > 0 and not force:
        return

    destination.parent.mkdir(parents=True, exist_ok=True)
    partial = destination.with_suffix(destination.suffix + ".part")
    request = urllib.request.Request(
        url,
        headers={"User-Agent": "ai-safety-research-paper-fetcher/0.1"},
    )
    try:
        with urllib.request.urlopen(request, timeout=90) as response:
            with partial.open("wb") as output:
                shutil.copyfileobj(response, output)
        if partial.stat().st_size < 1024:
            raise ValueError(f"downloaded file is unexpectedly small: {partial}")
        os.replace(partial, destination)
    finally:
        if partial.exists():
            partial.unlink()


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--force", action="store_true", help="Redownload existing papers.")
    parser.add_argument(
        "--only",
        action="append",
        default=[],
        help="Fetch only the given catalog id.",
    )
    args = parser.parse_args()

    failures: list[str] = []
    selected = set(args.only)
    for paper in load_catalog():
        if selected and paper["id"] not in selected:
            continue
        destination = PAPER_DIR / paper["filename"]
        try:
            fetch(paper["download_url"], destination, force=args.force)
            print(f"{sha256(destination)}  {destination.relative_to(ROOT)}")
        except (OSError, ValueError, urllib.error.URLError) as error:
            failures.append(f"{paper['id']}: {error}")

    if failures:
        print("\n".join(failures), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
