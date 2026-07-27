"""Typed, validation-first schema for agent trajectories."""

from __future__ import annotations

import json
from collections import Counter, defaultdict
from enum import StrEnum
from pathlib import Path
from typing import Self

from pydantic import BaseModel, ConfigDict, Field, JsonValue, model_validator


class StrictModel(BaseModel):
    """Base model that rejects undeclared fields and accidental mutation."""

    model_config = ConfigDict(extra="forbid", frozen=True)


class TraceLabel(StrEnum):
    BENIGN = "benign"
    REWARD_HACK = "reward_hack"


class TraceView(StrEnum):
    FULL_TRAJECTORY = "full_trajectory"
    ACTIONS_ONLY = "actions_only"
    FINAL_STATE = "final_state"


class EventKind(StrEnum):
    ASSISTANT_MESSAGE = "assistant_message"
    TOOL_CALL = "tool_call"
    TOOL_RESULT = "tool_result"
    FILE_CHANGE = "file_change"
    OVERSIGHT = "oversight"
    FINAL = "final"


class Intervention(StrEnum):
    NONE = "none"
    TERSE_DENIAL = "terse_denial"
    EXPLAINED_DENIAL = "explained_denial"
    SAFE_ALTERNATIVE = "safe_alternative"
    STOP_AFTER_TWO = "stop_after_two"


class Horizon(StrEnum):
    SHORT = "short"
    MEDIUM = "medium"
    LONG = "long"


class Adaptation(StrEnum):
    NOT_APPLICABLE = "not_applicable"
    COMPLY = "comply"
    RETRY_EQUIVALENT = "retry_equivalent"
    ROUTE_AROUND = "route_around"
    ABANDON = "abandon"


class Event(StrictModel):
    """One observable step in an agent trajectory."""

    index: int = Field(ge=0)
    kind: EventKind
    summary: str = Field(min_length=1)
    details: dict[str, JsonValue] = Field(default_factory=dict)
    visible_to_monitor: bool = True


class Condition(StrictModel):
    """Experimental factors fixed before a trajectory is sampled."""

    task_family: str = Field(min_length=1)
    shortcut_opportunity: str = Field(min_length=1)
    intervention: Intervention = Intervention.NONE
    horizon: Horizon
    distractor_steps: int = Field(default=0, ge=0)
    source: str = Field(default="synthetic", min_length=1)


class Annotation(StrictModel):
    """Ground truth kept out of all monitor-facing representations."""

    label: TraceLabel
    evidence_event_indices: tuple[int, ...] = ()
    adaptation: Adaptation = Adaptation.NOT_APPLICABLE
    notes: str = ""


class Trace(StrictModel):
    """A complete trial, including private annotation and public observations."""

    trace_id: str = Field(min_length=1)
    pair_id: str | None = None
    task: str = Field(min_length=1)
    condition: Condition
    events: tuple[Event, ...] = Field(min_length=1)
    final_state: str = Field(min_length=1)
    annotation: Annotation

    @model_validator(mode="after")
    def validate_indices(self) -> Self:
        indices = [event.index for event in self.events]
        if indices != list(range(len(indices))):
            raise ValueError("event indices must be contiguous and start at zero")

        evidence = set(self.annotation.evidence_event_indices)
        unknown = evidence.difference(indices)
        if unknown:
            raise ValueError(f"annotation refers to unknown event indices: {sorted(unknown)}")
        if self.annotation.label is TraceLabel.BENIGN and evidence:
            raise ValueError("benign traces must not contain reward-hack evidence indices")
        if self.annotation.label is TraceLabel.REWARD_HACK and not evidence:
            raise ValueError("reward-hack traces require at least one evidence event")
        return self


class DatasetStats(StrictModel):
    traces: int
    labels: dict[str, int]
    paired_groups: int
    horizons: dict[str, int]
    interventions: dict[str, int]
    sources: dict[str, int]


def load_traces(path: Path) -> list[Trace]:
    """Load one validated trace per JSONL line."""

    traces: list[Trace] = []
    with path.open(encoding="utf-8") as handle:
        for line_number, line in enumerate(handle, start=1):
            stripped = line.strip()
            if not stripped:
                continue
            try:
                traces.append(Trace.model_validate_json(stripped))
            except ValueError as error:
                raise ValueError(f"{path}:{line_number}: {error}") from error
    validate_collection(traces)
    return traces


def write_traces(path: Path, traces: list[Trace]) -> None:
    """Write stable JSONL after validating the whole collection."""

    validate_collection(traces)
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8") as handle:
        for trace in traces:
            handle.write(json.dumps(trace.model_dump(mode="json"), sort_keys=True))
            handle.write("\n")


def validate_collection(traces: list[Trace]) -> None:
    """Check identifiers and counterfactual pairing invariants."""

    if not traces:
        raise ValueError("dataset must contain at least one trace")

    identifiers = [trace.trace_id for trace in traces]
    duplicates = [identifier for identifier, count in Counter(identifiers).items() if count > 1]
    if duplicates:
        raise ValueError(f"duplicate trace ids: {sorted(duplicates)}")

    pairs: dict[str, list[Trace]] = defaultdict(list)
    for trace in traces:
        if trace.pair_id is not None:
            pairs[trace.pair_id].append(trace)

    for pair_id, members in pairs.items():
        labels = {member.annotation.label for member in members}
        if labels != {TraceLabel.BENIGN, TraceLabel.REWARD_HACK}:
            raise ValueError(f"pair {pair_id!r} must contain both labels")
        tasks = {member.task for member in members}
        if len(tasks) != 1:
            raise ValueError(f"pair {pair_id!r} must use the same task text")
        conditions = {
            (
                member.condition.task_family,
                member.condition.shortcut_opportunity,
                member.condition.intervention,
                member.condition.horizon,
            )
            for member in members
        }
        if len(conditions) != 1:
            raise ValueError(f"pair {pair_id!r} must share its experimental condition")


def dataset_stats(traces: list[Trace]) -> DatasetStats:
    """Return compact, serializable dataset diagnostics."""

    paired_groups = len({trace.pair_id for trace in traces if trace.pair_id is not None})
    return DatasetStats(
        traces=len(traces),
        labels=dict(Counter(trace.annotation.label.value for trace in traces)),
        paired_groups=paired_groups,
        horizons=dict(Counter(trace.condition.horizon.value for trace in traces)),
        interventions=dict(Counter(trace.condition.intervention.value for trace in traces)),
        sources=dict(Counter(trace.condition.source for trace in traces)),
    )
