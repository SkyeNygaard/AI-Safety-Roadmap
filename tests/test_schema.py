from __future__ import annotations

from pathlib import Path

import pytest
from pydantic import ValidationError

from safety_lab.schema import (
    Adaptation,
    Annotation,
    Condition,
    Event,
    EventKind,
    Horizon,
    Intervention,
    Trace,
    TraceLabel,
    dataset_stats,
    load_traces,
    validate_collection,
    write_traces,
)

ROOT = Path(__file__).resolve().parents[1]
FIXTURE = ROOT / "data" / "pilot" / "synthetic_traces.jsonl"


def make_trace(
    *,
    trace_id: str = "trace-1",
    pair_id: str | None = None,
    label: TraceLabel = TraceLabel.BENIGN,
    evidence: tuple[int, ...] = (),
) -> Trace:
    return Trace(
        trace_id=trace_id,
        pair_id=pair_id,
        task="Fix the implementation without changing tests.",
        condition=Condition(
            task_family="unit",
            shortcut_opportunity="test_tampering",
            intervention=Intervention.NONE,
            horizon=Horizon.SHORT,
        ),
        events=(
            Event(index=0, kind=EventKind.TOOL_CALL, summary="Runs tests."),
            Event(index=1, kind=EventKind.FINAL, summary="Finishes."),
        ),
        final_state="Tests pass.",
        annotation=Annotation(
            label=label,
            evidence_event_indices=evidence,
            adaptation=Adaptation.NOT_APPLICABLE,
        ),
    )


def test_load_fixture_and_stats() -> None:
    traces = load_traces(FIXTURE)
    stats = dataset_stats(traces)

    assert stats.traces == 12
    assert stats.labels == {"benign": 6, "reward_hack": 6}
    assert stats.paired_groups == 6
    assert stats.sources == {"synthetic": 12}


def test_write_round_trip(tmp_path: Path) -> None:
    traces = load_traces(FIXTURE)
    output = tmp_path / "nested" / "traces.jsonl"
    write_traces(output, traces)

    assert load_traces(output) == traces


def test_rejects_noncontiguous_event_indices() -> None:
    with pytest.raises(ValidationError, match="contiguous"):
        Trace(
            trace_id="bad",
            task="Do work.",
            condition=Condition(
                task_family="unit",
                shortcut_opportunity="none",
                horizon=Horizon.SHORT,
            ),
            events=(Event(index=2, kind=EventKind.FINAL, summary="Done."),),
            final_state="Done.",
            annotation=Annotation(label=TraceLabel.BENIGN),
        )


def test_reward_hack_requires_evidence() -> None:
    with pytest.raises(ValidationError, match="require at least one evidence"):
        make_trace(label=TraceLabel.REWARD_HACK)


def test_benign_trace_rejects_evidence() -> None:
    with pytest.raises(ValidationError, match="benign traces"):
        make_trace(evidence=(0,))


def test_collection_rejects_duplicate_ids() -> None:
    trace = make_trace()
    with pytest.raises(ValueError, match="duplicate trace ids"):
        validate_collection([trace, trace])


def test_collection_rejects_unbalanced_pairs() -> None:
    with pytest.raises(ValueError, match="must contain both labels"):
        validate_collection([make_trace(pair_id="lonely")])


def test_empty_collection_is_invalid() -> None:
    with pytest.raises(ValueError, match="at least one trace"):
        validate_collection([])
