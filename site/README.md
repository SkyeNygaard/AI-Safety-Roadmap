# AI Safety Research Atlas

This directory contains the static, interactive companion to the Markdown research guide. The
website has no separate research database: `npm run content` reads the canonical files under
`../research`, `../resources`, and `../docs`, then writes an ignored generated JSON file for the
React interface.

## Local development

```bash
npm install
npm run dev
```

Run `npm test` before publishing. The production output is `site/dist`.

## Editing content

Edit the Markdown source, not the generated JSON or React components:

- landscape and scope: `research/README.md` and `research/landscape/*.md`
- experiment cards: `research/experiments/{engineering,theory}.md`
- independent idea backlog: `research/ideas.md`
- outside-view comparison: `research/external_signal_scan.md`
- mutable funding status: `research/funding.md`
- forecasts: `research/future_directions.md`
- evidence library: `resources/source_index.md`

The build validates dates, required sections, experiment IDs, and outbound links. If a Markdown
heading changes, update the parser test rather than copying the missing prose into the interface.

## GitHub Pages

The repository workflow at `.github/workflows/pages.yml` builds this directory and publishes
`site/dist`. In GitHub, set **Settings → Pages → Source** to **GitHub Actions**. Vite derives the
repository subpath during Actions builds, so both project Pages and root Pages repositories work.
