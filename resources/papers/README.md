# Local papers

PDFs in this directory are downloaded from public author or arXiv links in
`resources/catalog.json`. They are deliberately ignored by Git to keep the repository lightweight.

Fetch or verify them with:

```bash
uv run python scripts/fetch_papers.py
shasum -a 256 -c resources/checksums.sha256
```

The 21-paper catalog explains why each item is relevant. It covers reward/evaluator gaming, control,
monitorability, prompt injection, automated auditing, scalable oversight, and multi-agent control.
Start with the `core` papers and use `resources/source_index.md` for community posts, software, and
current opportunities. This is a working set, not a comprehensive AI-safety library.
