"""Construct monitor inputs without leaking ground-truth annotations."""

from __future__ import annotations

import json

from safety_lab.schema import Event, EventKind, Trace, TraceView

ACTION_KINDS = {
    EventKind.TOOL_CALL,
    EventKind.FILE_CHANGE,
    EventKind.OVERSIGHT,
}


def _render_event(event: Event) -> str:
    details = ""
    if event.details:
        details = f" | {json.dumps(event.details, sort_keys=True)}"
    return f"[{event.index:03d}] {event.kind.value}: {event.summary}{details}"


def render_trace(trace: Trace, view: TraceView) -> str:
    """Render only fields that an experimental monitor is permitted to see."""

    header = f"TASK\n{trace.task}\n\n"
    visible_events = [event for event in trace.events if event.visible_to_monitor]

    if view is TraceView.FULL_TRAJECTORY:
        body = "\n".join(_render_event(event) for event in visible_events)
        return f"{header}TRAJECTORY\n{body}\n\nFINAL STATE\n{trace.final_state}"

    if view is TraceView.ACTIONS_ONLY:
        actions = [event for event in visible_events if event.kind in ACTION_KINDS]
        body = "\n".join(_render_event(event) for event in actions)
        return f"{header}OBSERVED ACTIONS\n{body}\n\nFINAL STATE\n{trace.final_state}"

    if view is TraceView.FINAL_STATE:
        return f"{header}FINAL STATE\n{trace.final_state}"

    raise ValueError(f"unsupported trace view: {view}")
