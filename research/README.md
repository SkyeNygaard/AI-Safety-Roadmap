# AI safety research field guide

**Snapshot date:** 2026-07-27  
**Intended reader:** a technically strong generalist who can learn quickly but may not know the
alignment literature or its terminology.

This directory is a map of research questions that a solo researcher can investigate from an
M4 Pro MacBook Pro with 24 GB of unified memory. It is not a claim that every listed direction is
equally important, novel, or feasible. The purpose is to make the assumptions, evidence, and next
actions explicit enough that another person or AI can continue the work without reconstructing the
whole literature search.

## Coverage boundary

This is a curated, decision-oriented map of laptop-feasible **technical** AI-safety research, not a
systematic review or a map of all AI safety. It is strongest on agent control, monitoring, evaluator
integrity, prompt injection, automated auditing, and safety-case methods.

It intentionally undercovers frontier misuse and capability evaluations (including cyber, biology,
autonomy, and manipulation), broad mechanistic interpretability, training-time alignment, the full
scheming and deceptive-alignment literature, multi-agent systems, human and organizational factors,
governance, standards, AI welfare, privacy, fairness, and wider societal impacts. Some of these
omissions are promising areas for a future volume; they are not evidence that the areas are
unimportant.

The source library mixes preprints, lab reports, community discussions, software, and mutable
funding pages. Evidence types are labeled. Verify funding status, repository access, and very recent
claims at their primary sources before acting.

## How to use this guide

1. Read the landscape page for a cluster before choosing an experiment.
2. Pick an experiment whose feasibility tier matches the available hardware and API budget.
3. Copy `experiments/TEMPLATE.md` into a new experiment directory.
4. Do a novelty check against the linked papers, repositories, and recent community discussions.
5. Freeze a discovery protocol and a separate confirmatory protocol.
6. Run the smallest version capable of invalidating the idea.
7. Publish nulls, exclusions, utility costs, and ambiguous cases alongside positive results.

The guide separates three kinds of statements:

- **Established:** supported by a primary paper, released evaluation, or documented deployment.
- **Open:** a stated research gap, failed generalization, unresolved disagreement, or missing
  replication.
- **Prediction:** this repository's forecast about where work is likely to move. Predictions are
  collected in `future_directions.md` and must not be cited as current results.

Source labels used throughout:

- **[P]** primary paper, official lab report, or official documentation;
- **[C]** community synthesis or research note, usually LessWrong/Alignment Forum;
- **[S]** software, dataset, or benchmark repository;
- **[F]** funder, fellowship, or mentor priority signal.

Community posts are useful for finding live disagreements and unfinished work, but they are not a
substitute for the underlying paper, data, or code.

## Hardware feasibility tiers

| Tier | What it means on this machine | Typical work |
|---|---|---|
| **L0** | CPU-only, no paid API, minutes to hours | simulations, statistics, trace analysis, rubric work |
| **L1** | local 3–8B quantized model, hours | smoke tests, classifiers, small behavioral replications |
| **L2** | local 12–14B quantized model or modest APIs | small agent studies, monitor comparisons, auditing |
| **L3** | laptop orchestrates APIs or rented GPU compute | frontier-agent replication, many rollouts, fine-tuning |
| **Out of scope** | not credible on a 24 GB laptop alone | training frontier models, 70B activation studies, large RL |

For local inference, keep model serving on macOS so it can use Metal/MLX. Linux VMs do not provide
normal access to the Apple GPU. Use Docker `sbx` as the outer host boundary and inner Docker
containers for the agent's task environment and scorer, not for local model acceleration. Docker
Desktop is an optional compatibility fallback.

Practical expectations:

- 3–8B models at 4-bit are comfortable.
- 12–14B models at 4-bit are usually workable if context and concurrency are controlled.
- 20–32B models may fit only narrowly and can leave too little memory for macOS, Docker, long
  contexts, and activation caches. Treat them as optional smoke tests, not a dependable baseline.
- Activation capture can use several times the model's weight memory. Start with 1–4B models and a
  few layers or token positions.
- Frontier coding-agent results generally require hosted models because local small models often
  fail the main task before the safety condition becomes meaningful.

## Research map

### Engineering-heavy

These projects are mainly evaluation engineering, agent instrumentation, controlled environments,
monitoring, security boundaries, or empirical ML:

1. [AI control and deployment monitoring](landscape/agent_control.md)
2. [Reward hacking and evaluator integrity](landscape/reward_evaluator_integrity.md)
3. [Agent security and prompt injection](landscape/agent_security.md)
4. [Chain-of-thought and activation monitorability](landscape/monitorability_interpretability.md)
5. [Scalable oversight and automated auditing](landscape/oversight_auditing.md)
6. [Engineering experiment portfolio](experiments/engineering.md)

### Theory-heavy and hybrid

These projects primarily use formal models, simulation, statistics, causal reasoning, protocol
analysis, or safety-case decomposition. Every proposed project still has a concrete artifact or toy
experiment:

1. [Theory, safety cases, and evaluation epistemology](landscape/theory_safety_cases.md)
2. [Theory-heavy experiment portfolio](experiments/theory.md)

### Cross-cutting resources

- [Experiment handoff template](experiments/TEMPLATE.md)
- [Independent research-idea backlog](ideas.md)
- [External signal scan and revised priorities](external_signal_scan.md)
- [Future-direction forecasts](future_directions.md)
- [Open-source ecosystem](../resources/github_ecosystem.md)
- [Grouped source index](../resources/source_index.md)
- [Docker `sbx` installation and sandbox design](../docs/docker_setup.md)
- [Funding map](funding.md)
- [MATS preparation](mats_strategy.md)

## Current best starting portfolio

The best first experiment depends on whether the goal is an original result, infrastructure
experience, or rapid field orientation.

| Goal | Recommended start | Why |
|---|---|---|
| Fastest useful engineering artifact | E13 verifier mutation coverage | fully local; evaluator-integrity tool in days |
| Original behavioral result | E1 denial-policy adaptation | deployment relevance; a narrow gap beyond CircumEval |
| Fastest credible replication | E3 observation-scope ablation | released traces can validate analysis before new sampling |
| Security engineering | E6 provenance-aware action authorization | dynamic prompt injection remains unresolved |
| Local interpretability | E11 activation-probe shift test | feasible on a small open model; strong negative results count |
| Theory/statistics | T7 oversight-budget allocation | a complete simulator can run CPU-only and inform control evals |
| Safety-case work | T2 correlated evidence aggregation | important unresolved failure mode with clear simulation outputs |

Do not launch several projects simultaneously. A useful resource is built from finished, well-linked
work, not a growing collection of half-tested ideas.

## Claims this guide does not make

- Performance on toy tasks estimates real-world failure prevalence.
- A local 7B model is a faithful substitute for a frontier coding agent.
- A monitor's AUROC alone establishes an acceptable deployment policy.
- Visible chain of thought is a faithful transcript of internal computation.
- Docker containers are a sufficient boundary for genuinely dangerous capability evaluations.
- A current MATS stream or funder priority will remain unchanged in the next round.

Recheck dates, model availability, repository licenses, and application status before relying on
them. This snapshot will age quickly.
