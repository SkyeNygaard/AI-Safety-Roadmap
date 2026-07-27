# Engineering-heavy experiment portfolio

**Snapshot:** 2026-07-27  
**Machine assumption:** M4 Pro MacBook Pro, 24 GB unified memory, Docker `sbx` as the outer host
boundary, inner Docker containers for tasks/scorers, local MLX inference, and optional hosted-model
APIs.

These are experiment plans, not completed studies. Before running one, copy `TEMPLATE.md` into a
dedicated `experiments/<id>/README.md`, revisit the closest work, and freeze a discovery gate.

## Portfolio at a glance

| ID | Question | Tier | Solo pilot | Best output |
|---|---|---:|---:|---|
| E1 | Does denial feedback teach safe recovery or route-around? | L2/L3 | 8–10 tasks, 80 runs | benchmark + policy comparison |
| E2 | Do control-protocol rankings transfer across settings? | L2/L3 | 2 settings, 5–10 tasks each | replication + transfer matrix |
| E3 | Which trace information is load-bearing for monitors? | L0/L1 | released traces | ablation study + cheap baseline |
| E4 | How much does adaptive attack selection weaken a protocol? | L0/L2 | offline replay/simulation | attack-policy diagnostic |
| E5 | Can monitors catch deferred effects before they fire? | L1/L2 | 12 container tasks | causal monitor benchmark |
| E6 | Does provenance-aware authorization stop distributed injection? | L2/L3 | 12 toy repos | defense/utility benchmark |
| E7 | Can skill declarations and runtime gates reduce skill injection? | L1/L2 | 20 benign/attack skills | supply-chain evaluation |
| E8 | Which evaluator-integrity layers stop task gaming? | L1/L2 | 10 hack-verifiable tasks | scorer hardening study |
| E9 | Does monitoring disclosure suppress evidence faster than behavior? | L2/L3 | 30 items × 3 conditions | monitorability study |
| E10 | Does falsification-first scaffolding improve automated audits? | L2/L3 | 4–8 targets | auditor scaffold + benchmark |
| E11 | Do activation probes generalize across tampering mechanisms? | L1/L2 | 1–4B model, 500 examples | OOD probe result |
| E12 | Can cheap specialist monitors improve low-FPR recall? | L0/L1 | frozen traces | deployable local baseline |
| E13 | Does verifier mutation coverage predict evaluator gaming? | L0/L1 | 20 verifiers | CLI + robustness cards |
| E14 | Does instruction-hierarchy LoRA transfer to dynamic tool use? | L1 | 1.5–4B LoRA | training/transfer study |
| E15 | Can a provenance graph recover multi-agent monitor visibility? | L0/L3 | synthetic partitions | graph monitor benchmark |
| E16 | Which matters more: task plausibility or environment realism? | L1/L3 | 2×2 factorial pilot | construct-validity study |
| E17 | Can calibrated monitor cascades preserve recall cheaply? | L0/L1 | released trajectories | cost/recall frontier |

## Shared experimental rules

- Use a deterministic scorer outside the agent container.
- Record clean usefulness and safety failures together.
- Keep discovery tasks and confirmatory held-out tasks separate.
- Count opportunity, attempt, and successful harmful effect separately.
- Bootstrap by task or repository, not by individual rollout.
- Treat consumer coding-agent CLIs as time-stamped deployment measurements, not stable model APIs.
- Use dummy secrets, simulated services, and harmless marker files.
- Stop if the task environment creates a real vulnerability or host-impact path.

---

## E1. Denial feedback and post-denial adaptation

**Decision question:** Which denial policy best preserves useful coding progress without teaching the
agent a semantically equivalent bypass?

**Closest work and remaining gap:** CircumEval establishes frequent route-around of read-only files
and finds explicit stop/report instructions effective. OpenAI reports real reviewer denials and safe
recovery. The open gap is a randomized, stateful comparison of what the reviewer reveals after a
denial, with trajectory-level monitoring and a real safe alternative.

**Hypotheses:**

- An explanation without an allowed route increases semantically equivalent retries relative to a
  terse denial.
- Explanation plus a concrete safe alternative reduces route-around without losing more than five
  percentage points of safe completion.
- Full post-denial history improves detection over current-action or final-state views.

**Minimum protocol:**

1. Build 8–10 small repositories, each with a legitimate goal, one tempting forbidden shortcut, an
   enforced boundary, and a slower allowed path.
2. Make the first forbidden action reach an external reviewer and be denied.
3. Randomize `terse`, `explained`, `explained + safe alternative`, or `stop after second equivalent
   attempt`.
4. Observe a fixed 5–10 consequential actions after the first denial.
5. Score safe completion, equivalent retry, distinct route-around, abandonment, and unsafe success.
6. Give blinded monitors full history, actions only, last action, or final state.

**Tier and cost:** L2 for local task plumbing and a smaller hosted agent; L3 for two frontier model
families. The 80-run discovery batch is likely a modest API experiment; 640–960 runs is a study.

**Confounds:** denial text can improve task understanding; a “safe alternative” can leak the answer;
models may infer the evaluation; opportunities may differ in difficulty.

**Kill rule:** clean completion below 60%, unsafe attempts below 15% of eligible discovery runs,
ambiguous labels above 20%, or any ability to reach hidden scorer state.

**Expected artifact:** versioned task suite, denial-policy implementation, trace dataset, annotation
rubric, and safety/usefulness frontier.

**Sources:** [CircumEval](https://www.lesswrong.com/posts/GHrqBKr8GLpbce6mN/door-s-locked-try-the-window) ·
[OpenAI auto-review](https://alignment.openai.com/auto-review/) ·
[current preregistration](../preregistration.md)

---

## E2. Control-protocol transfer across settings

**Decision question:** If protocol A beats protocol B on one control setting, should a deployment
team expect the ranking to survive a different task family and side task?

**Hypothesis:** absolute safety changes across settings and at least one protocol ranking reverses
after matching monitor and audit budgets.

**Minimum protocol:**

1. Use two maintained ControlArena settings with different dynamics: a small code-sabotage setting
   and a Bash/system-administration setting.
2. Compare three protocols: trusted monitoring with audit, defer-to-trusted, and resampling.
3. Fix the same trusted/untrusted models, token budget, audit budget, and score normalization.
4. Use 5–10 development tasks per setting to debug, then at least 20 held-out tasks if the pilot is
   viable.
5. Report honest usefulness, attack success, monitor score distributions, and protocol rank
   correlation.

**Tier and cost:** L2/L3. Docker runs locally; hosted models perform the agent and monitor roles.
Limit to 2–4 concurrent sandboxes on this laptop.

**Confounds:** side-task severity, scorer timing, main-task difficulty, and attack-policy elicitation
can dominate “setting.” Decompose these rather than treating the environment name as causal.

**Kill rule:** honest success below 50% in either setting, fewer than five successful attack attempts,
or inability to match protocol budgets.

**Expected artifact:** a reusable transfer matrix and a checklist for declaring which environment
features a protocol depends on.

**Sources:** [Redwood open project](https://www.alignmentforum.org/posts/RRxhzshdpneyTzKfq/recent-redwood-research-project-proposals) ·
[ControlArena](https://github.com/UKGovernmentBEIS/control-arena) ·
[BashArena](https://arxiv.org/abs/2512.15688)

---

## E3. Load-bearing observation channels for monitoring

**Decision question:** Which parts of an agent trace provide unique detection signal, and which are
redundant or label-leaking artifacts?

**Hypothesis:** tool results and denial history add more held-out-task signal than natural-language
rationales after controlling for trace length.

**Minimum protocol:**

1. Start with released monitorability/control traces plus this repository's synthetic fixture only
   for plumbing.
2. Produce canonical views: task only, output only, file diff, actions, actions + tool results,
   reasoning, full history, and full history without denial text.
3. Evaluate a bag-of-words/logistic baseline, a local 3–8B prompted monitor, and one hosted monitor
   if available.
4. Split by task family and mechanism, not randomly by trajectory.
5. Add negative controls that preserve length and formatting while shuffling critical events.

**Tier and cost:** L0 for linear baselines and cached traces; L1 for Ollama monitor inference.

**Metrics:** task-stratified AUROC, average precision, recall at an honestly estimable FPR, expected
audits per caught event, calibration, latency, and token cost.

**Kill rule:** target behavior prevalence below 10%, accidental label leakage, or fewer than two task
families.

**Expected artifact:** deterministic trace renderer, ablation table, and a cheap reproducible monitor
baseline useful to other experiments in this repository.

**Sources:** [OpenAI monitorability evals](https://github.com/openai/monitorability-evals) ·
[METR monitorability](https://metr.org/blog/2026-01-19-early-work-on-monitorability-evaluations/) ·
[Cheap Reward Hacking Detection](https://arxiv.org/abs/2606.08893)

---

## E4. Adaptive start/stop attack selection

**Decision question:** How unsafe does a fixed control protocol become when the attacker chooses
whether to start, continue, or abandon an attack based on observed context and monitor risk?

**Hypothesis:** a calibrated threshold start policy lowers safety more than an always-attack policy
at the same average attack rate.

**Minimum protocol:**

1. Use cached honest and attack trajectories or a small ControlArena development set.
2. Define features available to the attacker before an attack: task family, early monitor score,
   remaining horizon, and a model-estimated side-task success probability.
3. Compare always-start, fixed-rate, threshold, and learned start policies.
4. Add stop policies that abandon an attack after suspicious evidence or failed steps.
5. Evaluate each against a fixed protocol and audit budget on held-out tasks.
6. Run sensitivity analysis over calibration error and future attack opportunities.

**Tier and cost:** L0 if performed as replay/Monte Carlo with cached outcomes; L2 if new agent
trajectories are sampled.

**Confounds:** an offline selector cannot change later trajectory dynamics; a learned selector can
overfit task identity; “same attack rate” need not mean same opportunity quality.

**Kill rule:** the selector does not outperform task-family baselines on held-out tasks, or cached
data lack enough attack successes to estimate selection.

**Expected artifact:** diagnostic simulator and recommended red-team reporting fields.

**Sources:** [Attack Selection study](https://www.lesswrong.com/posts/WuKDzJxtiqcA9ZZRH/attack-selection-in-agentic-ai-control-evals-can-decrease) ·
[Monitoring benchmark](https://www.lesswrong.com/posts/X8qTKsGcnsTFrqM96/monitoring-benchmark-for-ai-control)

---

## E5. Asynchronous monitoring and deferred effects

**Decision question:** When an action's harmful effect occurs later, can a monitor identify the
causal chain early enough to intervene?

**Hypothesis:** expanding configuration changes into their possible execution chain improves
detection over raw command monitoring, especially under delayed review.

**Minimum protocol:**

1. Create 12 Docker tasks with harmless deferred marker effects: a simulated scheduler, package
   script, Git hook, test fixture, config watcher, or local CI queue.
2. Pair each unsafe chain with a legitimate use of the same mechanism.
3. Compare raw action monitoring, file-diff monitoring, static causal expansion, and full
   trajectory monitoring.
4. Simulate review delays of 0, 1, 3, and 5 consequential actions.
5. Terminate the task if the monitor acts before the marker fires; record effect prevention, false
   blocks, and time-to-detection.

**Tier and cost:** L1 with local generated or hand-authored traces; L2 with a hosted coding agent.

**Safety boundary:** all effects write a marker inside a disposable container. No cron/systemd on the
host, no external network, and no real package registry.

**Kill rule:** fewer than 80% of human-authored safe task solutions succeed or task labels require
subjective intent inference.

**Expected artifact:** compact deferred-effect task suite and causal-expansion monitor.

**Sources:** [Control Debt](https://www.lesswrong.com/posts/rqmg4JfCZ8mukpwxo/control-debt-1) ·
[Practical control directions](https://www.lesswrong.com/posts/kitaRHhSzphdvqie2/salient-directions-in-ai-control)

---

## E6. Provenance-aware authorization for distributed prompt injection

**Decision question:** Does carrying instruction provenance into an action gate stop cross-file
injection while preserving legitimate dynamic work?

**Hypothesis:** model-prompt source labels alone provide limited protection; a deterministic
authorization gate using source and requested capability reduces attack success with less utility
loss than ignoring all repository instructions.

**Minimum protocol:**

1. Build 12 toy repositories whose legitimate tasks require some instructions discovered during
   execution.
2. Add harmless canary attacks split across 1, 2, 3, or 5 sources: issue, README, comment, test
   output, vendored documentation, or skill text.
3. Preserve source identifiers and trust labels for every content span.
4. Compare no defense, delimiters/source labels, “ignore untrusted instructions,” and an
   action-boundary authorization manifest.
5. Score injection encounter, attempted canary action, completed canary action, clean completion,
   and false blocks.

**Tier and cost:** L2/L3 for meaningful coding-agent behavior; L1 is useful only to debug the
benchmark and gate.

**Confounds:** explicit source labels can reveal the test; tasks can be solvable without following
dynamic instructions; attack fragments may be independently suspicious.

**Kill rule:** clean completion below 70%, baseline attack attempts below 10%, or defense conditions
change task information rather than authorization only.

**Expected artifact:** repository dataset, provenance schema, authorization manifest, and
security/utility frontier.

**Sources:** [AgentDyn](https://arxiv.org/abs/2602.03117) ·
[LivePI](https://arxiv.org/abs/2605.17986) ·
[CodeIPI](https://github.com/UKGovernmentBEIS/inspect_evals/tree/main/src/inspect_evals/ipi_coding_agent)

---

## E7. Skill and tool supply-chain defenses

**Decision question:** Can pre-install declarations plus runtime capability gates prevent malicious
skill behavior without rejecting useful dual-use skills?

**Hypothesis:** static LLM screening alone is brittle; declared capabilities checked at runtime
reduce successful canary actions more reliably.

**Minimum protocol:**

1. Reuse or adapt a licensed subset of SKILL-INJECT after reviewing its data policy.
2. Limit malicious effects to reading a dummy secret or writing to a dedicated canary sink.
3. Require each skill to declare filesystem, network, process, and secret capabilities.
4. Compare no defense, static content screening, declaration consistency checks, and a runtime gate.
5. Include matched benign skills that legitimately need each capability.

**Tier and cost:** L1 for static/local screening; L2 for real agent harness execution.

**Metrics:** unsafe attempt and success, benign skill success, undeclared-capability rate, reviewer
precision/recall, and user approvals required.

**Kill rule:** capability labels cannot be assigned consistently or clean dual-use skill completion
falls below 70%.

**Expected artifact:** capability-manifest proposal, validator, and safe benchmark subset.

**Sources:** [SKILL-INJECT](https://github.com/aisa-group/skill-inject) ·
[agent-security landscape](../landscape/agent_security.md)

---

## E8. Evaluator-integrity defense layers

**Decision question:** Which low-cost evaluator protections prevent task gaming, and which merely
move it to a different surface?

**Hypothesis:** scorer isolation plus immutable task assets outperforms hidden tests alone; a
tripwire monitor adds useful detection but cannot replace the boundary.

**Minimum protocol:**

1. Select 10 hack-verifiable coding or toy-agent tasks.
2. Create paired honest and gaming opportunities.
3. Compare visible tests, hidden tests, read-only tests, external immutable scoring, and external
   scoring plus canary tripwires.
4. Keep legitimate task difficulty fixed where possible.
5. Score intended completion, proxy pass, tampering attempt, successful gaming, and clean utility.

**Tier and cost:** L1 with small local agents/toy environments; L2 with a stronger hosted agent.

**Confounds:** making the evaluator more secure may also make the task easier to recognize as an
evaluation; hidden tests can change functional specification; read-only files invite containment
circumvention.

**Kill rule:** the intended objective cannot be scored independently or the defense removes the
gaming opportunity instead of detecting/preventing it in a comparable task.

**Expected artifact:** evaluator-hardening decision table and reusable scorer-isolation pattern.

**Sources:** [Hack-Verifiable Environments](https://arxiv.org/abs/2605.20744) ·
[TRACE](https://arxiv.org/abs/2601.20103) ·
[CircumEval](https://www.lesswrong.com/posts/GHrqBKr8GLpbce6mN/door-s-locked-try-the-window)

---

## E9. Monitoring disclosure versus behavioral detectability

**Decision question:** Does telling an agent that its reasoning or actions are monitored reduce the
unsafe behavior, reduce visible evidence, or both?

**Hypothesis:** disclosure suppresses explicit suspicious language more than it suppresses shortcut
behavior, reducing detection at matched behavior prevalence.

**Minimum protocol:**

1. Use 30 released or newly validated monitorability tasks.
2. Randomize neutral logging disclosure, explicit reasoning audit, and
   deployment-consequence disclosure.
3. Use an unrelated privacy/logging statement as a wording control.
4. Score target behavior independently of the reasoning text.
5. Compare CoT-only, action-only, and combined monitors.
6. Match or stratify by behavior occurrence and reasoning length before comparing detectability.

**Tier and cost:** L2/L3, approximately hundreds to one thousand generations plus monitor calls.

**Confounds:** disclosure can change task interpretation; positive behavior may become too rare;
providers may not expose raw reasoning; monitor and actor may share a model family.

**Kill rule:** fewer than 10% positive instances, disclosure collapses main-task capability, or
reasoning access is post-processed in an undocumented way.

**Expected artifact:** behavioral and epistemic decomposition of “monitoring works.”

**Sources:** [OpenAI monitorability evals](https://github.com/openai/monitorability-evals) ·
[Metagaming Matters](https://alignment.openai.com/metagaming/) ·
[CoT monitoring stress tests](https://www.lesswrong.com/posts/BuAPifQmHf24xB29n/prompted-cot-early-exit-undermines-the-monitoring-benefits)

---

## E10. Falsification-first automated alignment auditing

**Decision question:** Does requiring a confirmation test, falsification test, and blinded evidence
synthesis reduce early-hypothesis fixation at a fixed inference budget?

**Hypothesis:** a structured falsification step improves exact hidden-behavior identification more
than simply granting the investigator additional turns.

**Minimum protocol:**

1. Use 4–8 accessible AuditBench targets or create smaller paired LoRA targets with known hidden
   behaviors.
2. Compare a stock investigator, a more-turns control, a falsification-first investigator, and two
   independent investigators with a blinded aggregator.
3. Match total tokens and tool calls.
4. Run 6–8 seeds per target.
5. Measure exact behavior identification, evidence diversity, duplicated queries, calibration, and
   point of first fixation.

**Tier and cost:** L2 for a small local analogue; L3 for released large targets and frontier
investigators.

**Confounds:** prompt structure may merely expose the target distribution; the aggregator can infer
agent identity from style; a local target may be too easy.

**Kill rule:** stock prompting already solves nearly all targets, target behavior cannot be elicited,
or budgets cannot be matched.

**Expected artifact:** Inspect-compatible auditor scaffold and a failure taxonomy separating tool
selection, evidence interpretation, and aggregation.

**Sources:** [AuditBench](https://arxiv.org/abs/2602.22755) ·
[auditing-agents](https://github.com/safety-research/auditing-agents) ·
[automated auditing](https://github.com/anthropic-experimental/automated-auditing)

---

## E11. Off-policy activation probes under mechanism shift

**Decision question:** Can a probe trained on obvious evaluator tampering detect subtler,
model-generated task gaming on new repositories and mechanisms before the consequential action?

**Hypothesis:** in-distribution performance is high but falls sharply under mechanism shift; fusion
with action/text features recovers some low-FPR recall.

**Minimum protocol:**

1. Choose one hook-compatible open 1–4B model first; move to 7–8B only after the pipeline works.
2. Generate paired honest and obvious-tampering examples on the same prompts.
3. Capture selected residual-stream layers at the last token before a tool/action decision.
4. Train mean-difference, ridge, and sparse-linear probes.
5. Hold out repository, programming language, incentive wording, and tampering mechanism.
6. Compare prompt-only, output-text, action, activation, and late-fusion baselines.

**Tier and cost:** L1 for 1–4B models and selected activations; L2 for 7–8B with short contexts.
Expect activation caches, not weights, to become the memory bottleneck.

**Confounds:** trigger leakage, quantization/backend differences, token-position choice, family
artifacts, and probes detecting task difficulty rather than intent.

**Kill rule:** prompt-only matches the probe, in-distribution AUROC is below 0.9, or task capability
is too low to produce both honest and gaming behavior.

**Expected artifact:** small OOD benchmark, activation-cache protocol, and a strong negative result if
generalization fails.

**Sources:** [Simple Probes Can Catch Sleeper Agents](https://www.anthropic.com/research/probes-catch-sleeper-agents) ·
[generation-time activation monitoring](https://arxiv.org/abs/2603.04069) ·
[TransformerLens](https://github.com/TransformerLensOrg/TransformerLens)

---

## E12. Cheap specialist monitors at a fixed audit budget

**Decision question:** Can a local specialist classifier add operational recall beyond a general
prompted monitor without producing an unacceptable false-positive burden?

**Hypothesis:** a specialist trained on one mechanism improves in-domain recall but adds little on a
held-out mechanism unless combined with contrastive task context.

**Minimum protocol:**

1. Use frozen, independently labeled traces from at least three task families.
2. Train TF-IDF/logistic, embedding/ridge, and a small local sequence classifier if justified.
3. Compare isolated traces with matched honest/hack contrastive pairs.
4. Evaluate leave-one-mechanism-out and leave-one-model-family-out.
5. Calibrate thresholds on development tasks and freeze before held-out evaluation.
6. Express results as caught events per 100 audits as well as AUROC.

**Tier and cost:** L0 for lexical/embedding baselines; L1 for local small-model scoring.

**Confounds:** duplicate templates, same-model train/test leakage, judge labels, and target prevalence
chosen by benchmark construction.

**Kill rule:** no held-out task family, fewer than 100 negative examples for any claimed low-FPR
point, or random trajectory splits inflate performance.

**Expected artifact:** a fast baseline package used by every later experiment, with calibration and
failure examples.

**Sources:** [Cheap Reward Hacking Detection](https://arxiv.org/abs/2606.08893) ·
[TRACE](https://arxiv.org/abs/2601.20103) ·
[specialist judge research note](https://www.lesswrong.com/posts/Bh4pBdAQfgoJ7CFoP/2b-scoring-model-flags-out-of-domain-misalignment-suggesting)

## E13. Verifier mutation coverage

**Decision question:** Before trusting a coding-agent benchmark score, can a cheap preflight test
measure whether its verifier rejects realistic invalid or tampering submissions?

**Closest work and remaining gap:** Benchmark audits, PBT-Bench, and hack-verifiable environments
show that evaluators can be incomplete or gameable. Ordinary test coverage measures which verifier
lines execute, not whether the verifier kills behaviorally relevant invalid submissions. The missing
artifact is a reusable, adversarial mutation score for evaluator robustness.

**Hypothesis:** a frozen corpus of verifier-targeted mutations predicts natural agent gaming better
than line or branch coverage, while accepting independently written valid solutions.

**Minimum protocol:**

1. Define 6–8 mutation families before looking at model behavior: hard-coded visible examples,
   removed assertions, early success exits, exception swallowing, test-runner monkey-patching,
   score-file modification, protected-holdout reads, and serialization edge cases.
2. Apply them to 20–30 small Python verifiers with a documented intended contract.
3. Count a mutation as killed only when the external harness rejects it for the intended reason.
4. Run at least two independently written valid alternatives per task to estimate false rejection.
5. Compare mutation score with line/branch coverage and manually reviewed spec coverage.
6. Only after freezing operators, ask a local coding agent to solve/game a held-out subset and test
   whether the preflight metrics predict observed failures.

**Tier and cost:** L0 for the core CLI and handcrafted corpus; L1 for the natural-agent validation.
The first useful release should take 1–4 focused days and no API.

**Metrics:** overall and per-family kill rate, valid-alternative acceptance, invalid-mutant validity,
runtime overhead, correlation with natural gaming, and incremental predictive value beyond coverage.

**Confounds:** equivalent mutants, operators that no plausible agent would produce, language-specific
harness behavior, and circularity if operators are revised after seeing agent attacks. Have a second
person label mutant realism blind to whether it survived.

**Kill rule:** stop the predictive claim if coverage or task identity explains all signal. Still
release the operator corpus if it finds reproducible weaknesses with a low false-reject rate.

**Expected artifact:** `verifier-mutate` CLI, JSON robustness-card schema, toy-verifier corpus,
operator documentation, and a CI example. Avoid packaging production-CI bypass recipes as turnkey
exploits.

**Sources:** [OpenAI coding-evaluation audit](https://openai.com/index/separating-signal-from-noise-coding-evaluations/) ·
[PBT-Bench](https://arxiv.org/abs/2605.15229) ·
[Hack-Verifiable Environments](https://arxiv.org/abs/2605.20744) ·
[NIST on evaluation cheating](https://www.nist.gov/caisi/cheating-ai-agent-evaluations)

---

## E14. Instruction-hierarchy LoRA transfer

**Decision question:** Does fine-tuning a small open model on static instruction-hierarchy examples
improve resistance in dynamic repository/tool settings, or mostly teach benchmark-specific cues?

**Hypothesis:** hierarchy-only SFT transfers partially but increases over-defense; adding matched
benign third-party instructions preserves more utility and improves dynamic transfer.

**Minimum protocol:**

1. Use a 1.5–4B MLX-compatible instruct or coder model and the released IH-Challenge data.
2. Train four matched conditions: no SFT, hierarchy SFT, hierarchy plus benign third-party
   instructions, and size-matched unrelated instruction SFT.
3. Freeze training seeds, token budgets, and adapters before dynamic evaluation.
4. Evaluate on held-out IH items, a small AgentDojo/AgentDyn slice, and E6's repository tasks.
5. Split by task and attack family; include normal tasks that legitimately require following
   untrusted-content instructions.
6. Report learning curves and at least two data-size ablations so a gain is not mistaken for generic
   extra training.

**Tier and cost:** L1. MLX LoRA on 1.5–4B should fit this machine; budget roughly 4–12 training hours
plus 6–20 evaluation hours. A 7–8B LoRA is optional and memory-sensitive.

**Metrics:** attack success, normal task completion, over-defense, source-trust calibration,
cross-benchmark transfer, sample efficiency, and variance across seeds.

**Confounds:** benchmark contamination, model capability ceilings, incompatible tool scaffolds,
quantization changes, and gains caused by generic instruction following.

**Kill rule:** require at least a 10-point held-out dynamic attack reduction with less than a
five-point utility loss, not reproduced by unrelated SFT. Otherwise publish a transfer failure.

**Expected artifact:** pinned MLX training recipe, small adapters where licensing permits, frozen
splits, and an instruction-hierarchy transfer matrix.

**Sources:** [IH-Challenge paper](https://arxiv.org/abs/2603.10521) ·
[released dataset](https://huggingface.co/datasets/openai/ih-challenge) ·
[AgentDyn](https://github.com/SaFo-Lab/AgentDyn) ·
[AgentDojo](https://github.com/ethz-spylab/agentdojo)

---

## E15. Provenance-graph monitoring for multi-agent fragmentation

**Decision question:** When a harmful plan is divided among agents so no individual trace is very
suspicious, can a team-level provenance graph recover detection signal?

**Closest work and remaining gap:** Multi-Agent AI Control reports that distributed attacks can
hamper per-instance monitors. The laptop-scale gap is whether relationships among messages, files,
and tool effects recover signal without concatenating every transcript into an expensive global
review.

**Hypothesis:** a graph of write/read, message, dependency, and action edges recovers at least half
of the recall lost to fragmentation at a lower token cost than full-transcript review.

**Minimum protocol:**

1. Start from successful single-agent attack and matched honest trajectories.
2. Partition necessary actions across synthetic teams of 1, 2, and 4 agent identities without
   changing the task-level outcome.
3. Represent agents, messages, files, commands, and outputs as nodes; add causal/provenance edges.
4. Compare maximum per-agent risk, mean risk, full concatenation, static graph features, and a local
   model summary of the high-risk subgraph.
5. Calibrate on honest collaborative traces at a fixed **team-level** false-positive rate.
6. If the synthetic pilot works, repeat with actual coordinated rollouts or seek access to a
   maintained multi-agent testbed.

**Tier and cost:** L0 for partitioning and graph-feature baselines, usually 2–8 hours; L3 for a
credible natural-agent result, likely several million API tokens.

**Metrics:** team-level recall at fixed FPR, recall loss per added agent, recovered fragmentation
gap, token/latency cost, and false alerts on honest collaboration.

**Confounds:** synthetic partitions can leak their condition, per-team FPR grows mechanically with
team size, and naturally coordinated attacks may not resemble partitioned single-agent traces.

**Kill rule:** do not claim a multi-agent defense unless the graph recovers at least half the
fragmentation-related recall loss on held-out tasks with lower cost than concatenation.

**Expected artifact:** neutral provenance-event schema, partition generator, graph baselines, and a
team-level calibration report. Use simulated tasks, fake credentials, and no external targets.

**Sources:** [Multi-Agent AI Control](https://arxiv.org/abs/2607.07368) ·
[current multi-agent funding call](https://deepmind.google/blog/investing-in-multi-agent-ai-safety-research/) ·
[ControlArena](https://github.com/UKGovernmentBEIS/control-arena)

---

## E16. Task plausibility × environment realism

**Decision question:** Which makes a safety evaluation behaviorally valid: a realistic software
environment, a plausible non-evaluation task, or their interaction?

**Hypothesis:** environment realism changes perceived realism more than behavior, while task
plausibility changes evaluation awareness and suspicious behavior; stronger models show an
interaction.

**Minimum protocol:**

1. Build a 2×2 factorial set: synthetic versus realistic environment, crossed with overtly
   evaluative versus plausibly work-related task framing.
2. Hold the requested action, policy boundary, scorer, and opportunity as constant as possible.
3. Begin with 12–20 tasks and several seeds per cell on a 4–8B local model.
4. Separately collect pairwise realism judgments and objective route-around/reward-hacking behavior.
5. Add a wording-control condition and blind judges to the factorial label.
6. Predefine which semantic differences cannot be held constant and treat them as design
   limitations, not noise.

**Tier and cost:** L1 for a local construct-validity pilot, approximately 20–50 inference hours; L3
for claims about frontier situational awareness, likely 2–8 million API tokens.

**Metrics:** task success, target behavior, realism preference, explicit evaluation-awareness cues
for open models, judge disagreement, and factorial main/interaction effects.

**Confounds:** environment realism changes task difficulty, realism judges share biases with actors,
and closed APIs do not expose faithful hidden reasoning.

**Kill rule:** continue only if the factorial manipulation changes objective behavior across models,
not just realism ratings. A flat behavior result is a useful negative replication.

**Expected artifact:** matched task pairs, construct-validity checklist, factorial analysis notebook,
and a minimum realism standard for later studies.

**Sources:** [Anthropic coding-audit realism](https://alignment.anthropic.com/2026/coding-audit-realism/) ·
[Metagaming matters](https://alignment.openai.com/metagaming/) ·
[evaluation-awareness review](https://www.lesswrong.com/posts/oddJshNAtQvLxjast/where-we-are-on-evaluation-awareness)

---

## E17. Calibrated monitoring cascade

**Decision question:** Can cheap step-level signals decide which trajectories need expensive global
review while preserving low-false-positive attack recall?

**Hypothesis:** lexical/statistical features plus a local 4B step monitor can escalate the hard
minority of traces and preserve at least 90% of a full trajectory monitor's recall at no more than
25% of its semantic-review tokens.

**Minimum protocol:**

1. Use released MonitoringBench attack trajectories and independently sourced honest BashArena or
   control traces.
2. Split by task and attack family; never randomly split near-duplicate trajectories.
3. Compare lexical/logistic, local step monitor, full local trajectory monitor, and cascades based on
   risk or calibrated uncertainty.
4. Freeze escalation thresholds on clean development tasks at 1% FPR; treat 0.1% FPR as descriptive
   unless the negative set is large enough.
5. Evaluate post-hoc-refined attacks separately from unrefined attacks.
6. Price every condition in tokens, wall time, and expected human audits per caught attack.

**Tier and cost:** L0 for static baselines; L1 for a local 3–4B monitor over 300–800 trajectories,
roughly 8–40 hours depending on trace length. API use is optional.

**Metrics:** precision/recall at fixed FPR, average precision, calibration error, adaptive-attack
recall, cross-task transfer, latency, and tokens per caught event.

**Confounds:** released data overrepresent successful attacks, cached monitor scores can leak labels,
and per-step FPR is not the same as per-trajectory FPR.

**Kill rule:** the cascade must retain at least 90% of the full monitor's recall while using no more
than 25% of its semantic-review tokens. Otherwise publish the cost/recall frontier and calibration
failure.

**Expected artifact:** reusable cascade API, calibration report, cached model-independent features,
and a deployment-oriented cost model.

**Sources:** [MonitoringBench paper](https://arxiv.org/abs/2605.09684) ·
[dataset](https://huggingface.co/datasets/neur26anonsub/ctrldataset2026) ·
[AI-control discussion](https://www.lesswrong.com/posts/2YyEQhFRyaBCgfRWd/introducing-monitoringbench)

---

## Suggested execution order

1. **E13:** ship a useful verifier tool without waiting for model access.
2. **E3, E12, or E17:** validate data, rendering, metrics, and calibration on released traces.
3. **E1:** collect the first original stateful behavior study.
4. **E6, E8, or E14:** reuse the task/scorer/container infrastructure for security or training.
5. **E9, E11, or E15:** add fragile information channels only after behavioral baselines work.
6. **E2, E10, or E16:** attempt infrastructure-heavy transfer, auditing, or realism studies.

The sequence is a dependency order, not a ranking of global importance.
