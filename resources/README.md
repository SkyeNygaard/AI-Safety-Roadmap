# Research resources

This directory separates four things that are easy to conflate:

- [`source_index.md`](source_index.md): annotated July 2026 bibliography, including official
  research, papers, LessWrong/Alignment Forum discussions, datasets, code, and funding pages.
- [`github_ecosystem.md`](github_ecosystem.md): projects worth reusing, with license/status cautions
  and M4 feasibility.
- [`catalog.json`](catalog.json): machine-readable list of the 21 locally cached primary papers.
- [`checksums.sha256`](checksums.sha256): integrity manifest for those PDFs.

The PDFs themselves live in [`papers/`](papers/README.md), are ignored by Git, and can be restored
with:

```bash
make papers
make papers-verify
```

Every mutable source should be cited with a retrieval date. Before claiming novelty, recheck the
closest paper, its current version, linked code, and recent community discussion.
