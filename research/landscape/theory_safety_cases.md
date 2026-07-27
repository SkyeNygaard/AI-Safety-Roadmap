# Theory, safety cases, and evaluation epistemology

**Landscape snapshot:** 2026-07-27  
**Primary mode:** theory-heavy and hybrid

## Why this category exists

Empirical evaluation answers questions about specific models, tasks, prompts, and protocols. A
deployment decision requires an argument about how that evidence transfers to a different, larger,
partly unobserved system. Theory-heavy safety work makes those assumptions visible and studies when
the inference is valid.

The useful target for a solo researcher is rarely “solve alignment in the abstract.” It is a small
formalization, impossibility result, simulator, causal model, or safety-case fragment that connects
to a decision an empirical team actually faces.

## Current strands

### Safety cases

A safety case is a structured claim-argument-evidence graph supporting a deployment or development
decision. For scheming risk, common top-level arguments are:

- the model is unable to scheme;
- the model cannot cause unacceptable harm even if it schemes;
- control measures prevent unacceptable harm;
- the training process makes scheming sufficiently unlikely.

Each claim depends on assumptions about evaluation awareness, sandbagging, deployment similarity,
monitor integrity, human audit accuracy, and continued operation over time.

[P/C: safety cases for scheming](https://www.alignmentforum.org/posts/FXoEFdTq5uL8NPDGe/toward-safety-cases-for-ai-scheming-1) ·
[P/C: AISI alignment agenda](https://www.alignmentforum.org/s/NdovveRcyfxgMoujf/p/tbnw7LbNApvxNLAg8)

### Control theory and adversarial games

Control evaluations can be represented as sequential games among an agent, monitor, auditor, and
environment. Important theoretical choices include:

- attacker knowledge and memory;
- start/stop attack selection;
- audit and deferral budgets;
- correlations between monitor scores;
- delayed harmful effects;
- repeated opportunities and horizon;
- model and environment uncertainty.

Small Monte Carlo models can reveal when a protocol's apparent safety comes from unrealistic attack
rates or independence assumptions.

### Corrigibility and intervention

Corrigibility tries to describe agents that allow operators to correct, interrupt, or change their
goals without resisting the intervention. Recent formal work proposes guarantees in simplified
settings and connects corrigibility to reward tampering and subagent creation. The gap between a
formal toy agent and a learned language-model agent remains enormous.

[C/P: formal corrigibility guarantees](https://www.alignmentforum.org/posts/M5owRcacptnkxwD2u/from-barriers-to-alignment-to-the-first-formal-corrigibility-1) ·
[C/P: corrigible and useful goals](https://www.alignmentforum.org/posts/HLns982j8iTn7d2km/defining-corrigible-and-useful-goals)

### Reward learning and Goodhart problems

Reward learning studies how an agent should infer and act under uncertainty about human preferences
or evaluation. The relevant theoretical questions include misspecification, corruption of the
feedback channel, strategic manipulation of the evaluator, and guarantees under distribution shift.

[C: theoretical reward-learning agenda](https://www.alignmentforum.org/posts/pJ3mDD7LfEwp3s5vG/the-theoretical-reward-learning-research-agenda-introduction)

### Evidence aggregation and automated research

Automated alignment research may produce many outputs that share models, prompts, training data,
tools, and assumptions. Treating them as independent can create unjustified confidence. Current work
argues that systematic error and correlated evidence are central failure modes even when no agent is
deliberately sabotaging the research.

[P/C: Automated Alignment Is Harder Than You Think](https://www.lesswrong.com/posts/gpuYFbMNH8PJXpmny/automated-alignment-is-harder-than-you-think-1)

### Formal understanding of neural-network outputs

ARC's recent agenda focuses on methods that can outperform naive sampling when trying to understand
the distribution of a neural network's outputs. This is more concrete than a general demand for
transparency, but still theory-heavy and specialized.

[C: ARC competing with sampling](https://www.alignmentforum.org/posts/XdQd9gELHakd5pzJA/arc-progress-update-competing-with-sampling) ·
[C: June 2026 agenda update](https://www.alignmentforum.org/posts/M2tD23bvQLBqsEpqu/a-mike-s-eye-view-of-arc-s-research)

## Where things stand in July 2026

### Relatively solid

- A safety claim needs explicit deployment assumptions and cannot be read directly from one
  benchmark score.
- Strategic attack selection and repeated opportunities can change control risk substantially.
- Independent-looking evidence from shared models and pipelines may be strongly correlated.
- Safety and usefulness must be treated jointly; a system that stops all work is not an adequate
  control solution.
- Formal guarantees in simplified models are valuable only when the abstraction-to-deployment link
  is separately defended.
- Rare-event measurement requires methods and uncertainty reporting beyond ordinary benchmark
  averages.

### Genuinely unsettled

- How to aggregate heterogeneous, dependent evidence into an overall safety assessment.
- Which control-evaluation properties transfer across environments and model capability levels.
- Whether useful, robust corrigibility concepts can be identified in learned agents.
- How to define “emergent misalignment” and separate it from domain transfer, incoherence, or judge
  artifacts.
- Whether debate or other oversight games converge to truth under realistic information,
  persuasion, and capability asymmetries.
- How to reason about a monitor and agent that update in response to one another.
- Which safety-case claims remain meaningful under fast model and infrastructure change.

## What a solo theory project should produce

At least one of:

- a precise definition with counterexamples to nearby definitions;
- a theorem or impossibility result under stated assumptions;
- a small simulator with reproducible parameter sweeps;
- a causal graph connecting an empirical measurement to a deployment claim;
- a quantitative sensitivity analysis showing which unknowns dominate;
- a machine-checkable proof for a toy model;
- a benchmark rubric that distinguishes constructs previously collapsed together.

It should also contain an “abstraction debt” section: which properties of real language-model agents
the formal model intentionally omits.

## Strong laptop-scale directions

- Sequential audit-budget allocation under strategic attack timing.
- Correlated-evidence aggregation for safety cases.
- Formal provenance and delegated-authority policies for tool agents.
- Corrigibility and shutdown behavior in partially observed toy MDPs.
- Construct-validity analysis for emergent-misalignment evaluations.
- Causal models of protocol transfer between task environments.
- Debate/consultancy simulations under judge bias and correlated debaters.
- Rare-failure estimation with importance sampling or model interpolation on small open models.

Detailed cards are in `research/experiments/theory.md`.

## Common failure modes

- Choosing assumptions solely because they make a proof easy.
- Relabeling a toy guarantee as a proposal for frontier deployment.
- Writing verbal philosophy without counterexamples, a model, or a decision link.
- Optimizing a proxy such as elegance or generality instead of resolving a safety-case uncertainty.
- Ignoring adversarial adaptation.
- Treating evidence sources or repeated samples as independent.
- Using an LLM-generated proof without checking every step or formalizing the load-bearing claim.

## Orientation sources

- [UK AISI Alignment Team agenda](https://www.alignmentforum.org/s/NdovveRcyfxgMoujf/p/tbnw7LbNApvxNLAg8)
- [Toward Safety Cases for AI Scheming](https://www.alignmentforum.org/posts/FXoEFdTq5uL8NPDGe/toward-safety-cases-for-ai-scheming-1)
- [GDM AI Control Roadmap](https://www.alignmentforum.org/posts/hEtkyKGoPpFeWnKkX/gdm-ai-control-roadmap)
- [Automated Alignment Is Harder Than You Think](https://www.lesswrong.com/posts/gpuYFbMNH8PJXpmny/automated-alignment-is-harder-than-you-think-1)
- [Attack Selection in Agentic Control Evals](https://www.lesswrong.com/posts/WuKDzJxtiqcA9ZZRH/attack-selection-in-agentic-ai-control-evals-can-decrease)
- [Predicting Rare LLM Failures with Fewer Rollouts](https://www.lesswrong.com/posts/CempXdo6cx5yseRLt/predicting-rare-llm-failures-with-30x-fewer-rollouts)
- [ARC: Competing with Sampling](https://www.alignmentforum.org/posts/XdQd9gELHakd5pzJA/arc-progress-update-competing-with-sampling)
- [Formal Corrigibility Guarantees](https://www.alignmentforum.org/posts/M5owRcacptnkxwD2u/from-barriers-to-alignment-to-the-first-formal-corrigibility-1)
