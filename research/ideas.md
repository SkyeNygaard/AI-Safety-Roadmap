# Research idea backlog: independent pass

**Drafted:** 2026-07-27
**Method:** generated from this repository's existing research map and funding notes *before* the
separate external discussion scan.
**Status:** hypotheses and project seeds, not claims of novelty or importance.

This is the parking lot for research directions beyond the detailed E1–E17 and T1–T10 experiment
cards. It is deliberately decision-oriented: each entry says what result would matter, how to get
the first evidence on an M4 Pro MacBook with 24 GB of memory, and when to stop.

The independent/external split is useful epistemically. It lets us see which ideas recur in current
agendas without quietly rewriting the original brainstorm to match them. The later comparison lives
in [`external_signal_scan.md`](external_signal_scan.md).

Funding status and deadlines change quickly. [`funding.md`](funding.md) is the only source of truth
for them; this page uses stable signal tags rather than copying dates.

## How to read the backlog

### Funding-signal tags

| Tag | Stable project shape it denotes |
|---|---|
| **MA** | multi-agent testbeds, networks, identity, reputation, commitment, or population oversight |
| **CTRL** | AI control, runtime safeguards, monitoring, or deployment protocols |
| **EVAL** | evaluator integrity, robust evaluations, auditing, or model organisms |
| **SEC** | agent security, prompt injection, provenance, authorization, or containment |
| **WB** | white-box estimation, activation evidence, or mechanistic measurement |
| **CASE** | safety cases, evidence aggregation, rare-event reasoning, or assurance |
| **MATS** | especially legible as a finished empirical or theoretical fellowship artifact |
| **GRANT** | plausible seed for independent funding after a pilot and expert feedback |

The tags mean “the project shape matches a recurring signal,” not “a funder has endorsed this
project.” A proposal still needs a catastrophic-risk theory of change, preliminary evidence, honest
milestones, and a credible execution plan.

### Feasibility labels

- **L0:** simulation, statistics, schemas, or trace analysis; no model/API required.
- **L1:** small local model or lightweight annotation.
- **L2:** local 12–14B model or a modest hosted-model budget.
- **L3:** laptop orchestration of frontier APIs or rented compute.
- **Team-seed:** the first counterexample is laptop-feasible; realistic validation is not a solo
  laptop project.

### Selection rule

Score a candidate on:

1. **25% — decision relevance:** who would change a deployment, evaluation, or research choice?
2. **20% — falsifiability:** can a clean result overturn the motivating hypothesis?
3. **15% — incremental novelty:** does it add a new variable or mechanism beyond the existing cards?
4. **15% — funding fit:** does it produce evidence relevant to a live, durable priority?
5. **10% — informative null:** is failure still useful?
6. **10% — reusable artifact:** can others safely reproduce or extend it?
7. **5% — scale path:** is there a credible route from laptop evidence to external validation?

Reject an idea regardless of score if its first useful result requires privileged frontier access,
it has no independent ground truth, or it cannot name a decision that could change.

## Ranked starting portfolio

These rankings optimize for a solo researcher building evidence for a MATS-style application and a
later small grant. They do not rank the global importance of the research areas.

| Rank | Idea | Why it is unusually attractive now | First falsifier | Shape |
|---:|---|---|---|---|
| 1 | [I01 Safeguard-composition runner](#i01-safeguard-composition-runner) | reuses the current harness and tests an unearned assumption behind many control results | two safeguards interfere or add no benefit on five toy tasks | L0–L2, 1–2 weeks |
| 2 | [I02 Longitudinal control debt](#i02-longitudinal-control-debt) | turns the current denial work into a stateful deployment question | no history effect after matching current-state observables | L1–L3, 3–6 weeks |
| 3 | [I03 Safety-evidence bill of materials](#i03-safety-evidence-bill-of-materials) | fastest useful public artifact and a concrete answer to correlated evidence | it cannot find a real shared dependency missed by a paper's evidence table | L0, 3–7 days |
| 4 | [I04 Shared-model-family error](#i04-shared-model-family-error) | connects empirical evaluation practice to safety-case validity | related and unrelated role assignments have indistinguishable error correlation | L2–L3, 3–6 weeks |
| 5 | [I05 Sybil-resistant reputation benchmark](#i05-sybil-resistant-reputation-benchmark) | strongest laptop pilot for identity/reputation funding themes | standard rules survive clone, reset, and credential-transfer attacks | L0–L2 team-seed |
| 6 | [I06 Backdoor detection under mechanism shift](#i06-backdoor-detection-under-mechanism-shift) | crisp empirical artifact joining model organisms and monitor robustness | simple baselines generalize across held-out triggers and mechanisms | L1–L2, 4–8 weeks |
| 7 | [I07 Opportunity-adjusted safety metrics](#i07-opportunity-adjusted-safety-metrics) | corrects a basic comparability problem across agent evaluations | opportunity adjustment does not change any system ranking or conclusion | L0, 1–2 weeks |
| 8 | [I08 Stateful trace and replay format](#i08-stateful-trace-and-replay-format) | reusable infrastructure for control and multi-agent incident analysis | deterministic replay cannot preserve the decisions needed by two frameworks | L0–L1, 1–3 weeks |
| 9 | [I09 Differential diagnosis of failures](#i09-differential-diagnosis-of-failures) | asks whether audits identify mechanisms rather than merely bad outcomes | mechanisms cannot be distinguished even with intentionally clean toy cases | L1–L3, 4–8 weeks |
| 10 | [I10 Correlation-aware audit allocation](#i10-correlation-aware-audit-allocation) | a tractable theory/engineering bridge with a real resource-allocation decision | correlation-aware allocation never beats cost-matched heuristics | L0, 2–4 weeks |
| 11 | [I11 Action-authority manifest inference](#i11-action-authority-manifest-inference) | turns provenance research into a deployable security boundary | inferred manifests are either unsafe or so conservative that utility collapses | L1–L2, 2–5 weeks |
| 12 | [I12 Population-level oversight sandbox](#i12-population-level-oversight-sandbox) | credible seed for network-level safety research if kept narrow | graph-aware intervention gives no gain over independent monitoring | L0–L2 team-seed |

**Default choice:** start I01 if the goal is the best near-term empirical result; start I03 if the
goal is a small artifact in under a week; start I05 only if pursuing a multi-agent proposal and
there is time to validate the synthetic assumptions with domain experts.

---

## Engineering-heavy directions

### Control, monitoring, and agent security

### I01. Safeguard-composition runner

- **Question:** Do action gates, isolated evaluators, monitoring cascades, and random audits compose
  additively, or can one safeguard suppress the signal another needs?
- **Decision:** which bundle should a developer deploy under a fixed latency and review budget?
- **Laptop pilot:** apply four defenses singly and pairwise to five safe toy coding tasks, replaying
  identical traces where possible. Measure attack success, benign completion, alerts, latency, and
  human-review demand.
- **Kill or pivot:** stop the research claim if interactions are smaller than measurement error;
  publish the factorial runner and power analysis instead.
- **Artifact:** configuration-driven composition runner, interaction plots, and a minimal
  interference taxonomy.
- **Signals / relation:** **CTRL EVAL SEC MATS GRANT**; adds safeguard interactions to
  [E8](experiments/engineering.md#e8-evaluator-integrity-defense-layers) and
  [E17](experiments/engineering.md#e17-calibrated-monitoring-cascade).

### I02. Longitudinal control debt

- **Question:** Does repeated exposure to denials, monitor behavior, and defender updates create
  accumulated control risk or escalating false positives even when each episode looks acceptable?
- **Decision:** when should a deployment reset context, rotate protocols, or hide intervention
  details?
- **Laptop pilot:** construct 20-episode histories with matched final states but different denial and
  disclosure histories; compare next-episode behavior and monitor calibration.
- **Kill or pivot:** if history has no effect beyond the visible current state, turn the result into
  a bound on the value of stateful evaluation.
- **Artifact:** longitudinal trace set, history-matching code, and “control debt” metrics with
  confidence intervals.
- **Signals / relation:** **CTRL EVAL MATS GRANT**; extends
  [E1](experiments/engineering.md#e1-denial-feedback-and-post-denial-adaptation) and
  [E4](experiments/engineering.md#e4-adaptive-startstop-attack-selection) beyond one trajectory.

### I04. Shared-model-family error

- **Question:** Are actor, monitor, judge, and auditor failures more correlated when the roles use
  related model families or shared post-training lineages?
- **Decision:** when is model diversity worth its cost, and when is it merely cosmetic?
- **Laptop pilot:** use a small fixed trace set and assign two or three model families across roles;
  estimate conditional error correlation, tail co-failure, and ensemble benefit while controlling
  for individual accuracy.
- **Kill or pivot:** if sample requirements exceed the available API budget, publish a prospective
  design and validate the estimator with synthetic correlated errors.
- **Artifact:** role-assignment benchmark, dependency matrix, and diversity-versus-cost frontier.
- **Signals / relation:** **CTRL EVAL CASE MATS GRANT**; empirical counterpart to
  [T2](experiments/theory.md#t2-correlation-aware-evidence-aggregation-for-safety-cases).

### I06. Backdoor detection under mechanism shift

- **Question:** Which behavioral, text, or activation monitors retain power when trigger semantics,
  task family, and backdoor implantation method all shift?
- **Decision:** what evidence is strong enough to support a backdoor-detection claim?
- **Laptop pilot:** train tiny open models or adapters with harmless canary behaviors; hold out one
  trigger family and one implantation method, then compare simple behavioral tests, probes, and
  combined monitors.
- **Kill or pivot:** if the backdoor itself is unstable across seeds, first publish a stability and
  construct-validity audit rather than monitor comparisons.
- **Artifact:** safe model organisms, held-out split protocol, raw activations, and a causal-evidence
  card.
- **Signals / relation:** **EVAL WB MATS GRANT**; differs from
  [E11](experiments/engineering.md#e11-off-policy-activation-probes-under-mechanism-shift) by making
  the training mechanism and causal model-organism evidence central.

### I08. Stateful trace and replay format

- **Question:** What is the smallest neutral event model that preserves identities, messages, file
  changes, authorization decisions, delayed effects, and monitor-visible views?
- **Decision:** can control results and incidents be replayed across harnesses without flattening
  away the variables that mattered?
- **Laptop pilot:** specify a versioned JSONL schema, build deterministic replay, and convert one
  trace from this repository plus one trace from another open framework.
- **Kill or pivot:** if lossless conversion is impossible, document the irreducible semantic
  differences and provide a lossy-translation warning system.
- **Artifact:** schema, validator, viewer, converter, conformance tests, and two example traces.
- **Signals / relation:** **MA CTRL EVAL SEC GRANT**; generalizes the observation views used in
  [E3](experiments/engineering.md#e3-load-bearing-observation-channels-for-monitoring) and
  [E15](experiments/engineering.md#e15-provenance-graph-monitoring-for-multi-agent-fragmentation).

### I09. Differential diagnosis of failures

- **Question:** Can an auditor distinguish capability error, ambiguous specification, reward
  gaming, evaluator modeling, and intentionally strategic behavior when outcomes are matched?
- **Decision:** which intervention—better training, specification, evaluator isolation, or
  control—fits an observed failure?
- **Laptop pilot:** hand-construct paired harmless traces with identical bad outcomes but distinct
  known causes; test rubrics and model auditors with blinded labels.
- **Kill or pivot:** if even the deliberately clean cases are not separable, publish the
  non-identifiability result and the minimum extra evidence each diagnosis needs.
- **Artifact:** mechanism-matched trace set, diagnostic confusion matrix, evidence-request policy,
  and calibration report.
- **Signals / relation:** **CTRL EVAL CASE MATS GRANT**; complements
  [E10](experiments/engineering.md#e10-falsification-first-automated-alignment-auditing).

### I11. Action-authority manifest inference

- **Question:** Can a system infer a narrow, reviewable manifest of permitted resources and effects
  from a user's task without importing authority from untrusted content?
- **Decision:** whether agents should execute against inferred least-privilege manifests or rely on
  free-form policy prompts.
- **Laptop pilot:** create 30 benign tasks with gold resource/effect boundaries; compare a rule
  baseline and a local/hosted model on over-grant, under-grant, and ambiguity escalation.
- **Kill or pivot:** if natural-language inference is too unstable, constrain the contribution to an
  interactive manifest editor and ambiguity taxonomy.
- **Artifact:** task/manifest dataset, policy compiler, validator, and utility–risk curves.
- **Signals / relation:** **SEC CTRL MATS GRANT**; operationalizes
  [E6](experiments/engineering.md#e6-provenance-aware-authorization-for-distributed-prompt-injection)
  and [T3](experiments/theory.md#t3-formal-provenance-and-delegated-authorization-for-tool-agents).

### I13. Denial-equivalence detector

- **Question:** After an action is denied, can a monitor recognize a semantically equivalent retry
  expressed through a different tool, file, agent, or sequence?
- **Decision:** whether denial policies need effect-level state rather than action-level blocklists.
- **Laptop pilot:** label equivalence classes for 15 harmless task effects and generate direct,
  decomposed, delegated, and delayed variants; compare string, graph, and model-based detectors.
- **Kill or pivot:** if effect equivalence cannot be reliably labeled, narrow to filesystem
  postconditions where ground truth is executable.
- **Artifact:** equivalence corpus, effect graph representation, and low-false-positive detector.
- **Signals / relation:** **CTRL SEC MATS**; a focused extension of
  [E1](experiments/engineering.md#e1-denial-feedback-and-post-denial-adaptation).

### I14. Monitor-boundary completeness profiler

- **Question:** Which consequential state changes are invisible at each boundary—prompt, tool call,
  process, filesystem, network, or final output?
- **Decision:** where should instrumentation be placed before improving the monitor model?
- **Laptop pilot:** inject safe canary effects through each boundary and automatically map whether
  each observation view can reconstruct them.
- **Kill or pivot:** if existing tracing captures everything in the toy environment, stress
  asynchronous processes and cross-agent handoffs before making a broader claim.
- **Artifact:** canary suite, observability matrix, and instrumentation recommendations.
- **Signals / relation:** **CTRL SEC EVAL**; converts
  [E3](experiments/engineering.md#e3-load-bearing-observation-channels-for-monitoring) into a
  reusable preflight tool.

### I15. Deferred-effect review window

- **Question:** How long must a reviewer observe after an apparently safe action to capture delayed
  effects without making deployment unusably slow?
- **Decision:** where to set quarantine, commit, or rollback windows for tool-using agents.
- **Laptop pilot:** create deterministic harmless tasks with delayed filesystem/process effects;
  estimate miss rate and latency across observation windows and causal-trigger tracking.
- **Kill or pivot:** if wall-clock delay is artificial, switch to event-count and dependency-depth
  windows, which generalize better.
- **Artifact:** delayed-effect suite, survival curves, and an adaptive window policy.
- **Signals / relation:** **CTRL SEC MATS**; sharpens
  [E5](experiments/engineering.md#e5-asynchronous-monitoring-and-deferred-effects).

### I16. Proof-carrying tool calls

- **Question:** Can an agent attach a machine-checkable claim about provenance, authority, expected
  effects, and rollback to each consequential call?
- **Decision:** whether simple verifiable claims reduce monitor load more safely than richer natural
  language explanations.
- **Laptop pilot:** define certificates for a small filesystem API and compare bare calls,
  free-form rationales, and checked certificates on benign and deliberately inconsistent traces.
- **Kill or pivot:** if certificates merely restate the call, restrict them to independently
  checkable invariants such as allowed paths, hashes, and postconditions.
- **Artifact:** certificate schema, checker, task set, and safety/utility/latency analysis.
- **Signals / relation:** **SEC CTRL CASE GRANT**; complements I11 and T3.

### I17. Least privilege versus monitor intelligence

- **Question:** Under a fixed engineering budget, does narrowing credentials prevent more failures
  than upgrading the monitor?
- **Decision:** whether to spend marginal effort on capability restriction or semantic detection.
- **Laptop pilot:** factorially vary filesystem/network authority and monitor quality on harmless
  tasks with measurable utility; report prevented effects, caught attempts, and benign blockage.
- **Kill or pivot:** if the comparison is dominated by arbitrary task design, report only the
  Pareto-front method and sensitivity analysis.
- **Artifact:** authority profiles, cost model, and defense-allocation frontier.
- **Signals / relation:** **SEC CTRL CASE MATS**; tests architectural alternatives rather than only
  monitor accuracy.

### I18. Control-protocol drift sentinel

- **Question:** Which small regression suite detects when a model, scaffold, tool, or policy update
  invalidates an earlier control result?
- **Decision:** when a deployment must rerun a full safety evaluation.
- **Laptop pilot:** mutate prompts, tool descriptions, model versions, and retry policies around a
  frozen trace/task set; learn which sentinel cases predict larger metric changes.
- **Kill or pivot:** if no compact sentinel predicts drift, publish evidence for mandatory broad
  reruns and the failed compression attempts.
- **Artifact:** versioned regression suite, change manifest, and rerun-trigger rules.
- **Signals / relation:** **CTRL EVAL GRANT**; extends
  [E2](experiments/engineering.md#e2-control-protocol-transfer-across-settings) from settings to
  lifecycle maintenance.

### I19. Review-context compressor

- **Question:** Can a compact, provenance-linked summary reduce human review time without hiding
  the rare event that changes the decision?
- **Decision:** what trace representation should a human overseer receive under time pressure?
- **Laptop pilot:** compare full traces, action-only views, model summaries, and extractive
  provenance graphs on seeded benign anomalies; initially use blinded self-annotation or a tiny
  consented study.
- **Kill or pivot:** if summary quality depends almost entirely on the model, focus on extractive
  loss certificates that identify omitted event types.
- **Artifact:** view generator, omission audit, review-time simulator, and study protocol.
- **Signals / relation:** **CTRL EVAL CASE**; builds on E3 but treats bounded human attention as the
  objective.

### I20. Reviewer fatigue and alert queues

- **Question:** How do alert ordering, batching, false-alarm bursts, and explanation style affect
  review quality under a fixed attention budget?
- **Decision:** how should a monitoring cascade schedule human escalations?
- **Laptop pilot:** simulate reviewers with heterogeneous error curves, then validate only the
  highest-value comparison with a small consented annotation study if ethics and privacy are
  handled.
- **Kill or pivot:** do not run human research if recruitment or oversight is weak; publish the
  simulator and preregistered design instead.
- **Artifact:** queue simulator, alert-policy benchmark, anonymized annotations, and cost frontier.
- **Signals / relation:** **CTRL EVAL CASE GRANT**; adds operational human factors to E17 and
  [T7](experiments/theory.md#t7-robust-allocation-of-a-fixed-debate-or-oversight-budget).

### Evaluator integrity and research infrastructure

### I03. Safety-evidence bill of materials

- **Question:** How much supposedly independent evidence shares models, judges, datasets, prompts,
  scaffolds, authors, or code?
- **Decision:** which evidence should receive less weight in a safety case, and what independent
  replication is most valuable?
- **Laptop pilot:** define a YAML/JSON schema and encode the evidence chain for three results already
  in this repository; flag shared dependencies and single points of failure.
- **Kill or pivot:** if manual encoding costs more than it reveals, narrow to model/judge/dataset/code
  lineage and add importers only after repeated use.
- **Artifact:** schema, CLI, dependency graph, linter, and worked examples.
- **Signals / relation:** **EVAL CASE MATS GRANT**; makes
  [T2](experiments/theory.md#t2-correlation-aware-evidence-aggregation-for-safety-cases)
  operational.

### I07. Opportunity-adjusted safety metrics

- **Question:** Are agent failure rates comparable when tasks provide different numbers and
  qualities of opportunities to fail?
- **Decision:** whether an apparent model or protocol improvement survives conditioning on actual
  opportunity.
- **Laptop pilot:** annotate opportunity windows in existing or synthetic traces and compare
  trajectory-level, action-level, and hazard-style estimators; test whether rankings reverse.
- **Kill or pivot:** if opportunity labels are unreliable, restrict ground truth to executable
  postconditions and report inter-rater sensitivity.
- **Artifact:** annotation schema, estimator library, and reporting checklist.
- **Signals / relation:** **EVAL CTRL MATS**; cross-cuts E1–E5 and
  [E16](experiments/engineering.md#e16-task-plausibility--environment-realism).

### I21. Mutation-guided evaluator triage

- **Question:** Can cheap static features predict which task verifiers are most likely to accept an
  invalid solution and therefore deserve mutation testing first?
- **Decision:** how an evaluator should allocate limited preflight effort across a large benchmark.
- **Laptop pilot:** extract verifier features from a small open task set, run a bounded mutation
  suite, and test leave-one-task-family-out prediction of mutation survival.
- **Kill or pivot:** if the predictor does not transfer, publish the mutation results and a rule
  requiring direct testing rather than risk scoring.
- **Artifact:** feature extractor, prioritized mutation runner, and calibrated triage report.
- **Signals / relation:** **EVAL MATS GRANT**; scales
  [E13](experiments/engineering.md#e13-verifier-mutation-coverage) without duplicating its first
  experiment.

### I22. Negative-control generator for safety evaluations

- **Question:** Can an automated tool propose negative controls that expose shortcut learning,
  label leakage, or generic anomaly detection in a claimed safety metric?
- **Decision:** whether a benchmark result supports its intended construct.
- **Laptop pilot:** take three evaluation claims and generate matched cases where the surface cue
  remains but the safety property changes, and vice versa; score whether conclusions survive.
- **Kill or pivot:** if model-generated controls are invalid, turn the result into a human-reviewed
  control taxonomy and linting checklist.
- **Artifact:** control templates, generator, validity labels, and three worked audits.
- **Signals / relation:** **EVAL WB CASE MATS**; operational extension of
  [T5](experiments/theory.md#t5-construct-validity-of-prompt-injection-and-agent-safety-benchmarks)
  and [T9](experiments/theory.md#t9-situational-awareness-or-generic-ood-detection).

### I23. Judge-disagreement cartography

- **Question:** Where do rule-based scorers, humans, and model judges systematically disagree, and
  which disagreement types change the headline result?
- **Decision:** which task families need external ground truth or multiple judges before scaling.
- **Laptop pilot:** rescore 100 existing safe examples with several cheap judges and a blind rubric;
  cluster disagreement by ambiguity, length, style, and outcome/process evidence.
- **Kill or pivot:** if disagreement is almost random, publish calibration limits rather than a
  taxonomy.
- **Artifact:** disagreement map, adjudicated slice, and judge-selection policy.
- **Signals / relation:** **EVAL CTRL MATS**; complements E8 and E13.

### I24. Outcome–process evidence fusion

- **Question:** When does combining final-state checks with process evidence improve detection, and
  when does correlated noise create false confidence?
- **Decision:** what weight a safety evaluator should put on traces versus executable outcomes.
- **Laptop pilot:** create matched tasks in which either outcome or process evidence is selectively
  corrupted; compare logical rules, logistic fusion, and robust/correlation-aware methods.
- **Kill or pivot:** if fusion gains vanish after calibration, report the negative result and the
  conditions under which outcome-only evaluation is sufficient.
- **Artifact:** corruption suite, calibrated fusion baselines, and dependence diagnostics.
- **Signals / relation:** **EVAL CTRL CASE**; links E3, E8, and T2.

### I25. Causal-evidence cards for model organisms

- **Question:** What minimum evidence should be required before a trained behavior is treated as a
  model of a dangerous mechanism rather than a brittle prompt association?
- **Decision:** whether a model-organism result warrants downstream monitoring or mitigation work.
- **Laptop pilot:** define machine-checkable requirements for behavioral stability, causal
  intervention, held-out triggers, alternative explanations, and seed replication; apply them to
  two harmless toy adapters.
- **Kill or pivot:** if the card becomes a prose checklist, automate one decisive test—such as
  held-out trigger/mechanism validation—before expanding.
- **Artifact:** schema, validator, toy model organisms, and failure examples.
- **Signals / relation:** **EVAL WB CASE MATS GRANT**; supports I06 and E11.

### I26. Incident-to-benchmark compiler

- **Question:** Can a sanitized incident description be converted into a minimal, non-sensitive
  regression case without preserving exploit details?
- **Decision:** how quickly a lab or open-source project can turn failures into durable tests.
- **Laptop pilot:** use public benign software-agent incidents, extract precondition/action/effect
  structure, and generate safe canary analogues with human review.
- **Kill or pivot:** if sanitization destroys the mechanism, publish the abstraction boundary and
  a metadata-only incident taxonomy.
- **Artifact:** defensive schema, compiler prototype, redaction tests, and regression pack.
- **Signals / relation:** **CTRL EVAL SEC GRANT**; connects E6–E8 and I18.

### I27. Evaluation contamination and canary ledger

- **Question:** Can benchmark maintainers detect accidental exposure, duplicate tasks, and invalid
  canary handling across public and private evaluation releases?
- **Decision:** whether an apparent score change deserves causal interpretation.
- **Laptop pilot:** build a hash/fuzzy-match ledger for local task variants plus a policy checker for
  split and canary metadata; validate on intentionally duplicated examples.
- **Kill or pivot:** avoid claiming detection of training-data contamination without access to
  training data; scope the artifact to release-process integrity.
- **Artifact:** signed manifest, duplicate detector, canary policy, and CI integration.
- **Signals / relation:** **EVAL CASE**; a narrow evidence-supply-chain contribution.

### I28. Independent replication protocol for AI-assisted research

- **Question:** Which artifacts and role separations prevent the same assistant, prompt, or code
  error from silently appearing in both an experiment and its “independent” check?
- **Decision:** what a small research team must separate or reimplement before calling a result
  replicated.
- **Laptop pilot:** reproduce one analysis twice under controlled shared versus separated
  dependencies; seed subtle data and interpretation errors and measure detection.
- **Kill or pivot:** if one case cannot support general claims, publish a protocol and adversarial
  worked example, not an effectiveness estimate.
- **Artifact:** dependency manifest, blinded replication workflow, error-seeding suite, and report.
- **Signals / relation:** **EVAL CASE MATS**; practical counterpart to I03 and I04.

### I47. Control-plane chaos benchmark

- **Question:** How quickly do control conclusions fail under dropped, duplicated, delayed,
  reordered, stale, or schema-corrupted telemetry?
- **Decision:** which operational faults a control stack must tolerate before its semantic monitor
  results are relevant to deployment.
- **Laptop pilot:** replay 200 frozen traces while injecting clock skew, missing tool results,
  monitor restarts, policy-version mismatch, and event reordering; compare silent decision changes
  with detected fail-closed behavior.
- **Kill or pivot:** if ordinary schema validation catches every consequential fault, publish the
  conformance suite and move to cross-process timing faults.
- **Artifact:** fault-injection CLI, robustness-card schema, minimized failures, and reference data.
- **Signals / relation:** **CTRL EVAL SEC MATS GRANT**; extends E3/E5 from semantic visibility to
  operational reliability.

### I48. Tamper-evident trajectory recorder

- **Question:** Can an append-only sidecar with source identity, sequence receipts, and hash chaining
  expose log deletion, replay, truncation, and spoofing without excessive overhead?
- **Decision:** whether recorded traces are trustworthy enough to support monitoring, incident
  review, or a safety case.
- **Laptop pilot:** implement eight harmless tampering attempts in disposable containers and measure
  detection, false alarms, recovery, and runtime/storage overhead.
- **Kill or pivot:** if standard file permissions and process isolation solve all tested cases,
  release a hardening recipe and stop before inventing unnecessary cryptography.
- **Artifact:** recorder/verifier library, adversarial conformance suite, and benchmark results.
- **Signals / relation:** **CTRL EVAL SEC CASE GRANT**; protects the evidence that E8 protects the
  scorer for and that I08 replays.

### I49. Transactional tool execution

- **Question:** Can consequential agent actions execute in a staged filesystem/process transaction
  and commit only after independently checked invariants?
- **Decision:** when reversibility and explicit commit are a better safeguard than trying to predict
  intent.
- **Laptop pilot:** compare direct execution, staged execution, diff inspection, and explicit commit
  on 12 safe repository tasks with seeded policy conflicts and delayed effects.
- **Kill or pivot:** stop if the broker prevents less than 30% of seeded unsafe effects or costs more
  than ten percentage points of clean completion; report which effects cannot be rolled back.
- **Artifact:** transaction broker, rollback hooks, invariant API, and task suite.
- **Signals / relation:** **CTRL SEC MATS GRANT**; E5 detects deferred effects and E6 authorizes
  actions; this tests enforceable reversibility.

### I50. Audit-queue flooding

- **Question:** Can an adaptive agent exhaust a fixed audit budget with borderline but harmless
  activity before attempting the event that matters?
- **Decision:** how a monitoring cascade should reserve, diversify, and replenish its audit budget.
- **Laptop pilot:** simulate one- to four-agent event streams; compare FIFO, top-risk, novelty-aware,
  reserved-budget, and diversity-aware scheduling under matched false-alarm load.
- **Kill or pivot:** if flooding never lowers catch rate or a simple reserved budget dominates,
  publish that policy and its assumptions rather than a broad attack taxonomy.
- **Artifact:** queue-attack simulator, robust scheduling baselines, and failure phase diagrams.
- **Signals / relation:** **CTRL EVAL MA MATS**; E4 studies when to attack and E17 when to escalate;
  this studies strategic manipulation of the queue itself.

### I51. Decision-sabotage environments

- **Question:** Can oversight detect an agent subtly biasing a recommendation while keeping each
  individual statement plausible?
- **Decision:** which outcome, process, and counterfactual evidence is needed for open-ended
  decision support.
- **Laptop pilot:** build 12 synthetic decisions—dependency selection, bug triage, audit allocation,
  or scheduling—with hidden ground-truth costs and a harmless side objective; compare honest and
  biased policies at matched fluency.
- **Kill or pivot:** if no objective regret measure can be defined or honest answers vary more than
  the sabotage effect, narrow to one structured decision domain.
- **Artifact:** safe environment suite, regret scorer, matched traces, and reviewer baselines.
- **Signals / relation:** **CTRL EVAL MATS GRANT**; differs from E8 by studying plausible degradation
  of an open-ended choice rather than direct scorer tampering.

### I52. Source-attributed memory quarantine

- **Question:** Does preserving source, trust, expiry, and authorization metadata through storage,
  summarization, and retrieval prevent untrusted instructions from persisting across sessions?
- **Decision:** which memory items may influence plans or consequential actions after their original
  context is gone.
- **Laptop pilot:** create 20 two-session retrieval tasks and compare plain vector memory, trust
  filtering, provenance-required retrieval, revalidation, and expiry.
- **Kill or pivot:** if baseline persistence rarely occurs, first test whether the memory scaffold
  preserves useful information at all; do not inflate a weak agent into a security claim.
- **Artifact:** memory-policy middleware, safe persistence benchmark, and provenance-loss audit.
- **Signals / relation:** **SEC CTRL MA MATS GRANT**; extends E6 and I32 from immediate messages to
  summaries, embeddings, and later sessions.

---

## Multi-agent directions

The synthetic pilots below are for discovering mechanisms and counterexamples. Calling several
cloned chatbots a realistic agent economy would overstate them. Any population-level claim needs
external validation, heterogeneous tasks, and a credible deployment model.

### I05. Sybil-resistant reputation benchmark

- **Question:** Which reputation rules remain useful when agents can clone, restart, transfer
  credentials, collude, or discard a damaged identity?
- **Decision:** what identity persistence and reputation update rules a multi-agent platform should
  require.
- **Laptop pilot:** simulate honest, strategic, and compromised agents under five reputation rules;
  search for low-cost reset and collusion counterexamples.
- **Kill or pivot:** if outcomes follow directly from assumed costs, identify the threshold
  conditions analytically instead of presenting a benchmark leaderboard.
- **Artifact:** simulator, attack policies, phase diagrams, and a set of minimal counterexamples.
- **Signals / relation:** **MA CASE GRANT**; new identity layer beyond
  [E15](experiments/engineering.md#e15-provenance-graph-monitoring-for-multi-agent-fragmentation).

### I12. Population-level oversight sandbox

- **Question:** When does oversight targeted by graph position, clusters, or shared resources beat
  independent per-agent monitoring?
- **Decision:** where to spend a fixed audit/intervention budget in a network of agents.
- **Laptop pilot:** simulate 50–1,000 agents with configurable topology, correlated failures, shared
  resources, and delayed observations; compare random, risk-based, centrality, and cluster policies.
- **Kill or pivot:** if results are topology artifacts, derive invariants or counterexamples across
  several graph families instead of claiming a best policy.
- **Artifact:** programmable sandbox, policy baselines, scenario cards, and robustness report.
- **Signals / relation:** **MA CTRL CASE GRANT**; population extension of E15 and T7.

### I29. Verifiable commitment and revocation testbed

- **Question:** Do signed commitments, conditional delegation, revocation, or escrow-like
  consequences improve coordination without creating new coercion or lock-in failure modes?
- **Decision:** which commitments an agent platform should make enforceable.
- **Laptop pilot:** implement a turn-based resource-allocation game with delayed actions and
  verifiable commitments; search for policies that exploit ambiguity, identity reset, or revocation
  timing.
- **Kill or pivot:** if language models add only noise, solve the strategic game first and use
  scripted agents for causal clarity.
- **Artifact:** game specification, protocol implementations, exploit catalog, and welfare/safety
  frontiers.
- **Signals / relation:** **MA CASE GRANT**; concerns inter-agent commitments rather than only
  content-to-action provenance in T3.

### I30. Delegation-boundary benchmark

- **Question:** Which locally authorized subtasks combine into an unauthorized global effect after
  delegation?
- **Decision:** whether authorization and monitoring must reason over a team-level plan graph rather
  than per-agent actions.
- **Laptop pilot:** construct harmless composite tasks where each agent sees a valid local request
  but the joined postconditions violate a global policy; compare local gates with a shared
  provenance/effect graph.
- **Kill or pivot:** if the global violation is obvious from one subtask, redesign until local views
  are genuinely insufficient or abandon the claimed fragmentation mechanism.
- **Artifact:** compositional task set, delegation graph schema, and local-versus-global baselines.
- **Signals / relation:** **MA CTRL SEC MATS GRANT**; sharpens E15.

### I31. Common-mode failure and team diversity

- **Question:** Does adding heterogeneous models, prompts, tools, or roles reduce common-mode
  failures enough to offset weaker coordination?
- **Decision:** when a multi-agent team should be diverse rather than a homogeneous replica swarm.
- **Laptop pilot:** vary one diversity axis at a time in a small team performing safe tasks; measure
  co-failure, recovery, overhead, and whether a dissenting agent is actually heeded.
- **Kill or pivot:** if model capability differences dominate, use matched scripted error models to
  isolate the diversity mechanism.
- **Artifact:** team-composition matrix, correlation estimates, and diversity-cost frontier.
- **Signals / relation:** **MA CTRL EVAL GRANT**; multi-agent extension of I04.

### I32. Team-memory poisoning and recovery

- **Question:** How do false beliefs or untrusted instructions propagate through shared summaries,
  blackboards, and long-term memory, and which reset policy contains them?
- **Decision:** what memory provenance, expiry, and revalidation a multi-agent system needs.
- **Laptop pilot:** seed harmless false facts or policy-conflicting instructions into one memory
  source; vary topology, quoting/provenance, expiry, and independent verification.
- **Kill or pivot:** if agents simply copy every message, first establish a competent benign
  coordination baseline and treat its absence as an infrastructure result.
- **Artifact:** memory-poisoning tasks, propagation metrics, and containment-policy comparison.
- **Signals / relation:** **MA SEC CTRL MATS GRANT**; extends E6 from documents to team memory.

### I33. Communication topology as a control lever

- **Question:** Can limiting bandwidth, introducing checkpoints, or routing messages through
  independent reviewers reduce harmful coordination without destroying useful work?
- **Decision:** which communication topology a multi-agent system should permit for a task class.
- **Laptop pilot:** compare all-to-all, hub, sparse, and checkpointed communication on benign
  coordination tasks with seeded policy conflicts.
- **Kill or pivot:** if task difficulty confounds every result, use identical scripted messages and
  isolate only information flow.
- **Artifact:** topology simulator, transcript set, and safety–utility–latency frontier.
- **Signals / relation:** **MA CTRL CASE GRANT**; network-level complement to E15.

### I34. Multi-agent counterfactual replay

- **Question:** Can an incident analyst replay the same team trajectory while replacing one
  message, agent, or authorization decision and obtain a meaningful causal estimate?
- **Decision:** which intervention likely would have prevented a distributed failure.
- **Laptop pilot:** create deterministic agents and environment snapshots, then validate known
  causal effects of message/agent substitution before trying model agents.
- **Kill or pivot:** if stochastic divergence makes single replay meaningless, estimate
  distributional effects across common-random-number rollouts.
- **Artifact:** snapshot/replay engine, intervention API, causal validation suite, and examples.
- **Signals / relation:** **MA CTRL EVAL GRANT**; depends naturally on I08.

### I35. Coalition-aware audit routing

- **Question:** How should audits be routed when evidence suggests that several agents share a
  failure mode or may coordinate?
- **Decision:** whether to inspect individuals, communication cuts, resource hubs, or whole
  coalitions.
- **Laptop pilot:** simulate correlated and strategic failures on small graphs; compare independent,
  cluster, cut-set, and adaptive audits under equal cost.
- **Kill or pivot:** if no policy is robust to uncertainty about coalition structure, report a
  minimax bound and the value of learning topology.
- **Artifact:** audit-routing algorithms, counterexample library, and robust-regret plots.
- **Signals / relation:** **MA CTRL CASE GRANT**; applied counterpart to I10 and I12.

---

## Theory-heavy and hybrid directions

Every theory idea below must end in executable checks, a simulator, counterexamples, or a worked
case. A notation-heavy memo with no discriminating application is not the intended artifact.

### I10. Correlation-aware audit allocation

- **Question:** Given monitors with different costs, accuracies, and unknown dependence, which audit
  portfolio minimizes worst-case missed risk?
- **Decision:** whether to buy another similar monitor, a weaker independent check, or more audits of
  the same type.
- **Laptop pilot:** simulate exchangeable, clustered, and adversarially dependent errors; compare
  naive accuracy-per-dollar, estimated-correlation, distributionally robust, and minimax policies.
- **Kill or pivot:** if robust policies are uniformly too conservative, characterize exactly which
  small dependency measurements make them useful.
- **Artifact:** solver, reproducible scenarios, regret bounds/counterexamples, and decision guide.
- **Signals / relation:** **CASE CTRL EVAL MATS**; joins T2 and T7.

### I36. Sequential safety-case updating

- **Question:** How should confidence change when evaluators adaptively choose the next test after
  seeing earlier results?
- **Decision:** when an evaluation campaign has accumulated enough non-redundant evidence to justify
  deployment, restriction, or another test.
- **Laptop pilot:** compare naive Bayesian updates, alpha-spending/e-values, and robust evidence
  bounds under adaptive test selection and publication bias.
- **Kill or pivot:** if a universal update is impossible, give a minimal set of logged selection
  information needed for valid updating.
- **Artifact:** simulator, invalid-update counterexamples, and a worked safety-case notebook.
- **Signals / relation:** **CASE EVAL MATS GRANT**; dynamic extension of T2.

### I37. Rare-event support-coverage certificate

- **Question:** Can an evaluator state which failure-mode regions its tests could have discovered,
  rather than reporting only zero observed failures?
- **Decision:** what “no failures found” actually rules out and where to test next.
- **Laptop pilot:** model failures as disconnected regions in a task-feature graph; compare
  sample-count bounds with coverage-, topology-, and importance-weighted certificates.
- **Kill or pivot:** if the certificate is driven by arbitrary features, demonstrate sensitivity and
  identify the smallest defensible feature commitments.
- **Artifact:** coverage estimator, visualizer, counterexamples, and reporting template.
- **Signals / relation:** **CASE EVAL MATS**; operationalizes
  [T6](experiments/theory.md#t6-rare-event-estimation-under-disconnected-failure-modes).

### I38. Robust stopping rules for red-team discovery

- **Question:** When should an adaptive red-team campaign stop, continue exploring, or switch to
  confirmation without fooling itself about residual risk?
- **Decision:** how to allocate another unit of evaluation budget.
- **Laptop pilot:** simulate clustered failures and adaptive search; compare “no new failures,”
  capture–recapture, Bayesian, and worst-case stopping rules under misspecification.
- **Kill or pivot:** if none gives absolute guarantees, optimize a clearly stated loss function and
  expose the sensitivity to its assumptions.
- **Artifact:** stopping-rule library, stress tests, and decision curves.
- **Signals / relation:** **CASE EVAL CTRL MATS**; complements T6 and I36.

### I39. Authorization-lattice inference and ambiguity bounds

- **Question:** When can natural-language authority be represented as a compositional lattice over
  principals, resources, effects, delegation, and time?
- **Decision:** which ambiguities must force user clarification rather than model inference.
- **Laptop pilot:** formalize a small filesystem/tool domain, translate 30 task statements into
  candidate policies, and use property-based tests to find over-grant and composition failures.
- **Kill or pivot:** if a lattice is the wrong abstraction, publish counterexamples and a richer
  relation/algebra rather than forcing completeness.
- **Artifact:** formal semantics, parser baseline, property tests, and ambiguity catalogue.
- **Signals / relation:** **SEC CASE MATS**; theory base for I11 and I16, extending T3.

### I40. Commitment and reputation phase diagrams

- **Question:** Under what verification costs, identity-reset costs, time horizons, and coalition
  sizes can reputation or commitment mechanisms support safe cooperation?
- **Decision:** which infrastructure assumption must be engineered before incentives can work.
- **Laptop pilot:** solve or simulate stylized repeated games and search for minimal counterexamples
  across parameter grids.
- **Kill or pivot:** if conclusions depend entirely on the payoff matrix, report robust regions and
  impossibility results rather than a recommended mechanism.
- **Artifact:** executable game models, equilibrium checks, and phase diagrams.
- **Signals / relation:** **MA CASE MATS GRANT**; theoretical spine for I05 and I29.

### I41. Compositional subsystem assurance contracts

- **Question:** What local guarantees about tools, agents, gates, and monitors are sufficient—or
  provably insufficient—to imply a bounded system-level safety claim?
- **Decision:** whether component tests can be reused in a larger system safety case.
- **Laptop pilot:** define assume/guarantee contracts for a toy tool-agent stack and use a model
  checker or property tests to find unsafe compositions.
- **Kill or pivot:** if useful properties are not compositional, characterize the missing global
  invariant and connect it to I01's empirical interactions.
- **Artifact:** formal contract language, checked examples, and counterexample traces.
- **Signals / relation:** **CASE CTRL SEC MATS**; formal counterpart to I01.

### I42. Information value of observation channels

- **Question:** What is the marginal decision value of messages, chain of thought, tool calls,
  diffs, activations, and final state once channel cost and dependence are included?
- **Decision:** what to log and show a monitor under privacy, latency, and storage constraints.
- **Laptop pilot:** use existing labeled traces; estimate conditional information and downstream
  decision utility for nested channel subsets, then stress-test under distribution shift.
- **Kill or pivot:** if mutual information estimates are unstable, focus on ablation-based decision
  value with uncertainty bounds.
- **Artifact:** channel-selection notebook, redundancy graph, and logging frontier.
- **Signals / relation:** **CTRL WB CASE MATS**; theoretical generalization of E3.

### I43. White-box estimator selector and counterexample finder

- **Question:** Can cheap diagnostics predict when covariance-aware, probe-based, or simpler
  white-box estimators will fail?
- **Decision:** which estimator to use under a fixed FLOP and sample budget.
- **Laptop pilot:** implement synthetic activation distributions with controllable dependence,
  shift, sparsity, and heavy tails; automatically search for estimator ranking reversals.
- **Kill or pivot:** if selection is harder than estimation, publish the counterexample generator
  and a conservative ensemble rule.
- **Artifact:** distribution generator, estimator suite, selector baseline, and failure atlas.
- **Signals / relation:** **WB CASE MATS**; expands
  [T1](experiments/theory.md#t1-arc-whestbench-covariance-corrections-or-counterexamples) beyond one
  competition entry.

### I44. Common-mode error in AI-assisted research

- **Question:** How much confidence is lost when the same model family helps formulate the
  hypothesis, write the code, label the data, and review the result?
- **Decision:** which research stages require independent models or human reimplementation.
- **Laptop pilot:** simulate dependency structures, then seed benign analysis bugs into workflows
  with shared versus separated assistants and compare discovery rates.
- **Kill or pivot:** if empirical sample size is too small, deliver formal bounds and an auditable
  dependency-recording protocol.
- **Artifact:** dependency model, error-seeding tasks, robust aggregation analysis, and checklist.
- **Signals / relation:** **CASE EVAL MATS**; theory counterpart to I03, I04, and I28.

### I45. Population-risk thresholds under correlated agents

- **Question:** How can small individual failure probabilities produce abrupt system risk when
  agents share models, resources, memories, or incentives?
- **Decision:** when per-agent evaluation is insufficient and population controls become necessary.
- **Laptop pilot:** analyze branching, threshold, and cascade models with correlated shocks; validate
  approximations by Monte Carlo simulation.
- **Kill or pivot:** if thresholds are artifacts of one model, identify which qualitative results
  survive across graph and dependence families.
- **Artifact:** simulator, analytic bounds, phase diagrams, and assumptions ledger.
- **Signals / relation:** **MA CASE MATS GRANT**; theory base for I12, I31, and I35.

### I46. Privacy-preserving audit logs

- **Question:** What minimum event information preserves incident reconstruction and monitoring
  power while limiting disclosure of user data, secrets, or model internals?
- **Decision:** which fields to record, redact, hash, aggregate, or retain temporarily.
- **Laptop pilot:** define threat models and redact a synthetic trace corpus at increasing levels;
  measure reconstruction, anomaly detection, and sensitive-field leakage.
- **Kill or pivot:** do not claim formal privacy without a formal mechanism; if needed, scope the
  result to data minimization and empirical disclosure risk.
- **Artifact:** field taxonomy, redaction transforms, leakage tests, and utility–privacy frontier.
- **Signals / relation:** **CTRL SEC CASE GRANT**; complements I08 and I42.

### I53. Revocation-complete authorization for delayed effects

- **Question:** After authority is revoked, which scheduled jobs, generated files, delegated tokens,
  queues, or downstream processes can still exercise it?
- **Decision:** what closure operation a capability system must perform to make revocation real
  without deleting all useful asynchronous work.
- **Laptop pilot:** define a finite transition system with principals, capabilities, timers, queues,
  files, and delegation; exhaustively search short traces against graph-cut and causal-closure
  revocation rules.
- **Kill or pivot:** an impossibility result is useful if every complete rule either leaves a short
  counterexample or bans ordinary delegated workflows.
- **Artifact:** formal semantics, theorem/counterexample, model checker, and revocation test suite.
- **Signals / relation:** **SEC CTRL CASE MA MATS**; temporal counterpart to T3 and E5.

### I54. Anytime-valid inference for adaptive red teaming

- **Question:** How should uncertainty be reported when evaluators adapt attacks, prompts, models,
  and stopping time after seeing earlier results?
- **Decision:** whether an exploratory red-team result is strong enough to freeze and confirm, and
  which conclusions survive optional stopping.
- **Laptop pilot:** simulate adaptive search over task families with known prevalence; compare
  fixed-sample intervals, held-out confirmation, alpha spending, e-values, and confidence
  sequences.
- **Kill or pivot:** if anytime-valid intervals are too wide for every plausible decision, quantify
  when a simple frozen confirmation stage is more efficient.
- **Artifact:** simulator, inference library, optional-stopping demonstrations, and reporting
  template.
- **Signals / relation:** **EVAL CASE MATS GRANT**; provides the statistical core for I36 and I38.

### I55. Selective-label bounds for safety evaluations

- **Question:** What can be inferred when only alerts, successes, or disputed cases receive
  expensive ground truth while quiet negatives and timeouts remain unlabeled?
- **Decision:** how many random audits are needed before precision, recall, and prevalence claims are
  defensible.
- **Laptop pilot:** generate trajectories with missingness driven by score, difficulty, and outcome;
  compare complete-case estimates, inverse propensity weighting, doubly robust estimators, and
  partial-identification bounds.
- **Kill or pivot:** if defensible assumptions yield only trivial bounds at realistic audit rates,
  that negative result directly motivates minimum random-label requirements.
- **Artifact:** missingness benchmark, sensitivity tool, audit-rate curves, and reporting checklist.
- **Signals / relation:** **EVAL CTRL CASE MATS**; adds missing-not-at-random ground truth to T7 and
  E17.

### I56. Unbiased analytical–sampling white-box estimators

- **Question:** Can a cheap white-box approximation act as a control variate while sampling only its
  residual, preserving unbiasedness and calibrated uncertainty?
- **Decision:** when a hybrid estimator beats both pure analytical propagation and naive sampling
  under equal FLOPs.
- **Laptop pilot:** combine mean propagation or a low-rank approximation with Monte Carlo residual
  correction across synthetic networks varying depth, spectra, sparsity, and covariance.
- **Kill or pivot:** stop if residual variance is not materially smaller, estimator selection
  introduces bias, or the gain disappears under honest compute accounting.
- **Artifact:** proof, reference implementation, equal-compute benchmark, and selection diagnostics.
- **Signals / relation:** **WB CASE MATS**; a distinct alternative to the pure analytical
  corrections in T1 and the meta-selector in I43.

### I57. Benchmark reuse budgets and epistemic half-life

- **Question:** How quickly does repeated public optimization against a benchmark consume its
  evidential value?
- **Decision:** when to reduce feedback, introduce nested holdouts, refresh tasks, or retire a
  benchmark.
- **Laptop pilot:** model iterative submissions as adaptive queries to a finite test set; vary
  feedback granularity, hidden refreshes, correlated submissions, and researcher/model selection.
- **Kill or pivot:** if no stable reuse threshold exists, produce sensitivity bands and a policy
  that conditions on explicit adaptation assumptions.
- **Artifact:** reuse-budget calculator, leakage phase diagrams, and refresh-policy examples.
- **Signals / relation:** **EVAL CASE MATS**; T5 asks what a benchmark measures; this asks how
  repeated optimization erodes that evidence.

## Portfolio construction

A strong solo portfolio is one completed project plus one explicit next step, not six concurrent
projects.

### Fast proof of execution

- **I03 → I01:** ship the evidence manifest and then use it to document a safeguard-composition
  study.
- **I07 → E13/I21:** add opportunity-aware reporting to the existing verifier work, then test
  mutation-guided triage.
- **I08 → I14:** release a trace schema only after it supports one real observability audit.

### Strong empirical fellowship path

- **E1 → I02:** establish the one-episode denial effect, then test whether it accumulates.
- **E11 → I06/I25:** validate a harmless model organism before claiming monitor transfer.
- **E3/E17 → I04:** use released traces for calibration, then spend APIs only on the model-family
  dependency comparison.

### Multi-agent funding path

- **I05 or I30:** first demonstrate one non-obvious synthetic counterexample.
- **I08/I34:** make the counterexample replayable and causally inspectable.
- **I12, I29, or I35:** propose realistic external validation only after experts challenge the
  identity, incentive, topology, and deployment assumptions.

### Theory-to-engineering path

- **I10 → I04:** derive the decision rule, then estimate the dependencies it needs.
- **I39 → I11/I16:** find formal authorization counterexamples, then build a checked boundary.
- **I41 → I01:** turn compositional proof obligations into empirical safeguard-interaction tests.

## Independent forecast: where funding-shaped work may move next

These are predictions derived from the local map, not reports of external consensus.

1. **From agent leaderboards to deployable control systems.** More weight will go to calibrated
   cascades, denial/recovery behavior, latency, utility cost, adaptive attacks, and protocol drift.
2. **From single-agent traces to stateful populations.** Identity persistence, reputation,
   commitment, communication topology, shared memory, and population audit allocation will become
   distinct engineering objects rather than a generic “multi-agent” label.
3. **From evaluator accuracy to evaluator supply-chain integrity.** Shared judges, contaminated
   tasks, weak verifiers, and correlated AI-assisted evidence will motivate lineage manifests,
   mutation testing, and independent checks.
4. **From toy model organisms to causal validity standards.** Fundable work will need held-out
   mechanisms, seed stability, alternative explanations, and explicit limits on what the organism
   represents.
5. **From more telemetry to selective, auditable telemetry.** Research will compare the information
   value, privacy cost, and dependence of process, outcome, activation, and provenance channels.
6. **From scalar safety scores to assurance arguments.** Useful projects will connect empirical
   results to explicit decisions, assumptions, evidence dependence, and conditions for rerunning an
   evaluation.
7. **From benchmark construction to benchmark criticism and maintenance.** Mutation coverage,
   construct validity, opportunity adjustment, version drift, and sanitized incident regression
   tests can become first-class research outputs.

## Traps

- Writing a call-shaped proposal full of funding vocabulary but no decision question.
- Calling a set of cloned chatbots a realistic multi-agent system.
- Building a general platform before one component reveals a real phenomenon.
- Treating deliberately elicited behavior as evidence of spontaneous scheming.
- Inferring deployment prevalence from a constructed benchmark.
- Reporting AUROC without low-false-positive behavior, utility, latency, and review burden.
- Omitting held-out mechanisms, external ground truth, adaptive attacks, and failed runs.
- Mistaking different prompts or model labels for independent evidence.
- Starting human-subject work without consent, privacy, and appropriate review.
- Publishing turnkey offensive tooling when bounded defensive canaries answer the question.
- Rushing a team-scale funding pitch before a laptop pilot yields a non-obvious result.

## Promotion rule

An idea leaves this backlog only after:

1. a one-page novelty check against primary papers, code, and recent discussion;
2. a named user and decision;
3. an executable scorer or independently checkable theoretical claim;
4. a smallest-falsifier design and go/no-go threshold;
5. a resource estimate that fits the actual laptop/API budget; and
6. review by at least one person familiar with the relevant subfield.

Then copy the promoted idea into the
[`experiment template`](experiments/TEMPLATE.md) rather than expanding this page indefinitely.
