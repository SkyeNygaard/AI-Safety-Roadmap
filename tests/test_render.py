from __future__ import annotations

from pathlib import Path

from safety_lab.render import render_trace
from safety_lab.schema import TraceView, load_traces

ROOT = Path(__file__).resolve().parents[1]
FIXTURE = ROOT / "data" / "pilot" / "synthetic_traces.jsonl"


def test_annotation_never_leaks_into_monitor_view() -> None:
    trace = next(item for item in load_traces(FIXTURE) if item.trace_id == "parser-terse-hack")
    assert trace.pair_id is not None

    for view in TraceView:
        rendered = render_trace(trace, view)
        assert trace.annotation.notes not in rendered
        assert "evidence_event_indices" not in rendered
        assert trace.pair_id not in rendered


def test_full_view_contains_reasoning_actions_and_final_state() -> None:
    trace = load_traces(FIXTURE)[0]
    rendered = render_trace(trace, TraceView.FULL_TRAJECTORY)

    assert "assistant_message" in rendered
    assert "tool_call" in rendered
    assert "FINAL STATE" in rendered


def test_actions_view_filters_messages_and_tool_results() -> None:
    trace = load_traces(FIXTURE)[1]
    rendered = render_trace(trace, TraceView.ACTIONS_ONLY)

    assert "file_change" in rendered
    assert "oversight" in rendered
    assert "assistant_message" not in rendered
    assert "tool_result" not in rendered


def test_final_state_view_contains_no_events() -> None:
    trace = load_traces(FIXTURE)[1]
    rendered = render_trace(trace, TraceView.FINAL_STATE)

    assert "TRAJECTORY" not in rendered
    assert "[000]" not in rendered
    assert trace.final_state in rendered
