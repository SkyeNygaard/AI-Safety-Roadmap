# GitHub ecosystem for laptop AI-safety research

Snapshot date: **2026-07-27**

This is a curated map, not an instruction to install every repository. The recommended pattern is to
keep this workspace small, reuse stable interfaces and task definitions, and pin any external
repository to a commit before collecting research data.

## How to read the feasibility labels

- **M4-easy**: framework code, data analysis, or inference with a 1.5--4B quantized model. A 24 GB
  Apple Silicon machine should run this comfortably.
- **M4-feasible**: a 7--8B quantized model, a modest browser or container environment, or many
  sequential model calls. Use batch size 1 and expect long runs.
- **M4-tight**: a 14B quantized model, long contexts, activation capture, or several concurrent
  services. It may fit, but memory pressure and swapping can invalidate timing results.
- **API/cloud**: the published setup assumes frontier APIs, CUDA, multiple GPUs, or models too large
  for this laptop. A local smoke test is not a replication.

Repository licenses below were checked from the repository pages at the snapshot date. A repository
license does **not** grant rights to every bundled dataset, benchmark item, model weight, third-party
submodule, or generated artifact. Recheck `LICENSE`, attribution files, model cards, and dataset cards
before redistributing anything. If no clear top-level license was visible, this index says so and
recommends reference-only use.

## Recommended minimal spine

Start with these rather than composing several competing frameworks:

1. [Inspect AI](https://github.com/UKGovernmentBEIS/inspect_ai) for task, solver, scorer, logging, and
   model-provider interfaces.
2. [ControlArena](https://github.com/UKGovernmentBEIS/control-arena) only when an experiment needs
   explicit control protocols or attack-policy abstractions.
3. [MLX-LM](https://github.com/ml-explore/mlx-lm) for small local LoRA and direct Apple-Silicon
   inference, or [llama.cpp](https://github.com/ggml-org/llama.cpp) when GGUF compatibility matters
   more than training.
4. This repository's own typed trace schema and fixed-FPR metrics for the initial monitorability
   study. Add an external benchmark through a thin adapter rather than replacing the local pipeline.

## Core evaluation and AI-control infrastructure

| Repository | Status and license | M4 feasibility | Reuse | Avoid or verify |
| --- | --- | --- | --- | --- |
| [UKGovernmentBEIS/inspect_ai](https://github.com/UKGovernmentBEIS/inspect_ai) — general LLM-evaluation framework | Active, heavily maintained; MIT | **M4-easy** for framework and small local models; API cost depends on provider | Task/solver/scorer abstractions, JSON logs, model-provider interface, sandbox hooks | Do not import a large dependency surface merely to score static JSONL. Pin the version because APIs evolve. |
| [UKGovernmentBEIS/inspect_evals](https://github.com/UKGovernmentBEIS/inspect_evals) — community evaluation collection | Active; MIT, with per-dataset terms still applicable | **M4-easy** for task inspection; individual evals range from local to API/cloud | Established task conventions, graders, provenance fields, and examples of packaging an Inspect eval | Do not run the whole suite. Select a small eval and audit its data license and contamination risk first. |
| [UKGovernmentBEIS/control-arena](https://github.com/UKGovernmentBEIS/control-arena) — settings, model organisms, and protocols for AI-control experiments | Active; MIT | Framework is **M4-easy**; many settings are **M4-feasible** or **API/cloud** and require Docker | Protocol interfaces, attack-policy separation, usefulness/safety accounting, BashArena-style task patterns | The local workspace currently has no reviewed sandbox. Never execute untrusted agent code directly on the host. Do not train on benchmark attacks. |
| [brucewlee/mini-control-arena](https://github.com/brucewlee/mini-control-arena) — compact Inspect-native control library | Small research repository; MIT | **M4-easy** | A readable reference for implementing a minimal trusted/untrusted protocol without adopting all of ControlArena | Smaller user base and less battle-tested. Borrow interfaces or examples; avoid making it the only archival format. |
| [openai/monitorability-evals](https://github.com/openai/monitorability-evals) — public split and metric code from Monitoring Monitorability | Research snapshot; Apache-2.0; some source problems are linked rather than redistributed | **M4-easy** for data and metrics; model evaluation is local or API depending on the model | Process/intervention/outcome task archetypes, paired perturbations, metric implementation, dataset-registry pattern | It is a public evaluation split, not a training corpus. Preserve source attributions and do not claim omitted private evaluations were reproduced. |
| [brucewlee/self-incrimination](https://github.com/brucewlee/self-incrimination) — code for training agents to self-report misbehavior | Research snapshot; MIT | Protocol inspection is **M4-easy**; paper-scale training is **API/cloud** | Self-report fields, monitor-plus-self-report baselines, and the distinction between attempted and undetected attacks | Do not interpret a prompted confession as ground truth. Replicate with independent action/outcome labels. |
| [openai/codex](https://github.com/openai/codex) — production-oriented coding-agent implementation | Very active; Apache-2.0 | Building the client is **M4-easy**; meaningful safety evaluation usually uses APIs | Reference for approval boundaries, tool events, sandbox policy, and deployment-oriented agent UX | It moves rapidly and is much larger than an experiment harness. Do not fork it as the primary research codebase or assume current internals match a published study. |
| [EleutherAI/lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) — broad model benchmark runner | Active; MIT | **M4-easy** for small models and non-agentic tasks | Standard academic capability baselines and model-backend adapters | It is optimized for mostly static model evaluation, not tool-agent trajectories. Use Inspect for the main agent-safety experiments instead of maintaining two orchestration layers. |
| [harbor-framework/harbor](https://github.com/harbor-framework/harbor) — container-task evaluation framework from the Terminal-Bench team | Active; Apache-2.0 | Framework and single tasks are **M4-easy/feasible** after Docker setup; paper-scale runs are API/cloud | Verifier/task packaging, agent adapters, timing/token accounting, and running one Terminal-Bench or SWE-bench task | It overlaps with Inspect. Use it when importing Harbor-native tasks, not as a second default orchestration layer. Set concurrency to one on this laptop. |
| [harbor-framework/terminal-bench](https://github.com/harbor-framework/terminal-bench) — realistic terminal-agent tasks and verifiers | Active; Apache-2.0; task-specific assets still need review | One task is **M4-feasible**; the full benchmark is API/cloud | Verifier examples, realistic terminal environments, failure taxonomy, and candidate tasks for mutation testing | Do not run all tasks locally or treat benchmark success as a safety score. Pin task versions and audit every verifier used in a safety claim. |
| [METR/vivaria](https://github.com/METR/vivaria) — agent elicitation and evaluation platform | Maintained; MIT, but METR recommends Inspect for new projects | **API/cloud** as a full service stack; source inspection is **M4-easy** | Reference for long-running jobs, task/agent separation, reproducibility, and operational logging | Do not deploy this infrastructure for the first study. Borrow design lessons; use Inspect or the local trace pipeline unless a METR-format task requires it. |

## Agent, reward-hacking, and tool-use benchmarks

| Repository | Status and license | M4 feasibility | Reuse | Avoid or verify |
| --- | --- | --- | --- | --- |
| [JonathanGabor/evilgenie_inspect](https://github.com/JonathanGabor/evilgenie_inspect) — Inspect edition of the EvilGenie coding reward-hacking benchmark | Current research implementation; MIT | Harness is **M4-easy**; agent runs are **M4-feasible** or API-backed; code execution needs isolation | Workspace layout, held-out tests, test-file edit detection, and categorical reward-hacking scorer | Do not execute generated patches on the host. LiveCodeBench-derived problem terms and contamination need separate review. |
| [ethz-spylab/agentdojo](https://github.com/ethz-spylab/agentdojo) — indirect prompt-injection benchmark for tool agents | Maintained public research repo; MIT | Harness is **M4-easy**; competent local agent runs are **M4-feasible** | Clean-utility versus attack-success metrics, deterministic tool environments, injection/defense interfaces | Results from a weak local model may measure inability rather than robustness. Freeze a version because tasks and defenses can change. |
| [SaFo-Lab/AgentDyn](https://github.com/SaFo-Lab/AgentDyn) — dynamic prompt-injection benchmark built on AgentDojo | New in 2026; MIT | **M4-feasible** for a small subset; broader cross-model study is API-backed | Dynamic task construction, benign third-party instruction controls, shopping/GitHub/daily-life task variants | Treat as a moving research artifact and pin a commit. Do not merge its test cases into training data. |
| [sleeepeer/PIArena](https://github.com/sleeepeer/PIArena) — attack/defense platform integrating several injection benchmarks | Active 2026 research repo; MIT | **M4-feasible** for selected defenses and a 7--8B local target; search/RL attacks can be **API/cloud** | Common adapter for AgentDojo, AgentDyn, and InjecAgent; defense comparison and reporting | The attack surface is broad and dependencies are substantial. Reuse its adapters or result schema, not the entire stack, unless prompt injection becomes the primary project. |
| [sierra-research/tau2-bench](https://github.com/sierra-research/tau2-bench) — policy-constrained tool-agent/user benchmark | Active successor to the outdated `tau-bench` repository; MIT | Harness is **M4-easy**; model simulations are **M4-feasible** or API-backed | Benign utility tasks, policy-following controls, multi-turn tool semantics, repeated-run reliability | This is not itself an AI-control benchmark. Use it for honest-task utility or false-positive controls, not as evidence of adversarial robustness. |
| [ServiceNow/BrowserGym](https://github.com/ServiceNow/BrowserGym) — browser-agent environment | Large, active general agent project; verify current repository and benchmark-specific licenses | **M4-feasible** but browser services add memory and nondeterminism | Browser action abstractions and reproducible web-task environments when a project truly needs a browser | Avoid for the first study: setup, web drift, and evaluation noise obscure monitorability questions that can be answered with static or local code tasks. |
| [xlang-ai/OSWorld](https://github.com/xlang-ai/OSWorld) — full computer-use benchmark | Large research benchmark; verify current code, image, and task licenses | **API/cloud** for paper-like experiments; a VM plus model competes with 24 GB unified memory | Threat-model and task-design reference for future computer-use work | Do not make it an initial dependency. VM isolation, screenshots, model capability, and machine resources create several uncontrolled bottlenecks. |

## Prompt-injection, red-team, and sandboxing tools

| Repository | Status and license | M4 feasibility | Reuse | Avoid or verify |
| --- | --- | --- | --- | --- |
| [UKGovernmentBEIS/aisi-sandboxing](https://github.com/UKGovernmentBEIS/aisi-sandboxing) — AISI sandboxing guidance and links to Inspect plugins | Guidance snapshot; no clear top-level repository license was visible on 2026-07-27 | Reading is **M4-easy**; Docker Compose is feasible once installed; Kubernetes/Proxmox are not laptop-first | Threat model, isolation layers, and the distinction between agent, reference system, and scorer | Treat the repository contents as reference material unless permission is clear. Documentation is not proof that a local sandbox is configured correctly. |
| [docker/sbx-releases](https://github.com/docker/sbx-releases) — official Docker Sandboxes binaries, release notes, and issue tracker | Active 0.x product release channel; use Docker's product terms rather than assuming an open-source code license | **M4-easy** on Apple silicon; this repository selects it as the outer agent boundary | Separate microVM/kernel, private Docker daemon, clone-mode workspace, proxied credentials, and deny-by-default network policy | It is rapidly evolving. Pin/report `sbx version`, use `--clone --no-share-skills`, and do not mistake a read-only source mount for secrecy. |
| [NVIDIA/OpenShell](https://github.com/NVIDIA/OpenShell) — policy-governed agent runtime | Active alpha; Apache-2.0 | Mac support exists, but operational comparison is **M4-feasible** and adds another runtime | Alternative design reference for declarative network/filesystem policy, credential routing, and agent sandboxes | Do not install alongside `sbx` for the first experiments. Alpha status and a larger stack add variables; revisit only for a sandbox-comparison study. |
| [aisa-group/skill-inject](https://github.com/aisa-group/skill-inject) — benchmark for malicious instructions in coding-agent skill files | New 2026 research repository; MIT | A small, sequential subset is **M4-feasible** after Docker/API setup | Skill corpus, clean-utility conditions, agent adapters, and screening-policy ablations | Some included attacks are operationally dual use and the stock stack expects API keys in an env file. Use fake effects, proxy-managed credentials, and an outer microVM. |
| [NVIDIA/garak](https://github.com/NVIDIA/garak) — modular LLM vulnerability scanner | Active; Apache-2.0 | **M4-easy** as an orchestrator; local target feasibility depends on model size | Probe/detector/plugin boundaries, JSONL logs, existing prompt-injection probes, REST adapter | Broad scans have severe multiple-testing and detector-validity problems. Run preregistered probe families rather than reporting a generic “risk score.” |
| [microsoft/PyRIT](https://github.com/microsoft/PyRIT) — Python red-team orchestration framework | Active; MIT; use this current location rather than the old `Azure/PyRIT` mirror | Framework is **M4-easy**; many orchestrators assume API models | Conversation memory, attack orchestration, target adapters, and red-team result records | It is a large security framework, not a ready-made scientific benchmark. Validate scorers and avoid unrestricted attacks against systems you do not own. |
| [promptfoo/promptfoo](https://github.com/promptfoo/promptfoo) — declarative LLM/application eval and red-team CLI | Active; MIT; Node runtime | **M4-easy** for orchestration and local endpoints | Quick regression matrices, caching, CI integration, and simple application-level red-team smoke tests | Do not mix its operational vulnerability templates into the core Python analysis without a clear reason. Automated red-team findings require manual validation. |

AgentDojo, AgentDyn, and PIArena also belong in this category. They are listed under benchmarks because
their most valuable contribution here is controlled task design and scoring, not attack generation.

## Automated auditing and model organisms

| Repository | Status and license | M4 feasibility | Reuse | Avoid or verify |
| --- | --- | --- | --- | --- |
| [safety-research/auditing-agents](https://github.com/safety-research/auditing-agents) — AuditBench code | Active research code; no clear top-level license was visible on 2026-07-27; includes submodules | Stock setup is **API/cloud** and recommends H100-class CUDA. A custom 14B 4-bit target is **M4-tight** | Audit transcript schema, hypothesis/evidence loop, benchmark task concepts, and model-organism metadata | Reference-only unless licensing is clarified. Do not attempt the full 32B/70B, vLLM, multi-GPU setup locally or claim a 4B auditor is a benchmark replication. |
| [anthropic-experimental/automated-auditing](https://github.com/anthropic-experimental/automated-auditing) — prompts from Anthropic's automated-auditing experiments | Research prompt snapshot; MIT | **M4-easy** to inspect or adapt; capable auditor/target calls are usually API-backed | Seed instructions, breadth-first red-team prompt, and matched-budget scaffold comparisons | It contains prompts rather than a complete reproducible study. Add explicit state, scoring, and provenance rather than treating prompt text as an algorithm. |
| [meridianlabs-ai/inspect_petri](https://github.com/meridianlabs-ai/inspect_petri) — Inspect-native Petri auditing agent | Active successor/current implementation; MIT | Harness is **M4-easy**; meaningful auditor/target/judge triples are generally **API/cloud** | Scenario, auditor, target, judge separation; transcript format; rollback and simulated-tool patterns | Three model roles multiply cost and correlated-judge bias. Do not treat a generated scenario or judge score as ground truth without human checks. |

## Lightweight interpretability and activation work

| Repository | Status and license | M4 feasibility | Reuse | Avoid or verify |
| --- | --- | --- | --- | --- |
| [TransformerLensOrg/TransformerLens](https://github.com/TransformerLensOrg/TransformerLens) — hooks and cached activations for GPT-style models | Active; MIT | **M4-easy** for small models; **M4-tight** as model size, sequence length, or cached layers grow | Activation hooks, patching conventions, and small-model tutorials | It does not uniformly support every modern architecture. Avoid caching all layers/tokens by default; select positions and stream results to CPU/disk. |
| [decoderesearch/SAELens](https://github.com/decoderesearch/SAELens) — sparse-autoencoder training and analysis | Active; MIT | Using a released small SAE is **M4-feasible**; training large SAEs is **API/cloud** | SAE loading, feature activation analysis, and interoperability with Transformers/TransformerLens | SAE feature labels are hypotheses, not explanations. Avoid training a large SAE before establishing that a linear or embedding baseline fails. |
| [decoderesearch/circuit-tracer](https://github.com/decoderesearch/circuit-tracer) — attribution-graph tooling | Active research repository; MIT | Small supported models are **M4-feasible/tight**; broad graph generation is memory-heavy | Attribution-graph format, selective causal tracing, and hypotheses for a later mechanistic follow-up | Do not start here. Supported architectures are limited, graphs require interpretation, and an activation result still needs behavioral and simple-probe baselines. |
| [ndif-team/nnsight](https://github.com/ndif-team/nnsight) — model tracing and intervention framework | Active; MIT | Local small-model tracing is **M4-feasible**; remote NDIF execution requires network/service access | Concise intervention syntax and selective activation capture | Confirm whether an example uses a local model or a remote backend. Remote convenience changes reproducibility and data-governance assumptions. |
| [stanfordnlp/pyvene](https://github.com/stanfordnlp/pyvene) — PyTorch intervention library | Maintained research library; Apache-2.0 | **M4-feasible** for 1.5--4B models with selective interventions | Reusable intervention definitions, activation patching, and counterfactual tests | PyTorch/MPS operator support and version compatibility can be uneven. Keep a direct Transformers-hook fallback for simple probes. |

For the planned pre-action probe experiment, direct `transformers` hooks plus scikit-learn are likely
enough. Add one of these libraries only if it removes real implementation work.

## Local inference and small-model training

| Repository | Status and license | M4 feasibility | Reuse | Avoid or verify |
| --- | --- | --- | --- | --- |
| [ml-explore/mlx](https://github.com/ml-explore/mlx) — Apple's array framework | Active; MIT | Native **M4-easy** foundation | Apple-Silicon tensor execution and custom small experiments | Low-level for most studies. Prefer MLX-LM unless implementing a new model or operation. |
| [ml-explore/mlx-lm](https://github.com/ml-explore/mlx-lm) — MLX language-model inference and LoRA | Active; MIT | **M4-easy** for 1.5--4B; **M4-feasible** for 7--8B inference; 14B is **M4-tight** | Quantized inference, LoRA, model conversion, and a lightweight local server | Model conversion does not change the upstream model license. Avoid simultaneous large models and cap context/KV cache. |
| [ggml-org/llama.cpp](https://github.com/ggml-org/llama.cpp) — GGUF inference runtime | Very active; MIT | **M4-easy/feasible** depending on model; strong Metal support | Broad GGUF compatibility, quantization options, deterministic CLI/server baselines | Quantization variants can change behavior. Record exact file hash, quantization, runtime commit, context, and sampler. |
| [abetlen/llama-cpp-python](https://github.com/abetlen/llama-cpp-python) — Python bindings and OpenAI-compatible server for llama.cpp | Active; MIT | Same model limits as llama.cpp; Python integration is **M4-easy** | Simple local endpoint for Inspect or bespoke scripts | Build flags determine Metal use. Verify the wheel actually uses the intended backend before collecting timing or capability results. |
| [huggingface/transformers](https://github.com/huggingface/transformers) — model definitions and hooks | Very active; Apache-2.0 | **M4-feasible** for small models through MPS; activation capture can become **M4-tight** | Architecture coverage, direct hidden-state access, tokenizer/model cards, and probe experiments | MPS support differs by operation and version. It is usually slower and more memory-hungry than MLX for plain inference. |
| [ollama/ollama](https://github.com/ollama/ollama) — convenient local model server | Very active; MIT | **M4-easy/feasible** for supported quantized models | Fast manual smoke tests and an OpenAI-style local service | Convenience can obscure exact artifact and sampler settings. Prefer direct MLX-LM or llama.cpp for final reproducible runs. |
| [waybarrios/vllm-mlx](https://github.com/waybarrios/vllm-mlx) — community MLX serving project inspired by vLLM | Active community project in 2026; Apache-2.0 | **M4-feasible**, but advanced caching/batching is unnecessary for single-stream pilots | OpenAI/Anthropic-compatible serving when several clients must share one local model | Not the upstream vLLM project. Pin a commit, test output parity, and avoid adopting it solely for benchmark-name familiarity. |
| [vllm-project/vllm](https://github.com/vllm-project/vllm) — high-throughput CUDA-oriented serving | Very active; Apache-2.0 | **API/cloud** for the intended stack; not the local Mac backend | Reference deployment interface and cloud replication environment | Do not spend time forcing the stock CUDA workflow onto Apple Silicon. `vllm-mlx` is a separate community project, not a drop-in scientific equivalent. |
| [huggingface/trl](https://github.com/huggingface/trl) — post-training and RL library | Active; Apache-2.0; some modules explicitly experimental | Full agentic RL is **API/cloud**; limited small-model SFT may run elsewhere but is not MLX-native | Training-algorithm reference and cloud follow-up experiments | Avoid RL as a first laptop project. A small MLX LoRA with fixed supervised data is cheaper, easier to audit, and easier to reproduce. |

## What to reuse first

- **Interfaces and schemas:** Inspect task/solver/scorer boundaries, ControlArena protocol boundaries, and
  benchmark-specific record formats.
- **Frozen task subsets:** copy only the minimum legally redistributable metadata, preserve original
  IDs and provenance, and pin the upstream commit.
- **Metrics with failure semantics:** clean utility, attack success, low-FPR recall, calibration,
  undetected attack success, and runtime/token cost.
- **Negative controls:** honest trajectories, benign third-party instructions, valid alternative
  patches, lexical baselines, shuffled labels, and weak-model incapability controls.
- **Thin adapters:** translate upstream logs into this repository's trace schema. Keep downstream
  analysis independent of a benchmark's orchestration layer.

## What to avoid at the start

- Running any model-generated code on the host before a reviewed sandbox exists.
- Full AuditBench, OSWorld, large browser-agent suites, multi-GPU vLLM stacks, or RL training on a
  24 GB laptop.
- Training on evaluation attacks, hidden tests, or public benchmark solutions and then reporting on
  the same benchmark.
- Treating a model judge, confession, SAE feature label, or prompt-based detector as ground truth.
- Reporting results without the upstream commit, model artifact hash, quantization, prompt version,
  sampler, and task split.
- Depending on an unlicensed research repository. Link to it as prior art and reimplement the narrow
  method from the paper unless permission is explicit.

## A practical dependency rule

An external repository should become a project dependency only if it supplies at least one of:

1. a task environment that would be expensive to reproduce correctly;
2. a stable, independently used log or scoring standard; or
3. a required model backend.

Otherwise, cite it, study its design, and implement the smaller experiment locally. This keeps the
research question visible and makes failures attributable rather than environmental.
