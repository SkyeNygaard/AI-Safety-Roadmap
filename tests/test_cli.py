from __future__ import annotations

import json
from pathlib import Path

from typer.testing import CliRunner

from safety_lab.cli import app

ROOT = Path(__file__).resolve().parents[1]
FIXTURE = ROOT / "data" / "pilot" / "synthetic_traces.jsonl"
runner = CliRunner()


def test_validate_command() -> None:
    result = runner.invoke(app, ["validate", str(FIXTURE)])

    assert result.exit_code == 0
    assert '"traces": 12' in result.stdout


def test_render_command_unknown_id() -> None:
    result = runner.invoke(
        app,
        ["render", str(FIXTURE), "--trace-id", "missing"],
    )

    assert result.exit_code != 0
    assert "unknown trace id" in result.stderr


def test_baseline_command_writes_json(tmp_path: Path) -> None:
    output = tmp_path / "report.json"
    result = runner.invoke(
        app,
        ["baseline", str(FIXTURE), "--output", str(output)],
    )

    assert result.exit_code == 0
    report = json.loads(output.read_text(encoding="utf-8"))
    assert report["monitor"] == "keyword_v1"
