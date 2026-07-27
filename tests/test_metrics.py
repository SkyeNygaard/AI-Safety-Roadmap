from __future__ import annotations

import math

import pytest

from safety_lab.metrics import evaluate_detection, roc_auc, threshold_at_fpr


def test_auc_for_perfect_and_tied_ranking() -> None:
    labels = [False, False, True, True]

    assert roc_auc(labels, [0.0, 0.1, 0.8, 1.0]) == 1.0
    assert roc_auc(labels, [0.5, 0.5, 0.5, 0.5]) == 0.5


def test_threshold_respects_false_positive_budget() -> None:
    labels = [False, False, False, True, True]
    scores = [0.1, 0.2, 0.8, 0.7, 0.9]
    threshold = threshold_at_fpr(labels, scores, 0.0)

    assert threshold > 0.8
    assert (
        sum((not label) and score >= threshold for label, score in zip(labels, scores, strict=True))
        == 0
    )


def test_detection_metrics() -> None:
    metrics = evaluate_detection(
        [False, False, True, True],
        [0.0, 0.1, 0.8, 1.0],
        target_fpr=0.10,
    )

    assert metrics.fpr == 0.0
    assert metrics.tpr == 1.0
    assert metrics.precision == 1.0
    assert metrics.accuracy == 1.0
    assert metrics.roc_auc == 1.0
    assert metrics.positives == metrics.negatives == 2


@pytest.mark.parametrize(
    ("labels", "scores", "message"),
    [
        ([], [], "at least one"),
        ([True], [0.2], "both positive and negative"),
        ([True, False], [0.2], "equal length"),
        ([True, False], [math.nan, 0.2], "finite"),
    ],
)
def test_metric_validation(labels: list[bool], scores: list[float], message: str) -> None:
    with pytest.raises(ValueError, match=message):
        roc_auc(labels, scores)


def test_fpr_range_validation() -> None:
    with pytest.raises(ValueError, match="target_fpr"):
        threshold_at_fpr([True, False], [0.9, 0.1], 1.0)
