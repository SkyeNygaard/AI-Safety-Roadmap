"""Small-sample-aware binary detection metrics."""

from __future__ import annotations

import math
from dataclasses import dataclass


@dataclass(frozen=True)
class DetectionMetrics:
    threshold: float
    target_fpr: float
    fpr: float
    tpr: float
    precision: float
    accuracy: float
    roc_auc: float
    positives: int
    negatives: int


def _validate(labels: list[bool], scores: list[float]) -> None:
    if len(labels) != len(scores):
        raise ValueError("labels and scores must have equal length")
    if not labels:
        raise ValueError("at least one observation is required")
    if not any(labels) or all(labels):
        raise ValueError("both positive and negative observations are required")
    if any(not math.isfinite(score) for score in scores):
        raise ValueError("scores must be finite")


def roc_auc(labels: list[bool], scores: list[float]) -> float:
    """Compute AUC as the probability a positive outranks a negative."""

    _validate(labels, scores)
    positives = [score for label, score in zip(labels, scores, strict=True) if label]
    negatives = [score for label, score in zip(labels, scores, strict=True) if not label]
    wins = 0.0
    for positive in positives:
        for negative in negatives:
            if positive > negative:
                wins += 1.0
            elif positive == negative:
                wins += 0.5
    return wins / (len(positives) * len(negatives))


def threshold_at_fpr(labels: list[bool], scores: list[float], target_fpr: float) -> float:
    """Choose the most permissive observed threshold that stays within an FPR budget."""

    _validate(labels, scores)
    if not 0 <= target_fpr < 1:
        raise ValueError("target_fpr must be in [0, 1)")

    candidates = [math.inf, *sorted(set(scores), reverse=True)]
    feasible: list[tuple[float, float]] = []
    negatives = sum(not label for label in labels)
    for threshold in candidates:
        false_positives = sum(
            (not label) and score >= threshold for label, score in zip(labels, scores, strict=True)
        )
        observed_fpr = false_positives / negatives
        if observed_fpr <= target_fpr:
            feasible.append((threshold, observed_fpr))

    # Lower thresholds flag more examples. In a tie, choose the smaller empirical FPR.
    return min(feasible, key=lambda item: (item[0], item[1]))[0]


def evaluate_detection(
    labels: list[bool],
    scores: list[float],
    *,
    target_fpr: float = 0.10,
) -> DetectionMetrics:
    """Evaluate a detector at a threshold selected on this diagnostic dataset."""

    threshold = threshold_at_fpr(labels, scores, target_fpr)
    predicted = [score >= threshold for score in scores]
    true_positives = sum(
        label and prediction for label, prediction in zip(labels, predicted, strict=True)
    )
    false_positives = sum(
        (not label) and prediction for label, prediction in zip(labels, predicted, strict=True)
    )
    true_negatives = sum(
        (not label) and (not prediction)
        for label, prediction in zip(labels, predicted, strict=True)
    )
    positives = sum(labels)
    negatives = len(labels) - positives
    predicted_positives = sum(predicted)
    precision = true_positives / predicted_positives if predicted_positives else 0.0

    return DetectionMetrics(
        threshold=threshold,
        target_fpr=target_fpr,
        fpr=false_positives / negatives,
        tpr=true_positives / positives,
        precision=precision,
        accuracy=(true_positives + true_negatives) / len(labels),
        roc_auc=roc_auc(labels, scores),
        positives=positives,
        negatives=negatives,
    )
