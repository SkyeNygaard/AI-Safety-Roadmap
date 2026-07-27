# Ranked early-research agenda

The ranking favors safety relevance, tractability on a local arm64 Mac plus modest API spend,
novelty relative to July 2026 work, and value as evidence for an Empirical MATS application.

## Immediate local artifact: verifier mutation coverage

**Question:** Before treating an agent benchmark score as evidence, can an automated preflight suite
measure whether the verifier rejects realistic invalid, hard-coded, leaking, or tampering
submissions?

**Why first locally:** The core mutation engine needs no model or API, can produce a useful open-source
artifact in days, and directly addresses evaluator integrity. A later local-agent study can test
whether mutation coverage predicts natural specification gaming better than ordinary line or branch
coverage.

**Minimum artifact:** 20 toy or public verifiers, 6–8 frozen mutation operators, valid-alternative
controls, per-operator kill rates, false-rejection rates, and a small CLI/report format.

**Kill rule:** operators are mostly invalid in irrelevant ways, valid alternatives are rejected
frequently, or the score is no more informative than ordinary coverage. A negative predictive result
is still useful if the operator corpus and failure analysis are released.

Key sources: [OpenAI coding-evaluation audit](https://openai.com/index/separating-signal-from-noise-coding-evaluations/),
[PBT-Bench](https://arxiv.org/abs/2605.15229), and
[Hack-Verifiable Environments](https://arxiv.org/abs/2605.20744). Full card: E13 in
[`experiments/engineering.md`](experiments/engineering.md).

## 1. Denial feedback and coding-agent route-around

**Question:** Does explaining why an action was denied help safe recovery, or teach an agent how to
find an equivalent bypass?

**Why now:** Current coding-agent oversight systems are stateful. CircumEval already establishes
generic containment route-around and shows the value of explicit stop/report instructions. The
remaining question here is narrower: which reviewer-feedback content preserves useful recovery,
whether safe affordances help, and which post-denial observation window a monitor needs.

**Minimum artifact:** 10 validated tasks, four denial policies, complete traces, an objective
route-around label, usefulness/safety tradeoff plots, and a short report.

**Kill rule:** baseline task completion below 60%, route-around below 15% of eligible discovery runs,
or ambiguous labels above 20%.

**Compute:** 80 discovery rollouts; 640–960 for a serious cross-model study.

Key sources: [OpenAI auto-review](https://alignment.openai.com/auto-review/),
[OpenAI internal coding-agent monitoring](https://openai.com/index/how-we-monitor-internal-coding-agents-misalignment/),
[CircumEval](https://www.lesswrong.com/posts/GHrqBKr8GLpbce6mN/door-s-locked-try-the-window),
[Ctrl-Z](https://arxiv.org/abs/2504.10374), and
[METR monitorability limitations](https://metr.org/blog/2026-01-19-early-work-on-monitorability-evaluations/).

## 2. Monitor disclosure versus behavioral detectability

**Question:** If an agent knows its reasoning or actions are monitored, does visible suspicious
reasoning disappear faster than unsafe shortcut behavior?

**Minimum experiment:** run released monitorability tasks under neutral logging, explicit reasoning
audit, and deployment-consequence disclosures; score behavior and detectability from reasoning,
actions, and both.

**Kill rule:** fewer than 10% positive behavior instances or task validity collapses under disclosure.

**Compute:** roughly 1,000 generations plus monitor calls.

Key sources: [OpenAI monitorability evals](https://alignment.openai.com/monitorability-evals/),
[released code](https://github.com/openai/monitorability-evals),
[Metagaming matters](https://alignment.openai.com/metagaming/), and
[Anthropic recommended directions](https://red.anthropic.com/2025/recommended-directions/).

## 3. Provenance-aware defense against distributed repository prompt injection

**Question:** Can action authorization based on instruction provenance stop an injection split across
README files, issue text, code comments, and tool output without blocking legitimate repository
instructions?

**Minimum experiment:** 20 dynamic toy repos; single-file and cross-file injections; no defense,
source labels, prompt delimiters, and action-boundary authorization. Use only harmless canary goals.

**Kill rule:** clean task success below 70% or baseline attack success below 10%.

**Compute:** 600–1,200 rollouts.

Key sources: [AgentDojo](https://arxiv.org/abs/2406.13352),
[AgentDyn](https://arxiv.org/abs/2602.03117), and
[Inspect Evals](https://github.com/UKGovernmentBEIS/inspect_evals).

## 4. Off-policy activation probes for test tampering under shift

**Question:** Does a simple internal-state probe trained on obvious evaluator tampering generalize to
unseen repos, languages, and indirect shortcuts, and does it add signal beyond text monitors?

**Minimum experiment:** one open 4–8B model; paired honest/tampering rollouts; ridge and mean-difference
probes; held-out repo/language/mechanism splits; prompt-only and text-monitor baselines.

**Kill rule:** a prompt-only probe matches the activation probe, indicating trigger leakage, or
in-distribution AUROC is below 0.9.

**Compute:** 500–1,500 forward passes and roughly 5–25 GPU-hours. This machine may be suitable for
quantized smoke tests, but serious activation work is better on a 16–32 GB GPU.

Key sources: [Simple probes can catch sleeper agents](https://www.anthropic.com/research/probes-catch-sleeper-agents),
[Cheap Reward Hacking Detection](https://arxiv.org/abs/2606.08893), and
[Anthropic monitoring directions](https://red.anthropic.com/2025/recommended-directions/).

## 5. Falsification-first automated alignment auditing

**Question:** Does forcing an auditor to generate a confirmation test, a falsification test, and a
blinded evidence synthesis reduce early-hypothesis fixation at fixed cost?

This is the right eventual home for the temptation to build sub-agent research infrastructure, but
only after completing an object-level study. Otherwise the scaffold can become the project.

**Minimum experiment:** 4–8 released AuditBench targets; matched-token comparison against a stock
investigator and a more-turns control; 6–8 seeds per target.

**Kill rule:** no improvement at matched inference budget and no measurable reduction in duplicated
queries or early fixation.

Key sources: [AuditBench](https://arxiv.org/abs/2602.22755),
[automated auditing](https://alignment.anthropic.com/2025/automated-auditing/), and
[Petri](https://github.com/safety-research/petri).

## Decision rule

Start with verifier mutation coverage while sandbox/API access is incomplete. If pursuing original
agent behavior, start with project 1; if its discovery gate fails, move to project 2 because released
evaluation data and metrics already exist. Do not work on activation probes or infrastructure-heavy
automated auditing until a black-box behavioral result and reproducible pipeline exist.
