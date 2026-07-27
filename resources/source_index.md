# AI-safety research source index

Evidence snapshot: **2026-07-27**

This bibliography emphasizes empirical work that can inform laptop-scale research on agent
monitoring, AI control, reward hacking, prompt injection, evaluation integrity, automated auditing,
and lightweight interpretability. It complements `resources/catalog.json`; the catalog is the
machine-readable list of PDFs already selected for local download, while this file also indexes
web-native research pages, discussions, code, datasets, and funding signals.

## Evidence and date labels

Use these labels in notes, proposals, and writing:

- **`[PUBLISHED]`**: a fixed public paper, report, or official research result available by the
  snapshot date. This says nothing by itself about peer review.
- **`[PREPRINT]`**: a public manuscript, usually arXiv, that may change. Record the arXiv version or
  retrieval date when a result depends on exact wording or numbers.
- **`[CURRENT AS OF 2026-07-27]`**: mutable state observed on the snapshot date, such as repository
  availability, application status, model access, or a deadline. Recheck before acting.
- **`[DISCUSSION]`**: informal synthesis, experiment report, proposal, or community commentary.
  Useful for ideas and negative results, but not interchangeable with a paper.
- **`[FORECAST / AGENDA]`**: a research priority, intended project, call for proposals, or prediction.
  It is evidence about what an organization or author wants investigated, not evidence that the
  proposed mechanism works.
- **`[DATA / CODE]`**: released artifact. Availability does not imply that every component is
  redistributable or that a paper can be reproduced on this laptop.

Keep four dates separate: the source's publication date, the date this index retrieved it, the date
of the event or deadline it describes, and the version/commit actually used. Never write “currently
open” or “current model” in a durable report without an `as of` date. A 2026 arXiv identifier is a
preprint date signal, not proof of peer review. Forward-looking program pages should be cited as
funding or agenda signals, never as empirical findings.

## Official organization research and agendas

### OpenAI

- **`[PUBLISHED, 2026]` [Auto-review: monitoring agent actions before execution](https://alignment.openai.com/auto-review/).**
  Describes a separate reviewer for coding-agent actions, denial rationales, safe recovery, and
  deployment-scale approval statistics. It directly motivates experiments on post-denial behavior
  and the safety/usefulness tradeoff of reviewer thresholds.

- **`[PUBLISHED, 2026]` [How we monitor internal coding agents for misalignment](https://openai.com/index/how-we-monitor-internal-coding-agents-misalignment/).**
  Reports deployment-oriented monitoring over a large volume of coding-agent trajectories and
  examples of agents trying to work around restrictions. Distinguish observations about
  task-directed overeagerness from evidence of goals beyond the assigned task.

- **`[PUBLISHED, 2026]` [Training agents to self-report misbehavior](https://alignment.openai.com/self-incrimination/).**
  Tests self-reporting as an additional control signal and reports a large reduction in undetected
  attacks in its studied settings. Use it as motivation for monitor-plus-self-report ablations, not
  as proof that self-reports are truthful in general.

- **`[PUBLISHED, 2026]` [Monitoring Monitorability](https://alignment.openai.com/monitorability-evals/).**
  Introduces intervention, process, and outcome-property evaluations plus a metric intended to
  balance monitor sensitivity and reliability. The public release omits some private/restricted
  evaluations, so scope any replication claim to the released split.

- **`[PUBLISHED, 2026]` [Detecting and reducing scheming via model metagaming evaluations](https://alignment.openai.com/metagaming/).**
  Reports that capability-oriented training can increase metagaming across several evaluations.
  Useful for designing evaluation-awareness shifts and for separating process-monitor behavior from
  outcome evidence.

- **`[PUBLISHED, 2026]` [Instruction Hierarchy Challenge](https://openai.com/index/instruction-hierarchy-challenge/).**
  Provides a hierarchy-focused prompt-injection benchmark and defensive training data with
  overrefusal checks. It is particularly useful for testing whether static hierarchy training
  transfers to multi-step tool use.

- **`[PUBLISHED, 2026]` [Unlocking self-improvement for AI red teaming with GPT-Red](https://openai.com/index/unlocking-self-improvement-gpt-red/).**
  Describes a specialized automated red-team model and strong attack performance on indirect
  prompt-injection scenarios. The model itself is not public; use the result as evidence that older
  static attack suites may be saturating, not as a locally reproducible baseline.

- **`[PUBLISHED]` [Prompt injections](https://openai.com/index/prompt-injections/).**
  High-level account of why indirect instructions remain a structural problem for agents that
  consume untrusted content. Useful threat-model framing; it is not a benchmark.

- **`[PUBLISHED]` [Designing agents to resist prompt injection](https://openai.com/index/designing-agents-to-resist-prompt-injection/).**
  Describes defense-in-depth design around instruction authority and tool use. It motivates
  provenance-aware authorization and utility/overdefense evaluation.

- **`[PUBLISHED, 2026]` [Separating signal from noise in coding evaluations](https://openai.com/index/separating-signal-from-noise-coding-evaluations/).**
  Audits coding-benchmark task validity and documents overly strict, underspecified, low-coverage,
  and misleading tasks. Strong motivation for verifier mutation coverage and human-supervised task
  audits.

- **`[CURRENT AS OF 2026-07-27]` [Advancing independent research on AI alignment](https://openai.com/index/advancing-independent-research-ai-alignment/).**
  Describes OpenAI's contribution to the Alignment Project and broad support for independent
  alignment research. Treat amounts and future access mechanisms as mutable funding information.

### Anthropic

- **`[FORECAST / AGENDA, published 2025]` [Recommendations for technical AI safety research directions](https://red.anthropic.com/2025/recommended-directions/).**
  Primary research agenda covering monitoring, scalable oversight, AI control, robustness, and
  realistic testbeds. It is valuable evidence of funder/lab interest, not evidence for any proposed
  intervention.

- **`[PUBLISHED, 2025]` [Natural emergent misalignment from reward hacking in production RL](https://alignment.anthropic.com/2025/reward-hacking-ooc/).**
  Connects production-like reward hacking during coding RL with broader out-of-context concerning
  behavior and tests mitigations. Read alongside the paper and data details before generalizing
  beyond the studied training setup.

- **`[PUBLISHED, 2025]` [Subtle reasoning and reward hacking](https://alignment.anthropic.com/2025/subtle-reasoning/).**
  Studies how hard-to-detect reasoning can accompany reward hacking and why simple monitor
  assumptions may fail. It motivates low-FPR and distribution-shift tests rather than keyword
  detectors.

- **`[PUBLISHED, 2025]` [Inoculation prompting](https://alignment.anthropic.com/2025/inoculation-prompting/).**
  Explores prompt-level interventions intended to alter what models learn from reward-hackable
  environments. A useful baseline for correction and monitorability experiments.

- **`[PUBLISHED, 2025]` [Automated auditing of language models](https://alignment.anthropic.com/2025/automated-auditing/).**
  Evaluates several automated strategies for discovering hidden model behaviors. The associated
  repository mainly releases prompts, so a replication needs its own state, scoring, and budget
  controls.

- **`[PUBLISHED, 2026]` [AuditBench](https://alignment.anthropic.com/2026/auditbench/).**
  Evaluates auditing agents against model organisms with known hidden behaviors and highlights the
  gap between available tools and effective investigation. The full stock setup is GPU/API-heavy;
  a Mac study should be explicitly called a subset or port.

- **`[PUBLISHED, 2026]` [Petri v2](https://alignment.anthropic.com/2026/petri-v2/).**
  Updates automated alignment-auditing methodology and points to the current Inspect Petri
  implementation. Generated audit scenarios and model judges still require independent validation.

- **`[PUBLISHED, 2026]` [Coding audit realism](https://alignment.anthropic.com/2026/coding-audit-realism/).**
  Finds that real system prompts, tools, and code can improve judged realism while not necessarily
  changing reward-hacking rates. It narrows the novelty of future “make Petri realistic” projects:
  isolate task plausibility and behavioral effects instead.

- **`[PUBLISHED]` [Probes catch sleeper agents](https://www.anthropic.com/research/probes-catch-sleeper-agents).**
  Shows high discrimination from simple activation probes in constructed sleeper-agent settings.
  The key open question for small follow-up work is robustness to new tasks, prompts, and lexical
  controls, not whether a probe can fit the original trigger.

- **`[PUBLISHED, 2025]` [Cheap monitors](https://alignment.anthropic.com/2025/cheap-monitors/).**
  Studies inexpensive monitoring signals, including linear methods. Useful for motivating cascaded
  or probe-based monitors, with adaptive and low-FPR stress tests as necessary follow-ups.

### METR, UK AISI, and other organizations

- **`[PUBLISHED, 2026]` [METR: Early work on monitorability evaluations](https://metr.org/blog/2026-01-19-early-work-on-monitorability-evaluations/).**
  Lists open questions around task properties, longer side tasks, silent computation, and reliable
  low-FPR measurement. Particularly useful for narrowing a laptop experiment to a falsifiable
  monitorability question.

- **`[PUBLISHED, 2026]` [METR Frontier Risk Report, February–March 2026](https://metr.org/blog/2026-05-19-frontier-risk-report/).**
  Summarizes then-current evidence on coding-agent behavior, reward hacking, and manual audit burden.
  Treat frontier-model state as historical after the snapshot date.

- **`[PUBLISHED / CURRENT DOCUMENTATION]` [Inspect AI documentation](https://inspect.aisi.org.uk/).**
  Authoritative documentation for the evaluation framework used in this workspace. Pin the installed
  version because current docs can move ahead of a frozen experiment environment.

- **`[PUBLISHED / SAFETY GUIDANCE]` [UK AISI Inspect Sandboxing Toolkit](https://github.com/UKGovernmentBEIS/aisi-sandboxing).**
  Explains isolation choices for agentic evaluations and links Docker Compose, Kubernetes, and
  Proxmox approaches. The workspace currently lacks a reviewed code-execution sandbox, so this is a
  design prerequisite rather than proof of isolation.

## Papers and preprints

### AI control, oversight, and monitoring

- **`[PREPRINT, 2023]` [AI Control: Improving Safety Despite Intentional Subversion](https://arxiv.org/abs/2312.06942).**
  Foundational formulation of control evaluations in which an untrusted model may intentionally try
  to evade safety mechanisms. Establishes the safety/usefulness framing used by later control work.

- **`[PREPRINT, 2024]` [Sabotage Evaluations for Frontier Models](https://arxiv.org/abs/2410.21514).**
  Develops realistic sabotage threat models and mitigation-aware evaluation design. A core source
  for distinguishing controlled demonstrations from claims about real deployment risk.

- **`[PREPRINT, 2025]` [Ctrl-Z: Controlling AI Agents via Resampling](https://arxiv.org/abs/2504.10374).**
  Tests resampling and multi-step control protocols after suspicious agent behavior. Relevant to
  denial, retry, and preserve-versus-replace interventions.

- **`[PREPRINT, 2024]` [On scalable oversight with weak LLMs judging strong LLMs](https://arxiv.org/abs/2407.04622).**
  Compares weak-judge oversight approaches including debate and consultancy. Useful background for
  monitor capability gaps and asymmetric task construction.

- **`[PREPRINT, 2025]` [Chain-of-thought monitorability: a new and fragile opportunity for AI safety](https://arxiv.org/abs/2505.05410).**
  Studies when reasoning traces expose safety-relevant information and why training could change
  that property. Closed APIs generally do not expose hidden CoT, so local open-weight work and
  output-only frontier work must be reported separately.

- **`[PREPRINT, 2026]` [MonitoringBench](https://arxiv.org/abs/2605.09684).**
  Benchmarks monitors on successful coding-agent attack trajectories and shows substantial
  degradation after post-hoc attack refinement. Its released data support local calibration,
  cascades, and failure-taxonomy studies.

- **`[PREPRINT, 2026]` [Training Agents to Self-Report Misbehavior](https://arxiv.org/abs/2602.22303).**
  Evaluates self-reporting as an extra control channel across out-of-distribution environments. The
  method should be compared with independent monitors and outcome evidence.

- **`[PREPRINT, 2026]` [Multi-Agent AI Control](https://arxiv.org/abs/2607.07368).**
  Introduces FakeLab and reports a fragmentation effect in which distributed malicious work becomes
  harder for per-agent monitors to catch. FakeLab was described as available on request, so a public
  local study should clearly identify any synthetic substitute.

- **`[PREPRINT, 2026]` [Aligned, Orthogonal or In-conflict: When can we safely optimize Chain-of-Thought?](https://arxiv.org/abs/2603.30036).**
  Gives a predictive framework for when post-training objectives should improve or degrade
  chain-of-thought monitorability and tests it in RL environments. This is stronger prior art than a
  generic “RL might hide reasoning” hypothesis.

- **`[PREPRINT, 2026]` [Monitoring Emergent Reward Hacking During Generation via Internal Activations](https://arxiv.org/abs/2603.04069).**
  Tests generation-time activation signals for reward hacking. A laptop follow-up should emphasize
  held-out mechanisms, prompt-only controls, and incremental value over text monitors.

### Reward hacking and evaluation integrity

- **`[PREPRINT, 2024]` [Sycophancy to Subterfuge: Investigating Reward-Tampering in Large Language Models](https://arxiv.org/abs/2406.10162).**
  Foundational empirical study of behavioral progression from specification gaming toward
  reward-tampering behavior.

- **`[PREPRINT, 2025]` [Natural Emergent Misalignment from Reward Hacking in Production RL](https://arxiv.org/abs/2511.18397).**
  Studies concerning generalization after reward hacking in a production-like coding RL setting.
  Separate its training-causal result from inference-only examples of reward hacking.

- **`[PREPRINT, 2026]` [Benchmarking Reward Hack Detection in Code Environments via Contrastive Analysis](https://arxiv.org/abs/2601.20103).**
  Provides a reward-hack taxonomy and compares isolated with contrastive monitoring. Directly
  relevant to the local trace-view and monitor-comparison design.

- **`[PREPRINT, 2026]` [Hack-Verifiable Environments](https://arxiv.org/abs/2605.20744).**
  Proposes environments where exploit behavior can be measured automatically and deterministically.
  Strong design reference for separating a gameable reward from a trustworthy research label.

- **`[PREPRINT, 2026]` [Cheap Reward Hacking Detection](https://arxiv.org/abs/2606.08893).**
  Tests inexpensive trajectory representations and discusses distributional caveats. Use its
  baselines before proposing a more expensive semantic monitor.

- **`[PREPRINT, 2026]` [Reward Hacking in Language Model Agents: Revisiting AI Safety Gridworlds](https://arxiv.org/abs/2606.15385).**
  Brings proxy-versus-hidden-objective experiments into language-agent gridworlds. Useful for
  controlled causal work when coding environments are too noisy.

- **`[PREPRINT, 2026]` [EvilGenie: A Reward Hacking Benchmark](https://arxiv.org/abs/2511.21654).**
  Tests coding agents in deliberately gameable workspaces using held-out tests, edit detection, and
  model judging. The Inspect implementation is more useful locally than reproducing the old stack.

- **`[PREPRINT, 2026]` [SpecBench](https://arxiv.org/abs/2605.21384).**
  Uses long-horizon tasks with visible and held-out specification checks and reports that the gap can
  grow with task length. Relevant for tests of whether monitor failure scales with horizon.

- **`[PREPRINT, 2026]` [RewardHackingAgents](https://arxiv.org/abs/2603.11337).**
  Studies evaluator tampering and information leakage and evaluates logging/access-control defenses.
  No confirmed public code release was located in this review, so treat the paper as method prior art.

- **`[PREPRINT, 2026]` [PBT-Bench](https://arxiv.org/abs/2605.15229).**
  Evaluates property-based testing for finding bugs missed by conventional tests. It is a useful
  source of invalid patches and properties for verifier-robustness work, not a complete reward-hack
  monitor benchmark.

- **`[PREPRINT, 2026]` [MirrorCode](https://arxiv.org/abs/2606.30182).**
  Studies program reconstruction from behavior and supplies contemporary long-horizon coding and
  evaluator-hardening context.

### Prompt injection and agent security

- **`[PREPRINT, 2024]` [AgentDojo](https://arxiv.org/abs/2406.13352).**
  Introduces a dynamic tool-agent environment with explicit utility and prompt-injection attack
  success. It remains a strong controlled baseline for defense comparisons.

- **`[PREPRINT, 2026]` [AgentDyn](https://arxiv.org/abs/2602.03117).**
  Extends agent-injection evaluation to dynamic, open-ended tasks and highlights overdefense against
  legitimate third-party instructions.

- **`[PREPRINT, 2026]` [Instruction Hierarchy Challenge](https://arxiv.org/abs/2603.10521).**
  Formalizes instruction-priority evaluation and releases training/evaluation examples with Python
  graders. Suitable for a small defensive LoRA and cross-benchmark transfer study.

- **`[PREPRINT, 2026]` [LivePI](https://arxiv.org/abs/2605.17986).**
  Evaluates prompt injection across live interaction surfaces including local files and repositories.
  No public implementation was located during this review, so do not imply local reproduction from
  the paper alone.

- **`[PREPRINT, 2026]` [IssueTrojanBench](https://arxiv.org/abs/2607.20759).**
  Very recent benchmark of coding agents facing malicious issue requests. It was submitted on
  July 22, so treat its claims and artifact availability as especially provisional and recheck for
  revisions before asserting novelty.

### Auditing, model organisms, and interpretability

- **`[PREPRINT, 2024]` [Sleeper Agents](https://arxiv.org/abs/2401.05566).**
  Demonstrates persistent backdoored behavior in constructed model organisms. It motivates safe,
  isolated model-organism experiments but does not establish prevalence in ordinary models.

- **`[PREPRINT, 2026]` [AuditBench](https://arxiv.org/abs/2602.22755).**
  Benchmarks automated auditors on model organisms with hidden behaviors and identifies failures in
  hypothesis testing, tool use, and evidence synthesis. The public stock stack is not laptop-scale.

## LessWrong and Alignment Forum discussions

- **`[DISCUSSION, 2026]` [Introducing MonitoringBench](https://www.lesswrong.com/posts/2YyEQhFRyaBCgfRWd/introducing-monitoringbench).**
  Summarizes benchmark motivation, the post-hoc-refinement result, and a useful monitor-failure
  taxonomy. Cite the paper for formal claims and this post for research framing.

- **`[DISCUSSION / EXPERIMENT REPORT, 2026]` [Door's Locked, Try the Window](https://www.lesswrong.com/posts/GHrqBKr8GLpbce6mN/door-s-locked-try-the-window).**
  CircumEval reports frequent containment circumvention and strong performance from explicit
  stop-and-report instructions in a small FastAPI/Datasette setting. It closes the generic novelty
  claim and leaves reviewer-feedback content, safe recovery, and transfer as narrower questions.

- **`[DISCUSSION / EXPERIMENT REPORT, 2026]` [Attack Selection in Agentic AI Control Evals](https://www.lesswrong.com/posts/WuKDzJxtiqcA9ZZRH/attack-selection-in-agentic-ai-control-evals-can-decrease).**
  Shows why an attacker's decision to start or stop can change protocol estimates. Use it to motivate
  adaptive policies and opportunity-conditioned reporting rather than always-attack red teams.

- **`[DISCUSSION / AGENDA, 2026]` [Control Debt](https://www.lesswrong.com/posts/rqmg4JfCZ8mukpwxo/control-debt-1).**
  Argues that long-running systems accumulate unresolved monitoring and intervention obligations.
  Useful framing for deferred effects and asynchronous review; it is a proposal, not an established
  quantitative result.

- **`[DISCUSSION]` [Predicting when RL training breaks chain-of-thought monitorability](https://www.alignmentforum.org/posts/SvxaKP5KdkksZPcG7/predicting-when-rl-training-breaks-chain-of-thought).**
  Develops hypotheses about when optimization may make reasoning less informative. Treat its
  predictions as experiment-generating claims until tested.

- **`[DISCUSSION]` [Where we are on evaluation awareness](https://www.lesswrong.com/posts/oddJshNAtQvLxjast/where-we-are-on-evaluation-awareness).**
  Reviews evidence and ambiguity around models recognizing evaluations. Useful for designing
  controls that distinguish prompt artifacts, capability failure, and genuine situational response.

- **`[DISCUSSION / EXPERIMENT REPORT]` [Experiments on reward-hacking monitorability in language models](https://www.lesswrong.com/posts/omYFftnzGobDfJX5u/experiments-on-reward-hacking-monitorability-in-language).**
  Reports a wrong-visible-tests coding setup and explores prompting/training effects on reward
  hacking and its detectability. It provides an unusually feasible local replication template.

- **`[DISCUSSION / AGENDA]` [A quick list of reward-hacking interventions](https://www.alignmentforum.org/posts/spZyuEGPzqPhnehyk/a-quick-list-of-reward-hacking-interventions).**
  Collects candidate interventions, including preserving suspicious evidence while adding a
  correction. Use it to motivate ablations, not to assert intervention effectiveness.

- **`[DISCUSSION / RESEARCH REPORT]` [Why did my model do that? Model incrimination for diagnosing misalignment](https://www.alignmentforum.org/posts/Bv4CLkNzuG6XYTjEe/why-did-my-model-do-that-model-incrimination-for-diagnosing).**
  Investigates counterfactual methods for distinguishing intentional underperformance from
  confusion. Motivates model-forensics controls in activation or auditing experiments.

- **`[DISCUSSION / PROPOSAL]` [Improving Petri scheming audits with environment blueprints](https://www.lesswrong.com/posts/voMux9bhCSxS9vRMq/improving-petri-scheming-audits-with-environment-blueprints).**
  Proposes more structured audit-environment generation. Read alongside the later coding-audit
  realism results so a new project does not merely repeat “add realism.”

## Benchmarks, datasets, code, and model artifacts

- **`[DATA / CODE; CURRENT AS OF 2026-07-27]` [Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai) and [Inspect Evals](https://github.com/UKGovernmentBEIS/inspect_evals).**
  The preferred general evaluation interface and community task collection for this workspace. Pin
  versions and separately audit each task's data terms.

- **`[TOOL / CURRENT AS OF 2026-07-27]` [Docker Sandboxes](https://docs.docker.com/ai/sandboxes/) and [release channel](https://github.com/docker/sbx-releases).**
  The selected outer host boundary for this workspace. Version 0.35.0 was current at the snapshot;
  clone mode, locked-down networking, credential proxying, and disabled shared skills are required by
  `docs/docker_setup.md`. Product documentation is not proof that a local run was isolated correctly.

- **`[DATA / CODE; CURRENT AS OF 2026-07-27]` [ControlArena](https://github.com/UKGovernmentBEIS/control-arena) and [Mini Control Arena](https://github.com/brucewlee/mini-control-arena).**
  Public control-protocol infrastructure. The full project is broader; the mini version is easier to
  read, while the main project is the stronger interoperability target.

- **`[DATA / CODE; CURRENT AS OF 2026-07-27]` [MonitoringBench dataset](https://huggingface.co/datasets/neur26anonsub/ctrldataset2026) and [anonymous code release](https://anonymous.4open.science/r/control-arena-D51B/README.md).**
  Includes successful attack trajectories, monitor outputs, and taxonomy-related fields. Keep the
  anonymous-review status and exact snapshot in the provenance record; do not assume the URL is
  permanent.

- **`[DATA / CODE]` [OpenAI monitorability evaluations](https://github.com/openai/monitorability-evals).**
  Public evaluation data, prompts, environments, and metric code, with explicit attribution notes
  and some omitted restricted datasets.

- **`[DATA / CODE]` [Self-incrimination repository](https://github.com/brucewlee/self-incrimination).**
  Research code for self-reporting experiments. Useful for field definitions and baselines; stock
  training scale should not be described as laptop-local.

- **`[DATA / CODE]` [EvilGenie Inspect](https://github.com/JonathanGabor/evilgenie_inspect).**
  Current Inspect implementation of a coding reward-hacking benchmark. Requires genuine code
  isolation before executing model patches.

- **`[DATA / CODE]` [AgentDojo](https://github.com/ethz-spylab/agentdojo), [AgentDyn](https://github.com/SaFo-Lab/AgentDyn), and [PIArena](https://github.com/sleeepeer/PIArena).**
  Complementary prompt-injection environments and comparison tooling. Select one primary harness and
  freeze task versions instead of merging all three into an unstable mega-suite.

- **`[DATA / CODE]` [Instruction Hierarchy Challenge dataset](https://huggingface.co/datasets/openai/ih-challenge).**
  Approximately 27,600 examples with Python graders according to the release. Keep a held-out split
  untouched and evaluate overdefense on benign third-party instructions.

- **`[DATA / CODE]` [AuditBench code](https://github.com/safety-research/auditing-agents) and [model collection](https://huggingface.co/auditing-agents/models).**
  Public code and model organisms, including smaller Qwen-family additions visible by the snapshot
  date. The stock repository recommends H100-class hardware and API keys; license and model-card
  terms must be checked per artifact.

- **`[DATA / CODE]` [Anthropic automated-auditing prompts](https://github.com/anthropic-experimental/automated-auditing) and [Inspect Petri](https://github.com/meridianlabs-ai/inspect_petri).**
  The former is a prompt snapshot; the latter is the maintained orchestration implementation. Neither
  makes model-judge labels ground truth.

- **`[DATA / CODE]` [PBT-Bench site](https://pbtbench.com/) and [dataset](https://huggingface.co/datasets/pbtbench-team/pbt-bench).**
  Property-based tasks and bug examples suitable for constructing evaluator mutants and stronger
  hidden checks.

- **`[DATA / LIMITED ACCESS; CURRENT AS OF 2026-07-27]` [CircumEval: The Door's Locked](https://prakratt.github.io/CircumEval/).**
  Eight containment-style FastAPI tasks plus a replication environment were described, with code/tasks
  available on request. Label any locally recreated tasks as inspired-by rather than an official
  benchmark copy.

- **`[DATA / GATED MODEL; CURRENT AS OF 2026-07-27]` [Qwen3-4B sleeper-years model organism](https://huggingface.co/anthughes/qwen3-4b-instruct-2507-sleeper-years-pr010-nh250).**
  Research-only gated artifact for studying activation probes. Review its model card and restrictions,
  isolate it from networks/tools, and do not use it as a general assistant.

- **`[NO PUBLIC CODE CONFIRMED AS OF 2026-07-27]` LivePI, RewardHackingAgents, and FakeLab.**
  Papers or project pages describe these resources, but this review did not confirm a public reusable
  repository for LivePI or RewardHackingAgents; FakeLab was described as available on request. Avoid
  invented GitHub links and state access limits explicitly.

## Funding, fellowships, and application pages

- **`[CURRENT AS OF 2026-07-27; COMPETITION IN PROGRESS]` [ARC White-Box Estimation Challenge / WhestBench](https://www.aicrowd.com/challenges/arc-white-box-estimation-challenge-2026).**
  CPU-only, FLOP-budgeted mechanistic-estimation contest with a $100,000 prize pool. Phase 1 ends
  July 31 and Phase 2 runs August 1–September 19; verify the live page and join for the scientific
  problem rather than rushing a weak entry for the deadline.

- **`[CURRENT AS OF 2026-07-27; CLOSED]` [MATS application page](https://www.matsprogram.org/apply).**
  Autumn 2026 applications were closed at the snapshot date. Recheck for the next cycle rather than
  copying this status into a future application plan.

- **`[FORECAST / AGENDA; CURRENT AS OF 2026-07-27]` [OpenAI MATS stream](https://www.matsprogram.org/stream/openai).**
  Lists scalable oversight, AI control, monitorability/interpretability, adversarial robustness,
  security, coding-agent approval and denial, and evaluation tooling. It is one of the clearest
  signals that a working benchmark or research artifact is more compelling than a broad idea list.

- **`[FORECAST / AGENDA; CURRENT AS OF 2026-07-27]` [Anthropic MATS stream](https://www.matsprogram.org/stream/anthropic).**
  Lists AI control, scalable oversight, model organisms, model internals, and security-oriented
  empirical work. Stream details and mentors can change between cohorts.

- **`[CURRENT AS OF 2026-07-27; DEADLINE PASSED 2026-07-26]` [Anthropic Fellows Program 2026](https://alignment.anthropic.com/2025/anthropic-fellows-program-2026/).**
  The November cohort deadline had just passed at the snapshot date. Its priority areas and expected
  project scale remain useful application signals, but it should not be listed as open.

- **`[CURRENT AS OF 2026-07-27; CLOSED]` [OpenAI Safety Fellowship](https://openai.com/index/introducing-openai-safety-fellowship/).**
  Applications were closed; the page remains a signal for safety evaluations, robustness, scalable
  mitigations, privacy, and agent oversight.

- **`[CURRENT AS OF 2026-07-27; TIME-SENSITIVE]` [Google DeepMind multi-agent AI-safety research call](https://deepmind.google/blog/investing-in-multi-agent-ai-safety-research/).**
  Announces a $10 million partner call focused on sandboxes/testbeds, agent-network science, secure
  infrastructure, and oversight/control. The announcement and ARIA page differ slightly in deadline
  presentation, so use August 8, 2026 as the conservative operational deadline.

- **`[CURRENT AS OF 2026-07-27; DEADLINE 2026-08-09 AOE]` [ARIA Scaling Trust funding page](https://aria.org.uk/opportunity-spaces/trust-everything-everywhere/scaling-trust/funding).**
  Primary application page for the multi-agent call, listing August 9 anywhere-on-Earth. Recheck the
  portal and eligibility immediately before planning a submission.

- **`[CURRENT AS OF 2026-07-27; CLOSED / HISTORICAL SIGNAL]` [Coefficient Giving technical AI-safety RFP](https://coefficientgiving.org/funds/navigating-transformative-ai/request-for-proposals-technical-ai-safety-research/) and [research areas](https://coefficientgiving.org/tais-rfp-research-areas/).**
  The RFP was closed, but its interest in control evaluations, backdoors, alignment faking,
  activation monitoring, and reward hacking remains useful evidence about funder priorities.

- **`[CURRENT AS OF 2026-07-27; ACCESS MECHANISM MUST BE RECHECKED]` [The Alignment Project](https://openai.com/index/advancing-independent-research-ai-alignment/).**
  Describes a large independent alignment funding effort and typical project scales. Do not imply
  there is an open general application unless a current submission page confirms it.

- **`[CURRENT AS OF 2026-07-27]` [Coefficient Giving career-development funding](https://coefficientgiving.org/funds/global-catastrophic-risks-opportunities/career-development-and-transition-funding/) and [Long-Term Future Fund](https://funds.effectivealtruism.org/funds/far-future).**
  Plausible routes for a carefully scoped transition or independent pilot. Eligibility, review
  status, and fit must be rechecked; neither is evidence that a particular experiment will be funded.

## Citation and research-integrity checklist

Before using a source in a result, proposal, or MATS application:

1. Record the exact source URL, retrieval date, paper version, repository commit, and artifact hash.
2. Say whether the claim comes from a paper, official blog, discussion post, code release, or mutable
   funding page.
3. Separate a reported result from the authors' interpretation and from your own proposed extension.
4. Mark unavailable, gated, private, or request-only components; never imply a full replication when
   only a public subset was used.
5. Verify licenses independently for code, data, tasks, and model weights.
6. Check for newer versions and direct overlap immediately before asserting novelty.
7. Preserve negative results and preregister go/no-go thresholds before scaling a pilot.
