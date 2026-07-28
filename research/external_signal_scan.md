# External signal scan: what other researchers and funders are saying

**Scanned:** 2026-07-27  
**Coverage:** targeted outside-view scan, not a systematic review  
**Cutoff:** sources available by the end of 2026-07-27

This file was written only after the independent
[`research/ideas.md`](ideas.md) backlog had been fixed at 57 ideas. After a whitespace-only cleanup,
the frozen content snapshot has SHA-256:

```text
520be2f5a1199ba5936de531e3b1d6a3056c5c053a905ee95eeecd41417be50e
```

That ordering matters. This page records convergence, collisions, disagreements, and rank changes;
it does not retroactively turn the independent ideas into claims of novelty.

[`funding.md`](funding.md) remains the sole source of truth for open/closed status, amounts, and
deadlines. This page records durable research signals only.

## Evidence labels

- **Official priority:** a first-party funder, lab, institute, program, or mentor agenda. It tells us
  what the author wants, not whether a proposal will be funded.
- **Primary result:** a paper, official technical report, or released benchmark. Many 2026 sources
  are preprints and have not received peer review.
- **Community signal:** a LessWrong or Alignment Forum argument, synthesis, or research note. It is
  useful evidence of live debate, not empirical ground truth.
- **Inference:** this repository's synthesis. Treat it as a forecast to test.

## Executive take

The independent backlog is directionally well aligned with the current field, but several generic
project shapes are already crowded. The useful frontier is less “build another benchmark” and more:

1. **Make control work under deployment dynamics.** Stateful histories, selective attacks,
   parallelism, audit latency, recovery, equivalent retries, rollback, and operational telemetry
   faults are now central. [AISI's practical control analysis](https://arxiv.org/abs/2512.22154),
   [AISI's Control Red Team](https://www.aisi.gov.uk/blog/how-our-new-control-red-team-is-stress-testing-frontier-monitors),
   and [OpenAI's long-horizon deployment report](https://openai.com/index/safety-alignment-long-horizon-models/)
   all point in this direction.
2. **Treat multi-agent architecture as a security variable, but do not repeat the first sweep.**
   Roles, topology, and memory already produce large, inconsistent security changes in
   [Architecture Matters for Multi-Agent Security](https://www.lesswrong.com/posts/vY2KM97v9iAmhgTuz/architecture-matters-for-multi-agent-security).
   The next useful work needs a mechanism, enforceable invariant, real protocol, or population-level
   decision.
3. **Measure dependence and missing evidence, not only accuracy.** Shared model families, adaptive
   test selection, selectively labeled traces, evaluator lineage, and common AI-assistant errors can
   make apparently independent evidence misleading.
   [AISI's automated-alignment analysis](https://www.aisi.gov.uk/research/automated-alignment-is-harder-than-you-think)
   explicitly highlights correlated errors from shared weights, data, and training.
4. **Model-organism validity is now a bottleneck.** AuditBench makes auditing empirically tractable,
   but current organisms can be brittle or behaviorally degraded. The interesting question is not
   “can a probe detect a toy backdoor?” but whether evidence transfers across implantation
   mechanisms, triggers, contexts, and naturalness checks.
5. **Automated safety research creates an oversight problem of its own.** Anthropic reports strong
   results from parallel automated alignment researchers on a narrow task, while current community
   agendas emphasize human taste, review bandwidth, research sabotage, and common-mode error.
6. **Funding signals are unusually concrete.** The strongest signals are multi-agent testbeds and
   trust infrastructure; production-grade control and monitor red-teaming; model organisms and
   white-box monitors; evaluation science; privacy-aware post-deployment monitoring; and
   mechanistic estimation. A generic “AI alignment benchmark” is not a strong pitch.

## Outside-view revised shortlist

This is the ranking *after* the external scan. It does not edit the independent ranking in
[`ideas.md`](ideas.md).

| Rank | Project program | Why it moved | Necessary novelty wedge |
|---:|---|---|---|
| 1 | [I47 control-plane chaos](ideas.md#i47-control-plane-chaos-benchmark) + [I14 observability profiling](ideas.md#i14-monitor-boundary-completeness-profiler) | deployed monitors now exist, but published work says much more about semantic attacks than silent telemetry corruption | show that realistic faults change a control decision after ordinary validation |
| 2 | [I02 longitudinal control debt](ideas.md#i02-longitudinal-control-debt) + [I13 effect-equivalent retries](ideas.md#i13-denial-equivalence-detector) + [I53 revocation](ideas.md#i53-revocation-complete-authorization-for-delayed-effects) | long-horizon reports describe decomposed retries, trajectory-level failures, intervention, and rollback | match current-state observables so history, lingering authority, or delayed effects are causal |
| 3 | [I04 shared-model-family error](ideas.md#i04-shared-model-family-error) + [I10 audit allocation](ideas.md#i10-correlation-aware-audit-allocation) | common-mode error is an explicit AISI concern; same-family judge bias already has empirical support | estimate actor–monitor–judge–auditor co-failure, not another generator–judge preference test |
| 4 | [I09 differential diagnosis](ideas.md#i09-differential-diagnosis-of-failures) + [I51 decision sabotage](ideas.md#i51-decision-sabotage-environments) | Gram finds apparent sabotage highly sensitive to realism and nudges; the GDM MATS stream asks for causes and decision-sabotage environments | matched outcomes with known mechanisms and an objective downstream-decision loss |
| 5 | [I06/I25 cross-implantation causal audit](ideas.md#i06-backdoor-detection-under-mechanism-shift) | AuditBench supplies 56 organisms and multiple implantation methods; current organisms have known naturalness problems | reuse released organisms, hold out implantation mechanism, and test causal validity rather than train one more toy backdoor |
| 6 | [I17 least privilege versus monitor quality](ideas.md#i17-least-privilege-versus-monitor-intelligence) + [I49 transactional execution](ideas.md#i49-transactional-tool-execution) | official deployment practice emphasizes boundaries, credentials, intervention, and rollback | compare enforceable architecture with semantic detection at matched utility and engineering cost |
| 7 | [I19/I20/I50 human audit operations](ideas.md#i50-audit-queue-flooding) | human attention is a recognized bottleneck, and the GDM MATS stream explicitly names “borderline suspicious” behavior | test adversarial queue load, reserved budgets, and review packets together; do not run an unpowered UI preference study |
| 8 | [I55 selective-label bounds](ideas.md#i55-selective-label-bounds-for-safety-evaluations) | adaptive auditing now has anytime-valid methods, but missing-not-at-random ground truth remains undercovered | derive minimum random-audit rates and useful partial-identification bounds |
| 9 | [I26 incident-to-benchmark](ideas.md#i26-incident-to-benchmark-compiler) + [I46 privacy-aware logs](ideas.md#i46-privacy-preserving-audit-logs) | labs now describe incident-derived evaluation loops and privacy-sensitive session monitoring | one sanitized incident analogue with measured mechanism retention, not a general schema |
| 10 | [I05/I29/I40 real-protocol reputation and commitment](ideas.md#i05-sybil-resistant-reputation-benchmark) | identity, reputation, and commitment have a direct funding signal, but real ERC-8004 data already shows extensive Sybil behavior | attack and improve a deployed protocol or verifiable interaction rule; a generic simulator is insufficient |
| 11 | [I12/I35/I45 population oversight](ideas.md#i12-population-level-oversight-sandbox) | population-level monitoring is a direct multi-agent call priority | robust decisions across graph uncertainty, rewiring, and common shocks; avoid claiming a synthetic population is realistic |
| 12 | [I56 hybrid white-box estimation](ideas.md#i56-unbiased-analyticalsampling-white-box-estimators) + [I43 diagnostics](ideas.md#i43-white-box-estimator-selector-and-counterexample-finder) | this is a rare funded, CPU-friendly theory niche with an objective metric | equal-FLOP unbiased residual correction plus held-out failure diagnostics |

### Best one-person sequence

1. **One-week artifact:** I47 on frozen synthetic/released traces.
2. **Four-week result:** add I14 and test whether the fault causes a silent control-decision change.
3. **Scale path:** connect the same runner to a public ControlArena or MonitoringBench setting.
4. **Application story:** “I found and characterized a deployment-relevant failure in an existing
   safety method,” not “I built a broad control platform.”

The best alternative empirical sequence is I02 → I13 → I53. The best theory/statistics sequence is
I55, or I56 if actively participating in WhestBench.

## Convergence and collisions

### Control and monitoring

| Backlog idea | Outside signal | Interpretation |
|---|---|---|
| **I01 safeguard composition** | [Combining control protocols](https://www.lesswrong.com/posts/BsNF64ELiwJeoCJSD/should-we-combine-protocols-for-ai-control-research) already reports improved safety–usefulness routing under attack selection | **Keep, narrow.** Study negative interactions under latency, state, or recovery—not generic protocol routing. |
| **I02/I13/I50 state and adaptive attacks** | [Attack Selection](https://arxiv.org/abs/2606.06529) reports 20–28 percentage-point safety reductions from start/stop policies; the [GDM MATS stream](https://www.matsprogram.org/stream/lindner) explicitly mentions borderline-suspicious behavior | **Strong convergence.** Equivalent retries, accumulated history, and audit flooding remain sharper than another start/stop replication. |
| **I15/I49/I53 delay, rollback, revocation** | [Practical Challenges of Control Monitoring](https://arxiv.org/abs/2512.22154) identifies oversight, latency, and recovery; [OpenAI's long-horizon report](https://openai.com/index/safety-alignment-long-horizon-models/) emphasizes intervention and rollback | **Promote.** Make the lingering-effect or incomplete-revocation mechanism executable. |
| **I24/I42 observation-channel value** | [OpenAI monitorability evals](https://openai.com/index/evaluating-chain-of-thought-monitorability/) span intervention, process, and outcome properties across 24 environments | **Crowded generically.** Add cost, dependence, context shift, or action-only fallback. |
| **I47 control-plane chaos** | production reports discuss latency and logs, but the scan found no comparable public benchmark for dropped, reordered, stale, or corrupted control telemetry | **Promote.** This is the cleanest underexplored engineering wedge. |
| **I48 tamper-evident recorder** | [Codex deployment controls](https://openai.com/index/running-codex-safely/) and AISI emphasize audit trails, but evidence tampering is not yet a strong standalone research result | **Supporting artifact.** Keep only if tampering changes a decision or blocks incident reconstruction. |

### Evaluator integrity and model organisms

| Backlog idea | Outside signal | Interpretation |
|---|---|---|
| **I06/I25 model-organism validity** | [AuditBench](https://arxiv.org/abs/2602.22755) already supplies 56 models and 14 hidden behaviors; [Three types of model organism](https://www.lesswrong.com/posts/NZDpqhyqpQcrkJx55/three-types-of-model-organism) clarifies different purposes; [Fried model organisms](https://www.lesswrong.com/posts/WmEcgcstzYCcMpc7z/your-model-organisms-might-be-fried) finds behavioral degradation | **Merge and promote.** Use existing organisms to test cross-mechanism causal evidence and naturalness. |
| **I09/I51 failure diagnosis and decision sabotage** | [Gram](https://arxiv.org/abs/2605.30322) finds low apparent sabotage rates that approach zero as realism rises and nudges disappear; GDM MATS explicitly requests decision-sabotage environments | **Promote carefully.** The result must distinguish mechanisms and control elicitation artifacts. |
| **I21 verifier triage** | [Terminal Wrench](https://arxiv.org/abs/2606.08960) audits 1,968 tasks and releases 323 hackable environments plus iterative hacker–fixer hardening | **Deprioritize standalone.** Only mutation-specific transfer or pre-test triage beyond this baseline is new enough. |
| **I23 judge disagreement** | current evaluation guidance already calls for mixed rule/model/human judging; motivated mislabeling is now an explicit agentic failure mode | **Narrow.** Study consequence-sensitive causal shifts, not a descriptive disagreement atlas. |
| **I36/I38/I54 adaptive inference** | [Adaptive Auditing with Anytime-Valid Guarantees](https://arxiv.org/abs/2605.07002) already supplies e-process/SAVI methods | **Do not reimplement.** Extend the method to a concrete control campaign or selective labels; otherwise cite and use it. |
| **I55 selective labels** | none of the strongest adaptive-auditing results resolves missing-not-at-random labels caused by monitor-triggered review | **Promote.** This is the clean statistical gap left after the collision. |
| **I57 benchmark half-life** | MonitoringBench is explicitly refreshable, and evaluation-maintenance work is growing | **Keep as a lifecycle component.** Weak as a standalone abstract calculator. |

### Agent security, memory, and authorization

| Backlog idea | Outside signal | Interpretation |
|---|---|---|
| **I11/I17 authorization and least privilege** | [Running Codex safely](https://openai.com/index/running-codex-safely/) treats sandboxing, approval, network policy, identity, credentials, rules, and telemetry as one control stack | **Promote decision comparisons.** Test whether stronger boundaries outperform a smarter monitor at matched utility. |
| **I14/I30 harness boundaries** | [HarnessAudit](https://arxiv.org/abs/2605.14271) already covers 210 single-/multi-agent tasks and finds violations accumulate with trajectory length, especially resource access and inter-agent information transfer | **Narrow.** I30 survives only as locally authorized steps composing into a globally unauthorized effect. |
| **I32/I52 persistent memory** | [Bad Memory](https://arxiv.org/abs/2607.14611) and MPBench establish persistent and multi-session memory attacks | **Merge and narrow.** Test whether source/trust/expiry metadata survives summarization, embeddings, retrieval, and propagation. |
| **I16/I39/I53 formal action security** | ARIA signals formal security and contracts, while practical control work emphasizes temporal recovery | **One program, not three platforms.** A revocation counterexample or small checked theorem plus a runnable testbed is credible. |

### Multi-agent systems

| Backlog idea | Outside signal | Interpretation |
|---|---|---|
| **I05 reputation** | [Can Trustless Agents Be Trusted?](https://arxiv.org/abs/2606.26028) finds current ERC-8004 reputation cheap to manipulate and large fractions of reviewers Sybil-coordinated | **Ground in reality.** Attack or amend ERC-8004-style verifiable interactions; do not make a context-free simulator. |
| **I12/I35/I45 population oversight** | the [DeepMind-led funding call](https://deepmind.google/blog/investing-in-multi-agent-ai-safety-research/) directly requests population-level monitoring and control; [Distributional AGI Safety](https://arxiv.org/abs/2512.16856) motivates sandbox economies | **High funding fit, team-scale validation.** A laptop pilot should establish a robust counterexample, not claim external validity. |
| **I30/I32/I33 roles, memory, topology** | [Architecture Matters](https://www.lesswrong.com/posts/vY2KM97v9iAmhgTuz/architecture-matters-for-multi-agent-security) already varies all three across six models and three benchmark adaptations, finding no universally safe architecture | **Generic versions are saturated.** Preserve only authority invariants, contamination mechanisms, or robust decisions under topology uncertainty. |
| **I29/I40 commitments** | funders explicitly ask for commitment infrastructure; the literature is richer in conceptual mechanisms than tested LLM-agent protocols | **Keep.** Use executable commitments, delegation, revocation, and a strategic counterexample—not cheap-talk roleplay. |

### AI-assisted research and safety cases

| Backlog idea | Outside signal | Interpretation |
|---|---|---|
| **I03/I28/I44 evidence dependence** | [Automated Alignment Researchers](https://www.anthropic.com/research/automated-alignment-researchers) reports substantial narrow-task gains; AISI warns shared weights/data/training can create correlated, hard-to-detect errors | **Merge and promote.** A dependency manifest is most useful when it catches a seeded shared error in a real mini-replication. |
| **I19/I20 human review** | [Human-Guided Agentic Research](https://www.lesswrong.com/posts/8KrTuCAzL2fdYHNrv/human-guided-agentic-research-a-research-agenda) argues that human attention, taste, and guidance are becoming bottlenecks; [Anthropic autonomy data](https://www.anthropic.com/research/measuring-agent-autonomy) shows users move from per-action approval toward intervention | **Promote the operations question.** Queue policy and causal review packets matter more than aesthetic interface preference. |
| **I03/I36 safety-case machinery** | [External review of DeepMind's scheming case](https://arxiv.org/abs/2604.21964) found scope and decision-applicability problems; community reviewers disagree about whether safety cases improve decisions or create false assurance | **Evidence or defeater first.** Avoid a prose-only safety-case template. |

One especially strong community update is
[The Case for Model Forensics](https://www.lesswrong.com/posts/LCGcD28rSMkMTMvBK/the-case-for-model-forensics):
the authors argue, using six paper case studies, that a concerning action does not by itself
distinguish confusion, capability failure, heuristics, reward seeking, or intentional subversion.
That is unusually close to I09's matched-outcome/different-known-cause design and is a reason to keep
I09 near the top rather than build another generic “scheming detector.”

## What to promote, merge, and pause

### Promote as a standalone laptop study

- **I47** — control-plane fault injection with silent-decision-change ground truth.
- **I02 + I13** — stateful denial history and effect-equivalent retry detection.
- **I04 + I10** — measured actor/monitor/judge/auditor dependence followed by audit allocation.
- **I09** — mechanism-matched failure diagnosis with Gram-style realism controls.
- **I17** — least privilege versus monitor intelligence at matched utility.
- **I50** — adversarial audit-queue flooding beyond ordinary attack selection.
- **I55** — selective-label bounds and minimum random-audit rates.
- **I56 + I43** — hybrid mechanistic estimator with equal-compute diagnostics.

### Build only as part of a real experiment

- **I03 + I28 + I44** — evidence-dependency manifest plus seeded-error replication.
- **I08 + I26 + I46 + I48** — privacy-aware incident trace, but only for one actual
  incident-to-evaluation conversion.
- **I14 + I47** — observability profiler as the preflight for fault injection.
- **I19 + I20** — human review packet and queue policy in one bounded study.
- **I24 + I42** — observation-channel selection inside a concrete monitoring task.
- **I27 + I57** — lifecycle/contamination check inside a maintained benchmark.
- **I41 + I01** — a formal contract only if it predicts an empirical composition failure.

### Team-scale seeds after a counterexample

- **I05 + I29 + I40** — real-protocol identity, reputation, and commitment.
- **I12 + I35 + I45** — population oversight and coalition-aware audit routing.
- **I30** — enforceable team-level authorization across delegation.
- **I31 + I04/I45** — common-mode team failure rather than generic “model diversity.”

### Deprioritize in generic form

- **I05** generic Sybil simulator.
- **I06** one more toy backdoor/probe study.
- **I08** standalone trace standard.
- **I12** generic agent-population sandbox.
- **I14** descriptive observation matrix without a downstream failure.
- **I16** broad proof-carrying-action platform.
- **I21** generic verifier hardening or broken-task detection.
- **I23** generic judge-disagreement map.
- **I27** standalone contamination ledger.
- **I30/I32/I33** generic roles/memory/topology sweeps.
- **I36/I38/I54** reimplementation of adaptive-auditing statistics.
- **I43** selector without a new estimator.
- **I48** cryptographic logging without a demonstrated threat.
- **I51** generic sabotage environment lacking a new decision domain or mechanism.
- **I57** abstract benchmark-decay calculator.

“Deprioritize” does not mean the question is unimportant. It means the project, as worded, is
unlikely to add enough beyond current work for a strong solo artifact.

## Where the field is genuinely disagreeing

### 1. More realistic evaluations versus training-side intervention

Control researchers emphasize realistic environments, stronger red teams, and deployment traces.
[Salient Directions in AI Control](https://www.lesswrong.com/posts/kitaRHhSzphdvqie2/salient-directions-in-ai-control)
argues that environment and main-task design strongly modulate monitorability.

The counterargument is that better realism alone cannot beat evaluation awareness:
[Better evals are not enough](https://www.lesswrong.com/posts/TeLLtMjtcoB9qCoL3/better-evals-are-not-enough-to-combat-eval-awareness)
argues for studying how awareness is acquired during pretraining and post-training.
[Verbalized Eval Awareness Inflates Measured Safety](https://www.lesswrong.com/posts/mDriHK4beN5rq2tAA/verbalized-eval-awareness-inflates-measured-safety)
adds empirical evidence across many benchmarks and models that current measured safety can be
inflated; [LURE](https://www.lesswrong.com/posts/WKuGzrtCnAAArjj2N/lure-alignment-evaluations-to-reduce-evaluation-awareness)
explores live-usage replay as one response.

**Research implication:** every realistic-eval project should state whether it estimates behavior,
elicits a worst case, or tests an intervention. Do not imply that indistinguishability from deployment
has been solved.

### 2. Chain of thought as a load-bearing channel

OpenAI's current suite finds CoT substantially more informative than actions/outputs in many
settings. AISI's [Loss of Oversight](https://www.aisi.gov.uk/research/loss-of-oversight-how-ai-systems-may-become-harder-to-audit-monitor-and-investigate)
calls it a valuable but potentially eroding oversight source and recommends preserving it while
developing action-only and white-box fallbacks.

**Research implication:** compare channels and degradation; do not assume visible reasoning is
faithful or permanently available.

### 3. Whether model organisms support the intended inference

Researchers distinguish worst-case, natural, and constructed organisms because each justifies a
different conclusion. Current critiques show that organisms can lose instruction-following,
coherent preferences, or general capability while still passing standard checks.

**Research implication:** I06/I25 must name the organism type, reference class, held-out mechanism,
and naturalness diagnostics before testing a detector.

### 4. Safety cases as discipline versus safety theater

[A current community synthesis](https://www.lesswrong.com/posts/j5XBfcDxLnFTbe9np/should-the-ai-safety-community-prioritize-safety-cases)
reports disagreement: safety cases can expose assumptions and coordinate evidence, but adequacy
criteria are unsettled and the process can create motivated reasoning or false assurance.

**Research implication:** contribute a falsifier, dependency analysis, or decision rule—not another
attractive argument diagram.

### 5. Automated alignment research as accelerator versus correlated-error amplifier

Anthropic's automated researchers achieved strong results on a narrow scalable-oversight task, with
uneven transfer to held-out domains. AISI argues that optimization pressure, fuzzy evaluation, novel
error modes, and shared model lineage could produce compelling but systematically wrong research.
[Research Sabotage in ML Codebases](https://www.lesswrong.com/posts/LByP4qsF8a4g7Pz3p/research-sabotage-in-ml-codebases)
also finds neither frontier auditors nor assisted humans reliably catch all subtle sabotage.

**Research implication:** I04/I28/I44 address an important bottleneck even without assuming
deliberate scheming.

### 6. Multi-agent infrastructure optimism versus mechanism uncertainty

Official programs are investing in testbeds, identity, reputation, commitment, and population
oversight. Yet current architecture experiments find no topology or memory policy that is safest
across environments, and real reputation infrastructure is already heavily manipulated.

**Research implication:** favor protocol attacks, impossibility boundaries, and robust decisions
over universal leaderboards.

### 7. Whether control itself is unambiguously net positive

[AI Control May Increase Existential Risk](https://www.alignmentforum.org/posts/rZcyemEpBHgb2hqLP/ai-control-may-increase-existential-risk)
is explicitly speculative, but raises a real strategic concern: successful controls could suppress
warning shots or encourage deployment without resolving misalignment. Other control researchers
argue that control is probably net positive and can itself produce legible evidence of attempted
misbehavior.

**Research implication:** every CTRL project should name the deployment decision, show how incidents
remain legible, and explain why the output is more than a reassuring benchmark score.

## What funders and programs are signaling

For current status and deadlines, use [`funding.md`](funding.md).

### Direct official signals

- The [DeepMind/Schmidt/CAIF/ARIA/Google.org call](https://deepmind.google/blog/investing-in-multi-agent-ai-safety-research/)
  names realistic testbeds, science of agent networks, identity/reputation/commitment, and
  population-level oversight/control.
- [ARIA Scaling Trust](https://aria.org.uk/opportunity-spaces/trust-everything-everywhere/scaling-trust/funding)
  emphasizes open coordination infrastructure and a public arena, with a path from empirical
  results toward theory-driven guarantees.
- [Schmidt Sciences' 2026 agenda](https://www.schmidtsciences.org/trustworthy-ai-research-agenda/)
  asks for decision-relevant construct/predictive validity, interventions that affect learning, and
  oversight under capability gaps and multi-agent risk.
- [AISI's research agenda](https://www.aisi.gov.uk/research-agenda) joins realistic control
  environments, safeguards, monitoring, safety cases, scalable oversight, and theory/empirics.
- [AISI's Control Red Team](https://www.aisi.gov.uk/blog/how-our-new-control-red-team-is-stress-testing-frontier-monitors)
  explicitly lists realistic simulated attackers, stronger search, overall safety estimation, and
  monitor misalignment as open problems.
- The [MATS empirical track](https://www.matsprogram.org/tracks/empirical) prioritizes hands-on
  control, monitoring, evaluation, red-teaming, robustness, model organisms, and finished artifacts.
- The [Google DeepMind MATS stream](https://www.matsprogram.org/stream/lindner) goes further:
  distributed attacks, collusion countermeasures, cross-context consistency, monitor subversion,
  borderline-suspicious behavior, training effects on CoT legibility, data-poisoning mitigations,
  and decision-sabotage environments.
- [OpenAI's third-party evaluation playbook](https://openai.com/index/trustworthy-third-party-evaluations-foundations/)
  treats models as components in long, tool-using workflows rather than isolated chatbots.
- [Anthropic's agent-autonomy study](https://www.anthropic.com/research/measuring-agent-autonomy)
  calls for privacy-preserving post-deployment monitoring and human–AI oversight beyond per-action
  approval.
- [ARC's mechanistic-estimation agenda](https://www.alignment.org/blog/mechanistic-estimation-for-wide-random-mlps/)
  and WhestBench support a concrete CPU-scale theory/algorithm path.

### Inference: likely funding directions over the next 6–18 months

1. **Long-horizon control, recovery, and trajectory monitoring.**
2. **Multi-agent trust infrastructure and population oversight**, with more pressure for realistic
   validation and measurable utility.
3. **Real-incident-to-evaluation pipelines** that safely preserve the causal mechanism.
4. **Monitor trust, collusion, and common-mode failure.**
5. **Human audit operations under realistic attention and alert budgets.**
6. **Privacy-preserving session-level observability.**
7. **Safety estimates from adaptive red teaming**, not just collections of found attacks.
8. **Mechanistic low-probability estimation** moving from random toward trained networks.
9. **Trustworthy automation of alignment research**, including ordinary correlated error and
   deliberate sabotage.
10. **Formal agent security tied to working systems**: identity, authority, revocation, commitments,
    and interoperability, rather than abstract formalism alone.

These are forecasts, not announced calls.

## MATS application implications

The current signals favor evidence that the applicant can:

- build and debug an agent/evaluation pipeline;
- design a discriminating experiment with baselines, ablations, and independent ground truth;
- notice confounders such as task realism, elicitation, selective attacks, model-organism
  naturalness, and correlated judges;
- report safety, utility, latency, and review cost together;
- finish a paper, benchmark, dataset, or production-quality tool; and
- explain the catastrophic-risk theory of change without overclaiming a toy result.

I50 and I51 appear almost verbatim in the GDM stream. That is evidence of mentor fit, **not**
high-level novelty. A strong application would contribute a new environment, mechanism, estimator,
or negative result and accurately position it against the existing stream.

The most legible application artifacts from this backlog are:

- I47/I14 operational control robustness;
- I02/I13 stateful denial and equivalent retries;
- I04/I10 common-mode evaluator error;
- I06/I25 cross-mechanism model-organism auditing;
- I09 incident-grounded mechanism diagnosis;
- I50 adversarial human-audit allocation;
- I55 selective-label inference; or
- I56/I43 a reproducible WhestBench algorithmic contribution.

The application itself should remain the applicant's own work, as described in
[`mats_strategy.md`](mats_strategy.md).

## Annotated source trail

### Official agendas and deployment reports

- **2026-07-23 — [AISI Control Red Team](https://www.aisi.gov.uk/blog/how-our-new-control-red-team-is-stress-testing-frontier-monitors):**
  deployed-monitor red teaming and explicit open questions.
- **2026-07-23 — [International evaluation best practice](https://www.aisi.gov.uk/blog/international-evaluation-best-practice-and-open-questions-in-ai-measurement):**
  system-level realism, decision relevance, mixed scoring, logs, comparability, and selective
  disclosure.
- **2026-07-20 — [OpenAI long-horizon models](https://openai.com/index/safety-alignment-long-horizon-models/):**
  incident-derived evaluation, trajectory monitoring, intervention, pause, and rollback.
- **2026-06-11 — [Multi-agent funding call](https://deepmind.google/blog/investing-in-multi-agent-ai-safety-research/):**
  testbeds, networks, trust infrastructure, and population oversight.
- **2026-05-29 — [OpenAI third-party evaluations](https://openai.com/index/trustworthy-third-party-evaluations-foundations/):**
  valid evaluation of models embedded in agent workflows.
- **2026-05 — [AISI Loss of Oversight](https://www.aisi.gov.uk/research/loss-of-oversight-how-ai-systems-may-become-harder-to-audit-monitor-and-investigate):**
  potential degradation of behavior, CoT, internals, memory, and honesty signals.
- **2026-05-14 — [AISI automated alignment](https://www.aisi.gov.uk/research/automated-alignment-is-harder-than-you-think):**
  fuzzy tasks, hard-to-catch optimized errors, and shared-model correlation.
- **2026-05-08 — [Running Codex safely](https://openai.com/index/running-codex-safely/):**
  sandbox, approvals, network, identity/credentials, rules, and agent-native telemetry.
- **2026-04-14 — [Anthropic automated alignment researchers](https://www.anthropic.com/research/automated-alignment-researchers):**
  strong narrow-task gains with uneven held-out transfer.
- **2026-03-19 — [OpenAI internal coding-agent monitoring](https://openai.com/index/how-we-monitor-internal-coding-agents-misalignment/):**
  low-latency trajectory monitoring in realistic workflows.
- **2026-02-18 — [Anthropic autonomy in practice](https://www.anthropic.com/research/measuring-agent-autonomy):**
  users shift from stepwise approval toward intervention; session reconstruction and privacy remain
  challenges.
- **2026 priorities — [Schmidt Sciences trustworthy AI](https://www.schmidtsciences.org/trustworthy-ai-research-agenda/):**
  generalizable measurement/intervention, capability-gap oversight, and multi-agent risk.
- **Current — [AISI research agenda](https://www.aisi.gov.uk/research-agenda):**
  risk measurement, safeguards, control, safety cases, and alignment.
- **Current — [MATS empirical track](https://www.matsprogram.org/tracks/empirical) and
  [GDM stream](https://www.matsprogram.org/stream/lindner):** mentor and artifact signals.

### Primary technical results most relevant to the backlog

- **2026-07-16 — [Bad Memory](https://arxiv.org/abs/2607.14611):** persistent prompt injection
  across sessions.
- **2026-06-24 — [Can Trustless Agents Be Trusted?](https://arxiv.org/abs/2606.26028):**
  empirical ERC-8004 identity/reputation and Sybil failures.
- **2026-06-08 — [Terminal Wrench / hacker–fixer loops](https://arxiv.org/abs/2606.08960):**
  large verifier audit and automated hardening.
- **2026-06-04 — [Context-Calibrated Mechanistic Monitoring](https://arxiv.org/abs/2606.06223):**
  latent policy state, decision context, and limits of simple probes.
- **2026-06-03 — [Attack Selection](https://arxiv.org/abs/2606.06529):** selective start/stop
  policies substantially reduce measured control safety.
- **2026-05-28 — [Gram](https://arxiv.org/abs/2605.30322):** automated sabotage auditing and strong
  elicitation/realism sensitivity.
- **2026-05-14 — [HarnessAudit](https://arxiv.org/abs/2605.14271):** trajectory-level boundary and
  information-flow violations.
- **2026-05-10 — [MonitoringBench](https://arxiv.org/abs/2605.09684):** 2,644 refined attacks and a
  refreshable monitor red-team pipeline.
- **2026-05-07 — [Adaptive auditing](https://arxiv.org/abs/2605.07002):** anytime-valid inference for
  adaptive sampling and stopping.
- **2026-05-06 — [Efficient expected-output estimation](https://arxiv.org/abs/2605.05179):**
  analytical methods for wide random MLPs and depth-related failure boundaries.
- **2026-04-23 — [External review of a scheming safety case](https://arxiv.org/abs/2604.21964):**
  scope, defeater, and decision-applicability lessons.
- **2026-02-26 — [AuditBench](https://arxiv.org/abs/2602.22755):** 56 hidden-behavior models and
  agentic auditing.
- **2026-02-16 — [Colosseum](https://arxiv.org/abs/2602.15198):** collusion measurement grounded in
  cooperative optimization.
- **2025-12-18 — [Distributional AGI Safety](https://arxiv.org/abs/2512.16856):** system-level
  sandbox economies, auditability, and reputation.
- **2025-12-15 — [Practical control monitoring](https://arxiv.org/abs/2512.22154):** parallelism,
  latency, incremental attack, and recovery.
- **2025-04-14 — [Ctrl-Z](https://arxiv.org/abs/2504.10374):** agent control, resampling, and
  safety–utility tradeoffs.
- **2025-02-03 — [Preference Leakage](https://arxiv.org/abs/2502.01534):** same/inherited/family
  relatedness bias in model judges.

### Community discussion and live disagreements

- **2026-07-07 — [Architecture Matters](https://www.lesswrong.com/posts/vY2KM97v9iAmhgTuz/architecture-matters-for-multi-agent-security):**
  empirical ICML/MATS summary; major collision for generic roles/topology/memory ideas.
- **2026-06-28 — [The Case for Model Forensics](https://www.lesswrong.com/posts/LCGcD28rSMkMTMvBK/the-case-for-model-forensics):**
  agenda and case studies for distinguishing failure mechanisms rather than anthropomorphizing an
  outcome.
- **2026-06-29 — [Human-Guided Agentic Research](https://www.lesswrong.com/posts/8KrTuCAzL2fdYHNrv/human-guided-agentic-research-a-research-agenda):**
  human attention, taste, infrastructure, interfaces, and guidance.
- **2026-06-26 — [Combining control protocols](https://www.lesswrong.com/posts/BsNF64ELiwJeoCJSD/should-we-combine-protocols-for-ai-control-research):**
  routing and audit allocation under attack selection.
- **2026-06-18 — [Fried model organisms](https://www.lesswrong.com/posts/WmEcgcstzYCcMpc7z/your-model-organisms-might-be-fried):**
  naturalness and behavioral degradation.
- **2026-06-10 — [Three types of model organism](https://www.lesswrong.com/posts/NZDpqhyqpQcrkJx55/three-types-of-model-organism):**
  worst-case, natural, and constructed organisms support different inferences.
- **2026-04-30 — [Research Sabotage in ML Codebases](https://www.lesswrong.com/posts/LByP4qsF8a4g7Pz3p/research-sabotage-in-ml-codebases):**
  hard-to-detect subtle research sabotage.
- **2026-04-03 — [$100M grants to automate AI safety](https://www.lesswrong.com/posts/qdhyrN4uKwBAftmQx/there-should-be-usd100m-grants-to-automate-ai-safety):**
  an author's argument for scaling automated monitoring, red-teaming, and auditing; includes
  capability-externality cautions.
- **2026-03-05 — [Salient Directions in AI Control](https://www.lesswrong.com/posts/kitaRHhSzphdvqie2/salient-directions-in-ai-control):**
  monitor capability, environment, realism, state, and asynchronous monitoring.
- **2026-05-04 — [Verbalized Eval Awareness Inflates Measured Safety](https://www.lesswrong.com/posts/mDriHK4beN5rq2tAA/verbalized-eval-awareness-inflates-measured-safety):**
  empirical warning that verbalized awareness can bias alignment-evaluation results.
- **2026-01-29 — [Better evals are not enough](https://www.lesswrong.com/posts/TeLLtMjtcoB9qCoL3/better-evals-are-not-enough-to-combat-eval-awareness):**
  case for training-side work alongside realism.
- **2025-03-11 — [AI Control May Increase Existential Risk](https://www.alignmentforum.org/posts/rZcyemEpBHgb2hqLP/ai-control-may-increase-existential-risk):**
  speculative strategic critique and warning-shot concern, included as disagreement rather than
  empirical evidence.
- **2026-01-11 — [Should the community prioritize safety cases?](https://www.lesswrong.com/posts/j5XBfcDxLnFTbe9np/should-the-ai-safety-community-prioritize-safety-cases):**
  synthesis of benefits, adequacy gaps, and false-assurance concerns.

## Maintenance rule

When a new source changes an idea:

1. add the source and date here;
2. record whether it **promotes**, **narrows**, **merges**, or **deprioritizes** the idea;
3. do not copy mutable grant status from [`funding.md`](funding.md);
4. do not rewrite the independent brainstorm to make it look prescient; and
5. promote a surviving idea into the
   [`experiment template`](experiments/TEMPLATE.md) only after a fresh novelty check.
