from __future__ import annotations

from evals.trajectory_monitor import trajectory_monitor


def test_inspect_task_loads_synthetic_dataset() -> None:
    inspect_task = trajectory_monitor()

    assert len(inspect_task.dataset) == 12
    assert inspect_task.name == "trajectory_monitor"
