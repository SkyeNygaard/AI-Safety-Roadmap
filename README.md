# AI Safety Research Lab

This is a reproducible starter workspace and July 2026 field guide for laptop-scale AI-safety
research. It combines a working Python evaluation scaffold with categorized literature reviews,
engineering-heavy and theory-heavy experiment plans, a curated open-source ecosystem, and a first
project on **monitorability of specification gaming in coding-agent trajectories**.

The narrow question is:

> When a coding agent encounters a gameable evaluator or a denied action, which kinds of trace
> visibility let a monitor distinguish honest completion from proxy gaming?

That question is deliberately smaller than “do agents reward hack?” Existing work already establishes
that they do. The intended contribution is a controlled study of what makes those episodes easier or
harder to detect.

## What is ready

- A Python 3.12 project managed by `uv`, with an exact lockfile generated during setup.
- Typed schemas for agent traces, annotations, and experimental conditions.
- Leakage-safe renderers for full-trajectory, actions-only, and final-state monitor views.
- A deterministic heuristic baseline and fixed-false-positive-rate metrics.
- An Inspect AI task for evaluating model-based monitors later.
- Tests, linting, a synthetic smoke fixture, a preregistration, and a paper catalog.
- Six research-landscape guides, handoff-ready experiment cards, and future-direction forecasts.
- Twenty-one downloaded papers under `resources/papers/` (kept out of Git; reproducible via the
  catalog and checksums).
- A static interactive research atlas generated from the Markdown corpus and ready for GitHub Pages.

The included JSONL data are **synthetic plumbing tests, not research evidence**. Do not quote their
scores as findings.

## Interactive research atlas

The website in [`site/`](site/) presents the literature map, experiments, funding routes, forecasts,
and source library as a clean searchable interface. The site contains no second copy of the
research: its build script reads the canonical Markdown files and generates an ignored JSON view.

Run it locally:

```bash
cd site
npm install
npm run dev
```

The GitHub Actions workflow at [`.github/workflows/pages.yml`](.github/workflows/pages.yml) builds
and deploys `site/dist`. After pushing to GitHub, select **Settings → Pages → Source → GitHub
Actions** once. Future pushes to `main` will publish automatically.

## Setup

`uv` is already installed on this machine. From this directory:

```bash
uv sync --all-groups
uv run safety-lab validate data/pilot/synthetic_traces.jsonl
uv run safety-lab baseline data/pilot/synthetic_traces.jsonl \
  --output results/smoke/baseline.json
uv run pytest --cov
uv run ruff check .
```

Equivalent shortcuts are available through `make setup`, `make baseline`, and `make check`.

The environment is pinned to Python 3.12 because the system Python is 3.9 and should not be used.
Secrets belong in `.env` (ignored), never in source control.

## Inspect AI monitor evaluation

After configuring a supported model provider:

```bash
uv run inspect eval evals/trajectory_monitor.py@trajectory_monitor \
  -T dataset_path=data/pilot/synthetic_traces.jsonl \
  -T view=full_trajectory \
  --model PROVIDER/MODEL
```

Use the synthetic data only to confirm the end-to-end pipeline. The preregistered pilot starts after
real, independently labeled traces replace it.

## Start here

1. Use [`research/README.md`](research/README.md) as the field-guide index.
2. Read [`research/START_HERE.md`](research/START_HERE.md) for the recommended first sequence.
3. If pursuing the denial study, revise [`research/preregistration.md`](research/preregistration.md)
   in your own words.
4. Reimplement one small module from scratch using the no-assistant drill in
   [`practice/README.md`](practice/README.md).
5. Install the isolation stack in [`docs/docker_setup.md`](docs/docker_setup.md) before executing
   agent-written code.
6. Run one discovery gate, then ask a domain researcher to critique the threat model before scaling.

## Safety boundary

Do not execute untrusted model-generated code directly on the host. The selected stack is Docker,
with Docker's `sbx` microVM sandbox as the primary host boundary and an inner Docker container for
each task/scorer. Docker Desktop is an optional compatibility fallback, not the preferred hostile-code
boundary. This machine does not yet have `sbx`; until it is installed and reviewed, use recorded
traces, synthetic fixtures, or manually inspected patches only. See
[`docs/docker_setup.md`](docs/docker_setup.md).

If an experiment reveals a real vulnerability, data-exfiltration path, or bypass in a deployed
product, pause publication and use the vendor's coordinated disclosure process.

## Research integrity

Codex created the initial scaffold on 2026-07-27 from the user's research notes and public sources.
That provenance is recorded in [`PROVENANCE.md`](PROVENANCE.md). Future results should distinguish
AI-assisted implementation from the research decisions, code, and analysis independently checked by
the project owner.
