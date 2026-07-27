UV_CACHE_DIR ?= $(CURDIR)/.uv-cache
export UV_CACHE_DIR

.PHONY: setup check test lint format baseline papers papers-verify sandbox-doctor

setup:
	uv sync --all-groups

test:
	uv run pytest --cov --cov-report=term-missing

lint:
	uv run ruff check .
	uv run ruff format --check .
	uv run mypy

format:
	uv run ruff check --fix .
	uv run ruff format .

check: lint test

baseline:
	uv run safety-lab validate data/pilot/synthetic_traces.jsonl
	uv run safety-lab baseline data/pilot/synthetic_traces.jsonl --output results/smoke/baseline.json

papers:
	uv run python scripts/fetch_papers.py

papers-verify:
	shasum -a 256 -c resources/checksums.sha256

sandbox-doctor:
	./scripts/sandbox_doctor.sh
