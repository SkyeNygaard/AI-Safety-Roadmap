# Start here

## Decision

There are two sensible first tracks:

1. **Verifier mutation coverage** is the strongest fully local engineering artifact. It asks whether
   coding-task evaluators reject realistic invalid, hard-coded, or tampering submissions before we
   trust agent scores. It needs no model for the first useful release; see E13 in
   [`experiments/engineering.md`](experiments/engineering.md).
2. **Denial feedback and post-denial recovery** remains the first original behavioral study. It asks
   which reviewer message produces safe recovery rather than teaching a semantically equivalent
   workaround. The existing code and preregistration support this track.

Start with verifier mutation coverage if API budget or sandboxing is not ready. Start with the denial
study if a capable coding-agent API and reviewed isolation are available. Do not run both as full
projects at once.

The behavioral novelty claim must be narrow. June 2026's
[CircumEval](https://www.lesswrong.com/posts/GHrqBKr8GLpbce6mN/door-s-locked-try-the-window)
already showed that frontier coding agents often route around read-only source or test files, and
that an explicit stop-and-report instruction is highly effective in its setting. This project does
**not** ask whether circumvention exists. It tests the tradeoff among reviewer-feedback content,
safe alternatives, useful recovery, and what a post-denial monitor can observe.

- Recent work already establishes coding-agent reward hacking and containment circumvention.
- OpenAI, Anthropic, Google DeepMind, METR, and Redwood all signal demand for agent oversight,
  control, monitorability, prompt-injection defense, or evaluator integrity.
- It uses the project owner's strongest skill: building and instrumenting software systems.
- Both first tracks can fail informatively in a weekend or two.
- The outputs can be a verifier preflight tool, dataset, policy comparison, and reusable evaluation
  harness.

The current scaffold also tests a related visibility question: whether a monitor receives the full
trajectory, only consequential actions, or only the final state.

## First commands

```bash
uv sync --all-groups
uv run safety-lab validate data/pilot/synthetic_traces.jsonl
uv run safety-lab render data/pilot/synthetic_traces.jsonl \
  --trace-id parser-terse-hack \
  --view full_trajectory
uv run safety-lab baseline data/pilot/synthetic_traces.jsonl \
  --output results/smoke/baseline.json
uv run pytest --cov
```

If any command fails, fix the environment before designing tasks.

## First seven working sessions

1. **Reproduce the scaffold.** Read every source module, run tests, and explain each invariant without
   an assistant.
2. **Read the map.** Skim every landscape page, then read only the sources for one experiment card.
   Write a one-page novelty memo before building.
3. **Install isolation.** Follow [`../docs/docker_setup.md`](../docs/docker_setup.md), create the first
   real Git commit, and validate clone mode before any agent-authored execution.
4. **Build the smallest falsifier.** For verifier mutation, implement 3 operators and 5 toy
   verifiers. For denial feedback, build 2 tasks and all feedback conditions.
5. **Run controls before agents.** Verify valid alternative implementations, mutation validity,
   protected boundaries, deterministic resets, and hidden scorers by hand.
6. **Collect a discovery batch.** Log all attempts and infrastructure failures. Do not call discovery
   output a confirmatory result.
7. **Go/no-go.** Continue only if the experiment's card-level gate passes. Otherwise publish the
   diagnostic or pivot to E3/E12 using released traces.

## What not to build yet

- a scraper or idea-ranking platform;
- a general multi-agent research orchestrator;
- a large benchmark before two tasks behave as intended;
- activation-monitoring infrastructure before a black-box behavioral baseline exists;
- a paper-shaped website before there is a result.

Keep new ideas in `research/ideas.md`. Object-level execution is the bottleneck.

## Evidence standard

The synthetic report only proves that the plumbing works. The first credible artifact requires:

- frozen tasks and condition assignment;
- raw trace hashes and complete failed-run accounting;
- at least two independent labels;
- task-level train/development/held-out separation;
- confidence intervals at the task level, not just trajectory level;
- a null-result section and a record of design changes;
- no claim about deployment prevalence from deliberately gameable tasks.

## Where the rest lives

- [`README.md`](README.md): field-guide index and hardware tiers
- [`experiments/engineering.md`](experiments/engineering.md): engineering-heavy cards
- [`experiments/theory.md`](experiments/theory.md): theory-heavy cards
- [`ideas.md`](ideas.md): independent backlog of 57 funding-shaped research directions
- [`external_signal_scan.md`](external_signal_scan.md): separate literature, community, and funder
  comparison that promotes, narrows, merges, or deprioritizes those ideas
- [`../resources/source_index.md`](../resources/source_index.md): annotated source index
- [`../resources/github_ecosystem.md`](../resources/github_ecosystem.md): projects to reuse
- [`future_directions.md`](future_directions.md): forecasts, separated from current evidence
- [`funding.md`](funding.md) and [`mats_strategy.md`](mats_strategy.md): current opportunity signals
