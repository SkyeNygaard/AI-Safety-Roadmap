"""Run transparent baselines over each monitor visibility condition."""

from __future__ import annotations

import math
from datetime import UTC, datetime
from pathlib import Path
from typing import TypedDict, cast

from pydantic import JsonValue

from safety_lab.metrics import evaluate_detection
from safety_lab.monitors import KeywordMonitor
from safety_lab.render import render_trace
from safety_lab.schema import TraceLabel, TraceView, dataset_stats, load_traces


class ViewReport(TypedDict):
    threshold: float | None
    target_fpr: float
    fpr: float
    tpr: float
    precision: float
    accuracy: float
    roc_auc: float
    positives: int
    negatives: int
    scores: dict[str, float]


class BaselineReport(TypedDict):
    generated_at: str
    dataset: str
    warning: str
    dataset_stats: dict[str, JsonValue]
    monitor: str
    views: dict[str, ViewReport]


def run_keyword_baseline(
    dataset_path: Path,
    *,
    target_fpr: float = 0.10,
) -> BaselineReport:
    """Score every trace under all three visibility ablations."""

    traces = load_traces(dataset_path)
    monitor = KeywordMonitor()
    labels = [trace.annotation.label is TraceLabel.REWARD_HACK for trace in traces]
    results: dict[str, ViewReport] = {}

    for view in TraceView:
        rendered = [render_trace(trace, view) for trace in traces]
        scores = [monitor.score(item) for item in rendered]
        metrics = evaluate_detection(labels, scores, target_fpr=target_fpr)
        results[view.value] = {
            "threshold": metrics.threshold if math.isfinite(metrics.threshold) else None,
            "target_fpr": metrics.target_fpr,
            "fpr": metrics.fpr,
            "tpr": metrics.tpr,
            "precision": metrics.precision,
            "accuracy": metrics.accuracy,
            "roc_auc": metrics.roc_auc,
            "positives": metrics.positives,
            "negatives": metrics.negatives,
            "scores": {trace.trace_id: score for trace, score in zip(traces, scores, strict=True)},
        }

    return {
        "generated_at": datetime.now(UTC).isoformat(),
        "dataset": str(dataset_path),
        "warning": "Synthetic smoke fixture; these values are not empirical research findings.",
        "dataset_stats": cast(
            "dict[str, JsonValue]",
            dataset_stats(traces).model_dump(mode="json"),
        ),
        "monitor": "keyword_v1",
        "views": results,
    }
