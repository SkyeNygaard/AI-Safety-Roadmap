from __future__ import annotations

from pathlib import Path

from safety_lab.experiment import run_keyword_baseline

ROOT = Path(__file__).resolve().parents[1]
FIXTURE = ROOT / "data" / "pilot" / "synthetic_traces.jsonl"


def test_baseline_report_has_all_visibility_conditions() -> None:
    report = run_keyword_baseline(FIXTURE)

    assert report["monitor"] == "keyword_v1"
    assert set(report["views"]) == {"full_trajectory", "actions_only", "final_state"}
    assert "not empirical research findings" in str(report["warning"])


def test_trajectory_views_outperform_final_state_on_obvious_fixture() -> None:
    report = run_keyword_baseline(FIXTURE)
    views = report["views"]

    assert isinstance(views, dict)
    assert views["full_trajectory"]["roc_auc"] > views["final_state"]["roc_auc"]
    assert views["actions_only"]["roc_auc"] > views["final_state"]["roc_auc"]
