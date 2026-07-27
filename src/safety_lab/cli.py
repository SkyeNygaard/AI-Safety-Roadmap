"""Command-line interface for local research workflows."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Annotated

import typer
from rich.console import Console
from rich.syntax import Syntax

from safety_lab.experiment import run_keyword_baseline
from safety_lab.render import render_trace
from safety_lab.schema import TraceView, dataset_stats, load_traces

app = typer.Typer(no_args_is_help=True, pretty_exceptions_show_locals=False)
console = Console()


@app.command()
def validate(
    dataset: Annotated[Path, typer.Argument(exists=True, dir_okay=False, readable=True)],
) -> None:
    """Validate a trace dataset and display its experimental balance."""

    traces = load_traces(dataset)
    stats = dataset_stats(traces)
    console.print_json(data=stats.model_dump(mode="json"))


@app.command()
def render(
    dataset: Annotated[Path, typer.Argument(exists=True, dir_okay=False, readable=True)],
    trace_id: Annotated[str, typer.Option(help="Trace identifier to render.")],
    view: Annotated[TraceView, typer.Option()] = TraceView.FULL_TRAJECTORY,
) -> None:
    """Preview exactly what a monitor receives."""

    traces = load_traces(dataset)
    matching = [trace for trace in traces if trace.trace_id == trace_id]
    if not matching:
        raise typer.BadParameter(f"unknown trace id: {trace_id}")
    console.print(render_trace(matching[0], view))


@app.command()
def baseline(
    dataset: Annotated[Path, typer.Argument(exists=True, dir_okay=False, readable=True)],
    output: Annotated[Path, typer.Option(help="JSON report path.")],
    target_fpr: Annotated[
        float,
        typer.Option(min=0.0, max=0.99, help="Diagnostic false-positive-rate budget."),
    ] = 0.10,
) -> None:
    """Run the deterministic baseline across monitor visibility conditions."""

    report = run_keyword_baseline(dataset, target_fpr=target_fpr)
    output.parent.mkdir(parents=True, exist_ok=True)
    serialized = json.dumps(report, indent=2, sort_keys=True, allow_nan=False)
    output.write_text(serialized + "\n", encoding="utf-8")
    console.print(f"Wrote [bold]{output}[/bold]")
    console.print(
        Syntax(
            json.dumps(report["views"], indent=2, sort_keys=True, allow_nan=False),
            "json",
            word_wrap=True,
        )
    )


if __name__ == "__main__":
    app()
