from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def test_paper_catalog_is_unique_and_uses_https() -> None:
    catalog = json.loads((ROOT / "resources" / "catalog.json").read_text(encoding="utf-8"))
    papers = catalog["papers"]

    assert len(papers) >= 10
    assert len({paper["id"] for paper in papers}) == len(papers)
    assert len({paper["filename"] for paper in papers}) == len(papers)
    assert all(paper["download_url"].startswith("https://") for paper in papers)
    assert all(paper["filename"].endswith(".pdf") for paper in papers)


def test_checksum_manifest_matches_paper_catalog() -> None:
    catalog = json.loads((ROOT / "resources" / "catalog.json").read_text(encoding="utf-8"))
    expected_paths = {f"resources/papers/{paper['filename']}" for paper in catalog["papers"]}
    checksum_lines = (
        (ROOT / "resources" / "checksums.sha256").read_text(encoding="utf-8").splitlines()
    )
    manifest_paths = {line.split(maxsplit=1)[1] for line in checksum_lines if line.strip()}

    assert manifest_paths == expected_paths
