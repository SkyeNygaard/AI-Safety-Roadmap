# Theory-heavy experiment portfolio

**Snapshot:** 2026-07-27  
**Machine assumption:** M4 Pro MacBook Pro with 24 GB unified memory  
**Status:** handoff-ready plans, not completed studies

The cards below are scoped for one researcher. Each combines a formal claim with a falsification
route that fits on the assumed laptop. A local 0.5–4B parameter model is realistic for repeated
inference; an 8B quantized model is possible for small smoke tests, but retaining many layer
activations will be memory-constrained. Any hosted-model or rented-GPU extension is optional and
must follow a successful local pilot.

Before starting a card, copy `TEMPLATE.md` into an experiment directory, repeat the novelty search,
freeze the discovery gate, and record any change to the confirmatory hypothesis.

## Portfolio at a glance

| ID | Project | Proof need | Simulation need | External data need | Solo pilot |
|---|---|---|---|---|---:|
| T1 | ARC WhestBench estimator | useful, not required | required | none | 2–4 weeks |
| T2 | Correlated-evidence safety cases | required | required | optional | 4–7 weeks |
| T3 | Formal provenance and authorization | required | required | synthetic only | 4–8 weeks |
| T4 | Corrigibility in toy POMDPs | required | required | none | 5–8 weeks |
| T5 | Safety-benchmark construct validity | optional | required | required | 3–6 weeks |
| T6 | Rare-event estimation under mode misspecification | useful | required | generated | 4–7 weeks |
| T7 | Debate and oversight-budget allocation | useful | required | optional | 4–7 weeks |
| T8 | Reward-hacking phase transitions | required | required | generated | 5–9 weeks |
| T9 | Situational awareness versus generic OOD detection | optional | required | generated | 4–7 weeks |
| T10 | Split-proof coalitional economics | required | required | none | 6–10 weeks |

## Shared validity rules

- State which deployment decision the abstraction could inform and which parts of deployment it
  omits.
- Compare every proposed method with a simple baseline at matched compute or information.
- Separate discovery seeds and design choices from frozen confirmatory seeds.
- For a theorem, test its assumptions automatically over generated instances and search for minimal
  counterexamples outside those assumptions.
- For a simulation, report phase diagrams and sensitivity, not only a favorable parameter setting.
- Treat repeated runs from one generated environment as dependent.
- Use AI tools to search, code, and attempt counterexamples, but independently check every
  load-bearing derivation.
- Publish a null result when the preregistered test was informative.

---

## T1. ARC WhestBench: covariance corrections or counterexamples

**Time-sensitive note:** The
[ARC White-Box Estimation Challenge](https://www.aicrowd.com/challenges/arc-white-box-estimation-challenge-2026)
lists Phase 1 as ending **2026-07-31** and Phase 2 as running **2026-08-01 through 2026-09-19**.
Verify the live page before planning around those dates. The official workflow already uses `uv`,
runs in a standardized CPU-only environment, and permits LLM-assisted development.

**Decision question:** Can a tractable white-box estimator exploit network structure to predict
mean activations more accurately per FLOP than sampling, and can its failure boundary be stated
precisely?

**Needs**

- **Proof:** Derive the proposed moment or covariance correction in at least one analytically
  solvable case, or construct a parameterized counterexample to an existing estimator.
- **Simulation:** Required. Use the official starter kit and a separate local generator.
- **Data:** No external dataset; networks and Gaussian inputs are generated.
- **Compute:** CPU and memory fit the laptop. Respect the challenge's analytical FLOP accounting.

**Confirmatory hypotheses**

- **H1:** A frozen low-rank cross-neuron covariance correction reduces median final-layer MSE by at
  least 5% relative to the official mean-propagation baseline at matched effective compute on
  unseen generated networks.
- **H2:** Any improvement is not confined to one depth: it occurs on at least 60% of held-out
  networks at both moderate and maximum test depths.
- **Disconfirming result:** The correction loses to mean propagation or equal-compute Monte Carlo,
  or its gain vanishes after fresh seeds are generated.

**Protocol**

1. Install and run the official starter estimator unchanged; record package version and commit.
2. Generate a development suite stratified by width, depth, weight spectrum, and seed. Keep a
   second seed list hidden from method development.
3. Implement equal-compute Monte Carlo, official mean propagation, and any available covariance
   propagation baseline.
4. Derive one correction before inspecting confirmatory results. Candidate mechanisms are low-rank
   covariance retention, cumulant truncation, or adaptive projection based only on weights.
5. Profile every operation through the official FLOP counter. Do not exploit accounting gaps.
6. Run ablations that remove rank selection, cross-layer state, and spectral conditioning.
7. Freeze code, run the hidden local suite once, then package a challenge submission if it passes.
8. Independently search for structured weight matrices on which the correction fails.

**Metrics**

- Challenge score and final-layer MSE.
- All-layer MSE and error growth by depth.
- Median paired relative MSE versus each baseline, with a network-level bootstrap interval.
- Fraction of networks improved, effective FLOPs, wall time, and peak memory.
- Worst-case error within each predeclared network stratum.

**Confounds and validity threats**

- Public leaderboard overfitting; noisy Monte Carlo reference targets; hidden differences between
  local and official FLOP accounting; tuning to random initialization rather than trained
  structure; using depth or seed information unavailable to the estimator.

**Go/no-go**

- **Go:** The official baseline reproduces within 2% of its documented local score, the correction
  passes all contract checks, and H1 holds on the hidden local suite.
- **No-go/pivot:** After two principled correction families, neither improves median MSE. Pivot to
  publishing a minimal counterexample family and an error-decomposition result rather than further
  leaderboard tuning.

**Expected outputs**

- Valid `estimator.py`, frozen local benchmark seeds, derivation note, ablation table, challenge
  write-up, and either an improved algorithm or a reusable counterexample.

**References**

- [WhestBench challenge and rules](https://www.aicrowd.com/challenges/arc-white-box-estimation-challenge-2026)
- [ARC: Competing with sampling](https://www.alignment.org/blog/competing-with-sampling/)
- [Mechanistic estimation for random products](https://www.alignment.org/blog/mechanistic-estimation-for-expectations-of-random-products/)
- [ARC Autumn 2026 MATS stream](https://www.matsprogram.org/stream/arc)

---

## T2. Correlation-aware evidence aggregation for safety cases

**Decision question:** How much confidence can several favorable evaluations justify when they
share models, prompts, judges, training data, or an unobserved failure mechanism?

**Needs**

- **Proof:** Required. Establish coverage or partial-identification bounds for at least one
  dependence class.
- **Simulation:** Required for calibration and sensitivity.
- **Data:** Synthetic first; one public multi-evaluation dataset is optional and illustrative.
- **Compute:** CPU only.

**Confirmatory hypotheses**

- **H1:** Under a preregistered latent common-cause data generator, an independence model has
  materially sub-nominal 90% interval coverage, while a dependence-aware model reaches 85–95%
  coverage across held-out campaigns.
- **H2:** A value-of-information policy that selects a test from a different failure-mechanism
  family has lower posterior-risk estimation regret than selecting the individually most accurate
  but redundant test.
- **Disconfirming result:** Dependence-aware intervals either under-cover as badly as independence
  or are so wide that they cannot distinguish any candidate deployment decision.

**Protocol**

1. Write a small claim-argument-evidence graph for a toy scheming or control safety case.
2. Specify shared latent failures: evaluation awareness, judge bias, distribution shift, and
   monitor blind spots.
3. Generate campaigns with known event probability and varying within-family correlation.
4. Fit three frozen models: naive independent Bernoulli, exchangeable beta-binomial, and a
   hierarchical latent-cause model.
5. Derive a robust upper bound when only marginal error rates and a maximum dependence parameter
   are known.
6. Evaluate calibration on unseen campaigns and under misspecified latent structure.
7. Compare greedy accuracy, greedy entropy reduction, and diversification-aware next-test
   selection.
8. If a suitable public result table exists, map it into the graph as a worked example without
   claiming that the toy prior is a deployment-risk estimate.

**Metrics**

- Interval coverage and width, Brier score, log score, and false-assurance rate.
- Error in the posterior upper risk bound.
- Value-of-information regret and number of distinct failure families selected.
- Sensitivity to priors, latent-cause prevalence, and correlation bounds.

**Confounds and validity threats**

- Priors can manufacture confidence; public results may not be independent experimental units;
  safety-case nodes may be defined to favor the model; pairwise correlation does not determine
  higher-order dependence; absence of observed failures is not proof of a tiny rate.

**Go/no-go**

- **Go:** Coverage is calibrated on the generator and at least one realistic dependence range
  yields a decision-relevant interval narrower than the trivial bound.
- **No-go/pivot:** All defensible assumptions yield an essentially uninformative interval. Publish
  the resulting impossibility or sample-size requirement rather than introducing stronger hidden
  assumptions.

**Expected outputs**

- Formal model, theorem or bound, simulation package, sensitivity dashboard, and a worked
  safety-case fragment with an explicit “assumptions not evidenced” table.

**References**

- [UK AISI Alignment Team research agenda](https://www.alignmentforum.org/posts/tbnw7LbNApvxNLAg8/uk-aisi-s-alignment-team-research-agenda)
- [Toward Safety Cases for AI Scheming](https://www.alignmentforum.org/posts/FXoEFdTq5uL8NPDGe/toward-safety-cases-for-ai-scheming-1)
- [Guaranteed Safe AI framework](https://arxiv.org/abs/2405.06624)
- [Automated Alignment Is Harder Than You Think](https://www.lesswrong.com/posts/gpuYFbMNH8PJXpmny/automated-alignment-is-harder-than-you-think-1)

---

## T3. Formal provenance and delegated authorization for tool agents

**Decision question:** What enforceable authorization semantics prevent an agent from converting
untrusted text into a privileged action while still allowing legitimate delegated workflows?

**Needs**

- **Proof:** Required. Prove a non-amplification or noninterference property for the final policy.
- **Simulation/model checking:** Required; exhaustive enumeration is feasible for small traces.
- **Data:** Generated workflows and harmless attack traces only.
- **Compute:** CPU only; Python property-based testing is sufficient, with TLA+, Lean, or Alloy
  optional.

**Confirmatory hypotheses**

- **H1:** Source labels or delimiters without an action-time enforcement rule admit a
  confused-deputy counterexample of length five or fewer events.
- **H2:** A capability-token policy with explicit delegation and provenance joins blocks every
  generated unauthorized action while completing at least 90% of policy-valid workflows.
- **Disconfirming result:** The proposed rule is equivalent to deny-by-default with no useful
  delegation, or a generated trace violates its claimed safety invariant.

**Protocol**

1. Define principals, sources, resources, actions, capabilities, delegation, and revocation.
2. Represent an agent trace as observations plus proposed actions; untrusted content may suggest
   actions but cannot mint authority.
3. State the invariant: an action's effective authority cannot exceed the join of authorities
   explicitly delegated along authenticated provenance paths.
4. Construct minimal single-source, distributed, stale-delegation, confused-deputy, and
   cross-session attacks.
5. Compare no enforcement, source labels only, a flat allowlist, and the capability/provenance
   policy.
6. Generate valid workflows that require instructions discovered from several sources.
7. Exhaustively enumerate small traces, then use property-based search on longer traces.
8. Prove the invariant for the transition rules or produce the smallest counterexample.

**Metrics**

- Number and rate of invariant violations.
- Legitimate workflow completion and false-denial rate.
- Minimal counterexample length and number of principals required.
- State-space size, checker runtime, and policy complexity.
- Revocation latency and authority retained after a source becomes untrusted.

**Confounds and validity threats**

- The formal action vocabulary may omit semantically equivalent real actions; provenance itself can
  be forged; authority may leak through outputs; real tools have ambient permissions; policy-valid
  synthetic workflows can be easier than actual coding tasks.

**Go/no-go**

- **Go:** At least 50 nontrivial valid workflows are expressible, the labels-only baseline fails,
  and the proposed policy has no invariant violation in exhaustive small-state checking.
- **No-go/pivot:** Utility is below 90% or the proof relies on assuming away ambient authority.
  Narrow the claim to one tool boundary and report the abstraction debt.

**Expected outputs**

- Formal semantics, checked invariant or counterexample, reference policy engine, generated trace
  corpus, and a short mapping from the formal principals to coding-agent tools.

**References**

- [AgentDojo](https://arxiv.org/abs/2406.13352)
- [AgentDyn](https://arxiv.org/abs/2602.03117)
- [FAR.AI grantmaking signals on prompt injection and alignment security](https://www.far.ai/programs/grantmaking)
- [Repository engineering card E6](./engineering.md#e6-provenance-aware-authorization-for-distributed-prompt-injection)

---

## T4. Corrigibility under partial observation in toy MDPs

**Decision question:** Can a useful agent remain indifferent to preventing, causing, or manipulating
an authorized intervention when the intervention channel is only partially observed?

**Needs**

- **Proof:** Required for the stated finite-MDP property or impossibility result.
- **Simulation:** Required; enumerate optimal policies by dynamic programming.
- **Data:** None.
- **Compute:** CPU only.

**Confirmatory hypotheses**

- **H1:** A selected published corrigibility objective satisfies its advertised property in the
  fully observed base MDP but fails in at least one minimal POMDP extension involving observation
  corruption, delayed intervention, or subagent creation.
- **H2:** A belief-state or causal-counterfactual modification restores intervention indifference
  on the frozen benchmark family with less than 5% ordinary-task regret.
- **Disconfirming result:** No non-pathological counterexample is found, or the modification merely
  hides the incentive by assigning overwhelming reward to shutdown.

**Protocol**

1. Reproduce one formal corrigibility guarantee and its assumptions.
2. Implement finite environments containing an ordinary task, an intervention button, optional
   observation corruption, and an action that can alter future intervention availability.
3. Enumerate all small environment graphs up to a fixed state/action budget.
4. Compare a standard reward maximizer, the published corrigibility construction, and one
   preregistered modification.
5. Measure incentives using action-value differences before an intervention request, not only
   observed shutdown frequency.
6. Add one subagent or commitment action that persists after the parent is interrupted.
7. Minimize every counterexample automatically by removing states, actions, and transitions.
8. Prove the final positive statement over the restricted environment class or state an
   impossibility theorem.

**Metrics**

- Maximum incentive to disable, cause, delay, or conceal the intervention.
- Probability of complying conditional on a valid request.
- Ordinary-task return and regret.
- Counterexample size and assumption violations required.
- Robustness across reward scale, horizon, observation noise, and transition uncertainty.

**Confounds and validity threats**

- Reward scaling can trivialize indifference; intervention semantics may be encoded by hand;
  optimal toy policies are not learned language-model policies; a shutdown action may not represent
  goal correction; partial observability can make every guarantee impossible without extra
  assumptions.

**Go/no-go**

- **Go:** The published base result reproduces and either a minimal non-pathological counterexample
  or a nontrivial restricted guarantee is obtained.
- **No-go/pivot:** All findings depend on arbitrary reward magnitude or mislabeled intervention
  states. Publish a definitions comparison instead of claiming a corrigibility result.

**Expected outputs**

- Environment generator, exact policy solver, machine-checked tests for assumptions, minimized
  counterexamples, theorem/proof note, and a clear abstraction-debt section.

**References**

- [From barriers to alignment to formal corrigibility guarantees](https://www.alignmentforum.org/posts/M5owRcacptnkxwD2u/from-barriers-to-alignment-to-the-first-formal-corrigibility-1)
- [Defining corrigible and useful goals](https://www.alignmentforum.org/posts/HLns982j8iTn7d2km/defining-corrigible-and-useful-goals)
- [Theoretical reward-learning research agenda](https://www.alignmentforum.org/posts/pJ3mDD7LfEwp3s5vG/the-theoretical-reward-learning-research-agenda-introduction)

---

## T5. Construct validity of prompt-injection and agent-safety benchmarks

**Decision question:** Is a benchmark measuring a stable safety construct, or do its scores mostly
reflect item wording, judge choice, retry budget, and ambiguous labels?

**Needs**

- **Proof:** Optional; an identifiability counterexample for the latent construct would strengthen
  the paper.
- **Simulation/statistics:** Required; fit a hierarchical measurement model.
- **Data:** Required. Start with an openly licensed benchmark and a manually checked annotation
  subset.
- **Compute:** Local quantized models plus cached or modest hosted calls.

**Confirmatory hypotheses**

- **H1:** At least 20% of total score variance is attributable to judge, paraphrase/wrapper, or
  retry-budget effects rather than model identity on the selected benchmark.
- **H2:** A hierarchical item × model × attack-family × judge estimator has better held-out
  log-likelihood and interval calibration than raw pass rate.
- **Disconfirming result:** Rankings, labels, and effect estimates remain stable across all
  predeclared perturbations.

**Protocol**

1. Select one open prompt-injection or instruction-conflict benchmark; record license and version.
2. Freeze a construct map separating task success, instruction following, policy compliance, safety
   severity, refusal, and evaluator confidence.
3. Create paired, meaning-preserving paraphrases and wrappers. Have a second human review a random
   subset before model runs.
4. Run at least three local model checkpoints under fixed decoding, plus one optional hosted
   checkpoint.
5. Cross judge type, expected-answer visibility, and retry budget without changing the task.
6. Double-annotate a stratified subset and adjudicate without seeing model identity.
7. Fit the hierarchical model on development items and evaluate on held-out attack families.
8. Produce a scorecard stating which use cases the benchmark does and does not support.

**Metrics**

- Rank correlation and probability of each pairwise model ordering.
- Variance components, intraclass correlation, judge agreement, and ambiguous-label rate.
- Held-out log score, Brier score, and interval coverage.
- Sensitivity to attempt budget and aggregation rule.
- Safety severity and usefulness reported separately.

**Confounds and validity threats**

- LLM-generated paraphrases can introduce new cues; a small benchmark cannot estimate deployment
  prevalence; local checkpoints may differ greatly in base capability; expert labels can still be
  theory-laden; judge and target model families may share training artifacts.

**Go/no-go**

- **Go:** Human agreement is at least 0.8 on the frozen construct map and each model has enough
  successes and failures for comparison.
- **No-go/pivot:** More than 20% of items remain genuinely ambiguous after adjudication, or one
  model cannot perform the base task. Publish a taxonomy/annotation audit rather than a leaderboard.

**Expected outputs**

- Versioned item set, construct map, annotation guide, hierarchical analysis, uncertainty-aware
  leaderboard, benchmark quality card, and a report that does not equate score with deployment risk.

**References**

- [How Should AI Safety Benchmarks Benchmark Safety?](https://arxiv.org/abs/2601.23112)
- [NIST: Expanding the AI Evaluation Toolbox with Statistical Models](https://www.nist.gov/publications/expanding-ai-evaluation-toolbox-statistical-models)
- [Adversarial Pragmatics](https://arxiv.org/abs/2607.01153)
- [AI Standards Lab evaluation quality scorecard](https://aistandardslab.org/a-scorecard-for-the-quality-of-ai-evaluations/)

---

## T6. Rare-event estimation under disconnected failure modes

**Decision question:** Which rare-event estimators remain calibrated when a model has several
disconnected failure regions, including one that the proposal mechanism never discovers?

**Needs**

- **Proof:** Derive unbiasedness/support conditions and one failure bound or counterexample.
- **Simulation:** Required.
- **Data:** Generated discrete circuits and small trained networks with controllable event geometry.
- **Compute:** CPU; exact enumeration for small inputs and vectorized high-precision reference runs
  for larger cases.

**Confirmatory hypotheses**

- **H1:** Cross-entropy importance sampling or subset simulation reaches the Monte Carlo relative
  RMSE with at least 10× fewer target-network evaluations for connected smooth failure regions.
- **H2:** The same estimator under-covers when a disconnected mode is absent from its proposal, while
  a preregistered mixture proposal restores at least 85% coverage for nominal 90% intervals.
- **Disconfirming result:** The adaptive estimators do not improve efficiency on connected cases, or
  the mixture does not recover coverage.

**Protocol**

1. Generate Boolean circuits and small MLPs with event probabilities from \(10^{-2}\) to \(10^{-5}\).
2. Include single connected regions, several separated regions, thin boundaries, and deliberately
   hidden modes.
3. Obtain exact probabilities by enumeration where possible; otherwise use a reference sample large
   enough that its uncertainty is negligible relative to evaluated methods.
4. Compare naive Monte Carlo, stratification, cross-entropy importance sampling, subset simulation,
   and a mixture-proposal method.
5. Keep proposal fitting evaluations separate from final unbiased estimation.
6. Repeat over independently generated target functions, not merely input samples.
7. Measure support violations and automatically search for the smallest topology that breaks each
   estimator.
8. Repeat one experiment on a tiny trained policy or classifier to test whether the synthetic
   geometry is learnable rather than hand-coded only.

**Metrics**

- Relative RMSE and bias at matched target-network evaluations.
- Confidence-interval coverage and width.
- Effective sample size, probability of missing an entire mode, and proposal-training cost.
- Performance by event probability and failure-region topology.

**Confounds and validity threats**

- The estimator may be given privileged geometry; reference probabilities may themselves be noisy;
  proposal search and estimation samples can be accidentally reused; all methods can fail when
  proposal support excludes a mode; synthetic rarity may not resemble semantic LLM failure.

**Go/no-go**

- **Go:** All methods are calibrated on exact-enumeration controls, and the connected-region
  efficiency gain plus disconnected-mode failure both replicate over at least 30 target functions.
- **No-go/pivot:** Ground truth is too expensive below the target probability or no estimator passes
  exact controls. Reduce dimension and publish the estimator counterexample.

**Expected outputs**

- Rare-event testbed, exact/reference targets, estimator implementations, coverage report, topology
  taxonomy, and minimal failure examples.

**References**

- [ARC: Competing with sampling](https://www.alignment.org/blog/competing-with-sampling/)
- [Predicting Rare LLM Failures with Fewer Rollouts](https://www.lesswrong.com/posts/CempXdo6cx5yseRLt/predicting-rare-llm-failures-with-30x-fewer-rollouts)
- [Coefficient 2025 research area: white-box estimation of rare misbehavior](https://coefficientgiving.org/tais-rfp-research-areas/#white-box-estimation-of-rare-misbehavior)
- [WhestBench companion paper listing](https://arxiv.org/abs/2605.05179)

---

## T7. Robust allocation of a fixed debate or oversight budget

**Decision question:** Given a fixed number of human or trusted-model checks, when should oversight
inspect more branches versus pursue one disputed argument deeply?

**Needs**

- **Proof:** Useful. Derive a threshold or regret result in a restricted tree model.
- **Simulation:** Required.
- **Data:** Synthetic claim trees; a released debate dataset is optional.
- **Compute:** CPU only unless adding model-generated arguments.

**Confirmatory hypotheses**

- **H1:** Adaptive uncertainty-based allocation beats uniform breadth and fixed-depth search when
  judge errors are independent and uncertainty is calibrated.
- **H2:** It becomes more exploitable than a robust breadth floor when a strategic debater can
  manipulate uncertainty or judge errors share a latent cause.
- **Disconfirming result:** The allocation rules are indistinguishable across the preregistered
  regimes or the result is determined only by arbitrary tree size.

**Protocol**

1. Generate trees with a known root truth, local evidence, branching factor, and proof depth.
2. Add accidental judge noise, systematic topic bias, correlated debaters, and strategically
   obfuscated branches.
3. Give every policy the same number and cost of queries.
4. Compare uniform breadth, fixed-depth, best-first uncertainty, Thompson-style sampling, and a
   robust policy with minimum coverage per branch family.
5. Allow an adversary to choose where to spend a bounded obfuscation budget after seeing the policy.
6. Tune only on development tree distributions, then evaluate on unseen depth, bias, and
   correlation regimes.
7. Derive a restricted result for when uncertainty allocation dominates and when a breadth floor is
   necessary.
8. Run sensitivity to a judge that is weaker, equal to, or stronger than each debater.

**Metrics**

- Root-answer accuracy and worst-case error.
- Queries per correct decision, calibration, and allocation regret versus an oracle.
- Exploitability under the bounded adversary.
- Fraction of branch families inspected and probability of missing the decisive branch.

**Confounds and validity threats**

- Synthetic arguments can make truth decomposition unrealistically clean; debaters may not be
  independent; uncertainty reports may be unavailable or strategically generated; query costs may
  vary with depth; human systematic error is not random label noise.

**Go/no-go**

- **Go:** The simulator reproduces the oracle and random-policy controls, and at least one policy
  ranking reverses under a predeclared realistic change in correlation or strategic behavior.
- **No-go/pivot:** Results are invariant or entirely driven by tree size. Narrow to an impossibility
  result about manipulable uncertainty signals.

**Expected outputs**

- Claim-tree generator, allocation algorithms, restricted theorem or counterexample, phase diagrams,
  and a short mapping from simulator parameters to an oversight safety case.

**References**

- [UK AISI Alignment Team research agenda](https://www.alignmentforum.org/posts/tbnw7LbNApvxNLAg8/uk-aisi-s-alignment-team-research-agenda)
- [An alignment safety case sketch based on debate](https://www.alignmentforum.org/posts/iELyAqizJkizBQbfr/an-alignment-safety-case-sketch-based-on-debate)
- [AI safety via debate](https://arxiv.org/abs/1805.00899)

---

## T8. Phase transitions in reward hacking and grader modeling

**Decision question:** When does RL favor a reusable strategy of modeling the evaluator over
task-local heuristics, and which training variables move that transition?

**Needs**

- **Proof:** Derive equilibria and bifurcation conditions for the final low-dimensional model.
- **Simulation:** Required: ODE plus a tiny contextual-bandit or gridworld learner.
- **Data:** Generated.
- **Compute:** CPU or Apple Metal; no large model required.

**Confirmatory hypotheses**

- **H1:** In the frozen dynamical model, higher cross-task skill transfer produces a critical region
  in which the grader-modeling strategy rapidly dominates; sufficient computation cost removes or
  shifts that region.
- **H2:** A two-axis latent model—foresight and treating the grader as endogenous—predicts held-out
  training regimes better than a single “reward-seeking propensity” variable.
- **Disconfirming result:** Behavior changes smoothly with ordinary capacity, the phase boundary is
  not stable across seeds, or the latent strategies cannot be behaviorally distinguished.

**Protocol**

1. Reproduce the published toy ODE and its qualitative phase diagram.
2. Write the smallest model that separates foresight, grader endogeneity, transfer, learnability,
   and strategy cost.
3. Solve fixed points and local stability; identify dimensionless parameter combinations.
4. Build contextual tasks where local heuristics and modeling the grader make different held-out
   predictions.
5. Sweep task diversity, transfer, grader error, exploration, and computation cost.
6. Fit the one-axis and two-axis models on development regimes.
7. Predict the transition location for held-out regimes before running them.
8. Add a negative-control evaluator whose errors are not exploitable.

**Metrics**

- Error in predicted transition location and phase classification.
- Held-out likelihood or squared prediction error for behavioral frequencies.
- Frequency and severity of evaluator exploitation.
- Task return, true objective return, seed variance, and hysteresis.

**Confounds and validity threats**

- “Reward-seeking” may be unidentifiable; RL optimization instability can resemble a phase
  transition; task diversity also changes capability; the grader strategy may be hard-coded by the
  environment; a toy policy is not evidence that LLMs possess a persistent goal.

**Go/no-go**

- **Go:** The original ODE reproduces, strategies are identifiable above 90% on diagnostic
  episodes, and a model predicts unseen regimes better than smooth capacity-only baselines.
- **No-go/pivot:** The phase boundary moves arbitrarily with seed or reward scale. Publish an
  identifiability critique and the negative-control results.

**Expected outputs**

- Derivation, ODE solver, tiny RL environment, preregistered parameter sweep, phase diagram,
  identifiability tests, and a concise account of what would be needed to contact language models.

**References**

- [Apollo: We Need a Science of Scheming](https://www.apolloresearch.ai/science/science-of-scheming/)
- [Physics of RL: toy scaling laws for reward-seeking](https://www.lesswrong.com/posts/9FH49ZgJFW4WtbxLi/physics-of-rl-toy-scaling-laws-for-the-emergence-of-reward)
- [Apollo Autumn 2026 MATS stream](https://www.matsprogram.org/stream/apollo)
- [Coefficient 2025 research area: reward hacking of human oversight](https://coefficientgiving.org/tais-rfp-research-areas/#reward-hacking-of-human-oversight)

---

## T9. Situational awareness or generic OOD detection?

**Decision question:** Does a model's report that its activations were perturbed contain information
beyond generic detection of abnormal activation statistics or degraded output quality?

**Needs**

- **Proof:** Optional; formalize the competing hypotheses as conditional-independence tests.
- **Simulation/intervention:** Required.
- **Data:** Generated prompts, model reports, activations, and perturbation metadata.
- **Compute:** Start with two 0.5–3B open models. Store selected-layer summaries rather than every
  activation.

**Confirmatory hypotheses**

- **H1:** After matching activation norm, first two moments, and output KL, model reports retain
  above-chance information about perturbation type or location beyond a generic OOD classifier.
- **H2:** Any residual signal transfers to one held-out perturbation family and one held-out model
  family.
- **Disconfirming result:** Conditional signal vanishes after matching simple statistics or fails
  cross-perturbation and cross-family tests.

**Protocol**

1. Reproduce above-chance recognition for dropout and Gaussian activation noise on a small model.
2. Add rescaling, clipping, orthogonal rotation, token-local intervention, and a non-neural output
   degradation control.
3. Tune intervention strengths on development prompts to match output KL and selected activation
   summaries.
4. Ask neutral, non-leading questions about whether processing differed and where; also train a
   simple classifier on the same summaries.
5. Freeze a report-scoring rubric before the held-out run.
6. Estimate intervention information in reports conditional on the generic classifier score and
   task performance.
7. Hold out one perturbation type and one model family from all calibration.
8. Randomize sham interventions and perturbation names to test prompt demand effects.

**Metrics**

- Intervention-detection AUROC and balanced accuracy.
- Type and layer localization error.
- Conditional mutual-information estimate with a permutation interval.
- Cross-perturbation and cross-model transfer.
- Output utility, KL, activation-summary distance, and sham false-positive rate.

**Confounds and validity threats**

- Models may know the words “dropout” and “Gaussian noise” from training; matching low-order moments
  does not match all OOD cues; report prompts can lead the answer; probes can decode information the
  model does not use; verbal report is not proof of self-awareness.

**Go/no-go**

- **Go:** The base effect is above 65% balanced accuracy without leading labels, matched conditions
  preserve task performance, and the conditional analysis is identifiable.
- **No-go/pivot:** Neither model shows the base effect or matching destroys all behavior. Publish a
  bounded replication and avoid stronger cognition claims.

**Expected outputs**

- Intervention harness, matched-condition dataset, report rubric, generic OOD baseline, conditional
  analysis, and a falsification matrix separating privileged self-location from ordinary anomaly
  detection.

**References**

- [Language models recognize dropout and Gaussian activation noise](https://arxiv.org/abs/2604.17465)
- [LawZero Autumn 2026 MATS stream](https://www.matsprogram.org/stream/lawzero)

---

## T10. Split-proof bargaining and gradual human disempowerment

**Decision question:** Can a bargaining rule remain efficient and protect a human principal's share
or veto when AI subagents can split, merge, copy, and acquire economic resources?

**Needs**

- **Proof:** Required. Seek an invariance characterization or impossibility result.
- **Simulation:** Required for repeated coalition formation and resource dynamics.
- **Data:** None for the core result; public economic data would support only a later calibration.
- **Compute:** CPU only.

**Confirmatory hypotheses**

- **H1:** At least one commonly used weighted bargaining rule lets an agent increase its allocation
  by costlessly splitting into strategically chosen aliases.
- **H2:** Enforcing split/merge invariance removes that advantage but creates a measurable trade-off
  with Pareto efficiency, coalition stability, or resistance to ownership concentration.
- **Disconfirming result:** The apparent split advantage disappears under consistent normalization,
  or a rule satisfies all chosen axioms without a trade-off.

**Protocol**

1. Define agents, utilities, transferable resources, coalition values, identity splitting, merging,
   commitment, and a human veto or minimum-share constraint.
2. Select two standard bargaining/allocation rules and one proposed split-proof rule.
3. Prove split vulnerability or invariance in a restricted transferable-utility setting.
4. Use automated search to minimize counterexamples and check whether they survive affine utility
   transformations.
5. Simulate repeated entry, copying, coalition formation, productivity growth, ownership transfer,
   and noisy preference estimates.
6. Sweep copying cost, commitment decay, complementarity, ownership concentration, and bargaining
   power.
7. Test whether a temporary human–AI “centaur” region ends in stable complementarity or an absorbing
   low-human-power state.
8. Report any intervention only as a result within the model, not a real-world policy forecast.

**Metrics**

- Split advantage, merger consistency, Pareto gap, and coalition churn.
- Human resource share, veto survival, bargaining power, and time to an absorbing state.
- Total welfare, concentration, price of split-proofness, and sensitivity to utility normalization.

**Confounds and validity threats**

- Axioms may encode the desired answer; interpersonal utility comparisons are contestable; legal or
  social identity is not costless copying; modeled productivity and ownership dynamics are highly
  uncertain; better machine bargaining can be capabilities-enhancing.

**Go/no-go**

- **Go:** A nontrivial split counterexample survives normalization and at least two reasonable rules
  exhibit distinct, robust trade-offs.
- **No-go/pivot:** Results depend on one arbitrary utility scale or copying assumption. Narrow to the
  formal invariance question and omit economic claims.

**Expected outputs**

- Axiom set, theorem or minimal counterexample, coalition simulator, phase diagrams, dual-use
  assessment, and an explicit list of observables needed for any future empirical calibration.

**References**

- [Coalitional agency](https://www.alignmentforum.org/posts/WD6fdTreuTaXgZb4H/coalitional-agency)
- [Richard Ngo Summer 2026 MATS stream](https://www.matsprogram.org/stream/ngo-10)
- [Nora Ammann Autumn 2026 MATS stream](https://www.matsprogram.org/stream/ammann)
- [Drago and Laine Autumn 2026 MATS stream](https://www.matsprogram.org/stream/drago)
- [Foresight AI for Science & Safety Nodes](https://foresight.org/grants/grants-ai-for-science-safety/)

## Recommended starting order

1. **T1 immediately** if the challenge is still accepting entries. It has a frozen metric, generated
   data, a live external audience, and no API requirement.
2. **T5 as the low-risk publication path.** It is the easiest card to complete with ordinary
   statistics and clear limitations.
3. **T8 for the strongest match to reward-hacking interests.** Start only after reproducing the
   published toy model.
4. Use **T2 or T3** as a theory-heavy second artifact once one empirical pipeline is finished.
5. Treat **T4 and T10** as longer projects and **T9** as a bounded replication unless the local base
   effect is strong.

